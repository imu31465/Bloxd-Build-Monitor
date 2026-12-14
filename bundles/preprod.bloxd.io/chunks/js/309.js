export const id = 309;
export const ids = [309];
export const modules = {
  40924: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => Do,
      f: () => CW
    });
    const dT = "0.9.4",
      yT = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: dT
      };
    var rT = yT;
    const xT = "$early_access_features",
      YT = "$active_feature_flags",
      GT = "$feature_flag_details",
      oT = "$feature_flag_errors",
      VT = "$feature_flag_evaluated_at",
      hT = "$feature_flag_request_id",
      mT = "$minimal_flag_called_events",
      WT = "$enabled_feature_flags",
      BT = "$stored_group_properties",
      FT = "$stored_person_properties",
      RT = "$flag_call_reported",
      ST = "$flag_call_reported_session_id",
      AT = "$feature_flag_payloads",
      DT = "$override_feature_flags",
      MT = "$override_feature_flag_payloads",
      uT = "visibilitychange",
      fT = "$people_distinct_id",
      kT = "distinct_id",
      XT = "$device_id",
      UT = "$device_model",
      lT = "__alias",
      bT = "__cmpns",
      gT = "$fbc",
      eT = "$fbc_persistence",
      LT = "$fbp",
      ET = "$fbp_persistence",
      iT = "__timers",
      cT = "$autocapture_disabled_server_side",
      KT = "$heatmaps_enabled_server_side",
      jT = "$exception_capture_enabled_server_side",
      PT = "$error_tracking_suppression_rules",
      qT = "$error_tracking_capture_extension_exceptions",
      zT = "$web_vitals_enabled_server_side",
      sT = "$dead_clicks_enabled_server_side",
      aT = "$product_tours_enabled_server_side",
      pT = "$logs_capture_enabled_server_side",
      nT = "$web_vitals_allowed_metrics",
      vT = "$session_recording_remote_config",
      JT = "$session_recording_enabled_server_side",
      OT = "$replay_sample_rate",
      CT = "$replay_override_sampling",
      ZT = "$replay_override_linked_flag",
      IT = "$replay_override_url_trigger",
      tT = "$replay_override_event_trigger",
      QT = "$sesid",
      HT = "$session_is_sampled",
      Tw = "$session_past_minimum_duration",
      ww = "$session_recording_url_trigger_activated_session",
      Nw = "$session_recording_event_trigger_activated_session",
      dw = "$debug_first_full_snapshot_timestamp",
      yw = "$sess_rec_flush_size",
      rw = "$groups",
      xw = "$surveys",
      Yw = "$surveys_loaded_at",
      Gw = "$surveys_activated",
      ow = "$surveys_activated_session",
      Vw = "$surveys_activated_timestamps",
      hw = "ph_product_tours",
      mw = "$product_tours_activated",
      Ww = "$product_tours_activated_session",
      Bw = "$conversations_widget_session_id",
      Fw = "$conversations_ticket_id",
      Rw = "$conversations_widget_state",
      Sw = "$conversations_user_traits",
      Aw = "$user_state",
      Dw = "$client_session_props",
      Mw = "$capture_rate_limit",
      uw = "$initial_campaign_params",
      fw = "$initial_referrer_info",
      kw = "$initial_person_info",
      Xw = "$epp",
      Uw = "$posthog_cookieless",
      lw = "$cookieless_mode",
      bw = "$sdk_debug_extensions_init_method",
      gw = "$sdk_debug_extensions_init_time_ms",
      ew = "$sdk_debug_recording_script_not_loaded",
      Lw = "$sdk_debug_replay_stale_config",
      Ew = "$sdk_debug_replay_event_trigger_status",
      iw = "$sdk_debug_replay_linked_flag_trigger_status",
      Kw = "$sdk_debug_replay_matched_recording_trigger_groups",
      jw = "$sdk_debug_replay_pending_trigger_conditions",
      Pw = "$sdk_debug_replay_remote_trigger_matching_config",
      qw = "$sdk_debug_replay_trigger_groups_count",
      zw = "$sdk_debug_replay_url_trigger_status",
      sw = "$session_recording_start_reason",
      aw = "PostHog loadExternalDependency extension not found.",
      pw = "anonymous",
      nw = "identified",
      vw = "identified_only",
      Jw = "beforeunload",
      Ow = "$pageview",
      Cw = "$pageleave",
      Zw = "$identify",
      Iw = "$groupidentify",
      tw = "u" > typeof window ? window : void 0,
      Qw = "u" > typeof globalThis ? globalThis : tw,
      Hw = null == Qw ? void 0 : Qw.navigator,
      TN = null == Qw ? void 0 : Qw.document,
      wN = null == Qw ? void 0 : Qw.location,
      NN = null == Qw ? void 0 : Qw.fetch,
      dN = (null == Qw ? void 0 : Qw.XMLHttpRequest) && "withCredentials" in new Qw.XMLHttpRequest ? Qw.XMLHttpRequest : void 0,
      yN = null == Qw ? void 0 : Qw.AbortController,
      rN = null == Qw ? void 0 : Qw.CompressionStream,
      xN = null == Hw ? void 0 : Hw.userAgent,
      YN = "undefined" != typeof globalThis ? globalThis : tw;
    YN && "undefined" == typeof self && (YN.self = YN), YN && "undefined" == typeof File && (YN.File = function() {});
    const GN = null != tw ? tw : {};
    var oN = function(TT) {
        return TT.AnonymousId = "anonymous_id", TT.DistinctId = "distinct_id", TT.Props = "props", TT.EnablePersonProcessing = "enable_person_processing", TT.PersonMode = "person_mode", TT.FeatureFlagDetails = "feature_flag_details", TT.FeatureFlags = "feature_flags", TT.FeatureFlagPayloads = "feature_flag_payloads", TT.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", TT.BootstrapFeatureFlags = "bootstrap_feature_flags", TT.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", TT.OverrideFeatureFlags = "override_feature_flags", TT.Queue = "queue", TT.AiQueue = "ai_queue", TT.AiCaptureQueue = "ai_capture_queue", TT.LogsQueue = "logs_queue", TT.OptedOut = "opted_out", TT.SessionId = "session_id", TT.SessionStartTimestamp = "session_start_timestamp", TT.SessionLastTimestamp = "session_timestamp", TT.PersonProperties = "person_properties", TT.GroupProperties = "group_properties", TT.InstalledAppBuild = "installed_app_build", TT.InstalledAppVersion = "installed_app_version", TT.SessionReplay = "session_replay", TT.PushRegistered = "push_registered", TT.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", TT.SurveyLastSeenDate = "survey_last_seen_date", TT.SurveysInProgress = "surveys_in_progress", TT.SurveysSeen = "surveys_seen", TT.Surveys = "surveys", TT.RemoteConfig = "remote_config", TT.FlagsEndpointWasHit = "flags_endpoint_was_hit", TT.DeviceId = "device_id", TT
      }({}),
      VN = function(TT) {
        return TT.GZipJS = "gzip-js", TT.Base64 = "base64", TT
      }({});
    const hN = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      mN = ["token"];

    function WN(TT, wT) {
      return -1 !== TT.indexOf(wT)
    }
    const BN = function(TT) {
        return TT.trim()
      },
      FN = function(TT) {
        return TT.replace(/^\$/, "")
      };

    function RN(TT) {
      var wT;
      const NT = [];
      return null !== (wT = JSON.stringify(TT, (function(TT, wT) {
        if ("bigint" == typeof wT) return wT.toString();
        if ("function" != typeof wT && "symbol" != typeof wT) {
          if (wT instanceof Error) return {
            name: wT.name,
            message: wT.message,
            stack: wT.stack
          };
          if (wT && "object" == typeof wT) {
            for (; NT.length > 0 && NT[NT.length - 1] !== this;) NT.pop();
            if (NT.includes(wT)) return "[Circular]";
            NT.push(wT)
          }
          return wT
        }
      }))) && void 0 !== wT ? wT : "null"
    }
    const SN = Object.prototype,
      AN = SN.hasOwnProperty,
      DN = SN.toString,
      MN = Array.isArray || function(TT) {
        return "[object Array]" === DN.call(TT)
      },
      uN = TT => "function" == typeof TT,
      fN = TT => TT === Object(TT) && !MN(TT),
      kN = TT => {
        if (fN(TT)) {
          for (const wT in TT)
            if (AN.call(TT, wT)) return !1;
          return !0
        }
        return !1
      },
      XN = TT => void 0 === TT,
      UN = TT => "[object String]" == DN.call(TT),
      lN = TT => UN(TT) && 0 === TT.trim().length,
      bN = TT => null === TT,
      gN = TT => XN(TT) || bN(TT),
      eN = TT => "[object Number]" == DN.call(TT) && TT == TT,
      LN = TT => eN(TT) && TT > 0,
      EN = TT => "[object Boolean]" === DN.call(TT),
      iN = TT => WN(hN, TT),
      cN = TT => WN(mN, TT);

    function KN(TT) {
      return null === TT || "object" != typeof TT
    }

    function jN(TT, wT) {
      return {}.toString.call(TT) === `[object ${wT}]`
    }

    function PN(TT) {
      switch ({}.toString.call(TT)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return zN(TT, Error)
      }
    }

    function qN(TT) {
      return "u" > typeof Event && zN(TT, Event)
    }

    function zN(TT, wT) {
      try {
        return TT instanceof wT
      } catch (TT) {
        return !1
      }
    }
    const sN = [!0, "true", 1, "1", "yes"],
      aN = TT => WN(sN, TT),
      pN = [!1, "false", 0, "0", "no"];

    function nN(TT, wT, NT, dT, yT, rT, xT) {
      try {
        var YT = TT[rT](xT),
          GT = YT.value
      } catch (TT) {
        return void NT(TT)
      }
      YT.done ? wT(GT) : Promise.resolve(GT).then(dT, yT)
    }

    function vN(TT) {
      return function() {
        var wT = this,
          NT = arguments;
        return new Promise((function(dT, yT) {
          var rT = TT.apply(wT, NT);

          function xT(TT) {
            nN(rT, dT, yT, xT, YT, "next", TT)
          }

          function YT(TT) {
            nN(rT, dT, yT, xT, YT, "throw", TT)
          }
          xT(void 0)
        }))
      }
    }
    const JN = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ON = new Map,
      CN = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!TT) return !1;
        const NT = function(TT, wT) {
            let NT = "";
            for (let dT = 0; wT.length > dT; dT++) {
              const TT = wT[dT];
              NT += TT.length + ":" + TT
            }
            return TT.length + ":" + TT + "|" + wT.length + ":" + NT
          }(TT, wT),
          dT = ON.get(NT);
        if (void 0 !== dT) return dT;
        const yT = TT.toLowerCase(),
          rT = JN.concat(wT).some((TT => -1 !== yT.indexOf(TT.toLowerCase())));
        return 256 > ON.size || ON.clear(), ON.set(NT, rT), rT
      };

    function ZN(TT, wT, NT, dT, yT) {
      return wT > NT && (dT.warn("min cannot be greater than max."), wT = NT), eN(TT) ? TT > NT ? (dT.warn(" cannot be  greater than max: " + NT + ". Using max value instead."), NT) : wT > TT ? (dT.warn(" cannot be less than min: " + wT + ". Using min value instead."), wT) : TT : (dT.warn(" must be a number. using max or fallback. max: " + NT + ", fallback: " + yT), ZN(null != yT ? yT : NT, wT, NT, dT))
    }
    var IN = class {
      constructor(TT) {
        this._buckets = {}, this._onBucketRateLimited = TT._onBucketRateLimited, this._bucketSize = ZN(TT.bucketSize, 0, 100, TT._logger), this._refillRate = ZN(TT.refillRate, 0, this._bucketSize, TT._logger), this._refillInterval = ZN(TT.refillInterval, 0, 864e5, TT._logger)
      }
      _applyRefill(TT, wT) {
        const NT = Math.floor((wT - TT.lastAccess) / this._refillInterval);
        NT > 0 && (TT.tokens = Math.min(TT.tokens + NT * this._refillRate, this._bucketSize), TT.lastAccess = TT.lastAccess + NT * this._refillInterval)
      }
      consumeRateLimit(TT) {
        var wT;
        const NT = Date.now(),
          dT = String(TT);
        let yT = this._buckets[dT];
        return yT ? this._applyRefill(yT, NT) : (yT = {
          tokens: this._bucketSize,
          lastAccess: NT
        }, this._buckets[dT] = yT), 0 === yT.tokens || (yT.tokens--, 0 === yT.tokens && (null === (wT = this._onBucketRateLimited) || void 0 === wT || wT.call(this, TT)), 0 === yT.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const tN = "Mobile",
      QN = "Android",
      HN = "Tablet",
      Td = "Android Tablet",
      wd = "iPad",
      Nd = "Apple Watch",
      dd = "Safari",
      yd = "BlackBerry",
      rd = "Samsung Internet",
      xd = "Chrome",
      Yd = "Chrome iOS",
      Gd = "Internet Explorer",
      od = "Internet Explorer Mobile",
      Vd = "Opera",
      hd = "Microsoft Edge",
      md = "Firefox",
      Wd = "Firefox iOS",
      Bd = "Nintendo",
      Fd = "PlayStation",
      Rd = "Xbox",
      Sd = "Android Mobile",
      Ad = "Mobile Safari",
      Dd = "Windows",
      Md = "Windows Phone",
      ud = "Nokia",
      fd = "Ouya",
      kd = "Generic " + tN.toLowerCase(),
      Xd = "Generic " + HN.toLowerCase(),
      Ud = "Konqueror",
      ld = "Oculus Browser",
      bd = "Vivaldi",
      gd = "Yandex",
      ed = "Whale",
      Ld = "DuckDuckGo",
      Ed = "Pale Moon",
      cd = "Waterfox",
      Kd = "Brave",
      jd = "Claude",
      Pd = "Codex",
      qd = "ChatGPT",
      zd = "Google Search App",
      sd = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      pd = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      nd = new RegExp(Rd, "i"),
      vd = new RegExp("PlayStation \\w+", "i"),
      Jd = new RegExp("Nintendo \\w+", "i"),
      Od = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Cd = {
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
      Zd = function(TT, wT, NT, dT) {
        wT = wT || "";
        const yT = function(TT) {
          return (null == TT ? void 0 : TT.brave) ? Kd : null
        }(NT);
        return yT || ((null == dT ? void 0 : dT.detectGoogleSearchApp) && WN(TT, "GSA/") ? zd : WN(TT, " OPR/") && WN(TT, "Mini") ? "Opera Mini" : WN(TT, " OPR/") ? Vd : Od.test(TT) ? yd : WN(TT, "IEMobile") || WN(TT, "WPDesktop") ? od : WN(TT, "OculusBrowser") ? ld : WN(TT, "SamsungBrowser") ? rd : WN(TT, "Edge") || WN(TT, "Edg/") ? hd : WN(TT, "Vivaldi/") ? bd : WN(TT, "YaBrowser/") ? gd : WN(TT, "Whale/") ? ed : WN(TT, "DuckDuckGo/") || WN(TT, "Ddg/") ? Ld : WN(TT, "Claude/") ? jd : WN(TT, "Codex/") ? Pd : WN(TT, "ChatGPT/") ? qd : WN(TT, "FBIOS") ? "Facebook Mobile" : WN(TT, "UCWEB") || WN(TT, "UCBrowser") ? "UC Browser" : WN(TT, "CriOS") ? Yd : WN(TT, "CrMo") || WN(TT, xd) ? xd : WN(TT, QN) && WN(TT, dd) ? Sd : WN(TT, "FxiOS") ? Wd : WN(TT.toLowerCase(), Ud.toLowerCase()) ? Ud : WN(TT, "Brave/") ? Kd : ((TT, wT) => wT && WN(wT, "Apple") || function(TT) {
          return WN(TT, dd) && !WN(TT, xd) && !WN(TT, QN)
        }(TT))(TT, wT) ? WN(TT, tN) ? Ad : dd : WN(TT, "PaleMoon/") ? Ed : WN(TT, "Waterfox/") ? cd : WN(TT, md) ? md : WN(TT, "MSIE") || WN(TT, "Trident/") ? Gd : WN(TT, "Gecko") ? md : "")
      },
      Id = {
        [od]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [hd]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [xd]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Yd]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [dd]: [sd],
        [Ad]: [sd],
        [Vd]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [md]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Wd]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Ud]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [yd]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), sd],
        [Sd]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [rd]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [ld]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [bd]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [gd]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [ed]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Kd]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [jd]: [pd],
        [Pd]: [pd],
        [qd]: [pd],
        [Ld]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Ed]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [cd]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [zd]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Gd]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      td = function(TT, wT, NT, dT) {
        const yT = Zd(TT, wT, NT, dT),
          rT = Id[yT];
        if (XN(rT)) return null;
        for (let xT = 0; rT.length > xT; xT++) {
          const wT = TT.match(rT[xT]);
          if (wT) return parseFloat(wT[wT.length - 2])
        }
        return null
      },
      Qd = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), TT => [Rd, TT && TT[1] || ""]],
        [new RegExp(Bd, "i"), [Bd, ""]],
        [new RegExp(Fd, "i"), [Fd, ""]],
        [Od, [yd, ""]],
        [new RegExp(Dd, "i"), (TT, wT) => {
          if (/Phone/.test(wT) || /WPDesktop/.test(wT)) return [Md, ""];
          if (new RegExp(tN).test(wT) && !/IEMobile\b/.test(wT)) return ["Windows Mobile", ""];
          const NT = /Windows NT ([0-9.]+)/i.exec(wT);
          if (NT && NT[1]) {
            let TT = Cd[NT[1]] || "";
            return /arm/i.test(wT) && (TT = "RT"), [Dd, TT]
          }
          return [Dd, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, TT => TT && TT[3] ? ["iOS", [TT[3], TT[4], TT[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, TT => {
          let wT = "";
          return TT && TT.length >= 3 && (wT = XN(TT[2]) ? TT[3] : TT[2]), ["watchOS", wT]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), TT => TT && TT[2] ? [QN, [TT[2], TT[3], TT[4] || "0"].join(".")] : [QN, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, TT => {
          const wT = ["Mac OS X", ""];
          return TT && TT[1] && (wT[1] = [TT[1], TT[2], TT[3] || "0"].join(".")), wT
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Hd = function(TT) {
        for (let wT = 0; Qd.length > wT; wT++) {
          const [NT, dT] = Qd[wT], yT = NT.exec(TT), rT = yT && (uN(dT) ? dT(yT, TT) : dT);
          if (rT) return rT
        }
        return ["", ""]
      },
      Ty = function(TT) {
        return Jd.test(TT) ? Bd : vd.test(TT) ? Fd : nd.test(TT) ? Rd : new RegExp(fd, "i").test(TT) ? fd : new RegExp("(Windows Phone|WPDesktop)", "i").test(TT) ? Md : /iPad/.test(TT) ? wd : /iPod/.test(TT) ? "iPod Touch" : /iPhone/.test(TT) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(TT) ? Nd : Od.test(TT) ? yd : /(kobo)\s(ereader|touch)/i.test(TT) ? "Kobo" : new RegExp(ud, "i").test(TT) ? ud : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(TT) || /(kf[a-z]+)( bui|\)).+silk\//i.test(TT) ? "Kindle Fire" : /(Android|ZTE)/i.test(TT) ? new RegExp(tN).test(TT) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(TT) || /pixel[\daxl ]{1,6}/i.test(TT) && !/pixel c/i.test(TT) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(TT) || /lmy47v/i.test(TT) && !/QTAQZ3/i.test(TT) ? QN : Td : new RegExp("(pda|Mobile)", "i").test(TT) ? kd : new RegExp(HN, "i").test(TT) && !new RegExp("Tablet pc", "i").test(TT) ? Xd : ""
      },
      wy = function(TT, wT) {
        var NT;
        const dT = Ty(TT);
        return dT === wd || dT === Td || "Kobo" === dT || "Kindle Fire" === dT || dT === Xd ? HN : dT === Bd || dT === Rd || dT === Fd || dT === fd ? "Console" : dT === Nd ? "Wearable" : dT ? tN : "Android" === (null == wT ? void 0 : wT.userAgentDataPlatform) && (null !== (NT = null == wT ? void 0 : wT.maxTouchPoints) && void 0 !== NT ? NT : 0) > 0 ? 600 > Math.min(null !== (yT = null == wT ? void 0 : wT.screenWidth) && void 0 !== yT ? yT : 0, null !== (rT = null == wT ? void 0 : wT.screenHeight) && void 0 !== rT ? rT : 0) / (null !== (xT = null == wT ? void 0 : wT.devicePixelRatio) && void 0 !== xT ? xT : 1) ? tN : HN : "Desktop";
        var yT, rT, xT
      },
      Ny = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      dy = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ny],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ny],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ny],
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
      yy = "[Truncated]",
      ry = "[Unserializable]";

    function xy(TT) {
      let wT = "";
      for (let NT = 0; TT.length > NT; NT++) {
        const dT = TT.charCodeAt(NT);
        if (55296 > dT || dT > 56319) wT += 56320 > dT || dT > 57343 ? TT[NT] : "\ufffd";
        else {
          const dT = TT.charCodeAt(NT + 1);
          56320 > dT || dT > 57343 ? wT += "\ufffd" : (wT += TT[NT] + TT[NT + 1], NT++)
        }
      }
      return wT
    }

    function Yy(TT, wT) {
      if (!wT) return TT;
      let NT = [];
      try {
        NT = Object.keys(wT)
      } catch (TT) {
        NT = []
      }
      for (const dT of NT) {
        let NT;
        try {
          NT = wT[dT]
        } catch (TT) {
          NT = ry
        }
        Object.defineProperty(TT, dT, {
          value: NT,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return TT
    }
    Date, Date;
    const Gy = 3e5;
    var oy = class {
      record(TT) {
        if ("too-large" === TT.kind) return;
        if ("retry-later" !== TT.kind) return void this.reset();
        if (!TT.retryAfterMs) return;
        const wT = this.isOpen(),
          NT = Date.now(),
          dT = Math.min(TT.retryAfterMs, Gy);
        if (!wT) return this._installedAt = NT, void(this._until = NT + dT);
        this._until = Math.max(this._until, Math.min(NT + dT, this._installedAt + Gy))
      }
      remainingMs() {
        const TT = Date.now();
        if (this._installedAt - 5e3 > TT) return this.reset(), 0;
        const wT = Math.min(Gy, Math.max(0, this._until - TT));
        return 0 === wT && this.reset(), wT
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
    const Vy = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function hy(TT, wT) {
      return "string" == typeof(NT = TT) && Vy.test(NT) ? TT : wT();
      var NT
    }

    function my(TT, wT) {
      const NT = new Error(wT);
      try {
        Object.defineProperty(NT, "name", {
          value: TT,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (TT) {}
      return NT
    }

    function Wy(TT) {
      return TT ? TT.split("#")[0] : TT
    }

    function By(TT) {
      try {
        return TT()
      } catch (TT) {
        return
      }
    }

    function Fy(TT, wT) {
      const NT = setTimeout(TT, wT);
      return null != NT && NT.unref && (null == NT || NT.unref()), NT
    }

    function Ry(TT, wT, NT) {
      return Sy.apply(this, arguments)
    }

    function Sy() {
      return (Sy = vN((function*(TT, wT, NT) {
        let dT;
        try {
          return yield Promise.race([TT, new Promise(((TT, yT) => {
            dT = Fy((() => {
              try {
                null == NT || NT(), TT()
              } catch (TT) {
                yT(TT)
              }
            }), wT)
          }))])
        } finally {
          clearTimeout(dT)
        }
      }))).apply(this, arguments)
    }

    function Ay(TT) {
      return Ay = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Ay(TT)
    }

    function Dy(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT) {
          if ("object" != Ay(TT) || !TT) return TT;
          var wT = TT[Symbol.toPrimitive];
          if (void 0 !== wT) {
            var NT = wT.call(TT, "string");
            if ("object" != Ay(NT)) return NT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(TT)
        }(TT);
        return "symbol" == Ay(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function My(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function uy(TT) {
      for (var wT = 1; arguments.length > wT; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? My(Object(NT), !0).forEach((function(wT) {
          Dy(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : My(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }
    let fy, ky, Xy, Uy;

    function ly(TT) {
      var wT;
      const NT = globalThis._posthogChunkIds,
        dT = globalThis._debugIds;
      if (!NT && !dT) return;
      const yT = NT ? Object.keys(NT) : [],
        rT = dT ? Object.keys(dT) : [];
      if (Uy && by(NT, yT, ky) && by(dT, rT, Xy)) return Uy;
      ky = NT ? uy({}, NT) : void 0, Xy = dT ? uy({}, dT) : void 0, Uy = {}, null !== (wT = fy) && void 0 !== wT || (fy = {});
      const xT = (wT, NT) => {
        for (const yT of wT) {
          const wT = NT[yT];
          if (!wT) continue;
          const rT = null == fy ? void 0 : fy[yT];
          if (rT) {
            Uy[rT] = wT;
            continue
          }
          const xT = TT(yT);
          for (let TT = xT.length - 1; TT >= 0; TT--) {
            var dT;
            const NT = null === (dT = xT[TT]) || void 0 === dT ? void 0 : dT.filename;
            if (NT) {
              Uy[NT] = wT, fy[yT] = NT;
              break
            }
          }
        }
      };
      return dT && xT(rT, dT), NT && xT(yT, NT), Uy
    }

    function by(TT, wT, NT) {
      return TT && NT ? wT.length === Object.keys(NT).length && wT.every((wT => TT[wT] === NT[wT])) : TT === NT
    }
    var gy = class {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = TT, this.stackParser = wT, this.modifiers = NT
      }
      buildFromUnknown(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const NT = wT && wT.mechanism || {
            handled: !0,
            type: "generic"
          },
          dT = this.buildCoercingContext(NT, wT, 0).apply(TT),
          yT = this.buildParsingContext(wT),
          rT = this.parseStacktrace(dT, yT);
        return {
          $exception_list: this.convertToExceptionList(rT, NT),
          $exception_level: "error"
        }
      }
      modifyFrames(TT) {
        var wT = this;
        return vN((function*() {
          for (const NT of TT) NT.stacktrace && NT.stacktrace.frames && MN(NT.stacktrace.frames) && (NT.stacktrace.frames = yield wT.applyModifiers(NT.stacktrace.frames));
          return TT
        }))()
      }
      coerceFallback(TT) {
        var wT;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (wT = TT.syntheticException) || void 0 === wT ? void 0 : wT.stack,
          synthetic: !0
        }
      }
      parseStacktrace(TT, wT) {
        var NT;
        let dT, yT;
        if (null != TT.cause && (dT = this.parseStacktrace(TT.cause, wT)), "" != TT.stack && null != TT.stack) try {
          yT = this.applyChunkIds(this.stackParser(TT.stack, TT.synthetic ? wT.skipFirstLines : 0), wT.chunkIdMap)
        } catch (TT) {}
        return uy(uy({}, TT), {}, {
          cause: dT,
          stack: yT,
          errors: null === (NT = TT.errors) || void 0 === NT ? void 0 : NT.map((TT => this.parseStacktrace(TT, wT)))
        })
      }
      applyChunkIds(TT, wT) {
        return TT.map((TT => (TT.filename && wT && (TT.chunk_id = wT[TT.filename]), TT)))
      }
      applyCoercers(TT, wT) {
        for (const NT of this.coercers)
          if (NT.match(TT)) return NT.coerce(TT, wT);
        return this.coerceFallback(wT)
      }
      applyModifiers(TT) {
        var wT = this;
        return vN((function*() {
          let NT = TT;
          for (const TT of wT.modifiers) NT = yield TT(NT);
          return NT
        }))()
      }
      convertToExceptionList(TT, wT) {
        const NT = [],
          dT = (TT, yT, rT) => {
            var xT;
            const YT = NT.length,
              GT = void 0 === yT ? uy(uy({
                type: "string" == typeof wT.type && wT.type.length > 0 ? wT.type : "generic"
              }, "boolean" == typeof wT.handled ? {
                handled: wT.handled
              } : void 0 === wT.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof wT.synthetic ? wT.synthetic : TT.synthetic,
                exception_id: YT
              }) : {
                type: "chained",
                source: rT,
                synthetic: TT.synthetic,
                exception_id: YT,
                parent_id: yT
              },
              oT = {
                type: TT.type,
                value: TT.value,
                mechanism: GT
              };
            TT.stack && (oT.stacktrace = {
              type: "raw",
              frames: TT.stack
            }), NT.push(oT), TT.cause && dT(TT.cause, YT, "cause");
            for (const wT of null !== (xT = TT.errors) && void 0 !== xT ? xT : []) dT(wT, YT, "member")
          };
        return dT(TT), NT
      }
      buildParsingContext(TT) {
        var wT;
        return {
          chunkIdMap: ly(this.stackParser),
          skipFirstLines: null !== (wT = TT.skipFirstLines) && void 0 !== wT ? wT : 1
        }
      }
      getAggregateErrors(TT) {
        try {
          if (PN(TT)) {
            let NT = Object.getPrototypeOf(TT);
            for (let dT = 0; NT && 100 > dT; dT++) {
              var wT;
              const dT = null === (wT = Object.getOwnPropertyDescriptor(NT, "constructor")) || void 0 === wT ? void 0 : wT.value;
              if ("function" == typeof dT && "AggregateError" === dT.name) {
                const wT = TT.errors;
                return MN(wT) ? wT : void 0
              }
              NT = Object.getPrototypeOf(NT)
            }
          }
        } catch (TT) {}
      }
      buildCoercingContext(TT, wT) {
        var NT = this;
        let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          yT = 0,
          rT = 0,
          xT = !1;
        const YT = new Set,
          GT = [],
          oT = {},
          VT = function(TT, wT) {
            let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const VT = hT(wT, dT),
              mT = VT.apply;
            if (VT.apply = wT => {
                GT.push(TT);
                try {
                  return mT(wT)
                } finally {
                  GT.pop()
                }
              }, dT > 4 || dT > 0 && -1 !== GT.indexOf(TT)) return NT.coerceFallback(VT);
            const WT = "object" == typeof TT && null !== TT || "function" == typeof TT;
            if (0 === dT && yT >= 50 || WT && YT.has(TT)) return;
            WT && YT.add(TT), 0 === dT && yT++;
            const BT = NT.getAggregateErrors(TT);
            let FT, RT;
            xT || (xT = !!BT);
            try {
              if (FT = NT.applyCoercers(TT, VT), !FT) throw oT
            } catch (TT) {
              if (TT === oT) return void(0 === dT && yT--);
              if (!xT) throw TT;
              FT = NT.coerceFallback(VT)
            }
            if (!BT || yT >= 50) return FT;
            try {
              RT = BT.length
            } catch (TT) {
              return FT
            }
            if (!Number.isInteger(RT) || 0 > RT || RT > 4294967295) return FT;
            const ST = [];
            for (let xT = 0; 50 > yT && 1e3 > rT && RT > xT; xT++) {
              let dT;
              rT++;
              try {
                dT = VT.next(BT[xT])
              } catch (TT) {
                yT++, dT = NT.coerceFallback(hT(wT + 1))
              }
              dT && ST.push(dT)
            }
            return uy(uy({}, FT), {}, {
              errors: ST
            })
          },
          hT = function(NT) {
            let dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return uy(uy({}, wT), {}, {
              syntheticException: 0 == NT ? wT.syntheticException : void 0,
              mechanism: 0 == NT ? TT : {},
              apply(TT) {
                const wT = VT(TT, NT, dT + 1);
                if (!wT) throw oT;
                return wT
              },
              next: TT => VT(TT, NT + 1)
            })
          },
          mT = hT(dT);
        return uy(uy({}, mT), {}, {
          apply: TT => {
            var wT;
            return null !== (wT = VT(TT, dT)) && void 0 !== wT ? wT : this.coerceFallback(mT)
          }
        })
      }
    };
    const ey = /^([a-z][a-z0-9.+-]+):/i,
      Ly = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Ey(TT) {
      if (!TT || "<anonymous>" === TT) return !1;
      const wT = ey.exec(TT);
      return !wT || Ly.includes(wT[1].toLowerCase())
    }

    function iy(TT, wT, NT, dT, yT) {
      const rT = {
        platform: TT,
        filename: wT,
        function: "<anonymous>" === NT ? "?" : NT,
        in_app: Ey(wT)
      };
      return XN(dT) || (rT.lineno = dT), XN(yT) || (rT.colno = yT), rT
    }
    const cy = (TT, wT) => {
        const NT = -1 !== TT.indexOf("safari-extension"),
          dT = -1 !== TT.indexOf("safari-web-extension");
        return NT || dT ? [-1 !== TT.indexOf("@") ? TT.split("@")[0] : "?", NT ? `safari-extension:${wT}` : `safari-web-extension:${wT}`] : [TT, wT]
      },
      Ky = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      jy = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Py = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      qy = (TT, wT) => {
        const NT = Ky.exec(TT);
        if (NT) {
          const [, TT, dT, yT] = NT;
          return iy(wT, TT, "?", +dT, +yT)
        }
        const dT = jy.exec(TT);
        if (dT) {
          if (dT[2] && 0 === dT[2].indexOf("eval")) {
            const TT = Py.exec(dT[2]);
            TT && (dT[2] = TT[1], dT[3] = TT[2], dT[4] = TT[3])
          }
          const [TT, NT] = cy(dT[1] || "?", dT[2]);
          return iy(wT, NT, TT, dT[3] ? +dT[3] : void 0, dT[4] ? +dT[4] : void 0)
        }
      },
      zy = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      sy = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ay = (TT, wT) => {
        const NT = zy.exec(TT);
        if (NT) {
          if (NT[3] && NT[3].indexOf(" > eval") > -1) {
            const TT = sy.exec(NT[3]);
            TT && (NT[1] = NT[1] || "eval", NT[3] = TT[1], NT[4] = TT[2], NT[5] = "")
          }
          let TT = NT[3],
            dT = NT[1] || "?";
          return [dT, TT] = cy(dT, TT), iy(wT, TT, dT, NT[4] ? +NT[4] : void 0, NT[5] ? +NT[5] : void 0)
        }
      },
      py = /\(error: (.*)\)/;

    function ny(TT, wT) {
      return TT.filename === wT.filename && TT.function === wT.function && TT.module === wT.module && TT.lineno === wT.lineno && TT.colno === wT.colno
    }

    function vy(TT) {
      for (let wT = 1; 10 >= wT; wT++) {
        const NT = TT.length - 2 * wT;
        if (0 > NT) break;
        let dT = !0;
        for (let yT = 0; wT > yT; yT++)
          if (!ny(TT[NT + yT], TT[NT + wT + yT])) {
            dT = !1;
            break
          } if (dT) {
          for (let dT = 0; wT > dT; dT++) TT[NT + dT] = TT[NT + wT + dT];
          return TT.length = NT + wT, {
            start: NT,
            length: wT
          }
        }
      }
    }

    function Jy(TT, wT) {
      const NT = wT.start + wT.length,
        dT = Cy(TT, wT);
      dT && TT.splice(NT + dT === TT.length ? NT : wT.start, dT)
    }

    function Oy(TT, wT) {
      let NT = wT.start;
      for (; NT > 0 && ny(TT[NT - 1], TT[NT - 1 + wT.length]);) NT--;
      return wT.start - NT
    }

    function Cy(TT, wT) {
      const NT = wT.start + wT.length;
      let dT = NT;
      for (; TT.length > dT && ny(TT[dT], TT[dT - wT.length]);) dT++;
      return dT - NT
    }

    function Zy(TT, wT) {
      const NT = wT[0];
      let dT = TT.length - (NT ? Oy(TT, NT) : 0);
      for (const yT of wT) dT -= Cy(TT, yT);
      return dT
    }

    function Iy(TT, wT, NT) {
      for (let dT = 0; TT.length > dT; dT++) {
        const yT = TT[(wT + dT) % TT.length],
          rT = TT[(NT + dT) % TT.length];
        if (yT !== rT) return rT > yT
      }
      return !1
    }
    var ty = class {
        match(TT) {
          return this.isDOMException(TT) || this.isDOMError(TT)
        }
        coerce(TT, wT) {
          const NT = UN(TT.stack);
          return {
            type: this.getType(TT),
            value: this.getValue(TT),
            stack: NT ? TT.stack : void 0,
            cause: TT.cause ? wT.next(TT.cause) : void 0,
            synthetic: !1
          }
        }
        getType(TT) {
          return this.isDOMError(TT) ? "DOMError" : "DOMException"
        }
        getValue(TT) {
          const wT = TT.name || (this.isDOMError(TT) ? "DOMError" : "DOMException");
          return TT.message ? `${wT}: ${TT.message}` : wT
        }
        isDOMException(TT) {
          return jN(TT, "DOMException")
        }
        isDOMError(TT) {
          return jN(TT, "DOMError")
        }
      },
      Qy = class {
        match(TT) {
          return PN(TT)
        }
        coerce(TT, wT) {
          var NT;
          const dT = this.getStack(TT),
            yT = void 0 === dT ? null === (NT = wT.syntheticException) || void 0 === NT ? void 0 : NT.stack : void 0,
            rT = !!yT;
          return {
            type: this.getType(TT),
            value: this.getMessage(TT, wT),
            stack: null != dT ? dT : yT,
            cause: TT.cause ? wT.next(TT.cause) : void 0,
            synthetic: rT
          }
        }
        getType(TT) {
          return TT.name || TT.constructor.name
        }
        getMessage(TT, wT) {
          const NT = TT.message;
          return String(NT.error && "string" == typeof NT.error.message ? NT.error.message : NT)
        }
        getStack(TT) {
          try {
            const wT = TT.stacktrace;
            if ("string" == typeof wT && wT.length > 0) return wT;
            const NT = TT.stack;
            return "string" == typeof NT && NT.length > 0 ? NT : void 0
          } catch (TT) {
            return
          }
        }
      },
      Hy = class {
        match(TT) {
          return !!jN(TT, "ErrorEvent") && (null != TT.error || this._hasUsableMessage(TT))
        }
        coerce(TT, wT) {
          var NT;
          if (null != TT.error) return wT.apply(TT.error);
          const dT = wT.apply(TT.message);
          return uy(uy({}, dT), {}, {
            stack: null !== (NT = this._buildLocationStack(TT)) && void 0 !== NT ? NT : dT.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(TT) {
          return UN(TT.message) && TT.message.length > 0
        }
        _buildLocationStack(TT) {
          var wT, NT;
          const dT = TT,
            yT = null !== (wT = dT.lineno) && void 0 !== wT ? wT : 0,
            rT = null !== (NT = dT.colno) && void 0 !== NT ? NT : 0;
          if (UN(dT.filename) && 0 !== dT.filename.length && 0 !== yT) return `Error\n    at ${dT.filename}:${yT}:${rT}`
        }
      };
    const Tr = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var wr = class {
      match(TT) {
        return "string" == typeof TT
      }
      coerce(TT, wT) {
        var NT;
        const [dT, yT] = this.getInfos(TT);
        return {
          type: null != dT ? dT : "Error",
          value: null != yT ? yT : TT,
          stack: null === (NT = wT.syntheticException) || void 0 === NT ? void 0 : NT.stack,
          synthetic: !0
        }
      }
      getInfos(TT) {
        let wT = "Error",
          NT = TT;
        const dT = TT.match(Tr);
        return dT && (wT = dT[1], NT = dT[2]), [wT, NT]
      }
    };
    const Nr = ["fatal", "error", "warning", "log", "info", "debug"];

    function dr(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const NT = Object.keys(TT);
      if (NT.sort(), !NT.length) return "[object has no keys]";
      for (let dT = NT.length; dT > 0; dT--) {
        const TT = NT.slice(0, dT).join(", ");
        if (wT >= TT.length) return dT === NT.length ? TT : TT.length > wT ? `${TT.slice(0,wT)}...` : TT
      }
      return ""
    }
    var yr = class {
        match(TT) {
          return "object" == typeof TT && null !== TT
        }
        coerce(TT, wT) {
          var NT, dT;
          const yT = this.getErrorPropertyFromObject(TT);
          return yT ? wT.apply(yT) : {
            type: this.getType(TT),
            value: this.getValue(TT),
            stack: null !== (NT = this.getStack(TT)) && void 0 !== NT ? NT : null === (dT = wT.syntheticException) || void 0 === dT ? void 0 : dT.stack,
            level: this.isSeverityLevel(TT.level) ? TT.level : "error",
            synthetic: !0
          }
        }
        getType(TT) {
          if (qN(TT)) return TT.constructor.name;
          const wT = "name" in TT ? TT.name : void 0;
          return UN(wT) && !lN(wT) ? wT : "Error"
        }
        getValue(TT) {
          if ("name" in TT && "string" == typeof TT.name) {
            let wT = `'${TT.name}' captured as exception`;
            return "message" in TT && "string" == typeof TT.message && (wT += ` with message: '${TT.message}'`), wT
          }
          if ("message" in TT && "string" == typeof TT.message) return TT.message;
          const wT = this.getObjectClassName(TT);
          return `${wT&&"Object"!==wT?`'${wT}'`:"Object"} captured as exception with keys: ${dr(TT)}`
        }
        isSeverityLevel(TT) {
          return UN(TT) && !lN(TT) && Nr.indexOf(TT) >= 0
        }
        getStack(TT) {
          try {
            return UN(TT.stacktrace) && TT.stacktrace.length > 0 ? TT.stacktrace : UN(TT.stack) && TT.stack.length > 0 ? TT.stack : void 0
          } catch (TT) {
            return
          }
        }
        getErrorPropertyFromObject(TT) {
          for (const wT in TT)
            if ({}.hasOwnProperty.call(TT, wT)) {
              const NT = TT[wT];
              if (PN(NT)) return NT
            }
        }
        getObjectClassName(TT) {
          try {
            const wT = Object.getPrototypeOf(TT);
            return wT ? wT.constructor.name : void 0
          } catch (TT) {
            return
          }
        }
      },
      rr = class {
        match(TT) {
          return qN(TT)
        }
        coerce(TT, wT) {
          var NT;
          const dT = TT.constructor.name;
          return {
            type: dT,
            value: `${dT} captured as exception with keys: ${dr(TT)}`,
            stack: null === (NT = wT.syntheticException) || void 0 === NT ? void 0 : NT.stack,
            synthetic: !0
          }
        }
      },
      xr = class {
        match(TT) {
          return KN(TT)
        }
        coerce(TT, wT) {
          var NT;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(TT)}`,
            stack: null === (NT = wT.syntheticException) || void 0 === NT ? void 0 : NT.stack,
            synthetic: !0
          }
        }
      },
      Yr = class {
        match(TT) {
          return jN(TT, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(TT)
        }
        isCustomEventWrappingRejection(TT) {
          if (!qN(TT)) return !1;
          try {
            const wT = TT.detail;
            return null != wT && "object" == typeof wT && "reason" in wT
          } catch (TT) {
            return !1
          }
        }
        coerce(TT, wT) {
          var NT;
          const dT = this.getUnhandledRejectionReason(TT);
          return KN(dT) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(dT)}`,
            stack: null === (NT = wT.syntheticException) || void 0 === NT ? void 0 : NT.stack,
            synthetic: !0
          } : wT.apply(dT)
        }
        getUnhandledRejectionReason(TT) {
          try {
            if ("reason" in TT) return TT.reason;
            if ("detail" in TT && null != TT.detail && "object" == typeof TT.detail && "reason" in TT.detail) return TT.detail.reason
          } catch (TT) {}
          return TT
        }
      };
    const Gr = "$message",
      or = "$timestamp",
      Vr = new Set([Gr, or]),
      hr = {
        enabled: !0,
        max_bytes: 32768
      };

    function mr(TT) {
      var wT;
      return TT ? {
        enabled: null !== (wT = TT.enabled) && void 0 !== wT ? wT : hr.enabled,
        max_bytes: Br(TT.max_bytes, hr.max_bytes)
      } : uy({}, hr)
    }
    var Wr = class {
      constructor(TT) {
        this._entries = [], this._totalBytes = 0, this._config = mr(TT)
      }
      setConfig(TT) {
        this._config = mr(TT), this._trimToMaxBytes()
      }
      add(TT) {
        const wT = function(TT) {
          let wT;
          try {
            wT = RN(TT)
          } catch (TT) {
            return
          }
          try {
            const TT = JSON.parse(wT);
            if (!fN(TT)) return;
            const NT = TT,
              dT = NT[Gr],
              yT = NT[or];
            if (!UN(dT) || 0 === dT.trim().length) return;
            if (!UN(yT) && !eN(yT)) return;
            return {
              step: NT,
              json: wT
            }
          } catch (TT) {
            return
          }
        }(TT);
        if (!wT) return;
        const NT = function(TT) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(TT).length;
          const wT = encodeURIComponent(TT);
          let NT = 0;
          for (let dT = 0; wT.length > dT; dT++) "%" === wT[dT] ? (NT += 1, dT += 2) : NT += 1;
          return NT
        }(wT.json);
        NT > this._config.max_bytes || (this._entries.push({
          step: wT.step,
          bytes: NT
        }), this._totalBytes += NT, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((TT => TT.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const TT = this._entries.shift();
          TT && (this._totalBytes -= TT.bytes)
        }
      }
    };

    function Br(TT, wT) {
      if (!eN(TT) || 1 / 0 === TT || -1 / 0 === TT) return wT;
      const NT = Math.floor(TT);
      return 0 > NT ? wT : NT
    }
    const Fr = TT => {
      if ("string" != typeof TT) return TT;
      try {
        return JSON.parse(TT)
      } catch (yT) {
        return TT
      }
    };

    function Rr(TT) {
      return "string" == typeof TT || TT
    }

    function Sr(TT) {
      return "string" == typeof TT ? TT : void 0
    }
    const Ar = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Dr = "NativeGzipValidationError",
      Mr = TT => TT.length >= 2 && 31 === TT[0] && 139 === TT[1],
      ur = (TT, wT) => TT === VN.GZipJS || wT === VN.GZipJS || "gzip" === wT,
      fr = TT => !(!TT || "object" != typeof TT) && "NotReadableError" === ("name" in TT ? String(TT.name) : "");
    let kr;
    const Xr = TT => {
        throw my(Dr, `Native gzip produced invalid output: ${TT}`)
      },
      Ur = (lr = vN((function*(TT, wT) {
        18 > TT.size && Xr("too-short");
        const NT = new Uint8Array(yield TT.slice(0, 10).arrayBuffer());
        Mr(NT) && 8 === NT[2] || Xr("invalid-header");
        const dT = new DataView(yield TT.slice(TT.size - 8).arrayBuffer());
        dT.getUint32(0, !0) !== (TT => {
          const wT = (() => {
            if (kr) return kr;
            kr = [];
            for (let TT = 0; 256 > TT; TT++) {
              let wT = TT;
              for (let TT = 0; 8 > TT; TT++) wT = 1 & wT ? 3988292384 ^ wT >>> 1 : wT >>> 1;
              kr[TT] = wT >>> 0
            }
            return kr
          })();
          let NT = 4294967295;
          for (let dT = 0; TT.length > dT; dT++) NT = wT[255 & (NT ^ TT[dT])] ^ NT >>> 8;
          return (4294967295 ^ NT) >>> 0
        })(wT) && Xr("invalid-crc");
        const yT = wT.length >>> 0;
        dT.getUint32(4, !0) !== yT && Xr("invalid-size")
      })), function(TT, wT) {
        return lr.apply(this, arguments)
      });
    var lr;

    function br() {
      return br = vN((function*(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          NT = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const wT = (new TextEncoder).encode(TT),
            NT = new globalThis.CompressionStream("gzip"),
            yT = NT.writable.getWriter(),
            rT = yT.write(wT).then((() => yT.close())).catch((dT = vN((function*(TT) {
              try {
                yield yT.abort(TT)
              } catch (TT) {}
              throw TT
            })), function(TT) {
              return dT.apply(this, arguments)
            })),
            xT = new Response(NT.readable).blob(),
            [YT] = yield Promise.all([xT, rT]);
          return yield Ur(YT, wT), YT
        } catch (TT) {
          if (null == NT ? void 0 : NT.rethrow) throw TT;
          return wT && console.error("Failed to gzip compress data", TT), null
        }
        var dT
      })), br.apply(this, arguments)
    }

    function gr(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if ({}.hasOwnProperty.call(TT, dT)) {
            if (wT.includes(dT)) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; rT.length > dT; dT++) wT.includes(NT = rT[dT]) || {}.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    const er = "[redacted]",
      Lr = /^[A-Za-z0-9+/\n\r]+=*$/,
      Er = /^[A-Za-z0-9_-]+={0,2}$/,
      ir = /[-_]/,
      cr = /^data:[^,\s]*;base64,/i,
      Kr = /^[A-Za-z0-9+/_-]+={0,2}$/,
      jr = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Pr = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      qr = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      zr = /[\s<>"]/,
      sr = new RegExp(qr.source, "i"),
      ar = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      pr = new RegExp(`^${ar.source}`, "i"),
      nr = new RegExp(ar.source, "gi"),
      vr = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Jr = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Or = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Cr = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Zr = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Ir = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      tr = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Qr = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Hr = /\d+/g,
      Tx = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      wx = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Nx(TT) {
      return function(TT) {
        return Pr.test(TT)
      }(TT) || vr.test(TT) || Jr.test(TT)
    }

    function dx(TT) {
      return TT.split("&", 129).length > 128
    }

    function yx(TT, wT, NT) {
      return Nx(TT) || wT.includes(";") && function(TT) {
        return TT.split(";").some((TT => Nx(TT.split("=", 1)[0])))
      }(wT) ? er : sr.test(wT) ? NT ? Vx(wT, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : er : wT
    }

    function rx(TT, wT) {
      const NT = new URLSearchParams;
      let dT = !1,
        yT = !1;
      for (const [rT, xT] of new URLSearchParams(TT)) {
        const TT = hx(rT),
          YT = hx(xT);
        dT || (dT = TT !== rT || YT !== xT);
        const GT = yx(TT, YT, wT);
        dT || (dT = GT !== YT), yT = Nx(TT) || GT !== YT, NT.append(TT, GT)
      }
      return {
        changed: dT,
        lastFieldSensitive: yT,
        serialized: NT.toString()
      }
    }

    function xx(TT, wT) {
      if (!TT.includes("=")) return {
        value: Yx(TT, wT),
        lastFieldSensitive: !1
      };
      const NT = rx(TT, wT);
      return {
        value: NT.changed ? NT.serialized : TT,
        lastFieldSensitive: NT.lastFieldSensitive
      }
    }

    function Yx(TT, wT) {
      return wT ? Vx(TT, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : sr.test(TT) ? er : TT
    }

    function Gx(TT, wT, NT) {
      return "#" === TT ? !wT.fragment && (wT.fragment = !0) : "?" === TT && (wT.fragment ? "=" !== NT && !wT.fragmentQuery && (wT.fragmentQuery = !0) : !wT.query && (wT.query = !0))
    }

    function ox(TT, wT) {
      var NT;
      if (TT.length > 8192 && pr.test(TT)) return er;
      const {
        address: dT,
        suffix: yT
      } = wT.stripPunctuation ? function(TT) {
        let wT = TT.length;
        for (; wT > 0 && ".,;:!?)]}'".includes(TT[wT - 1]);) wT--;
        return {
          address: TT.slice(0, wT),
          suffix: TT.slice(wT)
        }
      }(TT) : {
        address: TT,
        suffix: ""
      };
      let rT;
      try {
        rT = new URL(dT)
      } catch (TT) {
        return er + yT
      }
      const xT = rT.search.slice(1),
        YT = "" !== rT.hash,
        GT = function(TT) {
          const wT = TT.slice(1),
            NT = wT.indexOf("?");
          return 0 > NT ? {
            head: wT,
            tail: null
          } : {
            head: wT.slice(0, NT),
            tail: wT.slice(NT + 1)
          }
        }(rT.hash);
      if (dx(xT) || dx(GT.head) || dx(null !== (NT = GT.tail) && void 0 !== NT ? NT : "")) return er + yT;
      let oT = !1;
      (rT.username || rT.password) && (rT.username = er, rT.password = "", oT = !0);
      const VT = rx(xT, wT.allowNestedUrls);
      VT.changed && (rT.search = VT.serialized, oT = !0);
      const hT = xx(GT.head, wT.allowNestedUrls),
        mT = null === GT.tail ? null : (WT = GT.tail, hT.lastFieldSensitive ? {
          value: "" === WT ? "" : er,
          lastFieldSensitive: !0
        } : xx(WT, wT.allowNestedUrls));
      var WT;
      const BT = null === mT ? hT.value : `${hT.value}?${mT.value}`;
      BT !== rT.hash.slice(1) && (rT.hash = BT, oT = !0);
      const FT = YT ? null != mT ? mT : hT : VT;
      return (oT ? hx(rT.toString()) : dT) + (FT.lastFieldSensitive ? "" : yT)
    }

    function Vx(TT, wT) {
      return TT.replace(qr, (NT => function(TT, wT) {
        const NT = function(TT) {
          if (!TT.includes("://")) return [];
          const wT = [...TT.matchAll(nr)].map((TT => TT.index)),
            NT = [],
            dT = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let yT = 0,
            rT = !1,
            xT = "";
          for (let YT = 0; TT.length > YT && wT.length > yT; YT++) {
            wT[yT] === YT && (YT > 0 && "=" !== xT && NT.push(YT), yT++);
            const GT = TT[YT];
            Gx(GT, dT, xT) ? (xT = GT, rT = !0) : rT && "=&".includes(GT) && (xT = GT)
          }
          return NT
        }(TT);
        if (0 === NT.length) return ox(TT, wT);
        let dT = "",
          yT = 0;
        for (const rT of NT) dT += ox(TT.slice(yT, rT), uy(uy({}, wT), {}, {
          stripPunctuation: !1
        })), yT = rT;
        return dT + ox(TT.slice(yT), wT)
      }(NT, uy(uy({}, wT), {}, {
        stripPunctuation: wT.stripPunctuation && NT.length !== TT.length
      }))))
    }

    function hx(TT) {
      return TT.replace(jr, er)
    }

    function mx(TT) {
      let wT = 0,
        NT = !1;
      for (let dT = TT.length - 1; dT >= 0; dT--) {
        let yT = TT.charCodeAt(dT) - 48;
        if (0 > yT || yT > 9) return !1;
        NT && (yT *= 2, yT > 9 && (yT -= 9)), wT += yT, NT = !NT
      }
      return wT % 10 == 0
    }

    function Wx(TT) {
      const wT = [];
      for (let rT = Hr.exec(TT); null !== rT; rT = Hr.exec(TT)) wT.push({
        digits: rT[0],
        start: rT.index,
        end: rT.index + rT[0].length
      });
      let NT = "",
        dT = 0,
        yT = 0;
      for (; wT.length > yT;) {
        let rT = "",
          xT = -1;
        for (let TT = yT; wT.length > TT && (rT += wT[TT].digits, 19 >= rT.length); TT++) rT.length >= 13 && mx(rT) && (xT = TT);
        0 > xT ? yT++ : (NT += TT.slice(dT, wT[yT].start) + er, dT = wT[xT].end, yT = xT + 1)
      }
      return NT + TT.slice(dT)
    }
    const Bx = {}.propertyIsEnumerable;

    function Fx(TT, wT) {
      try {
        return Ax(TT, wT, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (TT) {
        return []
      }
    }

    function Rx(TT, wT, NT, dT) {
      if (0 >= NT.remainingNodes) return {
        stringValue: yy
      };
      if (NT.remainingNodes--, EN(TT)) return {
        boolValue: TT
      };
      if ("bigint" == typeof TT) return function(TT, wT) {
        const NT = TT.toString(),
          dT = BigInt("9223372036854775808");
        return TT >= dT || -dT > TT ? (null == wT || wT.debug(`Attribute ${NT} is outside the int64 range; encoding it as a string`), {
          stringValue: NT
        }) : {
          intValue: NT
        }
      }(TT, wT);
      if ("number" == typeof TT) {
        if (!Number.isFinite(TT)) return {
          stringValue: String(TT)
        };
        if (Number.isInteger(TT)) {
          if (Number.isSafeInteger(TT)) return {
            intValue: String(TT)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(TT)
          };
          const NT = BigInt(TT).toString();
          return TT >= 0x8000000000000000 || -0x8000000000000000 > TT ? (null == wT || wT.debug(`Attribute ${NT} is outside the int64 range; encoding it as a string`), {
            stringValue: NT
          }) : {
            intValue: NT
          }
        }
        return {
          doubleValue: TT
        }
      }
      if ("string" == typeof TT) return {
        stringValue: xy(TT)
      };
      if ("function" == typeof TT) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof TT) return {
        stringValue: String(TT)
      };
      if ("object" == typeof TT && null !== TT) {
        if (NT.ancestors.has(TT)) return {
          stringValue: "[Circular]"
        };
        if (dT >= 20) return {
          stringValue: yy
        };
        if (TT instanceof Date) {
          const wT = TT.getTime(),
            NT = Number.isFinite(wT) ? TT.toISOString() : String(TT);
          return {
            stringValue: "string" == typeof NT ? xy(NT) : String(NT)
          }
        }
        NT.ancestors.add(TT);
        try {
          try {
            const yT = TT.toJSON;
            if ("function" == typeof yT) return Rx(yT.call(TT), wT, NT, dT + 1)
          } catch (TT) {}
          return MN(TT) ? {
            arrayValue: {
              values: Sx(TT, wT, NT, dT + 1)
            }
          } : {
            kvlistValue: {
              values: Ax(TT, wT, NT, dT + 1)
            }
          }
        } finally {
          NT.ancestors.delete(TT)
        }
      }
      return {
        stringValue: xy(String(TT))
      }
    }

    function Sx(TT, wT, NT, dT) {
      const yT = [],
        rT = Math.min(TT.length, 1e3);
      let xT = 0;
      for (; rT > xT && NT.remainingNodes > 0; xT++) try {
        const rT = xT in TT ? TT[xT] : void 0;
        if (gN(rT)) continue;
        yT.push(Rx(rT, wT, NT, dT))
      } catch (TT) {
        yT.push({
          stringValue: ry
        })
      }
      return TT.length > xT && yT.push({
        stringValue: yy
      }), yT
    }

    function Ax(TT, wT, NT, dT) {
      const yT = [];
      for (const rT in TT)
        if (Bx.call(TT, rT)) {
          if (!rT) {
            null == wT || wT.debug("Dropping an attribute with an empty key");
            continue
          }
          if (yT.length >= 1e3 || 0 >= NT.remainingNodes) {
            null == wT || wT.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const xT = TT[rT];
            if (bN(xT) || XN(xT)) continue;
            yT.push({
              key: xy(rT),
              value: Rx(xT, wT, NT, dT)
            })
          } catch (TT) {
            yT.push({
              key: xy(rT),
              value: {
                stringValue: ry
              }
            })
          }
        } return yT
    }

    function Dx(TT, wT, NT) {
      return uy(uy(uy(uy({}, Yy({}, TT.resourceAttributes)), {}, {
        "service.name": TT.serviceName || "unknown_service"
      }, TT.environment && {
        "deployment.environment": TT.environment
      }), TT.serviceVersion && {
        "service.version": TT.serviceVersion
      }), {}, {
        "telemetry.sdk.name": wT,
        "telemetry.sdk.version": NT
      })
    }
    const Mx = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function ux(TT, wT) {
      const NT = Yy({}, TT),
        dT = {};
      for (const yT of Mx)({}).hasOwnProperty.call(NT, yT) && (dT[yT] = NT[yT], delete NT[yT]);
      return [...Fx(NT, wT), ...Fx(dT, wT)]
    }
    const fx = {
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
      kx = {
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
      Xx = kx.info;

    function Ux(TT) {
      try {
        return xy(String(TT))
      } catch (TT) {
        return ry
      }
    }

    function lx(TT, wT, NT, dT) {
      const yT = TT.level || "info",
        {
          text: rT,
          number: xT
        } = kx[yT] || Xx,
        YT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(TT) + "000000"
        }(eN(dT) ? dT : void 0),
        GT = {};
      wT.distinctId && (GT.posthogDistinctId = wT.distinctId), wT.sessionId && (GT.sessionId = wT.sessionId), wT.windowId && (GT["window.id"] = wT.windowId), gN(wT.sessionStartTimestamp) || (GT.sessionStartTimestamp = String(wT.sessionStartTimestamp)), gN(wT.lastActivityTimestamp) || (GT.lastActivityTimestamp = String(wT.lastActivityTimestamp)), wT.currentUrl && (GT["url.full"] = wT.currentUrl), wT.screenName && (GT["screen.name"] = wT.screenName), wT.appState && (GT["app.state"] = wT.appState), wT.activeFeatureFlags && wT.activeFeatureFlags.length > 0 && (GT.feature_flags = wT.activeFeatureFlags);
      const oT = uy({}, GT),
        VT = TT.attributes;
      if (VT) {
        let TT = [];
        try {
          TT = Object.keys(VT)
        } catch (wT) {
          TT = []
        }
        for (const NT of TT) {
          let TT;
          try {
            TT = VT[NT]
          } catch (wT) {
            TT = ry
          }
          Object.defineProperty(oT, NT, {
            value: TT,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const hT = {
        timeUnixNano: YT,
        observedTimeUnixNano: YT,
        severityNumber: xT,
        severityText: rT,
        body: {
          stringValue: Ux(TT.body)
        },
        attributes: Fx(oT, NT)
      };
      return TT.trace_id && (hT.traceId = TT.trace_id), TT.span_id && (hT.spanId = TT.span_id), XN(TT.trace_flags) || (hT.flags = TT.trace_flags), hT
    }

    function bx(TT, wT, NT) {
      return Dx(TT, wT, NT)
    }

    function gx(TT, wT, NT, dT) {
      return {
        resourceLogs: [{
          resource: {
            attributes: ux(wT)
          },
          scopeLogs: [{
            scope: {
              name: NT,
              version: dT
            },
            logRecords: TT
          }]
        }]
      }
    }
    var ex = class {
      constructor(TT) {
        this._onFire = TT, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(TT) {
        this.clear(), this._firesAt = Date.now() + TT, this._timer = Fy((() => {
          this._timer = void 0, this._onFire()
        }), TT)
      }
      armNoEarlierThan(TT) {
        this._timer && Date.now() + TT <= this._firesAt || this.arm(TT)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Lx() {
      return .75 + .5 * Math.random()
    }

    function Ex(TT, wT, NT, dT) {
      const yT = Math.min(Math.max(0, wT - 1), 6),
        rT = TT * Math.pow(2, yT);
      return Math.round((void 0 === dT ? rT : Math.min(rT, Math.max(dT, TT))) * NT)
    }
    var ix = class {
      constructor(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          xT = arguments.length > 6 ? arguments[6] : void 0;
        var YT;
        this._instance = TT, this._config = wT, this._logger = NT, this._getContext = dT, this._onReady = yT, this._waitForStoragePersist = rT, this._scopeName = xT, this._flushTimer = new ex((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new oy, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = wT.maxBufferSize, this._maxQueueSize = Math.max(null !== (YT = wT.maxQueueSize) && void 0 !== YT ? YT : wT.maxBufferSize, wT.maxBufferSize), this._flushIntervalMs = wT.flushIntervalMs, this._maxBatchRecordsPerPost = wT.maxBatchRecordsPerPost, this._rateCapWindowMs = wT.rateCapWindowMs, this._maxLogsPerInterval = wT.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(oN.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(TT, wT) {
        var NT;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == TT ? void 0 : TT.body)) return;
        const dT = this._runBeforeSend(TT);
        if (null === dT) return;
        if (!dT.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const yT = {
          record: lx(dT, null !== (NT = null == wT ? void 0 : wT.context) && void 0 !== NT ? NT : this._getContext(), this._logger, null == wT ? void 0 : wT.occurredAtMs)
        };
        this._onReady((() => this._enqueue(yT)))
      }
      _runBeforeSend(TT) {
        const wT = this._config.beforeSend;
        if (!wT) return TT;
        const NT = MN(wT) ? wT : [wT];
        let dT = TT;
        for (const yT of NT) try {
          const TT = yT(dT);
          if (!TT) return this._logger.info("Log was rejected in beforeSend function"), null;
          dT = TT
        } catch (TT) {
          return this._logger.error("Error in beforeSend function for log:", TT), null
        }
        return dT
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const TT = Date.now(),
          wT = TT - this._intervalWindowStart;
        return this._rateCapWindowMs > wT && wT >= 0 || (this._intervalWindowStart = TT, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var TT = this;
        return vN((function*() {
          if (!TT._instance.isDisabled) return TT._flushPromise || (TT._flushPromise = TT._flushInner().finally((() => {
            TT._flushPromise = null
          }))), TT._flushPromise
        }))()
      }
      _flushInner() {
        var TT = this;
        return vN((function*() {
          var wT;
          TT._flushTimer.clear();
          let NT = null !== (wT = TT._instance.getPersistedProperty(oN.LogsQueue)) && void 0 !== wT ? wT : [];
          if (0 === NT.length) return;
          const dT = NT.length;
          let yT = 0;
          for (; NT.length > 0 && dT > yT;) {
            var rT, xT;
            const wT = TT._queueGeneration;
            TT._evictedSinceAdvance = 0;
            const dT = Math.min(NT.length, TT._maxBatchRecordsPerPost),
              YT = NT.slice(0, dT),
              GT = gx(YT.map((TT => TT.record)), TT._buildResourceAttributes(), null !== (rT = TT._scopeName) && void 0 !== rT ? rT : TT._instance.getLibraryId(), TT._instance.getLibraryVersion()),
              oT = yield TT._instance._sendLogsBatch(GT);
            if (TT._queueGeneration !== wT) return;
            if ("too-large" === oT.kind && YT.length > 1) TT._maxBatchRecordsPerPost = Math.max(1, Math.floor(YT.length / 2)), TT._logger.warn(`Logs batch of size ${YT.length} was too large for the ingestion endpoint, reducing batch size to ${TT._maxBatchRecordsPerPost}`);
            else {
              if (TT._retryAfter.record(oT), TT._flushTimer.pending && TT._flushTimer.arm(Math.max(TT._flushIntervalMs, TT._retryAfter.remainingMs())), "retry-later" === oT.kind) throw oT.error;
              if ("too-large" === oT.kind ? TT._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === oT.kind && TT._config.maxBatchRecordsPerPost > TT._maxBatchRecordsPerPost && (TT._maxBatchRecordsPerPost = Math.min(TT._config.maxBatchRecordsPerPost, TT._maxBatchRecordsPerPost + 1)), yield TT._persistQueueAdvance(YT.length), NT = null !== (xT = TT._instance.getPersistedProperty(oN.LogsQueue)) && void 0 !== xT ? xT : [], yT += YT.length, "fatal" === oT.kind) throw oT.error
            }
          }
        }))()
      }
      _persistQueueAdvance(TT) {
        var wT = this;
        return vN((function*() {
          var NT;
          const dT = Math.max(0, TT - wT._evictedSinceAdvance),
            yT = null !== (NT = wT._instance.getPersistedProperty(oN.LogsQueue)) && void 0 !== NT ? NT : [];
          wT._instance.setPersistedProperty(oN.LogsQueue, yT.slice(dT)), yield wT._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return bx(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(TT) {
        var wT;
        if (this._instance.optedOut) return;
        const NT = null !== (wT = this._instance.getPersistedProperty(oN.LogsQueue)) && void 0 !== wT ? wT : [];
        this._maxQueueSize > NT.length || (NT.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), NT.push(TT), this._instance.setPersistedProperty(oN.LogsQueue, NT), this._maxBufferSize > NT.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Ex(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const TT = this._instance.getPersistedProperty(oN.LogsQueue);
        return !!TT && TT.length > 0
      }
      shutdown(TT) {
        var wT = this;
        return vN((function*() {
          wT._flushTimer.clear();
          const NT = wT.flush().catch((() => {}));
          void 0 !== TT ? yield Ry(NT, TT): yield NT
        }))()
      }
      flushWithTimeout(TT) {
        var wT = this;
        return vN((function*() {
          const NT = wT.flush();
          yield Ry(NT, TT, (() => {
            NT.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (TT => {
          this._consecutiveFlushFailures++, this._flushJitter = Lx(), this._logger.error("PostHog logs flush failed:", TT)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const cx = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Kx(TT) {
      return String(TT) + "000000"
    }

    function jx(TT, wT, NT, dT) {
      let yT = "";
      return dT && (yT = Object.keys(dT).sort().map((TT => `${JSON.stringify(TT)}:${JSON.stringify(dT[TT])}`)).join(",")), `${TT}\0${wT}\0${null!=NT?NT:""}\0${yT}`
    }
    var Px = class {
      constructor(TT, wT, NT) {
        this._instance = TT, this._config = wT, this._logger = NT, this._series = new Map, this._flushTimer = new ex((() => this.flush().catch((TT => {
          this._logger.error("Metrics flush failed:", TT)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new oy, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: TT,
          type: "count",
          value: wT,
          unit: null == NT ? void 0 : NT.unit,
          attributes: null == NT ? void 0 : NT.attributes
        })
      }
      gauge(TT, wT, NT) {
        this._capture({
          name: TT,
          type: "gauge",
          value: wT,
          unit: null == NT ? void 0 : NT.unit,
          attributes: null == NT ? void 0 : NT.attributes
        })
      }
      histogram(TT, wT, NT) {
        this._capture({
          name: TT,
          type: "histogram",
          value: wT,
          unit: null == NT ? void 0 : NT.unit,
          attributes: null == NT ? void 0 : NT.attributes
        })
      }
      flush() {
        var TT = this;
        const wT = this._flushPromise,
          NT = function() {
            var NT = vN((function*() {
              wT && (yield wT.catch((() => {}))), yield TT._doFlush()
            }));
            return function() {
              return NT.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === NT && (this._flushPromise = null)
          }));
        return this._flushPromise = NT, NT
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const TT = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(TT)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(TT) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const wT = this._runBeforeSend(TT);
        if (null === wT) return;
        if (!wT.name || "string" != typeof wT.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof wT.value || !Number.isFinite(wT.value)) return void this._logger.warn(`Dropping metric '${wT.name}': value must be a finite number`);
        if ("count" === wT.type && 0 > wT.value) return void this._logger.warn(`Dropping count '${wT.name}': counters are monotonic, value must be >= 0`);
        let NT, dT;
        try {
          NT = wT.attributes ? uy({}, wT.attributes) : void 0, dT = jx(wT.type, wT.name, wT.unit, NT)
        } catch (TT) {
          return void this._logger.warn(`Dropping metric '${wT.name}': attributes could not be serialized`, TT)
        }
        let yT = this._series.get(dT);
        if (!yT) {
          if (!this._admitNewSeries()) return;
          yT = {
            name: wT.name,
            type: wT.type,
            unit: wT.unit,
            attributes: NT,
            windowStartMs: Date.now()
          }, this._series.set(dT, yT)
        }
        const rT = this._typeByName.get(wT.name);
        void 0 === rT ? this._typeByName.set(wT.name, wT.type) : rT === wT.type || this._typeCollisionWarned.has(wT.name) || (this._typeCollisionWarned.add(wT.name), this._logger.warn(`Metric name '${wT.name}' is already used as a ${rT}; recording it as a ${wT.type} too will blend both series in charts. Use a distinct name.`)), this._fold(yT, wT.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(TT, wT) {
        switch (TT.type) {
          case "count":
            var NT;
            TT.total = (null !== (NT = TT.total) && void 0 !== NT ? NT : 0) + wT;
            break;
          case "gauge":
            TT.last = wT;
            break;
          case "histogram": {
            TT.hist || (TT.hist = {
              count: 0,
              sum: 0,
              min: wT,
              max: wT,
              bucketCounts: new Array(cx.length + 1).fill(0)
            });
            const NT = TT.hist;
            NT.count += 1, NT.sum += wT, NT.min = Math.min(NT.min, wT), NT.max = Math.max(NT.max, wT), NT.bucketCounts[function(TT, wT) {
              for (let NT = 0; wT.length > NT; NT++)
                if (wT[NT] >= TT) return NT;
              return wT.length
            }(wT, cx)] += 1;
            break
          }
        }
      }
      _runBeforeSend(TT) {
        const wT = this._config.beforeSend;
        if (!wT) return TT;
        const NT = MN(wT) ? wT : [wT];
        let dT = TT;
        for (const yT of NT) try {
          const TT = yT(dT);
          if (!TT) return this._logger.info("Metric was rejected in beforeSend function"), null;
          dT = TT
        } catch (TT) {
          return this._logger.error("Error in beforeSend function for metric:", TT), null
        }
        return dT
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Ex(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var TT = this;
        return vN((function*() {
          if (TT._flushTimer.clear(), 0 === TT._series.size) return;
          const wT = TT._series;
          TT._series = new Map, TT._seriesCapWarned = !1, TT._typeByName = new Map, TT._typeCollisionWarned = new Set;
          const NT = TT._generation,
            dT = yield TT._instance._sendMetricsBatch(TT._buildPayload(wT));
          if (NT === TT._generation) switch (TT._retryAfter.record(dT), "retry-later" === dT.kind ? (TT._consecutiveFlushFailures++, TT._flushJitter = Lx()) : (TT._consecutiveFlushFailures = 0, TT._flushJitter = 1), TT._flushTimer.pending && TT._flushTimer.arm(TT._nextFlushDelay()), dT.kind) {
            case "ok":
              return;
            case "retry-later":
              return TT._mergeWindowBack(wT), void TT._flushTimer.armNoEarlierThan(TT._nextFlushDelay());
            case "too-large":
              return void TT._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void TT._logger.error("Failed to send metrics batch:", dT.error)
          }
        }))()
      }
      _buildPayload(TT) {
        return wT = this._buildMetrics(TT), NT = function(TT, wT, NT) {
          return Dx(TT, wT, NT)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), dT = this._instance.getLibraryId(), yT = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: ux(NT)
            },
            scopeMetrics: [{
              scope: {
                name: dT,
                version: yT
              },
              metrics: wT
            }]
          }]
        };
        var wT, NT, dT, yT
      }
      _buildMetrics(TT) {
        const wT = Kx(Date.now()),
          NT = new Map;
        for (const xT of TT.values()) {
          var dT;
          const TT = jx(xT.type, xT.name, xT.unit, void 0);
          let YT = NT.get(TT);
          YT || (YT = uy({
            name: xT.name
          }, xT.unit && {
            unit: xT.unit
          }), "count" === xT.type ? YT.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === xT.type ? YT.gauge = {
            dataPoints: []
          } : YT.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, NT.set(TT, YT));
          const GT = Fx(null !== (dT = xT.attributes) && void 0 !== dT ? dT : {}, this._logger),
            oT = Kx(xT.windowStartMs);
          if ("count" === xT.type) {
            var yT;
            const TT = {
              attributes: GT,
              startTimeUnixNano: oT,
              timeUnixNano: wT,
              asDouble: null !== (yT = xT.total) && void 0 !== yT ? yT : 0
            };
            YT.sum.dataPoints.push(TT)
          } else if ("gauge" === xT.type) {
            var rT;
            const TT = {
              attributes: GT,
              timeUnixNano: wT,
              asDouble: null !== (rT = xT.last) && void 0 !== rT ? rT : 0
            };
            YT.gauge.dataPoints.push(TT)
          } else xT.hist && YT.histogram.dataPoints.push({
            attributes: GT,
            startTimeUnixNano: oT,
            timeUnixNano: wT,
            count: xT.hist.count,
            sum: xT.hist.sum,
            min: xT.hist.min,
            max: xT.hist.max,
            bucketCounts: xT.hist.bucketCounts,
            explicitBounds: cx
          })
        }
        return Array.from(NT.values())
      }
      _mergeWindowBack(TT) {
        for (const [dT, yT] of TT) {
          const TT = this._series.get(dT);
          if (TT) switch (TT.windowStartMs = Math.min(TT.windowStartMs, yT.windowStartMs), TT.type) {
            case "count":
              var wT, NT;
              TT.total = (null !== (wT = TT.total) && void 0 !== wT ? wT : 0) + (null !== (NT = yT.total) && void 0 !== NT ? NT : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (yT.hist)
                if (TT.hist) {
                  TT.hist.count += yT.hist.count, TT.hist.sum += yT.hist.sum, TT.hist.min = Math.min(TT.hist.min, yT.hist.min), TT.hist.max = Math.max(TT.hist.max, yT.hist.max);
                  for (let wT = 0; TT.hist.bucketCounts.length > wT; wT++) TT.hist.bucketCounts[wT] += yT.hist.bucketCounts[wT]
                } else TT.hist = yT.hist
          } else this._admitNewSeries() && this._series.set(dT, yT)
        }
      }
    };
    const qx = function(TT) {
        let {
          debugEnabled: wT
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const NT = {
          _log(NT) {
            let dT;
            try {
              dT = typeof window > "u" ? void 0 : window
            } catch (TT) {
              return
            }
            for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
            dT && (yT.DEBUG || dT.POSTHOG_DEBUG || wT) && !XN(dT.console) && dT.console && ("__rrweb_original__" in dT.console[NT] ? dT.console[NT].__rrweb_original__ : dT.console[NT])(TT, ...xT)
          },
          debug() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            NT._log("debug", ...wT)
          },
          info() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            NT._log("log", ...wT)
          },
          warn() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            NT._log("warn", ...wT)
          },
          error() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            NT._log("error", ...wT)
          },
          critical() {
            for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
            console.error(TT, ...NT)
          },
          uninitializedWarning(TT) {
            NT.error(`You must initialize PostHog before calling ${TT}`)
          },
          createLogger: (wT, NT) => qx(`${TT} ${wT}`, NT)
        };
        return NT
      },
      zx = qx("[PostHog.js]"),
      sx = zx.createLogger;

    function ax(TT, wT) {
      MN(TT) && TT.forEach(wT)
    }

    function px(TT, wT) {
      if (!gN(TT))
        if (MN(TT)) TT.forEach(wT);
        else if ((TT => TT instanceof FormData)(TT)) TT.forEach(((TT, NT) => wT(TT, NT)));
      else
        for (const NT in TT) AN.call(TT, NT) && wT(TT[NT], NT)
    }
    const nx = function(TT) {
      for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
      for (const yT of NT)
        for (const wT in yT) void 0 !== yT[wT] && (TT[wT] = yT[wT]);
      return TT
    };

    function vx(TT) {
      const wT = Object.keys(TT);
      let NT = wT.length;
      const dT = new Array(NT);
      for (; NT--;) dT[NT] = [wT[NT], TT[wT[NT]]];
      return dT
    }
    const Jx = function(TT) {
        return function() {
          try {
            for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
            return TT.apply(this, NT)
          } catch (TT) {
            zx.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), zx.critical(TT)
          }
        }
      },
      Ox = function(TT) {
        const wT = {};
        return px(TT, (function(TT, NT) {
          (UN(TT) && TT.length > 0 || eN(TT)) && (wT[NT] = TT)
        })), wT
      };

    function Cx(TT) {
      const wT = uy({}, TT);
      for (const NT of ["name", "message", "stack", "cause", "errors"]) try {
        NT in TT && (wT[NT] = TT[NT])
      } catch (TT) {}
      return wT
    }
    const Zx = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Ix(TT) {
      const wT = null == TT ? void 0 : TT.hostname;
      if (!UN(wT)) return !1;
      const NT = wT.split(".").slice(-2).join(".");
      for (const dT of Zx)
        if (NT === dT) return !1;
      return !0
    }

    function tx(TT, wT, NT, dT) {
      const {
        capture: yT = !1,
        passive: rT = !0
      } = null != dT ? dT : {};
      null == TT || TT.addEventListener(wT, NT, {
        capture: yT,
        passive: rT
      })
    }

    function Qx(TT) {
      return "ph_toolbar_internal" === TT.name
    }
    const Hx = TT => {
      if (TN) {
        try {
          const wT = TT + "=",
            NT = TN.cookie.split(";").filter((TT => TT.length));
          for (let TT = 0; NT.length > TT; TT++) {
            let dT = NT[TT];
            for (;
              " " == dT.charAt(0);) dT = dT.substring(1, dT.length);
            if (0 === dT.indexOf(wT)) return decodeURIComponent(dT.substring(wT.length, dT.length))
          }
        } catch (TT) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(TT) {
      return 0 > TT ? Math.ceil(TT) : Math.floor(TT)
    }), Number.isInteger || (Number.isInteger = function(TT) {
      return eN(TT) && isFinite(TT) && Math.floor(TT) === TT
    });
    var TY = class TT {
        constructor(TT) {
          if (this.bytes = TT, 16 !== TT.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(wT, NT, dT, yT) {
          if (!Number.isInteger(wT) || !Number.isInteger(NT) || !Number.isInteger(dT) || !Number.isInteger(yT) || 0 > wT || 0 > NT || 0 > dT || 0 > yT || wT > 0xffffffffffff || NT > 4095 || dT > 1073741823 || yT > 4294967295) throw new RangeError("invalid field value");
          const rT = new Uint8Array(16);
          return rT[0] = wT / Math.pow(2, 40), rT[1] = wT / Math.pow(2, 32), rT[2] = wT / Math.pow(2, 24), rT[3] = wT / Math.pow(2, 16), rT[4] = wT / 256, rT[5] = wT, rT[6] = 112 | NT >>> 8, rT[7] = NT, rT[8] = 128 | dT >>> 24, rT[9] = dT >>> 16, rT[10] = dT >>> 8, rT[11] = dT, rT[12] = yT >>> 24, rT[13] = yT >>> 16, rT[14] = yT >>> 8, rT[15] = yT, new TT(rT)
        }
        toString() {
          let TT = "";
          for (let wT = 0; this.bytes.length > wT; wT++) TT = TT + (this.bytes[wT] >>> 4).toString(16) + (15 & this.bytes[wT]).toString(16), 3 !== wT && 5 !== wT && 7 !== wT && 9 !== wT || (TT += "-");
          if (36 !== TT.length) throw new Error("Invalid UUIDv7 was generated");
          return TT
        }
        clone() {
          return new TT(this.bytes.slice(0))
        }
        equals(TT) {
          return 0 === this.compareTo(TT)
        }
        compareTo(TT) {
          for (let wT = 0; 16 > wT; wT++) {
            const NT = this.bytes[wT] - TT.bytes[wT];
            if (0 !== NT) return Math.sign(NT)
          }
          return 0
        }
      },
      wY = class {
        generate() {
          const TT = this.generateOrAbort();
          if (!XN(TT)) return TT;
          {
            this._timestamp = 0;
            const TT = this.generateOrAbort();
            if (XN(TT)) throw new Error("Could not generate UUID after timestamp reset");
            return TT
          }
        }
        generateOrAbort() {
          const TT = (() => {
            const TT = Date.now();
            return eN(TT) && isFinite(TT) ? Math.min(Math.max(Math.floor(TT), 0), 0xffffffffffff) : 0
          })();
          if (TT > this._timestamp) this._timestamp = TT, this._resetCounter();
          else {
            if (this._timestamp >= TT + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return TY.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new dY
        }
      };
    let NY = TT => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let wT = 0; TT.length > wT; wT++) TT[wT] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return TT
    };
    tw && !XN(tw.crypto) && crypto.getRandomValues && (NY = TT => crypto.getRandomValues(TT));
    var dY = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (NY(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let yY;
    const rY = () => xY().toString(),
      xY = () => (yY || (yY = new wY)).generate();
    let YY = "";
    const GY = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let oY = null;
    const VY = {
      _is_supported() {
        if (!bN(oY)) return oY;
        if (oY = !1, TN) try {
          const TT = `__ph_cookie_support_${rY()}`;
          VY._set(TT, "xyz"), oY = '"xyz"' === Hx(TT), VY._remove(TT)
        } catch (dT) {
          oY = !1
        }
        return oY
      },
      _error(TT) {
        zx.error("cookieStore error: " + TT)
      },
      _get: Hx,
      _parse(TT) {
        let wT;
        try {
          wT = JSON.parse(VY._get(TT)) || {}
        } catch (TT) {}
        return wT
      },
      _set(TT, wT, NT, dT, yT) {
        if (!TN) return !1;
        try {
          let rT = "",
            xT = "";
          const YT = function(TT, wT) {
            if (wT) {
              let wT = function(TT) {
                let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TN;
                if (YY) return YY;
                if (!wT) return "";
                if (["localhost", "127.0.0.1"].includes(TT)) return "";
                const NT = TT.split(".");
                let dT = Math.min(NT.length, 8);
                const yT = "dmn_chk_" + rY();
                for (; !YY && dT--;) {
                  const TT = NT.slice(dT).join("."),
                    rT = yT + "=1;domain=." + TT + ";path=/";
                  wT.cookie = rT + ";max-age=3", wT.cookie.includes(yT) && (wT.cookie = rT + ";max-age=0", YY = TT)
                }
                return YY
              }(TT);
              if (!wT) {
                const NT = (TT => {
                  const wT = TT.match(GY);
                  return wT ? wT[0] : ""
                })(TT);
                NT !== wT && zx.info("Warning: cookie subdomain discovery mismatch", NT, wT), wT = NT
              }
              return wT ? "; domain=." + wT : ""
            }
            return ""
          }(TN.location.hostname, dT);
          if (NT) {
            const TT = new Date;
            TT.setTime(TT.getTime() + 864e5 * NT), rT = "; expires=" + TT.toUTCString()
          }
          yT && (xT = "; secure");
          const GT = TT + "=" + encodeURIComponent(JSON.stringify(wT)) + rT + "; SameSite=Lax; path=/" + YT + xT;
          return GT.length > 3686.4 && zx.warn("cookieStore warning: large cookie, len=" + GT.length), TN.cookie = GT, !0
        } catch (TT) {
          return !1
        }
      },
      _remove(TT, wT) {
        if ((null == TN ? void 0 : TN.cookie) && (!wT || !bN(Hx(TT)))) try {
          VY._set(TT, "", -1, wT)
        } catch (TT) {
          return
        }
      }
    };
    let hY = null;
    const mY = {
        _is_supported() {
          if (!bN(hY)) return hY;
          let TT = !0;
          if (XN(tw)) TT = !1;
          else try {
            const wT = "__mplssupport__";
            mY._set(wT, "xyz"), '"xyz"' !== mY._get(wT) && (TT = !1), mY._remove(wT)
          } catch (yT) {
            TT = !1
          }
          return TT || zx.error("localStorage unsupported; falling back to cookie store"), hY = TT, TT
        },
        _error(TT) {
          zx.error("localStorage error: " + TT)
        },
        _get(TT) {
          try {
            return null == tw ? void 0 : tw.localStorage.getItem(TT)
          } catch (TT) {
            mY._error(TT)
          }
          return null
        },
        _parse(TT) {
          try {
            return JSON.parse(mY._get(TT)) || {}
          } catch (TT) {}
          return null
        },
        _set(TT, wT) {
          try {
            return null == tw || tw.localStorage.setItem(TT, JSON.stringify(wT)), !0
          } catch (TT) {
            mY._error(TT)
          }
          return !1
        },
        _remove(TT) {
          try {
            null == tw || tw.localStorage.removeItem(TT)
          } catch (TT) {
            mY._error(TT)
          }
        }
      },
      WY = [FT, YT, WT, GT, AT, hT, VT, oT, RT],
      BY = [XT, kT, QT, HT, Xw, kw, eT, Aw],
      FY = TT => TT + "_cpm",
      RY = ["__proto__", "constructor", "prototype"],
      SY = TT => {
        if (!fN(TT)) return {};
        const wT = {};
        return Object.keys(TT).forEach((NT => {
          -1 === RY.indexOf(NT) && (wT[NT] = TT[NT])
        })), wT
      },
      AY = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const NT = {};
        return [...BY, ...wT].forEach((wT => {
          const dT = TT[wT];
          XN(dT) || bN(dT) || "" === dT || (NT[wT] = dT)
        })), NT
      },
      DY = TT => {
        let wT = 5381,
          NT = 2166136261;
        for (let dT = 0; TT.length > dT; dT++) {
          const yT = TT.charCodeAt(dT);
          wT = 33 * wT ^ yT, NT = Math.imul(NT ^ yT, 16777619)
        }
        return TT.length.toString(36) + "." + (wT >>> 0).toString(36) + "." + (NT >>> 0).toString(36)
      },
      MY = (TT, wT) => ({
        p: wT,
        f: DY(JSON.stringify(TT))
      }),
      uY = (TT, wT) => {
        if (!wT) return {
          properties: [],
          isValid: !1
        };
        try {
          const NT = VY._parse(FY(TT)),
            dT = (null == NT ? void 0 : NT.f) === DY(wT) && MN(NT.p);
          return {
            properties: dT ? NT.p : [],
            isValid: dT
          }
        } catch (TT) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      fY = (TT, wT) => wT + "|" + (VY._get(FY(TT)) || ""),
      kY = {},
      XY = {
        _is_supported: () => !0,
        _error(TT) {
          zx.error("memoryStorage error: " + TT)
        },
        _get: TT => TT in kY ? kY[TT] : null,
        _parse: TT => TT in kY ? kY[TT] : null,
        _set: (TT, wT) => (kY[TT] = wT, !0),
        _remove(TT) {
          delete kY[TT]
        }
      };
    let UY = null;
    const lY = {
      _is_supported() {
        if (!bN(UY)) return UY;
        if (UY = !0, XN(tw)) UY = !1;
        else try {
          const TT = "__support__";
          lY._set(TT, "xyz"), '"xyz"' !== lY._get(TT) && (UY = !1), lY._remove(TT)
        } catch (dT) {
          UY = !1
        }
        return UY
      },
      _error(TT) {
        zx.error("sessionStorage error: ", TT)
      },
      _get(TT) {
        try {
          return null == tw ? void 0 : tw.sessionStorage.getItem(TT)
        } catch (TT) {
          lY._error(TT)
        }
        return null
      },
      _parse(TT) {
        try {
          return JSON.parse(lY._get(TT)) || null
        } catch (TT) {}
        return null
      },
      _set(TT, wT) {
        try {
          return null == tw || tw.sessionStorage.setItem(TT, JSON.stringify(wT)), !0
        } catch (TT) {
          lY._error(TT)
        }
        return !1
      },
      _remove(TT) {
        try {
          null == tw || tw.sessionStorage.removeItem(TT)
        } catch (TT) {
          lY._error(TT)
        }
      }
    };
    var bY = class {
      constructor(TT) {
        this._instance = TT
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
      optInOut(TT) {
        this.yrT._set(this._storageKey, TT ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.yrT._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: TT,
          opt_out_capturing_cookie_prefix: wT,
          consent_persistence_name: NT
        } = this._instance.config;
        return NT || (wT ? wT + TT : "__ph_opt_in_out_" + TT)
      }
      get _storedConsent() {
        const TT = this.yrT._get(this._storageKey);
        return aN(TT) ? 1 : WN(pN, TT) ? 0 : -1
      }
      get yrT() {
        const TT = this._config.opt_out_capturing_persistence_type,
          wT = "localStorage" === TT ? mY : VY,
          NT = wT._is_supported() ? wT : XY;
        if (!this._persistentStore || this._persistentStore !== NT) {
          this._persistentStore = NT;
          const wT = "localStorage" === TT ? VY : mY;
          wT._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(aN(wT._get(this._storageKey))), wT._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Hw ? void 0 : Hw.doNotTrack, null == Hw ? void 0 : Hw.msDoNotTrack, GN.doNotTrack, null == Hw ? void 0 : Hw.globalPrivacyControl].some((TT => aN(TT)))
      }
    };

    function gY(TT, wT) {
      var NT;
      const dT = null == TT || null === (NT = TT.config) || void 0 === NT ? void 0 : NT.get_current_url;
      if (!uN(dT)) return wT;
      try {
        const TT = dT(wT);
        return UN(TT) && TT ? TT : wT
      } catch (TT) {
        return zx.error("Error in get_current_url, falling back to window.location.href", TT), wT
      }
    }

    function eY(TT) {
      var wT;
      return TT instanceof Element && ("__POSTHOG_TOOLBAR__" === TT.id || !!(null === (wT = TT.closest) || void 0 === wT ? void 0 : wT.call(TT, ".toolbar-global-fade-container")))
    }

    function LY(TT) {
      return !!TT && 1 === TT.nodeType
    }

    function EY(TT, wT) {
      return !!TT && !!TT.tagName && TT.tagName.toLowerCase() === wT.toLowerCase()
    }

    function iY(TT) {
      return !!TT && 3 === TT.nodeType
    }

    function cY(TT) {
      return !!TT && 11 === TT.nodeType && LY(TT.host)
    }

    function KY(TT) {
      return TT ? BN(TT).split(/\s+/) : []
    }

    function jY(TT, wT) {
      const NT = function(TT) {
        var wT;
        const NT = null == tw || null === (wT = tw.location) || void 0 === wT ? void 0 : wT.href;
        return XN(NT) ? void 0 : gY(TT, NT)
      }(wT);
      return !!(NT && TT && TT.some((TT => NT.match(TT))))
    }

    function PY(TT) {
      let wT = "";
      switch (typeof TT.className) {
        case "string":
          wT = TT.className;
          break;
        case "object":
          wT = (TT.className && "baseVal" in TT.className ? TT.className.baseVal : null) || TT.getAttribute("class") || "";
          break;
        default:
          wT = ""
      }
      return KY(wT)
    }

    function qY(TT) {
      return gN(TT) ? null : BN(TT).split(/(\s+)/).filter((TT => FG(TT))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function zY(TT) {
      let wT = "";
      return xG(TT) && !YG(TT) && TT.childNodes && TT.childNodes.length && px(TT.childNodes, (function(TT) {
        var NT;
        iY(TT) && TT.textContent && (wT += null !== (NT = qY(TT.textContent)) && void 0 !== NT ? NT : "")
      })), BN(wT)
    }

    function sY(TT) {
      var wT;
      return XN(TT.target) ? TT.srcElement || null : (null === (wT = TT.target) || void 0 === wT ? void 0 : wT.shadowRoot) ? TT.composedPath()[0] || null : TT.target || null
    }
    const aY = ["a", "button", "form", "input", "select", "textarea", "label"];

    function pY(TT, wT) {
      const NT = TT.matches || TT.matchesSelector || TT.msMatchesSelector || TT.mozMatchesSelector || TT.webkitMatchesSelector || TT.oMatchesSelector;
      try {
        return !!NT && NT.call(TT, wT)
      } catch (TT) {
        return !1
      }
    }

    function nY(TT, wT) {
      if (XN(wT)) return !0;
      for (const NT of TT)
        if (wT.some((TT => pY(NT, TT)))) return !0;
      return !1
    }

    function vY(TT) {
      const wT = TT.parentNode;
      return !(!wT || !LY(wT)) && wT
    }
    const JY = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      OY = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      CY = [...OY, "+", "-", "\u2212", "\u2013"],
      ZY = CY.length + 10,
      IY = ["button", "a", "input", "select", "textarea", "label"],
      tY = ["button", "link", "tab", "menuitem", "option"],
      QY = (TT, wT) => /[a-z0-9]/i.test(wT) ? WN(CY, wT) ? new RegExp(`\\b${wT}\\b`).test(TT) : TT.includes(wT) : TT === wT,
      HY = TT => WN(IY, TT.tagName.toLowerCase()) || WN(tY, (TT.getAttribute("role") || "").toLowerCase());

    function TG(TT) {
      let wT = "",
        NT = "";
      const dT = TT => {
        LY(TT) && xG(TT) && !YG(TT) && (wT += ` ${zY(TT)}`, NT = NT || TT.getAttribute("aria-label") || "", px(TT.childNodes, dT))
      };
      dT(TT), wT = BN(wT.replace(/\s+/g, " "));
      const yT = (FG(wT) ? wT : "").toLowerCase(),
        rT = TT.getAttribute("aria-label") || (yT ? "" : NT);
      return {
        safeText: yT,
        ariaLabel: BN(rT).toLowerCase()
      }
    }
    const wG = [".ph-no-rageclick", ".ph-no-capture"],
      NG = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function dG(TT, wT) {
      if (!tw || yG(TT)) return !1;
      let NT, dT, yT;
      var rT, xT;
      if (EN(wT) ? (NT = !!wT && wG, dT = void 0, yT = !1) : (NT = null !== (rT = null == wT ? void 0 : wT.css_selector_ignorelist) && void 0 !== rT ? rT : wG, dT = null == wT ? void 0 : wT.content_ignorelist, yT = null !== (xT = null == wT ? void 0 : wT.ignore_text_selection) && void 0 !== xT && xT), !1 === NT) return !1;
      if (yT && function(TT) {
          return !(!TT || !LY(TT)) && (!!EY(TT, "textarea") || (EY(TT, "input") ? WN(NG, (TT.getAttribute("type") || "").toLowerCase()) : function(TT) {
            var wT;
            if (TT.isContentEditable) return !0;
            const NT = null === (wT = TT.getAttribute) || void 0 === wT ? void 0 : wT.call(TT, "contenteditable");
            return "true" === NT || "" === NT
          }(TT)))
        }(TT)) return !1;
      const {
        targetElementList: YT
      } = rG(TT, !1);
      return !(dT && function(TT, wT) {
        let NT, {
          safeText: dT,
          ariaLabel: yT
        } = wT;
        if (!0 === TT) NT = OY;
        else {
          if (!MN(TT)) return !1;
          if (TT.length > ZY) return zx.error(`[PostHog] content_ignorelist array cannot exceed ${ZY} items. Use css_selector_ignorelist for more complex matching.`), !1;
          NT = TT.map((TT => TT.toLowerCase()))
        }
        return NT.some((TT => QY(dT, TT) || QY(yT, TT)))
      }(dT, function(TT, wT) {
        for (const NT of wT)
          if (HY(NT)) return TG(NT);
        for (const NT of wT) {
          try {
            if ("pointer" !== (null == tw ? void 0 : tw.getComputedStyle(NT).getPropertyValue("cursor"))) break
          } catch (TT) {
            break
          }
          const wT = TG(NT);
          if (wT.safeText || wT.ariaLabel) return wT
        }
        return TG(TT)
      }(TT, YT)) || nY(YT, NT))
    }
    const yG = TT => !TT || EY(TT, "html") || !LY(TT),
      rG = (TT, wT) => {
        if (!tw || yG(TT)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let NT = !1;
        const dT = [TT];
        let yT = TT;
        for (; yT.parentNode && !EY(yT, "body");) {
          if (cY(yT.parentNode)) {
            dT.push(yT.parentNode.host), yT = yT.parentNode.host;
            continue
          }
          const rT = vY(yT);
          if (!rT) break;
          if (wT || aY.indexOf(rT.tagName.toLowerCase()) > -1) NT = !0;
          else try {
            const TT = tw.getComputedStyle(rT);
            TT && "pointer" === TT.getPropertyValue("cursor") && (NT = !0)
          } catch (TT) {}
          dT.push(rT), yT = rT
        }
        return {
          parentIsUsefulElement: NT,
          targetElementList: dT
        }
      };

    function xG(TT) {
      const wT = new Set;
      let NT = 0;
      for (let rT = TT; rT.parentNode && !EY(rT, "body"); rT = rT.parentNode) {
        if (NT++ >= 1e3 || wT.has(rT)) return !1;
        wT.add(rT);
        const TT = PY(rT);
        if (WN(TT, "ph-sensitive") || WN(TT, "ph-no-capture")) return !1
      }
      if (WN(PY(TT), "ph-include")) return !0;
      const dT = TT.type || "";
      if (UN(dT)) switch (dT.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const yT = TT.name || TT.id || "";
      return !UN(yT) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(yT.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function YG(TT) {
      return !!(EY(TT, "input") && !["button", "checkbox", "submit", "reset"].includes(TT.type) || EY(TT, "select") || EY(TT, "textarea") || "true" === TT.getAttribute("contenteditable"))
    }
    const GG = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      oG = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      VG = [16, 15, 14, 13],
      hG = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      mG = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      WG = /[0-9A-Za-z_]/;

    function BG(TT) {
      let wT = 0,
        NT = !1;
      for (let dT = TT.length - 1; dT >= 0; dT--) {
        let yT = TT.charCodeAt(dT) - 48;
        NT && (yT *= 2, yT > 9 && (yT -= 9)), wT += yT, NT = !NT
      }
      return wT % 10 == 0
    }

    function FG(TT) {
      let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (gN(TT)) return !1;
      if (UN(TT)) {
        if (TT = BN(TT), wT ? GG.test((TT || "").replace(/[- ]/g, "")) : function(TT) {
            let wT;
            for (oG.lastIndex = 0; wT = oG.exec(TT);) {
              const TT = wT[2];
              if (!TT) continue;
              const NT = TT.replace(/[- ]/g, "");
              for (let wT = 0; NT.length > wT; wT++)
                for (const TT of VG) {
                  const dT = wT + TT;
                  if (NT.length >= dT) {
                    const TT = NT.slice(wT, dT);
                    if (GG.test(TT) && BG(TT)) return !0
                  }
                }
            }
            return !1
          }(TT)) return !1;
        if (wT ? hG.test(TT) : function(TT) {
            let wT;
            for (mG.lastIndex = 0; wT = mG.exec(TT);) {
              const TT = wT[1],
                NT = wT[3];
              if (!(TT && NT && WG.test(TT) && WG.test(NT))) return !0
            }
            return !1
          }(TT)) return !1
      }
      return !0
    }

    function RG(TT) {
      let wT = zY(TT);
      return wT = `${wT} ${SG(TT)}`.trim(), FG(wT) ? wT : ""
    }

    function SG(TT) {
      let wT = "";
      return TT && TT.childNodes && TT.childNodes.length && px(TT.childNodes, (function(TT) {
        var NT;
        if (TT && "span" === (null === (NT = TT.tagName) || void 0 === NT ? void 0 : NT.toLowerCase())) try {
          const NT = zY(TT);
          wT = `${wT} ${NT}`.trim(), TT.childNodes && TT.childNodes.length && (wT = `${wT} ${SG(TT)}`.trim())
        } catch (TT) {
          zx.error("[AutoCapture]", TT)
        }
      })), wT
    }

    function AG(TT) {
      return TT.replace(/"|\\"/g, '\\"')
    }

    function DG(TT) {
      const wT = TT.attr__class;
      if (wT) return MN(wT) ? wT : KY(wT)
    }
    const MG = sx("[Dead Clicks]"),
      uG = () => !0,
      fG = TT => {
        var wT;
        const NT = !!(null === (wT = TT.instance.persistence) || void 0 === wT ? void 0 : wT.get_property(sT)),
          dT = TT.instance.config.capture_dead_clicks;
        return EN(dT) ? dT : !!fN(dT) || NT
      };
    var kG = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(TT, wT, NT) {
        this.instance = TT, this.isEnabled = wT, this.onCapture = NT, this.startIfEnabledOrStop()
      }
      onRemoteConfig(TT) {
        if (!TT.ok) return;
        const wT = TT.config;
        "captureDeadClicks" in wT && (this.instance.persistence && this.instance.persistence.register({
          [sT]: wT.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(TT) {
        var wT, NT, dT;
        (null === (wT = GN.__PosthogExtensions__) || void 0 === wT ? void 0 : wT.initDeadClicksAutocapture) ? TT(): null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (dT = NT.loadExternalDependency) || void 0 === dT || dT.call(NT, this.instance, "dead-clicks-autocapture", (wT => {
          wT ? MG.error("failed to load script", wT) : TT()
        }))
      }
      _start() {
        var TT;
        if (TN) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (TT = GN.__PosthogExtensions__) || void 0 === TT ? void 0 : TT.initDeadClicksAutocapture)) {
            const TT = fN(this.instance.config.capture_dead_clicks) ? uy({}, this.instance.config.capture_dead_clicks) : {};
            TT.__onCapture = this.onCapture, this.onCapture && (TT.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = GN.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, TT), this._lazyLoadedDeadClicksAutocapture.start(TN), MG.info("starting...")
          }
        } else MG.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, MG.info("stopping..."))
      }
    };
    const XG = sx("[SegmentIntegration]");

    function UG(TT, wT) {
      let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const dT = TT.config.segment;
      if (!dT) return wT();
      const {
        analytics: yT,
        filterProperties: rT
      } = (TT => uN(TT.register))(xT = dT) ? {
        analytics: xT
      } : xT;
      var xT;
      ! function(TT, wT, NT, dT) {
        const yT = wT => {
            const yT = () => wT.anonymousId() || rY();
            TT.config.get_device_id = yT, dT && wT.id() && (TT.register({
              distinct_id: wT.id(),
              $device_id: yT()
            }), TT.persistence.set_property(Aw, nw)), NT(dT ? void 0 : wT.anonymousId() || void 0)
          },
          rT = wT.user();
        "then" in rT && uN(rT.then) ? rT.then(yT) : yT(rT)
      }(TT, yT, (NT => {
        yT.register(function(TT, wT) {
          let {
            filterProperties: NT
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || XG.warn("This browser does not have Promise support, and can not use the segment integration");
          const dT = (dT, yT) => {
            if (!yT) return dT;
            const rT = !!wT && dT.event.anonymousId === wT && !dT.event.userId;
            rT || dT.event.userId || dT.event.anonymousId === TT.get_distinct_id() || (XG.info("No userId set, resetting PostHog"), TT.reset()), rT || (wT = void 0), dT.event.userId && dT.event.userId !== TT.get_distinct_id() && (XG.info("UserId set, identifying with PostHog"), TT.identify(dT.event.userId));
            let xT = TT.calculateEventProperties(yT, dT.event.properties);
            if (!gN(NT)) {
              const TT = dT.event.properties || {},
                wT = {};
              for (const NT of Object.keys(xT)) AN.call(TT, NT) || (wT[NT] = xT[NT]);
              const yT = ((TT, wT) => {
                const NT = MN(TT) ? TT : [TT];
                let dT = uy({}, wT);
                for (const yT of NT) try {
                  if (dT = yT(dT), gN(dT)) return null
                } catch (TT) {
                  return XG.error("Error in Segment filterProperties:", TT), null
                }
                return dT
              })(NT, wT);
              if (gN(yT)) return dT;
              xT = yT
            }
            return dT.event.properties = Object.assign({}, xT, dT.event.properties), dT
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: TT => dT(TT, TT.event.event),
            page: TT => dT(TT, Ow),
            identify: TT => dT(TT, Zw),
            screen: TT => dT(TT, "$screen")
          }
        }(TT, NT, {
          filterProperties: rT
        })).then((() => {
          wT()
        }), (TT => {
          XG.error("Failed to register the Segment integration", TT), wT()
        }))
      }), NT)
    }
    const lG = "posthog-js";

    function bG(TT) {
      let {
        organization: wT,
        projectId: NT,
        prefix: dT,
        severityAllowList: yT = ["error"],
        sendExceptionsToPostHog: rT = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return xT => {
        var YT, GT, oT, VT, hT;
        if ("*" !== yT && !yT.includes(xT.level) || !TT.__loaded) return xT;
        xT.tags || (xT.tags = {});
        const mT = TT.requestRouter.endpointFor("ui", `/project/${TT.config.token}/person/${TT.get_distinct_id()}`);
        xT.tags["PostHog Person URL"] = mT, TT.sessionRecordingStarted() && (xT.tags["PostHog Recording URL"] = TT.get_session_replay_url({
          withTimestamp: !0
        }));
        const WT = (null === (YT = xT.exception) || void 0 === YT ? void 0 : YT.values) || [],
          BT = WT.map((TT => uy(uy({}, TT), {}, {
            stacktrace: TT.stacktrace ? uy(uy({}, TT.stacktrace), {}, {
              type: "raw",
              frames: (TT.stacktrace.frames || []).map((TT => uy(uy({}, TT), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          FT = {
            $exception_message: (null === (GT = WT[0]) || void 0 === GT ? void 0 : GT.value) || xT.message,
            $exception_type: null === (oT = WT[0]) || void 0 === oT ? void 0 : oT.type,
            $exception_level: xT.level,
            $exception_list: BT,
            $sentry_event_id: xT.event_id,
            $sentry_exception: xT.exception,
            $sentry_exception_message: (null === (VT = WT[0]) || void 0 === VT ? void 0 : VT.value) || xT.message,
            $sentry_exception_type: null === (hT = WT[0]) || void 0 === hT ? void 0 : hT.type,
            $sentry_tags: xT.tags
          };
        var RT;
        return wT && NT && (FT.$sentry_url = (dT || "https://sentry.io/organizations/") + wT + "/issues/?project=" + NT + "&query=" + xT.event_id), rT && (null === (RT = TT.exceptions) || void 0 === RT || RT.sendExceptionEvent(FT)), xT
      }
    }
    var gG = class {
        constructor(TT, wT, NT, dT, yT, rT) {
          this.name = lG, this.setupOnce = function(xT) {
            xT(bG(TT, {
              organization: wT,
              projectId: NT,
              prefix: dT,
              severityAllowList: yT,
              sendExceptionsToPostHog: null == rT || rT
            }))
          }
        }
      },
      eG = class {
        constructor(TT) {
          this._onSessionIdChange = (TT, wT, NT) => {
            NT && (NT.noSessionId || NT.activityTimeout || NT.sessionPastMaximumLength || NT.crossTabAdoption) && (zx.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: TT,
              changeReason: NT
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = TT, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var TT;
          this._unsubscribeSessionId = null === (TT = this._instance.sessionManager) || void 0 === TT ? void 0 : TT.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var TT;
          null === (TT = this._unsubscribeSessionId) || void 0 === TT || TT.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(TT, wT) {
          var NT;
          const dT = this._previousPageViewProperties(TT, wT);
          return this._currentPageview = {
            pathname: null !== (NT = null == tw ? void 0 : tw.location.pathname) && void 0 !== NT ? NT : "",
            pageViewId: wT,
            timestamp: TT
          }, this._instance.scrollManager.resetContext(), dT
        }
        doPageLeave(TT) {
          var wT;
          return this._previousPageViewProperties(TT, null === (wT = this._currentPageview) || void 0 === wT ? void 0 : wT.pageViewId)
        }
        doEvent() {
          var TT;
          return {
            $pageview_id: null === (TT = this._currentPageview) || void 0 === TT ? void 0 : TT.pageViewId
          }
        }
        _previousPageViewProperties(TT, wT) {
          const NT = this._currentPageview;
          if (!NT) return {
            $pageview_id: wT
          };
          let dT = {
            $pageview_id: wT,
            $prev_pageview_id: NT.pageViewId
          };
          const yT = this._instance.scrollManager.getContext();
          if (yT && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: TT,
              lastScrollY: wT,
              maxScrollY: NT,
              maxContentHeight: rT,
              lastContentY: xT,
              maxContentY: YT
            } = yT;
            if (!(XN(TT) || XN(wT) || XN(NT) || XN(rT) || XN(xT) || XN(YT))) {
              TT = Math.ceil(TT), wT = Math.ceil(wT), NT = Math.ceil(NT), rT = Math.ceil(rT), xT = Math.ceil(xT), YT = Math.ceil(YT);
              const yT = TT > 1 ? ZN(wT / TT, 0, 1, zx) : 1,
                GT = TT > 1 ? ZN(NT / TT, 0, 1, zx) : 1,
                oT = rT > 1 ? ZN(xT / rT, 0, 1, zx) : 1,
                VT = rT > 1 ? ZN(YT / rT, 0, 1, zx) : 1;
              dT = nx(dT, {
                $prev_pageview_last_scroll: wT,
                $prev_pageview_last_scroll_percentage: yT,
                $prev_pageview_max_scroll: NT,
                $prev_pageview_max_scroll_percentage: GT,
                $prev_pageview_last_content: xT,
                $prev_pageview_last_content_percentage: oT,
                $prev_pageview_max_content: YT,
                $prev_pageview_max_content_percentage: VT
              })
            }
          }
          return NT.pathname && (dT.$prev_pageview_pathname = NT.pathname), NT.timestamp && (dT.$prev_pageview_duration = (TT.getTime() - NT.timestamp.getTime()) / 1e3), dT
        }
      };
    const LG = ["flags", "surveys"],
      EG = {
        [fT]: {
          exposure: "hidden"
        },
        [lT]: {
          exposure: "hidden"
        },
        [bT]: {
          exposure: "hidden"
        },
        [iT]: {
          exposure: "hidden"
        },
        [eT]: {
          exposure: "hidden"
        },
        [ET]: {
          exposure: "hidden"
        },
        [cT]: {
          exposure: "event"
        },
        [KT]: {
          exposure: "hidden"
        },
        [pT]: {
          exposure: "hidden"
        },
        [jT]: {
          exposure: "event"
        },
        [PT]: {
          exposure: "hidden"
        },
        [qT]: {
          exposure: "event"
        },
        [zT]: {
          exposure: "event"
        },
        [sT]: {
          exposure: "event"
        },
        [aT]: {
          exposure: "hidden"
        },
        [nT]: {
          exposure: "event"
        },
        [vT]: {
          exposure: "hidden"
        },
        [JT]: {
          exposure: "hidden"
        },
        [QT]: {
          exposure: "hidden"
        },
        [HT]: {
          exposure: "event"
        },
        [OT]: {
          exposure: "event",
          shouldSkipFromEventProperties: TT => bN(TT)
        },
        [Tw]: {
          exposure: "event"
        },
        [ww]: {
          exposure: "event"
        },
        [Nw]: {
          exposure: "event"
        },
        [dw]: {
          exposure: "event"
        },
        [yw]: {
          exposure: "hidden"
        },
        [WT]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [YT]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xT]: {
          exposure: "hidden"
        },
        [GT]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [AT]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [hT]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [mT]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [DT]: {
          exposure: "hidden"
        },
        [MT]: {
          exposure: "hidden"
        },
        [FT]: {
          exposure: "hidden"
        },
        [BT]: {
          exposure: "hidden"
        },
        [xw]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Yw]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Gw]: {
          exposure: "event"
        },
        [ow]: {
          exposure: "hidden"
        },
        [Vw]: {
          exposure: "hidden"
        },
        [hw]: {
          exposure: "hidden"
        },
        [mw]: {
          exposure: "hidden"
        },
        [Ww]: {
          exposure: "hidden"
        },
        [Bw]: {
          exposure: "event"
        },
        [Fw]: {
          exposure: "event"
        },
        [Rw]: {
          exposure: "event"
        },
        [Sw]: {
          exposure: "event"
        },
        [RT]: {
          exposure: "hidden"
        },
        [ST]: {
          exposure: "hidden"
        },
        [rw]: {
          exposure: "event"
        },
        [oT]: {
          exposure: "hidden"
        },
        [VT]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Aw]: {
          exposure: "hidden"
        },
        [Dw]: {
          exposure: "hidden"
        },
        [Mw]: {
          exposure: "hidden"
        },
        [uw]: {
          exposure: "hidden"
        },
        [fw]: {
          exposure: "hidden"
        },
        [kw]: {
          exposure: "hidden"
        },
        [Xw]: {
          exposure: "hidden"
        },
        [CT]: {
          exposure: "event"
        },
        [ZT]: {
          exposure: "event"
        },
        [IT]: {
          exposure: "event"
        },
        [tT]: {
          exposure: "event"
        },
        [bw]: {
          exposure: "event"
        },
        [gw]: {
          exposure: "event"
        },
        [ew]: {
          exposure: "hidden"
        },
        [Lw]: {
          exposure: "hidden"
        },
        [Ew]: {
          exposure: "hidden"
        },
        [iw]: {
          exposure: "hidden"
        },
        [Kw]: {
          exposure: "hidden"
        },
        [jw]: {
          exposure: "hidden"
        },
        [Pw]: {
          exposure: "hidden"
        },
        [qw]: {
          exposure: "hidden"
        },
        [zw]: {
          exposure: "hidden"
        },
        [sw]: {
          exposure: "event"
        }
      },
      iG = [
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
      cG = TT => {
        const wT = EG[TT];
        if (wT) return wT;
        for (const [NT, dT] of iG)
          if (0 === TT.indexOf(NT)) return dT
      };

    function KG() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (dT) {
        return
      }
    }
    const jG = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (dT) {
          return !1
        }
      },
      PG = (TT, wT) => TT >= wT && jG(),
      qG = (TT, wT, NT, dT) => {
        if (0 === TT) {
          if (jG()) {
            const TT = wT + 1;
            return TT === NT && dT(), TT
          }
          return wT
        }
        return 0
      },
      zG = (TT, wT) => {
        try {
          let NT;
          return JSON.stringify(TT, ((TT, wT) => {
            var dT;
            return PN(wT) ? (null !== (dT = NT) && void 0 !== dT || (NT = new WeakMap), NT.has(wT) || NT.set(wT, Cx(wT)), NT.get(wT)) : "bigint" == typeof wT ? wT.toString() : wT
          }), wT)
        } catch (wT) {
          return RN(TT)
        }
      },
      sG = TT => {
        const wT = null == TN ? void 0 : TN.createElement("a");
        return XN(wT) ? null : (wT.href = TT, wT)
      },
      aG = function(TT, wT) {
        const NT = ((TT.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let dT;
        for (let yT = 0; NT.length > yT; yT++) {
          const TT = NT[yT].split("=");
          if (TT[0] === wT) {
            dT = TT;
            break
          }
        }
        if (!MN(dT) || 2 > dT.length) return "";
        {
          let TT = dT[1];
          try {
            TT = decodeURIComponent(TT)
          } catch (wT) {
            zx.error("Skipping decoding for malformed query param: " + TT)
          }
          return TT.replace(/\+/g, " ")
        }
      },
      pG = function(TT, wT, NT) {
        if (!TT || !wT || !wT.length) return TT;
        const dT = TT.split("#"),
          yT = dT[1],
          rT = (dT[0] || "").split("?"),
          xT = rT[1],
          YT = rT[0],
          GT = (xT || "").split("&"),
          oT = [];
        for (let hT = 0; GT.length > hT; hT++) {
          const TT = GT[hT].split("=");
          MN(TT) && (wT.includes(TT[0]) ? oT.push(TT[0] + "=" + NT) : oT.push(GT[hT]))
        }
        let VT = YT;
        return null != xT && (VT += "?" + oT.join("&")), null != yT && (VT += "#" + yT), VT
      },
      nG = function(TT, wT) {
        const NT = TT.match(new RegExp(wT + "=([^&]*)"));
        return NT ? NT[1] : null
      },
      vG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      JG = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...vG],
      OG = "<masked>",
      CG = ["li_fat_id"];

    function ZG(TT, wT, NT) {
      if (!TN) return {};
      const dT = wT ? [...vG, ...NT || []] : [],
        yT = IG(pG(TN.URL, dT, OG), TT),
        rT = function() {
          const TT = {};
          return px(CG, (function(wT) {
            const NT = Hx(wT);
            TT[wT] = NT || null
          })), TT
        }();
      return nx(rT, yT)
    }

    function IG(TT, wT) {
      const NT = JG.concat(wT || []),
        dT = {};
      return px(NT, (function(wT) {
        const NT = aG(TT, wT);
        dT[wT] = NT || null
      })), dT
    }

    function tG(TT) {
      const wT = function(TT) {
          return TT ? 0 === TT.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === TT.search("https?://(.*)bing.com") ? "bing" : 0 === TT.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === TT.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(TT),
        NT = "yahoo" != wT ? "q" : "p",
        dT = {};
      if (!bN(wT)) {
        dT.$search_engine = wT;
        const TT = TN ? aG(TN.referrer, NT) : "";
        TT.length && (dT.ph_keyword = TT)
      }
      return dT
    }

    function QG() {
      return navigator.language || navigator.userLanguage
    }

    function HG() {
      const TT = QG();
      return "string" == typeof TT ? TT.split("-")[0] : void 0
    }
    const To = "$direct";

    function wo() {
      return (null == TN ? void 0 : TN.referrer) || To
    }

    function No(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dT = TT ? [...vG, ...wT || []] : [],
        yT = NT ? Wy(null == wN ? void 0 : wN.href) : null == wN ? void 0 : wN.href,
        rT = null == yT ? void 0 : yT.substring(0, 1e3);
      return {
        r: wo().substring(0, 1e3),
        u: rT ? pG(rT, dT, OG) : void 0
      }
    }

    function yo(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var NT;
      const {
        r: dT,
        u: yT
      } = TT, rT = wT ? Wy(yT) : yT, xT = {
        $referrer: dT,
        $referring_domain: null == dT ? void 0 : dT == To ? To : null === (NT = sG(dT)) || void 0 === NT ? void 0 : NT.host
      };
      if (rT) {
        xT.$current_url = rT;
        const TT = sG(rT);
        xT.$host = null == TT ? void 0 : TT.host, xT.$pathname = null == TT ? void 0 : TT.pathname;
        const wT = IG(rT);
        nx(xT, wT)
      }
      if (dT) {
        const TT = tG(dT);
        nx(xT, TT)
      }
      return xT
    }

    function ro() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (dT) {
        return
      }
    }
    const xo = {
        flags: VT,
        surveys: Yw
      },
      Yo = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Go = TT => `${TT}_cookie_identity_change_pending`,
      oo = TT => {
        let wT = "",
          NT = 0;
        for (const dT of TT) {
          const TT = encodeURIComponent(JSON.stringify(dT).slice(1, -1)).length;
          if (NT + TT > 1e3) break;
          wT += dT, NT += TT
        }
        return wT
      },
      Vo = "main",
      ho = [WT, YT, GT, AT, hT, VT, mT, FT],
      mo = TT => -1 !== ho.indexOf(TT),
      Wo = [eT, ET],
      Bo = TT => -1 !== Wo.indexOf(TT),
      Fo = (TT, wT) => {
        try {
          return JSON.stringify(TT) === JSON.stringify(wT)
        } catch (rT) {
          return TT === wT
        }
      },
      Ro = TT => {
        if (!TT) return {};
        const wT = JSON.parse(TT);
        return fN(wT) ? wT : {}
      },
      So = (TT, wT) => {
        px(TT, ((NT, dT) => {
          const yT = cG(dT);
          yT && "event" !== yT.exposure || {}.hasOwnProperty.call(wT, dT) || delete TT[dT]
        }))
      };
    var Ao = class {
      constructor(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !TT.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = TT, this._ownsSplitStorage = NT, this.props = {}, this._campaign_params_url = void 0, this._name = (TT => {
            let wT = "";
            return TT.token && (wT = TT.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), TT.persistence_name ? "ph_" + TT.persistence_name : "ph_" + wT + "_posthog"
          })(TT), this._disabled = TT.disable_persistence || !!wT, this.yrT = this._buildStorage(TT), this._splitStorage = this._resolveSplitStorage(TT), this.load(dT), this._markLoadedCrossTabFeatureFlagChangesPending(), TT.debug && zx.info("Persistence loaded", TT.persistence, uy({}, this.props)), this.update_config(TT, TT, wT), this.save(), tw) {
          const TT = () => this.flush();
          tx(tw, "beforeunload", TT, {
            capture: !1
          }), tx(tw, "pagehide", TT, {
            capture: !1
          }), this._onStorage = TT => {
            if (this._splitStorageEligible && (!TT.storageArea || TT.storageArea === (null == tw ? void 0 : tw.localStorage)) && TT.key)
              if (TT.key !== this._name) {
                if (this._splitStorage) {
                  const wT = LG.find((wT => TT.key === this._groupEntryName(wT)));
                  wT && this._syncCrossTabFeatureFlagProperties(TT.key, wT)
                }
              } else this._syncCrossTabFeatureFlagProperties(TT.key, Vo)
          }, tx(tw, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(TT) {
        Object.entries(TT).forEach((TT => {
          let [wT, NT] = TT;
          const dT = this._pendingCrossTabFeatureFlagChanges.get(wT);
          if (!mo(wT) || !0 === dT) return;
          if (!0 === NT) return void this._setCrossTabFeatureFlagChangesPending(wT, !0);
          const yT = new Set(dT || []);
          NT.forEach((TT => yT.add(TT))), yT.size && this._setCrossTabFeatureFlagChangesPending(wT, yT)
        }))
      }
      onCrossTabFeatureFlagChange(TT) {
        return this._crossTabFeatureFlagHandlers.add(TT), () => this._crossTabFeatureFlagHandlers.delete(TT)
      }
      destroy() {
        this._onStorage && tw && (tw.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(TT, wT) {
        let NT, dT, yT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (dT = mY._get(TT), bN(dT)) {
            const TT = this._slotWriteState(wT);
            return TT.storageValue = null, wT !== Vo && (TT.persisted = !1), !1
          }
          NT = Ro(dT)
        } catch (TT) {
          return !1
        }
        const rT = wT === Vo ? NT : mY._parse(this._name);
        if (rT && this._hasCrossTabFeatureFlagIdentityMismatch(rT)) return !1;
        const xT = this._mergeCrossTabFeatureFlagProperties(NT, wT, yT);
        return wT === Vo && this._splitStorage && !Fo(this._partitionProps().main, NT) || this._rememberCrossTabStorageFingerprint(NT, wT, !0, dT), xT
      }
      _hasCrossTabFeatureFlagIdentityMismatch(TT) {
        const wT = this.props[kT],
          NT = TT[kT];
        return !XN(wT) && !XN(NT) && wT !== NT
      }
      _rememberCrossTabStorageFingerprint(TT, wT, NT, dT) {
        const yT = this._slotWriteState(wT);
        yT.storageValue = dT, wT !== Vo && (yT.persisted = NT);
        try {
          yT.fingerprint = this._entryFingerprint(TT, wT)
        } catch (TT) {
          yT.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(TT, wT, NT) {
        let dT = !1;
        return ho.forEach((NT => {
          var yT;
          const rT = null === (yT = cG(NT)) || void 0 === yT ? void 0 : yT.storageGroup;
          if (wT === Vo && this._splitStorage && rT || wT !== Vo && rT !== wT) return;
          const xT = NT in TT,
            YT = this._mergePendingCrossTabFeatureFlagChanges(NT, xT ? TT[NT] : void 0),
            GT = this._pendingCrossTabFeatureFlagChanges.has(NT) ? NT in this.props : xT;
          GT === NT in this.props && Fo(YT, this.props[NT]) || (GT ? this._setProp(NT, YT, !1) : this._deleteProp(NT, !1), dT = !0)
        })), dT && NT && this._crossTabFeatureFlagHandlers.forEach((TT => TT())), dT
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const TT = mY._get(this._name),
            wT = this._slotWriteState(Vo);
          let NT, dT = !1,
            yT = !1;
          if (TT !== wT.storageValue)
            if (bN(TT)) wT.storageValue = null;
            else {
              if (NT = Ro(TT), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(NT), this._crossTabFeatureFlagIdentityMismatch) return !1;
              yT = this._mergeCrossTabFeatureFlagProperties(NT, Vo, !1), !this._splitStorage || Fo(this._partitionProps().main, NT) ? this._rememberCrossTabStorageFingerprint(NT, Vo, !0, TT) : wT.storageValue = TT, dT = !0
            } return this._splitStorage && LG.forEach((TT => {
            const wT = mY._get(this._groupEntryName(TT)),
              rT = this._slotWriteState(TT),
              xT = NT || {},
              YT = dT && ho.some((wT => {
                var NT;
                return (null === (NT = cG(wT)) || void 0 === NT ? void 0 : NT.storageGroup) === TT && wT in xT
              }));
            if (wT === rT.storageValue && !YT) return;
            if (bN(wT)) return rT.storageValue = null, rT.persisted = !1, void(YT && (yT = this._mergeCrossTabFeatureFlagProperties(xT, TT, !1) || yT));
            const GT = Ro(wT);
            yT = this._mergeCrossTabFeatureFlagProperties(GT, TT, !1) || yT, this._rememberCrossTabStorageFingerprint(GT, TT, !0, wT)
          })), yT
        } catch (dT) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(TT, wT) {
        this._pendingCrossTabFeatureFlagChanges.set(TT, wT);
        const NT = cG(TT);
        (null == NT ? void 0 : NT.volatile) || (this._slotWriteState((this._splitStorage ? null == NT ? void 0 : NT.storageGroup : void 0) || Vo).fingerprint = void 0, this._markGroupDirty(TT))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ho.forEach((TT => this._pendingCrossTabFeatureFlagChanges.set(TT, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const TT = mY._get(this._name),
            wT = Ro(TT);
          this._slotWriteState(Vo).storageValue = TT, ho.forEach((TT => {
            var NT;
            const dT = this._splitStorage ? null === (NT = cG(TT)) || void 0 === NT ? void 0 : NT.storageGroup : void 0,
              yT = dT ? mY._get(this._groupEntryName(dT)) : null;
            if (dT) {
              const TT = this._slotWriteState(dT);
              TT.storageValue = yT, TT.persisted = !bN(yT)
            }
            const rT = dT && !bN(yT) ? Ro(yT) : wT;
            TT in this.props ? this._markPendingCrossTabFeatureFlagChanges(TT, rT[TT], this.props[TT]) : TT in rT && this._setCrossTabFeatureFlagChangesPending(TT, !0)
          }))
        } catch (dT) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(TT, wT) {
        const NT = this._pendingCrossTabFeatureFlagChanges.get(TT);
        if (!NT) return wT;
        if (!0 === NT) return this.props[TT];
        if ("$active_feature_flags" === TT) {
          const dT = new Set(MN(wT) ? wT : []),
            yT = new Set(MN(this.props[TT]) ? this.props[TT] : []);
          return NT.forEach((TT => yT.has(TT) ? dT.add(TT) : dT.delete(TT))), Array.from(dT)
        }
        const dT = fN(wT) ? uy({}, wT) : {},
          yT = fN(this.props[TT]) ? this.props[TT] : {};
        return NT.forEach((TT => {
          TT in yT ? dT[TT] = yT[TT] : delete dT[TT]
        })), dT
      }
      _markPendingCrossTabFeatureFlagChanges(TT, wT, NT) {
        if (!mo(TT)) return;
        const dT = this._pendingCrossTabFeatureFlagChanges.get(TT);
        if (!0 === dT) return;
        let yT = wT;
        if (this._splitStorageEligible) try {
          var rT;
          const wT = this._splitStorage ? null === (rT = cG(TT)) || void 0 === rT ? void 0 : rT.storageGroup : void 0,
            NT = wT ? this._groupEntryName(wT) : this._name;
          yT = Ro(mY._get(NT))[TT]
        } catch (TT) {}
        const xT = new Set(dT || []);
        if ("$active_feature_flags" === TT) {
          if (!XN(wT) && !MN(wT) || !XN(yT) && !MN(yT) || !MN(NT)) return void this._setCrossTabFeatureFlagChangesPending(TT, !0);
          const dT = new Set(wT || []),
            rT = new Set(yT || []),
            YT = new Set(NT);
          new Set([...dT, ...YT]).forEach((TT => {
            dT.has(TT) !== YT.has(TT) && xT.add(TT)
          })), xT.forEach((TT => {
            rT.has(TT) === YT.has(TT) && xT.delete(TT)
          }))
        } else {
          if (!fN(NT)) return void(Fo(yT, NT) ? this._pendingCrossTabFeatureFlagChanges.delete(TT) : this._setCrossTabFeatureFlagChangesPending(TT, !0));
          {
            if (!XN(wT) && !fN(wT) || XN(wT) && kN(NT) && XN(yT)) return void this._setCrossTabFeatureFlagChangesPending(TT, !0);
            const dT = fN(wT) ? wT : {},
              rT = fN(yT) ? yT : {};
            new Set([...Object.keys(dT), ...Object.keys(NT)]).forEach((TT => {
              TT in dT == TT in NT && Fo(dT[TT], NT[TT]) || xT.add(TT)
            })), xT.forEach((TT => {
              TT in rT == TT in NT && Fo(rT[TT], NT[TT]) && xT.delete(TT)
            }))
          }
        }
        xT.size ? this._setCrossTabFeatureFlagChangesPending(TT, xT) : this._pendingCrossTabFeatureFlagChanges.delete(TT)
      }
      _saveDebounceMs() {
        var TT;
        const wT = null === (TT = this._config) || void 0 === TT ? void 0 : TT.persistence_save_debounce_ms;
        return eN(wT) && wT > 0 ? wT : 0
      }
      _rememberCurrentCookieProperties(TT) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (TT) try {
            const wT = AY(TT, this._config.cookie_persisted_properties || []),
              NT = MY(wT, this._config.cookie_persisted_properties || []),
              dT = JSON.stringify(wT) + "|" + JSON.stringify(NT),
              yT = VY._get(this._name) || void 0;
            yT && fY(this._name, yT) === dT && (this._lastSeenCookiePropertiesFingerprint = dT, this._lastSeenMainCookieValue = yT)
          } catch (TT) {} else try {
            const TT = VY._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = TT ? fY(this._name, TT) : void 0, this._lastSeenMainCookieValue = TT
          } catch (TT) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(TT) {
        let wT, NT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !NT || this._cookieSyncSuppressed || !TT.cookieWinsOnConflict || "localstorage+cookie" !== TT.persistence.toLowerCase()) return !1;
        try {
          wT = VY._get(this._name) || void 0
        } catch (TT) {}
        if (!wT || wT === this._lastSeenMainCookieValue) return !1;
        const dT = fY(this._name, wT);
        let yT;
        try {
          yT = SY(JSON.parse(wT))
        } catch (TT) {
          return !1
        }
        if ((VY._get(this._name) || void 0) !== wT) return !1;
        this._lastSeenCookiePropertiesFingerprint = dT, this._lastSeenMainCookieValue = wT;
        const rT = uY(this._name, wT),
          xT = [...BY, ...rT.properties],
          mT = {};
        if (Object.keys(yT).forEach((TT => {
            const wT = yT[TT];
            (XN(wT) || bN(wT) || "" === wT || "$user_state" === TT && "anonymous" !== wT && "identified" !== wT) && (mT[TT] = !0, delete yT[TT])
          })), kN(yT)) return !1;
        const ST = "distinct_id" in yT || "anonymous" === yT.$user_state || "identified" === yT.$user_state,
          DT = this.props,
          MT = DT[kT],
          uT = DT[Aw],
          fT = nx({}, DT);
        [...BY, ...TT.cookie_persisted_properties || []].forEach((TT => {
          if (-1 !== xT.indexOf(TT) && !(TT in yT) && !mT[TT] && (ST || "distinct_id" !== TT && "$user_state" !== TT)) {
            const wT = fT[TT];
            (rT.isValid || -1 === BY.indexOf(TT) || !1 !== wT && 0 !== wT) && delete fT[TT]
          }
        })), this.props = nx(fT, yT), ho.forEach((TT => {
          const wT = TT in this.props;
          TT in DT === wT && Fo(DT[TT], this.props[TT]) || (wT ? this._markPendingCrossTabFeatureFlagChanges(TT, DT[TT], this.props[TT]) : this._setCrossTabFeatureFlagChangesPending(TT, !0))
        })), !ST || "$user_state" in yT || "$user_state" in this.props || this._setProp(Aw, pw);
        const XT = this.props[kT],
          UT = this.props[Aw];
        return !ST || XT === MT && UT === uT || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, lY._set(Go(this._name), !0), this._deleteProp(FT), this._deleteProp(YT), this._deleteProp(WT), this._deleteProp(GT), this._deleteProp(AT), this._deleteProp(hT), this._deleteProp(VT), this._deleteProp(oT), this._deleteProp(RT), "anonymous" !== UT || "identified" !== uT && "anonymous" !== yT.$user_state && (XN(MT) || XT === MT) || (So(this.props, yT), this._deleteProp(BT)), "identified" === UT ? this.props.$user_id = XT : delete this.props.$user_id, this._deleteProp(lT)), !0
      }
      consumeCookieIdentityChange() {
        const TT = Go(this._name),
          wT = this._cookieIdentityChangePending || !!lY._get(TT);
        return this._cookieIdentityChangePending = !1, wT && lY._remove(TT), wT
      }
      _beginCookieSyncSuppression() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !TT || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (XN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Vo], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          TT ? this._publishSuppressedCookieSnapshot() : XN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(TT) {
        -1 === Yo.indexOf(TT.persistence.toLowerCase()) && (zx.critical("Unknown persistence type " + TT.persistence + "; falling back to localStorage+cookie"), TT.persistence = "localStorage+cookie");
        const wT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const dT = [...BY, ...TT];
          return uy(uy({}, mY), {}, {
            _parse(TT) {
              try {
                let rT, xT = {};
                try {
                  rT = VY._get(TT) || void 0, xT = rT ? SY(JSON.parse(rT)) : {}
                } catch (TT) {}
                const YT = JSON.parse(mY._get(TT) || "{}");
                let GT;
                if (wT) {
                  const wT = uY(TT, rT),
                    NT = [...BY, ...wT.properties],
                    oT = {};
                  Object.keys(xT).forEach((TT => {
                    const wT = xT[TT];
                    bN(wT) || "" === wT || "$user_state" === TT && "anonymous" !== wT && "identified" !== wT || (oT[TT] = wT)
                  }));
                  const VT = "distinct_id" in oT || "anonymous" === oT.$user_state || "identified" === oT.$user_state;
                  if (Object.keys(oT).length > 0) {
                    var yT;
                    const TT = YT[kT],
                      rT = null !== (yT = YT.$user_state) && void 0 !== yT ? yT : pw;
                    dT.forEach((TT => {
                      if (-1 !== NT.indexOf(TT) && !(TT in xT) && (VT || "distinct_id" !== TT && "$user_state" !== TT)) {
                        const NT = YT[TT];
                        (wT.isValid || -1 === BY.indexOf(TT) || !1 !== NT && 0 !== NT) && delete YT[TT]
                      }
                    })), !VT || "$user_state" in xT || "$user_state" in YT || (YT[Aw] = pw), !VT || ("distinct_id" in oT ? oT[kT] : YT[kT]) === TT && ("$user_state" in oT ? oT[Aw] : YT[Aw]) === rT || (WY.forEach((TT => delete YT[TT])), "identified" === oT.$user_state && "distinct_id" in oT ? YT.$user_id = oT[kT] : delete YT.$user_id, "identified" !== oT.$user_state && (delete YT[rw], delete YT[BT]), delete YT.__alias)
                  }
                  GT = nx(YT, oT)
                } else GT = nx(xT, YT);
                return NT() || mY._set(TT, GT), GT
              } catch (TT) {}
              return null
            },
            _set(NT, dT, yT, rT, xT, YT) {
              const GT = mY._set(NT, dT, void 0, void 0, YT);
              try {
                const oT = AY(dT, TT);
                if (Object.keys(oT).length) {
                  if (wT) {
                    const wT = FY(NT),
                      VT = MY(oT, TT);
                    if (VY._set(wT, VT, yT, rT, xT, YT), VY._get(wT) !== JSON.stringify(VT)) {
                      VY._remove(wT, rT);
                      const TT = AY(dT);
                      return VY._set(NT, TT, yT, rT, xT, YT), GT
                    }
                  }
                  VY._set(NT, oT, yT, rT, xT, YT)
                }
              } catch (TT) {
                mY._error(TT)
              }
              return GT
            },
            _remove(TT, wT) {
              try {
                null == tw || tw.localStorage.removeItem(TT), VY._remove(TT, wT), VY._remove(FY(TT), wT)
              } catch (TT) {
                mY._error(TT)
              }
            }
          })
        }(TT.cookie_persisted_properties || [], TT.cookieWinsOnConflict, (() => !!this._disabled));
        let NT, dT = !1,
          yT = !1;
        const rT = TT.persistence.toLowerCase();
        return "localstorage" === rT && mY._is_supported() ? (NT = mY, yT = !0) : "localstorage+cookie" === rT && wT._is_supported() ? (NT = wT, yT = !0, dT = !0) : "sessionstorage" === rT && lY._is_supported() ? NT = lY : "memory" === rT ? NT = XY : "cookie" === rT && VY._is_supported() ? (NT = VY, dT = !0) : wT._is_supported() ? (NT = wT, yT = !0, dT = !0) : VY._is_supported() ? (NT = VY, dT = !0) : NT = XY, this._splitStorageEligible = yT, this._storesIdentityInCookie = dT, NT
      }
      _groupEntryName(TT) {
        return `${this._name}__${TT}`
      }
      _resolveSplitStorage(TT) {
        return this._splitStorageEligible && !!TT.split_storage
      }
      properties() {
        const TT = {};
        return px(this.props, ((wT, NT) => {
          const dT = cG(NT);
          if (!dT || "event" === dT.exposure) {
            var yT;
            if (null == dT || null === (yT = dT.shouldSkipFromEventProperties) || void 0 === yT ? void 0 : yT.call(dT, wT)) return;
            TT[NT] = wT
          }
        })), TT
      }
      load() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !TT) return;
        const wT = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          NT = wT ? mY._parse(this._name) : null;
        let dT = {};
        if (wT) try {
          dT = SY(VY._parse(this._name)), px(dT, ((TT, wT) => {
            (XN(TT) || bN(TT) || "" === TT) && delete dT[wT]
          }))
        } catch (TT) {}
        const yT = this.yrT._parse(this._name);
        if (yT && (this.props = nx({}, yT)), this._splitStorage && this._loadGroupEntries(), wT && yT) {
          var rT, xT;
          const TT = null == NT ? void 0 : NT[kT],
            wT = null !== (rT = null == NT ? void 0 : NT.$user_state) && void 0 !== rT ? rT : pw,
            YT = yT[kT],
            GT = null !== (xT = yT.$user_state) && void 0 !== xT ? xT : pw;
          if (YT !== TT || GT !== wT) {
            this._cookieIdentityChangePending = !0, this._disabled || lY._set(Go(this._name), !0);
            const NT = nx({}, this.props);
            WY.forEach((TT => delete NT[TT])), "anonymous" !== GT || "identified" !== wT && "anonymous" !== dT.$user_state && (XN(TT) || YT === TT) || (So(NT, dT), delete NT[BT]), this.props = NT;
            const yT = new Set;
            WY.forEach((TT => {
              var wT;
              const NT = null === (wT = cG(TT)) || void 0 === wT ? void 0 : wT.storageGroup;
              NT && yT.add(NT)
            })), yT.forEach((TT => {
              if (this._disabled) return;
              const wT = {};
              px(this.props, ((NT, dT) => {
                var yT;
                (null === (yT = cG(dT)) || void 0 === yT ? void 0 : yT.storageGroup) === TT && (wT[dT] = NT)
              })), kN(wT) ? (mY._remove(this._groupEntryName(TT)), this._slotState[TT] = {}) : mY._set(this._groupEntryName(TT), wT) && (this._slotState[TT] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(wT, TT)
              })
            }))
          }
        }
        lY._get(Go(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const TT of LG) {
          const wT = mY._parse(this._groupEntryName(TT));
          if (wT && !kN(wT)) {
            const NT = this._slotWriteState(TT);
            NT.persisted = !0, this._mainCarriesGroupKey(TT) || (NT.fingerprint = this._entryFingerprint(wT, TT)), this._groupEntryIsStale(TT, wT) || nx(this.props, wT)
          }
        }
      }
      _mainCarriesGroupKey(TT) {
        return Object.keys(this.props).some((wT => {
          var NT;
          return (null === (NT = cG(wT)) || void 0 === NT ? void 0 : NT.storageGroup) === TT
        }))
      }
      _groupEntryIsStale(TT, wT) {
        const NT = xo[TT];
        if (!NT) return !1;
        const dT = wT[NT],
          yT = this.props[NT];
        return eN(dT) && eN(yT) && yT > dT
      }
      refreshKey(TT) {
        var wT;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(TT)) return;
        const NT = this._splitStorage ? null === (wT = cG(TT)) || void 0 === wT ? void 0 : wT.storageGroup : void 0,
          dT = NT ? mY._parse(this._groupEntryName(NT)) : this.yrT._parse(this._name);
        if (dT && TT in dT) this._setProp(TT, dT[TT], !1);
        else {
          if (NT) {
            const wT = this.yrT._parse(this._name);
            if (wT && TT in wT) return void this._setProp(TT, wT[TT], !1)
          }
          this._deleteProp(TT, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const TT = this._saveDebounceMs();
        TT > 0 ? XN(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), TT)) : this._writeNow()
      }
      flush() {
        XN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !TT) return;
        TT || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Wo.forEach((TT => this.refreshKey(TT))));
        const wT = !TT && !this._storageMigrationInProgress;
        wT || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const NT = !!wT && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && zx.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(NT && this._crossTabFeatureFlagHandlers.forEach((TT => TT())));
        const dT = this._writeEntry(this.yrT, this._name, this.props, Vo);
        "written" === dT && this._rememberCurrentCookieProperties(this.props), "failed" !== dT && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), NT && this._crossTabFeatureFlagHandlers.forEach((TT => TT()))
      }
      _writeNowSplit() {
        const {
          main: TT,
          groups: wT
        } = this._partitionProps(), NT = this._writeEntry(this.yrT, this._name, TT, Vo);
        "written" === NT && this._rememberCurrentCookieProperties(TT), "failed" !== NT && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ho.forEach((TT => {
          var wT;
          (null === (wT = cG(TT)) || void 0 === wT ? void 0 : wT.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(TT)
        })));
        for (const yT of LG) {
          var dT;
          const TT = wT[yT];
          if (kN(TT) && !(null === (dT = this._slotState[yT]) || void 0 === dT ? void 0 : dT.persisted)) {
            ho.forEach((TT => {
              var wT;
              (null === (wT = cG(TT)) || void 0 === wT ? void 0 : wT.storageGroup) === yT && this._pendingCrossTabFeatureFlagChanges.delete(TT)
            }));
            continue
          }
          const NT = this._writeEntry(mY, this._groupEntryName(yT), TT, yT);
          "failed" !== NT && ho.forEach((TT => {
            const wT = cG(TT);
            (null == wT ? void 0 : wT.storageGroup) !== yT || "written" !== NT && wT.volatile || this._pendingCrossTabFeatureFlagChanges.delete(TT)
          }))
        }
      }
      _partitionProps() {
        const TT = {},
          wT = {
            flags: {},
            surveys: {}
          };
        return px(this.props, ((NT, dT) => {
          var yT;
          const rT = null === (yT = cG(dT)) || void 0 === yT ? void 0 : yT.storageGroup;
          rT ? wT[rT][dT] = NT : TT[dT] = NT
        })), {
          main: TT,
          groups: wT
        }
      }
      _entryFingerprint(TT, wT) {
        if (wT === Vo) return JSON.stringify(TT) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const NT = {};
        return px(TT, ((TT, wT) => {
          var dT;
          NT[wT] = (null === (dT = cG(wT)) || void 0 === dT ? void 0 : dT.volatile) ? "__volatile__" : TT
        })), JSON.stringify(NT)
      }
      _writeEntry(TT, wT, NT, dT) {
        const yT = this._slotWriteState(dT);
        if (dT !== Vo && !yT.xJ && !XN(yT.fingerprint)) return "skipped";
        let rT;
        try {
          if (rT = this._entryFingerprint(NT, dT), rT === yT.fingerprint) return yT.xJ = !1, "skipped"
        } catch (TT) {
          rT = void 0
        }
        return TT._set(wT, NT, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (yT.xJ = !1, dT !== Vo && (yT.persisted = !0), XN(rT) || (yT.fingerprint = rT), this._splitStorageEligible && (yT.storageValue = mY._get(wT)), "written") : (this._config.debug && zx.warn(`failed to persist storage entry "${wT}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: TT = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), XN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.yrT._remove(this._name, !1), this.yrT._remove(this._name, !0), !TT && this._ownsSplitStorage)
          for (const wT of LG) mY._remove(this._groupEntryName(wT));
        TT ? delete this._slotState[Vo] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(TT, wT, NT) {
        if (fN(TT)) {
          this.syncCookieProperties(), XN(wT) && (wT = "None"), this._expire_days = XN(NT) ? this._default_expiry : NT;
          let dT = !1;
          if (px(TT, ((TT, NT) => {
              this.props.hasOwnProperty(NT) && this.props[NT] !== wT || (this._setProp(NT, TT), dT = !0)
            })), dT) return this.save(), !0
        }
        return !1
      }
      register(TT, wT) {
        if (fN(TT)) {
          this.syncCookieProperties(), this._expire_days = XN(wT) ? this._default_expiry : wT;
          let NT = !1;
          if (px(TT, ((wT, dT) => {
              TT.hasOwnProperty(dT) && (this.props[dT] !== wT || fN(wT) || MN(wT)) && (this._setProp(dT, wT), NT = !0)
            })), NT) return this.save(), !0
        }
        return !1
      }
      unregister(TT) {
        this.syncCookieProperties();
        const wT = "string" == typeof TT ? [TT] : TT;
        let NT = !1;
        for (const dT of wT) dT in this.props && (this._deleteProp(dT), NT = !0);
        NT && this.save()
      }
      update_campaign_params() {
        const TT = null == TN ? void 0 : TN.URL;
        if (TT === this._campaign_params_url) return;
        const wT = ZG(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          NT = !kN(Ox(wT));
        return NT && this.register(wT), this._campaign_params_url = TT, NT ? wT : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const TT = null == TN ? void 0 : TN.referrer;
          return TT ? tG(TT) : {}
        }())
      }
      update_referrer_info() {
        var TT;
        this.register_once({
          $referrer: wo(),
          $referring_domain: (null == TN ? void 0 : TN.referrer) && (null === (TT = sG(TN.referrer)) || void 0 === TT ? void 0 : TT.host) || To
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const TT = No(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [kw]: this._storesIdentityInCookie ? {
            r: oo(TT.r),
            u: TT.u ? oo(TT.u) : void 0
          } : TT
        }, void 0)
      }
      get_initial_props() {
        const TT = {};
        px([fw, uw], (wT => {
          const NT = this.props[wT];
          NT && px(NT, (function(wT, NT) {
            TT["$initial_" + FN(NT)] = wT
          }))
        }));
        const wT = this.props[kw];
        if (wT) {
          const NT = function(TT) {
            const wT = yo(TT, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              NT = {};
            return px(wT, (function(TT, wT) {
              NT[`$initial_${FN(wT)}`] = TT
            })), NT
          }(wT, this._config.disable_capture_url_hashes);
          nx(TT, NT)
        }
        return TT
      }
      safe_merge(TT) {
        return px(this.props, (function(wT, NT) {
          NT in TT || (TT[NT] = wT)
        })), TT
      }
      update_config(TT, wT, NT) {
        const dT = TT.persistence !== wT.persistence,
          yT = !((TT, wT) => {
            if (TT.length !== wT.length) return !1;
            const NT = [...TT].sort(),
              dT = [...wT].sort();
            return NT.every(((TT, wT) => TT === dT[wT]))
          })(TT.cookie_persisted_properties || [], wT.cookie_persisted_properties || []),
          rT = dT || yT,
          xT = TT.cookieWinsOnConflict !== wT.cookieWinsOnConflict,
          YT = TT.disable_persistence || !!NT,
          GT = !!this._disabled && !YT;
        YT || this._syncCookieProperties(wT, GT), this._config = TT, !YT && (dT || yT || xT) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(uy(uy({}, TT), {}, {
          cookie_persisted_properties: wT.cookie_persisted_properties
        }), GT));
        const oT = rT || xT ? this._buildStorage(TT) : this.yrT;
        this._truncateExistingPersonInfoForCookie();
        const VT = this._resolveSplitStorage(TT),
          hT = rT || VT !== this._splitStorage,
          mT = !YT && (hT || TT.cross_subdomain_cookie !== this._cross_subdomain || TT.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(GT);
        this._storageMigrationInProgress = hT;
        try {
          if (this._default_expiry = this._expire_days = TT.cookie_expiration, this.set_disabled(YT), this.set_cross_subdomain(TT.cross_subdomain_cookie), this.set_secure(TT.secure_cookie), hT) {
            const TT = this.props;
            this.clear(), this.yrT = oT, this._splitStorage = VT, this.props = TT, this.save()
          } else xT && (this.yrT = oT, YT || (delete this._slotState[Vo], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, mT && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const TT = this.props[kw];
        if (!this._storesIdentityInCookie || !fN(TT) || "string" != typeof TT.r) return;
        const wT = oo(TT.r),
          NT = "string" == typeof TT.u ? oo(TT.u) : TT.u;
        wT === TT.r && NT === TT.u || this._setProp(kw, uy(uy({}, TT), {}, {
          r: wT,
          u: NT
        }))
      }
      set_disabled(TT) {
        this._disabled = TT, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(TT) {
        TT !== this._cross_subdomain && (this._cross_subdomain = TT, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(TT) {
        TT !== this._secure && (this._secure = TT, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(TT, wT) {
        const NT = this.props.__timers || {};
        NT[TT] = wT, this._setProp(iT, NT), this.save()
      }
      remove_event_timer(TT) {
        const wT = this.props.__timers || {},
          NT = wT[TT];
        return XN(NT) || (delete wT[TT], this._setProp(iT, wT), this.save()), NT
      }
      get_property(TT) {
        return this.props[TT]
      }
      set_property(TT, wT) {
        this._setProp(TT, wT), this.save()
      }
      _setProp(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var dT;
        const yT = this.props[TT];
        this.props[TT] = wT, NT && ("distinct_id" !== TT && "$user_state" !== TT || yT === wT || (this._localIdentityChangePending = !0), Bo(TT) && !Fo(yT, wT) && this._metaIdentifierChangePending.add(TT), this._markPendingCrossTabFeatureFlagChanges(TT, yT, wT), (null === (dT = cG(TT)) || void 0 === dT ? void 0 : dT.volatile) || this._markGroupDirty(TT))
      }
      _deleteProp(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[TT], wT && (mo(TT) && this._setCrossTabFeatureFlagChangesPending(TT, !0), Bo(TT) && this._metaIdentifierChangePending.add(TT), this._markGroupDirty(TT))
      }
      _markGroupDirty(TT) {
        var wT;
        const NT = null === (wT = cG(TT)) || void 0 === wT ? void 0 : wT.storageGroup;
        NT && (this._slotWriteState(NT).xJ = !0)
      }
      _slotWriteState(TT) {
        return this._slotState[TT] || (this._slotState[TT] = {})
      }
    };
    const Do = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Mo = "events",
      uo = "cancelEvents",
      fo = "popover",
      ko = "api",
      Xo = "widget",
      Uo = "survey shown",
      bo = "survey dismissed",
      go = "survey sent",
      eo = "$survey_id",
      Lo = "$survey_iteration",
      Eo = "$survey_last_seen_date",
      io = "popover",
      co = "inline";

    function Ko(TT) {
      let wT = !0;
      return {
        dispose() {
          if (wT) {
            wT = !1;
            const NT = TT();
            NT && uN(NT.then) && NT.then(void 0, (() => {}))
          }
        }
      }
    }
    const jo = "product tour shown",
      Po = "$product_tour_last_seen_date",
      qo = "$product_tour_type",
      zo = sx("[RateLimiter]");
    var so = class {
      constructor(TT) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = TT => {
          const wT = TT.text;
          if (wT && wT.length) try {
            (JSON.parse(wT).quota_limited || []).forEach((TT => {
              zo.info(`${TT||"events"} is quota limited.`), this.serverLimits[TT] = (new Date).getTime() + 6e4
            }))
          } catch (TT) {
            return void zo.warn(`could not rate limit - continuing. Error: "${null==TT?void 0:TT.message}"`, {
              text: wT
            })
          }
        }, this.instance = TT, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var TT;
        return (null === (TT = this.instance.config.rate_limiting) || void 0 === TT ? void 0 : TT.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var TT;
        return Math.max((null === (TT = this.instance.config.rate_limiting) || void 0 === TT ? void 0 : TT.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var wT, NT, dT;
        const {
          captureEventsBurstLimit: yT,
          captureEventsPerSecond: rT
        } = this, xT = (new Date).getTime(), YT = null !== (wT = null === (NT = this.instance.persistence) || void 0 === NT ? void 0 : NT.get_property("$capture_rate_limit")) && void 0 !== wT ? wT : {
          tokens: yT,
          last: xT
        };
        YT.tokens += (xT - YT.last) / 1e3 * rT, YT.last = xT, YT.tokens > yT && (YT.tokens = yT);
        const GT = 1 > YT.tokens;
        if (GT || TT || (YT.tokens = Math.max(0, YT.tokens - 1)), GT && !TT) {
          const TT = (eN(YT.dropped) ? YT.dropped : 0) + 1;
          YT.dropped = TT, !this.lastEventRateLimited && this._captureWarning(TT) && (YT.dropped = 0)
        }
        return this.lastEventRateLimited = GT, null === (dT = this.instance.persistence) || void 0 === dT || dT.set_property("$capture_rate_limit", YT), {
          isRateLimited: GT,
          remainingTokens: YT.tokens
        }
      }
      _isPropertyAllowed(TT) {
        const wT = this.instance.config.property_denylist;
        return !MN(wT) || !wT.includes(TT)
      }
      _triggeringPage() {
        var TT;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == wN ? void 0 : wN.pathname)) return `${null!==(TT=wN.origin)&&void 0!==TT?TT:""}${wN.pathname}`
      }
      _captureWarning(TT) {
        var wT, NT;
        const {
          captureEventsBurstLimit: dT,
          captureEventsPerSecond: yT
        } = this, rT = this._triggeringPage(), xT = this._isPropertyAllowed("$session_id") ? null === (wT = (NT = this.instance).get_session_id) || void 0 === wT ? void 0 : wT.call(NT) : void 0, YT = [`${TT} event(s) dropped since the last warning`, rT ? `triggered on ${rT}` : void 0, xT ? `session ${xT}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${YT}. Config is set to ${yT} events per second and ${dT} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(TT) {
        const wT = this.serverLimits[TT || "events"] || !1;
        return !1 !== wT && (new Date).getTime() < wT
      }
    };
    const ao = sx("[RemoteConfig]");
    var po = class {
      constructor(TT) {
        this._instance = TT
      }
      get remoteConfig() {
        var TT;
        return null === (TT = GN._POSTHOG_REMOTE_CONFIG) || void 0 === TT || null === (TT = TT[this._instance.config.token]) || void 0 === TT ? void 0 : TT.config
      }
      _loadRemoteConfigJs(TT) {
        var wT, NT, dT;
        (null === (wT = GN.__PosthogExtensions__) || void 0 === wT ? void 0 : wT.loadExternalDependency) ? null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (dT = NT.loadExternalDependency) || void 0 === dT || dT.call(NT, this._instance, "remote-config", (() => TT(this.remoteConfig))): TT()
      }
      _loadRemoteConfigJSON(TT) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: TT
        })
      }
      load() {
        try {
          if (this.remoteConfig) return ao.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void ao.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((TT => {
            if (!TT) return ao.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((TT => {
              this._onRemoteConfig(TT.json, TT)
            }));
            this._onRemoteConfig(TT)
          }))
        } catch (dT) {
          ao.error("Error loading remote config", dT), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(TT, wT) {
        !TT && wT && (0 === wT.statusCode ? wT.error || ao.warn("Failed to fetch remote config from PostHog.") : ao.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(TT ? {
            ok: !0,
            config: TT
          } : {
            ok: !1
          })
        } catch (TT) {
          ao.error("Error applying remote config", TT)
        }
        if (!1 !== (null == TT ? void 0 : TT.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var NT;
          null === (NT = this._instance.featureFlags) || void 0 === NT || NT.ensureFlagsLoaded()
        } catch (TT) {
          ao.error("Error loading feature flags", TT)
        }
      }
    };
    var no = Uint8Array,
      vo = Uint16Array,
      Jo = Uint32Array,
      Oo = new no([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Co = new no([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Zo = new no([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Io = function(TT, wT) {
        for (var NT = new vo(31), dT = 0; 31 > dT; ++dT) NT[dT] = wT += 1 << TT[dT - 1];
        var yT = new Jo(NT[30]);
        for (dT = 1; 30 > dT; ++dT)
          for (var rT = NT[dT]; NT[dT + 1] > rT; ++rT) yT[rT] = rT - NT[dT] << 5 | dT;
        return [NT, yT]
      },
      to = Io(Oo, 2),
      Qo = to[1];
    to[0][28] = 258, Qo[258] = 28;
    for (var Ho = Io(Co, 0)[1], TV = new vo(32768), wV = 0; 32768 > wV; ++wV) {
      var NV = (43690 & wV) >>> 1 | (21845 & wV) << 1;
      TV[wV] = ((65280 & (NV = (61680 & (NV = (52428 & NV) >>> 2 | (13107 & NV) << 2)) >>> 4 | (3855 & NV) << 4)) >>> 8 | (255 & NV) << 8) >>> 1
    }
    var dV = function(TT, wT, NT) {
        for (var dT = TT.length, yT = 0, rT = new vo(wT); dT > yT; ++yT) ++rT[TT[yT] - 1];
        var xT, YT = new vo(wT);
        for (yT = 0; wT > yT; ++yT) YT[yT] = YT[yT - 1] + rT[yT - 1] << 1;
        if (NT) {
          xT = new vo(1 << wT);
          var GT = 15 - wT;
          for (yT = 0; dT > yT; ++yT)
            if (TT[yT])
              for (var oT = yT << 4 | TT[yT], VT = wT - TT[yT], hT = YT[TT[yT] - 1]++ << VT, mT = hT | (1 << VT) - 1; mT >= hT; ++hT) xT[TV[hT] >>> GT] = oT
        } else
          for (xT = new vo(dT), yT = 0; dT > yT; ++yT) xT[yT] = TV[YT[TT[yT] - 1]++] >>> 15 - TT[yT];
        return xT
      },
      yV = new no(288);
    for (wV = 0; 144 > wV; ++wV) yV[wV] = 8;
    for (wV = 144; 256 > wV; ++wV) yV[wV] = 9;
    for (wV = 256; 280 > wV; ++wV) yV[wV] = 7;
    for (wV = 280; 288 > wV; ++wV) yV[wV] = 8;
    var rV = new no(32);
    for (wV = 0; 32 > wV; ++wV) rV[wV] = 5;
    var xV = dV(yV, 9, 0),
      YV = dV(rV, 5, 0),
      GV = function(TT) {
        return (TT / 8 | 0) + (7 & TT && 1)
      },
      oV = function(TT, wT, NT) {
        (null == wT || 0 > wT) && (wT = 0), (null == NT || NT > TT.length) && (NT = TT.length);
        var dT = new(TT instanceof vo ? vo : TT instanceof Jo ? Jo : no)(NT - wT);
        return dT.set(TT.subarray(wT, NT)), dT
      },
      VV = function(TT, wT, NT) {
        var dT = wT / 8 | 0;
        TT[dT] |= NT <<= 7 & wT, TT[dT + 1] |= NT >>> 8
      },
      hV = function(TT, wT, NT) {
        var dT = wT / 8 | 0;
        TT[dT] |= NT <<= 7 & wT, TT[dT + 1] |= NT >>> 8, TT[dT + 2] |= NT >>> 16
      },
      mV = function(TT, wT) {
        for (var NT = [], dT = 0; TT.length > dT; ++dT) TT[dT] && NT.push({
          s: dT,
          f: TT[dT]
        });
        var yT = NT.length,
          rT = NT.slice();
        if (!yT) return [new no(0), 0];
        if (1 == yT) {
          var xT = new no(NT[0].s + 1);
          return xT[NT[0].s] = 1, [xT, 1]
        }
        NT.sort((function(TT, wT) {
          return TT.f - wT.f
        })), NT.push({
          s: -1,
          f: 25001
        });
        var YT = NT[0],
          GT = NT[1],
          oT = 0,
          VT = 1,
          hT = 2;
        for (NT[0] = {
            s: -1,
            f: YT.f + GT.f,
            l: YT,
            r: GT
          }; VT != yT - 1;) YT = NT[NT[hT].f > NT[oT].f ? oT++ : hT++], GT = NT[oT != VT && NT[hT].f > NT[oT].f ? oT++ : hT++], NT[VT++] = {
          s: -1,
          f: YT.f + GT.f,
          l: YT,
          r: GT
        };
        var mT = rT[0].s;
        for (dT = 1; yT > dT; ++dT) rT[dT].s > mT && (mT = rT[dT].s);
        var WT = new vo(mT + 1),
          BT = WV(NT[VT - 1], WT, 0);
        if (BT > wT) {
          dT = 0;
          var FT = 0,
            RT = BT - wT,
            ST = 1 << RT;
          for (rT.sort((function(TT, wT) {
              return WT[wT.s] - WT[TT.s] || TT.f - wT.f
            })); yT > dT; ++dT) {
            var AT = rT[dT].s;
            if (wT >= WT[AT]) break;
            FT += ST - (1 << BT - WT[AT]), WT[AT] = wT
          }
          for (FT >>>= RT; FT > 0;) {
            var DT = rT[dT].s;
            wT > WT[DT] ? FT -= 1 << wT - WT[DT]++ - 1 : ++dT
          }
          for (; dT >= 0 && FT; --dT) {
            var MT = rT[dT].s;
            WT[MT] == wT && (--WT[MT], ++FT)
          }
          BT = wT
        }
        return [new no(WT), BT]
      },
      WV = function(TT, wT, NT) {
        return -1 == TT.s ? Math.max(WV(TT.l, wT, NT + 1), WV(TT.r, wT, NT + 1)) : wT[TT.s] = NT
      },
      BV = function(TT) {
        for (var wT = TT.length; wT && !TT[--wT];);
        for (var NT = new vo(++wT), dT = 0, yT = TT[0], rT = 1, xT = function(TT) {
            NT[dT++] = TT
          }, YT = 1; wT >= YT; ++YT)
          if (TT[YT] == yT && YT != wT) ++rT;
          else {
            if (!yT && rT > 2) {
              for (; rT > 138; rT -= 138) xT(32754);
              rT > 2 && (xT(rT > 10 ? rT - 11 << 5 | 28690 : rT - 3 << 5 | 12305), rT = 0)
            } else if (rT > 3) {
              for (xT(yT), --rT; rT > 6; rT -= 6) xT(8304);
              rT > 2 && (xT(rT - 3 << 5 | 8208), rT = 0)
            }
            for (; rT--;) xT(yT);
            rT = 1, yT = TT[YT]
          } return [NT.subarray(0, dT), wT]
      },
      FV = function(TT, wT) {
        for (var NT = 0, dT = 0; wT.length > dT; ++dT) NT += TT[dT] * wT[dT];
        return NT
      },
      RV = function(TT, wT, NT) {
        var dT = NT.length,
          yT = GV(wT + 2);
        TT[yT] = 255 & dT, TT[yT + 1] = dT >>> 8, TT[yT + 2] = 255 ^ TT[yT], TT[yT + 3] = 255 ^ TT[yT + 1];
        for (var rT = 0; dT > rT; ++rT) TT[yT + rT + 4] = NT[rT];
        return 8 * (yT + 4 + dT)
      },
      SV = function(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
        VV(wT, VT++, NT), ++yT[256];
        for (var hT = mV(yT, 15), mT = hT[0], WT = hT[1], BT = mV(rT, 15), FT = BT[0], RT = BT[1], ST = BV(mT), AT = ST[0], DT = ST[1], MT = BV(FT), uT = MT[0], fT = MT[1], kT = new vo(19), XT = 0; AT.length > XT; ++XT) kT[31 & AT[XT]]++;
        for (XT = 0; uT.length > XT; ++XT) kT[31 & uT[XT]]++;
        for (var UT = mV(kT, 7), lT = UT[0], bT = UT[1], gT = 19; gT > 4 && !lT[Zo[gT - 1]]; --gT);
        var eT, LT, ET, iT, cT = oT + 5 << 3,
          KT = FV(yT, yV) + FV(rT, rV) + xT,
          jT = FV(yT, mT) + FV(rT, FT) + xT + 14 + 3 * gT + FV(kT, lT) + (2 * kT[16] + 3 * kT[17] + 7 * kT[18]);
        if (KT >= cT && jT >= cT) return RV(wT, VT, TT.subarray(GT, GT + oT));
        if (VV(wT, VT, 1 + (KT > jT)), VT += 2, KT > jT) {
          eT = dV(mT, WT, 0), LT = mT, ET = dV(FT, RT, 0), iT = FT;
          var PT = dV(lT, bT, 0);
          for (VV(wT, VT, DT - 257), VV(wT, VT + 5, fT - 1), VV(wT, VT + 10, gT - 4), VT += 14, XT = 0; gT > XT; ++XT) VV(wT, VT + 3 * XT, lT[Zo[XT]]);
          VT += 3 * gT;
          for (var qT = [AT, uT], zT = 0; 2 > zT; ++zT) {
            var sT = qT[zT];
            for (XT = 0; sT.length > XT; ++XT) VV(wT, VT, PT[aT = 31 & sT[XT]]), VT += lT[aT], aT > 15 && (VV(wT, VT, sT[XT] >>> 5 & 127), VT += sT[XT] >>> 12)
          }
        } else eT = xV, LT = yV, ET = YV, iT = rV;
        for (XT = 0; YT > XT; ++XT)
          if (dT[XT] > 255) {
            var aT;
            hV(wT, VT, eT[257 + (aT = dT[XT] >>> 18 & 31)]), VT += LT[aT + 257], aT > 7 && (VV(wT, VT, dT[XT] >>> 23 & 31), VT += Oo[aT]);
            var pT = 31 & dT[XT];
            hV(wT, VT, ET[pT]), VT += iT[pT], pT > 3 && (hV(wT, VT, dT[XT] >>> 5 & 8191), VT += Co[pT])
          } else hV(wT, VT, eT[dT[XT]]), VT += LT[dT[XT]];
        return hV(wT, VT, eT[256]), VT + LT[256]
      },
      AV = new Jo([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      DV = (new no(0), function() {
        for (var TT = new Jo(256), wT = 0; 256 > wT; ++wT) {
          for (var NT = wT, dT = 9; --dT;) NT = (1 & NT && 3988292384) ^ NT >>> 1;
          TT[wT] = NT
        }
        return TT
      }()),
      MV = function(TT, wT, NT) {
        for (; NT; ++wT) TT[wT] = NT, NT >>>= 8
      };
    const uV = !!dN || !!NN,
      fV = new WeakMap,
      kV = "text/plain";
    let XV = 0,
      UV = !1;
    const lV = (TT, wT) => {
        const [NT, dT] = TT.split("#"), [yT, rT] = NT.split("?");
        if (!rT) return TT;
        const xT = rT.split("&").filter((TT => TT.split("=")[0] !== wT)).join("&");
        return `${yT}${xT?`?${xT}`:""}${dT?`#${dT}`:""}`
      },
      bV = function(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var dT;
        const [yT, rT] = TT.split("?"), xT = uy({}, wT), YT = null !== (dT = null == rT ? void 0 : rT.split("&").map((TT => {
          var wT;
          const [dT, yT] = TT.split("="), rT = NT && null !== (wT = xT[dT]) && void 0 !== wT ? wT : yT;
          return delete xT[dT], `${dT}=${rT}`
        }))) && void 0 !== dT ? dT : [], GT = function(TT) {
          let wT, NT, dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const yT = [];
          return px(TT, (function(TT, dT) {
            XN(TT) || XN(dT) || "undefined" === dT || (wT = encodeURIComponent((TT => TT instanceof File)(TT) ? TT.name : TT.toString()), NT = encodeURIComponent(dT), yT[yT.length] = NT + "=" + wT)
          })), yT.join(dT)
        }(xT);
        return GT && YT.push(GT), YT.length > 0 ? `${yT}?${YT.join("&")}` : yT
      },
      gV = TT => {
        if (TT._encodedBody) return TT._encodedBody;
        const {
          data: wT,
          compression: NT
        } = TT;
        if (!wT) return;
        if (NT === Do.GZipJS) {
          const TT = function(TT, wT) {
            void 0 === wT && (wT = {});
            var NT = function() {
                var TT = 4294967295;
                return {
                  p(wT) {
                    for (var NT = TT, dT = 0; wT.length > dT; ++dT) NT = DV[255 & NT ^ wT[dT]] ^ NT >>> 8;
                    TT = NT
                  },
                  d: () => 4294967295 ^ TT
                }
              }(),
              dT = TT.length;
            NT.p(TT);
            var yT, rT, xT, YT, GT = (YT = 10 + ((yT = wT).filename && yT.filename.length + 1 || 0), function(TT, wT, NT, dT, yT, rT) {
                var xT = TT.length,
                  YT = new no(dT + xT + 5 * (1 + Math.floor(xT / 7e3)) + 8),
                  GT = YT.subarray(dT, YT.length - 8),
                  oT = 0;
                if (!wT || 8 > xT)
                  for (var VT = 0; xT >= VT; VT += 65535) {
                    var hT = VT + 65535;
                    xT > hT ? oT = RV(GT, oT, TT.subarray(VT, hT)) : (GT[VT] = rT, oT = RV(GT, oT, TT.subarray(VT, xT)))
                  } else {
                    for (var mT = AV[wT - 1], WT = mT >>> 13, BT = 8191 & mT, FT = (1 << NT) - 1, RT = new vo(32768), ST = new vo(FT + 1), AT = Math.ceil(NT / 3), DT = 2 * AT, MT = function(wT) {
                        return (TT[wT] ^ TT[wT + 1] << AT ^ TT[wT + 2] << DT) & FT
                      }, uT = new Jo(25e3), fT = new vo(288), kT = new vo(32), XT = 0, UT = 0, lT = (VT = 0, 0), bT = 0, gT = 0; xT > VT; ++VT) {
                      var eT = MT(VT),
                        LT = 32767 & VT,
                        ET = ST[eT];
                      if (RT[LT] = ET, ST[eT] = LT, VT >= bT) {
                        var iT = xT - VT;
                        if ((XT > 7e3 || lT > 24576) && iT > 423) {
                          oT = SV(TT, GT, 0, uT, fT, kT, UT, lT, gT, VT - gT, oT), lT = XT = UT = 0, gT = VT;
                          for (var cT = 0; 286 > cT; ++cT) fT[cT] = 0;
                          for (cT = 0; 30 > cT; ++cT) kT[cT] = 0
                        }
                        var KT = 2,
                          jT = 0,
                          PT = BT,
                          qT = LT - ET & 32767;
                        if (iT > 2 && eT == MT(VT - qT))
                          for (var zT = Math.min(WT, iT) - 1, sT = Math.min(32767, VT), aT = Math.min(258, iT); sT >= qT && --PT && LT != ET;) {
                            if (TT[VT + KT] == TT[VT + KT - qT]) {
                              for (var pT = 0; aT > pT && TT[VT + pT] == TT[VT + pT - qT]; ++pT);
                              if (pT > KT) {
                                if (KT = pT, jT = qT, pT > zT) break;
                                var nT = Math.min(qT, pT - 2),
                                  vT = 0;
                                for (cT = 0; nT > cT; ++cT) {
                                  var JT = VT - qT + cT + 32768 & 32767,
                                    OT = JT - RT[JT] + 32768 & 32767;
                                  OT > vT && (vT = OT, ET = JT)
                                }
                              }
                            }
                            qT += (LT = ET) - (ET = RT[LT]) + 32768 & 32767
                          }
                        if (jT) {
                          uT[lT++] = 268435456 | Qo[KT] << 18 | Ho[jT];
                          var CT = 31 & Qo[KT],
                            ZT = 31 & Ho[jT];
                          UT += Oo[CT] + Co[ZT], ++fT[257 + CT], ++kT[ZT], bT = VT + KT, ++XT
                        } else uT[lT++] = TT[VT], ++fT[TT[VT]]
                      }
                    }
                    oT = SV(TT, GT, rT, uT, fT, kT, UT, lT, gT, VT - gT, oT)
                  }
                return oV(YT, 0, dT + GV(oT) + 8)
              }(rT = TT, null == (xT = wT).level ? 6 : xT.level, null == xT.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(rT.length)))) : 12 + xT.mem, YT, 0, !0)),
              oT = GT.length;
            return function(TT, wT) {
              var NT = wT.filename;
              if (TT[0] = 31, TT[1] = 139, TT[2] = 8, TT[8] = 2 > wT.level ? 4 : 9 == wT.level ? 2 : 0, TT[9] = 3, 0 != wT.mtime && MV(TT, 4, Math.floor(new Date(wT.mtime || Date.now()) / 1e3)), NT) {
                TT[3] = 8;
                for (var dT = 0; NT.length >= dT; ++dT) TT[dT + 10] = NT.charCodeAt(dT)
              }
            }(GT, wT), MV(GT, oT - 8, NT.d()), MV(GT, oT - 4, dT), GT
          }(function(TT) {
            var wT = TT.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(TT);
            for (var NT = new no(TT.length + (TT.length >>> 1)), dT = 0, yT = function(TT) {
                NT[dT++] = TT
              }, rT = 0; wT > rT; ++rT) {
              if (dT + 5 > NT.length) {
                var xT = new no(dT + 8 + (wT - rT << 1));
                xT.set(NT), NT = xT
              }
              var YT = TT.charCodeAt(rT);
              128 > YT ? yT(YT) : 2048 > YT ? (yT(192 | YT >>> 6), yT(128 | 63 & YT)) : YT > 55295 && 57344 > YT ? (yT(240 | (YT = 65536 + (1047552 & YT) | 1023 & TT.charCodeAt(++rT)) >>> 18), yT(128 | YT >>> 12 & 63), yT(128 | YT >>> 6 & 63), yT(128 | 63 & YT)) : (yT(224 | YT >>> 12), yT(128 | YT >>> 6 & 63), yT(128 | 63 & YT))
            }
            return oV(NT, 0, dT)
          }(zG(wT)), {
            mtime: 0
          });
          return {
            contentType: kV,
            body: TT.buffer.slice(TT.byteOffset, TT.byteOffset + TT.byteLength),
            estimatedSize: TT.byteLength
          }
        }
        if (NT === Do.Base64) {
          const TT = function(TT) {
              return TT ? btoa(encodeURIComponent(TT).replace(/%([0-9A-F]{2})/g, ((TT, wT) => String.fromCharCode(parseInt(wT, 16))))) : TT
            }(zG(wT)),
            NT = (TT => "data=" + encodeURIComponent("string" == typeof TT ? TT : zG(TT)))(TT);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: NT,
            estimatedSize: new Blob([NT]).size
          }
        }
        const dT = zG(wT);
        return {
          contentType: "application/json",
          body: dT,
          estimatedSize: new Blob([dT]).size
        }
      },
      eV = TT => {
        const wT = () => "sendBeacon" === TT.transport ? {
          url: bV(TT.url, {
            compression: Do.Base64
          }),
          encodedBody: gV(uy(uy({}, TT), {}, {
            compression: Do.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: lV(TT.url, "compression"),
          encodedBody: gV(uy(uy({}, TT), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let NT;
        try {
          NT = gV(TT)
        } catch (NT) {
          if (ur(TT.compression, aG(TT.url, "compression"))) return zx.error("Failed to gzip request body, sending uncompressed payload", NT), wT();
          throw NT
        }
        return NT && ur(TT.compression, aG(TT.url, "compression")) && !((dT = NT.body) instanceof ArrayBuffer ? Mr(new Uint8Array(dT)) : ArrayBuffer.isView(dT) && Mr(new Uint8Array(dT.buffer, dT.byteOffset, dT.byteLength))) ? (UV = !0, wT()) : {
          url: TT.url,
          encodedBody: NT
        };
        var dT
      },
      LV = TT => {
        try {
          return eV(TT)
        } catch (rT) {
          var wT;
          return zx.error(rT), void(null === (wT = TT.callback) || void 0 === wT || wT.call(TT, {
            statusCode: 0,
            error: rT
          }))
        }
      },
      EV = function() {
        var TT = vN((function*(TT) {
          const wT = yield function(TT) {
            return br.apply(this, arguments)
          }(zG(TT.data), rT.DEBUG, {
            rethrow: !0
          });
          if (!wT) return TT;
          const NT = yield wT.arrayBuffer();
          return uy(uy({}, TT), {}, {
            _encodedBody: {
              contentType: kV,
              body: NT,
              estimatedSize: NT.byteLength
            }
          })
        }));
        return function(wT) {
          return TT.apply(this, arguments)
        }
      }(),
      iV = /Failed to fetch|NetworkError|Load failed/i,
      cV = TT => "TypeError" === (null == TT ? void 0 : TT.name) && iV.test((null == TT ? void 0 : TT.message) || ""),
      KV = TT => {
        try {
          const wT = function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof TT || !TT) return;
            const NT = TT.trim(),
              dT = /^\d+\s*,/.test(NT) ? NT.slice(0, NT.indexOf(",")).trim() : NT;
            if (/^\d+$/.test(dT)) {
              const TT = 1e3 * Math.min(Number(dT), 300);
              return TT > 0 ? TT : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(dT)) return;
            const yT = /^\w{3} \w{3} /.test(dT) ? dT + " GMT" : dT,
              rT = Date.parse(yT) - wT;
            return Number.isFinite(rT) && rT > 0 ? Math.min(rT, Gy) : void 0
          }(TT());
          return XN(wT) ? void 0 : Math.min(wT, 3e4)
        } catch (TT) {
          return
        }
      },
      jV = TT => {
        const wT = LV(TT);
        if (!wT) return;
        const NT = new dN;
        fV.set(NT, !0);
        const {
          url: dT,
          encodedBody: yT
        } = wT;
        NT.open(TT.method || "GET", dT, !0);
        const {
          contentType: rT,
          body: xT
        } = null != yT ? yT : {};
        px(TT.headers, (function(TT, wT) {
          NT.setRequestHeader(wT, TT)
        })), rT && NT.setRequestHeader("Content-Type", rT), TT.timeout && (NT.timeout = TT.timeout), NT.onreadystatechange = () => {
          if (4 === NT.readyState) {
            var wT;
            const dT = {
              statusCode: NT.status,
              text: NT.responseText
            };
            if (200 === NT.status) try {
              dT.json = JSON.parse(NT.responseText)
            } catch (TT) {}
            null === (wT = TT.callback) || void 0 === wT || wT.call(TT, dT, KV((() => NT.getResponseHeader("Retry-After"))))
          }
        }, NT.send(xT)
      },
      PV = TT => {
        const wT = LV(TT);
        if (!wT) return;
        const {
          url: NT,
          encodedBody: dT
        } = wT, {
          contentType: yT,
          body: rT,
          estimatedSize: xT
        } = null != dT ? dT : {}, YT = new Headers;
        px(TT.headers, (function(TT, wT) {
          YT.append(wT, TT)
        })), yT && YT.append("Content-Type", yT);
        let GT = null,
          oT = !1;
        if (yN) {
          const wT = new yN;
          GT = {
            signal: wT.signal,
            timeout: setTimeout((() => {
              oT = !0;
              try {
                wT.abort(my("AbortError", "PostHog request timed out" + ((NT = TT.timeout) ? ` after ${NT}ms` : "")))
              } catch (TT) {
                hT(TT)
              }
              var NT
            }), TT.timeout)
          }
        }
        let VT = !1;
        const hT = wT => {
          var NT;
          VT || (VT = !0, oT && "AbortError" === (null == wT ? void 0 : wT.name) || cV(wT) ? zx.warn(wT) : zx.error(wT), null === (NT = TT.callback) || void 0 === NT || NT.call(TT, {
            statusCode: 0,
            error: wT
          }))
        };
        let mT = 0;
        const WT = () => {
          XV -= mT, mT = 0, GT && clearTimeout(GT.timeout)
        };
        try {
          const wT = uy({
              method: (null == TT ? void 0 : TT.method) || "GET",
              headers: YT,
              referrerPolicy: "strict-origin",
              body: rT,
              signal: null == GT ? void 0 : GT.signal
            }, TT.fetchOptions),
            dT = null != xT ? xT : XN(rT) ? 0 : void 0;
          wT.keepalive = "POST" === wT.method && !TT._keepaliveDisabled && !1 !== wT.keepalive && wT.body === rT && !XN(dT) && dT >= 0 && 52428.8 > XV + dT, wT.keepalive && (mT = dT, XV += mT), NN(NT, wT).then((wT => wT.text().then((NT => {
            var dT;
            if (VT) return;
            const yT = {
              statusCode: wT.status,
              text: NT
            };
            if (200 === wT.status) try {
              yT.json = JSON.parse(NT)
            } catch (TT) {
              zx.error(TT)
            }
            VT = !0, WT(), null === (dT = TT.callback) || void 0 === dT || dT.call(TT, yT, KV((() => wT.headers.get("Retry-After"))))
          })))).catch((TT => {
            WT(), hT(TT)
          })).finally(WT)
        } catch (TT) {
          WT(), hT(TT)
        }
      },
      qV = TT => {
        try {
          var wT;
          const {
            url: NT,
            encodedBody: dT
          } = eV(TT), {
            contentType: yT,
            body: rT,
            estimatedSize: xT
          } = null != dT ? dT : {};
          if (!rT) return;
          const YT = rT instanceof Blob ? rT : new Blob([rT], {
            type: yT
          });
          if (Hw.sendBeacon(NT, YT)) return;
          const GT = MN(TT.data) ? TT.data : null === (wT = TT.data) || void 0 === wT ? void 0 : wT.batch;
          if (MN(GT) && GT.length > 1 && (null != xT ? xT : 0) > 16384) {
            const wT = Math.ceil(GT.length / 2),
              NT = wT => MN(TT.data) ? wT : uy(uy({}, TT.data), {}, {
                batch: wT
              });
            return qV(uy(uy({}, TT), {}, {
              data: NT(GT.slice(0, wT))
            })), void qV(uy(uy({}, TT), {}, {
              data: NT(GT.slice(wT))
            }))
          }
          zx.warn(`Beacon of ~${null!=xT?xT:0} bytes was rejected by the browser, falling back to ${NN?"fetch":"XHR"}`), NN ? PV(uy(uy({}, TT), {}, {
            _keepaliveDisabled: !0
          })) : jV(TT)
        } catch (TT) {
          zx.warn("Beacon send failed", TT)
        }
      },
      zV = (TT, wT, NT, dT) => {
        const yT = "query" === dT ? "POST" === wT ? "sent_at" : "_" : void 0;
        return bV(NT === Do.GZipJS ? lV(TT, "compression") : TT, uy(uy({}, yT ? {
          [yT]: Date.now().toString()
        } : {}), NT === Do.GZipJS ? {} : {
          compression: NT
        }))
      },
      sV = (() => {
        const TT = [];
        return NN && TT.push({
          transport: "fetch",
          method: PV
        }), dN && TT.push({
          transport: "XHR",
          method: jV
        }), (null == Hw ? void 0 : Hw.sendBeacon) && TT.push({
          transport: "sendBeacon",
          method: qV
        }), TT
      })();
    let aV = !uV && -1 === (null == xN ? void 0 : xN.indexOf("MSIE")) && -1 === (null == xN ? void 0 : xN.indexOf("Mozilla"));

    function pV(TT, wT, NT) {
      var dT, yT, rT;
      NT && (wT = uy(uy({}, wT), {}, {
        callback: TT => NT(TT)
      })), TT.__loaded ? aV ? TT.__request_queue.push(wT) : TT.rateLimiter.isServerRateLimited(wT.batchKey) ? wT.fireCallbackOnDrop && (null === (yT = wT.callback) || void 0 === yT || yT.call(wT, {
        statusCode: 429
      })) : (wT.transport = wT.transport || TT.config.api_transport, wT.headers = uy(uy({}, TT.config.request_headers), wT.headers), wT.compression = "best-available" === wT.compression ? null !== (dT = TT.compression) && void 0 !== dT ? dT : wT.compressionFallback : wT.compression, (XN(TT.config.disable_beacon) ? TT.config.__preview_disable_beacon : TT.config.disable_beacon) && (wT.disableTransport = ["sendBeacon"]), wT.fetchOptions = wT.fetchOptions || TT.config.fetch_options, ((TT, wT) => {
        var NT, dT, yT;
        const rT = uy(uy({}, TT), {}, {
          callback: null != wT ? wT : wT => {
            var NT;
            return null === (NT = TT.callback) || void 0 === NT ? void 0 : NT.call(TT, wT)
          }
        });
        rT.timeout = rT.timeout || 6e4;
        const xT = null !== (NT = rT.transport) && void 0 !== NT ? NT : "fetch";
        "sendBeacon" === xT && XN(rT.compression) && rT.data && (rT.compression = Do.Base64), "POST" === rT.method && rT.data && ("capture-body" === rT.timestampMode ? rT.data = (TT => {
          var wT, NT;
          const dT = (MN(TT) ? TT : [TT]).map((TT => uy(uy({}, TT), TT.timestamp instanceof Date && !isNaN(TT.timestamp.getTime()) ? {
              timestamp: TT.timestamp.toISOString()
            } : {}))),
            yT = dT[0];
          return {
            api_key: null !== (wT = null == yT || null === (NT = yT.properties) || void 0 === NT ? void 0 : NT.token) && void 0 !== wT ? wT : null == yT ? void 0 : yT.token,
            batch: dT,
            sent_at: (new Date).toISOString()
          }
        })(rT.data) : "body" === rT.timestampMode && (rT.data = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return MN(TT) ? TT.map((TT => uy(uy({}, TT), {}, {
            sent_at: wT
          }))) : uy(uy({}, TT), {}, {
            sent_at: wT
          })
        }(rT.data))), rT.url = zV(rT.url, rT.method, rT.compression, rT.timestampMode);
        const YT = sV.filter((TT => !rT.disableTransport || !TT.transport || !rT.disableTransport.includes(TT.transport))),
          GT = null !== (dT = null === (yT = function(TT, wT) {
            for (let NT = 0; TT.length > NT; NT++)
              if (wT(TT[NT])) return TT[NT]
          }(YT, (TT => TT.transport === xT))) || void 0 === yT ? void 0 : yT.method) && void 0 !== dT ? dT : YT[0].method;
        if (!GT) throw new Error("No available transport method");
        const oT = TT => {
          try {
            GT(TT)
          } catch (TT) {
            var wT;
            cV(TT) ? zx.warn(TT) : zx.error(TT), null === (wT = rT.callback) || void 0 === wT || wT.call(rT, {
              statusCode: 0,
              error: TT
            })
          }
        };
        "sendBeacon" !== xT && !rT.preferSyncCompression && rT.data && rT.compression === Do.GZipJS && rN && "undefined" != typeof Promise && !UV ? EV(rT).then((TT => {
          oT(TT)
        })).catch((wT => {
          if (fr(wT)) return UV = !0, void oT(uy(uy({}, rT), {}, {
            compression: void 0,
            url: zV(TT.url, TT.method, void 0, TT.timestampMode)
          }));
          (TT => {
            if (!TT || "object" != typeof TT) return !1;
            const wT = "name" in TT ? String(TT.name) : "";
            return fr(TT) || wT === Dr
          })(wT) && (UV = !0), oT(rT)
        })) : oT(rT)
      })(wT, ((dT, yT) => {
        var rT, xT, YT;
        TT.rateLimiter.checkForLimiting(dT), 400 > dT.statusCode || null === (rT = (xT = TT.config).on_request_error) || void 0 === rT || rT.call(xT, dT), NT ? NT(dT, yT) : null === (YT = wT.callback) || void 0 === YT || YT.call(wT, dT)
      }))) : wT.fireCallbackOnDrop && (null === (rT = wT.callback) || void 0 === rT || rT.call(wT, {
        statusCode: 0
      }))
    }
    var nV = class {
      constructor(TT, wT) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = ZN((null == wT ? void 0 : wT.flush_interval_ms) || 3e3, 250, 5e3, zx.createLogger("flush interval"), 3e3), this._sendRequest = TT
      }
      enqueue(TT) {
        this._queue.push(TT), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const TT = this._queue.length > 0 ? this._formatQueue() : {},
          wT = Object.values(TT);
        [...wT.filter((TT => 0 === TT.url.indexOf("/e"))), ...wT.filter((TT => 0 !== TT.url.indexOf("/e")))].map((TT => {
          this._sendRequestSafely(uy(uy({}, TT), {}, {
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
          const TT = this._formatQueue();
          for (const wT in TT) this._sendRequestSafely(TT[wT])
        }
      }
      _sendRequestSafely(TT, wT) {
        try {
          this._sendRequest(TT, wT)
        } catch (TT) {
          zx.error(TT)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const TT = {},
          wT = {};
        px(this._queue, (NT => {
          var dT;
          const yT = NT,
            rT = ((yT ? yT.batchKey : null) || yT.url) + (yT.batchGroup ? `:${yT.batchGroup}` : "");
          XN(TT[rT]) && (TT[rT] = uy(uy({}, yT), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), wT[rT] = []), null === (dT = TT[rT].data) || void 0 === dT || dT.push(yT.data), yT.callback && wT[rT].push(yT.callback)
        }));
        for (const NT in wT) {
          const dT = wT[NT];
          dT.length && (TT[NT].callback = TT => {
            for (const wT of dT) wT(TT)
          })
        }
        return this._queue = [], TT
      }
    };
    const vV = ["retriesPerformedSoFar"];
    var JV = class {
        constructor(TT) {
          this._instance = TT, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!XN(tw) && "onLine" in tw.navigator) {
            if (this._areWeOnline = tw.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, tx(tw, "online", this._onlineListener), tx(tw, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(TT, wT) {
          let {
            retriesPerformedSoFar: NT
          } = TT, dT = gr(TT, vV);
          LN(NT) && (dT.url = bV(dT.url, {
            retry_count: NT
          })), pV(this._instance, wT ? uy(uy({}, dT), {}, {
            transport: wT
          }) : dT, ((TT, wT) => {
            var yT;
            if (200 !== TT.statusCode && (400 > TT.statusCode || TT.statusCode >= 500)) {
              if ((0 === TT.statusCode ? 3 : 10) > (null != NT ? NT : 0)) return void this._enqueue(uy({
                retriesPerformedSoFar: NT
              }, dT), wT);
              0 === TT.statusCode && zx.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=NT?NT:0} retries.`)
            }
            null === (yT = dT.callback) || void 0 === yT || yT.call(dT, TT)
          }))
        }
        _enqueue(TT, wT) {
          const NT = TT.retriesPerformedSoFar || 0;
          TT.retriesPerformedSoFar = NT + 1;
          const dT = Math.max(function(TT) {
              const wT = 3e3 * Math.pow(2, TT),
                NT = wT / 2,
                dT = Math.min(18e5, wT),
                yT = (Math.random() - .5) * (dT - NT);
              return Math.ceil(dT + yT)
            }(NT), null != wT ? wT : 0),
            yT = Date.now() + dT;
          this._queue.push({
            retryAt: yT,
            requestOptions: TT
          });
          let rT = `Enqueued failed request for retry in ${dT}`;
          navigator.onLine || (rT += " (Browser is offline)"), zx.warn(rT), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const TT = Date.now(),
            wT = [],
            NT = this._queue.filter((NT => TT > NT.retryAt || (wT.push(NT), !1)));
          if (this._queue = wT, NT.length > 0)
            for (const {
                requestOptions: dT
              }
              of NT) this.retriableRequest(dT)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, XN(tw) || (this._onlineListener && (tw.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (tw.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: TT
            }
            of this._queue) try {
            this._instance._send_request(uy(uy({}, TT), {}, {
              callback: MN(TT.data) ? void 0 : TT.callback,
              transport: "sendBeacon"
            }))
          } catch (dT) {
            zx.error(dT)
          }
          this._queue = []
        }
      },
      OV = class {
        constructor(TT) {
          this._instance = TT, this._updateScrollData = () => {
            var TT, wT, NT, dT;
            this._context || (this._context = {});
            const yT = this.scrollElement(),
              rT = this.scrollY(),
              xT = yT ? Math.max(0, yT.scrollHeight - yT.clientHeight) : 0,
              YT = rT + ((null == yT ? void 0 : yT.clientHeight) || 0),
              GT = (null == yT ? void 0 : yT.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(rT), this._context.maxScrollY = Math.max(rT, null !== (TT = this._context.maxScrollY) && void 0 !== TT ? TT : 0), this._context.maxScrollHeight = Math.max(xT, null !== (wT = this._context.maxScrollHeight) && void 0 !== wT ? wT : 0), this._context.lastContentY = YT, this._context.maxContentY = Math.max(YT, null !== (NT = this._context.maxContentY) && void 0 !== NT ? NT : 0), this._context.maxContentHeight = Math.max(GT, null !== (dT = this._context.maxContentHeight) && void 0 !== dT ? dT : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const TT = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), TT
        }
        startMeasuringScrollPosition() {
          tx(tw, "scroll", this._updateScrollData, {
            capture: !0
          }), tx(tw, "scrollend", this._updateScrollData, {
            capture: !0
          }), tx(tw, "resize", this._updateScrollData)
        }
        scrollElement() {
          var TT;
          if (!this._scrollRoot) return null == tw || null === (TT = tw.document) || void 0 === TT ? void 0 : TT.documentElement;
          {
            const TT = MN(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const NT of TT) {
              var wT;
              const TT = null == tw || null === (wT = tw.document) || void 0 === wT ? void 0 : wT.querySelector(NT);
              if (TT) return TT
            }
          }
        }
        _scrollPosition(TT) {
          var wT, NT;
          const dT = "y" === TT ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const TT = this.scrollElement();
            return TT && TT[dT] || 0
          }
          return tw ? "y" === TT ? tw.scrollY || tw.pageYOffset || (null === (wT = tw.document) || void 0 === wT || null === (wT = wT.documentElement) || void 0 === wT ? void 0 : wT.scrollTop) || 0 : tw.scrollX || tw.pageXOffset || (null === (NT = tw.document) || void 0 === NT || null === (NT = NT.documentElement) || void 0 === NT ? void 0 : NT.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const CV = TT => No(null == TT ? void 0 : TT.config.mask_personal_data_properties, null == TT ? void 0 : TT.config.custom_personal_data_properties, null == TT ? void 0 : TT.config.disable_capture_url_hashes);
    var ZV = class {
        constructor(TT, wT, NT, dT) {
          this._onSessionIdCallback = TT => {
            const wT = this._getStored();
            if (wT && wT.sessionId === TT) return;
            const NT = {
              sessionId: TT,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Dw]: NT
            })
          }, this._instance = TT, this._sessionIdManager = wT, this._persistence = NT, this._sessionSourceParamGenerator = dT || CV, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Dw]
        }
        getSetOnceProps() {
          var TT;
          const wT = null === (TT = this._getStored()) || void 0 === TT ? void 0 : TT.props;
          return wT ? "r" in wT ? yo(wT, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: wT.referringDomain,
            $pathname: wT.initialPathName,
            utm_source: wT.utm_source,
            utm_campaign: wT.utm_campaign,
            utm_medium: wT.utm_medium,
            utm_content: wT.utm_content,
            utm_term: wT.utm_term
          } : {}
        }
        getSessionProps() {
          const TT = {};
          return px(Ox(this.getSetOnceProps()), ((wT, NT) => {
            "$current_url" === NT && (NT = "url"), TT[`$session_entry_${FN(NT)}`] = wT
          })), TT
        }
      },
      IV = class {
        on(TT, wT) {
          return this._events[TT] || (this._events[TT] = []), this._events[TT].push(wT), () => {
            this._events[TT] = this._events[TT].filter((TT => TT !== wT))
          }
        }
        emit(TT, wT) {
          for (const NT of this._events[TT] || []) NT(wT);
          for (const NT of this._events["*"] || []) NT(TT, wT)
        }
        constructor() {
          this._events = {}
        }
      };
    const tV = sx("[SessionId]"),
      QV = 864e5;
    var HV = class {
      on(TT, wT) {
        return this._eventEmitter.on(TT, wT)
      }
      constructor(TT, wT, NT) {
        var dT;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new IV, this._sessionHasBeenIdleTooLong = (TT, wT) => !(!LN(TT) || !LN(wT)) && Math.abs(TT - wT) > this.sessionTimeoutMs, !TT.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === TT.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = TT.config, this._persistence = TT.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = wT || rY, this._windowIdGenerator = NT || rY;
        const yT = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * ZN(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, tV.createLogger("session_idle_timeout_seconds"), 1800), TT.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + yT + "_window_id", this._primary_window_exists_storage_key = "ph_" + yT + "_primary_window_exists", this._canUseSessionStorage()) {
          const TT = lY._parse(this._window_id_storage_key),
            wT = lY._parse(this._primary_window_exists_storage_key);
          TT && !wT ? this._windowId = TT : lY._remove(this._window_id_storage_key), lY._set(this._primary_window_exists_storage_key, !0)
        }(null === (dT = this._config.bootstrap) || void 0 === dT ? void 0 : dT.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(TT) {
        return XN(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(TT), this._sessionId && TT(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((wT => wT !== TT))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && lY._is_supported()
      }
      _setWindowId(TT) {
        TT !== this._windowId && (this._windowId = TT, this._canUseSessionStorage() && lY._set(this._window_id_storage_key, TT))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? lY._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(TT) {
        const wT = this._lastPersistedActivityTimestamp;
        return !bN(wT) && !bN(TT) && 5e3 > Math.abs(TT - wT)
      }
      _setSessionId(TT, wT, NT) {
        const dT = wT !== this._sessionActivityTimestamp,
          yT = !(TT !== this._sessionId || NT !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = NT, this._sessionActivityTimestamp = wT, this._sessionId = TT, yT && !dT || yT && this._isActivityChangeBelowGranularity(wT) || (this._lastPersistedActivityTimestamp = wT, this._persistence.register({
          [QT]: [wT, TT, NT]
        }))
      }
      _useCrossTabRefreshHardening() {
        var TT;
        const wT = null === (TT = this._config) || void 0 === TT ? void 0 : TT.persistence_save_debounce_ms;
        return LN(wT) && wT > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(QT) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var TT;
        if (bN(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, wT, NT] = this._getSessionId();
        wT === this._sessionId && NT === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [QT]: [this._sessionActivityTimestamp, null !== (TT = this._sessionId) && void 0 !== TT ? TT : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [TT] = this._getSessionId(), wT = LN(TT) ? TT : 0, NT = LN(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(wT, NT)
      }
      _isSessionIdleAfterCrossTabRefresh(TT) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(TT, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const TT = this._persistence.props[QT];
        return MN(TT) && 2 === TT.length && TT.push(TT[0]), TT || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const NT = (TT => {
              const wT = TT.replace(/-/g, "");
              if (32 !== wT.length) throw new Error("Not a valid UUID");
              if ("7" !== wT[12]) throw new Error("Not a UUIDv7");
              return parseInt(wT.substring(0, 12), 16)
            })(TT);
            return NT > wT + 6e4 ? void tV.error("Bootstrap sessionID cannot be in the future") : NT
          } catch (TT) {
            return void tV.error("Invalid sessionID in bootstrap", TT)
          }
        }(TT);
        return !XN(NT) && (wT ? this._pendingBootstrapSession = {
          sessionId: TT,
          sessionStartTimestamp: NT
        } : this._setSessionId(TT, (new Date).getTime(), NT), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && tw && (tw.removeEventListener(Jw, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && lY._remove(this._primary_window_exists_storage_key)
        }, tx(tw, Jw, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const dT = wT || (new Date).getTime(),
          yT = this._sessionId;
        if (NT) this._lastCookieSyncTimestamp = dT;
        else if (bN(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > dT || dT - this._lastCookieSyncTimestamp >= 1e3) {
          var rT, xT;
          null === (rT = (xT = this._persistence).syncCookieProperties) || void 0 === rT || rT.call(xT), this._lastCookieSyncTimestamp = dT
        }
        let [, YT, GT] = this._getSessionId();
        const oT = !XN(yT) && YT !== yT,
          VT = this._freshestActivityTimestamp();
        let hT = this._getWindowId();
        const mT = this._pendingBootstrapSession,
          WT = !!mT && (mT.sessionStartTimestamp > dT + 6e4 || dT - mT.sessionStartTimestamp > QV),
          BT = mT ? WT : LN(GT) && Math.abs(dT - GT) > QV;
        let FT = !1,
          RT = oT,
          ST = !YT || !!mT;
        const AT = YT;
        let DT = !ST && !TT && this._sessionHasBeenIdleTooLong(dT, VT);
        if (DT && (DT = this._isSessionIdleAfterCrossTabRefresh(dT), DT || tV.info("cross-tab refresh kept the session alive", {
            sessionId: YT
          }), [, YT, GT] = this._getSessionId(), DT || (ST = !YT || !!mT)), ST || DT || BT) {
          RT = !1;
          const TT = mT && !WT;
          YT = TT ? mT.sessionId : this._sessionIdGenerator(), hT = this._windowIdGenerator(), tV.info("new session ID assigned", {
            sessionId: YT,
            windowId: hT,
            bootstrapped: !!TT,
            changeReason: {
              noSessionId: ST,
              activityTimeout: DT,
              sessionPastMaximumLength: BT
            }
          }), GT = TT ? mT.sessionStartTimestamp : dT, this._pendingBootstrapSession = void 0, FT = !0
        } else hT || (hT = this._windowIdGenerator(), FT = !0), RT = RT || YT !== AT, RT && (tV.info("adopted cross-tab session id", {
          sessionId: YT,
          windowId: hT
        }), FT = !0);
        const MT = LN(VT) && TT && !BT ? VT : dT,
          uT = LN(GT) ? GT : (new Date).getTime();
        this._setWindowId(hT), this._setSessionId(YT, MT, uT), TT || this._resetIdleTimer();
        const fT = {
          noSessionId: ST,
          activityTimeout: DT,
          sessionPastMaximumLength: BT,
          crossTabAdoption: RT
        };
        return FT && this._sessionIdChangedHandlers.forEach((TT => TT(YT, hT, fT))), {
          sessionId: YT,
          windowId: hT,
          sessionStartTimestamp: uT,
          changeReason: FT ? fT : void 0,
          lastActivityTimestamp: VT
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const TT = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: TT
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Th = function(TT, wT) {
      if (!TT) return !1;
      const NT = TT.userAgent;
      if (NT && CN(NT, wT)) return !0;
      try {
        const NT = null == TT ? void 0 : TT.userAgentData;
        if ((null == NT ? void 0 : NT.brands) && NT.brands.some((TT => CN(null == TT ? void 0 : TT.brand, wT)))) return !0
      } catch (TT) {}
      return !!TT.webdriver
    };

    function wh() {
      return (wh = vN((function*() {
        const TT = null == Hw ? void 0 : Hw.userAgentData;
        if (null == TT ? void 0 : TT.getHighEntropyValues) try {
          const wT = yield TT.getHighEntropyValues(["model"]), NT = null == wT ? void 0 : wT.model;
          return UN(NT) && NT.length > 0 ? NT : void 0
        } catch (TT) {
          return void zx.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", TT)
        }
      }))).apply(this, arguments)
    }

    function Nh(TT, wT) {
      let NT = `$survey_${wT}/${TT.id}`;
      return TT.current_iteration && TT.current_iteration > 0 && (NT = `$survey_${wT}/${TT.id}/${TT.current_iteration}`), NT
    }

    function dh(TT) {
      var wT;
      return !!(null === (wT = TT.conditions) || void 0 === wT || null === (wT = wT.events) || void 0 === wT || null === (wT = wT.values) || void 0 === wT ? void 0 : wT.length)
    }
    const yh = (TT, wT) => {
        if (!(TT => {
            try {
              new RegExp(TT)
            } catch (TT) {
              return !1
            }
            return !0
          })(wT)) return !1;
        try {
          return new RegExp(wT).test(TT)
        } catch (TT) {
          return !1
        }
      },
      rh = TT => TT.toLowerCase(),
      xh = {
        exact: (TT, wT) => wT.some((wT => TT.some((TT => wT === TT)))),
        is_not: (TT, wT) => wT.every((wT => TT.every((TT => wT !== TT)))),
        regex: (TT, wT) => wT.some((wT => TT.some((TT => yh(wT, TT))))),
        not_regex: (TT, wT) => wT.every((wT => TT.every((TT => !yh(wT, TT))))),
        icontains: (TT, wT) => wT.map(rh).some((wT => TT.map(rh).some((TT => wT.includes(TT))))),
        not_icontains: (TT, wT) => wT.map(rh).every((wT => TT.map(rh).every((TT => !wT.includes(TT))))),
        gt: (TT, wT) => wT.some((wT => {
          const NT = parseFloat(wT);
          return !isNaN(NT) && TT.some((TT => NT > parseFloat(TT)))
        })),
        lt: (TT, wT) => wT.some((wT => {
          const NT = parseFloat(wT);
          return !isNaN(NT) && TT.some((TT => NT < parseFloat(TT)))
        }))
      };

    function Yh(TT, wT) {
      return !TT || Object.entries(TT).every((TT => {
        let [NT, dT] = TT;
        const yT = null == wT ? void 0 : wT[NT];
        if (null == yT) return !1;
        const rT = xh[dT.operator];
        return !!rT && rT(dT.values.map(String), [String(yT)])
      }))
    }

    function Gh(TT, wT, NT) {
      return zG({
        distinct_id: TT,
        userPropertiesToSet: wT,
        userPropertiesToSetOnce: NT
      })
    }
    const oh = "custom",
      Vh = "i.posthog.com",
      hh = /^\/static\//,
      mh = ["/s/", "/e/", "/i/"];
    var Wh = class {
      constructor(TT) {
        this._regionCache = {}, this.instance = TT
      }
      get apiHost() {
        const TT = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === TT ? "https://us.i.posthog.com" : TT
      }
      get flagsApiHost() {
        const TT = this.instance.config.flags_api_host;
        return TT ? TT.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var TT;
        let wT = null === (TT = this.instance.config.ui_host) || void 0 === TT ? void 0 : TT.replace(/\/$/, "");
        return wT || (wT = this.apiHost.replace(`.${Vh}`, ".posthog.com")), "https://app.posthog.com" === wT ? "https://us.posthog.com" : wT
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : oh), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(TT) {
        if (!hh.test(TT)) return;
        const wT = this.instance.config.asset_host;
        return "string" == typeof wT && wT.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(TT) {
        const wT = sG(TT);
        return wT ? wT.protocol + "//" + wT.host + wT.pathname : void 0
      }
      _prepareEndpoint(TT, wT, NT) {
        if ("ui" === TT) return NT;
        let dT = NT;
        const yT = this.instance.config.rewriteRequestPath;
        if (yT) {
          var rT;
          const TT = (null === (rT = sG(NT)) || void 0 === rT ? void 0 : rT.href) || NT;
          dT = yT(new URL(TT)).toString()
        }
        if (yT && "api" === TT && mh.some((TT => 0 === wT.indexOf(TT)))) {
          const TT = this._urlKey(dT);
          if (TT) {
            const wT = this.apiHost;
            let NT = this._ingestionEndpoints;
            (null == NT ? void 0 : NT.apiHost) === wT && NT.rewriteRequestPath === yT || (NT = {
              apiHost: wT,
              rewriteRequestPath: yT,
              urls: new Set
            }, this._ingestionEndpoints = NT), NT.urls.add(TT)
          }
        }
        return dT
      }
      isIngestionEndpoint(TT) {
        const wT = this._ingestionEndpoints,
          NT = this._urlKey(TT);
        return (null == wT ? void 0 : wT.apiHost) === this.apiHost && wT.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!NT && wT.urls.has(NT)
      }
      endpointFor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (wT && (wT = "/" === wT[0] ? wT : `/${wT}`), "ui" === TT) return this._prepareEndpoint(TT, wT, this.uiHost + wT);
        if ("flags" === TT) return this._prepareEndpoint(TT, wT, this.flagsApiHost + wT);
        if ("assets" === TT) {
          const NT = this._staticAssetHostOverride(wT);
          if (NT) return this._prepareEndpoint(TT, wT, `${NT}${wT}`)
        }
        if (this.region === oh) return this._prepareEndpoint(TT, wT, this.apiHost + wT);
        const NT = Vh + wT;
        switch (TT) {
          case "assets":
            return this._prepareEndpoint(TT, wT, `https://${this.region}-assets.${NT}`);
          case "api":
            return this._prepareEndpoint(TT, wT, `https://${this.region}.${NT}`)
        }
      }
    };
    const Bh = sx("[Surveys]"),
      Fh = TT => {
        try {
          const wT = (TT => ((TT, wT) => `seenSurvey_${function(TT){return TT.current_iteration&&TT.current_iteration>0?`${TT.id}_${TT.current_iteration}`:TT.id}(wT)}`)(0, TT))(TT);
          if (localStorage.getItem(wT)) return;
          localStorage.setItem(wT, "true")
        } catch (TT) {
          Bh.error("Failed to persist survey seen state", TT)
        }
      },
      Rh = [fo, Xo, ko],
      Sh = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: io
      },
      Ah = sx("[PostHog ExternalIntegrations]"),
      Dh = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Mh = class {
      constructor(TT) {
        this._instance = TT
      }
      _loadScript(TT, wT) {
        var NT, dT;
        null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (dT = NT.loadExternalDependency) || void 0 === dT || dT.call(NT, this._instance, TT, (TT => {
          if (TT) return Ah.error("failed to load script", TT);
          wT()
        }))
      }
      startIfEnabledOrStop() {
        var TT;
        for (const [yT, rT] of Object.entries(null !== (TT = this._instance.config.integrations) && void 0 !== TT ? TT : {})) {
          var wT, NT, dT;
          rT && !(null === (wT = GN.__PosthogExtensions__) || void 0 === wT || null === (wT = wT.integrations) || void 0 === wT ? void 0 : wT[yT]) && this._loadScript(Dh[yT], (() => {
            var TT;
            null === (TT = GN.__PosthogExtensions__) || void 0 === TT || null === (TT = TT.integrations) || void 0 === TT || null === (TT = TT[yT]) || void 0 === TT || TT.start(this._instance)
          })), !rT && (null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (NT = NT.integrations) || void 0 === NT ? void 0 : NT[yT]) && (null === (dT = GN.__PosthogExtensions__) || void 0 === dT || null === (dT = dT.integrations) || void 0 === dT || null === (dT = dT[yT]) || void 0 === dT || dT.stop())
        }
      }
    };
    const uh = "autocapture",
      fh = "featureFlags",
      kh = "logs",
      Xh = "surveys";
    var Uh = class {
        constructor(TT) {
          this._instance = TT
        }
        initialize() {}
        get(TT) {
          const wT = this._instance.persistence;
          if ("string" == typeof TT) return null == wT ? void 0 : wT.get_property(TT);
          const NT = {};
          for (const dT of TT) {
            const TT = null == wT ? void 0 : wT.get_property(dT);
            XN(TT) || (NT[dT] = TT)
          }
          return NT
        }
        set(TT, wT) {
          var NT;
          null === (NT = this._instance.persistence) || void 0 === NT || NT.register("string" == typeof TT ? {
            [TT]: wT
          } : TT)
        }
        remove(TT) {
          var wT;
          null === (wT = this._instance.persistence) || void 0 === wT || wT.unregister(TT)
        }
      },
      lh = class {
        constructor(TT) {
          this.instance = TT, this._logger = zx, this.kv = new Uh(TT), this.onEvent = TT => Ko(this.instance._addCaptureHook(((wT, NT) => {
            if (NT) try {
              TT({
                event: wT,
                properties: NT.properties
              })
            } catch (TT) {
              this._logger.error("Browser extension event listener failed", TT)
            }
          }))), this.onRemoteConfig = TT => {
            const wT = wT => {
                try {
                  TT(wT)
                } catch (TT) {
                  this._logger.error("Browser extension remote config listener failed", TT)
                }
              },
              NT = this.instance._internalEventEmitter.on("extensionsRemoteConfig", wT);
            return this.instance._lastRemoteConfig && wT(this.instance._lastRemoteConfig), Ko(NT)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var TT;
          return null !== (TT = this.instance.get_property("$device_id")) && void 0 !== TT ? TT : this.distinctId
        }
        get deviceId() {
          const TT = this.instance.get_property(XT);
          return "string" == typeof TT ? TT : void 0
        }
        get library() {
          return {
            name: rT.LIB_NAME,
            version: rT.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var TT, wT;
          return null !== (TT = null === (wT = this.instance.persistence) || void 0 === wT ? void 0 : wT.get_initial_props()) && void 0 !== TT ? TT : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var TT, wT, NT, dT, yT;
            const rT = null === (TT = this.instance.sessionManager) || void 0 === TT ? void 0 : TT.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (wT = null == rT ? void 0 : rT.sessionId) && void 0 !== wT ? wT : "",
              windowId: null !== (NT = null == rT ? void 0 : rT.windowId) && void 0 !== NT ? NT : "",
              sessionStartTimestamp: null !== (dT = null == rT ? void 0 : rT.sessionStartTimestamp) && void 0 !== dT ? dT : 0,
              lastActivityTimestamp: null !== (yT = null == rT ? void 0 : rT.lastActivityTimestamp) && void 0 !== yT ? yT : 0
            }
          } catch (TT) {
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
          return uN(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(TT) {
          let wT;
          switch (TT) {
            case fh:
            case "featureFlagsCommon":
              wT = this.instance.featureFlags;
              break;
            case kh:
              wT = this.instance.logs;
              break;
            case Xh:
              wT = this.instance.surveys;
              break;
            case uh:
              wT = this.instance.autocapture
          }
          return wT
        }
        capture(TT, wT, NT) {
          NT ? this.instance.capture(TT, wT, {
            timestamp: NT.timestamp,
            uuid: NT.uuid,
            $set: NT.set,
            $set_once: NT.setOnce
          }) : this.instance.capture(TT, wT)
        }
        registerDynamicEventProperties(TT) {
          return Ko(this.instance._registerExtensionEventProperties(TT))
        }
        sendRequest(TT) {
          var wT = this;
          return vN((function*(TT) {
            let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var dT;
            const yT = null !== (dT = NT.target) && void 0 !== dT ? dT : "api",
              rT = wT.instance.requestRouter.endpointFor(yT, TT),
              xT = "api" === yT && "/i/v1/logs" === TT,
              YT = {
                method: NT.method,
                url: NT.query ? bV(rT, NT.query) : rT,
                data: NT.body,
                headers: NT.headers,
                timeout: NT.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: NT.transport,
                compression: NT.compression,
                compressionFallback: "flags" === NT.target && "best-available" === NT.compression ? VN.Base64 : void 0,
                timestampMode: NT.sentAt
              };
            return xT && (YT.batchKey = "logs"), "sendBeacon" === NT.transport ? (wT.instance._send_request(YT), {
              statusCode: 202
            }) : new Promise((TT => {
              YT.callback = TT, wT.instance._send_request(YT)
            }))
          })).apply(this, arguments)
        }
      };
    const bh = {};
    let gh = 0;
    const eh = () => {},
      Lh = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Eh = "Surveys module not available",
      ih = "sanitize_properties is deprecated. Use before_send instead",
      ch = "Invalid value for property_denylist config: ",
      Kh = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      jh = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Ph = TT => "$" === TT.charAt(0) && !WN(jh, TT),
      qh = /^[A-Za-z0-9_-]{1,400}$/,
      zh = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      sh = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      ah = ["token", "distinct_id", lw],
      ph = "posthog",
      nh = TT => {
        const wT = {};
        return TT && "unset" !== TT ? ("2025-11-30" > TT || (wT.strictMinimumDuration = !0), "2026-05-30" > TT || (wT.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > TT || (wT.streamNetworkBody = !0), "2026-08-30" > TT || (wT.captureJsonLd = !0), wT) : wT
      },
      vh = TT => {
        var wT;
        return uy({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Ix(null == TN ? void 0 : TN.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: eh,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != TT ? TT : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: wN && UN(null == wN ? void 0 : wN.search) && -1 !== wN.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == tw || null === (wT = tw.location) || void 0 === wT ? void 0 : wT.protocol),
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
          on_request_error(TT) {
            zx.error("Bad HTTP status: " + TT.statusCode + " " + TT.text)
          },
          get_device_id: TT => TT,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: vw,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: eh
        }, (TT => ({
          rageclick: TT && TT >= "2026-05-30" ? {
            content_ignorelist: CY,
            ignore_text_selection: !0
          } : !TT || "2025-11-30" > TT || {
            content_ignorelist: !0
          },
          capture_pageview: !TT || "2025-05-24" > TT || "history_change",
          session_recording: nh(TT),
          external_scripts_inject_target: TT && TT >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: TT && TT >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: TT && TT >= "2026-05-30" ? 250 : 0,
          split_storage: !(!TT || "2026-05-30" > TT),
          detect_google_search_app: !(!TT || "2026-05-30" > TT),
          disable_capture_url_hashes: !(!TT || "2026-06-25" > TT),
          cookieWinsOnConflict: !(!TT || "unset" === TT || "2026-08-29" > TT)
        }))(TT))
      },
      Jh = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Oh = TT => {
        const wT = {};
        for (const [yT, rT] of Jh) XN(TT[yT]) || (wT[rT] = TT[yT]);
        const NT = nx({}, wT, TT),
          dT = TT.__preview_external_dependency_versioned_paths;
        return XN(dT) || (XN(TT.strict_script_versioning) && (NT.strict_script_versioning = !!dT), UN(dT) && XN(TT.asset_host) && (NT.asset_host = dT)), MN(TT.property_blacklist) && (XN(TT.property_denylist) ? NT.property_denylist = TT.property_blacklist : MN(TT.property_denylist) ? NT.property_denylist = [...TT.property_blacklist, ...TT.property_denylist] : zx.error(ch + TT.property_denylist)), NT
      };
    var Ch = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(TT) {
          zx.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = TT
        }
      },
      Zh = class TT {
        _removeExtension(TT) {
          if (!TT) return;
          const wT = this._extensions.indexOf(TT); - 1 !== wT && this._extensions.splice(wT, 1)
        }
        _replaceExtension(TT, wT) {
          var NT;
          return this._removeExtension(TT), this._extensions.push(wT), null === (NT = wT.initialize) || void 0 === NT || NT.call(wT), wT
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const TT = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!TT && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let wT, NT, dT;
          TT ? (wT = `persistence is set to '${this.config.persistence}'`, NT = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", dT = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (wT = "persistence is disabled (disable_persistence is true)", NT = "on every page load", dT = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${wT} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${NT}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${dT}`)
        }
        _syncCookielessIdentity() {
          const TT = this.persistence;
          if (!TT || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || TT.load(!0);
          const wT = this.get_distinct_id();
          if (!wT || "$posthog_cookieless" === wT) {
            const wT = this.config.get_device_id(rY());
            this.register({
              distinct_id: wT,
              $device_id: wT
            }), TT.set_property(Aw, pw)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var TT, wT;
          return null !== (TT = null === (wT = this.featureFlags) || void 0 === wT ? void 0 : wT.hasLoadedFlags) && void 0 !== TT && TT
        }
        get flagsEndpointWasHit() {
          var TT, wT;
          return null !== (TT = null === (wT = this.featureFlags) || void 0 === wT ? void 0 : wT.hasLoadedFlags) && void 0 !== TT && TT
        }
        constructor() {
          var wT;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Ch, this._personProcessingSetOncePropertiesSent = !1, this.version = rT.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new IV, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = vh(), this.SentryIntegration = gG, this.sentryIntegration = TT => function(TT, wT) {
            const NT = bG(TT, wT);
            return {
              name: lG,
              processEvent: TT => NT(TT)
            }
          }(this, TT), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new OV(this), this.pageViewManager = new eG(this), this.rateLimiter = new so(this), this.requestRouter = new Wh(this), this.consent = new bY(this), this.externalIntegrations = new Mh(this);
          const NT = null !== (wT = TT.__defaultExtensionClasses) && void 0 !== wT ? wT : {};
          this.featureFlags = NT.featureFlags && new NT.featureFlags(this), this.toolbar = NT.toolbar && new NT.toolbar(this), this.surveys = NT.surveys && new NT.surveys(this), this.conversations = NT.conversations && new NT.conversations(this), this.logs = NT.logs && new NT.logs(this), this.metrics = NT.metrics && new NT.metrics(this), this.experiments = NT.experiments && new NT.experiments(this), this.exceptions = NT.exceptions && new NT.exceptions(this), this.people = {
            set: (TT, wT, NT) => {
              const dT = UN(TT) ? {
                [TT]: wT
              } : TT;
              this.setPersonProperties(dT), null == NT || NT({})
            },
            set_once: (TT, wT, NT) => {
              const dT = UN(TT) ? {
                [TT]: wT
              } : TT;
              this.setPersonProperties(void 0, dT), null == NT || NT({})
            }
          }, this.on("eventCaptured", (TT => zx.info(`send "${null==TT?void 0:TT.event}"`, TT)))
        }
        init(wT, NT, dT) {
          if (dT && dT !== ph) {
            var yT;
            const rT = null !== (yT = bh[dT]) && void 0 !== yT ? yT : new TT;
            return rT._init(wT, NT, dT), bh[dT] = rT, bh[ph][dT] = rT, rT
          }
          return this._init(wT, NT, dT)
        }
        _init(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            NT = arguments.length > 2 ? arguments[2] : void 0;
          var dT, yT, xT;
          const YT = UN(TT) ? TT.trim() : "";
          if (!YT) return zx.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var GT;
          if (this.__loaded) return YT !== (null === (GT = this.config) || void 0 === GT ? void 0 : GT.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${YT}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = vh(wT.defaults), wT.debug = this._checkLocalStorageForDebug(wT.debug), this._originalUserConfig = wT, this._triggered_notifs = [], wT.person_profiles ? this._initialPersonProfilesConfig = wT.person_profiles : wT.process_person && (this._initialPersonProfilesConfig = wT.process_person);
          const oT = vh(wT.defaults),
            VT = Oh(wT),
            hT = nx({}, oT, VT, {
              name: NT,
              token: YT
            });
          fN(oT.rageclick) && fN(VT.rageclick) && (hT.rageclick = nx({}, oT.rageclick, VT.rageclick)), fN(oT.session_recording) && fN(VT.session_recording) && (hT.session_recording = nx({}, oT.session_recording, VT.session_recording)), this.set_config(hT), this.config.on_xhr_error && zx.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = wT.disable_compression ? void 0 : Do.GZipJS;
          const mT = this._is_persistence_disabled(),
            WT = !this._inCookielessMode();
          if (this.persistence = new Ao(this.config, mT, !0, WT), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Ao(uy(uy({}, this.config), {}, {
              persistence: "sessionStorage"
            }), mT, !1, WT), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !mT && lY._is_supported()) {
            const TT = lY._parse(this._sessionRegisteredPropertiesStorageKey);
            MN(TT) && TT.forEach((TT => {
              UN(TT) && this._sessionRegisteredPropKeys.add(TT)
            }))
          } else lY._remove(this._sessionRegisteredPropertiesStorageKey);
          const BT = uy({}, this.persistence.props),
            FT = uy({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new nV(((TT, wT) => this._send_retriable_request(TT, wT)), this.config.request_queue_config), this._retryQueue = new JV(this), this.__request_queue = [];
          const RT = this._inCookielessMode();
          RT || (this.sessionManager = new HV(this), this.sessionPropsManager = new ZV(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((TT, wT, NT) => {
            ((null == NT ? void 0 : NT.activityTimeout) || (null == NT ? void 0 : NT.sessionPastMaximumLength) || (null == NT ? void 0 : NT.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (zx.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(RT)
          }), 0)) : (zx.info("Initializing extensions synchronously"), this._initExtensions(RT)), rT.DEBUG = rT.DEBUG || this.config.debug, rT.DEBUG && zx.info("Starting in debug mode", {
            this: this,
            config: wT,
            thisC: uy({}, this.config),
            p: BT,
            s: FT
          }), this.config.identity_distinct_id && !(null === (dT = wT.bootstrap) || void 0 === dT ? void 0 : dT.distinctID) && (wT.bootstrap = uy(uy({}, wT.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const ST = null === (yT = wT.bootstrap) || void 0 === yT ? void 0 : yT.distinctID;
          if (this._hasStableInitialDistinctId = !!ST && !lN(ST), null === (xT = wT.bootstrap) || void 0 === xT ? void 0 : xT.distinctID) {
            const TT = wT.bootstrap.distinctID,
              NT = this.get_distinct_id(),
              dT = this.persistence.get_property(Aw);
            if (wT.bootstrap.isIdentifiedID && null != NT && NT !== TT && "anonymous" === dT) this.identify(TT);
            else if (wT.bootstrap.isIdentifiedID && null != NT && NT !== TT && "identified" === dT) zx.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const NT = this.config.get_device_id(rY()),
                dT = wT.bootstrap.isIdentifiedID ? NT : TT;
              this.persistence.set_property(Aw, wT.bootstrap.isIdentifiedID ? nw : pw), this.register({
                distinct_id: TT,
                $device_id: dT
              })
            }
          }
          if (RT) this.register_once({
            distinct_id: Uw,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const TT = this.config.get_device_id(rY());
            this.register_once({
              distinct_id: TT,
              $device_id: TT
            }, ""), this.persistence.set_property(Aw, pw)
          }
          return tx(tw, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), tx(tw, "pageshow", (() => {
            var TT;
            this._isPageUnloading = !1, this._isShutdown || null === (TT = this._retryQueue) || void 0 === TT || TT.resume()
          })), wT.segment ? UG(this, (() => this._loaded())) : this._loaded(), uN(this.config._onCapture) && this.config._onCapture !== eh && (zx.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (TT => this.config._onCapture(TT.event, TT)))), this.config.ip && zx.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return wh.apply(this, arguments)
          }().then((TT => {
            TT && this.register({
              [UT]: TT
            })
          })).catch(eh), this
        }
        _isSharedExtension(TT) {
          const wT = TT;
          return UN(wT.name) && uN(wT.setup)
        }
        _enrollExtension(TT, wT) {
          var NT = this;
          this._isSharedExtension(TT) ? wT.push(vN((function*() {
            try {
              yield TT.setup(NT._getBrowserClientAdapter())
            } catch (NT) {
              zx.error(`Failed to set up extension "${TT.name}"`, NT);
              try {
                var wT;
                yield null === (wT = TT.dispose) || void 0 === wT ? void 0 : wT.call(TT)
              } catch (wT) {
                zx.error(`Failed to dispose extension "${TT.name}"`, wT)
              }
            }
          }))) : this._extensions.push(TT)
        }
        _enrollFeatureFlags() {
          var wT, NT, dT, yT = this;
          const rT = null !== (wT = null === (NT = this.config.__extensionClasses) || void 0 === NT ? void 0 : NT.featureFlags) && void 0 !== wT ? wT : null === (dT = TT.__defaultExtensionClasses) || void 0 === dT ? void 0 : dT.featureFlags;
          var xT, YT, GT;
          if (rT)
            if (this.featureFlags && this.featureFlags instanceof rT || (null === (xT = this._featureFlagsReloadingUnsubscribe) || void 0 === xT || xT.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new rT(this)), uN(this.featureFlags.onReloading) && uN(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const TT = this.featureFlags;
                vN((function*() {
                  try {
                    yield TT.setup(yT._getBrowserClientAdapter())
                  } catch (wT) {
                    zx.error("Failed to set up feature flags", wT);
                    const dT = yT._featureFlagsReloadingUnsubscribe;
                    yT._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == dT || dT()
                    } catch (TT) {
                      zx.error("Failed to unsubscribe feature flag reloading", TT)
                    }
                    try {
                      yield TT.dispose()
                    } catch (TT) {
                      zx.error("Failed to dispose feature flags", TT)
                    }
                  }
                }))()
              }
            } else null === (YT = (GT = this.featureFlags).initialize) || void 0 === YT || YT.call(GT)
        }
        _initExtensions(wT) {
          const NT = performance.now(),
            dT = uy(uy({}, TT.__defaultExtensionClasses), this.config.__extensionClasses),
            yT = [];
          var rT, xT, YT, GT, oT, VT, hT, mT;
          dT.exceptions && this._extensions.push(this.exceptions = null !== (rT = this.exceptions) && void 0 !== rT ? rT : new dT.exceptions(this)), dT.historyAutocapture && this._extensions.push(this.historyAutocapture = new dT.historyAutocapture(this)), dT.tracingHeaders && this._extensions.push(this.tracingHeaders = new dT.tracingHeaders(this)), dT.siteApps && this._extensions.push(this.siteApps = new dT.siteApps(this)), dT.sessionRecording && !wT && this._extensions.push(this.sessionRecording = new dT.sessionRecording(this)), this.config.disable_scroll_properties || yT.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), dT.autocapture && this._enrollExtension(this.autocapture = new dT.autocapture(this), yT), dT.surveys && this._enrollExtension(this.surveys = null !== (xT = this.surveys) && void 0 !== xT ? xT : new dT.surveys(this), yT), dT.logs && this._enrollExtension(this.logs = null !== (YT = this.logs) && void 0 !== YT ? YT : new dT.logs(this), yT), dT.metrics && this._extensions.push(this.metrics = null !== (GT = this.metrics) && void 0 !== GT ? GT : new dT.metrics(this)), dT.conversations && this._extensions.push(this.conversations = null !== (oT = this.conversations) && void 0 !== oT ? oT : new dT.conversations(this)), dT.productTours && this._extensions.push(this.productTours = new dT.productTours(this)), dT.heatmaps && this._extensions.push(this.heatmaps = new dT.heatmaps(this)), dT.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new dT.webVitalsAutocapture(this)), dT.exceptionObserver && this._extensions.push(this.exceptionObserver = new dT.exceptionObserver(this)), dT.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new dT.deadClicksAutocapture(this, fG)), dT.toolbar && this._extensions.push(this.toolbar = null !== (VT = this.toolbar) && void 0 !== VT ? VT : new dT.toolbar(this)), dT.experiments && this._extensions.push(this.experiments = null !== (hT = this.experiments) && void 0 !== hT ? hT : new dT.experiments(this)), dT.webMCP && this._extensions.push(this.webMCP = null !== (mT = this.webMCP) && void 0 !== mT ? mT : new dT.webMCP(this)), this._extensions.forEach((TT => {
            TT.initialize && yT.push((() => {
              var wT;
              null === (wT = TT.initialize) || void 0 === wT || wT.call(TT)
            }))
          })), yT.push((() => {
            if (this._pendingRemoteConfig) {
              const TT = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((wT => {
                var NT;
                return null === (NT = wT.onRemoteConfig) || void 0 === NT ? void 0 : NT.call(wT, TT)
              }))
            }
          })), this._processInitTaskQueue(yT, NT)
        }
        _processInitTaskQueue(TT, wT) {
          for (; TT.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - wT >= 30 && TT.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(TT, wT)
            }), 0));
            const NT = TT.shift();
            if (NT) try {
              NT()
            } catch (TT) {
              zx.error("Error initializing extension:", TT)
            }
          }
          const NT = Math.round(performance.now() - wT);
          this.register_for_session({
            [bw]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [gw]: NT
          }), this.config.__preview_deferred_init_extensions && zx.info(`PostHog extensions initialized (${NT}ms)`)
        }
        _onRemoteConfig(TT) {
          if (!TN || !TN.body) return zx.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(TT)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = TT), this._lastRemoteConfig = TT, this.compression = void 0, TT.ok) {
            var wT;
            const NT = TT.config;
            NT.supportedCompression && !this.config.disable_compression && (this.compression = WN(NT.supportedCompression, Do.GZipJS) ? Do.GZipJS : WN(NT.supportedCompression, Do.Base64) ? Do.Base64 : void 0), (null === (wT = NT.analytics) || void 0 === wT ? void 0 : wT.endpoint) && (this.analyticsDefaultEndpoint = NT.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : vw
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", TT), this._extensions.forEach((wT => {
            var NT;
            return null === (NT = wT.onRemoteConfig) || void 0 === NT ? void 0 : NT.call(wT, TT)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (TT) {
            zx.critical("`loaded` function failed", TT)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == wN ? void 0 : wN.hostname)) {
            const TT = wN.hostname,
              wT = this.config.internal_or_test_user_hostname;
            ("string" == typeof wT ? TT === wT : wT.test(TT)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new po(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var TT;
          this.is_capturing() && this.config.request_batching && (null === (TT = this._requestQueue) || void 0 === TT || TT.enable())
        }
        _dom_loaded() {
          this.is_capturing() && ax(this.__request_queue, (TT => this._send_retriable_request(TT))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var TT, wT, NT, dT, yT, rT;
          this._isPageUnloading = !0, null === (TT = this.surveys) || void 0 === TT || null === (wT = TT.handlePageUnload) || void 0 === wT || wT.call(TT), null === (NT = this.metrics) || void 0 === NT || NT.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Cw), null === (dT = this.logs) || void 0 === dT || dT.flushLogs("sendBeacon"), null === (yT = this._requestQueue) || void 0 === yT || yT.unload(), null === (rT = this._retryQueue) || void 0 === rT || rT.unload()) : this._shouldCapturePageleave() && this.capture(Cw, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(TT) {
          pV(this, TT)
        }
        _send_retriable_request(TT, wT) {
          this._retryQueue ? this._retryQueue.retriableRequest(TT, wT) : this._send_request(wT ? uy(uy({}, TT), {}, {
            transport: wT
          }) : TT)
        }
        _execute_array(TT) {
          gh++;
          try {
            let wT;
            const NT = [],
              dT = [],
              yT = [];
            ax(TT, (TT => {
              if (TT)
                if (wT = TT[0], MN(wT)) yT.push(TT);
                else if (uN(TT)) try {
                TT.call(this)
              } catch (wT) {
                zx.error("Error executing queued PostHog call", TT, wT)
              } else MN(TT) && "alias" === wT ? NT.push(TT) : MN(TT) && -1 !== wT.indexOf("capture") && uN(this[wT]) ? yT.push(TT) : dT.push(TT)
            }));
            const rT = function(TT, wT) {
              ax(TT, (function(TT) {
                try {
                  if (MN(TT[0])) {
                    let NT = wT;
                    px(TT, (function(TT) {
                      NT = NT[TT[0]].apply(NT, TT.slice(1))
                    }))
                  } else wT[TT[0]].apply(wT, TT.slice(1))
                } catch (wT) {
                  zx.error("Error executing queued PostHog call", TT, wT)
                }
              }))
            };
            rT(NT, this), rT(dT, this), rT(yT, this)
          } finally {
            gh--
          }
        }
        push(wT) {
          if (gh > 0 && MN(wT) && UN(wT[0])) {
            const NT = TT.prototype[wT[0]];
            uN(NT) && NT.apply(this, wT.slice(1))
          } else this._execute_array([wT])
        }
        get _facebookClickIdChannel() {
          return {
            property: gT,
            persistenceKey: eT,
            cookieName: "_fbc",
            pattern: zh,
            register: (TT, wT) => {
              var NT;
              return null === (NT = this.persistence) || void 0 === NT ? void 0 : NT.register({
                [eT]: {
                  value: TT,
                  delivered: wT
                }
              })
            },
            unregister: () => {
              var TT;
              return null === (TT = this.persistence) || void 0 === TT ? void 0 : TT.unregister(eT)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: LT,
            persistenceKey: ET,
            cookieName: "_fbp",
            pattern: sh,
            register: (TT, wT) => {
              var NT;
              return null === (NT = this.persistence) || void 0 === NT ? void 0 : NT.register({
                [ET]: {
                  value: TT,
                  delivered: wT
                }
              })
            },
            unregister: () => {
              var TT;
              return null === (TT = this.persistence) || void 0 === TT ? void 0 : TT.unregister(ET)
            }
          }
        }
        _getPersistedMetaIdentifier(TT) {
          var wT;
          const NT = null === (wT = this.persistence) || void 0 === wT ? void 0 : wT.get_property(TT.persistenceKey);
          return UN(NT) && TT.pattern.test(NT) ? {
            value: NT,
            delivered: !1
          } : fN(NT) && UN(NT.value) && TT.pattern.test(NT.value) ? {
            value: NT.value,
            delivered: !0 === NT.delivered
          } : void 0
        }
        _storeMetaIdentifier(TT, wT, NT) {
          return wT === (null == NT ? void 0 : NT.value) ? {
            value: wT,
            pending: !NT.delivered
          } : (TT.register(wT, !1), {
            value: wT,
            pending: !0
          })
        }
        _readMetaCookie(TT) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const wT = Hx(TT.cookieName);
          return UN(wT) && TT.pattern.test(wT) ? wT : void 0
        }
        _updateFacebookClickId(TT, wT, NT, dT) {
          if (!this.persistence) return;
          const yT = this._facebookClickIdChannel;
          this.persistence.refreshKey(yT.persistenceKey);
          const rT = this._getPersistedMetaIdentifier(yT);
          if (dT) return void yT.unregister();
          if (NT) return UN(wT) && zh.test(wT) ? this._storeMetaIdentifier(yT, wT, rT) : void yT.unregister();
          const xT = UN(TT) && qh.test(TT) ? TT : void 0,
            YT = this._readMetaCookie(yT);
          return YT && ((TT, wT, NT) => {
            const dT = TT.split(".");
            if (wT) return dT[3] === wT;
            if (!NT) return !0;
            const yT = NT.value.split(".");
            return dT[3] === yT[3] || Number(dT[2]) > Number(yT[2])
          })(YT, xT, rT) ? this._storeMetaIdentifier(yT, YT, rT) : xT ? (null == rT ? void 0 : rT.value.split(".")[3]) === xT ? {
            value: rT.value,
            pending: !rT.delivered
          } : this._storeMetaIdentifier(yT, `fb.1.${Date.now()}.${xT}`, rT) : rT ? {
            value: rT.value,
            pending: !rT.delivered
          } : void 0
        }
        _updateFacebookBrowserId(TT, wT, NT) {
          if (!this.persistence) return;
          const dT = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(dT.persistenceKey);
          const yT = this._getPersistedMetaIdentifier(dT);
          if (NT) return void dT.unregister();
          if (wT) return UN(TT) && sh.test(TT) ? this._storeMetaIdentifier(dT, TT, yT) : void dT.unregister();
          const rT = this._readMetaCookie(dT);
          return rT ? this._storeMetaIdentifier(dT, rT, yT) : yT ? {
            value: yT.value,
            pending: !yT.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(TT, wT) {
          if (!this.persistence) return;
          this.persistence.refreshKey(TT.persistenceKey);
          const NT = this._getPersistedMetaIdentifier(TT);
          (null == NT ? void 0 : NT.value) !== wT || NT.delivered || TT.register(wT, !0)
        }
        capture(TT, wT, NT) {
          var dT, yT;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void zx.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (XN(TT) || !UN(TT)) return void zx.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === TT && this._inCookielessMode()) return;
          const rT = !this.config.opt_out_useragent_filter && this._is_bot();
          if (rT && !this.config.__preview_capture_bot_pageviews) return;
          const xT = (null == NT ? void 0 : NT.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == xT ? void 0 : xT.isRateLimited) return void zx.critical("This capture call is ignored due to client rate limiting.");
          let YT;
          (null == wT ? void 0 : wT.$current_url) && !UN(null == wT ? void 0 : wT.$current_url) && (zx.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == wT || delete wT.$current_url), "$exception" !== TT || (null == NT ? void 0 : NT._originatedFromCaptureException) || zx.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (YT = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const GT = new Date,
            oT = (null == NT ? void 0 : NT.timestamp) || GT,
            VT = hy(null == NT ? void 0 : NT.uuid, rY);
          let hT = {
            uuid: VT,
            event: TT,
            properties: this.calculateEventProperties(TT, wT || {}, oT, VT)
          };
          "$pageview" === TT && this.config.__preview_capture_bot_pageviews && rT && (hT.event = "$bot_pageview", hT.properties.$browser_type = "bot"), xT && (hT.properties.$lib_rate_limit_remaining_tokens = xT.remainingTokens);
          const mT = "$feature_flag_called" === TT && !1 === hT.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == NT ? void 0 : NT.$set) && !mT && (hT.$set = null == NT ? void 0 : NT.$set);
          const WT = fN(null == wT ? void 0 : wT.$set) ? wT.$set : void 0,
            BT = MN(null == wT ? void 0 : wT.$unset) ? wT.$unset : [],
            FT = (null == NT ? void 0 : NT.$unset) || [],
            RT = TT => {
              var wT;
              const dT = !!(null == NT ? void 0 : NT.$set) && TT in NT.$set;
              return {
                hasProvided: dT || !!WT && TT in WT,
                provided: dT ? null == NT || null === (wT = NT.$set) || void 0 === wT ? void 0 : wT[TT] : null == WT ? void 0 : WT[TT],
                unset: -1 !== BT.indexOf(TT) || -1 !== FT.indexOf(TT)
              }
            },
            ST = RT(gT),
            AT = RT(LT),
            DT = [{
              channel: this._facebookClickIdChannel,
              hasProvided: ST.hasProvided,
              update: this._updateFacebookClickId(null == YT ? void 0 : YT.fbclid, ST.provided, ST.hasProvided, ST.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: AT.hasProvided,
              update: this._updateFacebookBrowserId(AT.provided, AT.hasProvided, AT.unset)
            }];
          for (const {
              channel: gT,
              hasProvided: LT,
              update: ET
            }
            of DT) ET && !0 === hT.properties.$process_person_profile && ET.pending && !LT && !mT && (hT.$set = uy({
            [gT.property]: ET.value
          }, hT.$set));
          const MT = null == NT ? void 0 : NT.$unset;
          MT && (hT.$unset = MT);
          const uT = mT ? void 0 : this._calculate_set_once_properties(null == NT ? void 0 : NT.$set_once, TT !== Iw, TT === Zw);
          if (uT && (hT.$set_once = uT), (null == NT ? void 0 : NT._noTruncate) || (fT = this.config.properties_string_max_length, hT = function(TT, wT) {
              const NT = new Set;
              return function TT(dT, yT) {
                if (dT !== Object(dT)) return wT ? wT(dT) : dT;
                if (NT.has(dT)) return;
                let rT;
                if (NT.add(dT), MN(dT)) rT = [], ax(dT, (wT => {
                  rT.push(TT(wT))
                }));
                else {
                  const wT = {};
                  px(PN(dT) ? Cx(dT) : dT, ((dT, yT) => {
                    NT.has(dT) || (wT[yT] = TT(dT, yT))
                  })), rT = wT
                }
                return rT
              }(TT)
            }(hT, (TT => UN(TT) ? TT.slice(0, fT) : TT))), hT.timestamp = oT, XN(null == NT ? void 0 : NT.timestamp) || (hT.properties.$event_time_override_provided = !0, hT.properties.$event_time_override_system_time = GT), mT && (hT.properties = function(TT) {
              let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const NT = {},
                dT = wT => {
                  void 0 !== TT[wT] && (NT[wT] = TT[wT])
                };
              return Ar.forEach(dT), wT.forEach(dT), NT
            }(hT.properties, ah)), TT === bo || TT === go) {
            const NT = null == wT ? void 0 : wT[eo],
              dT = null == wT ? void 0 : wT[Lo];
            Fh({
              id: NT,
              current_iteration: dT
            }), hT.$set = uy(uy({}, hT.$set), {}, {
              [Nh({
                id: NT,
                current_iteration: dT
              }, TT === go ? "responded" : "dismissed")]: !0
            })
          } else TT === Uo && (hT.$set = uy(uy({}, hT.$set), {}, {
            [Eo]: (new Date).toISOString()
          }));
          var fT;
          if (TT === jo) {
            const TT = null == wT ? void 0 : wT[qo];
            TT && (hT.$set = uy(uy({}, hT.$set), {}, {
              [`${Po}/${TT}`]: (new Date).toISOString()
            }))
          }
          const kT = uy(uy({}, hT.properties.$set), hT.$set);
          if (kN(kT) || this.setPersonPropertiesForFlags(kT), !gN(this.config.before_send)) {
            const TT = this._runBeforeSend(hT);
            if (!TT) return;
            hT = TT, hT.uuid = hy(hT.uuid, rY)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Ph(TT) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const XT = DT.filter((TT => {
            let {
              channel: wT,
              update: NT
            } = TT;
            var dT, yT, rT;
            const xT = null !== (dT = null === (yT = hT.$set) || void 0 === yT ? void 0 : yT[wT.property]) && void 0 !== dT ? dT : fN(null === (rT = hT.properties) || void 0 === rT ? void 0 : rT.$set) ? hT.properties.$set[wT.property] : void 0;
            return (null == NT ? void 0 : NT.pending) && xT === NT.value
          }));
          this._internalEventEmitter.emit("eventCaptured", hT);
          const UT = null !== (dT = null == NT ? void 0 : NT._url) && void 0 !== dT ? dT : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            lT = "recordings" === (null == NT ? void 0 : NT._batchKey) || /\/s\/(?:\?|$)/.test(UT),
            bT = uy(uy(uy({
              method: "POST",
              url: UT,
              data: hT,
              compression: "best-available",
              preferSyncCompression: null == NT ? void 0 : NT.send_instantly,
              timestampMode: lT ? "body" : "capture-body",
              batchKey: null == NT ? void 0 : NT._batchKey
            }, lT && (null === (yT = hT.properties) || void 0 === yT ? void 0 : yT.$session_id) ? {
              batchGroup: hT.properties.$session_id + (hT.properties.$window_id ? `-${hT.properties.$window_id}` : "")
            } : {}), (null == NT ? void 0 : NT.transport) ? {
              transport: NT.transport
            } : {}), XT.length ? {
              fireCallbackOnDrop: !0,
              callback: TT => {
                if (TT.statusCode >= 200 && 300 > TT.statusCode)
                  for (const {
                      channel: wT,
                      update: NT
                    }
                    of XT) this._markMetaIdentifierDelivered(wT, NT.value)
              }
            } : {});
          if (!this.config.request_batching || NT && !(null == NT ? void 0 : NT._batchKey) || (null == NT ? void 0 : NT.send_instantly)) {
            var eT;
            let TT;
            !bT.transport && !bT.callback && kN(null !== (eT = this.config.request_headers) && void 0 !== eT ? eT : {}) && this._isPageUnloading && (TT = "sendBeacon"), this._send_retriable_request(bT, TT)
          } else this._requestQueue.enqueue(bT);
          return hT
        }
        _addCaptureHook(TT) {
          return this.on("eventCaptured", (wT => TT(wT.event, wT)))
        }
        getExtension(TT) {
          var wT;
          return null === (wT = this._browserClientAdapter) || void 0 === wT ? void 0 : wT.getExtension(TT)
        }
        _getBrowserClientAdapter() {
          var TT;
          return null !== (TT = this._browserClientAdapter) && void 0 !== TT ? TT : this._browserClientAdapter = new lh(this)
        }
        _registerExtensionEventProperties(TT) {
          this._extensionEventPropertyProducers.push(TT);
          let wT = !0;
          return () => {
            if (!wT) return;
            wT = !1;
            const NT = this._extensionEventPropertyProducers.indexOf(TT); - 1 !== NT && this._extensionEventPropertyProducers.splice(NT, 1)
          }
        }
        _processCookieIdentityChange() {
          let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var wT, NT, dT;
          return !!(null === (wT = this.persistence) || void 0 === wT ? void 0 : wT.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (dT = this.sessionPersistence) || void 0 === dT || dT.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (NT = this.featureFlags) || void 0 === NT || NT.reset(), TT && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(TT, wT, NT, dT, rT) {
          if (NT = NT || new Date, !this.persistence || !this.sessionPersistence) return wT;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const xT = rT ? void 0 : this.persistence.remove_event_timer(TT);
          let YT = uy({}, wT);
          if (YT.token = this.config.token, YT.$config_defaults = this.config.defaults, this._inCookielessMode() && (YT[lw] = !0), "$snapshot" === TT) {
            const TT = uy(uy({}, this.persistence.properties()), this.sessionPersistence.properties());
            return YT.distinct_id = TT.distinct_id, (!UN(YT.distinct_id) && !eN(YT.distinct_id) || lN(YT.distinct_id)) && zx.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), YT
          }
          const GT = function(TT, wT, NT) {
            let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var rT, xT, YT, GT;
            if (!xN) return {};
            const oT = TT ? [...vG, ...wT || []] : [],
              [VT, hT] = Hd(xN),
              [mT, WT] = function(TT) {
                for (let wT = 0; dy.length > wT; wT++) {
                  const [NT, dT, yT] = dy[wT], rT = TT.match(NT);
                  if (rT) {
                    const wT = yT && TT.match(yT) || rT;
                    return [dT, (null == wT ? void 0 : wT[1]) || ""]
                  }
                }
                return ["", ""]
              }(xN),
              BT = function() {
                const TT = "u" > typeof navigator ? navigator : void 0;
                return (null == TT ? void 0 : TT.brave) ? {
                  brave: !0
                } : {}
              }(),
              FT = {};
            XN(NT) || (FT.detectGoogleSearchApp = NT);
            const RT = {},
              ST = null === (rT = navigator) || void 0 === rT || null === (rT = rT.userAgentData) || void 0 === rT ? void 0 : rT.platform,
              AT = null === (xT = navigator) || void 0 === xT ? void 0 : xT.maxTouchPoints,
              DT = null == tw || null === (YT = tw.screen) || void 0 === YT ? void 0 : YT.width,
              MT = null == tw || null === (GT = tw.screen) || void 0 === GT ? void 0 : GT.height,
              uT = null == tw ? void 0 : tw.devicePixelRatio;
            XN(ST) || (RT.userAgentDataPlatform = ST), XN(AT) || (RT.maxTouchPoints = AT), XN(DT) || (RT.screenWidth = DT), XN(MT) || (RT.screenHeight = MT), XN(uT) || (RT.devicePixelRatio = uT);
            const fT = nx(Ox({
              $os: VT,
              $os_version: hT,
              $browser: Zd(xN, navigator.vendor, BT, FT),
              $webview_app: mT,
              $webview_app_version: WT,
              $device: Ty(xN),
              $device_type: wy(xN, RT),
              $timezone: KG(),
              $timezone_offset: ro()
            }), {
              $current_url: pG(dT ? Wy(null == wN ? void 0 : wN.href) : null == wN ? void 0 : wN.href, oT, OG),
              $host: null == wN ? void 0 : wN.host,
              $pathname: null == wN ? void 0 : wN.pathname,
              $raw_user_agent: xN.length > 1e3 ? xN.substring(0, 997) + "..." : xN,
              $browser_version: td(xN, navigator.vendor, BT, FT),
              $browser_language: QG(),
              $browser_language_prefix: HG(),
              $screen_height: null == tw ? void 0 : tw.screen.height,
              $screen_width: null == tw ? void 0 : tw.screen.width,
              $viewport_height: null == tw ? void 0 : tw.innerHeight,
              $viewport_width: null == tw ? void 0 : tw.innerWidth,
              $lib: yT.LIB_NAME,
              $lib_version: yT.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return yT.SDK_DIST_CHANNEL && (fT.$sdk_dist_channel = yT.SDK_DIST_CHANNEL), fT
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: TT,
              windowId: wT
            } = this.sessionManager.checkAndGetSessionAndWindowId(rT, NT.getTime(), !0);
            YT.$session_id = TT, YT.$window_id = wT
          }
          this.sessionPropsManager && nx(YT, this.sessionPropsManager.getSessionProps());
          try {
            var oT;
            if (this.sessionRecording) {
              const wT = this.sessionRecording.sdkDebugProperties,
                NT = !this._replayDebugPropertiesPaused && Ph(TT);
              for (const TT in wT)(NT || WN(Kh, TT)) && (YT[TT] = wT[TT])
            }
            YT.$sdk_debug_retry_queue_size = null === (oT = this._retryQueue) || void 0 === oT ? void 0 : oT.length
          } catch (TT) {
            YT.$sdk_debug_error_capturing_properties = String(TT)
          }
          let VT;
          if (this.requestRouter.region === oh && (YT.$lib_custom_api_host = this.config.api_host), VT = "$pageview" !== TT || rT ? "$pageleave" !== TT || rT ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(NT) : this.pageViewManager.doPageView(NT, dT), YT = nx(YT, VT), "$pageview" === TT && TN && (YT.title = TN.title), !XN(xT)) {
            const TT = NT.getTime() - xT;
            YT.$duration = parseFloat((TT / 1e3).toFixed(3))
          }
          xN && this.config.opt_out_useragent_filter && (YT.$browser_type = this._is_bot() ? "bot" : "browser");
          const hT = this.persistence.properties(),
            mT = this.sessionPersistence.properties(),
            WT = YT.$groups,
            BT = hT.$groups;
          fN(WT) && !kN(WT) && (YT.$groups = uy(uy({}, fN(BT) ? BT : {}), WT)), px(["$referrer", "$referring_domain"], (TT => {
            TT in hT && delete mT[TT]
          }));
          const FT = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const yT of this._extensionEventPropertyProducers.slice()) try {
              nx(FT, yT())
            } catch (TT) {
              zx.error("Failed to produce browser extension event properties", TT)
            }
          YT = nx({}, GT, hT, mT, uy(uy({}, FT), YT)), YT.$is_identified = this._isIdentified(), MN(this.config.property_denylist) ? px(this.config.property_denylist, (function(TT) {
            delete YT[TT]
          })) : zx.error(ch + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const RT = this.config.sanitize_properties;
          RT && (zx.error(ih), YT = RT(YT, TT));
          const ST = this._hasPersonProcessing();
          return YT.$process_person_profile = ST, ST && !rT && this._requirePersonProcessing("_calculate_event_properties"), YT
        }
        _calculate_set_once_properties(TT) {
          let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var dT;
          if (!this.persistence || !this._hasPersonProcessing()) return TT;
          if (this._personProcessingSetOncePropertiesSent && !NT) return TT;
          const yT = this.persistence.get_initial_props(),
            rT = null === (dT = this.sessionPropsManager) || void 0 === dT ? void 0 : dT.getSetOnceProps();
          let xT = nx({}, yT, rT || {}, TT || {});
          const YT = this.config.sanitize_properties;
          return YT && (zx.error(ih), xT = YT(xT, "$set_once")), wT && (this._personProcessingSetOncePropertiesSent = !0), kN(xT) ? void 0 : xT
        }
        register(TT, wT) {
          var NT;
          null === (NT = this.persistence) || void 0 === NT || NT.register(TT, wT)
        }
        register_once(TT, wT, NT) {
          var dT;
          null === (dT = this.persistence) || void 0 === dT || dT.register_once(TT, wT, NT)
        }
        register_for_session(TT) {
          var wT, NT;
          null === (wT = this.persistence) || void 0 === wT || wT.syncCookieProperties(), this._processCookieIdentityChange(), null === (NT = this.sessionPersistence) || void 0 === NT || NT.register(TT), Object.keys(TT).forEach((TT => this._sessionRegisteredPropKeys.add(TT))), this._persistSessionRegisteredPropKeys()
        }
        unregister(TT) {
          var wT;
          null === (wT = this.persistence) || void 0 === wT || wT.unregister(TT)
        }
        unregister_for_session(TT) {
          var wT;
          null === (wT = this.sessionPersistence) || void 0 === wT || wT.unregister(TT), this._sessionRegisteredPropKeys.delete(TT), this._persistSessionRegisteredPropKeys()
        }
        _register_single(TT, wT) {
          this.register({
            [TT]: wT
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((TT => {
            var wT;
            null === (wT = this.sessionPersistence) || void 0 === wT || wT.unregister(TT)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var TT;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (TT = this.sessionPersistence) || void 0 === TT ? void 0 : TT._disabled) || !lY._is_supported()) return void lY._remove(this._sessionRegisteredPropertiesStorageKey);
          const wT = [];
          this._sessionRegisteredPropKeys.forEach((TT => wT.push(TT))), wT.length > 0 ? lY._set(this._sessionRegisteredPropertiesStorageKey, wT) : lY._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(TT, wT) {
          var NT;
          return null === (NT = this.featureFlags) || void 0 === NT ? void 0 : NT.getFeatureFlag(TT, wT)
        }
        getFeatureFlagPayload(TT) {
          var wT;
          return null === (wT = this.featureFlags) || void 0 === wT ? void 0 : wT.getFeatureFlagPayload(TT)
        }
        getFeatureFlagResult(TT, wT) {
          var NT;
          return null === (NT = this.featureFlags) || void 0 === NT ? void 0 : NT.getFeatureFlagResult(TT, wT)
        }
        getAllFeatureFlags() {
          var TT, wT;
          return null !== (TT = null === (wT = this.featureFlags) || void 0 === wT ? void 0 : wT.getAllFeatureFlags()) && void 0 !== TT ? TT : []
        }
        isFeatureEnabled(TT, wT) {
          var NT, dT;
          return null !== (NT = null === (dT = this.featureFlags) || void 0 === dT ? void 0 : dT.isFeatureEnabled(TT, wT)) && void 0 !== NT ? NT : null == wT ? void 0 : wT.defaultValue
        }
        reloadFeatureFlags() {
          var TT;
          null === (TT = this.featureFlags) || void 0 === TT || TT.reloadFeatureFlags()
        }
        updateFlags(TT, wT, NT) {
          var dT;
          null === (dT = this.featureFlags) || void 0 === dT || dT.updateFlags(TT, wT, NT)
        }
        updateEarlyAccessFeatureEnrollment(TT, wT, NT) {
          var dT;
          null === (dT = this.featureFlags) || void 0 === dT || dT.updateEarlyAccessFeatureEnrollment(TT, wT, NT)
        }
        getEarlyAccessFeatures(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            NT = arguments.length > 2 ? arguments[2] : void 0;
          var dT;
          return null === (dT = this.featureFlags) || void 0 === dT ? void 0 : dT.getEarlyAccessFeatures(TT, wT, NT)
        }
        on(TT, wT) {
          return this._internalEventEmitter.on(TT, wT)
        }
        onFeatureFlags(TT) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(TT) : (TT([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(TT) {
          return this.surveys ? this.surveys.onSurveysLoaded(TT) : (TT([], {
            isLoaded: !1,
            error: Eh
          }), () => {})
        }
        onSessionId(TT) {
          var wT, NT;
          return null !== (wT = null === (NT = this.sessionManager) || void 0 === NT ? void 0 : NT.onSessionId(TT)) && void 0 !== wT ? wT : () => {}
        }
        getSurveys(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(TT, wT) : TT([], {
            isLoaded: !1,
            error: Eh
          })
        }
        getActiveMatchingSurveys(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(TT, wT) : TT([], {
            isLoaded: !1,
            error: Eh
          })
        }
        onActiveMatchingSurveysChanged(TT) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(TT) : (TT([], {
            isLoaded: !1,
            error: Eh
          }), () => {})
        }
        renderSurvey(TT, wT) {
          var NT;
          null === (NT = this.surveys) || void 0 === NT || NT.renderSurvey(TT, wT)
        }
        displaySurvey(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sh;
          var NT;
          null === (NT = this.surveys) || void 0 === NT || NT.displaySurvey(TT, wT)
        }
        cancelPendingSurvey(TT) {
          var wT;
          null === (wT = this.surveys) || void 0 === wT || wT.cancelPendingSurvey(TT)
        }
        canRenderSurvey(TT) {
          var wT, NT;
          return null !== (wT = null === (NT = this.surveys) || void 0 === NT ? void 0 : NT.canRenderSurvey(TT)) && void 0 !== wT ? wT : {
            visible: !1,
            disabledReason: Eh
          }
        }
        canRenderSurveyAsync(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var NT, dT;
          return null !== (NT = null === (dT = this.surveys) || void 0 === dT ? void 0 : dT.canRenderSurveyAsync(TT, wT)) && void 0 !== NT ? NT : Promise.resolve({
            visible: !1,
            disabledReason: Eh
          })
        }
        _validateIdentifyId(TT) {
          return !TT || lN(TT) ? (zx.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === TT ? (zx.critical(`The string "${TT}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(TT.toLowerCase()) && !["undefined", "null"].includes(TT.toLowerCase()) || (zx.critical(`The string "${TT}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(TT, wT, NT) {
          if (!this.__loaded || !this.persistence) return zx.uninitializedWarning("posthog.identify");
          if (eN(TT) && (TT = TT.toString(), zx.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(TT)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const dT = this.get_distinct_id(),
            yT = this.persistence.syncCookieProperties() && this.get_distinct_id() !== dT,
            rT = this._processCookieIdentityChange(!1),
            xT = this.persistence._beginCookieSyncSuppression();
          let YT = !1;
          try {
            const dT = this.get_distinct_id();
            this.register({
              $user_id: TT
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: dT
            }, ""), TT !== dT && TT !== this.get_property("__alias") && (this.unregister(lT), this.register({
              distinct_id: TT
            }));
            const xT = (this.persistence.get_property("$user_state") || "anonymous") === pw,
              oT = TT !== dT,
              VT = !oT && xT;
            if (oT && xT) {
              var GT;
              const yT = this.config.reuseAnonymousId ? {
                distinct_id: TT
              } : {
                distinct_id: TT,
                $anon_distinct_id: dT
              };
              this.persistence.set_property(Aw, nw), this.setPersonPropertiesForFlags({
                $set: wT || {},
                $set_once: NT || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", yT, {
                $set: wT || {},
                $set_once: NT || {}
              }) && (this._cachedPersonProperties = Gh(TT, wT, NT)), null === (GT = this.featureFlags) || void 0 === GT || GT.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : dT)
            } else if (VT) {
              this.persistence.set_property(Aw, nw);
              const dT = wT || {},
                yT = NT || {};
              this.setPersonPropertiesForFlags({
                $set: dT,
                $set_once: yT
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: dT,
                $set_once: yT
              }) && (this._cachedPersonProperties = Gh(TT, wT, NT))
            } else(wT || NT) && this.setPersonProperties(wT, NT);
            oT || yT || rT ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(RT)) : VT && (wT || NT) && this.reloadFeatureFlags(), YT = !0
          } finally {
            xT && this.persistence._endCookieSyncSuppression(YT)
          }
        }
        setPersonProperties(TT, wT) {
          if (!TT && !wT) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const NT = Gh(this.get_distinct_id(), TT, wT);
          this._cachedPersonProperties !== NT ? (this.setPersonPropertiesForFlags({
            $set: TT || {},
            $set_once: wT || {}
          }, !0), this.capture("$set", {
            $set: TT || {},
            $set_once: wT || {}
          }) && (this._cachedPersonProperties = NT)) : zx.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(TT) {
          var wT;
          const NT = (MN(TT) ? TT : [TT]).filter((TT => UN(TT) && TT.length > 0));
          0 !== NT.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (wT = this.featureFlags) || void 0 === wT || wT.unsetPersonPropertiesForFlags(NT, !0), this.capture("$set", {
            $unset: NT
          }), this._cachedPersonProperties = null)
        }
        group(TT, wT, NT) {
          var dT;
          if (!TT || !wT) return void zx.error("posthog.group requires a group type and group key");
          null === (dT = this.persistence) || void 0 === dT || dT.syncCookieProperties(), this._processCookieIdentityChange();
          const yT = this.getGroups(),
            rT = yT[TT] !== wT;
          if (rT && this.resetGroupPropertiesForFlags(TT), this.register({
              $groups: uy(uy({}, yT), {}, {
                [TT]: wT
              })
            }), (rT || NT) && this._hasPersonProcessing()) {
            const dT = {
              $group_type: TT,
              $group_key: wT
            };
            NT && (dT.$group_set = NT), this.capture(Iw, dT)
          }
          NT && this.setGroupPropertiesForFlags({
            [TT]: NT
          }), rT && !NT && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(TT) {
          let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var NT;
          null === (NT = this.featureFlags) || void 0 === NT || NT.setPersonPropertiesForFlags(TT, wT)
        }
        resetPersonPropertiesForFlags() {
          let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var wT;
          null === (wT = this.featureFlags) || void 0 === wT || wT.resetPersonPropertiesForFlags(TT)
        }
        setGroupPropertiesForFlags(TT) {
          let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var NT;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (NT = this.featureFlags) || void 0 === NT || NT.setGroupPropertiesForFlags(TT, wT))
        }
        resetGroupPropertiesForFlags(TT) {
          var wT;
          null === (wT = this.featureFlags) || void 0 === wT || wT.resetGroupPropertiesForFlags(TT)
        }
        reset(TT) {
          const wT = EN(TT) ? TT : null == TT ? void 0 : TT.resetDeviceID,
            NT = EN(TT) || null == TT ? void 0 : TT.bootstrap;
          this._reset(wT, !1, NT)
        }
        _reset(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            NT = arguments.length > 2 ? arguments[2] : void 0;
          var dT, yT, rT, xT, YT, GT;
          if (zx.info("reset"), !this.__loaded) return zx.uninitializedWarning("posthog.reset");
          const oT = null == NT ? void 0 : NT.sessionID;
          this.config.bootstrap = NT || (null === (dT = this._originalUserConfig) || void 0 === dT ? void 0 : dT.bootstrap) || {}, null === (yT = this.featureFlags) || void 0 === yT || null === (rT = yT.updateConfig) || void 0 === rT || rT.call(yT, this.config, this._shouldDisableFlags());
          const VT = this.get_property(XT),
            hT = this.get_property(UT),
            mT = this.get_property(vT);
          null === (xT = this.sessionRecording) || void 0 === xT || xT.flushBeforeIdentityReset();
          const WT = this.is_capturing();
          wT || this.consent.reset(), wT || !WT || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const BT = null === (YT = this.persistence) || void 0 === YT || null === (GT = YT._beginCookieSyncSuppression) || void 0 === GT ? void 0 : GT.call(YT),
            FT = this._isConsentTransition;
          this._isConsentTransition = FT || wT;
          let RT = !1;
          try {
            var ST, AT, DT, MT, uT, fT, kT, lT, bT, gT, eT, LT, ET;
            if (null === (ST = this.persistence) || void 0 === ST || ST.clear(), null === (AT = this.sessionPersistence) || void 0 === AT || AT.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), XN(mT) || null === (gT = this.persistence) || void 0 === gT || gT.register({
                $session_recording_remote_config: mT
              }), null === (DT = this.surveys) || void 0 === DT || DT.reset(), null === (MT = this.featureFlags) || void 0 === MT || MT.reset(), null === (uT = this.conversations) || void 0 === uT || uT.reset(), null === (fT = this.logs) || void 0 === fT || fT.reset(), null === (kT = this.metrics) || void 0 === kT || kT.reset(), null === (lT = this.persistence) || void 0 === lT || lT.set_property("$user_state", "anonymous"), null === (bT = this.sessionManager) || void 0 === bT || bT.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Uw,
              $device_id: null
            }, "");
            else {
              const wT = this.config.get_device_id(rY());
              this.register_once({
                distinct_id: wT,
                $device_id: TT ? wT : VT
              }, ""), TT || XN(hT) || this.register({
                [UT]: hT
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), NT && (NT.distinctID && !this._inCookielessMode() && (null === (ET = this.persistence) || void 0 === ET || ET.set_property("$user_state", NT.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: NT.distinctID
              })), null === (eT = this.featureFlags) || void 0 === eT || eT.initialize(), !gN(oT) && !(null === (LT = this.sessionManager) || void 0 === LT ? void 0 : LT.setBootstrapSessionId(oT, !0)))) {
              const TT = uy({}, NT);
              delete TT.sessionID, this.config.bootstrap = TT
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, RT = !0
          } finally {
            var iT, cT;
            this._isConsentTransition = FT, BT && (null === (iT = this.persistence) || void 0 === iT || null === (cT = iT._endCookieSyncSuppression) || void 0 === cT || cT.call(iT, RT))
          }
          this.reloadFeatureFlags()
        }
        shutdown(TT) {
          var wT = this;
          return vN((function*() {
            if (!wT.__loaded) return void zx.uninitializedWarning("posthog.shutdown");
            wT._isShutdown = !0, clearTimeout(wT._extensionInitTimeout), wT._extensionInitTimeout = void 0;
            const TT = wT._featureFlagsReloadingUnsubscribe;
            wT._featureFlagsReloadingUnsubscribe = void 0;
            for (const NT of [() => {
                var TT;
                return null === (TT = wT.sessionRecording) || void 0 === TT ? void 0 : TT.dispose()
              }, () => {
                var TT;
                return null === (TT = wT.logs) || void 0 === TT ? void 0 : TT.flushLogs("sendBeacon")
              }, () => {
                var TT;
                return null === (TT = wT.metrics) || void 0 === TT ? void 0 : TT.flush("sendBeacon")
              }, () => {
                var TT;
                return null === (TT = wT.metrics) || void 0 === TT ? void 0 : TT.dispose()
              }, () => {
                var TT;
                return null === (TT = wT.logs) || void 0 === TT ? void 0 : TT.dispose()
              }, () => {
                var TT;
                return null === (TT = wT.surveys) || void 0 === TT ? void 0 : TT.dispose()
              }, () => {
                var TT;
                return null === (TT = wT.autocapture) || void 0 === TT ? void 0 : TT.dispose()
              }, () => null == TT ? void 0 : TT(), () => {
                var TT;
                return null === (TT = wT._requestQueue) || void 0 === TT ? void 0 : TT.unload()
              }, () => {
                var TT;
                return null === (TT = wT._retryQueue) || void 0 === TT ? void 0 : TT.unload()
              }, () => {
                var TT;
                return null === (TT = wT.featureFlags) || void 0 === TT ? void 0 : TT.destroy()
              }, () => {
                var TT;
                return null === (TT = wT.persistence) || void 0 === TT ? void 0 : TT.destroy()
              }, () => {
                var TT;
                return null === (TT = wT.sessionPersistence) || void 0 === TT ? void 0 : TT.destroy()
              }]) try {
              const TT = NT();
              TT && uN(TT.then) && TT.then(void 0, (TT => {
                zx.error("Error during shutdown", TT)
              }))
            } catch (TT) {
              zx.error("Error during shutdown", TT)
            }
          }))()
        }
        setIdentity(TT, wT) {
          var NT;
          delete this.config.identity_claims, this.config.identity_distinct_id = TT, this.config.identity_hash = wT, this.alias(TT), null === (NT = this.conversations) || void 0 === NT || NT._onIdentityChanged()
        }
        clearIdentity() {
          var TT;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (TT = this.conversations) || void 0 === TT || TT._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var TT, wT;
          return null !== (TT = null === (wT = this.sessionManager) || void 0 === wT ? void 0 : wT.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== TT ? TT : ""
        }
        get_session_replay_url(TT) {
          if (!this.sessionManager) return "";
          const {
            sessionId: wT,
            sessionStartTimestamp: NT
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let dT = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${wT}`);
          if ((null == TT ? void 0 : TT.withTimestamp) && NT) {
            var yT;
            const wT = null !== (yT = TT.timestampLookBack) && void 0 !== yT ? yT : 10;
            if (!NT) return dT;
            dT += `?t=${Math.max(Math.floor(((new Date).getTime()-NT)/1e3)-wT,0)}`
          }
          return dT
        }
        alias(TT, wT) {
          return TT === this.get_property("$people_distinct_id") ? (zx.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (XN(wT) && (wT = this.get_distinct_id()), TT !== wT ? (this._register_single(lT, TT), this.capture("$create_alias", {
            alias: TT,
            distinct_id: wT
          })) : (zx.warn("alias matches current distinct_id - skipping api call."), this.identify(TT), -1)) : void 0
        }
        set_config(TT) {
          const wT = uy({}, this.config);
          if (fN(TT)) {
            var NT, dT, yT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT;
            nx(this.config, Oh(TT));
            const uT = this._is_persistence_disabled();
            if (this.persistence) {
              const TT = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var ST, AT;
              if (TT && this.sessionPersistence !== this.persistence && (null === (ST = this.sessionPersistence) || void 0 === ST || ST.remove(), null === (AT = this.sessionPersistence) || void 0 === AT || AT.destroy()), this.persistence.update_config(this.config, wT, uT), TT) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Ao(uy(uy({}, this.config), {}, {
                persistence: "sessionStorage"
              }), uT, !1);
              else {
                var DT;
                null === (DT = this.sessionPersistence) || void 0 === DT || DT.update_config(uy(uy({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), uy(uy({}, wT), {}, {
                  persistence: "sessionStorage"
                }), uT)
              }
            }
            const fT = this._checkLocalStorageForDebug(this.config.debug);
            var MT;
            EN(fT) && (this.config.debug = fT), EN(this.config.debug) && (this.config.debug ? (rT.DEBUG = !0, mY._is_supported() && mY._set("ph_debug", !0), zx.info("set_config", {
              config: TT,
              oldConfig: wT,
              newConfig: uy({}, this.config)
            })) : (rT.DEBUG = !1, mY._is_supported() && mY._remove("ph_debug"))), null === (NT = this.featureFlags) || void 0 === NT || null === (dT = NT.updateConfig) || void 0 === dT || dT.call(NT, this.config, this._shouldDisableFlags()), null === (yT = this.exceptionObserver) || void 0 === yT || yT.onConfigChange(), null === (xT = this.exceptions) || void 0 === xT || xT.onConfigChange(), null === (YT = this.metrics) || void 0 === YT || YT.onConfigChange(), null === (GT = this.webMCP) || void 0 === GT || GT.startIfEnabled(), null === (oT = this.sessionRecording) || void 0 === oT || oT.startIfEnabledOrStop(), null === (VT = this.tracingHeaders) || void 0 === VT || VT.startIfEnabledOrStop(), null === (hT = this.autocapture) || void 0 === hT || hT.startIfEnabled(), null === (mT = this.heatmaps) || void 0 === mT || mT.startIfEnabled(), ("capture_pageview" in TT || "disable_capture_url_hashes" in TT) && (null === (MT = this.historyAutocapture) || void 0 === MT || MT.startIfEnabledOrStop()), null === (WT = this.exceptionObserver) || void 0 === WT || WT.startIfEnabledOrStop(), null === (BT = this.deadClicksAutocapture) || void 0 === BT || BT.startIfEnabledOrStop(), null === (FT = this.surveys) || void 0 === FT || FT.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (RT = this.externalIntegrations) || void 0 === RT || RT.startIfEnabledOrStop(), !wT.segment && this.config.segment && this.persistence && UG(this, eh, !1)
          }
        }
        _overrideSDKInfo(TT, wT) {
          rT.LIB_NAME = TT, rT.LIB_VERSION = wT
        }
        startSessionRecording(TT) {
          const wT = !0 === TT,
            NT = {
              sampling: wT || !!(null == TT ? void 0 : TT.sampling),
              linked_flag: wT || !!(null == TT ? void 0 : TT.linked_flag),
              url_trigger: wT || !!(null == TT ? void 0 : TT.url_trigger),
              event_trigger: wT || !!(null == TT ? void 0 : TT.event_trigger)
            };
          var dT, yT, rT, xT, YT;
          Object.values(NT).some(Boolean) && (null === (dT = this.sessionManager) || void 0 === dT || dT.checkAndGetSessionAndWindowId(), NT.sampling && (null === (yT = this.sessionRecording) || void 0 === yT || yT.overrideSampling()), NT.linked_flag && (null === (rT = this.sessionRecording) || void 0 === rT || rT.overrideLinkedFlag()), NT.url_trigger && (null === (xT = this.sessionRecording) || void 0 === xT || xT.overrideTrigger("url")), NT.event_trigger && (null === (YT = this.sessionRecording) || void 0 === YT || YT.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var TT;
          return !!(null === (TT = this.sessionRecording) || void 0 === TT ? void 0 : TT.started)
        }
        captureException(TT, wT) {
          try {
            if (!this.exceptions) return;
            const NT = this.exceptions.buildProperties(TT, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(uy(uy({}, NT), wT))
          } catch (TT) {
            return
          }
        }
        addExceptionStep(TT, wT) {
          var NT;
          null === (NT = this.exceptions) || void 0 === NT || NT.addExceptionStep(TT, wT)
        }
        captureLog(TT) {
          var wT;
          null === (wT = this.logs) || void 0 === wT || wT.captureLog(TT)
        }
        get logger() {
          var wT, NT;
          return null !== (wT = null === (NT = this.logs) || void 0 === NT ? void 0 : NT.logger) && void 0 !== wT ? wT : TT._noopLogger
        }
        startExceptionAutocapture(TT) {
          this.set_config({
            capture_exceptions: null == TT || TT
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(TT) {
          var wT, NT;
          return null !== (wT = null === (NT = this.toolbar) || void 0 === NT ? void 0 : NT.loadToolbar(TT)) && void 0 !== wT && wT
        }
        get_property(TT) {
          var wT;
          return null === (wT = this.persistence) || void 0 === wT ? void 0 : wT.props[TT]
        }
        getSessionProperty(TT) {
          var wT;
          return null === (wT = this.sessionPersistence) || void 0 === wT ? void 0 : wT.props[TT]
        }
        toString() {
          var TT;
          let wT = null !== (TT = this.config.name) && void 0 !== TT ? TT : ph;
          return wT !== ph && (wT = "posthog." + wT), wT
        }
        _isIdentified() {
          var TT, wT;
          return "identified" === (null === (TT = this.persistence) || void 0 === TT ? void 0 : TT.get_property("$user_state")) || "identified" === (null === (wT = this.sessionPersistence) || void 0 === wT ? void 0 : wT.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var TT, wT;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && kN(this.getGroups()) && !(null === (TT = this.persistence) || void 0 === TT || null === (TT = TT.props) || void 0 === TT ? void 0 : TT.__alias) && !(null === (wT = this.persistence) || void 0 === wT || null === (wT = wT.props) || void 0 === wT ? void 0 : wT.$epp))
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
        _requirePersonProcessing(TT) {
          return "never" === this.config.person_profiles ? (zx.error(TT + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Xw, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const TT = this.consent.isOptedOut();
          return this.config.disable_persistence || TT && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var TT, wT;
          const NT = this._is_persistence_disabled();
          var dT, yT, rT;
          return this.is_capturing() || null === (dT = this.logs) || void 0 === dT || dT._onOptOut(), (null === (TT = this.persistence) || void 0 === TT ? void 0 : TT._disabled) !== NT && (null === (yT = this.persistence) || void 0 === yT || yT.set_disabled(NT)), (null === (wT = this.sessionPersistence) || void 0 === wT ? void 0 : wT._disabled) !== NT && (null === (rT = this.sessionPersistence) || void 0 === rT || rT.set_disabled(NT)), this._persistSessionRegisteredPropKeys(), NT
        }
        opt_in_capturing(wT) {
          var NT;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var dT, yT, rT, xT, YT, GT;
              null === (dT = this.sessionRecording) || void 0 === dT || dT.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (yT = this.sessionManager) || void 0 === yT || yT.destroy(), null === (rT = this.pageViewManager) || void 0 === rT || rT.destroy(), this.sessionManager = new HV(this), this.pageViewManager = new eG(this), this.persistence && (this.sessionPropsManager = new ZV(this, this.sessionManager, this.persistence));
              const wT = null !== (xT = null === (YT = this.config.__extensionClasses) || void 0 === YT ? void 0 : YT.sessionRecording) && void 0 !== xT ? xT : null === (GT = TT.__defaultExtensionClasses) || void 0 === GT ? void 0 : GT.sessionRecording;
              var oT, VT;
              wT && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new wT(this)), this._lastRemoteConfig && (null === (oT = this.sessionRecording) || void 0 === oT || null === (VT = oT.onRemoteConfig) || void 0 === VT || VT.call(oT, this._lastRemoteConfig)))
            }
            var hT, mT;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (NT = this.sessionRecording) || void 0 === NT || NT.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (hT = this.surveys) || void 0 === hT || hT.loadIfEnabled()), (XN(null == wT ? void 0 : wT.captureEventName) || (null == wT ? void 0 : wT.captureEventName)) && this.capture(null !== (mT = null == wT ? void 0 : wT.captureEventName) && void 0 !== mT ? mT : "$opt_in", null == wT ? void 0 : wT.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else zx.warn(Lh)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : zx.warn(Lh)
        }
        _enterCookielessMode() {
          var TT, wT;
          const NT = this.sessionRecording;
          null == NT || NT.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Uw,
            $device_id: null
          }), this._removeExtension(NT), this.sessionRecording = void 0, null === (TT = this.sessionManager) || void 0 === TT || TT.destroy(), null === (wT = this.pageViewManager) || void 0 === wT || wT.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const TT = this.consent.consent;
          return 1 === TT ? "granted" : 0 === TT ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Hw ? Th(Hw, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          TN && ("visible" === TN.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Ow, {
            title: TN.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (TN.removeEventListener(uT, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), tx(TN, uT, this._visibilityStateListener)))
        }
        debug(TT) {
          !1 === TT ? (null == tw || tw.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == tw || tw.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const TT = this._originalUserConfig || {};
          return "advanced_disable_flags" in TT ? !!TT.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (zx.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(TT, wT, NT, dT, yT) {
            const rT = wT in TT && !gN(TT[wT]),
              xT = NT in TT && !gN(TT[NT]);
            return rT ? TT[wT] : !!xT && (yT && yT.warn(`Config field '${NT}' is deprecated. Please use '${wT}' instead. The old field will be removed in a future major version.`), TT[NT])
          }(TT, "advanced_disable_flags", "advanced_disable_decide", 0, zx)
        }
        _runBeforeSend(TT) {
          var wT;
          if (gN(this.config.before_send)) return TT;
          const NT = Object.keys(null !== (wT = TT.properties) && void 0 !== wT ? wT : {}).filter(cN),
            dT = MN(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let yT = TT;
          for (const rT of dT) try {
            if (yT = rT(yT), gN(yT)) {
              const wT = `Event '${TT.event}' was rejected in beforeSend function`;
              return iN(TT.event) ? zx.warn(`${wT}. This can cause unexpected behavior.`) : zx.info(wT), null
            }
            yT.properties && !kN(yT.properties) || zx.warn(`Event '${TT.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (wT) {
            return zx.error(`Error in beforeSend function for event '${TT.event}':`, wT), null
          }
          for (const rT of NT)
            if (yT.properties && gN(yT.properties[rT])) return zx.warn(`Event '${TT.event}' had its '${rT}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return yT
        }
        getPageViewId() {
          var TT;
          return null === (TT = this.pageViewManager._currentPageview) || void 0 === TT ? void 0 : TT.pageViewId
        }
        captureTraceFeedback(TT, wT) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(TT),
            $ai_feedback_text: wT
          })
        }
        captureTraceMetric(TT, wT, NT) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(TT),
            $ai_metric_name: wT,
            $ai_metric_value: String(NT)
          })
        }
        _checkLocalStorageForDebug(TT) {
          const wT = EN(TT) && !TT,
            NT = mY._is_supported() && "true" === mY._get("ph_debug");
          return !wT && (!!NT || TT)
        }
      };
    Zh.__defaultExtensionClasses = {}, Zh._noopLogger = (() => {
        const TT = () => {};
        return {
          trace: TT,
          debug: TT,
          info: TT,
          warn: TT,
          error: TT,
          fatal: TT
        }
      })(),
      function(TT, wT) {
        for (let NT = 0; wT.length > NT; NT++) TT.prototype[wT[NT]] = Jx(TT.prototype[wT[NT]])
      }(Zh, ["identify"]);
    var Ih = class {
      constructor(TT) {
        this.disabled = !1 === TT;
        const wT = fN(TT) ? TT : {};
        this.thresholdPx = wT.threshold_px || 30, this.timeoutMs = wT.timeout_ms || 1e3, this.clickCount = wT.click_count || 3, this.clicks = []
      }
      isRageClick(TT, wT, NT) {
        if (this.disabled) return !1;
        const dT = this.clicks[this.clicks.length - 1];
        if (dT && Math.abs(TT - dT.x) + Math.abs(wT - dT.y) < this.thresholdPx && this.timeoutMs > NT - dT.timestamp) {
          if (this.clicks.push({
              x: TT,
              y: wT,
              timestamp: NT
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: TT,
          y: wT,
          timestamp: NT
        }];
        return !1
      }
    };
    const th = "$copy_autocapture",
      Qh = sx("[AutoCapture]");

    function Hh(TT, wT) {
      return wT.length > TT ? wT.slice(0, TT) + "..." : wT
    }

    function Tm(TT) {
      if (TT.previousElementSibling) return TT.previousElementSibling;
      let wT = TT;
      do {
        wT = wT.previousSibling
      } while (wT && !LY(wT));
      return wT
    }
    var wm = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(TT) {
          var wT;
          if (!xG(TT)) return !0;
          const NT = null !== (wT = this._refreshConfig().css_selector_ignorelist) && void 0 !== wT ? wT : JY,
            dT = new Set;
          let yT = TT;
          for (; yT;) {
            if (dT.size >= 1e3 || dT.has(yT)) return !0;
            dT.add(yT);
            const TT = yT,
              wT = PY(TT);
            if (WN(wT, "ph-no-capture") || WN(wT, "ph-sensitive") || YG(TT) || NT.some((wT => pY(TT, wT)))) return !0;
            const rT = yT.parentNode;
            yT = cY(rT) ? rT.host : rT && LY(rT) ? rT : null
          }
          return !1
        }
        _trackPointer(TT) {
          if (!this.isEnabled || "pointercancel" === TT.type) return void this._clearPointer();
          if ("pointerdown" === TT.type) {
            this._clearPointer();
            const NT = sY(TT);
            var wT;
            return void(TT.isPrimary && 0 === TT.button && !TT.ctrlKey && NT && LY(NT) && (this._pointerDown = {
              target: NT,
              excluded: this._isExcludedPointerTarget(NT),
              id: TT.pointerId,
              x: TT.clientX,
              y: TT.clientY,
              released: !1,
              distinctId: null === (wT = this._client) || void 0 === wT ? void 0 : wT.distinctId
            }))
          }
          const NT = this._pointerDown;
          NT && (TT.pointerId !== NT.id || Math.abs(TT.clientX - NT.x) > 5 || Math.abs(TT.clientY - NT.y) > 5 ? this._clearPointer() : "pointerup" === TT.type && (NT.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(TT) {
          var wT;
          const NT = this._pointerDown;
          this._clearPointer();
          const dT = sY(TT);
          if ((null == NT ? void 0 : NT.released) && NT.target.isConnected && NT.distinctId === (null === (wT = this._client) || void 0 === wT ? void 0 : wT.distinctId) && TT.pointerId === NT.id && (TT.detail > 0 || "touch" === TT.pointerType || "pen" === TT.pointerType) && 0 === TT.button && 5 >= Math.abs(TT.clientX - NT.x) && 5 >= Math.abs(TT.clientY - NT.y) && dT && (EY(dT, "html") || EY(dT, "body"))) {
            var yT;
            if (NT.excluded) return null;
            const TT = null !== (yT = this._refreshConfig().css_selector_ignorelist) && void 0 !== yT ? yT : JY;
            return [dT, null == TN ? void 0 : TN.documentElement, null == TN ? void 0 : TN.body].some((wT => {
              if (!wT) return !1;
              const NT = PY(wT);
              return WN(NT, "ph-no-capture") || WN(NT, "ph-sensitive") || !xG(wT) || YG(wT) || TT.some((TT => pY(wT, TT)))
            })) ? null : NT.target
          }
        }
        constructor(TT) {
          this._configSource = TT, this.name = uh, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ih(this._config.rageclick), this._elementSelectors = null
        }
        setup(TT) {
          this._compileUrlPatterns(), this._client = TT;
          const wT = TT.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? wT.dispose() : (this._remoteConfigSubscription = wT, this.startIfEnabled())
        }
        dispose() {
          var TT;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (TT = this._remoteConfigSubscription) || void 0 === TT || TT.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var TT, wT;
          return this._refreshConfig(), this._config.url_allowlist = null === (TT = this._config.url_allowlist) || void 0 === TT ? void 0 : TT.map((TT => new RegExp(TT))), this._config.url_ignorelist = null === (wT = this._config.url_ignorelist) || void 0 === wT ? void 0 : wT.map((TT => new RegExp(TT))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Qh.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!tw || !TN) return;
          const TT = this._domEventHandler = TT => {
            TT = TT || (null == tw ? void 0 : tw.event);
            try {
              if ("blur" === TT.type) return void this._clearPointer();
              if (0 === TT.type.indexOf("pointer")) return void this._trackPointer(TT);
              const wT = "click" === TT.type ? this._recoverClickTarget(TT) : void 0;
              if (bN(wT)) return;
              this._captureEvent(TT, "$autocapture", wT)
            } catch (TT) {
              Qh.error("Failed to capture event", TT)
            }
          };
          if (tx(tw, "blur", TT), tx(TN, "submit", TT, {
              capture: !0
            }), tx(TN, "change", TT, {
              capture: !0
            }), tx(TN, "click", TT, {
              capture: !0
            }), px(["pointerdown", "pointermove", "pointerup", "pointercancel"], (wT => {
              tx(TN, wT, TT, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const TT = this._copiedTextHandler = TT => {
              TT = TT || (null == tw ? void 0 : tw.event);
              try {
                this._captureEvent(TT, th)
              } catch (TT) {
                Qh.error("Failed to capture clipboard event", TT)
              }
            };
            tx(TN, "copy", TT, {
              capture: !0
            }), tx(TN, "cut", TT, {
              capture: !0
            }), tx(TN, "paste", TT, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == tw || tw.removeEventListener("blur", this._domEventHandler), px(["pointerdown", "pointermove", "pointerup", "pointercancel"], (TT => {
            null == TN || TN.removeEventListener(TT, this._domEventHandler, !0)
          })), null == TN || TN.removeEventListener("submit", this._domEventHandler, !0), null == TN || TN.removeEventListener("change", this._domEventHandler, !0), null == TN || TN.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == TN || TN.removeEventListener("copy", this._copiedTextHandler, !0), null == TN || TN.removeEventListener("cut", this._copiedTextHandler, !0), null == TN || TN.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(TT) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !TT.ok) return void this.startIfEnabled();
          const wT = TT.config;
          wT.elementsChainAsString && (this._elementsChainAsString = wT.elementsChainAsString);
          const NT = wT.autocapture_opt_out;
          var dT;
          EN(NT) && (null === (dT = this._client) || void 0 === dT || dT.kv.set("$autocapture_disabled_server_side", NT), this._isDisabledServerSide = NT), this.startIfEnabled()
        }
        setElementSelectors(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          TT.size ? this._elementSelectorsByOwner.set(wT, new Set(TT)) : this._elementSelectorsByOwner.delete(wT);
          const NT = new Set;
          this._elementSelectorsByOwner.forEach((TT => {
            TT.forEach((TT => NT.add(TT)))
          })), this._elementSelectors = NT
        }
        getElementSelectors(TT, wT) {
          var NT;
          const dT = [];
          return null === (NT = this._elementSelectors) || void 0 === NT || NT.forEach((NT => {
            const yT = null == TN ? void 0 : TN.querySelectorAll(NT);
            null == yT || yT.forEach((yT => {
              TT !== yT && wT !== yT || WN(dT, NT) || dT.push(NT)
            }))
          })), dT
        }
        get isEnabled() {
          var TT, wT;
          if (this._disposed) return !1;
          const NT = null === (TT = this._client) || void 0 === TT ? void 0 : TT.kv.get(cT),
            dT = this._isDisabledServerSide,
            yT = this._refreshConfig();
          if (!yT.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const rT = yT.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (bN(dT) && !EN(NT) && !rT) return !1;
          const xT = null !== (wT = this._isDisabledServerSide) && void 0 !== wT ? wT : !!NT;
          return !!yT.enabled && !xT
        }
        _captureEvent(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            NT = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let dT = NT || sY(TT);
          iY(dT) && (dT = dT.parentNode || null);
          const yT = this._compileUrlPatterns();
          var rT;
          "$autocapture" === wT && "click" === TT.type && TT instanceof MouseEvent && yT.rageclick && (null === (rT = this.rageclicks) || void 0 === rT ? void 0 : rT.isRageClick(TT.clientX, TT.clientY, TT.timeStamp || (new Date).getTime())) && dG(dT, yT.rageclick) && this._captureEvent(TT, "$rageclick", NT);
          const xT = wT === th,
            YT = xT ? uy(uy({}, yT), {}, {
              dom_event_allowlist: void 0
            }) : yT;
          if (dT && function(TT, wT, NT, dT, yT, rT) {
              var xT;
              if (!tw || yG(TT)) return !1;
              if ((null == NT ? void 0 : NT.url_allowlist) && !jY(NT.url_allowlist, rT)) return !1;
              if ((null == NT ? void 0 : NT.url_ignorelist) && jY(NT.url_ignorelist, rT)) return !1;
              if (null == NT ? void 0 : NT.dom_event_allowlist) {
                const TT = NT.dom_event_allowlist;
                if (TT && !TT.some((TT => wT.type === TT))) return !1
              }
              const {
                parentIsUsefulElement: YT,
                targetElementList: GT
              } = rG(TT, dT);
              if (! function(TT, wT) {
                  const NT = null == wT ? void 0 : wT.element_allowlist;
                  if (XN(NT)) return !0;
                  for (const dT of TT)
                    if (NT.some((TT => dT.tagName.toLowerCase() === TT))) return !0;
                  return !1
                }(GT, NT)) return !1;
              if (!nY(GT, null == NT ? void 0 : NT.css_selector_allowlist)) return !1;
              if (nY(GT, null !== (xT = null == NT ? void 0 : NT.css_selector_ignorelist) && void 0 !== xT ? xT : JY)) return !1;
              try {
                const NT = tw.getComputedStyle(TT);
                if (NT && "pointer" === NT.getPropertyValue("cursor") && "click" === wT.type) return !0
              } catch (TT) {}
              const oT = TT.tagName.toLowerCase();
              switch (oT) {
                case "html":
                  return !1;
                case "form":
                  return (yT || ["submit"]).indexOf(wT.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (yT || ["change", "click"]).indexOf(wT.type) >= 0;
                default:
                  return YT ? (yT || ["click"]).indexOf(wT.type) >= 0 : (yT || ["click"]).indexOf(wT.type) >= 0 && (aY.indexOf(oT) > -1 || "true" === TT.getAttribute("contenteditable"))
              }
            }(dT, TT, YT, xT, xT ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: yT.getCurrentUrl
              }
            })) {
            var GT;
            const {
              props: NT,
              explicitNoCapture: rT,
              target: xT
            } = function(TT, wT) {
              let {
                e: NT,
                maskAllElementAttributes: dT,
                maskAllText: yT,
                elementAttributeIgnoreList: rT,
                elementsChainAsString: xT,
                disableCaptureUrlHashes: YT
              } = wT;
              var GT, oT;
              if (!LY(TT)) return {
                props: {}
              };
              const VT = [TT],
                hT = new Set([TT]);
              let mT = TT;
              for (; mT.parentNode && !EY(mT, "body") && 1e3 > VT.length;)
                if (cY(mT.parentNode)) {
                  const TT = mT.parentNode.host;
                  if (hT.has(TT)) break;
                  hT.add(TT), VT.push(TT), mT = TT
                } else {
                  if (!LY(mT.parentNode)) break;
                  if (hT.has(mT.parentNode)) break;
                  hT.add(mT.parentNode), VT.push(mT.parentNode), mT = mT.parentNode
                } const WT = "click" === NT.type && "http://www.w3.org/2000/svg" === TT.namespaceURI ? VT.findIndex((TT => EY(TT, "button") || EY(TT, "a"))) : -1;
              WT > 0 && (yT = yT || VT.slice(0, WT + 1).some((TT => !xG(TT) || YG(TT))));
              const BT = [],
                FT = {};
              let RT, ST = !1,
                AT = !1;
              if (px(VT, (TT => {
                  const wT = xG(TT);
                  if (EY(TT, "a") && !dT && !(null == rT ? void 0 : rT.includes("href"))) {
                    const NT = TT.getAttribute("href");
                    ST = !!(wT && NT && FG(NT)) && (YT ? Wy(NT) : NT)
                  }
                  WN(PY(TT), "ph-no-capture") && (AT = !0), BT.push(function(TT, wT, NT, dT) {
                    let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const rT = TT.tagName.toLowerCase(),
                      xT = {
                        tag_name: rT
                      };
                    aY.indexOf(rT) > -1 && !NT && (xT.$el_text = "a" === rT.toLowerCase() || "button" === rT.toLowerCase() ? Hh(1024, RG(TT)) : Hh(1024, zY(TT)));
                    const YT = PY(TT);
                    wT || (null == dT ? void 0 : dT.includes("class")) || 0 >= YT.length || (xT.classes = YT.filter((function(TT) {
                      return "" !== TT
                    }))), px(TT.attributes, (function(NT) {
                      var rT;
                      if ((!YG(TT) || -1 !== ["name", "id", "class", "aria-label"].indexOf(NT.name)) && !(null == dT ? void 0 : dT.includes(NT.name)) && !wT && FG(NT.value) && (!UN(rT = NT.name) || "_ngcontent" !== rT.substring(0, 10) && "_nghost" !== rT.substring(0, 7))) {
                        let TT = NT.value;
                        "class" === NT.name && (TT = KY(TT).join(" ")), xT["attr__" + NT.name] = Hh(1024, "href" === NT.name && yT ? Wy(TT) : TT)
                      }
                    }));
                    let GT = 1,
                      oT = 1,
                      VT = TT;
                    for (; VT = Tm(VT);) GT++, VT.tagName === TT.tagName && oT++;
                    return xT.nth_child = GT, xT.nth_of_type = oT, xT
                  }(TT, dT, yT, rT, YT)), px(function(TT) {
                    if (!xG(TT)) return {};
                    const wT = {};
                    return px(TT.attributes, (function(TT) {
                      if (TT.name && 0 === TT.name.indexOf("data-ph-capture-attribute")) {
                        const NT = TT.name.replace("data-ph-capture-attribute-", ""),
                          dT = TT.value;
                        NT && dT && FG(dT) && (wT[NT] = dT)
                      }
                    })), wT
                  }(TT), ((TT, wT) => {
                    ({}).hasOwnProperty.call(FT, wT) || (FT[wT] = TT)
                  }))
                })), AT) return {
                props: {},
                explicitNoCapture: AT
              };
              if (WT > 0 && (TT = VT[WT], BT.splice(0, WT)), yT || (BT[0].$el_text = EY(TT, "a") || EY(TT, "button") ? RG(TT) : zY(TT)), ST) {
                var DT, MT;
                BT[0].attr__href = ST;
                const TT = null === (DT = sG(ST)) || void 0 === DT ? void 0 : DT.host,
                  wT = null == tw || null === (MT = tw.location) || void 0 === MT ? void 0 : MT.host;
                TT && wT && TT !== wT && (RT = ST)
              }
              return {
                props: nx((fT = NT.type, {
                  $event_type: fT,
                  $ce_version: 1
                }), xT ? {} : {
                  $elements: BT
                }, {
                  $elements_chain: (uT = BT, MN(uT) ? function(TT) {
                    return TT.map((TT => {
                      var wT, NT;
                      let dT = "";
                      if (TT.tag_name && (dT += TT.tag_name), TT.attr_class) {
                        TT.attr_class.sort();
                        for (const wT of TT.attr_class) dT += `.${wT.replace(/"/g,"")}`
                      }
                      const yT = uy(uy(uy(uy({}, TT.text ? {
                          text: TT.text
                        } : {}), {}, {
                          "nth-child": null !== (wT = TT.nth_child) && void 0 !== wT ? wT : 0,
                          "nth-of-type": null !== (NT = TT.nth_of_type) && void 0 !== NT ? NT : 0
                        }, TT.href ? {
                          href: TT.href
                        } : {}), TT.attr_id ? {
                          attr_id: TT.attr_id
                        } : {}), TT.attributes),
                        rT = {};
                      return vx(yT).sort(((TT, wT) => {
                        let [NT] = TT, [dT] = wT;
                        return function(TT, wT) {
                          return wT > TT ? -1 : TT > wT ? 1 : 0
                        }(NT, dT)
                      })).forEach((TT => {
                        let [wT, NT] = TT;
                        return rT[AG(wT.toString())] = AG(NT.toString())
                      })), dT += ":", dT += vx(rT).map((TT => {
                        let [wT, NT] = TT;
                        return `${wT}="${NT}"`
                      })).join(""), dT
                    })).join(";")
                  }(function(TT) {
                    return TT.map((TT => {
                      var wT, NT;
                      const dT = {
                        text: null === (wT = TT.$el_text) || void 0 === wT ? void 0 : wT.slice(0, 400),
                        tag_name: TT.tag_name,
                        href: null === (NT = TT.attr__href) || void 0 === NT ? void 0 : NT.slice(0, 2048),
                        attr_class: DG(TT),
                        attr_id: TT.attr__id,
                        nth_child: TT.nth_child,
                        nth_of_type: TT.nth_of_type,
                        attributes: {}
                      };
                      return vx(TT).filter((TT => {
                        let [wT] = TT;
                        return 0 === wT.indexOf("attr__")
                      })).forEach((TT => {
                        let [wT, NT] = TT;
                        return dT.attributes[wT] = NT
                      })), dT
                    }))
                  }(uT)) : "")
                }, (null === (GT = BT[0]) || void 0 === GT ? void 0 : GT.$el_text) ? {
                  $el_text: null === (oT = BT[0]) || void 0 === oT ? void 0 : oT.$el_text
                } : {}, RT && "click" === NT.type ? {
                  $external_click_url: RT
                } : {}, FT),
                target: TT
              };
              var uT, fT
            }(dT, {
              e: TT,
              maskAllElementAttributes: yT.maskAllElementAttributes,
              maskAllText: yT.maskAllText,
              elementAttributeIgnoreList: yT.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: yT.disableCaptureUrlHashes
            });
            if (rT) return !1;
            const YT = this.getElementSelectors(dT, xT);
            if (YT && YT.length > 0 && (NT.$element_selectors = YT), wT === th) {
              const wT = TT.type || "clipboard";
              if ("paste" !== wT) {
                var oT, VT;
                const TT = null == tw || null === (oT = tw.getSelection()) || void 0 === oT ? void 0 : oT.toString(),
                  wT = qY(TT);
                if (!wT) return !1;
                NT.$selected_content = wT, NT.$clipboard_text_length = null !== (VT = null == TT ? void 0 : TT.length) && void 0 !== VT ? VT : 0
              }
              NT.$copy_type = wT
            }
            return null === (GT = this._client) || void 0 === GT || GT.capture(wT, NT), !0
          }
        }
        isBrowserSupported() {
          return uN(null == TN ? void 0 : TN.querySelectorAll)
        }
      },
      Nm = class {
        constructor(TT) {
          this._instance = TT
        }
        refresh(TT) {
          const wT = this._instance.config,
            NT = fN(wT.autocapture) ? wT.autocapture : void 0;
          TT.enabled = !!wT.autocapture, TT.rageclick = wT.rageclick, TT.maskAllElementAttributes = wT.mask_all_element_attributes, TT.maskAllText = wT.mask_all_text, TT.disableCaptureUrlHashes = wT.disable_capture_url_hashes, TT.getCurrentUrl = wT.get_current_url, TT.remoteRequestsDisabled = this._instance._shouldDisableFlags(), TT.url_allowlist = null == NT ? void 0 : NT.url_allowlist, TT.url_ignorelist = null == NT ? void 0 : NT.url_ignorelist, TT.dom_event_allowlist = null == NT ? void 0 : NT.dom_event_allowlist, TT.element_allowlist = null == NT ? void 0 : NT.element_allowlist, TT.css_selector_allowlist = null == NT ? void 0 : NT.css_selector_allowlist, TT.css_selector_ignorelist = null == NT ? void 0 : NT.css_selector_ignorelist, TT.element_attribute_ignorelist = null == NT ? void 0 : NT.element_attribute_ignorelist, TT.capture_copied_text = null == NT ? void 0 : NT.capture_copied_text
        }
      };
    const dm = sx("[ExceptionAutocapture]"),
      ym = () => {},
      rm = TT => {
        var wT;
        if (uN(TT)) return null !== (wT = TT.__posthog_layer__) && void 0 !== wT ? wT : TT.__rrweb_layer__
      };

    function xm(TT, wT, NT) {
      try {
        if (!(wT in TT)) return ym;
        const dT = {
            next: TT[wT]
          },
          yT = NT((function() {
            for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
            return dT.next.apply(this, wT)
          }));
        return uN(yT) && (yT.prototype = yT.prototype || {}, Object.defineProperties(yT, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: dT
          }
        })), TT[wT] = yT, () => {
          if (TT[wT] === yT) return void(TT[wT] = dT.next);
          let NT = TT[wT],
            rT = rm(NT);
          for (; rT;) {
            if (rT.next === yT) return void(rT.next = dT.next);
            NT = rT.next, rT = rm(NT)
          }
        }
      } catch (TT) {
        return ym
      }
    }
    const Ym = sx("[TracingHeaders]"),
      Gm = sx("[Web Vitals]"),
      om = 9e5,
      Vm = ["CLS", "FCP", "INP", "LCP"],
      hm = ["INP", "LCP"],
      mm = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Wm = "disabled",
      Bm = "lazy_loading",
      Fm = sx("[SessionRecording]"),
      Rm = [ew, Lw, Ew, iw, Kw, jw, Pw, qw, zw],
      Sm = sx("[Heatmaps]");

    function Am(TT) {
      return fN(TT) && "clientX" in TT && "clientY" in TT && eN(TT.clientX) && eN(TT.clientY)
    }
    const Dm = sx("[Product Tours]"),
      Mm = TT => {
        var wT;
        return !TT.config.disable_product_tours && !!(null === (wT = TT.persistence) || void 0 === wT ? void 0 : wT.get_property(aT))
      },
      um = ["$set_once", "$set"],
      fm = sx("[SiteApps]"),
      km = "Error while initializing PostHog app with config id ",
      Xm = (TT, wT) => (null == TT ? void 0 : TT.then) ? TT.then(wT) : wT(TT),
      Um = "SDK is not enabled or survey functionality is not yet loaded",
      lm = "Disabled. Not loading surveys.";
    var bm = class {
      constructor(TT, wT) {
        this._configSource = TT, this._initialClientState = wT, this.name = Xh, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = TT => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!TT.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Bh.warn("Remote config unavailable. Not loading surveys.");
          const wT = TT.config.surveys;
          if (gN(wT)) return Bh.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = EN(wT) ? wT : wT.length > 0, Bh.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = TT => {
          this._activeMatchingSurveyCallbacks.slice().forEach((wT => this._notifyActiveMatchingSurveyCallback(wT, TT)))
        }
      }
      setup(TT) {
        if (!this._disposed) return this._initializingClient = TT, Xm(TT.kv.initialize(), (() => {
          if (this._initializingClient !== TT || this._disposed) return;
          this._initializingClient = void 0, this._client = TT;
          const wT = TT.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? wT.dispose() : (this._remoteConfigSubscription = wT, this.loadIfEnabled())
        }))
      }
      dispose() {
        var TT, wT, NT, dT, yT;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (TT = this._remoteConfigSubscription) || void 0 === TT || TT.dispose(), this._remoteConfigSubscription = void 0, null === (wT = this._surveyEventReceiver) || void 0 === wT || wT.dispose(), this._surveyEventReceiver = null, null === (NT = this._surveyManager) || void 0 === NT || null === (dT = NT.dispose) || void 0 === dT || dT.call(NT), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((TT => {
          TT.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (yT = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === yT || yT.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((TT => clearTimeout(TT))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var TT, wT;
        null === (TT = this._surveyManager) || void 0 === TT || null === (wT = TT.clearInMemoryInProgressSurveyState) || void 0 === wT || wT.call(TT);
        try {
          var NT;
          null === (NT = this._surveyEventReceiver) || void 0 === NT || NT.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const TT = [];
          for (let wT = 0; wT < localStorage.length; wT++) {
            const NT = localStorage.key(wT);
            ((null == NT ? void 0 : NT.startsWith("seenSurvey_")) || (null == NT ? void 0 : NT.startsWith("inProgressSurvey_"))) && TT.push(NT)
          }
          TT.forEach((TT => localStorage.removeItem(TT)))
        } catch (TT) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const TT = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Bh.info("Already initializing surveys, skipping...");
        if (TT.disableSurveys) return void Bh.info(lm);
        if (TT.cookielessMode && this._configSource.isOptedOut()) return void Bh.info("Not loading surveys in cookieless mode without consent.");
        const wT = this._configSource.getExtensions();
        if (!wT) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (XN(this._isSurveysEnabled) && !TT.advancedEnableSurveys) return;
        const NT = this._isSurveysEnabled || TT.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const TT = wT.generateSurveys;
          if (TT) return this._completeSurveyInitialization(TT, NT), void(this._isInitializingSurveys = !1);
          const dT = wT.loadExternalDependency;
          if (!dT) return this._handleSurveyLoadError(aw), void(this._isInitializingSurveys = !1);
          dT((TT => {
            try {
              if (this._disposed) return;
              const wT = this._configSource.getExtensions();
              TT || !(null == wT ? void 0 : wT.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", TT) : this._completeSurveyInitialization(wT.generateSurveys, NT)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (TT) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", TT), TT
        }
      }
      _completeSurveyInitialization(TT, wT) {
        var NT, dT;
        if (this._disposed) return;
        this._surveyManager = TT(wT), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const yT = null === (NT = null !== (dT = this._client) && void 0 !== dT ? dT : this._initialClientState) || void 0 === NT ? void 0 : NT.kv.get(xw);
        yT && this._registerEventOrActionBasedSurveys(yT), Bh.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(TT, wT) {
        this._surveyInitializationFailed = !0, Bh.error(TT, wT), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: TT
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: TT
        })
      }
      onSurveysLoaded(TT) {
        return this._surveyCallbacks.push(TT), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((wT => wT !== TT))
        }
      }
      getSurveys(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var NT;
        const dT = null !== (NT = this._client) && void 0 !== NT ? NT : this._initialClientState;
        if (!dT || this._disposed) return;
        if (this._config.disableSurveys) return Bh.info(lm), TT([]);
        const yT = dT.kv.get(xw);
        if (yT && !wT) return TT(yT, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((wT => {
          let {
            surveys: NT,
            context: dT
          } = wT;
          this._disposed || TT(NT, dT)
        })).catch((TT => Bh.error("Error in survey callback", TT)));
        const rT = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: dT.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((TT => {
          try {
            return this._handleSurveyResponse(dT, TT)
          } catch (TT) {
            return Bh.error("Error processing surveys response", TT), this._handleSurveyResponse(dT, {
              statusCode: 0,
              error: TT
            })
          }
        }), (TT => this._handleSurveyResponse(dT, {
          statusCode: 0,
          error: TT
        })));
        this._getSurveysInFlightPromise = rT;
        const xT = () => {
          this._getSurveysInFlightPromise === rT && (this._getSurveysInFlightPromise = null)
        };
        rT.then((wT => {
          xT(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(wT.context), TT(wT.surveys, wT.context))
        }), xT).catch((TT => Bh.error("Error in survey callback", TT)))
      }
      _sendSurveysRequest(TT, wT) {
        const NT = this._client;
        return NT ? NT.sendRequest(TT, wT) : new Promise((TT => TT({
          statusCode: 0,
          error: new Error(Um)
        })))
      }
      _handleSurveyResponse(TT, wT) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Um
          }
        };
        const NT = wT.statusCode;
        if (200 !== NT || !wT.json) {
          const TT = `Surveys API could not be loaded, status: ${NT}`;
          return 0 !== NT ? Bh.error(TT) : wT.error || Bh.warn(TT), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: TT
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const dT = wT.json.surveys || [];
        return TT.kv.set({
          [xw]: dT,
          [Yw]: Date.now()
        }), this._registerEventOrActionBasedSurveys(dT), {
          surveys: dT,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(TT) {
        var wT;
        const NT = TT.filter((TT => function(TT) {
          return !(!TT.start_date || TT.end_date)
        }(TT) && (dh(TT) || function(TT) {
          var wT;
          return !!(null === (wT = TT.conditions) || void 0 === wT || null === (wT = wT.actions) || void 0 === wT || null === (wT = wT.values) || void 0 === wT ? void 0 : wT.length)
        }(TT))));
        null === (wT = this._surveyEventReceiver) || void 0 === wT || wT.replace(NT)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var TT, wT;
        const NT = null === (TT = null !== (wT = this._client) && void 0 !== wT ? wT : this._initialClientState) || void 0 === TT ? void 0 : TT.kv.get(Yw);
        return eN(NT) && Date.now() - NT > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return eN(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(TT, wT) {
        var NT;
        const dT = {
          id: TT,
          current_iteration: null !== (NT = null == wT ? void 0 : wT.iteration) && void 0 !== NT ? NT : null
        };
        Fh(dT);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (TT) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(TT) {
        for (const wT of this._surveyCallbacks) try {
          if (!TT.isLoaded) return wT([], TT);
          this.getSurveys(wT)
        } catch (TT) {
          Bh.error("Error in survey callback", TT)
        }
      }
      getActiveMatchingSurveys(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!gN(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(TT, wT);
        Bh.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(TT) {
        var wT, NT;
        if (this._disposed) return () => {};
        const dT = {
          callback: TT,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(dT), this._startActiveMatchingSurveyConditions();
        const yT = null === (wT = null !== (NT = this._client) && void 0 !== NT ? NT : this._initialClientState) || void 0 === wT ? void 0 : wT.kv.get(xw);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !yT && !gN(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(dT, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(dT), () => {
          var TT;
          dT.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((TT => TT !== dT)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (TT = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === TT || TT.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var TT, wT, NT;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (TT = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== TT || (this._activeMatchingSurveyConditionsUnsubscribe = null === (wT = (NT = this._configSource).onMatchingConditionsChanged) || void 0 === wT ? void 0 : wT.call(NT, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(TT, wT) {
        if (this._disposed || !TT.active) return;
        const NT = ++TT.revision,
          dT = dT => {
            if (!this._disposed && TT.active && NT === TT.revision) try {
              const NT = null != wT ? wT : {
                  isLoaded: !0
                },
                yT = JSON.stringify([dT, NT]);
              if (yT === TT.lastResult) return;
              TT.lastResult = yT, TT.callback(dT, NT)
            } catch (TT) {
              Bh.error("Error in active matching surveys callback", TT)
            }
          };
        try {
          wT && !wT.isLoaded ? dT([]) : this.getActiveMatchingSurveys(dT)
        } catch (TT) {
          Bh.error("Error in active matching surveys callback", TT)
        }
      }
      _getSurveyById(TT) {
        let wT = null;
        return this.getSurveys((NT => {
          var dT;
          wT = null !== (dT = NT.find((wT => wT.id === TT))) && void 0 !== dT ? dT : null
        })), wT
      }
      _checkSurveyEligibility(TT) {
        if (gN(this._surveyManager)) return {
          eligible: !1,
          reason: Um
        };
        const wT = "string" == typeof TT ? this._getSurveyById(TT) : TT;
        return wT ? this._surveyManager.checkSurveyEligibility(wT) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(TT) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (gN(this._surveyManager)) return {
          eligible: !1,
          reason: Um
        };
        const wT = "string" == typeof TT ? this._getSurveyById(TT) : TT;
        return wT ? this._surveyManager.checkSurveyRenderability(wT) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(TT) {
        if (gN(this._surveyManager)) return Bh.warn("init was not called"), {
          visible: !1,
          disabledReason: Um
        };
        const wT = this._checkSurveyRenderability(TT);
        return {
          visible: wT.eligible,
          disabledReason: wT.reason
        }
      }
      canRenderSurveyAsync(TT, wT) {
        return gN(this._surveyManager) ? (Bh.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Um
        })) : new Promise((NT => {
          this.getSurveys((wT => {
            var dT;
            const yT = null !== (dT = wT.find((wT => wT.id === TT))) && void 0 !== dT ? dT : null;
            if (yT) {
              const TT = this._checkSurveyRenderability(yT);
              NT({
                visible: TT.eligible,
                disabledReason: TT.reason
              })
            } else NT({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), wT)
        }))
      }
      renderSurvey(TT, wT, NT) {
        var dT;
        if (!this._configSource.isCapturing()) return;
        if (gN(this._surveyManager)) return void Bh.warn("init was not called");
        const yT = "string" == typeof TT ? this._getSurveyById(TT) : TT;
        if (!(null == yT ? void 0 : yT.id)) return void Bh.warn("Survey not found");
        if (!Rh.includes(yT.type)) return void Bh.warn(`Surveys of type ${yT.type} cannot be rendered in the app`);
        const rT = null == TN ? void 0 : TN.querySelector(wT);
        if (rT) {
          if (null === (dT = yT.appearance) || void 0 === dT ? void 0 : dT.surveyPopupDelaySeconds) {
            Bh.info(`Rendering survey ${yT.id} with delay of ${yT.appearance.surveyPopupDelaySeconds} seconds`);
            const TT = setTimeout((() => {
              var wT, dT;
              this._renderTimeouts.delete(TT), !this._disposed && this._configSource.isCapturing() && (Bh.info(`Rendering survey ${yT.id} with delay of ${null===(wT=yT.appearance)||void 0===wT?void 0:wT.surveyPopupDelaySeconds} seconds`), null === (dT = this._surveyManager) || void 0 === dT || dT.renderSurvey(yT, rT, NT), Bh.info(`Survey ${yT.id} rendered`))
            }), 1e3 * yT.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(TT)
          }
          this._surveyManager.renderSurvey(yT, rT, NT)
        } else Bh.warn("Survey element not found")
      }
      displaySurvey(TT, wT) {
        var NT;
        if (!this._configSource.isCapturing()) return;
        if (gN(this._surveyManager)) return void Bh.warn("init was not called");
        const dT = this._getSurveyById(TT);
        if (!dT) return void Bh.warn("Survey not found");
        let yT = dT;
        if ((null === (NT = dT.appearance) || void 0 === NT ? void 0 : NT.surveyPopupDelaySeconds) && wT.ignoreDelay && (yT = uy(uy({}, dT), {}, {
            appearance: uy(uy({}, dT.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), wT.displayType !== io && wT.initialResponses && Bh.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === wT.ignoreConditions) {
          const TT = this._checkSurveyEligibility(dT);
          if (!TT.eligible) return void Bh.warn("Survey is not eligible to be displayed: ", TT.reason)
        }
        wT.displayType !== co ? this._surveyManager.handlePopoverSurvey(yT, wT) : this.renderSurvey(yT, wT.selector, wT.properties)
      }
      cancelPendingSurvey(TT) {
        gN(this._surveyManager) ? Bh.warn("init was not called") : this._surveyManager.cancelSurvey(TT)
      }
      handlePageUnload() {
        var TT, wT;
        null === (TT = this._surveyManager) || void 0 === TT || null === (wT = TT.handlePageUnload) || void 0 === wT || wT.call(TT)
      }
    };

    function gm(TT, wT, NT) {
      if (gN(TT)) return !1;
      switch (NT) {
        case "exact":
          return TT === wT;
        case "contains": {
          const NT = wT.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(NT, "i").test(TT)
        }
        case "regex":
          try {
            return new RegExp(wT).test(TT)
          } catch (TT) {
            return !1
          }
        default:
          return !1
      }
    }
    var em = class {
        constructor(TT) {
          this._instance = TT, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new IV, this._checkStep = (TT, wT) => this._checkStepEvent(TT, wT) && this._checkStepUrl(TT, wT) && this._checkStepElement(TT, wT) && this._checkStepProperties(TT, wT), this._checkStepEvent = (TT, wT) => !(null == wT ? void 0 : wT.event) || (null == TT ? void 0 : TT.event) === (null == wT ? void 0 : wT.event)
        }
        init() {
          var TT, wT;
          XN(null === (TT = this._instance) || void 0 === TT ? void 0 : TT._addCaptureHook) || (this._captureHookUnsubscribe = null === (wT = this._instance) || void 0 === wT ? void 0 : wT._addCaptureHook(((TT, wT) => {
            this.on(TT, wT)
          })))
        }
        dispose() {
          var TT, wT;
          null === (TT = this._captureHookUnsubscribe) || void 0 === TT || TT.call(this), this._captureHookUnsubscribe = void 0, null === (wT = this._instance) || void 0 === wT || null === (wT = wT.autocapture) || void 0 === wT || wT.setElementSelectors(new Set, this), this._debugEventEmitter = new IV
        }
        register(TT) {
          var wT, NT;
          if (!XN(null === (wT = this._instance) || void 0 === wT ? void 0 : wT._addCaptureHook) && (TT.forEach((TT => {
              var wT;
              this._actionRegistry.add(TT), null === (wT = TT.steps) || void 0 === wT || wT.forEach((TT => {
                this._actionEvents.add((null == TT ? void 0 : TT.event) || "")
              }))
            })), null === (NT = this._instance) || void 0 === NT ? void 0 : NT.autocapture)) {
            const TT = new Set;
            this._actionRegistry.forEach((wT => {
              var NT;
              null === (NT = wT.steps) || void 0 === NT || NT.forEach((wT => {
                (null == wT ? void 0 : wT.selector) && TT.add(wT.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(TT, this)
          }
        }
        replace(TT) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(TT)
        }
        on(TT, wT) {
          null != wT && 0 != TT.length && (this._actionEvents.has(TT) || this._actionEvents.has(wT.event)) && this._actionRegistry.forEach((TT => {
            this._checkAction(wT, TT) && this._debugEventEmitter.emit("actionCaptured", TT.name)
          }))
        }
        _addActionHook(TT) {
          this.onAction("actionCaptured", (wT => TT(wT)))
        }
        _checkAction(TT, wT) {
          if (null == (null == wT ? void 0 : wT.steps)) return !1;
          for (const NT of wT.steps)
            if (this._checkStep(TT, NT)) return !0;
          return !1
        }
        onAction(TT, wT) {
          return this._debugEventEmitter.on(TT, wT)
        }
        _checkStepUrl(TT, wT) {
          if (null == wT ? void 0 : wT.url) {
            var NT;
            const dT = null == TT || null === (NT = TT.properties) || void 0 === NT ? void 0 : NT.$current_url;
            if (!dT || "string" != typeof dT) return !1;
            if (!gm(dT, wT.url, wT.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(TT, wT) {
          return !!this._checkStepHref(TT, wT) && !!this._checkStepText(TT, wT) && !!this._checkStepSelector(TT, wT)
        }
        _checkStepHref(TT, wT) {
          var NT;
          if (!(null == wT ? void 0 : wT.href)) return !0;
          const dT = this._getElementsList(TT);
          if (dT.length > 0) return dT.some((TT => gm(TT.href, wT.href, wT.href_matching || "exact")));
          const yT = (null == TT || null === (NT = TT.properties) || void 0 === NT ? void 0 : NT.$elements_chain) || "";
          return !!yT && gm(function(TT) {
            const wT = TT.match(/(?::|")href="(.*?)"/);
            return wT ? wT[1] : ""
          }(yT), wT.href, wT.href_matching || "exact")
        }
        _checkStepText(TT, wT) {
          var NT;
          if (!(null == wT ? void 0 : wT.text)) return !0;
          const dT = this._getElementsList(TT);
          if (dT.length > 0) return dT.some((TT => gm(TT.text, wT.text, wT.text_matching || "exact") || gm(TT.$el_text, wT.text, wT.text_matching || "exact")));
          const yT = (null == TT || null === (NT = TT.properties) || void 0 === NT ? void 0 : NT.$elements_chain) || "";
          return !!yT && (rT = function(TT) {
            const wT = [],
              NT = /(?::|")text="(.*?)"/g;
            let dT;
            for (; !gN(dT = NT.exec(TT));) wT.includes(dT[1]) || wT.push(dT[1]);
            return wT
          }(yT), xT = wT.text, YT = wT.text_matching || "exact", rT.some((TT => gm(TT, xT, YT))));
          var rT, xT, YT
        }
        _checkStepSelector(TT, wT) {
          var NT, dT;
          if (!(null == wT ? void 0 : wT.selector)) return !0;
          const yT = null == TT || null === (NT = TT.properties) || void 0 === NT ? void 0 : NT.$element_selectors;
          if (null == yT ? void 0 : yT.includes(wT.selector)) return !0;
          const rT = (null == TT || null === (dT = TT.properties) || void 0 === dT ? void 0 : dT.$elements_chain) || "";
          if (wT.selector_regex && rT) try {
            return new RegExp(wT.selector_regex).test(rT)
          } catch (TT) {
            return !1
          }
          return !1
        }
        _getElementsList(TT) {
          var wT;
          return null == (null == TT || null === (wT = TT.properties) || void 0 === wT ? void 0 : wT.$elements) ? [] : null == TT ? void 0 : TT.properties.$elements
        }
        _checkStepProperties(TT, wT) {
          return !(null == wT ? void 0 : wT.properties) || 0 === wT.properties.length || Yh(wT.properties.reduce(((TT, wT) => {
            const NT = MN(wT.value) ? wT.value.map(String) : null != wT.value ? [String(wT.value)] : [];
            return TT[wT.key] = {
              values: NT,
              operator: wT.operator || "exact"
            }, TT
          }), {}), null == TT ? void 0 : TT.properties)
        }
      },
      Lm = class {
        constructor(TT, wT) {
          var NT, dT;
          this._pendingActivatedItems = [], this._instance = TT, this._onActivationChanged = wT, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (NT = this._instance) || void 0 === NT || null === (dT = NT.onSessionId) || void 0 === dT ? void 0 : dT.call(NT, (TT => this._onSessionIdChanged(TT)))
        }
        _shouldPersistArmedActivation(TT) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(TT) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(TT, wT) {
          return !!TT && Yh(TT.propertyFilters, null == wT ? void 0 : wT.properties)
        }
        _buildEventToItemMap(TT, wT) {
          const NT = new Map;
          return TT.forEach((TT => {
            var dT;
            null === (dT = TT.conditions) || void 0 === dT || null === (dT = dT[wT]) || void 0 === dT || null === (dT = dT.values) || void 0 === dT || dT.forEach((wT => {
              if (null == wT ? void 0 : wT.name) {
                const dT = NT.get(wT.name) || [];
                dT.push(TT.id), NT.set(wT.name, dT)
              }
            }))
          })), NT
        }
        _getMatchingItems(TT, wT, NT) {
          const dT = (NT === Mo ? this._eventToItems : this._cancelEventToItems).get(TT);
          let yT = [];
          return this._getItems((TT => {
            yT = TT.filter((TT => null == dT ? void 0 : dT.includes(TT.id)))
          })), yT.filter((dT => {
            var yT;
            const rT = null === (yT = dT.conditions) || void 0 === yT || null === (yT = yT[NT]) || void 0 === yT || null === (yT = yT.values) || void 0 === yT ? void 0 : yT.find((wT => wT.name === TT));
            return this._doesEventMatchFilter(rT, wT)
          }))
        }
        register(TT) {
          this._register(TT, !1)
        }
        replace(TT) {
          this._register(TT, !0)
        }
        _register(TT, wT) {
          var NT;
          XN(null === (NT = this._instance) || void 0 === NT ? void 0 : NT._addCaptureHook) || (this._setupEventBasedItems(TT, wT), this._setupActionBasedItems(TT, wT))
        }
        _setupActionBasedItems(TT, wT) {
          const NT = TT.filter((TT => {
            var wT;
            return null === (wT = TT.conditions) || void 0 === wT || null === (wT = wT.actions) || void 0 === wT || null === (wT = wT.values) || void 0 === wT ? void 0 : wT.length
          }));
          var dT;
          if (wT && this._actionToItems.clear(), 0 === NT.length) return void(wT && (null === (dT = this._actionMatcher) || void 0 === dT || dT.replace([])));
          this._actionMatcher || (this._actionMatcher = new em(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((TT => this.onAction(TT))));
          const yT = [];
          NT.forEach((TT => {
            var wT;
            null === (wT = TT.conditions) || void 0 === wT || null === (wT = wT.actions) || void 0 === wT || wT.values.forEach((wT => {
              if (yT.push(wT), wT.name) {
                var NT;
                const dT = null !== (NT = this._actionToItems.get(wT.name)) && void 0 !== NT ? NT : [];
                dT.includes(TT.id) || dT.push(TT.id), this._actionToItems.set(wT.name, dT)
              }
            }))
          })), wT ? this._actionMatcher.replace(yT) : this._actionMatcher.register(yT)
        }
        _mergeItemMaps(TT, wT) {
          wT.forEach(((wT, NT) => {
            var dT;
            const yT = null !== (dT = TT.get(NT)) && void 0 !== dT ? dT : [];
            wT.forEach((TT => {
              yT.includes(TT) || yT.push(TT)
            })), TT.set(NT, yT)
          }))
        }
        _setupEventBasedItems(TT, wT) {
          var NT, dT;
          const yT = TT.filter((TT => {
              var wT, NT;
              return (null === (wT = TT.conditions) || void 0 === wT ? void 0 : wT.events) && (null === (NT = TT.conditions) || void 0 === NT || null === (NT = NT.events) || void 0 === NT || null === (NT = NT.values) || void 0 === NT ? void 0 : NT.length) > 0
            })),
            rT = TT.filter((TT => {
              var wT, NT;
              return (null === (wT = TT.conditions) || void 0 === wT ? void 0 : wT.cancelEvents) && (null === (NT = TT.conditions) || void 0 === NT || null === (NT = NT.cancelEvents) || void 0 === NT || null === (NT = NT.values) || void 0 === NT ? void 0 : NT.length) > 0
            })),
            xT = this._buildEventToItemMap(TT, Mo),
            YT = this._buildEventToItemMap(TT, uo);
          wT ? (this._eventToItems = xT, this._cancelEventToItems = YT) : (this._mergeItemMaps(this._eventToItems, xT), this._mergeItemMaps(this._cancelEventToItems, YT)), (0 !== yT.length || 0 !== rT.length || TT.some((TT => {
            var wT;
            return null === (wT = TT.conditions) || void 0 === wT || null === (wT = wT.actions) || void 0 === wT || null === (wT = wT.values) || void 0 === wT ? void 0 : wT.length
          }))) && (null !== (NT = this._captureHookUnsubscribe) && void 0 !== NT || (this._captureHookUnsubscribe = null === (dT = this._instance) || void 0 === dT ? void 0 : dT._addCaptureHook(((TT, wT) => {
            this.onEvent(TT, wT)
          }))))
        }
        onEvent(TT, wT) {
          var NT, dT;
          const yT = this._getLogger(),
            rT = (null == wT || null === (NT = wT.properties) || void 0 === NT ? void 0 : NT.$survey_id) || (null == wT || null === (dT = wT.properties) || void 0 === dT ? void 0 : dT.$product_tour_id);
          if (rT && this.getActivatedIds().includes(rT)) {
            const NT = this._activationOutcome(TT, rT, wT);
            if ("consume" === NT) return yT.info("event consumed activated item, removing it", {
              event: TT,
              itemId: rT
            }), void this._deactivateItems([rT]);
            if ("persist" === NT) return yT.info("shown item promoted to persisted activation", {
              event: TT,
              itemId: rT
            }), this._persistActivation(rT), void this._clearActivationTimestamps([rT])
          }
          if (this._cancelEventToItems.has(TT)) {
            const NT = this._getMatchingItems(TT, wT, uo);
            NT.length > 0 && (yT.info("cancel event matched, cancelling items", {
              event: TT,
              itemsToCancel: NT.map((TT => TT.id))
            }), this._deactivateItems(NT.map((TT => TT.id))), NT.forEach((TT => this._cancelPendingItem(TT.id))))
          }
          if (!this._eventToItems.has(TT)) return;
          yT.info("event name matched", {
            event: TT,
            eventPayload: wT,
            items: this._eventToItems.get(TT)
          });
          const xT = this._getMatchingItems(TT, wT, Mo);
          this._activateItems(xT.map((TT => TT.id)))
        }
        onAction(TT) {
          this._actionToItems.has(TT) && this._activateItems(this._actionToItems.get(TT) || [])
        }
        _activateItems(TT) {
          var wT, NT;
          if (0 === TT.length) return;
          const dT = !!(null === (wT = this._instance) || void 0 === wT || null === (NT = wT.get_session_id) || void 0 === NT ? void 0 : NT.call(wT)),
            yT = [];
          for (const rT of TT) dT && this._shouldPersistArmedActivation(rT) ? this._persistActivation(rT) && this._recordActivationTimestamp(rT) : yT.push(rT);
          yT.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...yT])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(TT) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((wT => wT !== TT));
          const wT = this._getPersistedActivatedIds();
          return !wT.includes(TT) && (this._setActivatedItems([...wT, TT]), this._stampActivationSession(), !0)
        }
        _deactivateItems(TT) {
          const wT = new Set(TT);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((TT => !wT.has(TT)));
          const NT = this._getRawPersistedActivatedIds(),
            dT = NT.filter((TT => !wT.has(TT)));
          dT.length !== NT.length && (this._setActivatedItems(dT), 0 === dT.length && this._clearActivationSession()), this._clearActivationTimestamps(TT), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var TT;
            null === (TT = this._onActivationChanged) || void 0 === TT || TT.call(this)
          } catch (TT) {
            this._getLogger().error("Error while handling activated items change", TT)
          }
        }
        _getRawActivationTimestamps() {
          var TT;
          const wT = this._getActivationTimestampsKey();
          if (!wT) return {};
          const NT = null === (TT = this._instance) || void 0 === TT || null === (TT = TT.persistence) || void 0 === TT ? void 0 : TT.props[wT];
          return NT && "object" == typeof NT ? NT : {}
        }
        _recordActivationTimestamp(TT) {
          if (!this._getActivationTimestampsKey()) return;
          const wT = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(uy(uy({}, wT), {}, {
            [TT]: Date.now()
          }))
        }
        _clearActivationTimestamps(TT) {
          if (!this._getActivationTimestampsKey()) return;
          const wT = this._getRawActivationTimestamps(),
            NT = {};
          let dT = !1;
          for (const [yT, rT] of Object.entries(wT)) TT.includes(yT) ? dT = !0 : NT[yT] = rT;
          dT && (kN(NT) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(NT))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(TT) {
          if (!this._getPersistedActivatedIds().includes(TT)) return;
          const wT = this._getRawActivationTimestamps()[TT];
          return eN(wT) ? wT : void 0
        }
        _getRawPersistedActivatedIds() {
          var TT;
          const wT = this._getActivatedKey();
          return (null === (TT = this._instance) || void 0 === TT || null === (TT = TT.persistence) || void 0 === TT ? void 0 : TT.props[wT]) || []
        }
        _getPersistedActivatedIds() {
          var TT, wT, NT;
          const dT = this._getRawPersistedActivatedIds();
          if (0 === dT.length) return [];
          const yT = null === (TT = this._instance) || void 0 === TT || null === (TT = TT.persistence) || void 0 === TT ? void 0 : TT.props[this._getActivatedSessionKey()],
            rT = null === (wT = this._instance) || void 0 === wT || null === (NT = wT.get_session_id) || void 0 === NT ? void 0 : NT.call(wT);
          return rT && yT === rT ? dT : []
        }
        _stampActivationSession() {
          var TT, wT;
          const NT = null === (TT = this._instance) || void 0 === TT || null === (wT = TT.get_session_id) || void 0 === wT ? void 0 : wT.call(TT);
          NT && this._setActivatedSession(NT)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(TT) {
          var wT;
          const NT = null === (wT = this._instance) || void 0 === wT || null === (wT = wT.persistence) || void 0 === wT ? void 0 : wT.props[this._getActivatedSessionKey()];
          if (NT && NT !== TT) {
            const TT = this._getRawPersistedActivatedIds(),
              wT = this._getRawActivationTimestamps();
            TT.length > 0 && (this._setActivatedItems([]), TT.filter((TT => eN(wT[TT]))).forEach((TT => this._cancelPendingItem(TT)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), TT.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((TT => !this._isItemPermanentlyIneligible(TT)))
        }
        dispose() {
          var TT, wT, NT;
          null === (TT = this._sessionIdUnsubscribe) || void 0 === TT || TT.call(this), this._sessionIdUnsubscribe = void 0, null === (wT = this._captureHookUnsubscribe) || void 0 === wT || wT.call(this), this._captureHookUnsubscribe = void 0, null === (NT = this._actionMatcher) || void 0 === NT || NT.dispose(), this._actionMatcher = void 0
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
      Em = class extends Lm {
        constructor(TT, wT) {
          super(TT, wT)
        }
        _getActivatedKey() {
          return Gw
        }
        _getActivatedSessionKey() {
          return ow
        }
        _getActivationTimestampsKey() {
          return Vw
        }
        _writeActivationTimestamps(TT) {
          var wT;
          null === (wT = this._instance) || void 0 === wT || null === (wT = wT.persistence) || void 0 === wT || wT.register({
            $surveys_activated_timestamps: TT
          })
        }
        _clearActivationTimestampsStore() {
          var TT;
          null === (TT = this._instance) || void 0 === TT || null === (TT = TT.persistence) || void 0 === TT || TT.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(TT) {
          var wT;
          let NT;
          this._getItems((wT => {
            NT = wT.find((wT => wT.id === TT))
          }));
          const dT = null == NT || null === (wT = NT.appearance) || void 0 === wT ? void 0 : wT.surveyPopupDelaySeconds;
          return eN(dT) && dT > 0
        }
        _getShownEventName() {
          return Uo
        }
        _getItems(TT) {
          var wT;
          null === (wT = this._instance) || void 0 === wT || wT.getSurveys(TT)
        }
        _cancelPendingItem(TT) {
          var wT;
          null === (wT = this._instance) || void 0 === wT || wT.cancelPendingSurvey(TT)
        }
        _getLogger() {
          return Bh
        }
        _setActivatedItems(TT) {
          var wT;
          null === (wT = this._instance) || void 0 === wT || null === (wT = wT.persistence) || void 0 === wT || wT.register({
            $surveys_activated: TT
          })
        }
        _setActivatedSession(TT) {
          var wT;
          null === (wT = this._instance) || void 0 === wT || null === (wT = wT.persistence) || void 0 === wT || wT.register({
            $surveys_activated_session: TT
          })
        }
        _clearActivatedSession() {
          var TT;
          null === (TT = this._instance) || void 0 === TT || null === (TT = TT.persistence) || void 0 === TT || TT.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(TT, wT, NT) {
          var dT;
          if (TT === go && !1 === (null == NT || null === (dT = NT.properties) || void 0 === dT ? void 0 : dT.$survey_completed)) return "ignore";
          let yT;
          return this._getItems((TT => {
            yT = TT.find((TT => TT.id === wT))
          })), !yT || function(TT) {
            var wT;
            return dh(TT) && !!(null === (wT = TT.conditions) || void 0 === wT || null === (wT = wT.events) || void 0 === wT ? void 0 : wT.repeatedActivation) || "always" === TT.schedule
          }(yT) ? TT === Uo ? "consume" : "ignore" : TT === Uo ? "persist" : TT === bo || TT === go ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      im = class {
        constructor(TT) {
          this._instance = TT
        }
        initialize() {}
        get(TT) {
          if ("string" == typeof TT) return this._instance.get_property(TT);
          const wT = {};
          for (const NT of TT) {
            const TT = this._instance.get_property(NT);
            XN(TT) || (wT[NT] = TT)
          }
          return wT
        }
        set(TT, wT) {
          this._instance.register("string" == typeof TT ? {
            [TT]: wT
          } : TT)
        }
        remove(TT) {
          "string" != typeof TT ? TT.forEach((TT => this._instance.unregister(TT))) : this._instance.unregister(TT)
        }
      },
      cm = class {
        constructor(TT) {
          this._instance = TT
        }
        get() {
          const TT = this._instance.config;
          return {
            disableSurveys: TT.disable_surveys,
            cookielessMode: !!TT.cookieless_mode,
            advancedEnableSurveys: TT.advanced_enable_surveys,
            requestTimeoutMs: TT.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const TT = null == GN ? void 0 : GN.__PosthogExtensions__;
          if (!TT) return;
          const {
            generateSurveys: wT,
            loadExternalDependency: NT
          } = TT;
          return {
            generateSurveys: wT ? TT => wT(this._instance, TT) : void 0,
            loadExternalDependency: NT ? TT => NT(this._instance, "surveys", TT) : void 0
          }
        }
        createEventReceiver(TT) {
          return new Em(this._instance, TT)
        }
        onMatchingConditionsChanged(TT) {
          const wT = this._instance._addCaptureHook((wT => {
              "$pageview" !== wT && wT !== Uo && wT !== bo && wT !== go || TT()
            })),
            NT = () => TT();
          tx(tw, "PHSurveyShown", NT);
          let dT = !1;
          const yT = this._instance.onFeatureFlags((() => {
            dT && TT()
          }));
          return dT = !0, () => {
            dT = !1, wT(), yT(), null == tw || tw.removeEventListener("PHSurveyShown", NT)
          }
        }
      };
    const Km = (null == tw ? void 0 : tw.location) ? nG(tw.location.hash, "__posthog") || nG(location.hash, "state") : null,
      jm = "_postHogToolbarParams",
      Pm = sx("[Toolbar]"),
      qm = sx("[FeatureFlags]"),
      zm = sx("[FeatureFlags]", {
        debugEnabled: !0
      }),
      sm = "\" failed. Feature flags didn't load in time.",
      am = [502, 504],
      pm = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      nm = "connection_error",
      Jm = TT => {
        const wT = {};
        for (let NT = 0; TT.length > NT; NT++) wT[TT[NT]] = !0;
        return wT
      },
      Om = TT => {
        const wT = {};
        for (const [NT, dT] of vx(TT || {})) dT && (wT[NT] = dT);
        return wT
      };
    var Cm = class {
      constructor(TT) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = qm, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const TT = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, TT && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var TT, wT;
          const NT = this._refreshIntervalMs,
            dT = null !== (TT = this._dueRefreshIntervalMs) && void 0 !== TT ? TT : NT;
          XN(NT) || XN(dT) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (wT = this._lastRefreshAt) && void 0 !== wT ? wT : 0) < dT || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? NT : Math.min(2 * dT, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var TT;
          "visible" === (null === (TT = this._document) || void 0 === TT ? void 0 : TT.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = TT
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(TT) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (TT) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = TT, this._logger = TT.logger.createLogger("[FeatureFlags]"), Xm(TT.kv.initialize(), (() => {
          this._initializingClient === TT && (this._initializingClient = void 0, this._client = TT, this._finishSetup(TT))
        }))
      }
      _finishSetup(TT) {
        var wT;
        if (this._client === TT) return this._window && tx(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = TT.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (wT = this._crossTabPersistence) || void 0 === wT ? void 0 : wT.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var TT;
        const wT = this._config.refreshIntervalMs,
          NT = !this._config.remoteRequestsDisabled && this._document && !XN(wT) && wT > 0 ? wT : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = NT), NT !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), XN(NT) || (this._refreshIntervalMs = NT, this._dueRefreshIntervalMs = NT, this._scheduleNextRefresh(), (null === (TT = this._document) || void 0 === TT ? void 0 : TT.addEventListener) && (tx(this._document, uT, this._onVisibilityChange), ax(pm, (TT => {
          tx(this._document, TT, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        XN(this._refreshIntervalMs) || (XN(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var TT, wT;
        XN(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (TT = this._document) || void 0 === TT || null === (wT = TT.removeEventListener) || void 0 === wT || wT.call(TT, "visibilitychange", this._onVisibilityChange), ax(pm, (TT => {
          var wT, NT;
          null === (wT = this._document) || void 0 === wT || null === (NT = wT.removeEventListener) || void 0 === NT || NT.call(wT, TT, this._onUserInteraction, {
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
        var TT, wT, NT;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Vd"), this._settleReloads(this._activeReloads, "Vd"), this._client && (this._clearDebouncer(), null === (TT = this._dynamicProperties) || void 0 === TT || TT.dispose(), this._dynamicProperties = void 0, null === (wT = this._crossTabPersistenceUnsubscribe) || void 0 === wT || wT.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (NT = this._window) || void 0 === NT || NT.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(TT) {
        var wT;
        return this._bootstrapState && TT in this._bootstrapState ? this._bootstrapState[TT] : null === (wT = this._client) || void 0 === wT ? void 0 : wT.kv.get(TT)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var TT;
        return !XN(null === (TT = this._client) || void 0 === TT ? void 0 : TT.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(TT) {
        this._persist((() => {
          var wT;
          return null === (wT = this._client) || void 0 === wT ? void 0 : wT.kv.set(TT)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(TT, wT, NT) {
        if (!this._crossTabPersistence || !TT.$enabled_feature_flags) return;
        const dT = this._prop("$enabled_feature_flags") || {},
          yT = TT.$enabled_feature_flags || {},
          rT = wT.flags || wT.featureFlags,
          xT = wT.flags ? Object.entries(wT.flags).filter((TT => {
            let [, wT] = TT;
            return !(null == wT ? void 0 : wT.failed)
          })).map((TT => {
            let [wT] = TT;
            return wT
          })) : [],
          oT = !!wT.errorsWhileComputingFlags && !!wT.flags,
          BT = oT ? xT : NT && !MN(rT) ? Object.keys(rT || {}) : Array.from(new Set([...Object.keys(dT), ...Object.keys(yT)])),
          FT = this._prop("$feature_flag_payloads") || {},
          RT = TT.$feature_flag_payloads || {},
          ST = oT || NT ? BT : Array.from(new Set([...Object.keys(FT), ...Object.keys(RT)])),
          DT = !oT && !NT,
          MT = !!DT || BT,
          uT = !!DT || ST,
          fT = {
            [YT]: MT,
            [WT]: MT,
            [AT]: uT
          };
        TT.$feature_flag_details && (fT[GT] = MT);
        for (const YT of [hT, VT, mT]) XN(TT[YT]) || (fT[YT] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(fT)
      }
      _remove(TT) {
        this._persist((() => {
          var wT;
          return null === (wT = this._client) || void 0 === wT ? void 0 : wT.kv.remove(TT)
        }))
      }
      _persist(TT) {
        try {
          TT()
        } catch (TT) {
          this._logger.error("Failed to update feature flag persistence", TT)
        }
      }
      _rebuildEventProperties() {
        const TT = {};
        for (const dT of [YT, AT, hT, DT]) {
          const wT = this._prop(dT);
          XN(wT) || (TT[dT] = wT)
        }
        this._baseEventProperties = TT;
        const wT = uy({}, TT),
          NT = this._prop(WT);
        if (NT)
          for (const [dT, yT] of Object.entries(NT)) wT[`$feature/${dT}`] = yT;
        this._eventPropertiesWithFlagValues = wT
      }
      _isCacheStale() {
        const TT = this._config.cacheTtlMs;
        if (!TT || 0 >= TT) return !1;
        const wT = this._prop(VT);
        return "number" != typeof wT || Date.now() - wT > TT
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const TT = this._config.evaluationContexts;
        return (null == TT ? void 0 : TT.length) ? TT.filter((TT => {
          const wT = TT && "string" == typeof TT && TT.trim().length > 0;
          return wT || this._logger.error("Invalid evaluation context found:", TT, "Expected non-empty string"), wT
        })) : []
      }
      _getValidFlagKeys() {
        const TT = this._config.flagKeys;
        if (!XN(TT)) return TT.filter((TT => {
          const wT = TT && "string" == typeof TT && TT.trim().length > 0;
          return wT || this._logger.error("Invalid flag key found:", TT, "Expected non-empty string"), wT
        }))
      }
      initialize() {
        var TT, wT;
        const NT = this._config,
          dT = null !== (TT = null === (wT = NT.bootstrap) || void 0 === wT ? void 0 : wT.featureFlags) && void 0 !== TT ? TT : {};
        if (Object.keys(dT).length) {
          var yT, rT;
          const TT = null !== (yT = null === (rT = NT.bootstrap) || void 0 === rT ? void 0 : rT.featureFlagPayloads) && void 0 !== yT ? yT : {},
            wT = Object.keys(dT).filter((TT => !XN(dT[TT]))).reduce(((TT, wT) => (TT[wT] = dT[wT], TT)), {}),
            xT = Object.keys(TT).filter((TT => wT[TT])).reduce(((wT, NT) => (wT[NT] = TT[NT], wT)), {});
          return this._receivedFeatureFlags({
            featureFlags: wT,
            featureFlagPayloads: xT
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(TT, wT, NT) {
        var dT, yT;
        const rT = (null == NT ? void 0 : NT.merge) && null !== (dT = this._prop("$enabled_feature_flags")) && void 0 !== dT ? dT : {},
          xT = (null == NT ? void 0 : NT.merge) && null !== (yT = this._prop("$feature_flag_payloads")) && void 0 !== yT ? yT : {},
          YT = uy(uy({}, rT), TT),
          GT = uy(uy({}, xT), wT),
          oT = {};
        for (const [VT, hT] of Object.entries(YT)) oT[VT] = {
          key: VT,
          enabled: Rr(hT),
          variant: Sr(hT),
          reason: void 0,
          metadata: XN(null == GT ? void 0 : GT[VT]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: GT[VT]
          }
        };
        this._receivedFeatureFlags({
          flags: oT
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const TT = this._prop(GT),
          wT = this._prop(DT),
          NT = this._prop(MT);
        if (!NT && !wT) return TT || {};
        const dT = nx({}, TT || {}),
          yT = [...new Set([...Object.keys(NT || {}), ...Object.keys(wT || {})])];
        for (const YT of yT) {
          var rT, xT;
          const TT = dT[YT],
            yT = null == wT ? void 0 : wT[YT],
            GT = XN(yT) ? null !== (rT = null == TT ? void 0 : TT.enabled) && void 0 !== rT && rT : !!yT,
            oT = XN(yT) ? null == TT ? void 0 : TT.variant : "string" == typeof yT ? yT : void 0,
            VT = null == NT ? void 0 : NT[YT],
            hT = uy(uy({}, TT), {}, {
              enabled: GT,
              variant: GT ? null != oT ? oT : null == TT ? void 0 : TT.variant : void 0
            });
          GT !== (null == TT ? void 0 : TT.enabled) && (hT.original_enabled = null == TT ? void 0 : TT.enabled), oT !== (null == TT ? void 0 : TT.variant) && (hT.original_variant = null == TT ? void 0 : TT.variant), VT && (hT.metadata = uy(uy({}, null == TT ? void 0 : TT.metadata), {}, {
            payload: VT,
            original_payload: null == TT || null === (xT = TT.metadata) || void 0 === xT ? void 0 : xT.payload
          })), dT[YT] = hT
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: TT,
          overriddenPayloads: NT,
          finalDetails: dT
        }), this._override_warning = !0), dT
      }
      getAllFeatureFlags() {
        const TT = this.getFlagVariants(),
          wT = this.getFlagPayloads();
        return Object.keys(TT).map((NT => {
          const dT = TT[NT];
          return {
            key: NT,
            enabled: Rr(dT),
            variant: Sr(dT),
            payload: Fr(wT[NT])
          }
        }))
      }
      getFlagVariants() {
        const TT = this._prop(WT),
          wT = this._prop(DT);
        if (!wT) return TT || {};
        const NT = nx({}, TT || {}),
          dT = Object.keys(wT);
        for (let yT = 0; dT.length > yT; yT++) NT[dT[yT]] = wT[dT[yT]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: TT,
          overriddenFlags: wT,
          finalFlags: NT
        }), this._override_warning = !0), NT
      }
      getFlagPayloads() {
        const TT = this._prop(AT),
          wT = this._prop(MT);
        if (!wT) return TT || {};
        const NT = nx({}, TT || {}),
          dT = Object.keys(wT);
        for (let yT = 0; dT.length > yT; yT++) NT[dT[yT]] = wT[dT[yT]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: TT,
          overriddenPayloads: wT,
          finalPayloads: NT
        }), this._override_warning = !0), NT
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((TT => {
          try {
            TT()
          } catch (TT) {
            this._logger.error("Error while running feature flags reloading callback", TT)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((TT => {
          this._pendingReloads.add(TT), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(TT, wT) {
        TT.forEach((TT => TT({
          status: wT
        }))), TT.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(TT) {
        return this._reloadingHandlers.push(TT), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((wT => wT !== TT))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(TT) {
        this.$anon_distinct_id = TT
      }
      setReloadingPaused(TT) {
        this._reloadingDisabled = TT
      }
      resetFlagCallReported() {
        this._remove(RT)
      }
      _callFlagsEndpoint(TT) {
        var wT;
        this._clearDebouncer();
        const NT = this._client;
        if (!NT || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const dT = {
          token: NT.projectToken,
          distinct_id: NT.distinctId,
          groups: NT.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: uy(uy(uy({}, NT.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: NT.library.name,
            $lib_version: NT.library.version
          }),
          group_properties: this._prop(BT),
          timezone: KG()
        };
        XN(NT.deviceId) || (dT.$device_id = NT.deviceId), ((null == TT ? void 0 : TT.disableFlags) || this._config.featureFlagsDisabled) && (dT.disable_flags = !0);
        const yT = this._getValidEvaluationEnvironments();
        yT.length && (dT.evaluation_contexts = yT);
        const rT = this._getValidFlagKeys();
        XN(rT) || (dT.flag_keys = rT);
        const xT = this._config.onlyEvaluateSurveyFeatureFlags,
          YT = "/flags/?v=2" + (xT ? "&only_evaluate_survey_feature_flags=true" : ""),
          GT = this._requestGeneration,
          VT = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = VT, this._requestInFlight = !0;
        const hT = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          mT = TT => {
            var wT, NT;
            const yT = null !== (wT = TT.json) && void 0 !== wT ? wT : {},
              rT = 200 !== TT.statusCode;
            if (this._requestInFlight = !1, GT !== this._requestGeneration) return void hT();
            if (this._trackStatusZeroReachability(TT.statusCode), rT || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), dT.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(VT, "skipped");
            this._flagsLoadedFromRemote = !rT;
            const YT = [];
            TT.error ? YT.push(TT.error instanceof Error && "AbortError" === TT.error.name ? "timeout" : TT.error instanceof Error ? nm : "unknown_error") : 200 !== TT.statusCode && YT.push(`api_error_${TT.statusCode}`), yT.errorsWhileComputingFlags && YT.push("errors_while_computing_flags");
            const mT = !!(null === (NT = yT.quotaLimited) || void 0 === NT ? void 0 : NT.includes("feature_flags"));
            mT && YT.push("quota_limited"), this._set({
              [oT]: YT
            }), mT ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : dT.disable_flags || this._receivedFeatureFlags(yT, rT, {
              partialResponse: xT
            }), this._settleReloads(VT, dT.disable_flags ? "skipped" : YT.length || !yT.flags && !yT.featureFlags ? "error" : "loaded"), hT()
          },
          WT = TT => {
            this._requestInFlight = !1, GT === this._requestGeneration ? (this._set({
              [oT]: [nm]
            }), this._logger.error("Feature flag request failed", TT), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(VT, "error"), hT()) : hT()
          };
        let FT = null !== (wT = this._config.requestMaxRetries) && void 0 !== wT ? wT : 1;
        const RT = () => FT > 0 && GT === this._requestGeneration,
          ST = () => {
            if (GT !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(VT, "skipped"), void hT();
            try {
              NT.sendRequest(YT, {
                target: "flags",
                method: "POST",
                body: dT,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((TT => {
                if ((TT => am.includes(TT.statusCode) || (TT => 0 === TT.statusCode && TT.error instanceof Error && "AbortError" === TT.error.name)(TT))(TT) && RT()) return FT--, void setTimeout(ST, 500);
                mT(TT)
              })).catch(WT)
            } catch (TT) {
              WT(TT)
            }
          };
        ST()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return PG(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(TT) {
        this._consecutiveStatusZeroFailures = qG(TT, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var NT;
        if (wT.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + TT + sm);
        if (this._checkAndTriggerStaleRefresh()) return;
        const dT = this.getFeatureFlagResult(TT, wT);
        return null !== (NT = null == dT ? void 0 : dT.variant) && void 0 !== NT ? NT : null == dT ? void 0 : dT.enabled
      }
      getFeatureFlagDetails(TT) {
        return this.getFlagsWithDetails()[TT]
      }
      getFeatureFlagPayload(TT) {
        const wT = this.getFeatureFlagResult(TT, {
          send_event: !1
        });
        return null == wT ? void 0 : wT.payload
      }
      getFeatureFlagResult(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (wT.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + TT + sm);
        if (this._checkAndTriggerStaleRefresh()) return;
        const NT = this.getFlagVariants(),
          dT = TT in NT,
          yT = NT[TT],
          rT = this.getFlagPayloads()[TT],
          xT = String(yT),
          YT = this._prop("$feature_flag_request_id") || void 0,
          GT = this._prop("$feature_flag_evaluated_at") || void 0;
        let oT, VT = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var hT;
          const TT = null === (hT = this._client) || void 0 === hT || null === (hT = hT.session) || void 0 === hT ? void 0 : hT.sessionId,
            wT = this._prop(ST);
          TT && TT !== wT && (VT = {}, oT = TT)
        }
        if (!wT.send_event && "send_event" in wT) oT && this._set({
          [RT]: VT,
          [ST]: oT
        });
        else if (TT in VT && VT[TT].includes(xT)) oT && this._set({
          [RT]: VT,
          [ST]: oT
        });
        else {
          var mT, WT, BT, FT, AT, DT, MT, uT, fT, kT, XT, UT, lT;
          MN(VT[TT]) ? VT[TT].push(xT) : VT[TT] = [xT], this._set(uy({
            [RT]: VT
          }, oT ? {
            [ST]: oT
          } : {}));
          const wT = this.getFeatureFlagDetails(TT),
            NT = [...null !== (mT = this._prop("$feature_flag_errors")) && void 0 !== mT ? mT : []];
          XN(yT) && NT.push("flag_missing");
          const dT = {
            $feature_flag: TT,
            $feature_flag_response: yT,
            $feature_flag_payload: null != rT ? rT : null,
            $feature_flag_request_id: YT,
            $feature_flag_evaluated_at: GT,
            $feature_flag_bootstrapped_response: null !== (WT = null === (BT = this._config.bootstrap) || void 0 === BT || null === (BT = BT.featureFlags) || void 0 === BT ? void 0 : BT[TT]) && void 0 !== WT ? WT : null,
            $feature_flag_bootstrapped_payload: null !== (FT = null === (AT = this._config.bootstrap) || void 0 === AT || null === (AT = AT.featureFlagPayloads) || void 0 === AT ? void 0 : AT[TT]) && void 0 !== FT ? FT : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          XN(null == wT || null === (DT = wT.metadata) || void 0 === DT ? void 0 : DT.has_experiment) || (dT.$feature_flag_has_experiment = wT.metadata.has_experiment), XN(null == wT || null === (MT = wT.metadata) || void 0 === MT ? void 0 : MT.version) || (dT.$feature_flag_version = wT.metadata.version);
          const hT = null !== (uT = null == wT || null === (fT = wT.reason) || void 0 === fT ? void 0 : fT.description) && void 0 !== uT ? uT : null == wT || null === (kT = wT.reason) || void 0 === kT ? void 0 : kT.code;
          hT && (dT.$feature_flag_reason = hT), (null == wT || null === (XT = wT.metadata) || void 0 === XT ? void 0 : XT.id) && (dT.$feature_flag_id = wT.metadata.id), XN(null == wT ? void 0 : wT.original_variant) && XN(null == wT ? void 0 : wT.original_enabled) || (dT.$feature_flag_original_response = XN(wT.original_variant) ? wT.original_enabled : wT.original_variant), (null == wT || null === (UT = wT.metadata) || void 0 === UT ? void 0 : UT.original_payload) && (dT.$feature_flag_original_payload = null == wT || null === (lT = wT.metadata) || void 0 === lT ? void 0 : lT.original_payload), NT.length && (dT.$feature_flag_error = NT.join(",")), this._captureFeatureFlagCalled(dT)
        }
        return dT ? {
          key: TT,
          enabled: !!yT,
          variant: "string" == typeof yT ? yT : void 0,
          payload: Fr(rT)
        } : void 0
      }
      _captureFeatureFlagCalled(TT) {
        try {
          var wT;
          null === (wT = this._client) || void 0 === wT || wT.capture("$feature_flag_called", TT)
        } catch (TT) {
          this._logger.error("Failed to capture feature flag call", TT)
        }
      }
      getRemoteConfigPayload(TT, wT) {
        this._getRemoteConfigPayload(TT, wT)
      }
      _getRemoteConfigPayload(TT, wT) {
        var NT = this;
        return vN((function*() {
          const dT = NT._client;
          if (!dT) return;
          const yT = {
              distinct_id: dT.distinctId,
              token: dT.projectToken,
              person_properties: {
                $lib: dT.library.name,
                $lib_version: dT.library.version
              }
            },
            rT = NT._getValidEvaluationEnvironments();
          rT.length && (yT.evaluation_contexts = rT);
          const xT = NT._getValidFlagKeys();
          let YT;
          XN(xT) || (yT.flag_keys = xT);
          try {
            var GT;
            const wT = null === (GT = (yield dT.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: yT,
              compression: NT._config.compression,
              sentAt: "body",
              timeoutMs: NT._config.requestTimeoutMs
            })).json) || void 0 === GT ? void 0 : GT.featureFlagPayloads;
            YT = (null == wT ? void 0 : wT[TT]) || void 0
          } catch (TT) {
            return void NT._logger.error("Remote config feature flag request failed", TT)
          }
          try {
            wT(YT)
          } catch (TT) {
            NT._logger.error("Remote config feature flag callback failed", TT)
          }
        }))()
      }
      isFeatureEnabled(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (wT.fresh && !this._flagsLoadedFromRemote) return wT.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + TT + sm), wT.defaultValue;
        const NT = this.getFeatureFlag(TT, wT);
        return XN(NT) ? wT.defaultValue : !!NT
      }
      addFeatureFlagsHandler(TT) {
        this.featureFlagEventHandlers.push(TT)
      }
      removeFeatureFlagsHandler(TT) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((wT => wT !== TT))
      }
      receivedFeatureFlags(TT, wT, NT) {
        this._receivedFeatureFlags(TT, wT, NT)
      }
      _receivedFeatureFlags(TT, wT, NT) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const dT = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            yT = arguments.length > 4 ? arguments[4] : void 0,
            rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qm;
          const xT = ((TT, wT) => {
              const NT = TT.flags;
              if (NT) {
                const wT = Object.fromEntries(Object.keys(NT).map((TT => {
                    var wT;
                    return [TT, null !== (wT = NT[TT].variant) && void 0 !== wT ? wT : NT[TT].enabled]
                  }))),
                  dT = Object.fromEntries(Object.keys(NT).filter((TT => NT[TT].enabled)).filter((TT => {
                    var wT;
                    return !XN(null === (wT = NT[TT].metadata) || void 0 === wT ? void 0 : wT.payload)
                  })).map((TT => {
                    var wT;
                    return [TT, null === (wT = NT[TT].metadata) || void 0 === wT ? void 0 : wT.payload]
                  })));
                return uy(uy({}, TT), {}, {
                  featureFlags: wT,
                  featureFlagPayloads: dT
                })
              }
              return TT.featureFlags && wT.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), TT
            })(TT, rT),
            oT = xT.flags,
            BT = xT.featureFlags,
            FT = xT.featureFlagPayloads;
          if (!BT) return;
          const RT = TT.requestId,
            ST = TT.evaluatedAt;
          if (MN(BT)) {
            rT.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const TT = {};
            if (BT)
              for (let wT = 0; BT.length > wT; wT++) TT[BT[wT]] = !0;
            return {
              [YT]: BT,
              [WT]: TT,
              [mT]: !1
            }
          }
          let DT = BT,
            MT = FT,
            uT = oT;
          if (null == yT ? void 0 : yT.partialResponse) {
            const TT = Object.keys(DT),
              yT = MT || {};
            DT = uy(uy({}, wT), DT), MT = uy(uy({}, NT), yT), TT.forEach((TT => {
              TT in yT || null == MT || delete MT[TT]
            })), uT = uy(uy({}, dT), uT)
          } else if (TT.errorsWhileComputingFlags)
            if (oT) {
              const TT = new Set(Object.keys(oT).filter((TT => {
                var wT;
                return !(null === (wT = oT[TT]) || void 0 === wT ? void 0 : wT.failed)
              })));
              DT = uy(uy({}, wT), Object.fromEntries(Object.entries(DT).filter((wT => {
                let [NT] = wT;
                return TT.has(NT)
              }))));
              const yT = Object.fromEntries(Object.entries(MT || {}).filter((wT => {
                let [NT] = wT;
                return TT.has(NT)
              })));
              MT = uy(uy({}, NT), yT), TT.forEach((TT => {
                TT in yT || null == MT || delete MT[TT]
              })), uT = uy(uy({}, dT), Object.fromEntries(Object.entries(uT || {}).filter((wT => {
                let [NT] = wT;
                return TT.has(NT)
              }))))
            } else DT = uy(uy({}, wT), DT), MT = uy(uy({}, NT), MT), uT = uy(uy({}, dT), uT);
          return uy(uy({
            [YT]: Object.keys(Om(DT)),
            [WT]: DT || {},
            [AT]: MT || {},
            [GT]: uT || {},
            [mT]: !0 === TT.minimalFlagCalledEvents
          }, RT ? {
            [hT]: RT
          } : {}), ST ? {
            [VT]: ST
          } : {})
        }(TT, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), NT, this._logger);
        if (dT)
          if (!1 === (null == NT ? void 0 : NT.persist)) {
            const TT = !XN(this._client.kv.get(WT));
            this._bootstrapState = dT, TT || this._set(dT)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(dT, TT, !!(null == NT ? void 0 : NT.partialResponse)), this._set(dT);
        else wT && this._fallBackToPersistedFlags();
        wT || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(wT)
      }
      override(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: TT,
          suppressWarning: wT
        })
      }
      overrideFeatureFlags(TT) {
        this._overrideFeatureFlags(TT)
      }
      _overrideFeatureFlags(TT) {
        if (this._client) {
          if (!1 === TT) return this._remove([DT, MT]), this._fireFeatureFlagsCallbacks(), void zm.info("All overrides cleared");
          if (MN(TT)) return this._set({
            [DT]: Jm(TT)
          }), this._fireFeatureFlagsCallbacks(), void zm.info("Flag overrides set", {
            flags: TT
          });
          if (TT && "object" == typeof TT && ("flags" in TT || "payloads" in TT)) {
            var wT;
            const NT = TT;
            this._override_warning = Boolean(null !== (wT = NT.suppressWarning) && void 0 !== wT && wT);
            const dT = {},
              yT = NT.flags,
              rT = NT.payloads;
            return yT && (dT[DT] = MN(yT) ? Jm(yT) : yT), rT && (dT[MT] = rT), Object.keys(dT).length && this._set(dT), !1 === yT && !1 === rT ? this._remove([DT, MT]) : !1 === yT ? this._remove(DT) : !1 === rT && this._remove(MT), this._fireFeatureFlagsCallbacks(), !1 === yT ? zm.info("Flag overrides cleared") : yT && zm.info("Flag overrides set", {
              flags: yT
            }), void(!1 === rT ? zm.info("Payload overrides cleared") : rT && zm.info("Payload overrides set", {
              payloads: rT
            }))
          }
          if (TT && "object" == typeof TT) return this._set({
            [DT]: TT
          }), this._fireFeatureFlagsCallbacks(), void zm.info("Flag overrides set", {
            flags: TT
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: TT
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(TT) {
        if (this.addFeatureFlagsHandler(TT), this._hasLoadedFlags) {
          const {
            flags: wT,
            flagVariants: NT
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            TT(wT, NT)
          } catch (TT) {
            this._logger.error("Error while running feature flags callback", TT)
          }
        }
        return () => this.removeFeatureFlagsHandler(TT)
      }
      updateEarlyAccessFeatureEnrollment(TT, wT, NT) {
        var dT;
        const yT = (this._prop("$early_access_features") || []).find((wT => wT.flagKey === TT)),
          rT = {
            [`$feature_enrollment/${TT}`]: wT
          },
          xT = {
            $feature_flag: TT,
            $feature_enrollment: wT,
            $set: rT
          };
        yT && (xT.$early_access_feature_name = yT.name), NT && (xT.$feature_enrollment_stage = NT);
        const GT = uy(uy({}, this.getFlagVariants()), {}, {
          [TT]: wT
        });
        null === (dT = this._crossTabPersistence) || void 0 === dT || dT.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [TT],
          $enabled_feature_flags: [TT],
          $stored_person_properties: Object.keys(rT)
        }), this._set({
          [YT]: Object.keys(Om(GT)),
          [WT]: GT,
          [FT]: uy(uy({}, this._prop("$stored_person_properties") || {}), rT)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var oT;
          null === (oT = this._client) || void 0 === oT || oT.capture("$feature_enrollment_update", xT)
        } catch (TT) {
          this._logger.error("Failed to capture early access feature enrollment", TT)
        }
      }
      getEarlyAccessFeatures(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 ? arguments[2] : void 0;
        const dT = this._prop(xT);
        !dT || wT ? this._getEarlyAccessFeatures(TT, NT) : TT(dT)
      }
      _getEarlyAccessFeatures(TT, wT) {
        var NT = this;
        return vN((function*() {
          const dT = NT._client;
          if (!dT) return;
          const yT = wT ? `&${wT.map((TT=>`stage=${TT}`)).join("&")}` : "";
          let rT;
          try {
            const TT = yield dT.sendRequest(`/api/early_access_features/?token=${dT.projectToken}${yT}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!TT.json) return;
            rT = TT.json.earlyAccessFeatures, NT._set({
              [xT]: rT
            })
          } catch (TT) {
            return void NT._logger.error("Early access feature request failed", TT)
          }
          try {
            TT(rT)
          } catch (TT) {
            NT._logger.error("Early access feature callback failed", TT)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const TT = this.getFlags(),
          wT = this.getFlagVariants();
        return {
          flags: TT.filter((TT => wT[TT])),
          flagVariants: Object.keys(wT).filter((TT => wT[TT])).reduce(((TT, NT) => (TT[NT] = wT[NT], TT)), {})
        }
      }
      _fireFeatureFlagsCallbacks(TT) {
        this._rebuildEventProperties();
        const {
          flags: wT,
          flagVariants: NT
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((dT => {
          try {
            dT(wT, NT, {
              errorsLoading: TT
            })
          } catch (TT) {
            this._logger.error("Error while running feature flags callback", TT)
          }
        }))
      }
      setPersonPropertiesForFlags(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(TT, wT)
      }
      _setPersonPropertiesForFlags(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const NT = this._prop("$stored_person_properties") || {},
          dT = (null == TT ? void 0 : TT.$set) || ((null == TT ? void 0 : TT.$set_once) ? {} : TT),
          yT = null == TT ? void 0 : TT.$set_once,
          rT = {};
        if (yT)
          for (const xT in yT)({}).hasOwnProperty.call(yT, xT) && (xT in NT || (rT[xT] = yT[xT]));
        this._set({
          [FT]: uy(uy(uy({}, NT), rT), dT)
        }), wT && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const NT = uy({}, this._prop("$stored_person_properties") || {});
        TT.forEach((TT => {
          delete NT[TT]
        })), this._set({
          [FT]: NT
        }), wT && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(FT), TT && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const NT = this._prop("$stored_group_properties") || {},
          dT = uy({}, NT);
        for (const yT of Object.keys(TT)) dT[yT] = uy(uy({}, NT[yT]), TT[yT]);
        this._set({
          [BT]: dT
        }), wT && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(TT) {
        if (TT) {
          const wT = this._prop("$stored_group_properties") || {};
          this._set({
            [BT]: uy(uy({}, wT), {}, {
              [TT]: {}
            })
          })
        } else this._remove(BT)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Vd"), this._settleReloads(this._activeReloads, "Vd"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Zm = sx("[FeatureFlags]");
    var Im = class {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(TT, wT)
      }
      update(TT, wT) {
        this._snapshot = ((TT, wT) => {
          var NT, dT, yT, rT, xT, YT, GT, oT;
          return {
            bootstrap: {
              featureFlags: null !== (NT = null === (dT = TT.bootstrap) || void 0 === dT ? void 0 : dT.featureFlags) && void 0 !== NT ? NT : void 0,
              featureFlagPayloads: null !== (yT = null === (rT = TT.bootstrap) || void 0 === rT ? void 0 : rT.featureFlagPayloads) && void 0 !== yT ? yT : void 0
            },
            remoteRequestsDisabled: wT,
            featureFlagsDisabled: !!TT.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!TT.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!TT.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: TT.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (xT = TT.remote_config_refresh_interval_ms) && void 0 !== xT ? xT : 3e5,
            idleRefreshBackoff: XN(TT.remote_config_refresh_interval_ms),
            requestTimeoutMs: TT.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (YT = TT.feature_flag_request_max_retries) && void 0 !== YT ? YT : 1),
            compression: TT.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (GT = null !== (oT = TT.evaluation_contexts) && void 0 !== oT ? oT : TT.evaluation_environments) && void 0 !== GT ? GT : [],
            flagKeys: MN(TT.flag_keys) ? TT.flag_keys : void 0
          }
        })(TT, wT), !TT.evaluation_environments || TT.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Zm.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), XN(TT.flag_keys) || MN(TT.flag_keys) || Zm.error("Invalid flag_keys found:", TT.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const tm = TT => PN(TT) && ("RangeError" === TT.name && 0 === TT.message.indexOf("Maximum call stack size exceeded") || "InternalError" === TT.name && "too much recursion" === TT.message),
      Qm = sx("[Error tracking]"),
      Hm = "webkit-masked-url:",
      TW = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      wW = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Hm],
      NW = ["__firefox__", "__gCrWeb"],
      dW = "Refusing to render web experiment since the viewer is a likely bot",
      yW = {
        icontains: (TT, wT) => wT.toLowerCase().indexOf(TT.toLowerCase()) > -1,
        not_icontains: (TT, wT) => -1 === wT.toLowerCase().indexOf(TT.toLowerCase()),
        regex: (TT, wT) => yh(wT, TT),
        not_regex: (TT, wT) => !yh(wT, TT),
        exact: (TT, wT) => wT === TT,
        is_not: (TT, wT) => wT !== TT
      },
      rW = sx("[Conversations]"),
      xW = "Conversations not available yet.";

    function YW(TT, wT) {
      var NT, dT, yT, rT, xT, YT, GT;
      const oT = null !== (NT = null == TT ? void 0 : TT.flushIntervalMs) && void 0 !== NT ? NT : 3e3,
        VT = null !== (dT = null == TT ? void 0 : TT.maxBufferSize) && void 0 !== dT ? dT : 100,
        hT = (null == wT ? void 0 : wT.consoleCapture) ? void 0 : null !== (yT = null == TT ? void 0 : TT.maxLogsPerInterval) && void 0 !== yT ? yT : 1e3,
        mT = XN(hT) ? Math.max(VT, 2048) : Math.max(VT, hT),
        WT = uy(uy({}, function() {
          let TT = "",
            wT = "";
          try {
            var NT;
            const dT = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              yT = null == dT || null === (NT = dT.navigator) || void 0 === NT ? void 0 : NT.userAgent;
            yT && ([TT, wT] = Hd(yT))
          } catch (TT) {}
          return function(TT, wT) {
            const NT = function(TT) {
              if (TT) return {}.hasOwnProperty.call(fx, TT) ? fx[TT] : TT
            }(TT);
            return uy(uy({}, NT ? {
              "os.name": NT
            } : {}), wT ? {
              "os.version": wT
            } : {})
          }(TT, wT)
        }()), null == TT ? void 0 : TT.resourceAttributes);
      return {
        serviceName: null !== (rT = null !== (xT = null == WT ? void 0 : WT["service.name"]) && void 0 !== xT ? xT : null == TT ? void 0 : TT.serviceName) && void 0 !== rT ? rT : null == wT ? void 0 : wT.serviceNameDefault,
        serviceVersion: null !== (YT = null == WT ? void 0 : WT["service.version"]) && void 0 !== YT ? YT : null == TT ? void 0 : TT.serviceVersion,
        environment: null !== (GT = null == WT ? void 0 : WT["deployment.environment"]) && void 0 !== GT ? GT : null == TT ? void 0 : TT.environment,
        resourceAttributes: WT,
        beforeSend: null == TT ? void 0 : TT.beforeSend,
        flushIntervalMs: oT,
        maxBufferSize: VT,
        maxQueueSize: mT,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: oT,
        maxLogsPerInterval: hT,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const GW = ["debug", "log", "warn", "error", "info"],
      oW = TT => {
        for (; null == TT ? void 0 : TT.__rrweb_original__;) TT = TT.__rrweb_original__;
        return TT
      },
      VW = "console",
      hW = "__posthogHandledLogsRequestError",
      mW = (TT, wT) => {
        const NT = TT instanceof Error ? TT : new Error(wT);
        return NT[hW] = !0, NT
      },
      WW = TT => !!TT && "object" == typeof TT && !0 === TT[hW];
    var BW = class {
      get _coreLogger() {
        var TT = this;
        return uy(uy({}, this._logger), {}, {
          error: function() {
            for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
            NT.some(WW) || TT._logger.error(...NT)
          }
        })
      }
      constructor(TT, wT) {
        var NT;
        this._configSource = TT, this._getSdkContext = wT, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = sx("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var TT, wT;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (TT = this._core) || void 0 === TT || TT.onReconnect(), null === (wT = this._consoleCore) || void 0 === wT || wT.onReconnect())
        }, this._isLogsEnabled = !!(null === (NT = TT.get()) || void 0 === NT ? void 0 : NT.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (dT) {
            this._window = void 0
          }
          this._window && (tx(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(TT, wT, NT, dT) {
        this._listenForReconnect();
        const yT = YW(this._configSource.get(), NT);
        return [new ix(this._createHost(TT, wT), yT, this._coreLogger, (() => this._getSdkContext()), (TT => TT()), void 0, dT), yT]
      }
      _getCore() {
        const TT = this._configSource.get();
        var wT;
        return this._core && this._resolvedFrom === TT || (null === (wT = this._core) || void 0 === wT || wT.reset(), this._resolvedFrom = TT, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (TT => {
          this._queue = TT
        }))), this._core
      }
      _getConsoleCore() {
        const TT = this._configSource.get();
        var wT;
        return this._consoleCore && this._consoleResolvedFrom === TT || (null === (wT = this._consoleCore) || void 0 === wT || wT.reset(), this._consoleResolvedFrom = TT, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (TT => {
          this._consoleQueue = TT
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, VW)), this._consoleCore
      }
      setup(TT) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = TT, this._logger = TT.logger.createLogger("[logs]"), Xm(TT.kv.initialize(), (() => {
          this._disposed || this._finishSetup(TT)
        }))
      }
      _finishSetup(TT) {
        var wT;
        this._listenForReconnect(), (null === (wT = this._configSource.get()) || void 0 === wT ? void 0 : wT.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && TT.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let NT = !1;
        const dT = TT.onRemoteConfig((TT => {
          var wT;
          NT = TT.ok && !0 === (null === (wT = TT.config.logs) || void 0 === wT ? void 0 : wT.captureConsoleLogs), this.onRemoteConfig(TT)
        }));
        this._disposed ? dT.dispose() : (this._remoteConfigSubscription = dT, NT || this.loadIfEnabled())
      }
      dispose() {
        var TT, wT, NT, dT, yT, rT, xT;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (TT = this._remoteConfigSubscription) || void 0 === TT || TT.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (wT = this._window) || void 0 === wT || wT.removeEventListener("online", this._onReconnect), null === (NT = this._consoleLogsDispose) || void 0 === NT || NT.call(this), this._consoleLogsDispose = void 0, null === (dT = this._core) || void 0 === dT || dT.clearQueue(), null === (yT = this._consoleCore) || void 0 === yT || yT.clearQueue(), null === (rT = this._core) || void 0 === rT || rT.reset(), null === (xT = this._consoleCore) || void 0 === xT || xT.reset())
      }
      onRemoteConfig(TT) {
        var wT, NT;
        if (this._disposed) return;
        const dT = TT.ok ? null === (wT = TT.config.logs) || void 0 === wT ? void 0 : wT.captureConsoleLogs : void 0;
        gN(dT) ? this._stopRecorderStartedByPersistedHint() : (null === (NT = this._client) || void 0 === NT || NT.kv.set(this._configSource.captureHintKey, !!dT), dT ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var TT, wT, NT, dT;
        this._stopConsoleRecorder(), null === (TT = this._core) || void 0 === TT || TT.clearQueue(), this._queue = [], null === (wT = this._core) || void 0 === wT || wT.reset(), null === (NT = this._consoleCore) || void 0 === NT || NT.clearQueue(), this._consoleQueue = [], null === (dT = this._consoleCore) || void 0 === dT || dT.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(TT) {
        !this._disposed && this._client && this._getCore().captureLog(TT)
      }
      captureConsoleLog(TT) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(TT)
      }
      captureBufferedConsoleLog(TT, wT, NT) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(TT, {
          context: wT,
          occurredAtMs: NT
        })
      }
      _onOptOut() {
        var TT;
        this._stopConsoleRecorder(), null === (TT = this._consoleCore) || void 0 === TT || TT.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var TT, wT = this;
        if (this._isRecordingConsole || !(null === (TT = this._window) || void 0 === TT ? void 0 : TT.console)) return;
        const NT = YW(this._configSource.get()).maxBufferSize;
        let dT = !0;
        this._consoleRecorderUnpatchers.push((() => {
          dT = !1
        }));
        for (const yT of GW) {
          let rT;
          try {
            rT = oW(this._window.console[yT])
          } catch (TT) {
            continue
          }
          rT && this._consoleRecorderUnpatchers.push(xm(this._window.console, yT, (TT => {
            const xT = function() {
              for (var rT = arguments.length, xT = new Array(rT), YT = 0; YT < rT; YT++) xT[YT] = arguments[YT];
              try {
                dT && wT._recordConsoleEntry(yT, xT, NT)
              } catch (yT) {}
              return TT.apply(wT._window.console, xT)
            };
            return xT.__rrweb_original__ = rT, xT
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(TT, wT, NT) {
        var dT;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== wT.length)
          if (null === (dT = this._client) || void 0 === dT ? void 0 : dT.canCapture) {
            if (NT > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: TT,
                  args: wT,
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
          for (const TT of this._consoleRecorderUnpatchers) TT();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const TT = this._consoleBuffer;
        return this._stopConsoleRecorder(), TT
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (TT, wT) => this.captureLog({
            body: TT,
            level: "trace",
            attributes: wT
          }),
          debug: (TT, wT) => this.captureLog({
            body: TT,
            level: "debug",
            attributes: wT
          }),
          info: (TT, wT) => this.captureLog({
            body: TT,
            level: "info",
            attributes: wT
          }),
          warn: (TT, wT) => this.captureLog({
            body: TT,
            level: "warn",
            attributes: wT
          }),
          error: (TT, wT) => this.captureLog({
            body: TT,
            level: "error",
            attributes: wT
          }),
          fatal: (TT, wT) => this.captureLog({
            body: TT,
            level: "fatal",
            attributes: wT
          })
        }), this._capture_logger
      }
      flushLogs(TT) {
        this._client && (TT ? this._flushViaTransport(TT) : (this._core && this._core.flush().catch((TT => this._logFlushError(TT))), this._consoleCore && this._consoleCore.flush().catch((TT => this._logFlushError(TT)))))
      }
      flush() {
        var TT = this;
        return vN((function*() {
          var wT, NT;
          const dT = null === (wT = TT._core) || void 0 === wT ? void 0 : wT.flush().catch((wT => TT._logFlushError(wT))),
            yT = null === (NT = TT._consoleCore) || void 0 === NT ? void 0 : NT.flush().catch((wT => TT._logFlushError(wT)));
          yield dT, yield yT
        }))()
      }
      _logFlushError(TT) {
        WW(TT) || this._logger.error("PostHog logs flush failed:", TT)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const TT = this._getConsoleLoader();
        if (TT) {
          this._isLoading = !0;
          try {
            TT(((TT, wT) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (TT || !wT) this._logger.error("Could not load logs script", TT), this._stopConsoleRecorder();
                else {
                  const TT = this._takeConsoleBuffer();
                  this._consoleLogsDispose = wT.initialize(this._client), this._isLoaded = !0, TT.length > 0 && wT.replay(this._client, TT)
                }
            }))
          } catch (TT) {
            throw this._isLoading = !1, TT
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(TT, wT) {
        const NT = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !NT.canCapture
          },
          getPersistedProperty: wT => wT === oN.LogsQueue ? TT() : void 0,
          setPersistedProperty(TT, NT) {
            TT === oN.LogsQueue && wT(null != NT ? NT : [])
          },
          _sendLogsBatch: TT => this._sendLogsBatch(TT),
          getLibraryId: () => NT.library.name,
          getLibraryVersion: () => NT.library.version
        }
      }
      _sendLogsBatch(TT) {
        return new Promise((wT => {
          if (PG(this._consecutiveStatusZeroFailures, 3)) return void wT({
            kind: "fatal",
            error: mW(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let NT = !1;
          const dT = TT => {
              NT || (NT = !0, clearTimeout(yT), wT(TT))
            },
            yT = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), dT({
                kind: "retry-later",
                error: mW(void 0, "logs request timed out")
              })
            }), 9e4),
            rT = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: TT,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((TT => {
            var wT;
            const NT = TT.statusCode;
            this._trackEndpointReachability(NT, rT), NT >= 200 && 300 > NT ? dT({
              kind: "ok"
            }) : 413 === NT ? dT({
              kind: "too-large"
            }) : 0 !== NT && 408 !== NT && 429 !== NT && 500 > NT ? dT({
              kind: "fatal",
              error: new Error(`logs request failed with status ${NT}`)
            }) : 0 === NT ? (TT.error || this._logger.warn("Logs request failed before receiving an HTTP response"), dT({
              kind: "retry-later",
              error: mW(TT.error, "logs request failed before receiving an HTTP response")
            })) : dT({
              kind: "retry-later",
              error: null !== (wT = TT.error) && void 0 !== wT ? wT : new Error(`logs request failed with status ${NT}`)
            })
          }), (TT => {
            dT({
              kind: "retry-later",
              error: TT
            })
          }))
        }))
      }
      _trackEndpointReachability(TT, wT) {
        (0 !== TT || wT) && (this._consecutiveStatusZeroFailures = qG(TT, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(TT) {
        this._queue.length > 0 && this._drainQueueViaTransport(TT, this._queue, this._resolvedConfig, this._client.library.name, (TT => {
          this._queue = TT
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(TT, this._consoleQueue, this._consoleResolvedConfig, VW, (TT => {
          this._consoleQueue = TT
        }))
      }
      _drainQueueViaTransport(TT, wT, NT, dT, yT) {
        if (0 === wT.length) return;
        const rT = wT.map((TT => TT.record));
        yT([]);
        const xT = gx(rT, bx(NT, this._client.library.name, this._client.library.version), dT, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: xT,
          compression: "best-available",
          transport: TT,
          timeoutMs: 6e4
        }).catch((TT => this._logFlushError(TT)))
      }
    };
    const FW = sx("[NetworkMetrics]"),
      RW = () => {
        var TT;
        return (null == tw || null === (TT = tw.performance) || void 0 === TT ? void 0 : TT.now) ? tw.performance.now() : Date.now()
      },
      SW = {
        "http:": 80,
        "https:": 443
      },
      AW = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      DW = (TT, wT) => {
        var NT;
        const dT = String(wT);
        return {
          method: String(TT).toUpperCase(),
          url: (null === (NT = sG(dT)) || void 0 === NT ? void 0 : NT.href) || dT
        }
      },
      MW = function(TT, wT, NT, dT, yT, rT) {
        let xT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var YT, GT;
          const oT = yT();
          if (!oT) return;
          const VT = NT || void 0,
            hT = RW() - dT,
            mT = sG(wT.url);
          if (mT && "http:" !== mT.protocol && "https:" !== mT.protocol) return;
          const WT = {
              url: (null == mT ? void 0 : mT.href) || wT.url,
              method: wT.method
            },
            BT = uN(oT.name) ? oT.name(WT) : UN(oT.name) ? oT.name : "http.client.request.duration";
          if (!BT) return;
          const FT = xT && !VT ? void 0 : ((TT, wT) => TT ? 400 > TT ? void 0 : String(TT) : (null == wT ? void 0 : wT.name) || "_OTHER")(VT, rT),
            RT = uy(uy(uy(uy(uy({}, (TT => {
              const wT = AW.has(TT) ? TT : "_OTHER";
              return uy({
                "http.request.method": wT
              }, "_OTHER" === wT && TT !== wT ? {
                "http.request.method_original": TT
              } : {})
            })(WT.method)), mT ? (TT => {
              return {
                "server.address": TT.hostname.startsWith("[") && TT.hostname.endsWith("]") ? TT.hostname.slice(1, -1) : TT.hostname,
                "server.port": Number(TT.port) || SW[TT.protocol],
                "url.scheme": TT.protocol.slice(0, -1),
                "url.template": (wT = TT.pathname, wT.split("/").map((TT => (TT => /^\d+$/.test(TT) || TT.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(TT))(TT) ? ":id" : TT)).join("/"))
              };
              var wT
            })(mT) : {}), VT ? {
              "http.response.status_code": VT
            } : {}), FT ? {
              "error.type": FT
            } : {}), null === (YT = oT.attributes) || void 0 === YT ? void 0 : YT.call(oT, WT, {
              status: VT,
              durationMs: hT
            }));
          null === (GT = TT.metrics) || void 0 === GT || GT.histogram(BT, hT, {
            unit: "ms",
            attributes: RT
          })
        } catch (TT) {
          FW.error("Failed to record network metric", TT)
        }
      },
      uW = () => {},
      fW = (TT, wT) => uN(null == tw ? void 0 : tw.fetch) ? xm(tw, "fetch", (NT => function() {
        for (var dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
        const xT = RW(),
          YT = NT.apply(this, yT);
        if (!wT()) return YT;
        try {
          var GT, oT, VT;
          const [NT, dT] = yT, rT = DW(null !== (GT = null !== (oT = null == dT ? void 0 : dT.method) && void 0 !== oT ? oT : null == NT ? void 0 : NT.method) && void 0 !== GT ? GT : "GET", null !== (VT = null == NT ? void 0 : NT.url) && void 0 !== VT ? VT : NT);
          return YT.then((NT => (MW(TT, rT, null == NT ? void 0 : NT.status, xT, wT, void 0, !0), NT)), (NT => {
            throw MW(TT, rT, void 0, xT, wT, NT), NT
          }))
        } catch (TT) {
          return FW.error("Failed to observe fetch", TT), YT
        }
      })) : uW,
      kW = (TT, wT) => {
        var NT;
        const dT = null == tw || null === (NT = tw.XMLHttpRequest) || void 0 === NT ? void 0 : NT.prototype;
        if (!dT) return uW;
        const yT = new WeakMap,
          rT = xm(dT, "open", (TT => function() {
            for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
            try {
              (() => fV.has(this))() || yT.set(this, DW(NT[0], NT[1]))
            } catch (TT) {
              FW.error("Failed to observe XHR open", TT)
            }
            return TT.apply(this, NT)
          })),
          xT = xm(dT, "send", (NT => function() {
            let dT;
            try {
              const NT = yT.get(this);
              if (NT && wT()) {
                const yT = RW();
                dT = () => {
                  this.removeEventListener("loadend", dT), MW(TT, NT, this.status, yT, wT)
                }, tx(this, "loadend", dT)
              }
            } catch (TT) {
              FW.error("Failed to observe XHR send", TT)
            }
            try {
              for (var rT = arguments.length, xT = new Array(rT), YT = 0; YT < rT; YT++) xT[YT] = arguments[YT];
              return NT.apply(this, xT)
            } catch (TT) {
              throw dT && this.removeEventListener("loadend", dT), TT
            }
          }));
        return () => {
          rT(), xT()
        }
      },
      XW = new WeakMap,
      UW = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      lW = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function bW(TT) {
      if (TT) return !0 === TT ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== TT.intent,
        model: !1 !== TT.model
      }
    }

    function gW(TT, wT) {
      return {}.hasOwnProperty.call(TT, wT)
    }

    function eW(TT, wT) {
      const NT = Object.create(TT);
      return wT && Object.defineProperty(NT, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: wT
      }), NT
    }

    function LW(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!UN(TT)) return;
      const dT = TT.trim();
      return dT ? (NT ? function(TT, wT) {
        return function(TT) {
          return TT.length >= 10240 && (Lr.test(TT) || function(TT) {
            const wT = cr.exec(TT);
            if (!wT) return !1;
            let NT;
            try {
              NT = decodeURIComponent(TT.slice(wT[0].length))
            } catch (TT) {
              return !1
            }
            return Kr.test(NT.replace(/[\r\n]/g, ""))
          }(TT) || ir.test(TT) && Er.test(TT))
        }(TT) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(TT, wT, NT) {
          const dT = 4 * NT.maxStringLength;
          if (TT.length > dT) {
            const yT = wT(TT.slice(0, function(TT, wT) {
              let NT = wT;
              for (; NT > 0 && !zr.test(TT[NT - 1]);) NT--;
              return NT
            }(TT, dT)));
            if (yT.length >= 2 * NT.maxStringLength) return yT + NT.truncationSuffix
          }
          return wT(TT)
        }(TT, (TT => function(TT) {
          return Vx(TT, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(TT) {
          let wT = TT.replace(Or, " ");
          return wT = wT.replace(Cr, er), wT = wT.replace(Zr, er), wT = wT.replace(Ir, `$1${er}`), wT = wT.replace(Qr, Wx), wT = wT.replace(tr, er), wT = wT.replace(Tx, `$1${er}`), wT = wT.replace(wx, `$1${er}`), wT
        }(hx(TT)))), wT)
      }(dT, lW) : dT).slice(0, wT) : void 0
    }

    function EW(TT) {
      try {
        return fN(TT) && !0 === TT.isError
      } catch (TT) {
        return !1
      }
    }
    const iW = {
        featureFlags: class extends Cm {
          constructor(TT) {
            const wT = new Im(TT.config, TT._shouldDisableFlags());
            super(wT), this.name = fh, this._instance = TT, this._mutableConfigSource = wT
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(TT, wT) {
            this._mutableConfigSource.update(TT, wT), this._onConfigUpdated()
          }
        }
      },
      cW = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var TT;
            return !!(null === (TT = this._lazyLoadedSessionRecording) || void 0 === TT ? void 0 : TT.isStarted)
          }
          get status() {
            var TT, wT;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (TT = null === (wT = this._lazyLoadedSessionRecording) || void 0 === wT ? void 0 : wT.status) && void 0 !== TT ? TT : this._recordingStatus
          }
          constructor(TT) {
            if (this._instance = TT, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Wm, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var TT, wT;
                if (!(null == TN ? void 0 : TN.visibilityState) || "visible" === TN.visibilityState) return !0;
                const NT = null == tw || null === (TT = tw.performance) || void 0 === TT || null === (wT = TT.getEntriesByType) || void 0 === wT ? void 0 : wT.call(TT, "visibility-state");
                return !(null == NT ? void 0 : NT.length) || NT.some((TT => "visible" === TT.name))
              })(), this._onVisibilityChange = () => {
                var TT, wT;
                "visible" === (null == TN ? void 0 : TN.visibilityState) && (this._documentWasEverVisible = !0, null === (TT = this._lazyLoadedSessionRecording) || void 0 === TT || null === (wT = TT.setDocumentWasEverVisible) || void 0 === wT || wT.call(TT, !0))
              }, !this._instance.sessionManager) throw Fm.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == TN ? void 0 : TN.addEventListener) && tx(TN, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: TT = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var wT;
            this._sessionRecordingDisposed = !0, null == TN || null === (wT = TN.removeEventListener) || void 0 === wT || wT.call(TN, "visibilitychange", this._onVisibilityChange), TT ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var TT;
            const wT = !!(null === (TT = this._instance.get_property("$session_recording_remote_config")) || void 0 === TT ? void 0 : TT.enabled),
              NT = !this._config.disable_session_recording,
              dT = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return tw && wT && NT && !dT
          }
          startIfEnabledOrStop(TT) {
            var wT;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (wT = this._lazyLoadedSessionRecording) || void 0 === wT ? void 0 : wT.isStarted)) return;
            const NT = !XN(Object.assign) && !XN(Array.from);
            this._isRecordingEnabled && NT ? (this._lazyLoadAndStart(TT), Fm.info("starting")) : (this._recordingStatus = Wm, this.stopRecording())
          }
          _lazyLoadAndStart(TT) {
            var wT, NT;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Bm), (null == GN || null === (wT = GN.__PosthogExtensions__) || void 0 === wT || null === (wT = wT.rrweb) || void 0 === wT ? void 0 : wT.record) && (null === (NT = GN.__PosthogExtensions__) || void 0 === NT ? void 0 : NT.initSessionRecording)) this._onScriptLoaded(TT);
              else {
                var dT, yT;
                const wT = this._instance.sessionManager;
                null === (dT = GN.__PosthogExtensions__) || void 0 === dT || null === (yT = dT.loadExternalDependency) || void 0 === yT || yT.call(dT, this._instance, this._scriptName, (NT => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === wT) return NT ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Fm.error("could not load recorder", NT)) : void this._onScriptLoaded(TT);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var TT, wT;
            null === (TT = this._persistFlagsOnSessionListener) || void 0 === TT || TT.call(this), this._persistFlagsOnSessionListener = void 0, null === (wT = this._lazyLoadedSessionRecording) || void 0 === wT || wT.stop()
          }
          _discardRecording() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var wT, NT;
            null === (wT = this._persistFlagsOnSessionListener) || void 0 === wT || wT.call(this), this._persistFlagsOnSessionListener = void 0, null === (NT = this._lazyLoadedSessionRecording) || void 0 === NT || NT.discard({
              discardProducerEvents: TT
            })
          }
          _resetSampling() {
            var TT, wT;
            null === (TT = this._persistence) || void 0 === TT || TT.unregister("$session_is_sampled"), null === (wT = this._persistence) || void 0 === wT || wT.unregister("$replay_sample_rate")
          }
          _validateSampleRate(TT, wT) {
            if (gN(TT)) return null;
            const NT = eN(TT) ? TT : parseFloat(TT);
            return "number" != typeof(dT = NT) || !Number.isFinite(dT) || 0 > dT || dT > 1 ? (Fm.warn(`${wT} must be between 0 and 1. Ignoring invalid value:`, TT), null) : NT;
            var dT
          }
          _persistRemoteConfig(TT) {
            if (this._persistence) {
              var wT, NT;
              const dT = this._persistence,
                yT = () => {
                  var wT;
                  const NT = !1 === TT.sessionRecording ? void 0 : TT.sessionRecording,
                    yT = this._validateSampleRate(null === (wT = this._config.session_recording) || void 0 === wT ? void 0 : wT.sampleRate, "session_recording.sampleRate"),
                    rT = this._validateSampleRate(null == NT ? void 0 : NT.sampleRate, "remote config sampleRate"),
                    xT = null != yT ? yT : rT;
                  gN(xT) && this._resetSampling();
                  const YT = null == NT ? void 0 : NT.minimumDurationMilliseconds;
                  dT.register({
                    [vT]: uy(uy({
                      cache_timestamp: Date.now(),
                      enabled: !!NT
                    }, NT), {}, {
                      networkPayloadCapture: uy({
                        capturePerformance: TT.capturePerformance
                      }, null == NT ? void 0 : NT.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == NT ? void 0 : NT.recordCanvas,
                        fps: null == NT ? void 0 : NT.canvasFps,
                        quality: null == NT ? void 0 : NT.canvasQuality
                      },
                      sampleRate: xT,
                      minimumDurationMilliseconds: XN(YT) ? null : YT,
                      endpoint: null == NT ? void 0 : NT.endpoint,
                      triggerMatchType: null == NT ? void 0 : NT.triggerMatchType,
                      masking: null == NT ? void 0 : NT.masking,
                      urlTriggers: null == NT ? void 0 : NT.urlTriggers,
                      version: null == NT ? void 0 : NT.version,
                      triggerGroups: null == NT ? void 0 : NT.triggerGroups
                    })
                  })
                };
              yT(), null === (wT = this._persistFlagsOnSessionListener) || void 0 === wT || wT.call(this), this._persistFlagsOnSessionListener = null === (NT = this._instance.sessionManager) || void 0 === NT ? void 0 : NT.onSessionId(yT)
            }
          }
          onRemoteConfig(TT) {
            const wT = TT.ok ? TT.config : void 0;
            return wT && "sessionRecording" in wT ? !1 === wT.sessionRecording ? (this._persistRemoteConfig(wT), void this._discardRecording()) : (this._persistRemoteConfig(wT), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Lw]: !0
            }), Fm.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var NT;
            (null === (NT = this._lazyLoadedSessionRecording) || void 0 === NT ? void 0 : NT.log) ? this._lazyLoadedSessionRecording.log(TT, wT): Fm.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var TT, wT;
            const NT = null === (TT = this._instance) || void 0 === TT || null === (TT = TT.persistence) || void 0 === TT ? void 0 : TT.get_property(vT);
            return (null == NT || null === (wT = NT.scriptConfig) || void 0 === wT ? void 0 : wT.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const TT = this._instance.get_property(vT);
            if (!TT) return !1;
            let wT;
            try {
              wT = "object" == typeof TT ? TT : JSON.parse(TT)
            } catch (TT) {
              return Fm.warn("persisted remote config for session recording is invalid and will be ignored", TT), !1
            }
            return !gN(wT.cache_timestamp) && 36e5 >= Date.now() - wT.cache_timestamp
          }
          _onScriptLoaded(TT) {
            var wT, NT, dT;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (wT = GN.__PosthogExtensions__) || void 0 === wT ? void 0 : wT.initSessionRecording)) return Fm.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [ew]: !0
              });
              var yT;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (yT = GN.__PosthogExtensions__) || void 0 === yT ? void 0 : yT.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Fm.info("persisted remote config is stale, requesting fresh config before starting"), void new po(this._instance).load()
              }
              this._recordingStatus = Bm, null === (NT = (dT = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === NT || NT.call(dT, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(TT)
            } else this._recordingStatus = Wm
          }
          onRRwebEmit(TT) {
            var wT, NT;
            null === (wT = this._lazyLoadedSessionRecording) || void 0 === wT || null === (NT = wT.onRRwebEmit) || void 0 === NT || NT.call(wT, TT)
          }
          overrideLinkedFlag() {
            var TT, wT;
            this._lazyLoadedSessionRecording || null === (wT = this._persistence) || void 0 === wT || wT.register({
              $replay_override_linked_flag: !0
            }), null === (TT = this._lazyLoadedSessionRecording) || void 0 === TT || TT.overrideLinkedFlag()
          }
          overrideSampling() {
            var TT, wT;
            this._lazyLoadedSessionRecording || null === (wT = this._persistence) || void 0 === wT || wT.register({
              $replay_override_sampling: !0
            }), null === (TT = this._lazyLoadedSessionRecording) || void 0 === TT || TT.overrideSampling()
          }
          overrideTrigger(TT) {
            var wT, NT;
            this._lazyLoadedSessionRecording || null === (NT = this._persistence) || void 0 === NT || NT.register({
              ["url" === TT ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (wT = this._lazyLoadedSessionRecording) || void 0 === wT || wT.overrideTrigger(TT)
          }
          get sdkDebugProperties() {
            var TT;
            const wT = {};
            for (const dT of Rm) {
              var NT;
              const TT = null === (NT = this._instance.sessionPersistence) || void 0 === NT ? void 0 : NT.get_property(dT);
              XN(TT) || (wT[dT] = TT)
            }
            return uy(uy({}, wT), (null === (TT = this._lazyLoadedSessionRecording) || void 0 === TT ? void 0 : TT.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(TT, wT) {
            var NT;
            return !!(null === (NT = this._lazyLoadedSessionRecording) || void 0 === NT ? void 0 : NT.tryAddCustomEvent(TT, wT))
          }
          flushBeforeIdentityReset() {
            var TT, wT;
            null === (TT = this._lazyLoadedSessionRecording) || void 0 === TT || null === (wT = TT.flushBeforeIdentityReset) || void 0 === wT || wT.call(TT)
          }
        }
      },
      KW = {
        autocapture: class extends wm {
          constructor(TT) {
            super(new Nm(TT)), this.instance = TT
          }
        },
        historyAutocapture: class {
          constructor(TT) {
            this._isFlushingPageview = !1, this._instance = TT, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const TT = this._getCaptureOptions();
            return !!(TT.path || TT.search || this._shouldCaptureHashChanges(TT))
          }
          startIfEnabled() {
            this.isEnabled && (zx.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, zx.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            tw && tw.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(TT) {
            var wT;
            if (!tw || (null === (wT = tw.history[TT]) || void 0 === wT ? void 0 : wT.__posthog_wrapped__)) return;
            const NT = this;
            xm(tw.history, TT, (wT => function(dT, yT, rT) {
              var xT;
              NT._isUrlChanging(rT) && NT._flushPendingPageview(), wT.call(this, dT, yT, rT), NT._capturePageview(TT, !NT._isFlushingPageview && "popstate" !== (null == tw || null === (xT = tw.event) || void 0 === xT ? void 0 : xT.type))
            }))
          }
          _getCurrentLocation() {
            const TT = null == tw ? void 0 : tw.location;
            if (null == TT ? void 0 : TT.pathname) return {
              pathname: TT.pathname,
              search: TT.search,
              hash: TT.hash
            }
          }
          _getCaptureOptions() {
            const TT = this._instance.config.capture_pageview;
            return "history_change" === TT ? {
              path: !0
            } : fN(TT) ? TT : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(TT) {
            const wT = this._getCaptureOptions(),
              NT = this._lastLocation;
            return !(!NT || !(wT.path && TT.pathname !== NT.pathname || wT.search && TT.search !== NT.search || this._shouldCaptureHashChanges(wT) && TT.hash !== NT.hash))
          }
          _capturePageview(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              wT || this._flushPendingPageview();
              const NT = this._getCurrentLocation();
              if (!NT) return;
              if (this._hasLocationChanged(NT)) {
                const NT = () => this._instance.capture(Ow, {
                  navigation_type: TT
                });
                wT ? (this._pendingPageview = NT, Promise.resolve().then((() => this._flushPendingPageview()))) : NT()
              }
              this._lastLocation = NT
            } catch (wT) {
              zx.error(`Error capturing ${TT} pageview`, wT)
            }
          }
          _isUrlChanging(TT) {
            var wT, NT;
            return !(gN(TT) || !tw) && (null === (wT = sG(String(TT))) || void 0 === wT ? void 0 : wT.href) !== (null === (NT = tw.location) || void 0 === NT ? void 0 : NT.href)
          }
          _flushPendingPageview() {
            const TT = this._pendingPageview;
            if (TT) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                TT()
              } catch (TT) {
                zx.error("Error capturing deferred pageview", TT)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const TT = () => {
              this._capturePageview("popstate")
            };
            tx(tw, "popstate", TT), this._popstateListener = () => {
              tw && tw.removeEventListener("popstate", TT)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const TT = () => {
              this._capturePageview("hashchange")
            };
            tx(tw, "hashchange", TT), this._hashchangeListener = () => {
              tw && tw.removeEventListener("hashchange", TT)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(TT) {
            var wT;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = TT, this._enabledServerSide = !!(null === (wT = this.instance.persistence) || void 0 === wT ? void 0 : wT.props[KT]), this.rageclicks = new Ih(TT.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let TT = 5e3;
            return fN(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (TT = this._config.capture_heatmaps.flush_interval_milliseconds), TT
          }
          get isEnabled() {
            return gN(this._config.capture_heatmaps) ? gN(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Sm.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var TT;
              clearInterval(null !== (TT = this._flushInterval) && void 0 !== TT ? TT : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(TT) {
            if (!TT.ok) return;
            const wT = TT.config;
            if (!("heatmaps" in wT)) return;
            const NT = !!wT.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [KT]: NT
            }), this._enabledServerSide = NT, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const TT = this._buffer;
            return this._buffer = void 0, TT
          }
          _onDeadClick(TT) {
            Am(TT.originalEvent) && this._onClick(TT.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == TN ? void 0 : TN.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            tw && TN && (this._flushHandler = this._flush.bind(this), tx(tw, Jw, this._flushHandler), this._onClickHandler = TT => this._onClick(TT || (null == tw ? void 0 : tw.event)), tx(TN, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = TT => this._onMouseMove(TT || (null == tw ? void 0 : tw.event)), tx(TN, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new kG(this.instance, uG, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), tx(TN, uT, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var TT;
            tw && TN && (this._flushHandler && tw.removeEventListener(Jw, this._flushHandler), this._onClickHandler && TN.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && TN.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && TN.removeEventListener(uT, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (TT = this._deadClicksCapture) || void 0 === TT || TT.stop(), this._initialized = !1)
          }
          _getProperties(TT, wT) {
            const NT = this.instance.scrollManager.scrollY(),
              dT = this.instance.scrollManager.scrollX(),
              yT = this.instance.scrollManager.scrollElement(),
              rT = function(TT, wT, NT) {
                let dT = TT;
                for (; dT && LY(dT) && !EY(dT, "body");) {
                  if (dT === NT) return !1;
                  let YT;
                  try {
                    var yT, rT, xT;
                    YT = null === (yT = null !== (rT = null === (xT = dT.ownerDocument) || void 0 === xT ? void 0 : xT.defaultView) && void 0 !== rT ? rT : tw) || void 0 === yT ? void 0 : yT.getComputedStyle(dT).position
                  } catch (TT) {
                    return !1
                  }
                  if (WN(wT, YT)) return !0;
                  dT = vY(dT)
                }
                return !1
              }(sY(TT), ["fixed", "sticky"], yT);
            return {
              x: TT.clientX + (rT ? 0 : dT),
              y: TT.clientY + (rT ? 0 : NT),
              target_fixed: rT,
              type: wT
            }
          }
          _onClick(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var NT;
            if (eY(TT.target) || !Am(TT)) return;
            const dT = this._getProperties(TT, wT);
            (null === (NT = this.rageclicks) || void 0 === NT ? void 0 : NT.isRageClick(TT.clientX, TT.clientY, (new Date).getTime())) && dG(sY(TT), this.instance.config.rageclick) && this._capture(uy(uy({}, dT), {}, {
              type: "rageclick"
            })), this._capture(dT)
          }
          _onMouseMove(TT) {
            !eY(TT.target) && Am(TT) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(TT, "mousemove"))
            }), 500))
          }
          _capture(TT) {
            if (!tw) return;
            const wT = this._config.disable_capture_url_hashes ? Wy(tw.location.href) : tw.location.href,
              NT = this._config.custom_personal_data_properties,
              dT = this._config.mask_personal_data_properties ? [...vG, ...NT || []] : [],
              yT = pG(wT, dT, OG);
            this._buffer = this._buffer || {}, this._buffer[yT] || (this._buffer[yT] = []), this._buffer[yT].push(TT)
          }
          _flush() {
            this._buffer && !kN(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: kG,
        webVitalsAutocapture: class {
          constructor(TT) {
            var wT;
            this._instance = TT, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", uy({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((TT, wT) => uy(uy({}, TT), {}, {
                [`$web_vitals_${wT.name}_event`]: uy({}, wT),
                [`$web_vitals_${wT.name}_value`]: wT.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = TT => {
              var wT;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, gN(null == TT ? void 0 : TT.name) || gN(null == TT ? void 0 : TT.value)) return void Gm.error("Invalid metric received", TT);
              const NT = "string" == typeof TT.navigationURL ? TT.navigationURL : void 0,
                dT = this._maskedURL(NT);
              if (XN(dT)) return;
              const yT = eN(TT.navigationId) || "string" == typeof TT.navigationId ? `navigation:${TT.navigationId}` : `url:${dT}`;
              if (this._maxAllowedValue && TT.value >= this._maxAllowedValue) return void Gm.error("Ignoring metric with value >= " + this._maxAllowedValue, TT);
              this._buffer.navigationKey !== yT && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), XN(this._buffer.navigationKey) && (this._buffer.navigationKey = yT, this._buffer.url = dT), this._buffer.firstMetricTimestamp = XN(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const rT = null === (wT = this._instance.sessionManager) || void 0 === wT ? void 0 : wT.checkAndGetSessionAndWindowId(!0),
                xT = uy(uy(uy({}, TT), NT ? {
                  navigationURL: dT
                } : {}), {}, {
                  $current_url: dT,
                  timestamp: Date.now()
                });
              if (delete xT.entries, fN(TT.attribution) && this.attributionMetrics.indexOf(TT.name) > -1) {
                const wT = {};
                for (const NT of mm) {
                  const dT = "url" === NT && "string" == typeof TT.attribution[NT] ? this._maskedURL(TT.attribution[NT]) : TT.attribution[NT];
                  XN(dT) || (wT[NT] = dT)
                }
                xT.attribution = wT
              } else delete xT.attribution;
              XN(rT) || (xT.$session_id = rT.sessionId, xT.$window_id = rT.windowId), this._buffer.metrics.push(xT), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let TT, wT, NT, dT, yT = !1;
              const rT = GN.__PosthogExtensions__,
                xT = null == rT ? void 0 : rT.postHogWebVitalsCallbacksByFlavor,
                YT = (null == xT ? void 0 : xT[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && XN(xT) ? null == rT ? void 0 : rT.postHogWebVitalsCallbacks : void 0);
              if (!XN(YT)) {
                const rT = YT.withoutAttribution,
                  xT = this.attributionMetrics;
                yT = !XN(rT), TT = xT.indexOf("LCP") > -1 ? YT.onLCP : (null == rT ? void 0 : rT.onLCP) || YT.onLCP, wT = xT.indexOf("CLS") > -1 ? YT.onCLS : (null == rT ? void 0 : rT.onCLS) || YT.onCLS, NT = xT.indexOf("FCP") > -1 ? YT.onFCP : (null == rT ? void 0 : rT.onFCP) || YT.onFCP, dT = xT.indexOf("INP") > -1 ? YT.onINP : (null == rT ? void 0 : rT.onINP) || YT.onINP
              }
              if (!(TT && wT && NT && dT)) return void Gm.error("web vitals callbacks not loaded - not starting");
              const GT = {
                  reportSoftNavs: this.useSoftNavs
                },
                oT = yT && this.attributionMetrics.indexOf("INP") > -1 ? uy(uy({}, GT), {}, {
                  includeProcessedEventEntries: !1
                }) : GT;
              this.allowedMetrics.indexOf("LCP") > -1 && TT(this._addToBuffer.bind(this), GT), this.allowedMetrics.indexOf("CLS") > -1 && wT(this._addToBuffer.bind(this), GT), this.allowedMetrics.indexOf("FCP") > -1 && NT(this._addToBuffer.bind(this), GT), this.allowedMetrics.indexOf("INP") > -1 && dT(this._addToBuffer.bind(this), oT), this._initialized = !0
            }, this._enabledServerSide = !!(null === (wT = this._instance.persistence) || void 0 === wT ? void 0 : wT.props[zT]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var TT, wT;
            const NT = fN(this._perfConfig) ? null === (TT = this._perfConfig) || void 0 === TT ? void 0 : TT.web_vitals_allowed_metrics : void 0;
            return gN(NT) ? (null === (wT = this._instance.persistence) || void 0 === wT ? void 0 : wT.props.$web_vitals_allowed_metrics) || Vm : NT
          }
          get flushToCaptureTimeoutMs() {
            return (fN(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const TT = fN(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return EN(TT) ? TT ? Vm : [] : MN(TT) ? TT : hm
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const TT = fN(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != TT && TT
          }
          get _maxAllowedValue() {
            const TT = fN(this._perfConfig) && eN(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : om;
            return TT > 0 && 6e4 >= TT ? om : TT
          }
          get isEnabled() {
            const TT = null == wN ? void 0 : wN.protocol;
            if ("http:" !== TT && "https:" !== TT) return Gm.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const wT = fN(this._perfConfig) ? this._perfConfig.web_vitals : EN(this._perfConfig) ? this._perfConfig : void 0;
            return EN(wT) ? wT : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Gm.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(TT) {
            if (!TT.ok) return;
            const wT = TT.config;
            if (!("capturePerformance" in wT)) return;
            const NT = fN(wT.capturePerformance) && !!wT.capturePerformance.web_vitals,
              dT = fN(wT.capturePerformance) ? wT.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [zT]: NT
            }), this._instance.persistence.register({
              [nT]: dT
            })), this._enabledServerSide = NT, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(TT) {
            var wT;
            const NT = GN.__PosthogExtensions__,
              dT = this._callbackFlavor,
              yT = null == NT ? void 0 : NT.postHogWebVitalsCallbacksByFlavor;
            (null == yT ? void 0 : yT[dT]) || "web-vitals" === dT && XN(yT) && (null == NT ? void 0 : NT.postHogWebVitalsCallbacks) ? TT() : null == NT || null === (wT = NT.loadExternalDependency) || void 0 === wT || wT.call(NT, this._instance, dT, (wT => {
              wT ? Gm.error("failed to load script", wT) : TT()
            }))
          }
          _maskedURL(TT) {
            const wT = TT || (null == tw ? void 0 : tw.location.href);
            if (!wT) return void Gm.error("Could not determine current URL");
            const NT = this._instance.config.disable_capture_url_hashes ? Wy(wT) : wT,
              dT = this._instance.config.custom_personal_data_properties,
              yT = this._instance.config.mask_personal_data_properties ? [...vG, ...dT || []] : [];
            return pG(NT, yT, OG)
          }
        }
      },
      jW = {
        exceptionObserver: class {
          constructor(TT) {
            var wT;
            this._startCapturing = () => {
              var TT;
              if (!tw || !this.isEnabled || !(null === (TT = GN.__PosthogExtensions__) || void 0 === TT ? void 0 : TT.errorWrappingFunctions)) return;
              const wT = GN.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                NT = GN.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                dT = GN.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = wT(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = NT(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = dT(this.captureException.bind(this)))
              } catch (TT) {
                dm.error("failed to start", TT), this._stopCapturing()
              }
            }, this._instance = TT, this._remoteEnabled = !!(null === (wT = this._instance.persistence) || void 0 === wT ? void 0 : wT.props[jT]), this._rateLimiter = new IN(uy(uy({}, function() {
              let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var wT, NT, dT, yT;
              return {
                refillRate: null !== (wT = null !== (NT = TT.exceptionRateLimiterRefillRate) && void 0 !== NT ? NT : TT.__exceptionRateLimiterRefillRate) && void 0 !== wT ? wT : 1,
                bucketSize: null !== (dT = null !== (yT = TT.exceptionRateLimiterBucketSize) && void 0 !== yT ? yT : TT.__exceptionRateLimiterBucketSize) && void 0 !== dT ? dT : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: dm
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const TT = this._instance.config.capture_exceptions;
            let wT = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return fN(TT) ? wT = uy(uy({}, wT), TT) : (XN(TT) ? this._remoteEnabled : TT) && (wT = uy(uy({}, wT), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), wT
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (dm.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(TT) {
            var wT, NT, dT;
            (null === (wT = GN.__PosthogExtensions__) || void 0 === wT ? void 0 : wT.errorWrappingFunctions) ? TT(): null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (dT = NT.loadExternalDependency) || void 0 === dT || dT.call(NT, this._instance, "exception-autocapture", (wT => {
              if (wT) return dm.error("failed to load script", wT);
              TT()
            }))
          }
          _stopCapturing() {
            var TT, wT, NT;
            null === (TT = this._unwrapOnError) || void 0 === TT || TT.call(this), this._unwrapOnError = void 0, null === (wT = this._unwrapUnhandledRejection) || void 0 === wT || wT.call(this), this._unwrapUnhandledRejection = void 0, null === (NT = this._unwrapConsoleError) || void 0 === NT || NT.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(TT) {
            if (!TT.ok) return;
            const wT = TT.config;
            "autocaptureExceptions" in wT && (this._remoteEnabled = !!wT.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [jT]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(TT) {
            try {
              var wT, NT, dT;
              const yT = null !== (wT = null == TT || null === (NT = TT.$exception_list) || void 0 === NT || null === (NT = NT[0]) || void 0 === NT ? void 0 : NT.type) && void 0 !== wT ? wT : "Exception";
              if (this._rateLimiter.consumeRateLimit(yT)) return void dm.info("Skipping exception capture because of client rate limiting.", {
                exception: yT
              });
              null === (dT = this._instance.exceptions) || void 0 === dT || dT.sendExceptionEvent(TT)
            } catch (TT) {}
          }
        },
        exceptions: class {
          constructor(TT) {
            var wT, NT;
            this._suppressionRules = [], this._errorPropertiesBuilder = new gy([new ty, new Yr, new Hy, new Qy, new rr, new yr, new wr, new xr], function(TT) {
              for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
              return function(wT) {
                let dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const yT = [],
                  rT = wT.split("\n"),
                  xT = Math.min(rT.length, dT + 1e3),
                  YT = [];
                for (let VT = dT; xT > VT; VT++) {
                  const wT = rT[VT];
                  if (wT.length > 1024) continue;
                  const dT = py.test(wT) ? wT.replace(py, "$1") : wT;
                  if (!dT.match(/\S*Error: /)) {
                    for (const wT of NT) {
                      const NT = wT(dT, TT);
                      if (NT) {
                        yT.push(NT);
                        const TT = vy(yT);
                        if (TT) {
                          for (let wT = YT.length - 1; wT >= 0; wT--) {
                            const NT = YT[wT];
                            if (TT.start >= NT.start + NT.length) break;
                            YT.pop()
                          }
                          YT.push(TT)
                        }
                        break
                      }
                    }
                    if (Zy(yT, YT) >= 50) break
                  }
                }
                const GT = [...YT].sort(((TT, wT) => wT.start - TT.start)),
                  oT = GT[GT.length - 1];
                if (oT) {
                  const TT = Oy(yT, oT);
                  yT.splice(oT.start - TT, TT);
                  for (const wT of GT) wT.start -= TT
                }
                for (const TT of GT) Jy(yT, TT);
                return YT.some((TT => 0 === TT.start && yT.length === TT.length)) && function(TT) {
                    const wT = TT.map((TT => `${TT.function}|${TT.filename}|${TT.lineno}|${TT.colno}|${TT.module}`));
                    let NT = 0;
                    for (let dT = 1; wT.length > dT; dT++) Iy(wT, dT, NT) && (NT = dT);
                    TT.push(...TT.splice(0, NT))
                  }(yT),
                  function(TT) {
                    if (!TT.length) return [];
                    const wT = Array.from(TT);
                    return wT.reverse(), wT.slice(0, 50).map((TT => {
                      return uy(uy({}, TT), {}, {
                        filename: TT.filename || (NT = wT, NT[NT.length - 1] || {}).filename,
                        function: TT.function || "?"
                      });
                      var NT
                    }))
                  }(yT)
              }
            }("web:javascript", qy, ay)), this._instance = TT, this._suppressionRules = null !== (wT = null === (NT = this._instance.persistence) || void 0 === NT ? void 0 : NT.get_property("$error_tracking_suppression_rules")) && void 0 !== wT ? wT : [], this._exceptionStepsConfig = mr(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Wr(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = mr(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(TT) {
            var wT, NT, dT;
            if (!TT.ok) return;
            const yT = TT.config;
            if (!("errorTracking" in yT)) return;
            const rT = null !== (wT = null === (NT = yT.errorTracking) || void 0 === NT ? void 0 : NT.suppressionRules) && void 0 !== wT ? wT : [],
              xT = null === (dT = yT.errorTracking) || void 0 === dT ? void 0 : dT.captureExtensionExceptions;
            this._suppressionRules = rT, this._instance.persistence && this._instance.persistence.register({
              [PT]: this._suppressionRules,
              [qT]: xT
            })
          }
          get _captureExtensionExceptions() {
            var TT;
            const wT = !!this._instance.get_property(qT),
              NT = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (TT = null != NT ? NT : wT) && void 0 !== TT && TT
          }
          buildProperties(TT, wT) {
            return this._errorPropertiesBuilder.buildFromUnknown(TT, {
              syntheticException: null == wT ? void 0 : wT.syntheticException,
              mechanism: {
                handled: null == wT ? void 0 : wT.handled
              }
            })
          }
          addExceptionStep(TT, wT) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!UN(TT) || 0 === TT.trim().length) return void Qm.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: NT,
                droppedKeys: dT
              } = function(TT) {
                if (!TT) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const wT = [];
                return {
                  sanitizedProperties: Object.keys(TT).reduce(((NT, dT) => Vr.has(dT) ? (wT.push(dT), NT) : (NT[dT] = TT[dT], NT)), {}),
                  droppedKeys: wT
                }
              }(this._coerceExceptionStepProperties(wT));
              dT.length > 0 && Qm.warn("Ignoring reserved exception step fields", {
                droppedKeys: dT
              }), this._exceptionStepsBuffer.add(uy({
                [Gr]: TT,
                [or]: (new Date).toISOString()
              }, NT))
            } catch (TT) {
              Qm.error("Failed to add exception step. Ignoring breadcrumb.", TT)
            }
          }
          sendExceptionEvent(TT) {
            try {
              const wT = TT.$exception_list;
              if (this._isExceptionList(wT)) {
                if (this._matchesSuppressionRule(wT)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Qm.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(wT)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Qm.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(wT)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Qm.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(wT)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Qm.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const NT = this._exceptionStepsConfig.enabled && gN(TT.$exception_steps) ? this._addBufferedExceptionSteps(TT) : TT,
                dT = function() {
                  if ("u" > typeof process) {
                    var TT;
                    const wT = null === (TT = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === TT ? void 0 : TT.trim();
                    if (wT) return wT
                  }
                  const wT = globalThis._posthogReleaseId;
                  return "string" == typeof wT && wT.length > 0 ? wT : void 0
                }();
              dT && (NT.$release_id = dT);
              try {
                const TT = this._instance.capture("$exception", NT, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return TT && this._exceptionStepsBuffer.clear(), TT
              } catch (TT) {
                return tm(TT) || Qm.error("Failed to capture exception event. Dropping this exception.", TT), void this._exceptionStepsBuffer.clear()
              }
            } catch (TT) {
              return void(tm(TT) || Qm.error("Failed to process exception event. Ignoring this exception.", TT))
            }
          }
          _addBufferedExceptionSteps(TT) {
            try {
              const wT = this._exceptionStepsBuffer.getAttachable();
              return 0 === wT.length ? TT : uy(uy({}, TT), {}, {
                $exception_steps: wT
              })
            } catch (yT) {
              return Qm.error("Failed to read buffered exception steps. Capturing exception without steps.", yT), TT
            }
          }
          _addDroppedExceptionStep(TT) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Gr]: TT,
              [or]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(TT) {
            return fN(TT) ? uy({}, TT) : {}
          }
          _getExceptionStepsConfig() {
            var TT, wT;
            return null !== (TT = null === (wT = this._instance.config.error_tracking) || void 0 === wT ? void 0 : wT.exception_steps) && void 0 !== TT ? TT : {}
          }
          _matchesSuppressionRule(TT) {
            if (0 === TT.length) return !1;
            try {
              const wT = TT.reduce(((TT, wT) => {
                let {
                  type: NT,
                  value: dT
                } = wT;
                return UN(NT) && NT.length > 0 && TT.$exception_types.push(NT), UN(dT) && dT.length > 0 && TT.$exception_values.push(dT), TT
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((TT => {
                const NT = TT.values.map((TT => {
                  const NT = xh[TT.operator],
                    dT = wT[TT.key];
                  if (!NT || !dT) return !1;
                  const yT = MN(TT.value) ? TT.value : [TT.value];
                  return yT.length > 0 && NT(yT, dT)
                }));
                return "OR" === TT.type ? NT.some(Boolean) : NT.every(Boolean)
              }))
            } catch (TT) {
              return Qm.warn("Failed to evaluate suppression rules. Capturing the exception.", TT), !1
            }
          }
          _isExtensionException(TT) {
            const wT = TT.flatMap((TT => {
                var wT, NT;
                return null !== (wT = null === (NT = TT.stacktrace) || void 0 === NT ? void 0 : NT.frames) && void 0 !== wT ? wT : []
              })),
              NT = wT.filter((TT => {
                let {
                  filename: wT
                } = TT;
                return !!wT && wW.some((TT => wT.startsWith(TT)))
              }));
            return 0 !== NT.length && (!NT.every((TT => {
              let {
                filename: wT
              } = TT;
              return !!wT && wT.startsWith(Hm)
            })) || TT.some((TT => {
              let {
                type: wT,
                value: NT
              } = TT;
              return "NoResponse" === wT || UN(NT) && TW.some((TT => {
                let {
                  value: wT,
                  exact: dT
                } = TT;
                return dT ? NT === wT : NT.includes(wT)
              }))
            })) && !wT.some((TT => {
              let {
                in_app: wT,
                filename: NT
              } = TT;
              return wT && !(null == NT ? void 0 : NT.startsWith(Hm))
            })))
          }
          _isInjectedBrowserScriptException(TT) {
            return TT.some((TT => {
              let {
                value: wT
              } = TT;
              return UN(wT) && NW.some((TT => wT.includes(TT)))
            }))
          }
          _isPostHogException(TT) {
            if (TT.length > 0) {
              var wT, NT, dT, yT;
              const rT = null !== (wT = null === (NT = TT[0].stacktrace) || void 0 === NT ? void 0 : NT.frames) && void 0 !== wT ? wT : [],
                xT = rT[rT.length - 1];
              return null !== (dT = null == xT || null === (yT = xT.filename) || void 0 === yT ? void 0 : yT.includes("posthog.com/static")) && void 0 !== dT && dT
            }
            return !1
          }
          _isExceptionList(TT) {
            return !gN(TT) && MN(TT)
          }
        }
      },
      PW = uy({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(TT) {
            this._productTourManager = null, this._cachedTours = null, this._instance = TT
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(TT) {
            if (!TT.ok) return;
            const wT = TT.config;
            if ("productTours" in wT) {
              var NT, dT;
              if (this._persistence && this._persistence.register({
                  [aT]: !!wT.productTours
                }), !Mm(this._instance)) return !this._productTourManager && gN(null === (NT = this._persistence) || void 0 === NT ? void 0 : NT.props.ph_product_tours) || Dm.info("product tours disabled; stopping and clearing cached tours"), null === (dT = this._productTourManager) || void 0 === dT || dT.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Mm(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(TT) {
            var wT, NT, dT;
            (null === (wT = GN.__PosthogExtensions__) || void 0 === wT ? void 0 : wT.generateProductTours) ? TT(): null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (dT = NT.loadExternalDependency) || void 0 === dT || dT.call(NT, this._instance, "product-tours", (wT => {
              wT ? Dm.error("Could not load product tours script", wT) : TT()
            }))
          }
          _startProductTours() {
            var TT;
            !this._productTourManager && (null === (TT = GN.__PosthogExtensions__) || void 0 === TT ? void 0 : TT.generateProductTours) && (this._productTourManager = GN.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (MN(this._cachedTours) && !wT) return void TT(this._cachedTours, {
              isLoaded: !0
            });
            const NT = this._persistence;
            if (NT) {
              const dT = NT.props[hw];
              if (MN(dT) && !wT) return this._cachedTours = dT, void TT(dT, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: wT => {
                if (!Mm(this._instance)) return void TT([], {
                  isLoaded: !0
                });
                const dT = wT.statusCode;
                if (200 !== dT || !wT.json) {
                  const NT = `Product Tours API could not be loaded, status: ${dT}`;
                  return 0 === dT ? wT.error || Dm.warn(NT) : Dm.error(NT), void TT([], {
                    isLoaded: !1,
                    error: NT
                  })
                }
                const yT = MN(wT.json.product_tours) ? wT.json.product_tours : [];
                this._cachedTours = yT, NT && NT.register({
                  [hw]: yT
                }), TT(yT, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(TT) {
            gN(this._productTourManager) ? TT([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(TT)
          }
          showProductTour(TT) {
            var wT;
            null === (wT = this._productTourManager) || void 0 === wT || wT.showTourById(TT)
          }
          previewTour(TT) {
            this._productTourManager ? this._productTourManager.previewTour(TT) : this._loadScript((() => {
              var wT;
              this._startProductTours(), null === (wT = this._productTourManager) || void 0 === wT || wT.previewTour(TT)
            }))
          }
          dismissProductTour() {
            var TT;
            null === (TT = this._productTourManager) || void 0 === TT || TT.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var TT;
            null === (TT = this._productTourManager) || void 0 === TT || TT.nextStep()
          }
          previousStep() {
            var TT;
            null === (TT = this._productTourManager) || void 0 === TT || TT.previousStep()
          }
          clearCache() {
            var TT;
            this._cachedTours = null, null === (TT = this._persistence) || void 0 === TT || TT.unregister("ph_product_tours")
          }
          resetTour(TT) {
            var wT;
            null === (wT = this._productTourManager) || void 0 === wT || wT.resetTour(TT)
          }
          resetAllTours() {
            var TT;
            null === (TT = this._productTourManager) || void 0 === TT || TT.resetAllTours()
          }
          cancelPendingTour(TT) {
            var wT;
            null === (wT = this._productTourManager) || void 0 === wT || wT.cancelPendingTour(TT)
          }
        }
      }, iW),
      qW = {
        siteApps: class {
          constructor(TT) {
            this._instance = TT, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(TT, wT) {
            if (!wT) return;
            const NT = this.globalsForEvent(wT);
            this._bufferedInvocations.push(NT), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var TT;
            return null === (TT = GN._POSTHOG_REMOTE_CONFIG) || void 0 === TT || null === (TT = TT[this._instance.config.token]) || void 0 === TT ? void 0 : TT.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const TT = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                TT(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(TT) {
            var wT, NT, dT, yT, rT, xT, YT;
            if (!TT) throw new Error("Event payload is required");
            const GT = {},
              oT = this._instance.get_property("$groups") || [],
              VT = this._instance.get_property("$stored_group_properties") || {};
            for (const [WT, BT] of Object.entries(VT)) GT[WT] = {
              id: oT[WT],
              type: WT,
              properties: BT
            };
            const {
              $set_once: hT,
              $set: mT
            } = TT;
            return {
              event: uy(uy({}, gr(TT, um)), {}, {
                properties: uy(uy(uy({}, TT.properties), mT ? {
                  $set: uy(uy({}, null !== (wT = null === (NT = TT.properties) || void 0 === NT ? void 0 : NT.$set) && void 0 !== wT ? wT : {}), mT)
                } : {}), hT ? {
                  $set_once: uy(uy({}, null !== (dT = null === (yT = TT.properties) || void 0 === yT ? void 0 : yT.$set_once) && void 0 !== dT ? dT : {}), hT)
                } : {}),
                elements_chain: null !== (rT = null === (xT = TT.properties) || void 0 === xT ? void 0 : xT.$elements_chain) && void 0 !== rT ? rT : "",
                distinct_id: null === (YT = TT.properties) || void 0 === YT ? void 0 : YT.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: GT
            }
          }
          _prepareElementForSiteApp(TT) {
            var wT;
            const NT = null === (wT = TT.tagName) || void 0 === wT ? void 0 : wT.toLowerCase();
            return "style" === NT && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(TT) || (fm.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === NT && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(TT) || (fm.error("prepare_external_dependency_script returned null"), null) : TT
          }
          _patchSiteAppElementInsertionMethods() {
            var TT, wT, NT, dT, yT, rT, xT, YT;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const GT = null == TN ? void 0 : TN.defaultView,
              oT = null == GT || null === (TT = GT.Node) || void 0 === TT ? void 0 : TT.prototype;
            if (!GT || !oT) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const VT = [],
              hT = this,
              mT = new WeakSet,
              WT = (TT, wT, NT) => {
                if (!(null == TT ? void 0 : TT[wT])) return;
                const dT = TT[wT];
                TT[wT] = NT(dT), VT.push((() => {
                  TT[wT] = dT
                }))
              },
              BT = TT => {
                if (mT.has(TT)) return TT;
                const wT = hT._prepareElementForSiteApp(TT);
                return wT && mT.add(wT), wT
              },
              FT = TT => TT.map((TT => "string" == typeof TT ? TT : BT(TT))).filter((TT => !bN(TT)));
            return WT(oT, "appendChild", (TT => function(wT) {
              const NT = BT(wT);
              return NT ? TT.call(this, NT) : wT
            })), WT(oT, "insertBefore", (TT => function(wT, NT) {
              const dT = BT(wT);
              return dT ? TT.call(this, dT, NT) : wT
            })), WT(oT, "replaceChild", (TT => function(wT, NT) {
              const dT = BT(wT);
              return dT ? TT.call(this, dT, NT) : NT
            })), [null === (wT = GT.Element) || void 0 === wT ? void 0 : wT.prototype, null === (NT = GT.Document) || void 0 === NT ? void 0 : NT.prototype, null === (dT = GT.DocumentFragment) || void 0 === dT ? void 0 : dT.prototype].forEach((TT => {
              WT(TT, "append", (TT => function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                return TT.apply(this, FT(NT))
              })), WT(TT, "prepend", (TT => function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                return TT.apply(this, FT(NT))
              }))
            })), [null === (yT = GT.Element) || void 0 === yT ? void 0 : yT.prototype, null === (rT = GT.CharacterData) || void 0 === rT ? void 0 : rT.prototype, null === (xT = GT.DocumentType) || void 0 === xT ? void 0 : xT.prototype].forEach((TT => {
              WT(TT, "before", (TT => function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                return TT.apply(this, FT(NT))
              })), WT(TT, "after", (TT => function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                return TT.apply(this, FT(NT))
              })), WT(TT, "replaceWith", (TT => function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                const yT = FT(NT);
                return NT.length && !yT.length ? void 0 : TT.apply(this, yT)
              }))
            })), WT(null === (YT = GT.Element) || void 0 === YT ? void 0 : YT.prototype, "insertAdjacentElement", (TT => function(wT, NT) {
              const dT = BT(NT);
              return dT ? TT.call(this, wT, dT) : null
            })), this._restoreSiteAppElementPatches = () => {
              VT.forEach((TT => TT())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let TT = !1;
            return () => {
              var wT;
              TT || (TT = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (wT = this._restoreSiteAppElementPatches) || void 0 === wT || wT.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(TT) {
            let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const NT = this._patchSiteAppElementInsertionMethods();
            try {
              const dT = TT(NT);
              return wT && NT(), dT
            } catch (TT) {
              throw NT(), TT
            }
          }
          setupSiteApp(TT) {
            const wT = this.apps[TT.id],
              NT = () => {
                var NT;
                !wT.errored && this._bufferedInvocations.length && (fm.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${TT.id}`), this._bufferedInvocations.forEach((TT => this._runWithPreparedSiteAppElements((() => {
                  var NT;
                  return null === (NT = wT.processEvent) || void 0 === NT ? void 0 : NT.call(wT, TT)
                })))), wT.processedBuffer = !0), Object.values(this.apps).every((TT => TT.processedBuffer || TT.errored)) && (null === (NT = this._stopBuffering) || void 0 === NT || NT.call(this))
              };
            let dT = !1;
            const yT = yT => {
              wT.errored = !yT, wT.loaded = !0, fm.info(`Site app with id ${TT.id} ${yT?"loaded":"errored"}`), dT && NT()
            };
            try {
              const {
                processEvent: NT
              } = this._runWithPreparedSiteAppElements((wT => TT.init({
                posthog: this._instance,
                callback(TT) {
                  wT(), yT(TT)
                }
              })), !1);
              NT && (wT.processEvent = NT), dT = !0
            } catch (wT) {
              fm.error(km + TT.id, wT), yT(!1)
            }
            if (dT && wT.loaded) try {
              NT()
            } catch (NT) {
              fm.error(`Error while processing buffered events PostHog app with config id ${TT.id}`, NT), wT.errored = !0
            }
          }
          _setupSiteApps() {
            const TT = this.siteAppLoaders || [];
            for (const wT of TT) this.apps[wT.id] = {
              id: wT.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const wT of TT) this.setupSiteApp(wT)
          }
          _onCapturedEvent(TT) {
            if (0 === Object.keys(this.apps).length) return;
            const wT = this.globalsForEvent(TT);
            for (const NT of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var TT;
                return null === (TT = NT.processEvent) || void 0 === TT ? void 0 : TT.call(NT, wT)
              }))
            } catch (wT) {
              fm.error(`Error while processing event ${TT.event} for site app ${NT.id}`, wT)
            }
          }
          onRemoteConfig(TT) {
            var wT, NT, dT;
            if (null === (wT = this.siteAppLoaders) || void 0 === wT ? void 0 : wT.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (TT => this._onCapturedEvent(TT)))) : void fm.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (NT = this._stopBuffering) || void 0 === NT || NT.call(this), !TT.ok) return;
            const yT = TT.config;
            if (null === (dT = yT.siteApps) || void 0 === dT ? void 0 : dT.length)
              if (this.isEnabled)
                for (const {
                    id: YT,
                    url: GT
                  }
                  of yT.siteApps) {
                  var rT, xT;
                  GN[`__$$ph_site_app_${YT}`] = this._instance, null === (rT = GN.__PosthogExtensions__) || void 0 === rT || null === (xT = rT.loadSiteApp) || void 0 === xT || xT.call(rT, this._instance, GT, (TT => {
                    if (TT) return fm.error(km + YT, TT)
                  }))
                } else fm.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      zW = {
        tracingHeaders: class {
          constructor(TT) {
            this._instance = TT, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const TT = this._syncHostnamesForPatch();
              var wT, NT;
              TT ? (XN(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (wT = GN.__PosthogExtensions__) || void 0 === wT || null === (wT = wT.tracingHeadersPatchFns) || void 0 === wT ? void 0 : wT._patchXHR(TT, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), XN(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (NT = NT.tracingHeadersPatchFns) || void 0 === NT ? void 0 : NT._patchFetch(TT, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(TT) {
            var wT, NT, dT;
            (null === (wT = GN.__PosthogExtensions__) || void 0 === wT ? void 0 : wT.tracingHeadersPatchFns) ? TT(): null === (NT = GN.__PosthogExtensions__) || void 0 === NT || null === (dT = NT.loadExternalDependency) || void 0 === dT || dT.call(NT, this._instance, "tracing-headers", (wT => {
              if (wT) return Ym.error("failed to load script", wT);
              TT()
            }))
          }
          _getConfiguredHostnames() {
            var TT, wT;
            return null !== (TT = null !== (wT = this._instance.config.tracing_headers) && void 0 !== wT ? wT : this._instance.config.addTracingHeaders) && void 0 !== TT ? TT : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const TT = this._getConfiguredHostnames();
            return MN(TT) ? (MN(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...TT) : this._hostnamesForPatch = [...TT], TT.length > 0 ? this._hostnamesForPatch : void 0) : (MN(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = TT || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var TT, wT;
            null === (TT = this._restoreXHRPatch) || void 0 === TT || TT.call(this), null === (wT = this._restoreFetchPatch) || void 0 === wT || wT.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      sW = uy({
        surveys: class extends bm {
          constructor(TT) {
            var wT;
            super(new cm(TT), (wT = TT, {
              get projectToken() {
                return wT.config.token
              },
              kv: new im(wT)
            })), this._instance = TT
          }
          _sendSurveysRequest(TT, wT) {
            const NT = wT.query ? bV(TT, wT.query) : TT;
            return new Promise((TT => {
              var dT;
              this._instance._send_request({
                method: wT.method,
                url: this._instance.requestRouter.endpointFor(null !== (dT = wT.target) && void 0 !== dT ? dT : "api", NT),
                data: wT.body,
                headers: wT.headers,
                timeout: wT.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: wT.transport,
                compression: wT.compression,
                timestampMode: wT.sentAt,
                callback: TT
              })
            }))
          }
        }
      }, iW),
      aW = {
        toolbar: class {
          constructor(TT) {
            this.instance = TT
          }
          _setToolbarState(TT) {
            GN.ph_toolbar_state = TT
          }
          _getToolbarState() {
            var TT;
            return null !== (TT = GN.ph_toolbar_state) && void 0 !== TT ? TT : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var dT, yT;
            if (Qx(this.instance.config)) return !1;
            if (!tw || !TN) return !1;
            TT = null !== (dT = TT) && void 0 !== dT ? dT : tw.location, NT = null !== (yT = NT) && void 0 !== yT ? yT : tw.history;
            try {
              if (!wT) {
                try {
                  tw.localStorage.setItem("test", "test"), tw.localStorage.removeItem("test")
                } catch (TT) {
                  return !1
                }
                wT = null == tw ? void 0 : tw.localStorage
              }
              const dT = Km || nG(TT.hash, "__posthog") || nG(TT.hash, "state");
              let yT;
              const rT = dT ? By((() => JSON.parse(atob(decodeURIComponent(dT))))) || By((() => JSON.parse(decodeURIComponent(dT)))) : null;
              return rT && "ph_authorize" === rT.action ? (yT = rT, yT.source = "url", yT && Object.keys(yT).length > 0 && (rT.desiredHash ? TT.hash = rT.desiredHash : NT ? NT.replaceState(NT.state, "", TT.pathname + TT.search) : TT.hash = "")) : (yT = JSON.parse(wT.getItem(jm) || "{}"), yT.source = "localstorage", delete yT.userIntent), !(!yT.token || this.instance.config.token !== yT.token || (this.loadToolbar(yT), 0))
            } catch (TT) {
              return !1
            }
          }
          _callLoadToolbar(TT) {
            const wT = GN.ph_load_toolbar || GN.ph_load_editor;
            !gN(wT) && uN(wT) ? wT(TT, this.instance) : Pm.warn("No toolbar load function found")
          }
          loadToolbar(TT) {
            const wT = !!(null == TN ? void 0 : TN.getElementById("__POSTHOG_TOOLBAR__"));
            if (!tw || wT) return !1;
            const NT = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              dT = uy(uy({
                token: this.instance.config.token
              }, TT), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, NT ? {
                instrument: !1
              } : {});
            if (tw.localStorage.setItem(jm, JSON.stringify(uy(uy({}, dT), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(dT);
            else if (0 === this._getToolbarState()) {
              var yT, rT;
              this._setToolbarState(1), null === (yT = GN.__PosthogExtensions__) || void 0 === yT || null === (rT = yT.loadExternalDependency) || void 0 === rT || rT.call(yT, this.instance, "toolbar", (TT => {
                if (TT) return Pm.error("[Toolbar] Failed to load", TT), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(dT)
              })), tx(tw, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(dT)
              }))
            }
            return !0
          }
          _loadEditor(TT) {
            return this.loadToolbar(TT)
          }
          maybeLoadEditor() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(TT, wT, NT)
          }
        }
      },
      pW = uy({
        experiments: class TT {
          get _config() {
            return this._instance.config
          }
          constructor(wT) {
            var NT = this;
            this._instance = wT, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let wT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              NT.getWebExperiments((wT => {
                TT._logInfo("retrieved web experiments from the server"), NT._flagToExperiments = new Map, wT.forEach((wT => {
                  if (wT.feature_flag_key) {
                    var dT;
                    NT._flagToExperiments && (TT._logInfo("setting flag key ", wT.feature_flag_key, " to web experiment ", wT), null === (dT = NT._flagToExperiments) || void 0 === dT || dT.set(wT.feature_flag_key, wT));
                    const yT = NT._instance.getFeatureFlag(wT.feature_flag_key);
                    UN(yT) && wT.variants[yT] && NT._applyTransforms(wT.name, yT, wT.variants[yT].transforms)
                  } else if (wT.variants)
                    for (const yT in wT.variants) {
                      const dT = wT.variants[yT];
                      TT._matchesTestVariant(dT, NT._instance) && NT._applyTransforms(wT.name, yT, dT.transforms)
                    }
                }))
              }), wT)
            }, this._instance.onFeatureFlags((TT => {
              this.onFeatureFlags(TT)
            }))
          }
          initialize() {}
          onFeatureFlags(wT) {
            if (this._is_bot()) TT._logInfo(dW);
            else if (!this._config.disable_web_experiments) {
              if (gN(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              TT._logInfo("applying feature flags", wT), wT.forEach((TT => {
                var wT;
                if (this._flagToExperiments && (null === (wT = this._flagToExperiments) || void 0 === wT ? void 0 : wT.has(TT))) {
                  var NT;
                  const wT = this._instance.getFeatureFlag(TT),
                    dT = null === (NT = this._flagToExperiments) || void 0 === NT ? void 0 : NT.get(TT);
                  wT && (null == dT ? void 0 : dT.variants[wT]) && this._applyTransforms(dT.name, wT, dT.variants[wT].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const wT = TT.getWindowLocation();
            if (null == wT ? void 0 : wT.search) {
              const NT = aG(null == wT ? void 0 : wT.search, "__experiment_id"),
                dT = aG(null == wT ? void 0 : wT.search, "__experiment_variant");
              NT && dT && (TT._logInfo(`previewing web experiments ${NT} && ${dT}`), this.getWebExperiments((TT => {
                this._showPreviewWebExperiment(parseInt(NT), dT, TT)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(TT, wT, NT) {
            if (this._config.disable_web_experiments && !NT) return TT([]);
            const dT = this._instance.get_property("$web_experiments");
            if (dT && !wT) return TT(dT);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: wT => TT(200 === wT.statusCode && wT.json && wT.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(wT, NT, dT) {
            const yT = dT.filter((TT => TT.id === wT));
            yT && yT.length > 0 && (TT._logInfo(`Previewing web experiment [${yT[0].name}] with variant [${NT}]`), this._applyTransforms(yT[0].name, NT, yT[0].variants[NT].transforms))
          }
          static _matchesTestVariant(wT, NT) {
            return !gN(wT.conditions) && TT._matchUrlConditions(wT, NT) && TT._matchUTMConditions(wT)
          }
          static _matchUrlConditions(wT, NT) {
            var dT;
            if (gN(wT.conditions) || gN(null === (dT = wT.conditions) || void 0 === dT ? void 0 : dT.url)) return !0;
            const yT = TT.getWindowLocation();
            if (yT) {
              var rT, xT, YT;
              const TT = gY(NT, yT.href);
              return !(null === (rT = wT.conditions) || void 0 === rT ? void 0 : rT.url) || yW[null !== (xT = null === (YT = wT.conditions) || void 0 === YT ? void 0 : YT.urlMatchType) && void 0 !== xT ? xT : "icontains"](wT.conditions.url, TT)
            }
            return !1
          }
          static getWindowLocation() {
            return null == tw ? void 0 : tw.location
          }
          static _matchUTMConditions(TT) {
            var wT;
            if (gN(TT.conditions) || gN(null === (wT = TT.conditions) || void 0 === wT ? void 0 : wT.utm)) return !0;
            const NT = ZG();
            if (NT.utm_source) {
              var dT, yT, rT, xT, YT, GT, oT, VT;
              const wT = !(null === (dT = TT.conditions) || void 0 === dT || null === (dT = dT.utm) || void 0 === dT ? void 0 : dT.utm_campaign) || (null === (yT = TT.conditions) || void 0 === yT || null === (yT = yT.utm) || void 0 === yT ? void 0 : yT.utm_campaign) == NT.utm_campaign,
                hT = !(null === (rT = TT.conditions) || void 0 === rT || null === (rT = rT.utm) || void 0 === rT ? void 0 : rT.utm_source) || (null === (xT = TT.conditions) || void 0 === xT || null === (xT = xT.utm) || void 0 === xT ? void 0 : xT.utm_source) == NT.utm_source,
                mT = !(null === (YT = TT.conditions) || void 0 === YT || null === (YT = YT.utm) || void 0 === YT ? void 0 : YT.utm_medium) || (null === (GT = TT.conditions) || void 0 === GT || null === (GT = GT.utm) || void 0 === GT ? void 0 : GT.utm_medium) == NT.utm_medium,
                WT = !(null === (oT = TT.conditions) || void 0 === oT || null === (oT = oT.utm) || void 0 === oT ? void 0 : oT.utm_term) || (null === (VT = TT.conditions) || void 0 === VT || null === (VT = VT.utm) || void 0 === VT ? void 0 : VT.utm_term) == NT.utm_term;
              return wT && mT && WT && hT
            }
            return !1
          }
          static _logInfo(TT) {
            for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
            zx.info(`[WebExperiments] ${TT}`, NT)
          }
          _applyTransforms(wT, NT, dT) {
            this._is_bot() ? TT._logInfo(dW) : "control" !== NT ? dT.forEach((dT => {
              if (dT.selector) {
                var yT;
                TT._logInfo(`applying transform of variant ${NT} for experiment ${wT} `, dT);
                const rT = null === (yT = document) || void 0 === yT ? void 0 : yT.querySelectorAll(dT.selector);
                null == rT || rT.forEach((TT => {
                  const wT = TT;
                  dT.html && (wT.innerHTML = dT.html), dT.css && wT.setAttribute("style", dT.css)
                }))
              }
            })) : TT._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Hw && this._instance ? Th(Hw, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, iW),
      nW = {
        conversations: class {
          constructor(TT) {
            this._instance = TT, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(TT) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = TT.ok, !TT.ok) return;
            const wT = TT.config.conversations;
            gN(wT) || (EN(wT) ? this._isConversationsEnabled = wT : (this._isConversationsEnabled = wT.enabled, this._remoteConfig = wT), this.loadIfEnabled())
          }
          reset() {
            var TT;
            null === (TT = this._conversationsManager) || void 0 === TT || TT.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Qx(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const TT = null == GN ? void 0 : GN.__PosthogExtensions__;
            if (TT && !XN(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const wT = TT.initConversations;
                  if (wT) return this._completeInitialization(wT), void(this._isInitializing = !1);
                  const NT = TT.loadExternalDependency;
                  if (!NT) return void this._handleLoadError(aw);
                  NT(this._instance, "conversations", (wT => {
                    wT || !TT.initConversations ? this._handleLoadError("Could not load conversations script", wT) : this._completeInitialization(TT.initConversations), this._isInitializing = !1
                  }))
                } catch (TT) {
                  this._handleLoadError("Error initializing conversations", TT), this._isInitializing = !1
                }
              } else rW.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(TT) {
            if (this._remoteConfig) try {
              this._conversationsManager = TT(this._remoteConfig, this._instance), this._loadFailed = !1, rW.info("Conversations loaded successfully")
            } catch (TT) {
              this._handleLoadError("Error completing conversations initialization", TT)
            } else rW.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(TT, wT) {
            rW.error(TT, wT), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : rW.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !bN(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Qx(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : XN(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? gN(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == GN ? void 0 : GN.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var TT, wT;
            return null !== (TT = null === (wT = this._conversationsManager) || void 0 === wT ? void 0 : wT.isVisible()) && void 0 !== TT && TT
          }
          sendMessage(TT, wT, NT) {
            var dT = this;
            return vN((function*() {
              return dT._conversationsManager ? dT._conversationsManager.sendMessage(TT, wT, NT) : (rW.warn(xW), null)
            }))()
          }
          getMessages(TT, wT) {
            var NT = this;
            return vN((function*() {
              return NT._conversationsManager ? NT._conversationsManager.getMessages(TT, wT) : (rW.warn(xW), null)
            }))()
          }
          markAsRead(TT) {
            var wT = this;
            return vN((function*() {
              return wT._conversationsManager ? wT._conversationsManager.markAsRead(TT) : (rW.warn(xW), null)
            }))()
          }
          getTickets(TT) {
            var wT = this;
            return vN((function*() {
              return wT._conversationsManager ? wT._conversationsManager.getTickets(TT) : (rW.warn(xW), null)
            }))()
          }
          requestRestoreLink(TT) {
            var wT = this;
            return vN((function*() {
              return wT._conversationsManager ? wT._conversationsManager.requestRestoreLink(TT) : (rW.warn(xW), null)
            }))()
          }
          restoreFromToken(TT) {
            var wT = this;
            return vN((function*() {
              return wT._conversationsManager ? wT._conversationsManager.restoreFromToken(TT) : (rW.warn(xW), null)
            }))()
          }
          restoreFromUrlToken() {
            var TT = this;
            return vN((function*() {
              return TT._conversationsManager ? TT._conversationsManager.restoreFromUrlToken() : (rW.warn(xW), null)
            }))()
          }
          getCurrentTicketId() {
            var TT, wT;
            return null !== (TT = null === (wT = this._conversationsManager) || void 0 === wT ? void 0 : wT.getCurrentTicketId()) && void 0 !== TT ? TT : null
          }
          getWidgetSessionId() {
            var TT, wT;
            return null !== (TT = null === (wT = this._conversationsManager) || void 0 === wT ? void 0 : wT.getWidgetSessionId()) && void 0 !== TT ? TT : null
          }
          _onIdentityChanged() {
            var TT;
            null === (TT = this._conversationsManager) || void 0 === TT || TT.setIdentity()
          }
          _onIdentityCleared() {
            var TT;
            null === (TT = this._conversationsManager) || void 0 === TT || TT.clearIdentity()
          }
        }
      },
      vW = {
        logs: class extends BW {
          constructor(TT) {
            super({
              get() {
                var wT;
                return null == TT || null === (wT = TT.config) || void 0 === wT ? void 0 : wT.logs
              },
              captureHintKey: pT,
              get remoteConfigWillArrive() {
                var wT, NT;
                return !(null === (wT = TT._shouldDisableFlags) || void 0 === wT ? void 0 : wT.call(TT)) || !!(null === (NT = GN._POSTHOG_REMOTE_CONFIG) || void 0 === NT || null === (NT = NT[TT.config.token]) || void 0 === NT ? void 0 : NT.config)
              }
            }, (() => function(TT) {
              var wT;
              const NT = {};
              if (NT.distinctId = TT.get_distinct_id(), TT.sessionManager) {
                const {
                  sessionId: wT,
                  windowId: dT,
                  sessionStartTimestamp: yT,
                  lastActivityTimestamp: rT
                } = TT.sessionManager.checkAndGetSessionAndWindowId(!0);
                NT.sessionId = wT, NT.windowId = dT, gN(yT) || (NT.sessionStartTimestamp = yT), gN(rT) || (NT.lastActivityTimestamp = rT)
              }
              if ((null == GN || null === (wT = GN.location) || void 0 === wT ? void 0 : wT.href) && (NT.currentUrl = TT.config.disable_capture_url_hashes ? Wy(GN.location.href) : GN.location.href), TT.featureFlags) {
                const wT = TT.featureFlags.getFlags();
                wT && wT.length > 0 && (NT.activeFeatureFlags = wT)
              }
              return NT
            }(TT))), this._instance = TT, this.name = kh, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const TT = sx("[logs]"),
              wT = null == GN ? void 0 : GN.__PosthogExtensions__;
            if (!wT) return void TT.error("PostHog Extensions not found.");
            const NT = wT.loadExternalDependency;
            if (NT) return TT => {
              NT(this._instance, "logs", (NT => {
                const dT = wT.logs;
                TT(NT, (null == dT ? void 0 : dT.initializeLogs) ? {
                  initialize: TT => dT.initializeLogs(TT),
                  replay(TT, wT) {
                    var NT;
                    return null === (NT = dT.replayConsoleBuffer) || void 0 === NT ? void 0 : NT.call(dT, TT, wT)
                  }
                } : void 0)
              }))
            };
            TT.error(aw)
          }
        }
      },
      JW = {
        metrics: class {
          constructor(TT) {
            this._instance = TT, this._logger = sx("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var TT;
            if (this._disposed) return;
            const wT = !!(null === (TT = this._instance.config.metrics) || void 0 === TT ? void 0 : TT.network);
            wT && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (TT => {
              let wT = !0;
              const NT = () => wT ? (TT => {
                  var wT;
                  const NT = null === (wT = TT.config.metrics) || void 0 === wT ? void 0 : wT.network;
                  return !0 === NT ? {} : NT || void 0
                })(TT) : void 0,
                dT = fW(TT, NT),
                yT = kW(TT, NT);
              return () => {
                wT = !1, dT(), yT()
              }
            })(this._instance) : !wT && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var TT;
            const wT = null === (TT = this._instance) || void 0 === TT || null === (TT = TT.config) || void 0 === TT ? void 0 : TT.metrics;
            var NT;
            return this._core && this._resolvedFrom === wT || (null === (NT = this._core) || void 0 === NT || NT.reset(), this._resolvedFrom = wT, this._core = new Px(this._createHost(), function(TT) {
              var wT, NT, dT, yT, rT;
              const xT = null == TT ? void 0 : TT.resourceAttributes;
              return {
                serviceName: null !== (wT = null == xT ? void 0 : xT["service.name"]) && void 0 !== wT ? wT : null == TT ? void 0 : TT.serviceName,
                serviceVersion: null !== (NT = null == xT ? void 0 : xT["service.version"]) && void 0 !== NT ? NT : null == TT ? void 0 : TT.serviceVersion,
                environment: null !== (dT = null == xT ? void 0 : xT["deployment.environment"]) && void 0 !== dT ? dT : null == TT ? void 0 : TT.environment,
                resourceAttributes: xT,
                beforeSend: null == TT ? void 0 : TT.beforeSend,
                flushIntervalMs: null !== (yT = null == TT ? void 0 : TT.flushIntervalMs) && void 0 !== yT ? yT : 1e4,
                maxSeriesPerFlush: null !== (rT = null == TT ? void 0 : TT.maxSeriesPerFlush) && void 0 !== rT ? rT : 1e3
              }
            }(wT), this._logger)), this._core
          }
          count(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              NT = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(TT, wT, NT)
          }
          gauge(TT, wT, NT) {
            this._getCore().gauge(TT, wT, NT)
          }
          histogram(TT, wT, NT) {
            this._getCore().histogram(TT, wT, NT)
          }
          flush(TT) {
            if (!this._core) return Promise.resolve();
            if (TT) {
              const wT = this._core.drainWindow();
              return wT && this._sendMetricsBatch(wT, TT), Promise.resolve()
            }
            return this._core.flush().catch((TT => this._logger.error("PostHog metrics flush failed:", TT)))
          }
          reset() {
            var TT;
            null === (TT = this._core) || void 0 === TT || TT.reset()
          }
          dispose() {
            var TT, wT;
            this._disposed = !0, null === (TT = this._stopNetworkMetrics) || void 0 === TT || TT.call(this), this._stopNetworkMetrics = void 0, null === (wT = this._core) || void 0 === wT || wT.reset()
          }
          _createHost() {
            const TT = this._instance,
              wT = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !TT.is_capturing()
              },
              _sendMetricsBatch: TT => wT._sendMetricsBatch(TT),
              getLibraryId: () => rT.LIB_NAME,
              getLibraryVersion: () => rT.LIB_VERSION
            }
          }
          _sendMetricsBatch(TT, wT) {
            return new Promise((NT => {
              let dT = !1;
              const yT = TT => {
                  dT || (dT = !0, clearTimeout(rT), NT(TT))
                },
                rT = setTimeout((() => yT({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(uy(uy({
                method: "POST",
                url: this._metricsUrl(),
                data: TT,
                compression: "best-available",
                batchKey: "metrics"
              }, wT && {
                transport: wT
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(TT) {
                  const wT = TT.statusCode;
                  if (wT >= 200 && 300 > wT) yT({
                    kind: "ok"
                  });
                  else if (413 === wT) yT({
                    kind: "too-large"
                  });
                  else if (0 !== wT && 408 !== wT && 429 !== wT && 500 > wT) yT({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${wT}`)
                  });
                  else {
                    var NT;
                    yT({
                      kind: "retry-later",
                      error: null !== (NT = TT.error) && void 0 !== NT ? NT : new Error(`metrics request failed with status ${wT}`)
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
      OW = {
        webMCP: class {
          constructor(TT) {
            this._instance = TT, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const TT = null == TN ? void 0 : TN.modelContext;
            if (!TT || !uN(TT.registerTool)) return;
            const wT = XW.get(TT);
            if (wT) return wT.instances.add(this._instance), void(this._isPatched = !0);
            const NT = {
                instances: new Set([this._instance])
              },
              dT = TT.registerTool,
              yT = this;
            xm(TT, "registerTool", (TT => {
              const wT = TT;
              return function(TT) {
                let dT = TT;
                for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
                try {
                  dT = yT._wrapTool(TT, NT)
                } catch (NT) {
                  return wT.call(this, TT, ...xT)
                }
                return wT.call(this, dT, ...xT)
              }
            })), TT.registerTool !== dT && (XW.set(TT, NT), this._isPatched = !0)
          }
          _wrapTool(TT, wT) {
            if (!TT || !uN(TT.execute)) return TT;
            const NT = TT.execute,
              dT = this,
              {
                tool: yT,
                injected: rT
              } = function(TT, wT) {
                const NT = {
                    intent: !1,
                    model: !1
                  },
                  dT = TT.inputSchema;
                if (! function(TT) {
                    return !!XN(TT) || fN(TT) && Object.keys(TT).every((TT => UW.has(TT) || TT.startsWith("x-"))) && !0 !== TT.additionalProperties && !fN(TT.additionalProperties) && (!TT.type || "object" === TT.type) && (!TT.properties || fN(TT.properties)) && (!TT.required || MN(TT.required))
                  }(dT)) return {
                  tool: eW(TT),
                  injected: NT
                };
                const yT = (null == dT ? void 0 : dT.properties) || {},
                  rT = TT => gW(yT, TT) || MN(null == dT ? void 0 : dT.required) && dT.required.includes(TT);
                if (NT.intent = wT.intent && !rT("context"), NT.model = wT.model && !rT("llm_model"), !NT.intent && !NT.model) return {
                  tool: eW(TT),
                  injected: NT
                };
                const xT = uy({}, yT),
                  YT = MN(null == dT ? void 0 : dT.required) ? [...dT.required] : [];
                return NT.intent && (xT.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, YT.includes("context") || YT.push("context")), NT.model && (xT.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, YT.includes("llm_model") || YT.push("llm_model")), {
                  tool: eW(TT, uy(uy({}, dT), {}, {
                    type: (null == dT ? void 0 : dT.type) || "object",
                    properties: xT,
                    required: YT
                  })),
                  injected: NT
                }
              }(TT, function(TT) {
                const wT = {
                  intent: !1,
                  model: !1
                };
                for (const NT of TT.instances) {
                  const TT = bW(NT.config.capture_webmcp);
                  wT.intent || (wT.intent = !0 === (null == TT ? void 0 : TT.intent)), wT.model || (wT.model = !0 === (null == TT ? void 0 : TT.model))
                }
                return wT
              }(wT));
            return Object.defineProperty(yT, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var xT = arguments.length, YT = new Array(xT), GT = 0; GT < xT; GT++) YT[GT] = arguments[GT];
                const oT = new Date,
                  VT = function(TT, wT) {
                    if (!fN(TT)) return {};
                    try {
                      const NT = wT.intent ? LW(TT.context, 2048, !0) : void 0,
                        dT = wT.model ? LW(TT.llm_model, 256) : void 0;
                      return uy(uy({}, NT && "{}" !== NT ? {
                        intent: NT
                      } : {}), dT && "unknown" !== dT.toLowerCase() ? {
                        model: dT
                      } : {})
                    } catch (TT) {
                      return {}
                    }
                  }(YT[0], rT),
                  hT = function(TT, wT) {
                    const NT = TT[0];
                    if (!fN(NT)) return TT;
                    try {
                      const dT = wT.intent && gW(NT, "context"),
                        yT = wT.model && gW(NT, "llm_model");
                      if (!dT && !yT) return TT;
                      const rT = uy({}, NT);
                      return dT && delete rT.context, yT && delete rT.llm_model, [rT, ...TT.slice(1)]
                    } catch (wT) {
                      return TT
                    }
                  }(YT, rT);
                let mT;
                try {
                  mT = NT.apply(this === yT ? TT : this, hT)
                } catch (TT) {
                  throw dT._captureToolCall(wT, yT, oT, !0, VT), TT
                }
                return (WT = mT) && "function" == typeof WT.then ? Promise.resolve(mT).then((TT => (dT._captureToolCall(wT, yT, oT, EW(TT), VT), TT)), (TT => {
                  throw dT._captureToolCall(wT, yT, oT, !0, VT), TT
                })) : (dT._captureToolCall(wT, yT, oT, EW(mT), VT), mT);
                var WT
              }
            }), yT
          }
          _captureToolCall(TT, wT, NT, dT, yT) {
            const rT = Date.now() - NT.getTime();
            for (const xT of TT.instances) {
              const YT = bW(xT.config.capture_webmcp);
              if (YT) try {
                xT.capture("$mcp_tool_call", uy(uy({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: wT.name,
                  $mcp_resource_name: wT.name,
                  $mcp_tool_description: wT.description,
                  $mcp_server_name: null == wN ? void 0 : wN.hostname,
                  $mcp_duration_ms: rT,
                  $mcp_is_error: dT
                }, YT.intent && yT.intent ? {
                  $mcp_intent: yT.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), YT.model && yT.model ? {
                  $mcp_llm_model: yT.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: NT
                })
              } catch (TT) {
                continue
              }
            }
          }
        }
      };
    Zh.__defaultExtensionClasses = uy({}, uy(uy(uy(uy(uy(uy(uy(uy(uy(uy(uy(uy(uy(uy({}, iW), cW), KW), jW), PW), qW), sW), zW), aW), pW), nW), vW), JW), OW));
    const CW = function() {
      rT.SDK_DIST_CHANNEL = "npm";
      const TT = bh[ph] = new Zh;
      return function() {
        function TT() {
          TT.done || (TT.done = !0, aV = !1, px(bh, (function(TT) {
            TT._dom_loaded()
          })))
        }(null == TN ? void 0 : TN.addEventListener) ? "complete" === TN.readyState ? TT() : tx(TN, "DOMContentLoaded", TT, {
          capture: !1
        }): tw && zx.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), TT
    }()
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);