export const id = 336;
export const ids = [336];
export const modules = {
  42493: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => nL,
      e: () => JQ
    });
    const Fw = "0.9.4",
      Dw = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Fw
      };
    var uw = Dw;
    const jw = "$early_access_features",
      pw = "$active_feature_flags",
      ow = "$feature_flag_details",
      Lw = "$feature_flag_errors",
      Kw = "$feature_flag_evaluated_at",
      tw = "$feature_flag_request_id",
      ew = "$minimal_flag_called_events",
      Qw = "$enabled_feature_flags",
      hw = "$stored_group_properties",
      Ew = "$stored_person_properties",
      Zw = "$flag_call_reported",
      gw = "$flag_call_reported_session_id",
      Ww = "$feature_flag_payloads",
      nw = "$override_feature_flags",
      sw = "$override_feature_flag_payloads",
      aw = "visibilitychange",
      Aw = "$people_distinct_id",
      lw = "distinct_id",
      dw = "$device_id",
      Hw = "$device_model",
      qw = "__alias",
      Mw = "__cmpns",
      mw = "$fbc",
      fw = "$fbc_persistence",
      Bw = "$fbp",
      zw = "$fbp_persistence",
      Yw = "__timers",
      Sw = "$autocapture_disabled_server_side",
      iw = "$heatmaps_enabled_server_side",
      kw = "$exception_capture_enabled_server_side",
      xw = "$error_tracking_suppression_rules",
      Gw = "$error_tracking_capture_extension_exceptions",
      vw = "$web_vitals_enabled_server_side",
      Cw = "$dead_clicks_enabled_server_side",
      yw = "$product_tours_enabled_server_side",
      Rw = "$logs_capture_enabled_server_side",
      Ow = "$web_vitals_allowed_metrics",
      Tw = "$session_recording_remote_config",
      Jw = "$session_recording_enabled_server_side",
      Vw = "$replay_sample_rate",
      rw = "$replay_override_sampling",
      Iw = "$replay_override_linked_flag",
      Xw = "$replay_override_url_trigger",
      Nw = "$replay_override_event_trigger",
      bw = "$sesid",
      wP = "$session_is_sampled",
      PP = "$session_past_minimum_duration",
      UP = "$session_recording_url_trigger_activated_session",
      FP = "$session_recording_event_trigger_activated_session",
      DP = "$debug_first_full_snapshot_timestamp",
      uP = "$sess_rec_flush_size",
      jP = "$groups",
      pP = "$surveys",
      oP = "$surveys_loaded_at",
      LP = "$surveys_activated",
      KP = "$surveys_activated_session",
      tP = "$surveys_activated_timestamps",
      eP = "ph_product_tours",
      QP = "$product_tours_activated",
      hP = "$product_tours_activated_session",
      EP = "$conversations_widget_session_id",
      ZP = "$conversations_ticket_id",
      gP = "$conversations_widget_state",
      WP = "$conversations_user_traits",
      nP = "$user_state",
      sP = "$client_session_props",
      aP = "$capture_rate_limit",
      AP = "$initial_campaign_params",
      lP = "$initial_referrer_info",
      dP = "$initial_person_info",
      HP = "$epp",
      qP = "$posthog_cookieless",
      MP = "$cookieless_mode",
      mP = "$sdk_debug_extensions_init_method",
      fP = "$sdk_debug_extensions_init_time_ms",
      BP = "$sdk_debug_recording_script_not_loaded",
      zP = "$sdk_debug_replay_stale_config",
      YP = "$sdk_debug_replay_event_trigger_status",
      SP = "$sdk_debug_replay_linked_flag_trigger_status",
      iP = "$sdk_debug_replay_matched_recording_trigger_groups",
      kP = "$sdk_debug_replay_pending_trigger_conditions",
      xP = "$sdk_debug_replay_remote_trigger_matching_config",
      GP = "$sdk_debug_replay_trigger_groups_count",
      vP = "$sdk_debug_replay_url_trigger_status",
      CP = "$session_recording_start_reason",
      yP = "PostHog loadExternalDependency extension not found.",
      RP = "anonymous",
      OP = "identified",
      cP = "identified_only",
      TP = "beforeunload",
      JP = "$pageview",
      VP = "$pageleave",
      rP = "$identify",
      IP = "$groupidentify",
      XP = "u" > typeof window ? window : void 0,
      NP = "u" > typeof globalThis ? globalThis : XP,
      bP = null == NP ? void 0 : NP.navigator,
      wU = null == NP ? void 0 : NP.document,
      PU = null == NP ? void 0 : NP.location,
      UU = null == NP ? void 0 : NP.fetch,
      FU = (null == NP ? void 0 : NP.XMLHttpRequest) && "withCredentials" in new NP.XMLHttpRequest ? NP.XMLHttpRequest : void 0,
      DU = null == NP ? void 0 : NP.AbortController,
      uU = null == NP ? void 0 : NP.CompressionStream,
      jU = null == bP ? void 0 : bP.userAgent,
      pU = "undefined" != typeof globalThis ? globalThis : XP;
    pU && "undefined" == typeof self && (pU.self = pU), pU && "undefined" == typeof File && (pU.File = function() {});
    const oU = null != XP ? XP : {};
    var LU = function(ww) {
        return ww.AnonymousId = "anonymous_id", ww.DistinctId = "distinct_id", ww.Props = "props", ww.EnablePersonProcessing = "enable_person_processing", ww.PersonMode = "person_mode", ww.FeatureFlagDetails = "feature_flag_details", ww.FeatureFlags = "feature_flags", ww.FeatureFlagPayloads = "feature_flag_payloads", ww.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ww.BootstrapFeatureFlags = "bootstrap_feature_flags", ww.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ww.OverrideFeatureFlags = "override_feature_flags", ww.Queue = "queue", ww.AiQueue = "ai_queue", ww.AiCaptureQueue = "ai_capture_queue", ww.LogsQueue = "logs_queue", ww.OptedOut = "opted_out", ww.SessionId = "session_id", ww.SessionStartTimestamp = "session_start_timestamp", ww.SessionLastTimestamp = "session_timestamp", ww.PersonProperties = "person_properties", ww.GroupProperties = "group_properties", ww.InstalledAppBuild = "installed_app_build", ww.InstalledAppVersion = "installed_app_version", ww.SessionReplay = "session_replay", ww.PushRegistered = "push_registered", ww.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ww.SurveyLastSeenDate = "survey_last_seen_date", ww.SurveysInProgress = "surveys_in_progress", ww.SurveysSeen = "surveys_seen", ww.Surveys = "surveys", ww.RemoteConfig = "remote_config", ww.FlagsEndpointWasHit = "flags_endpoint_was_hit", ww.DeviceId = "device_id", ww
      }({}),
      KU = function(ww) {
        return ww.GZipJS = "gzip-js", ww.Base64 = "base64", ww
      }({});
    const tU = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      eU = ["token"];

    function QU(ww, Pw) {
      return -1 !== ww.indexOf(Pw)
    }
    const hU = function(ww) {
        return ww.trim()
      },
      EU = function(ww) {
        return ww.replace(/^\$/, "")
      };

    function ZU(ww) {
      var Pw;
      const Uw = [];
      return null !== (Pw = JSON.stringify(ww, (function(ww, Pw) {
        if ("bigint" == typeof Pw) return Pw.toString();
        if ("function" != typeof Pw && "symbol" != typeof Pw) {
          if (Pw instanceof Error) return {
            name: Pw.name,
            message: Pw.message,
            stack: Pw.stack
          };
          if (Pw && "object" == typeof Pw) {
            for (; Uw.length > 0 && Uw[Uw.length - 1] !== this;) Uw.pop();
            if (Uw.includes(Pw)) return "[Circular]";
            Uw.push(Pw)
          }
          return Pw
        }
      }))) && void 0 !== Pw ? Pw : "null"
    }
    const gU = Object.prototype,
      WU = gU.hasOwnProperty,
      nU = gU.toString,
      sU = Array.isArray || function(ww) {
        return "[object Array]" === nU.call(ww)
      },
      aU = ww => "function" == typeof ww,
      AU = ww => ww === Object(ww) && !sU(ww),
      lU = ww => {
        if (AU(ww)) {
          for (const Pw in ww)
            if (WU.call(ww, Pw)) return !1;
          return !0
        }
        return !1
      },
      dU = ww => void 0 === ww,
      HU = ww => "[object String]" == nU.call(ww),
      qU = ww => HU(ww) && 0 === ww.trim().length,
      MU = ww => null === ww,
      mU = ww => dU(ww) || MU(ww),
      fU = ww => "[object Number]" == nU.call(ww) && ww == ww,
      BU = ww => fU(ww) && ww > 0,
      zU = ww => "[object Boolean]" === nU.call(ww),
      YU = ww => QU(tU, ww),
      SU = ww => QU(eU, ww);

    function iU(ww) {
      return null === ww || "object" != typeof ww
    }

    function kU(ww, Pw) {
      return {}.toString.call(ww) === `[object ${Pw}]`
    }

    function xU(ww) {
      switch ({}.toString.call(ww)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return vU(ww, Error)
      }
    }

    function GU(ww) {
      return "u" > typeof Event && vU(ww, Event)
    }

    function vU(ww, Pw) {
      try {
        return ww instanceof Pw
      } catch (ww) {
        return !1
      }
    }
    const CU = [!0, "true", 1, "1", "yes"],
      yU = ww => QU(CU, ww),
      RU = [!1, "false", 0, "0", "no"];

    function OU(ww, Pw, Uw, Fw, Dw, uw, jw) {
      try {
        var pw = ww[uw](jw),
          ow = pw.value
      } catch (ww) {
        return void Uw(ww)
      }
      pw.done ? Pw(ow) : Promise.resolve(ow).then(Fw, Dw)
    }

    function cU(ww) {
      return function() {
        var Pw = this,
          Uw = arguments;
        return new Promise((function(Fw, Dw) {
          var uw = ww.apply(Pw, Uw);

          function jw(ww) {
            OU(uw, Fw, Dw, jw, pw, "next", ww)
          }

          function pw(ww) {
            OU(uw, Fw, Dw, jw, pw, "throw", ww)
          }
          jw(void 0)
        }))
      }
    }
    const TU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      JU = new Map,
      VU = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ww) return !1;
        const Uw = function(ww, Pw) {
            let Uw = "";
            for (let Fw = 0; Pw.length > Fw; Fw++) {
              const ww = Pw[Fw];
              Uw += ww.length + ":" + ww
            }
            return ww.length + ":" + ww + "|" + Pw.length + ":" + Uw
          }(ww, Pw),
          Fw = JU.get(Uw);
        if (void 0 !== Fw) return Fw;
        const Dw = ww.toLowerCase(),
          uw = TU.concat(Pw).some((ww => -1 !== Dw.indexOf(ww.toLowerCase())));
        return 256 > JU.size || JU.clear(), JU.set(Uw, uw), uw
      };

    function rU(ww, Pw, Uw, Fw, Dw) {
      return Pw > Uw && (Fw.warn("min cannot be greater than max."), Pw = Uw), fU(ww) ? ww > Uw ? (Fw.warn(" cannot be  greater than max: " + Uw + ". Using max value instead."), Uw) : Pw > ww ? (Fw.warn(" cannot be less than min: " + Pw + ". Using min value instead."), Pw) : ww : (Fw.warn(" must be a number. using max or fallback. max: " + Uw + ", fallback: " + Dw), rU(null != Dw ? Dw : Uw, Pw, Uw, Fw))
    }
    var IU = class {
      constructor(ww) {
        this._buckets = {}, this._onBucketRateLimited = ww._onBucketRateLimited, this._bucketSize = rU(ww.bucketSize, 0, 100, ww._logger), this._refillRate = rU(ww.refillRate, 0, this._bucketSize, ww._logger), this._refillInterval = rU(ww.refillInterval, 0, 864e5, ww._logger)
      }
      _applyRefill(ww, Pw) {
        const Uw = Math.floor((Pw - ww.lastAccess) / this._refillInterval);
        Uw > 0 && (ww.tokens = Math.min(ww.tokens + Uw * this._refillRate, this._bucketSize), ww.lastAccess = ww.lastAccess + Uw * this._refillInterval)
      }
      consumeRateLimit(ww) {
        var Pw;
        const Uw = Date.now(),
          Fw = String(ww);
        let Dw = this._buckets[Fw];
        return Dw ? this._applyRefill(Dw, Uw) : (Dw = {
          tokens: this._bucketSize,
          lastAccess: Uw
        }, this._buckets[Fw] = Dw), 0 === Dw.tokens || (Dw.tokens--, 0 === Dw.tokens && (null === (Pw = this._onBucketRateLimited) || void 0 === Pw || Pw.call(this, ww)), 0 === Dw.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const XU = "Mobile",
      NU = "Android",
      bU = "Tablet",
      wF = "Android Tablet",
      PF = "iPad",
      UF = "Apple Watch",
      FF = "Safari",
      DF = "BlackBerry",
      uF = "Samsung Internet",
      jF = "Chrome",
      pF = "Chrome iOS",
      oF = "Internet Explorer",
      LF = "Internet Explorer Mobile",
      KF = "Opera",
      tF = "Microsoft Edge",
      eF = "Firefox",
      QF = "Firefox iOS",
      hF = "Nintendo",
      EF = "PlayStation",
      ZF = "Xbox",
      gF = "Android Mobile",
      WF = "Mobile Safari",
      nF = "Windows",
      sF = "Windows Phone",
      aF = "Nokia",
      AF = "Ouya",
      lF = "Generic " + XU.toLowerCase(),
      dF = "Generic " + bU.toLowerCase(),
      HF = "Konqueror",
      qF = "Oculus Browser",
      MF = "Vivaldi",
      mF = "Yandex",
      fF = "Whale",
      BF = "DuckDuckGo",
      zF = "Pale Moon",
      YF = "Waterfox",
      SF = "Brave",
      iF = "Claude",
      kF = "Codex",
      xF = "ChatGPT",
      GF = "Google Search App",
      vF = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      CF = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      yF = new RegExp(ZF, "i"),
      RF = new RegExp("PlayStation \\w+", "i"),
      OF = new RegExp("Nintendo \\w+", "i"),
      cF = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      TF = {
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
      JF = function(ww, Pw, Uw, Fw) {
        Pw = Pw || "";
        const Dw = function(ww) {
          return (null == ww ? void 0 : ww.brave) ? SF : null
        }(Uw);
        return Dw || ((null == Fw ? void 0 : Fw.detectGoogleSearchApp) && QU(ww, "GSA/") ? GF : QU(ww, " OPR/") && QU(ww, "Mini") ? "Opera Mini" : QU(ww, " OPR/") ? KF : cF.test(ww) ? DF : QU(ww, "IEMobile") || QU(ww, "WPDesktop") ? LF : QU(ww, "OculusBrowser") ? qF : QU(ww, "SamsungBrowser") ? uF : QU(ww, "Edge") || QU(ww, "Edg/") ? tF : QU(ww, "Vivaldi/") ? MF : QU(ww, "YaBrowser/") ? mF : QU(ww, "Whale/") ? fF : QU(ww, "DuckDuckGo/") || QU(ww, "Ddg/") ? BF : QU(ww, "Claude/") ? iF : QU(ww, "Codex/") ? kF : QU(ww, "ChatGPT/") ? xF : QU(ww, "FBIOS") ? "Facebook Mobile" : QU(ww, "UCWEB") || QU(ww, "UCBrowser") ? "UC Browser" : QU(ww, "CriOS") ? pF : QU(ww, "CrMo") || QU(ww, jF) ? jF : QU(ww, NU) && QU(ww, FF) ? gF : QU(ww, "FxiOS") ? QF : QU(ww.toLowerCase(), HF.toLowerCase()) ? HF : QU(ww, "Brave/") ? SF : ((ww, Pw) => Pw && QU(Pw, "Apple") || function(ww) {
          return QU(ww, FF) && !QU(ww, jF) && !QU(ww, NU)
        }(ww))(ww, Pw) ? QU(ww, XU) ? WF : FF : QU(ww, "PaleMoon/") ? zF : QU(ww, "Waterfox/") ? YF : QU(ww, eF) ? eF : QU(ww, "MSIE") || QU(ww, "Trident/") ? oF : QU(ww, "Gecko") ? eF : "")
      },
      VF = {
        [LF]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [tF]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [jF]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [pF]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [FF]: [vF],
        [WF]: [vF],
        [KF]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [eF]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [QF]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [HF]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [DF]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), vF],
        [gF]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [uF]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [qF]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [MF]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [mF]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [fF]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [SF]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [iF]: [CF],
        [kF]: [CF],
        [xF]: [CF],
        [BF]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [zF]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [YF]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [GF]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [oF]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      rF = function(ww, Pw, Uw, Fw) {
        const Dw = JF(ww, Pw, Uw, Fw),
          uw = VF[Dw];
        if (dU(uw)) return null;
        for (let jw = 0; uw.length > jw; jw++) {
          const Pw = ww.match(uw[jw]);
          if (Pw) return parseFloat(Pw[Pw.length - 2])
        }
        return null
      },
      IF = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ww => [ZF, ww && ww[1] || ""]],
        [new RegExp(hF, "i"), [hF, ""]],
        [new RegExp(EF, "i"), [EF, ""]],
        [cF, [DF, ""]],
        [new RegExp(nF, "i"), (ww, Pw) => {
          if (/Phone/.test(Pw) || /WPDesktop/.test(Pw)) return [sF, ""];
          if (new RegExp(XU).test(Pw) && !/IEMobile\b/.test(Pw)) return ["Windows Mobile", ""];
          const Uw = /Windows NT ([0-9.]+)/i.exec(Pw);
          if (Uw && Uw[1]) {
            let ww = TF[Uw[1]] || "";
            return /arm/i.test(Pw) && (ww = "RT"), [nF, ww]
          }
          return [nF, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ww => ww && ww[3] ? ["iOS", [ww[3], ww[4], ww[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ww => {
          let Pw = "";
          return ww && ww.length >= 3 && (Pw = dU(ww[2]) ? ww[3] : ww[2]), ["watchOS", Pw]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ww => ww && ww[2] ? [NU, [ww[2], ww[3], ww[4] || "0"].join(".")] : [NU, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ww => {
          const Pw = ["Mac OS X", ""];
          return ww && ww[1] && (Pw[1] = [ww[1], ww[2], ww[3] || "0"].join(".")), Pw
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      XF = function(ww) {
        for (let Pw = 0; IF.length > Pw; Pw++) {
          const [Uw, Fw] = IF[Pw], Dw = Uw.exec(ww), uw = Dw && (aU(Fw) ? Fw(Dw, ww) : Fw);
          if (uw) return uw
        }
        return ["", ""]
      },
      NF = function(ww) {
        return OF.test(ww) ? hF : RF.test(ww) ? EF : yF.test(ww) ? ZF : new RegExp(AF, "i").test(ww) ? AF : new RegExp("(Windows Phone|WPDesktop)", "i").test(ww) ? sF : /iPad/.test(ww) ? PF : /iPod/.test(ww) ? "iPod Touch" : /iPhone/.test(ww) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ww) ? UF : cF.test(ww) ? DF : /(kobo)\s(ereader|touch)/i.test(ww) ? "Kobo" : new RegExp(aF, "i").test(ww) ? aF : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ww) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ww) ? "Kindle Fire" : /(Android|ZTE)/i.test(ww) ? new RegExp(XU).test(ww) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ww) || /pixel[\daxl ]{1,6}/i.test(ww) && !/pixel c/i.test(ww) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ww) || /lmy47v/i.test(ww) && !/QTAQZ3/i.test(ww) ? NU : wF : new RegExp("(pda|Mobile)", "i").test(ww) ? lF : new RegExp(bU, "i").test(ww) && !new RegExp("Tablet pc", "i").test(ww) ? dF : ""
      },
      bF = function(ww, Pw) {
        var Uw;
        const Fw = NF(ww);
        return Fw === PF || Fw === wF || "Kobo" === Fw || "Kindle Fire" === Fw || Fw === dF ? bU : Fw === hF || Fw === ZF || Fw === EF || Fw === AF ? "Console" : Fw === UF ? "Wearable" : Fw ? XU : "Android" === (null == Pw ? void 0 : Pw.userAgentDataPlatform) && (null !== (Uw = null == Pw ? void 0 : Pw.maxTouchPoints) && void 0 !== Uw ? Uw : 0) > 0 ? 600 > Math.min(null !== (Dw = null == Pw ? void 0 : Pw.screenWidth) && void 0 !== Dw ? Dw : 0, null !== (uw = null == Pw ? void 0 : Pw.screenHeight) && void 0 !== uw ? uw : 0) / (null !== (jw = null == Pw ? void 0 : Pw.devicePixelRatio) && void 0 !== jw ? jw : 1) ? XU : bU : "Desktop";
        var Dw, uw, jw
      },
      wD = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      PD = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", wD],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", wD],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", wD],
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
      UD = "[Truncated]",
      FD = "[Unserializable]";

    function DD(ww) {
      let Pw = "";
      for (let Uw = 0; ww.length > Uw; Uw++) {
        const Fw = ww.charCodeAt(Uw);
        if (55296 > Fw || Fw > 56319) Pw += 56320 > Fw || Fw > 57343 ? ww[Uw] : "\ufffd";
        else {
          const Fw = ww.charCodeAt(Uw + 1);
          56320 > Fw || Fw > 57343 ? Pw += "\ufffd" : (Pw += ww[Uw] + ww[Uw + 1], Uw++)
        }
      }
      return Pw
    }

    function uD(ww, Pw) {
      if (!Pw) return ww;
      let Uw = [];
      try {
        Uw = Object.keys(Pw)
      } catch (ww) {
        Uw = []
      }
      for (const Fw of Uw) {
        let Uw;
        try {
          Uw = Pw[Fw]
        } catch (ww) {
          Uw = FD
        }
        Object.defineProperty(ww, Fw, {
          value: Uw,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ww
    }
    Date, Date;
    const jD = 3e5;
    var pD = class {
      record(ww) {
        if ("too-large" === ww.kind) return;
        if ("retry-later" !== ww.kind) return void this.reset();
        if (!ww.retryAfterMs) return;
        const Pw = this.isOpen(),
          Uw = Date.now(),
          Fw = Math.min(ww.retryAfterMs, jD);
        if (!Pw) return this._installedAt = Uw, void(this._until = Uw + Fw);
        this._until = Math.max(this._until, Math.min(Uw + Fw, this._installedAt + jD))
      }
      remainingMs() {
        const ww = Date.now();
        if (this._installedAt - 5e3 > ww) return this.reset(), 0;
        const Pw = Math.min(jD, Math.max(0, this._until - ww));
        return 0 === Pw && this.reset(), Pw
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
    const oD = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function LD(ww, Pw) {
      return "string" == typeof(Uw = ww) && oD.test(Uw) ? ww : Pw();
      var Uw
    }

    function KD(ww, Pw) {
      const Uw = new Error(Pw);
      try {
        Object.defineProperty(Uw, "name", {
          value: ww,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ww) {}
      return Uw
    }

    function tD(ww) {
      return ww ? ww.split("#")[0] : ww
    }

    function eD(ww) {
      try {
        return ww()
      } catch (ww) {
        return
      }
    }

    function QD(ww, Pw) {
      const Uw = setTimeout(ww, Pw);
      return null != Uw && Uw.unref && (null == Uw || Uw.unref()), Uw
    }

    function hD(ww, Pw, Uw) {
      return ED.apply(this, arguments)
    }

    function ED() {
      return (ED = cU((function*(ww, Pw, Uw) {
        let Fw;
        try {
          return yield Promise.race([ww, new Promise(((ww, Dw) => {
            Fw = QD((() => {
              try {
                null == Uw || Uw(), ww()
              } catch (ww) {
                Dw(ww)
              }
            }), Pw)
          }))])
        } finally {
          clearTimeout(Fw)
        }
      }))).apply(this, arguments)
    }

    function ZD(ww) {
      return ZD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, ZD(ww)
    }

    function gD(ww, Pw, Uw) {
      return (Pw = function(ww) {
        var Pw = function(ww) {
          if ("object" != ZD(ww) || !ww) return ww;
          var Pw = ww[Symbol.toPrimitive];
          if (void 0 !== Pw) {
            var Uw = Pw.call(ww, "string");
            if ("object" != ZD(Uw)) return Uw;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ww)
        }(ww);
        return "symbol" == ZD(Pw) ? Pw : Pw + ""
      }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function WD(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function nD(ww) {
      for (var Pw = 1; arguments.length > Pw; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? WD(Object(Uw), !0).forEach((function(Pw) {
          gD(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : WD(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }
    let sD, aD, AD, lD;

    function dD(ww) {
      var Pw;
      const Uw = globalThis._posthogChunkIds,
        Fw = globalThis._debugIds;
      if (!Uw && !Fw) return;
      const Dw = Uw ? Object.keys(Uw) : [],
        uw = Fw ? Object.keys(Fw) : [];
      if (lD && HD(Uw, Dw, aD) && HD(Fw, uw, AD)) return lD;
      aD = Uw ? nD({}, Uw) : void 0, AD = Fw ? nD({}, Fw) : void 0, lD = {}, null !== (Pw = sD) && void 0 !== Pw || (sD = {});
      const jw = (Pw, Uw) => {
        for (const Dw of Pw) {
          const Pw = Uw[Dw];
          if (!Pw) continue;
          const uw = null == sD ? void 0 : sD[Dw];
          if (uw) {
            lD[uw] = Pw;
            continue
          }
          const jw = ww(Dw);
          for (let ww = jw.length - 1; ww >= 0; ww--) {
            var Fw;
            const Uw = null === (Fw = jw[ww]) || void 0 === Fw ? void 0 : Fw.filename;
            if (Uw) {
              lD[Uw] = Pw, sD[Dw] = Uw;
              break
            }
          }
        }
      };
      return Fw && jw(uw, Fw), Uw && jw(Dw, Uw), lD
    }

    function HD(ww, Pw, Uw) {
      return ww && Uw ? Pw.length === Object.keys(Uw).length && Pw.every((Pw => ww[Pw] === Uw[Pw])) : ww === Uw
    }
    var qD = class {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ww, this.stackParser = Pw, this.modifiers = Uw
      }
      buildFromUnknown(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Uw = Pw && Pw.mechanism || {
            handled: !0,
            type: "generic"
          },
          Fw = this.buildCoercingContext(Uw, Pw, 0).apply(ww),
          Dw = this.buildParsingContext(Pw),
          uw = this.parseStacktrace(Fw, Dw);
        return {
          $exception_list: this.convertToExceptionList(uw, Uw),
          $exception_level: "error"
        }
      }
      modifyFrames(ww) {
        var Pw = this;
        return cU((function*() {
          for (const Uw of ww) Uw.stacktrace && Uw.stacktrace.frames && sU(Uw.stacktrace.frames) && (Uw.stacktrace.frames = yield Pw.applyModifiers(Uw.stacktrace.frames));
          return ww
        }))()
      }
      coerceFallback(ww) {
        var Pw;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Pw = ww.syntheticException) || void 0 === Pw ? void 0 : Pw.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ww, Pw) {
        var Uw;
        let Fw, Dw;
        if (null != ww.cause && (Fw = this.parseStacktrace(ww.cause, Pw)), "" != ww.stack && null != ww.stack) try {
          Dw = this.applyChunkIds(this.stackParser(ww.stack, ww.synthetic ? Pw.skipFirstLines : 0), Pw.chunkIdMap)
        } catch (ww) {}
        return nD(nD({}, ww), {}, {
          cause: Fw,
          stack: Dw,
          errors: null === (Uw = ww.errors) || void 0 === Uw ? void 0 : Uw.map((ww => this.parseStacktrace(ww, Pw)))
        })
      }
      applyChunkIds(ww, Pw) {
        return ww.map((ww => (ww.filename && Pw && (ww.chunk_id = Pw[ww.filename]), ww)))
      }
      applyCoercers(ww, Pw) {
        for (const Uw of this.coercers)
          if (Uw.match(ww)) return Uw.coerce(ww, Pw);
        return this.coerceFallback(Pw)
      }
      applyModifiers(ww) {
        var Pw = this;
        return cU((function*() {
          let Uw = ww;
          for (const ww of Pw.modifiers) Uw = yield ww(Uw);
          return Uw
        }))()
      }
      convertToExceptionList(ww, Pw) {
        const Uw = [],
          Fw = (ww, Dw, uw) => {
            var jw;
            const pw = Uw.length,
              ow = void 0 === Dw ? nD(nD({
                type: "string" == typeof Pw.type && Pw.type.length > 0 ? Pw.type : "generic"
              }, "boolean" == typeof Pw.handled ? {
                handled: Pw.handled
              } : void 0 === Pw.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Pw.synthetic ? Pw.synthetic : ww.synthetic,
                exception_id: pw
              }) : {
                type: "chained",
                source: uw,
                synthetic: ww.synthetic,
                exception_id: pw,
                parent_id: Dw
              },
              Lw = {
                type: ww.type,
                value: ww.value,
                mechanism: ow
              };
            ww.stack && (Lw.stacktrace = {
              type: "raw",
              frames: ww.stack
            }), Uw.push(Lw), ww.cause && Fw(ww.cause, pw, "cause");
            for (const Pw of null !== (jw = ww.errors) && void 0 !== jw ? jw : []) Fw(Pw, pw, "member")
          };
        return Fw(ww), Uw
      }
      buildParsingContext(ww) {
        var Pw;
        return {
          chunkIdMap: dD(this.stackParser),
          skipFirstLines: null !== (Pw = ww.skipFirstLines) && void 0 !== Pw ? Pw : 1
        }
      }
      getAggregateErrors(ww) {
        try {
          if (xU(ww)) {
            let Uw = Object.getPrototypeOf(ww);
            for (let Fw = 0; Uw && 100 > Fw; Fw++) {
              var Pw;
              const Fw = null === (Pw = Object.getOwnPropertyDescriptor(Uw, "constructor")) || void 0 === Pw ? void 0 : Pw.value;
              if ("function" == typeof Fw && "AggregateError" === Fw.name) {
                const Pw = ww.errors;
                return sU(Pw) ? Pw : void 0
              }
              Uw = Object.getPrototypeOf(Uw)
            }
          }
        } catch (ww) {}
      }
      buildCoercingContext(ww, Pw) {
        var Uw = this;
        let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Dw = 0,
          uw = 0,
          jw = !1;
        const pw = new Set,
          ow = [],
          Lw = {},
          Kw = function(ww, Pw) {
            let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Kw = tw(Pw, Fw),
              ew = Kw.apply;
            if (Kw.apply = Pw => {
                ow.push(ww);
                try {
                  return ew(Pw)
                } finally {
                  ow.pop()
                }
              }, Fw > 4 || Fw > 0 && -1 !== ow.indexOf(ww)) return Uw.coerceFallback(Kw);
            const Qw = "object" == typeof ww && null !== ww || "function" == typeof ww;
            if (0 === Fw && Dw >= 50 || Qw && pw.has(ww)) return;
            Qw && pw.add(ww), 0 === Fw && Dw++;
            const hw = Uw.getAggregateErrors(ww);
            let Ew, Zw;
            jw || (jw = !!hw);
            try {
              if (Ew = Uw.applyCoercers(ww, Kw), !Ew) throw Lw
            } catch (ww) {
              if (ww === Lw) return void(0 === Fw && Dw--);
              if (!jw) throw ww;
              Ew = Uw.coerceFallback(Kw)
            }
            if (!hw || Dw >= 50) return Ew;
            try {
              Zw = hw.length
            } catch (ww) {
              return Ew
            }
            if (!Number.isInteger(Zw) || 0 > Zw || Zw > 4294967295) return Ew;
            const gw = [];
            for (let jw = 0; 50 > Dw && 1e3 > uw && Zw > jw; jw++) {
              let Fw;
              uw++;
              try {
                Fw = Kw.next(hw[jw])
              } catch (ww) {
                Dw++, Fw = Uw.coerceFallback(tw(Pw + 1))
              }
              Fw && gw.push(Fw)
            }
            return nD(nD({}, Ew), {}, {
              errors: gw
            })
          },
          tw = function(Uw) {
            let Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return nD(nD({}, Pw), {}, {
              syntheticException: 0 == Uw ? Pw.syntheticException : void 0,
              mechanism: 0 == Uw ? ww : {},
              apply(ww) {
                const Pw = Kw(ww, Uw, Fw + 1);
                if (!Pw) throw Lw;
                return Pw
              },
              next: ww => Kw(ww, Uw + 1)
            })
          },
          ew = tw(Fw);
        return nD(nD({}, ew), {}, {
          apply: ww => {
            var Pw;
            return null !== (Pw = Kw(ww, Fw)) && void 0 !== Pw ? Pw : this.coerceFallback(ew)
          }
        })
      }
    };
    const MD = /^([a-z][a-z0-9.+-]+):/i,
      mD = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function fD(ww) {
      if (!ww || "<anonymous>" === ww) return !1;
      const Pw = MD.exec(ww);
      return !Pw || mD.includes(Pw[1].toLowerCase())
    }

    function BD(ww, Pw, Uw, Fw, Dw) {
      const uw = {
        platform: ww,
        filename: Pw,
        function: "<anonymous>" === Uw ? "?" : Uw,
        in_app: fD(Pw)
      };
      return dU(Fw) || (uw.lineno = Fw), dU(Dw) || (uw.colno = Dw), uw
    }
    const zD = (ww, Pw) => {
        const Uw = -1 !== ww.indexOf("safari-extension"),
          Fw = -1 !== ww.indexOf("safari-web-extension");
        return Uw || Fw ? [-1 !== ww.indexOf("@") ? ww.split("@")[0] : "?", Uw ? `safari-extension:${Pw}` : `safari-web-extension:${Pw}`] : [ww, Pw]
      },
      YD = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      SD = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      iD = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      kD = (ww, Pw) => {
        const Uw = YD.exec(ww);
        if (Uw) {
          const [, ww, Fw, Dw] = Uw;
          return BD(Pw, ww, "?", +Fw, +Dw)
        }
        const Fw = SD.exec(ww);
        if (Fw) {
          if (Fw[2] && 0 === Fw[2].indexOf("eval")) {
            const ww = iD.exec(Fw[2]);
            ww && (Fw[2] = ww[1], Fw[3] = ww[2], Fw[4] = ww[3])
          }
          const [ww, Uw] = zD(Fw[1] || "?", Fw[2]);
          return BD(Pw, Uw, ww, Fw[3] ? +Fw[3] : void 0, Fw[4] ? +Fw[4] : void 0)
        }
      },
      xD = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      GD = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      vD = (ww, Pw) => {
        const Uw = xD.exec(ww);
        if (Uw) {
          if (Uw[3] && Uw[3].indexOf(" > eval") > -1) {
            const ww = GD.exec(Uw[3]);
            ww && (Uw[1] = Uw[1] || "eval", Uw[3] = ww[1], Uw[4] = ww[2], Uw[5] = "")
          }
          let ww = Uw[3],
            Fw = Uw[1] || "?";
          return [Fw, ww] = zD(Fw, ww), BD(Pw, ww, Fw, Uw[4] ? +Uw[4] : void 0, Uw[5] ? +Uw[5] : void 0)
        }
      },
      CD = /\(error: (.*)\)/;

    function yD(ww, Pw) {
      return ww.filename === Pw.filename && ww.function === Pw.function && ww.module === Pw.module && ww.lineno === Pw.lineno && ww.colno === Pw.colno
    }

    function RD(ww) {
      for (let Pw = 1; 10 >= Pw; Pw++) {
        const Uw = ww.length - 2 * Pw;
        if (0 > Uw) break;
        let Fw = !0;
        for (let Dw = 0; Pw > Dw; Dw++)
          if (!yD(ww[Uw + Dw], ww[Uw + Pw + Dw])) {
            Fw = !1;
            break
          } if (Fw) {
          for (let Fw = 0; Pw > Fw; Fw++) ww[Uw + Fw] = ww[Uw + Pw + Fw];
          return ww.length = Uw + Pw, {
            start: Uw,
            length: Pw
          }
        }
      }
    }

    function OD(ww, Pw) {
      const Uw = Pw.start + Pw.length,
        Fw = TD(ww, Pw);
      Fw && ww.splice(Uw + Fw === ww.length ? Uw : Pw.start, Fw)
    }

    function cD(ww, Pw) {
      let Uw = Pw.start;
      for (; Uw > 0 && yD(ww[Uw - 1], ww[Uw - 1 + Pw.length]);) Uw--;
      return Pw.start - Uw
    }

    function TD(ww, Pw) {
      const Uw = Pw.start + Pw.length;
      let Fw = Uw;
      for (; ww.length > Fw && yD(ww[Fw], ww[Fw - Pw.length]);) Fw++;
      return Fw - Uw
    }

    function JD(ww, Pw) {
      const Uw = Pw[0];
      let Fw = ww.length - (Uw ? cD(ww, Uw) : 0);
      for (const Dw of Pw) Fw -= TD(ww, Dw);
      return Fw
    }

    function VD(ww, Pw, Uw) {
      for (let Fw = 0; ww.length > Fw; Fw++) {
        const Dw = ww[(Pw + Fw) % ww.length],
          uw = ww[(Uw + Fw) % ww.length];
        if (Dw !== uw) return uw > Dw
      }
      return !1
    }
    var rD = class {
        match(ww) {
          return this.isDOMException(ww) || this.isDOMError(ww)
        }
        coerce(ww, Pw) {
          const Uw = HU(ww.stack);
          return {
            type: this.getType(ww),
            value: this.getValue(ww),
            stack: Uw ? ww.stack : void 0,
            cause: ww.cause ? Pw.next(ww.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ww) {
          return this.isDOMError(ww) ? "DOMError" : "DOMException"
        }
        getValue(ww) {
          const Pw = ww.name || (this.isDOMError(ww) ? "DOMError" : "DOMException");
          return ww.message ? `${Pw}: ${ww.message}` : Pw
        }
        isDOMException(ww) {
          return kU(ww, "DOMException")
        }
        isDOMError(ww) {
          return kU(ww, "DOMError")
        }
      },
      ID = class {
        match(ww) {
          return xU(ww)
        }
        coerce(ww, Pw) {
          var Uw;
          const Fw = this.getStack(ww),
            Dw = void 0 === Fw ? null === (Uw = Pw.syntheticException) || void 0 === Uw ? void 0 : Uw.stack : void 0,
            uw = !!Dw;
          return {
            type: this.getType(ww),
            value: this.getMessage(ww, Pw),
            stack: null != Fw ? Fw : Dw,
            cause: ww.cause ? Pw.next(ww.cause) : void 0,
            synthetic: uw
          }
        }
        getType(ww) {
          return ww.name || ww.constructor.name
        }
        getMessage(ww, Pw) {
          const Uw = ww.message;
          return String(Uw.error && "string" == typeof Uw.error.message ? Uw.error.message : Uw)
        }
        getStack(ww) {
          try {
            const Pw = ww.stacktrace;
            if ("string" == typeof Pw && Pw.length > 0) return Pw;
            const Uw = ww.stack;
            return "string" == typeof Uw && Uw.length > 0 ? Uw : void 0
          } catch (ww) {
            return
          }
        }
      },
      XD = class {
        match(ww) {
          return !!kU(ww, "ErrorEvent") && (null != ww.error || this._hasUsableMessage(ww))
        }
        coerce(ww, Pw) {
          var Uw;
          if (null != ww.error) return Pw.apply(ww.error);
          const Fw = Pw.apply(ww.message);
          return nD(nD({}, Fw), {}, {
            stack: null !== (Uw = this._buildLocationStack(ww)) && void 0 !== Uw ? Uw : Fw.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ww) {
          return HU(ww.message) && ww.message.length > 0
        }
        _buildLocationStack(ww) {
          var Pw, Uw;
          const Fw = ww,
            Dw = null !== (Pw = Fw.lineno) && void 0 !== Pw ? Pw : 0,
            uw = null !== (Uw = Fw.colno) && void 0 !== Uw ? Uw : 0;
          if (HU(Fw.filename) && 0 !== Fw.filename.length && 0 !== Dw) return `Error\n    at ${Fw.filename}:${Dw}:${uw}`
        }
      };
    const ND = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var bD = class {
      match(ww) {
        return "string" == typeof ww
      }
      coerce(ww, Pw) {
        var Uw;
        const [Fw, Dw] = this.getInfos(ww);
        return {
          type: null != Fw ? Fw : "Error",
          value: null != Dw ? Dw : ww,
          stack: null === (Uw = Pw.syntheticException) || void 0 === Uw ? void 0 : Uw.stack,
          synthetic: !0
        }
      }
      getInfos(ww) {
        let Pw = "Error",
          Uw = ww;
        const Fw = ww.match(ND);
        return Fw && (Pw = Fw[1], Uw = Fw[2]), [Pw, Uw]
      }
    };
    const wu = ["fatal", "error", "warning", "log", "info", "debug"];

    function Pu(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Uw = Object.keys(ww);
      if (Uw.sort(), !Uw.length) return "[object has no keys]";
      for (let Fw = Uw.length; Fw > 0; Fw--) {
        const ww = Uw.slice(0, Fw).join(", ");
        if (Pw >= ww.length) return Fw === Uw.length ? ww : ww.length > Pw ? `${ww.slice(0,Pw)}...` : ww
      }
      return ""
    }
    var Uu = class {
        match(ww) {
          return "object" == typeof ww && null !== ww
        }
        coerce(ww, Pw) {
          var Uw, Fw;
          const Dw = this.getErrorPropertyFromObject(ww);
          return Dw ? Pw.apply(Dw) : {
            type: this.getType(ww),
            value: this.getValue(ww),
            stack: null !== (Uw = this.getStack(ww)) && void 0 !== Uw ? Uw : null === (Fw = Pw.syntheticException) || void 0 === Fw ? void 0 : Fw.stack,
            level: this.isSeverityLevel(ww.level) ? ww.level : "error",
            synthetic: !0
          }
        }
        getType(ww) {
          if (GU(ww)) return ww.constructor.name;
          const Pw = "name" in ww ? ww.name : void 0;
          return HU(Pw) && !qU(Pw) ? Pw : "Error"
        }
        getValue(ww) {
          if ("name" in ww && "string" == typeof ww.name) {
            let Pw = `'${ww.name}' captured as exception`;
            return "message" in ww && "string" == typeof ww.message && (Pw += ` with message: '${ww.message}'`), Pw
          }
          if ("message" in ww && "string" == typeof ww.message) return ww.message;
          const Pw = this.getObjectClassName(ww);
          return `${Pw&&"Object"!==Pw?`'${Pw}'`:"Object"} captured as exception with keys: ${Pu(ww)}`
        }
        isSeverityLevel(ww) {
          return HU(ww) && !qU(ww) && wu.indexOf(ww) >= 0
        }
        getStack(ww) {
          try {
            return HU(ww.stacktrace) && ww.stacktrace.length > 0 ? ww.stacktrace : HU(ww.stack) && ww.stack.length > 0 ? ww.stack : void 0
          } catch (ww) {
            return
          }
        }
        getErrorPropertyFromObject(ww) {
          for (const Pw in ww)
            if ({}.hasOwnProperty.call(ww, Pw)) {
              const Uw = ww[Pw];
              if (xU(Uw)) return Uw
            }
        }
        getObjectClassName(ww) {
          try {
            const Pw = Object.getPrototypeOf(ww);
            return Pw ? Pw.constructor.name : void 0
          } catch (ww) {
            return
          }
        }
      },
      Fu = class {
        match(ww) {
          return GU(ww)
        }
        coerce(ww, Pw) {
          var Uw;
          const Fw = ww.constructor.name;
          return {
            type: Fw,
            value: `${Fw} captured as exception with keys: ${Pu(ww)}`,
            stack: null === (Uw = Pw.syntheticException) || void 0 === Uw ? void 0 : Uw.stack,
            synthetic: !0
          }
        }
      },
      Du = class {
        match(ww) {
          return iU(ww)
        }
        coerce(ww, Pw) {
          var Uw;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ww)}`,
            stack: null === (Uw = Pw.syntheticException) || void 0 === Uw ? void 0 : Uw.stack,
            synthetic: !0
          }
        }
      },
      uu = class {
        match(ww) {
          return kU(ww, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ww)
        }
        isCustomEventWrappingRejection(ww) {
          if (!GU(ww)) return !1;
          try {
            const Pw = ww.detail;
            return null != Pw && "object" == typeof Pw && "reason" in Pw
          } catch (ww) {
            return !1
          }
        }
        coerce(ww, Pw) {
          var Uw;
          const Fw = this.getUnhandledRejectionReason(ww);
          return iU(Fw) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Fw)}`,
            stack: null === (Uw = Pw.syntheticException) || void 0 === Uw ? void 0 : Uw.stack,
            synthetic: !0
          } : Pw.apply(Fw)
        }
        getUnhandledRejectionReason(ww) {
          try {
            if ("reason" in ww) return ww.reason;
            if ("detail" in ww && null != ww.detail && "object" == typeof ww.detail && "reason" in ww.detail) return ww.detail.reason
          } catch (ww) {}
          return ww
        }
      };
    const ju = "$message",
      pu = "$timestamp",
      ou = new Set([ju, pu]),
      Lu = {
        enabled: !0,
        max_bytes: 32768
      };

    function Ku(ww) {
      var Pw;
      return ww ? {
        enabled: null !== (Pw = ww.enabled) && void 0 !== Pw ? Pw : Lu.enabled,
        max_bytes: eu(ww.max_bytes, Lu.max_bytes)
      } : nD({}, Lu)
    }
    var tu = class {
      constructor(ww) {
        this._entries = [], this._totalBytes = 0, this._config = Ku(ww)
      }
      setConfig(ww) {
        this._config = Ku(ww), this._trimToMaxBytes()
      }
      add(ww) {
        const Pw = function(ww) {
          let Pw;
          try {
            Pw = ZU(ww)
          } catch (ww) {
            return
          }
          try {
            const ww = JSON.parse(Pw);
            if (!AU(ww)) return;
            const Uw = ww,
              Fw = Uw[ju],
              Dw = Uw[pu];
            if (!HU(Fw) || 0 === Fw.trim().length) return;
            if (!HU(Dw) && !fU(Dw)) return;
            return {
              step: Uw,
              json: Pw
            }
          } catch (ww) {
            return
          }
        }(ww);
        if (!Pw) return;
        const Uw = function(ww) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ww).length;
          const Pw = encodeURIComponent(ww);
          let Uw = 0;
          for (let Fw = 0; Pw.length > Fw; Fw++) "%" === Pw[Fw] ? (Uw += 1, Fw += 2) : Uw += 1;
          return Uw
        }(Pw.json);
        Uw > this._config.max_bytes || (this._entries.push({
          step: Pw.step,
          bytes: Uw
        }), this._totalBytes += Uw, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ww => ww.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ww = this._entries.shift();
          ww && (this._totalBytes -= ww.bytes)
        }
      }
    };

    function eu(ww, Pw) {
      if (!fU(ww) || 1 / 0 === ww || -1 / 0 === ww) return Pw;
      const Uw = Math.floor(ww);
      return 0 > Uw ? Pw : Uw
    }
    const Qu = ww => {
      if ("string" != typeof ww) return ww;
      try {
        return JSON.parse(ww)
      } catch (Dw) {
        return ww
      }
    };

    function hu(ww) {
      return "string" == typeof ww || ww
    }

    function Eu(ww) {
      return "string" == typeof ww ? ww : void 0
    }
    const Zu = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      gu = "NativeGzipValidationError",
      Wu = ww => ww.length >= 2 && 31 === ww[0] && 139 === ww[1],
      nu = (ww, Pw) => ww === KU.GZipJS || Pw === KU.GZipJS || "gzip" === Pw,
      su = ww => !(!ww || "object" != typeof ww) && "NotReadableError" === ("name" in ww ? String(ww.name) : "");
    let au;
    const Au = ww => {
        throw KD(gu, `Native gzip produced invalid output: ${ww}`)
      },
      lu = (du = cU((function*(ww, Pw) {
        18 > ww.size && Au("too-short");
        const Uw = new Uint8Array(yield ww.slice(0, 10).arrayBuffer());
        Wu(Uw) && 8 === Uw[2] || Au("invalid-header");
        const Fw = new DataView(yield ww.slice(ww.size - 8).arrayBuffer());
        Fw.getUint32(0, !0) !== (ww => {
          const Pw = (() => {
            if (au) return au;
            au = [];
            for (let ww = 0; 256 > ww; ww++) {
              let Pw = ww;
              for (let ww = 0; 8 > ww; ww++) Pw = 1 & Pw ? 3988292384 ^ Pw >>> 1 : Pw >>> 1;
              au[ww] = Pw >>> 0
            }
            return au
          })();
          let Uw = 4294967295;
          for (let Fw = 0; ww.length > Fw; Fw++) Uw = Pw[255 & (Uw ^ ww[Fw])] ^ Uw >>> 8;
          return (4294967295 ^ Uw) >>> 0
        })(Pw) && Au("invalid-crc");
        const Dw = Pw.length >>> 0;
        Fw.getUint32(4, !0) !== Dw && Au("invalid-size")
      })), function(ww, Pw) {
        return du.apply(this, arguments)
      });
    var du;

    function Hu() {
      return Hu = cU((function*(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Pw = (new TextEncoder).encode(ww),
            Uw = new globalThis.CompressionStream("gzip"),
            Dw = Uw.writable.getWriter(),
            uw = Dw.write(Pw).then((() => Dw.close())).catch((Fw = cU((function*(ww) {
              try {
                yield Dw.abort(ww)
              } catch (ww) {}
              throw ww
            })), function(ww) {
              return Fw.apply(this, arguments)
            })),
            jw = new Response(Uw.readable).blob(),
            [pw] = yield Promise.all([jw, uw]);
          return yield lu(pw, Pw), pw
        } catch (ww) {
          if (null == Uw ? void 0 : Uw.rethrow) throw ww;
          return Pw && console.error("Failed to gzip compress data", ww), null
        }
        var Fw
      })), Hu.apply(this, arguments)
    }

    function qu(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if ({}.hasOwnProperty.call(ww, Fw)) {
            if (Pw.includes(Fw)) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; uw.length > Fw; Fw++) Pw.includes(Uw = uw[Fw]) || {}.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    const Mu = "[redacted]",
      mu = /^[A-Za-z0-9+/\n\r]+=*$/,
      fu = /^[A-Za-z0-9_-]+={0,2}$/,
      Bu = /[-_]/,
      zu = /^data:[^,\s]*;base64,/i,
      Yu = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Su = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      iu = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      ku = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      xu = /[\s<>"]/,
      Gu = new RegExp(ku.source, "i"),
      vu = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Cu = new RegExp(`^${vu.source}`, "i"),
      yu = new RegExp(vu.source, "gi"),
      Ru = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Ou = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      cu = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Tu = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Ju = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Vu = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      ru = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Iu = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Xu = /\d+/g,
      Nu = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      bu = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function wj(ww) {
      return function(ww) {
        return iu.test(ww)
      }(ww) || Ru.test(ww) || Ou.test(ww)
    }

    function Pj(ww) {
      return ww.split("&", 129).length > 128
    }

    function Uj(ww, Pw, Uw) {
      return wj(ww) || Pw.includes(";") && function(ww) {
        return ww.split(";").some((ww => wj(ww.split("=", 1)[0])))
      }(Pw) ? Mu : Gu.test(Pw) ? Uw ? oj(Pw, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Mu : Pw
    }

    function Fj(ww, Pw) {
      const Uw = new URLSearchParams;
      let Fw = !1,
        Dw = !1;
      for (const [uw, jw] of new URLSearchParams(ww)) {
        const ww = Lj(uw),
          pw = Lj(jw);
        Fw || (Fw = ww !== uw || pw !== jw);
        const ow = Uj(ww, pw, Pw);
        Fw || (Fw = ow !== pw), Dw = wj(ww) || ow !== pw, Uw.append(ww, ow)
      }
      return {
        changed: Fw,
        lastFieldSensitive: Dw,
        serialized: Uw.toString()
      }
    }

    function Dj(ww, Pw) {
      if (!ww.includes("=")) return {
        value: uj(ww, Pw),
        lastFieldSensitive: !1
      };
      const Uw = Fj(ww, Pw);
      return {
        value: Uw.changed ? Uw.serialized : ww,
        lastFieldSensitive: Uw.lastFieldSensitive
      }
    }

    function uj(ww, Pw) {
      return Pw ? oj(ww, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Gu.test(ww) ? Mu : ww
    }

    function jj(ww, Pw, Uw) {
      return "#" === ww ? !Pw.fragment && (Pw.fragment = !0) : "?" === ww && (Pw.fragment ? "=" !== Uw && !Pw.fragmentQuery && (Pw.fragmentQuery = !0) : !Pw.query && (Pw.query = !0))
    }

    function pj(ww, Pw) {
      var Uw;
      if (ww.length > 8192 && Cu.test(ww)) return Mu;
      const {
        address: Fw,
        suffix: Dw
      } = Pw.stripPunctuation ? function(ww) {
        let Pw = ww.length;
        for (; Pw > 0 && ".,;:!?)]}'".includes(ww[Pw - 1]);) Pw--;
        return {
          address: ww.slice(0, Pw),
          suffix: ww.slice(Pw)
        }
      }(ww) : {
        address: ww,
        suffix: ""
      };
      let uw;
      try {
        uw = new URL(Fw)
      } catch (ww) {
        return Mu + Dw
      }
      const jw = uw.search.slice(1),
        pw = "" !== uw.hash,
        ow = function(ww) {
          const Pw = ww.slice(1),
            Uw = Pw.indexOf("?");
          return 0 > Uw ? {
            head: Pw,
            tail: null
          } : {
            head: Pw.slice(0, Uw),
            tail: Pw.slice(Uw + 1)
          }
        }(uw.hash);
      if (Pj(jw) || Pj(ow.head) || Pj(null !== (Uw = ow.tail) && void 0 !== Uw ? Uw : "")) return Mu + Dw;
      let Lw = !1;
      (uw.username || uw.password) && (uw.username = Mu, uw.password = "", Lw = !0);
      const Kw = Fj(jw, Pw.allowNestedUrls);
      Kw.changed && (uw.search = Kw.serialized, Lw = !0);
      const tw = Dj(ow.head, Pw.allowNestedUrls),
        ew = null === ow.tail ? null : (Qw = ow.tail, tw.lastFieldSensitive ? {
          value: "" === Qw ? "" : Mu,
          lastFieldSensitive: !0
        } : Dj(Qw, Pw.allowNestedUrls));
      var Qw;
      const hw = null === ew ? tw.value : `${tw.value}?${ew.value}`;
      hw !== uw.hash.slice(1) && (uw.hash = hw, Lw = !0);
      const Ew = pw ? null != ew ? ew : tw : Kw;
      return (Lw ? Lj(uw.toString()) : Fw) + (Ew.lastFieldSensitive ? "" : Dw)
    }

    function oj(ww, Pw) {
      return ww.replace(ku, (Uw => function(ww, Pw) {
        const Uw = function(ww) {
          if (!ww.includes("://")) return [];
          const Pw = [...ww.matchAll(yu)].map((ww => ww.index)),
            Uw = [],
            Fw = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Dw = 0,
            uw = !1,
            jw = "";
          for (let pw = 0; ww.length > pw && Pw.length > Dw; pw++) {
            Pw[Dw] === pw && (pw > 0 && "=" !== jw && Uw.push(pw), Dw++);
            const ow = ww[pw];
            jj(ow, Fw, jw) ? (jw = ow, uw = !0) : uw && "=&".includes(ow) && (jw = ow)
          }
          return Uw
        }(ww);
        if (0 === Uw.length) return pj(ww, Pw);
        let Fw = "",
          Dw = 0;
        for (const uw of Uw) Fw += pj(ww.slice(Dw, uw), nD(nD({}, Pw), {}, {
          stripPunctuation: !1
        })), Dw = uw;
        return Fw + pj(ww.slice(Dw), Pw)
      }(Uw, nD(nD({}, Pw), {}, {
        stripPunctuation: Pw.stripPunctuation && Uw.length !== ww.length
      }))))
    }

    function Lj(ww) {
      return ww.replace(Su, Mu)
    }

    function Kj(ww) {
      let Pw = 0,
        Uw = !1;
      for (let Fw = ww.length - 1; Fw >= 0; Fw--) {
        let Dw = ww.charCodeAt(Fw) - 48;
        if (0 > Dw || Dw > 9) return !1;
        Uw && (Dw *= 2, Dw > 9 && (Dw -= 9)), Pw += Dw, Uw = !Uw
      }
      return Pw % 10 == 0
    }

    function tj(ww) {
      const Pw = [];
      for (let uw = Xu.exec(ww); null !== uw; uw = Xu.exec(ww)) Pw.push({
        digits: uw[0],
        start: uw.index,
        end: uw.index + uw[0].length
      });
      let Uw = "",
        Fw = 0,
        Dw = 0;
      for (; Pw.length > Dw;) {
        let uw = "",
          jw = -1;
        for (let ww = Dw; Pw.length > ww && (uw += Pw[ww].digits, 19 >= uw.length); ww++) uw.length >= 13 && Kj(uw) && (jw = ww);
        0 > jw ? Dw++ : (Uw += ww.slice(Fw, Pw[Dw].start) + Mu, Fw = Pw[jw].end, Dw = jw + 1)
      }
      return Uw + ww.slice(Fw)
    }
    const ej = {}.propertyIsEnumerable;

    function Qj(ww, Pw) {
      try {
        return Zj(ww, Pw, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ww) {
        return []
      }
    }

    function hj(ww, Pw, Uw, Fw) {
      if (0 >= Uw.remainingNodes) return {
        stringValue: UD
      };
      if (Uw.remainingNodes--, zU(ww)) return {
        boolValue: ww
      };
      if ("bigint" == typeof ww) return function(ww, Pw) {
        const Uw = ww.toString(),
          Fw = BigInt("9223372036854775808");
        return ww >= Fw || -Fw > ww ? (null == Pw || Pw.debug(`Attribute ${Uw} is outside the int64 range; encoding it as a string`), {
          stringValue: Uw
        }) : {
          intValue: Uw
        }
      }(ww, Pw);
      if ("number" == typeof ww) {
        if (!Number.isFinite(ww)) return {
          stringValue: String(ww)
        };
        if (Number.isInteger(ww)) {
          if (Number.isSafeInteger(ww)) return {
            intValue: String(ww)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ww)
          };
          const Uw = BigInt(ww).toString();
          return ww >= 0x8000000000000000 || -0x8000000000000000 > ww ? (null == Pw || Pw.debug(`Attribute ${Uw} is outside the int64 range; encoding it as a string`), {
            stringValue: Uw
          }) : {
            intValue: Uw
          }
        }
        return {
          doubleValue: ww
        }
      }
      if ("string" == typeof ww) return {
        stringValue: DD(ww)
      };
      if ("function" == typeof ww) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ww) return {
        stringValue: String(ww)
      };
      if ("object" == typeof ww && null !== ww) {
        if (Uw.ancestors.has(ww)) return {
          stringValue: "[Circular]"
        };
        if (Fw >= 20) return {
          stringValue: UD
        };
        if (ww instanceof Date) {
          const Pw = ww.getTime(),
            Uw = Number.isFinite(Pw) ? ww.toISOString() : String(ww);
          return {
            stringValue: "string" == typeof Uw ? DD(Uw) : String(Uw)
          }
        }
        Uw.ancestors.add(ww);
        try {
          try {
            const Dw = ww.toJSON;
            if ("function" == typeof Dw) return hj(Dw.call(ww), Pw, Uw, Fw + 1)
          } catch (ww) {}
          return sU(ww) ? {
            arrayValue: {
              values: Ej(ww, Pw, Uw, Fw + 1)
            }
          } : {
            kvlistValue: {
              values: Zj(ww, Pw, Uw, Fw + 1)
            }
          }
        } finally {
          Uw.ancestors.delete(ww)
        }
      }
      return {
        stringValue: DD(String(ww))
      }
    }

    function Ej(ww, Pw, Uw, Fw) {
      const Dw = [],
        uw = Math.min(ww.length, 1e3);
      let jw = 0;
      for (; uw > jw && Uw.remainingNodes > 0; jw++) try {
        const uw = jw in ww ? ww[jw] : void 0;
        if (mU(uw)) continue;
        Dw.push(hj(uw, Pw, Uw, Fw))
      } catch (ww) {
        Dw.push({
          stringValue: FD
        })
      }
      return ww.length > jw && Dw.push({
        stringValue: UD
      }), Dw
    }

    function Zj(ww, Pw, Uw, Fw) {
      const Dw = [];
      for (const uw in ww)
        if (ej.call(ww, uw)) {
          if (!uw) {
            null == Pw || Pw.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Dw.length >= 1e3 || 0 >= Uw.remainingNodes) {
            null == Pw || Pw.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const jw = ww[uw];
            if (MU(jw) || dU(jw)) continue;
            Dw.push({
              key: DD(uw),
              value: hj(jw, Pw, Uw, Fw)
            })
          } catch (ww) {
            Dw.push({
              key: DD(uw),
              value: {
                stringValue: FD
              }
            })
          }
        } return Dw
    }

    function gj(ww, Pw, Uw) {
      return nD(nD(nD(nD({}, uD({}, ww.resourceAttributes)), {}, {
        "service.name": ww.serviceName || "unknown_service"
      }, ww.environment && {
        "deployment.environment": ww.environment
      }), ww.serviceVersion && {
        "service.version": ww.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Pw,
        "telemetry.sdk.version": Uw
      })
    }
    const Wj = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function nj(ww, Pw) {
      const Uw = uD({}, ww),
        Fw = {};
      for (const Dw of Wj)({}).hasOwnProperty.call(Uw, Dw) && (Fw[Dw] = Uw[Dw], delete Uw[Dw]);
      return [...Qj(Uw, Pw), ...Qj(Fw, Pw)]
    }
    const sj = {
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
      aj = {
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
      Aj = aj.info;

    function lj(ww) {
      try {
        return DD(String(ww))
      } catch (ww) {
        return FD
      }
    }

    function dj(ww, Pw, Uw, Fw) {
      const Dw = ww.level || "info",
        {
          text: uw,
          number: jw
        } = aj[Dw] || Aj,
        pw = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ww) + "000000"
        }(fU(Fw) ? Fw : void 0),
        ow = {};
      Pw.distinctId && (ow.posthogDistinctId = Pw.distinctId), Pw.sessionId && (ow.sessionId = Pw.sessionId), Pw.windowId && (ow["window.id"] = Pw.windowId), mU(Pw.sessionStartTimestamp) || (ow.sessionStartTimestamp = String(Pw.sessionStartTimestamp)), mU(Pw.lastActivityTimestamp) || (ow.lastActivityTimestamp = String(Pw.lastActivityTimestamp)), Pw.currentUrl && (ow["url.full"] = Pw.currentUrl), Pw.screenName && (ow["screen.name"] = Pw.screenName), Pw.appState && (ow["app.state"] = Pw.appState), Pw.activeFeatureFlags && Pw.activeFeatureFlags.length > 0 && (ow.feature_flags = Pw.activeFeatureFlags);
      const Lw = nD({}, ow),
        Kw = ww.attributes;
      if (Kw) {
        let ww = [];
        try {
          ww = Object.keys(Kw)
        } catch (Pw) {
          ww = []
        }
        for (const Uw of ww) {
          let ww;
          try {
            ww = Kw[Uw]
          } catch (Pw) {
            ww = FD
          }
          Object.defineProperty(Lw, Uw, {
            value: ww,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const tw = {
        timeUnixNano: pw,
        observedTimeUnixNano: pw,
        severityNumber: jw,
        severityText: uw,
        body: {
          stringValue: lj(ww.body)
        },
        attributes: Qj(Lw, Uw)
      };
      return ww.trace_id && (tw.traceId = ww.trace_id), ww.span_id && (tw.spanId = ww.span_id), dU(ww.trace_flags) || (tw.flags = ww.trace_flags), tw
    }

    function Hj(ww, Pw, Uw) {
      return gj(ww, Pw, Uw)
    }

    function qj(ww, Pw, Uw, Fw) {
      return {
        resourceLogs: [{
          resource: {
            attributes: nj(Pw)
          },
          scopeLogs: [{
            scope: {
              name: Uw,
              version: Fw
            },
            logRecords: ww
          }]
        }]
      }
    }
    var Mj = class {
      constructor(ww) {
        this._onFire = ww, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ww) {
        this.clear(), this._firesAt = Date.now() + ww, this._timer = QD((() => {
          this._timer = void 0, this._onFire()
        }), ww)
      }
      armNoEarlierThan(ww) {
        this._timer && Date.now() + ww <= this._firesAt || this.arm(ww)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function mj() {
      return .75 + .5 * Math.random()
    }

    function fj(ww, Pw, Uw, Fw) {
      const Dw = Math.min(Math.max(0, Pw - 1), 6),
        uw = ww * Math.pow(2, Dw);
      return Math.round((void 0 === Fw ? uw : Math.min(uw, Math.max(Fw, ww))) * Uw)
    }
    var Bj = class {
      constructor(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          jw = arguments.length > 6 ? arguments[6] : void 0;
        var pw;
        this._instance = ww, this._config = Pw, this._logger = Uw, this._getContext = Fw, this._onReady = Dw, this._waitForStoragePersist = uw, this._scopeName = jw, this._flushTimer = new Mj((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new pD, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Pw.maxBufferSize, this._maxQueueSize = Math.max(null !== (pw = Pw.maxQueueSize) && void 0 !== pw ? pw : Pw.maxBufferSize, Pw.maxBufferSize), this._flushIntervalMs = Pw.flushIntervalMs, this._maxBatchRecordsPerPost = Pw.maxBatchRecordsPerPost, this._rateCapWindowMs = Pw.rateCapWindowMs, this._maxLogsPerInterval = Pw.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(LU.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ww, Pw) {
        var Uw;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ww ? void 0 : ww.body)) return;
        const Fw = this._runBeforeSend(ww);
        if (null === Fw) return;
        if (!Fw.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Dw = {
          record: dj(Fw, null !== (Uw = null == Pw ? void 0 : Pw.context) && void 0 !== Uw ? Uw : this._getContext(), this._logger, null == Pw ? void 0 : Pw.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Dw)))
      }
      _runBeforeSend(ww) {
        const Pw = this._config.beforeSend;
        if (!Pw) return ww;
        const Uw = sU(Pw) ? Pw : [Pw];
        let Fw = ww;
        for (const Dw of Uw) try {
          const ww = Dw(Fw);
          if (!ww) return this._logger.info("Log was rejected in beforeSend function"), null;
          Fw = ww
        } catch (ww) {
          return this._logger.error("Error in beforeSend function for log:", ww), null
        }
        return Fw
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ww = Date.now(),
          Pw = ww - this._intervalWindowStart;
        return this._rateCapWindowMs > Pw && Pw >= 0 || (this._intervalWindowStart = ww, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ww = this;
        return cU((function*() {
          if (!ww._instance.isDisabled) return ww._flushPromise || (ww._flushPromise = ww._flushInner().finally((() => {
            ww._flushPromise = null
          }))), ww._flushPromise
        }))()
      }
      _flushInner() {
        var ww = this;
        return cU((function*() {
          var Pw;
          ww._flushTimer.clear();
          let Uw = null !== (Pw = ww._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Pw ? Pw : [];
          if (0 === Uw.length) return;
          const Fw = Uw.length;
          let Dw = 0;
          for (; Uw.length > 0 && Fw > Dw;) {
            var uw, jw;
            const Pw = ww._queueGeneration;
            ww._evictedSinceAdvance = 0;
            const Fw = Math.min(Uw.length, ww._maxBatchRecordsPerPost),
              pw = Uw.slice(0, Fw),
              ow = qj(pw.map((ww => ww.record)), ww._buildResourceAttributes(), null !== (uw = ww._scopeName) && void 0 !== uw ? uw : ww._instance.getLibraryId(), ww._instance.getLibraryVersion()),
              Lw = yield ww._instance._sendLogsBatch(ow);
            if (ww._queueGeneration !== Pw) return;
            if ("too-large" === Lw.kind && pw.length > 1) ww._maxBatchRecordsPerPost = Math.max(1, Math.floor(pw.length / 2)), ww._logger.warn(`Logs batch of size ${pw.length} was too large for the ingestion endpoint, reducing batch size to ${ww._maxBatchRecordsPerPost}`);
            else {
              if (ww._retryAfter.record(Lw), ww._flushTimer.pending && ww._flushTimer.arm(Math.max(ww._flushIntervalMs, ww._retryAfter.remainingMs())), "retry-later" === Lw.kind) throw Lw.error;
              if ("too-large" === Lw.kind ? ww._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Lw.kind && ww._config.maxBatchRecordsPerPost > ww._maxBatchRecordsPerPost && (ww._maxBatchRecordsPerPost = Math.min(ww._config.maxBatchRecordsPerPost, ww._maxBatchRecordsPerPost + 1)), yield ww._persistQueueAdvance(pw.length), Uw = null !== (jw = ww._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== jw ? jw : [], Dw += pw.length, "fatal" === Lw.kind) throw Lw.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ww) {
        var Pw = this;
        return cU((function*() {
          var Uw;
          const Fw = Math.max(0, ww - Pw._evictedSinceAdvance),
            Dw = null !== (Uw = Pw._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Uw ? Uw : [];
          Pw._instance.setPersistedProperty(LU.LogsQueue, Dw.slice(Fw)), yield Pw._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Hj(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ww) {
        var Pw;
        if (this._instance.optedOut) return;
        const Uw = null !== (Pw = this._instance.getPersistedProperty(LU.LogsQueue)) && void 0 !== Pw ? Pw : [];
        this._maxQueueSize > Uw.length || (Uw.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Uw.push(ww), this._instance.setPersistedProperty(LU.LogsQueue, Uw), this._maxBufferSize > Uw.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(fj(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ww = this._instance.getPersistedProperty(LU.LogsQueue);
        return !!ww && ww.length > 0
      }
      shutdown(ww) {
        var Pw = this;
        return cU((function*() {
          Pw._flushTimer.clear();
          const Uw = Pw.flush().catch((() => {}));
          void 0 !== ww ? yield hD(Uw, ww): yield Uw
        }))()
      }
      flushWithTimeout(ww) {
        var Pw = this;
        return cU((function*() {
          const Uw = Pw.flush();
          yield hD(Uw, ww, (() => {
            Uw.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ww => {
          this._consecutiveFlushFailures++, this._flushJitter = mj(), this._logger.error("PostHog logs flush failed:", ww)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const zj = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Yj(ww) {
      return String(ww) + "000000"
    }

    function Sj(ww, Pw, Uw, Fw) {
      let Dw = "";
      return Fw && (Dw = Object.keys(Fw).sort().map((ww => `${JSON.stringify(ww)}:${JSON.stringify(Fw[ww])}`)).join(",")), `${ww}\0${Pw}\0${null!=Uw?Uw:""}\0${Dw}`
    }
    var ij = class {
      constructor(ww, Pw, Uw) {
        this._instance = ww, this._config = Pw, this._logger = Uw, this._series = new Map, this._flushTimer = new Mj((() => this.flush().catch((ww => {
          this._logger.error("Metrics flush failed:", ww)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new pD, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ww,
          type: "count",
          value: Pw,
          unit: null == Uw ? void 0 : Uw.unit,
          attributes: null == Uw ? void 0 : Uw.attributes
        })
      }
      gauge(ww, Pw, Uw) {
        this._capture({
          name: ww,
          type: "gauge",
          value: Pw,
          unit: null == Uw ? void 0 : Uw.unit,
          attributes: null == Uw ? void 0 : Uw.attributes
        })
      }
      histogram(ww, Pw, Uw) {
        this._capture({
          name: ww,
          type: "histogram",
          value: Pw,
          unit: null == Uw ? void 0 : Uw.unit,
          attributes: null == Uw ? void 0 : Uw.attributes
        })
      }
      flush() {
        var ww = this;
        const Pw = this._flushPromise,
          Uw = function() {
            var Uw = cU((function*() {
              Pw && (yield Pw.catch((() => {}))), yield ww._doFlush()
            }));
            return function() {
              return Uw.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Uw && (this._flushPromise = null)
          }));
        return this._flushPromise = Uw, Uw
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ww = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ww)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ww) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Pw = this._runBeforeSend(ww);
        if (null === Pw) return;
        if (!Pw.name || "string" != typeof Pw.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Pw.value || !Number.isFinite(Pw.value)) return void this._logger.warn(`Dropping metric '${Pw.name}': value must be a finite number`);
        if ("count" === Pw.type && 0 > Pw.value) return void this._logger.warn(`Dropping count '${Pw.name}': counters are monotonic, value must be >= 0`);
        let Uw, Fw;
        try {
          Uw = Pw.attributes ? nD({}, Pw.attributes) : void 0, Fw = Sj(Pw.type, Pw.name, Pw.unit, Uw)
        } catch (ww) {
          return void this._logger.warn(`Dropping metric '${Pw.name}': attributes could not be serialized`, ww)
        }
        let Dw = this._series.get(Fw);
        if (!Dw) {
          if (!this._admitNewSeries()) return;
          Dw = {
            name: Pw.name,
            type: Pw.type,
            unit: Pw.unit,
            attributes: Uw,
            windowStartMs: Date.now()
          }, this._series.set(Fw, Dw)
        }
        const uw = this._typeByName.get(Pw.name);
        void 0 === uw ? this._typeByName.set(Pw.name, Pw.type) : uw === Pw.type || this._typeCollisionWarned.has(Pw.name) || (this._typeCollisionWarned.add(Pw.name), this._logger.warn(`Metric name '${Pw.name}' is already used as a ${uw}; recording it as a ${Pw.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Dw, Pw.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ww, Pw) {
        switch (ww.type) {
          case "count":
            var Uw;
            ww.total = (null !== (Uw = ww.total) && void 0 !== Uw ? Uw : 0) + Pw;
            break;
          case "gauge":
            ww.last = Pw;
            break;
          case "histogram": {
            ww.hist || (ww.hist = {
              count: 0,
              sum: 0,
              min: Pw,
              max: Pw,
              bucketCounts: new Array(zj.length + 1).fill(0)
            });
            const Uw = ww.hist;
            Uw.count += 1, Uw.sum += Pw, Uw.min = Math.min(Uw.min, Pw), Uw.max = Math.max(Uw.max, Pw), Uw.bucketCounts[function(ww, Pw) {
              for (let Uw = 0; Pw.length > Uw; Uw++)
                if (Pw[Uw] >= ww) return Uw;
              return Pw.length
            }(Pw, zj)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ww) {
        const Pw = this._config.beforeSend;
        if (!Pw) return ww;
        const Uw = sU(Pw) ? Pw : [Pw];
        let Fw = ww;
        for (const Dw of Uw) try {
          const ww = Dw(Fw);
          if (!ww) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Fw = ww
        } catch (ww) {
          return this._logger.error("Error in beforeSend function for metric:", ww), null
        }
        return Fw
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(fj(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ww = this;
        return cU((function*() {
          if (ww._flushTimer.clear(), 0 === ww._series.size) return;
          const Pw = ww._series;
          ww._series = new Map, ww._seriesCapWarned = !1, ww._typeByName = new Map, ww._typeCollisionWarned = new Set;
          const Uw = ww._generation,
            Fw = yield ww._instance._sendMetricsBatch(ww._buildPayload(Pw));
          if (Uw === ww._generation) switch (ww._retryAfter.record(Fw), "retry-later" === Fw.kind ? (ww._consecutiveFlushFailures++, ww._flushJitter = mj()) : (ww._consecutiveFlushFailures = 0, ww._flushJitter = 1), ww._flushTimer.pending && ww._flushTimer.arm(ww._nextFlushDelay()), Fw.kind) {
            case "ok":
              return;
            case "retry-later":
              return ww._mergeWindowBack(Pw), void ww._flushTimer.armNoEarlierThan(ww._nextFlushDelay());
            case "too-large":
              return void ww._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ww._logger.error("Failed to send metrics batch:", Fw.error)
          }
        }))()
      }
      _buildPayload(ww) {
        return Pw = this._buildMetrics(ww), Uw = function(ww, Pw, Uw) {
          return gj(ww, Pw, Uw)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Fw = this._instance.getLibraryId(), Dw = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: nj(Uw)
            },
            scopeMetrics: [{
              scope: {
                name: Fw,
                version: Dw
              },
              metrics: Pw
            }]
          }]
        };
        var Pw, Uw, Fw, Dw
      }
      _buildMetrics(ww) {
        const Pw = Yj(Date.now()),
          Uw = new Map;
        for (const jw of ww.values()) {
          var Fw;
          const ww = Sj(jw.type, jw.name, jw.unit, void 0);
          let pw = Uw.get(ww);
          pw || (pw = nD({
            name: jw.name
          }, jw.unit && {
            unit: jw.unit
          }), "count" === jw.type ? pw.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === jw.type ? pw.gauge = {
            dataPoints: []
          } : pw.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Uw.set(ww, pw));
          const ow = Qj(null !== (Fw = jw.attributes) && void 0 !== Fw ? Fw : {}, this._logger),
            Lw = Yj(jw.windowStartMs);
          if ("count" === jw.type) {
            var Dw;
            const ww = {
              attributes: ow,
              startTimeUnixNano: Lw,
              timeUnixNano: Pw,
              asDouble: null !== (Dw = jw.total) && void 0 !== Dw ? Dw : 0
            };
            pw.sum.dataPoints.push(ww)
          } else if ("gauge" === jw.type) {
            var uw;
            const ww = {
              attributes: ow,
              timeUnixNano: Pw,
              asDouble: null !== (uw = jw.last) && void 0 !== uw ? uw : 0
            };
            pw.gauge.dataPoints.push(ww)
          } else jw.hist && pw.histogram.dataPoints.push({
            attributes: ow,
            startTimeUnixNano: Lw,
            timeUnixNano: Pw,
            count: jw.hist.count,
            sum: jw.hist.sum,
            min: jw.hist.min,
            max: jw.hist.max,
            bucketCounts: jw.hist.bucketCounts,
            explicitBounds: zj
          })
        }
        return Array.from(Uw.values())
      }
      _mergeWindowBack(ww) {
        for (const [Fw, Dw] of ww) {
          const ww = this._series.get(Fw);
          if (ww) switch (ww.windowStartMs = Math.min(ww.windowStartMs, Dw.windowStartMs), ww.type) {
            case "count":
              var Pw, Uw;
              ww.total = (null !== (Pw = ww.total) && void 0 !== Pw ? Pw : 0) + (null !== (Uw = Dw.total) && void 0 !== Uw ? Uw : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Dw.hist)
                if (ww.hist) {
                  ww.hist.count += Dw.hist.count, ww.hist.sum += Dw.hist.sum, ww.hist.min = Math.min(ww.hist.min, Dw.hist.min), ww.hist.max = Math.max(ww.hist.max, Dw.hist.max);
                  for (let Pw = 0; ww.hist.bucketCounts.length > Pw; Pw++) ww.hist.bucketCounts[Pw] += Dw.hist.bucketCounts[Pw]
                } else ww.hist = Dw.hist
          } else this._admitNewSeries() && this._series.set(Fw, Dw)
        }
      }
    };
    const kj = function(ww) {
        let {
          debugEnabled: Pw
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Uw = {
          _log(Uw) {
            let Fw;
            try {
              Fw = typeof window > "u" ? void 0 : window
            } catch (ww) {
              return
            }
            for (var uw = arguments.length, jw = new Array(uw > 1 ? uw - 1 : 0), pw = 1; pw < uw; pw++) jw[pw - 1] = arguments[pw];
            Fw && (Dw.DEBUG || Fw.POSTHOG_DEBUG || Pw) && !dU(Fw.console) && Fw.console && ("__rrweb_original__" in Fw.console[Uw] ? Fw.console[Uw].__rrweb_original__ : Fw.console[Uw])(ww, ...jw)
          },
          debug() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            Uw._log("debug", ...Pw)
          },
          info() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            Uw._log("log", ...Pw)
          },
          warn() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            Uw._log("warn", ...Pw)
          },
          error() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            Uw._log("error", ...Pw)
          },
          critical() {
            for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
            console.error(ww, ...Uw)
          },
          uninitializedWarning(ww) {
            Uw.error(`You must initialize PostHog before calling ${ww}`)
          },
          createLogger: (Pw, Uw) => kj(`${ww} ${Pw}`, Uw)
        };
        return Uw
      },
      xj = kj("[PostHog.js]"),
      Gj = xj.createLogger;

    function vj(ww, Pw) {
      sU(ww) && ww.forEach(Pw)
    }

    function Cj(ww, Pw) {
      if (!mU(ww))
        if (sU(ww)) ww.forEach(Pw);
        else if ((ww => ww instanceof FormData)(ww)) ww.forEach(((ww, Uw) => Pw(ww, Uw)));
      else
        for (const Uw in ww) WU.call(ww, Uw) && Pw(ww[Uw], Uw)
    }
    const yj = function(ww) {
      for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
      for (const Dw of Uw)
        for (const Pw in Dw) void 0 !== Dw[Pw] && (ww[Pw] = Dw[Pw]);
      return ww
    };

    function Rj(ww) {
      const Pw = Object.keys(ww);
      let Uw = Pw.length;
      const Fw = new Array(Uw);
      for (; Uw--;) Fw[Uw] = [Pw[Uw], ww[Pw[Uw]]];
      return Fw
    }
    const Oj = function(ww) {
        return function() {
          try {
            for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
            return ww.apply(this, Uw)
          } catch (ww) {
            xj.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), xj.critical(ww)
          }
        }
      },
      cj = function(ww) {
        const Pw = {};
        return Cj(ww, (function(ww, Uw) {
          (HU(ww) && ww.length > 0 || fU(ww)) && (Pw[Uw] = ww)
        })), Pw
      };

    function Tj(ww) {
      const Pw = nD({}, ww);
      for (const Uw of ["name", "message", "stack", "cause", "errors"]) try {
        Uw in ww && (Pw[Uw] = ww[Uw])
      } catch (ww) {}
      return Pw
    }
    const Jj = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Vj(ww) {
      const Pw = null == ww ? void 0 : ww.hostname;
      if (!HU(Pw)) return !1;
      const Uw = Pw.split(".").slice(-2).join(".");
      for (const Fw of Jj)
        if (Uw === Fw) return !1;
      return !0
    }

    function rj(ww, Pw, Uw, Fw) {
      const {
        capture: Dw = !1,
        passive: uw = !0
      } = null != Fw ? Fw : {};
      null == ww || ww.addEventListener(Pw, Uw, {
        capture: Dw,
        passive: uw
      })
    }

    function Ij(ww) {
      return "ph_toolbar_internal" === ww.name
    }
    const Xj = ww => {
      if (wU) {
        try {
          const Pw = ww + "=",
            Uw = wU.cookie.split(";").filter((ww => ww.length));
          for (let ww = 0; Uw.length > ww; ww++) {
            let Fw = Uw[ww];
            for (;
              " " == Fw.charAt(0);) Fw = Fw.substring(1, Fw.length);
            if (0 === Fw.indexOf(Pw)) return decodeURIComponent(Fw.substring(Pw.length, Fw.length))
          }
        } catch (ww) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ww) {
      return 0 > ww ? Math.ceil(ww) : Math.floor(ww)
    }), Number.isInteger || (Number.isInteger = function(ww) {
      return fU(ww) && isFinite(ww) && Math.floor(ww) === ww
    });
    var Nj = class ww {
        constructor(ww) {
          if (this.bytes = ww, 16 !== ww.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Pw, Uw, Fw, Dw) {
          if (!Number.isInteger(Pw) || !Number.isInteger(Uw) || !Number.isInteger(Fw) || !Number.isInteger(Dw) || 0 > Pw || 0 > Uw || 0 > Fw || 0 > Dw || Pw > 0xffffffffffff || Uw > 4095 || Fw > 1073741823 || Dw > 4294967295) throw new RangeError("invalid field value");
          const uw = new Uint8Array(16);
          return uw[0] = Pw / Math.pow(2, 40), uw[1] = Pw / Math.pow(2, 32), uw[2] = Pw / Math.pow(2, 24), uw[3] = Pw / Math.pow(2, 16), uw[4] = Pw / 256, uw[5] = Pw, uw[6] = 112 | Uw >>> 8, uw[7] = Uw, uw[8] = 128 | Fw >>> 24, uw[9] = Fw >>> 16, uw[10] = Fw >>> 8, uw[11] = Fw, uw[12] = Dw >>> 24, uw[13] = Dw >>> 16, uw[14] = Dw >>> 8, uw[15] = Dw, new ww(uw)
        }
        toString() {
          let ww = "";
          for (let Pw = 0; this.bytes.length > Pw; Pw++) ww = ww + (this.bytes[Pw] >>> 4).toString(16) + (15 & this.bytes[Pw]).toString(16), 3 !== Pw && 5 !== Pw && 7 !== Pw && 9 !== Pw || (ww += "-");
          if (36 !== ww.length) throw new Error("Invalid UUIDv7 was generated");
          return ww
        }
        clone() {
          return new ww(this.bytes.slice(0))
        }
        equals(ww) {
          return 0 === this.compareTo(ww)
        }
        compareTo(ww) {
          for (let Pw = 0; 16 > Pw; Pw++) {
            const Uw = this.bytes[Pw] - ww.bytes[Pw];
            if (0 !== Uw) return Math.sign(Uw)
          }
          return 0
        }
      },
      bj = class {
        generate() {
          const ww = this.generateOrAbort();
          if (!dU(ww)) return ww;
          {
            this._timestamp = 0;
            const ww = this.generateOrAbort();
            if (dU(ww)) throw new Error("Could not generate UUID after timestamp reset");
            return ww
          }
        }
        generateOrAbort() {
          const ww = (() => {
            const ww = Date.now();
            return fU(ww) && isFinite(ww) ? Math.min(Math.max(Math.floor(ww), 0), 0xffffffffffff) : 0
          })();
          if (ww > this._timestamp) this._timestamp = ww, this._resetCounter();
          else {
            if (this._timestamp >= ww + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Nj.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Pp
        }
      };
    let wp = ww => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Pw = 0; ww.length > Pw; Pw++) ww[Pw] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ww
    };
    XP && !dU(XP.crypto) && crypto.getRandomValues && (wp = ww => crypto.getRandomValues(ww));
    var Pp = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (wp(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Up;
    const Fp = () => Dp().toString(),
      Dp = () => (Up || (Up = new bj)).generate();
    let jp = "";
    const pp = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let op = null;
    const Lp = {
      _is_supported() {
        if (!MU(op)) return op;
        if (op = !1, wU) try {
          const ww = `__ph_cookie_support_${Fp()}`;
          Lp._set(ww, "xyz"), op = '"xyz"' === Xj(ww), Lp._remove(ww)
        } catch (Fw) {
          op = !1
        }
        return op
      },
      _error(ww) {
        xj.error("cookieStore error: " + ww)
      },
      _get: Xj,
      _parse(ww) {
        let Pw;
        try {
          Pw = JSON.parse(Lp._get(ww)) || {}
        } catch (ww) {}
        return Pw
      },
      _set(ww, Pw, Uw, Fw, Dw) {
        if (!wU) return !1;
        try {
          let uw = "",
            jw = "";
          const pw = function(ww, Pw) {
            if (Pw) {
              let Pw = function(ww) {
                let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wU;
                if (jp) return jp;
                if (!Pw) return "";
                if (["localhost", "127.0.0.1"].includes(ww)) return "";
                const Uw = ww.split(".");
                let Fw = Math.min(Uw.length, 8);
                const Dw = "dmn_chk_" + Fp();
                for (; !jp && Fw--;) {
                  const ww = Uw.slice(Fw).join("."),
                    uw = Dw + "=1;domain=." + ww + ";path=/";
                  Pw.cookie = uw + ";max-age=3", Pw.cookie.includes(Dw) && (Pw.cookie = uw + ";max-age=0", jp = ww)
                }
                return jp
              }(ww);
              if (!Pw) {
                const Uw = (ww => {
                  const Pw = ww.match(pp);
                  return Pw ? Pw[0] : ""
                })(ww);
                Uw !== Pw && xj.info("Warning: cookie subdomain discovery mismatch", Uw, Pw), Pw = Uw
              }
              return Pw ? "; domain=." + Pw : ""
            }
            return ""
          }(wU.location.hostname, Fw);
          if (Uw) {
            const ww = new Date;
            ww.setTime(ww.getTime() + 864e5 * Uw), uw = "; expires=" + ww.toUTCString()
          }
          Dw && (jw = "; secure");
          const ow = ww + "=" + encodeURIComponent(JSON.stringify(Pw)) + uw + "; SameSite=Lax; path=/" + pw + jw;
          return ow.length > 3686.4 && xj.warn("cookieStore warning: large cookie, len=" + ow.length), wU.cookie = ow, !0
        } catch (ww) {
          return !1
        }
      },
      _remove(ww, Pw) {
        if ((null == wU ? void 0 : wU.cookie) && (!Pw || !MU(Xj(ww)))) try {
          Lp._set(ww, "", -1, Pw)
        } catch (ww) {
          return
        }
      }
    };
    let Kp = null;
    const tp = {
        _is_supported() {
          if (!MU(Kp)) return Kp;
          let ww = !0;
          if (dU(XP)) ww = !1;
          else try {
            const Pw = "__mplssupport__";
            tp._set(Pw, "xyz"), '"xyz"' !== tp._get(Pw) && (ww = !1), tp._remove(Pw)
          } catch (Dw) {
            ww = !1
          }
          return ww || xj.error("localStorage unsupported; falling back to cookie store"), Kp = ww, ww
        },
        _error(ww) {
          xj.error("localStorage error: " + ww)
        },
        _get(ww) {
          try {
            return null == XP ? void 0 : XP.localStorage.getItem(ww)
          } catch (ww) {
            tp._error(ww)
          }
          return null
        },
        _parse(ww) {
          try {
            return JSON.parse(tp._get(ww)) || {}
          } catch (ww) {}
          return null
        },
        _set(ww, Pw) {
          try {
            return null == XP || XP.localStorage.setItem(ww, JSON.stringify(Pw)), !0
          } catch (ww) {
            tp._error(ww)
          }
          return !1
        },
        _remove(ww) {
          try {
            null == XP || XP.localStorage.removeItem(ww)
          } catch (ww) {
            tp._error(ww)
          }
        }
      },
      ep = [Ew, pw, Qw, ow, Ww, tw, Kw, Lw, Zw],
      Qp = [dw, lw, bw, wP, HP, dP, fw, nP],
      hp = ww => ww + "_cpm",
      Ep = ["__proto__", "constructor", "prototype"],
      Zp = ww => {
        if (!AU(ww)) return {};
        const Pw = {};
        return Object.keys(ww).forEach((Uw => {
          -1 === Ep.indexOf(Uw) && (Pw[Uw] = ww[Uw])
        })), Pw
      },
      gp = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Uw = {};
        return [...Qp, ...Pw].forEach((Pw => {
          const Fw = ww[Pw];
          dU(Fw) || MU(Fw) || "" === Fw || (Uw[Pw] = Fw)
        })), Uw
      },
      Wp = ww => {
        let Pw = 5381,
          Uw = 2166136261;
        for (let Fw = 0; ww.length > Fw; Fw++) {
          const Dw = ww.charCodeAt(Fw);
          Pw = 33 * Pw ^ Dw, Uw = Math.imul(Uw ^ Dw, 16777619)
        }
        return ww.length.toString(36) + "." + (Pw >>> 0).toString(36) + "." + (Uw >>> 0).toString(36)
      },
      np = (ww, Pw) => ({
        p: Pw,
        f: Wp(JSON.stringify(ww))
      }),
      sp = (ww, Pw) => {
        if (!Pw) return {
          properties: [],
          isValid: !1
        };
        try {
          const Uw = Lp._parse(hp(ww)),
            Fw = (null == Uw ? void 0 : Uw.f) === Wp(Pw) && sU(Uw.p);
          return {
            properties: Fw ? Uw.p : [],
            isValid: Fw
          }
        } catch (ww) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      ap = (ww, Pw) => Pw + "|" + (Lp._get(hp(ww)) || ""),
      Ap = {},
      lp = {
        _is_supported: () => !0,
        _error(ww) {
          xj.error("memoryStorage error: " + ww)
        },
        _get: ww => ww in Ap ? Ap[ww] : null,
        _parse: ww => ww in Ap ? Ap[ww] : null,
        _set: (ww, Pw) => (Ap[ww] = Pw, !0),
        _remove(ww) {
          delete Ap[ww]
        }
      };
    let dp = null;
    const Hp = {
      _is_supported() {
        if (!MU(dp)) return dp;
        if (dp = !0, dU(XP)) dp = !1;
        else try {
          const ww = "__support__";
          Hp._set(ww, "xyz"), '"xyz"' !== Hp._get(ww) && (dp = !1), Hp._remove(ww)
        } catch (Fw) {
          dp = !1
        }
        return dp
      },
      _error(ww) {
        xj.error("sessionStorage error: ", ww)
      },
      _get(ww) {
        try {
          return null == XP ? void 0 : XP.sessionStorage.getItem(ww)
        } catch (ww) {
          Hp._error(ww)
        }
        return null
      },
      _parse(ww) {
        try {
          return JSON.parse(Hp._get(ww)) || null
        } catch (ww) {}
        return null
      },
      _set(ww, Pw) {
        try {
          return null == XP || XP.sessionStorage.setItem(ww, JSON.stringify(Pw)), !0
        } catch (ww) {
          Hp._error(ww)
        }
        return !1
      },
      _remove(ww) {
        try {
          null == XP || XP.sessionStorage.removeItem(ww)
        } catch (ww) {
          Hp._error(ww)
        }
      }
    };
    var qp = class {
      constructor(ww) {
        this._instance = ww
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
      optInOut(ww) {
        this.LDw._set(this._storageKey, ww ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.LDw._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ww,
          opt_out_capturing_cookie_prefix: Pw,
          consent_persistence_name: Uw
        } = this._instance.config;
        return Uw || (Pw ? Pw + ww : "__ph_opt_in_out_" + ww)
      }
      get _storedConsent() {
        const ww = this.LDw._get(this._storageKey);
        return yU(ww) ? 1 : QU(RU, ww) ? 0 : -1
      }
      get LDw() {
        const ww = this._config.opt_out_capturing_persistence_type,
          Pw = "localStorage" === ww ? tp : Lp,
          Uw = Pw._is_supported() ? Pw : lp;
        if (!this._persistentStore || this._persistentStore !== Uw) {
          this._persistentStore = Uw;
          const Pw = "localStorage" === ww ? Lp : tp;
          Pw._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(yU(Pw._get(this._storageKey))), Pw._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == bP ? void 0 : bP.doNotTrack, null == bP ? void 0 : bP.msDoNotTrack, oU.doNotTrack, null == bP ? void 0 : bP.globalPrivacyControl].some((ww => yU(ww)))
      }
    };

    function Mp(ww, Pw) {
      var Uw;
      const Fw = null == ww || null === (Uw = ww.config) || void 0 === Uw ? void 0 : Uw.get_current_url;
      if (!aU(Fw)) return Pw;
      try {
        const ww = Fw(Pw);
        return HU(ww) && ww ? ww : Pw
      } catch (ww) {
        return xj.error("Error in get_current_url, falling back to window.location.href", ww), Pw
      }
    }

    function mp(ww) {
      var Pw;
      return ww instanceof Element && ("__POSTHOG_TOOLBAR__" === ww.id || !!(null === (Pw = ww.closest) || void 0 === Pw ? void 0 : Pw.call(ww, ".toolbar-global-fade-container")))
    }

    function fp(ww) {
      return !!ww && 1 === ww.nodeType
    }

    function Bp(ww, Pw) {
      return !!ww && !!ww.tagName && ww.tagName.toLowerCase() === Pw.toLowerCase()
    }

    function zp(ww) {
      return !!ww && 3 === ww.nodeType
    }

    function Yp(ww) {
      return !!ww && 11 === ww.nodeType && fp(ww.host)
    }

    function Sp(ww) {
      return ww ? hU(ww).split(/\s+/) : []
    }

    function ip(ww, Pw) {
      const Uw = function(ww) {
        var Pw;
        const Uw = null == XP || null === (Pw = XP.location) || void 0 === Pw ? void 0 : Pw.href;
        return dU(Uw) ? void 0 : Mp(ww, Uw)
      }(Pw);
      return !!(Uw && ww && ww.some((ww => Uw.match(ww))))
    }

    function kp(ww) {
      let Pw = "";
      switch (typeof ww.className) {
        case "string":
          Pw = ww.className;
          break;
        case "object":
          Pw = (ww.className && "baseVal" in ww.className ? ww.className.baseVal : null) || ww.getAttribute("class") || "";
          break;
        default:
          Pw = ""
      }
      return Sp(Pw)
    }

    function xp(ww) {
      return mU(ww) ? null : hU(ww).split(/(\s+)/).filter((ww => ho(ww))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Gp(ww) {
      let Pw = "";
      return uo(ww) && !jo(ww) && ww.childNodes && ww.childNodes.length && Cj(ww.childNodes, (function(ww) {
        var Uw;
        zp(ww) && ww.textContent && (Pw += null !== (Uw = xp(ww.textContent)) && void 0 !== Uw ? Uw : "")
      })), hU(Pw)
    }

    function vp(ww) {
      var Pw;
      return dU(ww.target) ? ww.srcElement || null : (null === (Pw = ww.target) || void 0 === Pw ? void 0 : Pw.shadowRoot) ? ww.composedPath()[0] || null : ww.target || null
    }
    const Cp = ["a", "button", "form", "input", "select", "textarea", "label"];

    function yp(ww, Pw) {
      const Uw = ww.matches || ww.matchesSelector || ww.msMatchesSelector || ww.mozMatchesSelector || ww.webkitMatchesSelector || ww.oMatchesSelector;
      try {
        return !!Uw && Uw.call(ww, Pw)
      } catch (ww) {
        return !1
      }
    }

    function Rp(ww, Pw) {
      if (dU(Pw)) return !0;
      for (const Uw of ww)
        if (Pw.some((ww => yp(Uw, ww)))) return !0;
      return !1
    }

    function Op(ww) {
      const Pw = ww.parentNode;
      return !(!Pw || !fp(Pw)) && Pw
    }
    const cp = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Tp = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Jp = [...Tp, "+", "-", "\u2212", "\u2013"],
      Vp = Jp.length + 10,
      rp = ["button", "a", "input", "select", "textarea", "label"],
      Ip = ["button", "link", "tab", "menuitem", "option"],
      Xp = (ww, Pw) => /[a-z0-9]/i.test(Pw) ? QU(Jp, Pw) ? new RegExp(`\\b${Pw}\\b`).test(ww) : ww.includes(Pw) : ww === Pw,
      Np = ww => QU(rp, ww.tagName.toLowerCase()) || QU(Ip, (ww.getAttribute("role") || "").toLowerCase());

    function bp(ww) {
      let Pw = "",
        Uw = "";
      const Fw = ww => {
        fp(ww) && uo(ww) && !jo(ww) && (Pw += ` ${Gp(ww)}`, Uw = Uw || ww.getAttribute("aria-label") || "", Cj(ww.childNodes, Fw))
      };
      Fw(ww), Pw = hU(Pw.replace(/\s+/g, " "));
      const Dw = (ho(Pw) ? Pw : "").toLowerCase(),
        uw = ww.getAttribute("aria-label") || (Dw ? "" : Uw);
      return {
        safeText: Dw,
        ariaLabel: hU(uw).toLowerCase()
      }
    }
    const wo = [".ph-no-rageclick", ".ph-no-capture"],
      Po = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Uo(ww, Pw) {
      if (!XP || Fo(ww)) return !1;
      let Uw, Fw, Dw;
      var uw, jw;
      if (zU(Pw) ? (Uw = !!Pw && wo, Fw = void 0, Dw = !1) : (Uw = null !== (uw = null == Pw ? void 0 : Pw.css_selector_ignorelist) && void 0 !== uw ? uw : wo, Fw = null == Pw ? void 0 : Pw.content_ignorelist, Dw = null !== (jw = null == Pw ? void 0 : Pw.ignore_text_selection) && void 0 !== jw && jw), !1 === Uw) return !1;
      if (Dw && function(ww) {
          return !(!ww || !fp(ww)) && (!!Bp(ww, "textarea") || (Bp(ww, "input") ? QU(Po, (ww.getAttribute("type") || "").toLowerCase()) : function(ww) {
            var Pw;
            if (ww.isContentEditable) return !0;
            const Uw = null === (Pw = ww.getAttribute) || void 0 === Pw ? void 0 : Pw.call(ww, "contenteditable");
            return "true" === Uw || "" === Uw
          }(ww)))
        }(ww)) return !1;
      const {
        targetElementList: pw
      } = Do(ww, !1);
      return !(Fw && function(ww, Pw) {
        let Uw, {
          safeText: Fw,
          ariaLabel: Dw
        } = Pw;
        if (!0 === ww) Uw = Tp;
        else {
          if (!sU(ww)) return !1;
          if (ww.length > Vp) return xj.error(`[PostHog] content_ignorelist array cannot exceed ${Vp} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Uw = ww.map((ww => ww.toLowerCase()))
        }
        return Uw.some((ww => Xp(Fw, ww) || Xp(Dw, ww)))
      }(Fw, function(ww, Pw) {
        for (const Uw of Pw)
          if (Np(Uw)) return bp(Uw);
        for (const Uw of Pw) {
          try {
            if ("pointer" !== (null == XP ? void 0 : XP.getComputedStyle(Uw).getPropertyValue("cursor"))) break
          } catch (ww) {
            break
          }
          const Pw = bp(Uw);
          if (Pw.safeText || Pw.ariaLabel) return Pw
        }
        return bp(ww)
      }(ww, pw)) || Rp(pw, Uw))
    }
    const Fo = ww => !ww || Bp(ww, "html") || !fp(ww),
      Do = (ww, Pw) => {
        if (!XP || Fo(ww)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Uw = !1;
        const Fw = [ww];
        let Dw = ww;
        for (; Dw.parentNode && !Bp(Dw, "body");) {
          if (Yp(Dw.parentNode)) {
            Fw.push(Dw.parentNode.host), Dw = Dw.parentNode.host;
            continue
          }
          const uw = Op(Dw);
          if (!uw) break;
          if (Pw || Cp.indexOf(uw.tagName.toLowerCase()) > -1) Uw = !0;
          else try {
            const ww = XP.getComputedStyle(uw);
            ww && "pointer" === ww.getPropertyValue("cursor") && (Uw = !0)
          } catch (ww) {}
          Fw.push(uw), Dw = uw
        }
        return {
          parentIsUsefulElement: Uw,
          targetElementList: Fw
        }
      };

    function uo(ww) {
      const Pw = new Set;
      let Uw = 0;
      for (let uw = ww; uw.parentNode && !Bp(uw, "body"); uw = uw.parentNode) {
        if (Uw++ >= 1e3 || Pw.has(uw)) return !1;
        Pw.add(uw);
        const ww = kp(uw);
        if (QU(ww, "ph-sensitive") || QU(ww, "ph-no-capture")) return !1
      }
      if (QU(kp(ww), "ph-include")) return !0;
      const Fw = ww.type || "";
      if (HU(Fw)) switch (Fw.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Dw = ww.name || ww.id || "";
      return !HU(Dw) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Dw.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function jo(ww) {
      return !!(Bp(ww, "input") && !["button", "checkbox", "submit", "reset"].includes(ww.type) || Bp(ww, "select") || Bp(ww, "textarea") || "true" === ww.getAttribute("contenteditable"))
    }
    const po = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      oo = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Lo = [16, 15, 14, 13],
      Ko = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      to = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      eo = /[0-9A-Za-z_]/;

    function Qo(ww) {
      let Pw = 0,
        Uw = !1;
      for (let Fw = ww.length - 1; Fw >= 0; Fw--) {
        let Dw = ww.charCodeAt(Fw) - 48;
        Uw && (Dw *= 2, Dw > 9 && (Dw -= 9)), Pw += Dw, Uw = !Uw
      }
      return Pw % 10 == 0
    }

    function ho(ww) {
      let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (mU(ww)) return !1;
      if (HU(ww)) {
        if (ww = hU(ww), Pw ? po.test((ww || "").replace(/[- ]/g, "")) : function(ww) {
            let Pw;
            for (oo.lastIndex = 0; Pw = oo.exec(ww);) {
              const ww = Pw[2];
              if (!ww) continue;
              const Uw = ww.replace(/[- ]/g, "");
              for (let Pw = 0; Uw.length > Pw; Pw++)
                for (const ww of Lo) {
                  const Fw = Pw + ww;
                  if (Uw.length >= Fw) {
                    const ww = Uw.slice(Pw, Fw);
                    if (po.test(ww) && Qo(ww)) return !0
                  }
                }
            }
            return !1
          }(ww)) return !1;
        if (Pw ? Ko.test(ww) : function(ww) {
            let Pw;
            for (to.lastIndex = 0; Pw = to.exec(ww);) {
              const ww = Pw[1],
                Uw = Pw[3];
              if (!(ww && Uw && eo.test(ww) && eo.test(Uw))) return !0
            }
            return !1
          }(ww)) return !1
      }
      return !0
    }

    function Eo(ww) {
      let Pw = Gp(ww);
      return Pw = `${Pw} ${Zo(ww)}`.trim(), ho(Pw) ? Pw : ""
    }

    function Zo(ww) {
      let Pw = "";
      return ww && ww.childNodes && ww.childNodes.length && Cj(ww.childNodes, (function(ww) {
        var Uw;
        if (ww && "span" === (null === (Uw = ww.tagName) || void 0 === Uw ? void 0 : Uw.toLowerCase())) try {
          const Uw = Gp(ww);
          Pw = `${Pw} ${Uw}`.trim(), ww.childNodes && ww.childNodes.length && (Pw = `${Pw} ${Zo(ww)}`.trim())
        } catch (ww) {
          xj.error("[AutoCapture]", ww)
        }
      })), Pw
    }

    function go(ww) {
      return ww.replace(/"|\\"/g, '\\"')
    }

    function Wo(ww) {
      const Pw = ww.attr__class;
      if (Pw) return sU(Pw) ? Pw : Sp(Pw)
    }
    const no = Gj("[Dead Clicks]"),
      so = () => !0,
      ao = ww => {
        var Pw;
        const Uw = !!(null === (Pw = ww.instance.persistence) || void 0 === Pw ? void 0 : Pw.get_property(Cw)),
          Fw = ww.instance.config.capture_dead_clicks;
        return zU(Fw) ? Fw : !!AU(Fw) || Uw
      };
    var Ao = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ww, Pw, Uw) {
        this.instance = ww, this.isEnabled = Pw, this.onCapture = Uw, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ww) {
        if (!ww.ok) return;
        const Pw = ww.config;
        "captureDeadClicks" in Pw && (this.instance.persistence && this.instance.persistence.register({
          [Cw]: Pw.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ww) {
        var Pw, Uw, Fw;
        (null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw ? void 0 : Pw.initDeadClicksAutocapture) ? ww(): null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Fw = Uw.loadExternalDependency) || void 0 === Fw || Fw.call(Uw, this.instance, "dead-clicks-autocapture", (Pw => {
          Pw ? no.error("failed to load script", Pw) : ww()
        }))
      }
      _start() {
        var ww;
        if (wU) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ww = oU.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.initDeadClicksAutocapture)) {
            const ww = AU(this.instance.config.capture_dead_clicks) ? nD({}, this.instance.config.capture_dead_clicks) : {};
            ww.__onCapture = this.onCapture, this.onCapture && (ww.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = oU.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ww), this._lazyLoadedDeadClicksAutocapture.start(wU), no.info("starting...")
          }
        } else no.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, no.info("stopping..."))
      }
    };
    const Ho = Gj("[SegmentIntegration]");

    function qo(ww, Pw) {
      let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Fw = ww.config.segment;
      if (!Fw) return Pw();
      const {
        analytics: Dw,
        filterProperties: uw
      } = (ww => aU(ww.register))(jw = Fw) ? {
        analytics: jw
      } : jw;
      var jw;
      ! function(ww, Pw, Uw, Fw) {
        const Dw = Pw => {
            const Dw = () => Pw.anonymousId() || Fp();
            ww.config.get_device_id = Dw, Fw && Pw.id() && (ww.register({
              distinct_id: Pw.id(),
              $device_id: Dw()
            }), ww.persistence.set_property(nP, OP)), Uw(Fw ? void 0 : Pw.anonymousId() || void 0)
          },
          uw = Pw.user();
        "then" in uw && aU(uw.then) ? uw.then(Dw) : Dw(uw)
      }(ww, Dw, (Uw => {
        Dw.register(function(ww, Pw) {
          let {
            filterProperties: Uw
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Ho.warn("This browser does not have Promise support, and can not use the segment integration");
          const Fw = (Fw, Dw) => {
            if (!Dw) return Fw;
            const uw = !!Pw && Fw.event.anonymousId === Pw && !Fw.event.userId;
            uw || Fw.event.userId || Fw.event.anonymousId === ww.get_distinct_id() || (Ho.info("No userId set, resetting PostHog"), ww.reset()), uw || (Pw = void 0), Fw.event.userId && Fw.event.userId !== ww.get_distinct_id() && (Ho.info("UserId set, identifying with PostHog"), ww.identify(Fw.event.userId));
            let jw = ww.calculateEventProperties(Dw, Fw.event.properties);
            if (!mU(Uw)) {
              const ww = Fw.event.properties || {},
                Pw = {};
              for (const Uw of Object.keys(jw)) WU.call(ww, Uw) || (Pw[Uw] = jw[Uw]);
              const Dw = ((ww, Pw) => {
                const Uw = sU(ww) ? ww : [ww];
                let Fw = nD({}, Pw);
                for (const Dw of Uw) try {
                  if (Fw = Dw(Fw), mU(Fw)) return null
                } catch (ww) {
                  return Ho.error("Error in Segment filterProperties:", ww), null
                }
                return Fw
              })(Uw, Pw);
              if (mU(Dw)) return Fw;
              jw = Dw
            }
            return Fw.event.properties = Object.assign({}, jw, Fw.event.properties), Fw
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ww => Fw(ww, ww.event.event),
            page: ww => Fw(ww, JP),
            identify: ww => Fw(ww, rP),
            screen: ww => Fw(ww, "$screen")
          }
        }(ww, Uw, {
          filterProperties: uw
        })).then((() => {
          Pw()
        }), (ww => {
          Ho.error("Failed to register the Segment integration", ww), Pw()
        }))
      }), Uw)
    }
    const Mo = "posthog-js";

    function mo(ww) {
      let {
        organization: Pw,
        projectId: Uw,
        prefix: Fw,
        severityAllowList: Dw = ["error"],
        sendExceptionsToPostHog: uw = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return jw => {
        var pw, ow, Lw, Kw, tw;
        if ("*" !== Dw && !Dw.includes(jw.level) || !ww.__loaded) return jw;
        jw.tags || (jw.tags = {});
        const ew = ww.requestRouter.endpointFor("ui", `/project/${ww.config.token}/person/${ww.get_distinct_id()}`);
        jw.tags["PostHog Person URL"] = ew, ww.sessionRecordingStarted() && (jw.tags["PostHog Recording URL"] = ww.get_session_replay_url({
          withTimestamp: !0
        }));
        const Qw = (null === (pw = jw.exception) || void 0 === pw ? void 0 : pw.values) || [],
          hw = Qw.map((ww => nD(nD({}, ww), {}, {
            stacktrace: ww.stacktrace ? nD(nD({}, ww.stacktrace), {}, {
              type: "raw",
              frames: (ww.stacktrace.frames || []).map((ww => nD(nD({}, ww), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Ew = {
            $exception_message: (null === (ow = Qw[0]) || void 0 === ow ? void 0 : ow.value) || jw.message,
            $exception_type: null === (Lw = Qw[0]) || void 0 === Lw ? void 0 : Lw.type,
            $exception_level: jw.level,
            $exception_list: hw,
            $sentry_event_id: jw.event_id,
            $sentry_exception: jw.exception,
            $sentry_exception_message: (null === (Kw = Qw[0]) || void 0 === Kw ? void 0 : Kw.value) || jw.message,
            $sentry_exception_type: null === (tw = Qw[0]) || void 0 === tw ? void 0 : tw.type,
            $sentry_tags: jw.tags
          };
        var Zw;
        return Pw && Uw && (Ew.$sentry_url = (Fw || "https://sentry.io/organizations/") + Pw + "/issues/?project=" + Uw + "&query=" + jw.event_id), uw && (null === (Zw = ww.exceptions) || void 0 === Zw || Zw.sendExceptionEvent(Ew)), jw
      }
    }
    var fo = class {
        constructor(ww, Pw, Uw, Fw, Dw, uw) {
          this.name = Mo, this.setupOnce = function(jw) {
            jw(mo(ww, {
              organization: Pw,
              projectId: Uw,
              prefix: Fw,
              severityAllowList: Dw,
              sendExceptionsToPostHog: null == uw || uw
            }))
          }
        }
      },
      Bo = class {
        constructor(ww) {
          this._onSessionIdChange = (ww, Pw, Uw) => {
            Uw && (Uw.noSessionId || Uw.activityTimeout || Uw.sessionPastMaximumLength || Uw.crossTabAdoption) && (xj.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ww,
              changeReason: Uw
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ww, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ww;
          this._unsubscribeSessionId = null === (ww = this._instance.sessionManager) || void 0 === ww ? void 0 : ww.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ww;
          null === (ww = this._unsubscribeSessionId) || void 0 === ww || ww.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ww, Pw) {
          var Uw;
          const Fw = this._previousPageViewProperties(ww, Pw);
          return this._currentPageview = {
            pathname: null !== (Uw = null == XP ? void 0 : XP.location.pathname) && void 0 !== Uw ? Uw : "",
            pageViewId: Pw,
            timestamp: ww
          }, this._instance.scrollManager.resetContext(), Fw
        }
        doPageLeave(ww) {
          var Pw;
          return this._previousPageViewProperties(ww, null === (Pw = this._currentPageview) || void 0 === Pw ? void 0 : Pw.pageViewId)
        }
        doEvent() {
          var ww;
          return {
            $pageview_id: null === (ww = this._currentPageview) || void 0 === ww ? void 0 : ww.pageViewId
          }
        }
        _previousPageViewProperties(ww, Pw) {
          const Uw = this._currentPageview;
          if (!Uw) return {
            $pageview_id: Pw
          };
          let Fw = {
            $pageview_id: Pw,
            $prev_pageview_id: Uw.pageViewId
          };
          const Dw = this._instance.scrollManager.getContext();
          if (Dw && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ww,
              lastScrollY: Pw,
              maxScrollY: Uw,
              maxContentHeight: uw,
              lastContentY: jw,
              maxContentY: pw
            } = Dw;
            if (!(dU(ww) || dU(Pw) || dU(Uw) || dU(uw) || dU(jw) || dU(pw))) {
              ww = Math.ceil(ww), Pw = Math.ceil(Pw), Uw = Math.ceil(Uw), uw = Math.ceil(uw), jw = Math.ceil(jw), pw = Math.ceil(pw);
              const Dw = ww > 1 ? rU(Pw / ww, 0, 1, xj) : 1,
                ow = ww > 1 ? rU(Uw / ww, 0, 1, xj) : 1,
                Lw = uw > 1 ? rU(jw / uw, 0, 1, xj) : 1,
                Kw = uw > 1 ? rU(pw / uw, 0, 1, xj) : 1;
              Fw = yj(Fw, {
                $prev_pageview_last_scroll: Pw,
                $prev_pageview_last_scroll_percentage: Dw,
                $prev_pageview_max_scroll: Uw,
                $prev_pageview_max_scroll_percentage: ow,
                $prev_pageview_last_content: jw,
                $prev_pageview_last_content_percentage: Lw,
                $prev_pageview_max_content: pw,
                $prev_pageview_max_content_percentage: Kw
              })
            }
          }
          return Uw.pathname && (Fw.$prev_pageview_pathname = Uw.pathname), Uw.timestamp && (Fw.$prev_pageview_duration = (ww.getTime() - Uw.timestamp.getTime()) / 1e3), Fw
        }
      };
    const zo = ["flags", "surveys"],
      Yo = {
        [Aw]: {
          exposure: "hidden"
        },
        [qw]: {
          exposure: "hidden"
        },
        [Mw]: {
          exposure: "hidden"
        },
        [Yw]: {
          exposure: "hidden"
        },
        [fw]: {
          exposure: "hidden"
        },
        [zw]: {
          exposure: "hidden"
        },
        [Sw]: {
          exposure: "event"
        },
        [iw]: {
          exposure: "hidden"
        },
        [Rw]: {
          exposure: "hidden"
        },
        [kw]: {
          exposure: "event"
        },
        [xw]: {
          exposure: "hidden"
        },
        [Gw]: {
          exposure: "event"
        },
        [vw]: {
          exposure: "event"
        },
        [Cw]: {
          exposure: "event"
        },
        [yw]: {
          exposure: "hidden"
        },
        [Ow]: {
          exposure: "event"
        },
        [Tw]: {
          exposure: "hidden"
        },
        [Jw]: {
          exposure: "hidden"
        },
        [bw]: {
          exposure: "hidden"
        },
        [wP]: {
          exposure: "event"
        },
        [Vw]: {
          exposure: "event",
          shouldSkipFromEventProperties: ww => MU(ww)
        },
        [PP]: {
          exposure: "event"
        },
        [UP]: {
          exposure: "event"
        },
        [FP]: {
          exposure: "event"
        },
        [DP]: {
          exposure: "event"
        },
        [uP]: {
          exposure: "hidden"
        },
        [Qw]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pw]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [jw]: {
          exposure: "hidden"
        },
        [ow]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ww]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [tw]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ew]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nw]: {
          exposure: "hidden"
        },
        [sw]: {
          exposure: "hidden"
        },
        [Ew]: {
          exposure: "hidden"
        },
        [hw]: {
          exposure: "hidden"
        },
        [pP]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [oP]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [LP]: {
          exposure: "event"
        },
        [KP]: {
          exposure: "hidden"
        },
        [tP]: {
          exposure: "hidden"
        },
        [eP]: {
          exposure: "hidden"
        },
        [QP]: {
          exposure: "hidden"
        },
        [hP]: {
          exposure: "hidden"
        },
        [EP]: {
          exposure: "event"
        },
        [ZP]: {
          exposure: "event"
        },
        [gP]: {
          exposure: "event"
        },
        [WP]: {
          exposure: "event"
        },
        [Zw]: {
          exposure: "hidden"
        },
        [gw]: {
          exposure: "hidden"
        },
        [jP]: {
          exposure: "event"
        },
        [Lw]: {
          exposure: "hidden"
        },
        [Kw]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [nP]: {
          exposure: "hidden"
        },
        [sP]: {
          exposure: "hidden"
        },
        [aP]: {
          exposure: "hidden"
        },
        [AP]: {
          exposure: "hidden"
        },
        [lP]: {
          exposure: "hidden"
        },
        [dP]: {
          exposure: "hidden"
        },
        [HP]: {
          exposure: "hidden"
        },
        [rw]: {
          exposure: "event"
        },
        [Iw]: {
          exposure: "event"
        },
        [Xw]: {
          exposure: "event"
        },
        [Nw]: {
          exposure: "event"
        },
        [mP]: {
          exposure: "event"
        },
        [fP]: {
          exposure: "event"
        },
        [BP]: {
          exposure: "hidden"
        },
        [zP]: {
          exposure: "hidden"
        },
        [YP]: {
          exposure: "hidden"
        },
        [SP]: {
          exposure: "hidden"
        },
        [iP]: {
          exposure: "hidden"
        },
        [kP]: {
          exposure: "hidden"
        },
        [xP]: {
          exposure: "hidden"
        },
        [GP]: {
          exposure: "hidden"
        },
        [vP]: {
          exposure: "hidden"
        },
        [CP]: {
          exposure: "event"
        }
      },
      So = [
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
      io = ww => {
        const Pw = Yo[ww];
        if (Pw) return Pw;
        for (const [Uw, Fw] of So)
          if (0 === ww.indexOf(Uw)) return Fw
      };

    function ko() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Fw) {
        return
      }
    }
    const xo = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Fw) {
          return !1
        }
      },
      Go = (ww, Pw) => ww >= Pw && xo(),
      vo = (ww, Pw, Uw, Fw) => {
        if (0 === ww) {
          if (xo()) {
            const ww = Pw + 1;
            return ww === Uw && Fw(), ww
          }
          return Pw
        }
        return 0
      },
      Co = (ww, Pw) => {
        try {
          let Uw;
          return JSON.stringify(ww, ((ww, Pw) => {
            var Fw;
            return xU(Pw) ? (null !== (Fw = Uw) && void 0 !== Fw || (Uw = new WeakMap), Uw.has(Pw) || Uw.set(Pw, Tj(Pw)), Uw.get(Pw)) : "bigint" == typeof Pw ? Pw.toString() : Pw
          }), Pw)
        } catch (Pw) {
          return ZU(ww)
        }
      },
      yo = ww => {
        const Pw = null == wU ? void 0 : wU.createElement("a");
        return dU(Pw) ? null : (Pw.href = ww, Pw)
      },
      Ro = function(ww, Pw) {
        const Uw = ((ww.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Fw;
        for (let Dw = 0; Uw.length > Dw; Dw++) {
          const ww = Uw[Dw].split("=");
          if (ww[0] === Pw) {
            Fw = ww;
            break
          }
        }
        if (!sU(Fw) || 2 > Fw.length) return "";
        {
          let ww = Fw[1];
          try {
            ww = decodeURIComponent(ww)
          } catch (Pw) {
            xj.error("Skipping decoding for malformed query param: " + ww)
          }
          return ww.replace(/\+/g, " ")
        }
      },
      Oo = function(ww, Pw, Uw) {
        if (!ww || !Pw || !Pw.length) return ww;
        const Fw = ww.split("#"),
          Dw = Fw[1],
          uw = (Fw[0] || "").split("?"),
          jw = uw[1],
          pw = uw[0],
          ow = (jw || "").split("&"),
          Lw = [];
        for (let tw = 0; ow.length > tw; tw++) {
          const ww = ow[tw].split("=");
          sU(ww) && (Pw.includes(ww[0]) ? Lw.push(ww[0] + "=" + Uw) : Lw.push(ow[tw]))
        }
        let Kw = pw;
        return null != jw && (Kw += "?" + Lw.join("&")), null != Dw && (Kw += "#" + Dw), Kw
      },
      co = function(ww, Pw) {
        const Uw = ww.match(new RegExp(Pw + "=([^&]*)"));
        return Uw ? Uw[1] : null
      },
      To = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Jo = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...To],
      Vo = "<masked>",
      ro = ["li_fat_id"];

    function Io(ww, Pw, Uw) {
      if (!wU) return {};
      const Fw = Pw ? [...To, ...Uw || []] : [],
        Dw = Xo(Oo(wU.URL, Fw, Vo), ww),
        uw = function() {
          const ww = {};
          return Cj(ro, (function(Pw) {
            const Uw = Xj(Pw);
            ww[Pw] = Uw || null
          })), ww
        }();
      return yj(uw, Dw)
    }

    function Xo(ww, Pw) {
      const Uw = Jo.concat(Pw || []),
        Fw = {};
      return Cj(Uw, (function(Pw) {
        const Uw = Ro(ww, Pw);
        Fw[Pw] = Uw || null
      })), Fw
    }

    function No(ww) {
      const Pw = function(ww) {
          return ww ? 0 === ww.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ww.search("https?://(.*)bing.com") ? "bing" : 0 === ww.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ww.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ww),
        Uw = "yahoo" != Pw ? "q" : "p",
        Fw = {};
      if (!MU(Pw)) {
        Fw.$search_engine = Pw;
        const ww = wU ? Ro(wU.referrer, Uw) : "";
        ww.length && (Fw.ph_keyword = ww)
      }
      return Fw
    }

    function bo() {
      return navigator.language || navigator.userLanguage
    }

    function wL() {
      const ww = bo();
      return "string" == typeof ww ? ww.split("-")[0] : void 0
    }
    const PL = "$direct";

    function UL() {
      return (null == wU ? void 0 : wU.referrer) || PL
    }

    function FL(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Fw = ww ? [...To, ...Pw || []] : [],
        Dw = Uw ? tD(null == PU ? void 0 : PU.href) : null == PU ? void 0 : PU.href,
        uw = null == Dw ? void 0 : Dw.substring(0, 1e3);
      return {
        r: UL().substring(0, 1e3),
        u: uw ? Oo(uw, Fw, Vo) : void 0
      }
    }

    function DL(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Uw;
      const {
        r: Fw,
        u: Dw
      } = ww, uw = Pw ? tD(Dw) : Dw, jw = {
        $referrer: Fw,
        $referring_domain: null == Fw ? void 0 : Fw == PL ? PL : null === (Uw = yo(Fw)) || void 0 === Uw ? void 0 : Uw.host
      };
      if (uw) {
        jw.$current_url = uw;
        const ww = yo(uw);
        jw.$host = null == ww ? void 0 : ww.host, jw.$pathname = null == ww ? void 0 : ww.pathname;
        const Pw = Xo(uw);
        yj(jw, Pw)
      }
      if (Fw) {
        const ww = No(Fw);
        yj(jw, ww)
      }
      return jw
    }

    function uL() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Fw) {
        return
      }
    }
    const jL = {
        flags: Kw,
        surveys: oP
      },
      pL = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      oL = ww => `${ww}_cookie_identity_change_pending`,
      LL = ww => {
        let Pw = "",
          Uw = 0;
        for (const Fw of ww) {
          const ww = encodeURIComponent(JSON.stringify(Fw).slice(1, -1)).length;
          if (Uw + ww > 1e3) break;
          Pw += Fw, Uw += ww
        }
        return Pw
      },
      KL = "main",
      tL = [Qw, pw, ow, Ww, tw, Kw, ew, Ew],
      eL = ww => -1 !== tL.indexOf(ww),
      QL = [fw, zw],
      hL = ww => -1 !== QL.indexOf(ww),
      EL = (ww, Pw) => {
        try {
          return JSON.stringify(ww) === JSON.stringify(Pw)
        } catch (uw) {
          return ww === Pw
        }
      },
      ZL = ww => {
        if (!ww) return {};
        const Pw = JSON.parse(ww);
        return AU(Pw) ? Pw : {}
      },
      gL = (ww, Pw) => {
        Cj(ww, ((Uw, Fw) => {
          const Dw = io(Fw);
          Dw && "event" !== Dw.exposure || {}.hasOwnProperty.call(Pw, Fw) || delete ww[Fw]
        }))
      };
    var WL = class {
      constructor(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ww.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ww, this._ownsSplitStorage = Uw, this.props = {}, this._campaign_params_url = void 0, this._name = (ww => {
            let Pw = "";
            return ww.token && (Pw = ww.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ww.persistence_name ? "ph_" + ww.persistence_name : "ph_" + Pw + "_posthog"
          })(ww), this._disabled = ww.disable_persistence || !!Pw, this.LDw = this._buildStorage(ww), this._splitStorage = this._resolveSplitStorage(ww), this.load(Fw), this._markLoadedCrossTabFeatureFlagChangesPending(), ww.debug && xj.info("Persistence loaded", ww.persistence, nD({}, this.props)), this.update_config(ww, ww, Pw), this.save(), XP) {
          const ww = () => this.flush();
          rj(XP, "beforeunload", ww, {
            capture: !1
          }), rj(XP, "pagehide", ww, {
            capture: !1
          }), this._onStorage = ww => {
            if (this._splitStorageEligible && (!ww.storageArea || ww.storageArea === (null == XP ? void 0 : XP.localStorage)) && ww.key)
              if (ww.key !== this._name) {
                if (this._splitStorage) {
                  const Pw = zo.find((Pw => ww.key === this._groupEntryName(Pw)));
                  Pw && this._syncCrossTabFeatureFlagProperties(ww.key, Pw)
                }
              } else this._syncCrossTabFeatureFlagProperties(ww.key, KL)
          }, rj(XP, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ww) {
        Object.entries(ww).forEach((ww => {
          let [Pw, Uw] = ww;
          const Fw = this._pendingCrossTabFeatureFlagChanges.get(Pw);
          if (!eL(Pw) || !0 === Fw) return;
          if (!0 === Uw) return void this._setCrossTabFeatureFlagChangesPending(Pw, !0);
          const Dw = new Set(Fw || []);
          Uw.forEach((ww => Dw.add(ww))), Dw.size && this._setCrossTabFeatureFlagChangesPending(Pw, Dw)
        }))
      }
      onCrossTabFeatureFlagChange(ww) {
        return this._crossTabFeatureFlagHandlers.add(ww), () => this._crossTabFeatureFlagHandlers.delete(ww)
      }
      destroy() {
        this._onStorage && XP && (XP.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ww, Pw) {
        let Uw, Fw, Dw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Fw = tp._get(ww), MU(Fw)) {
            const ww = this._slotWriteState(Pw);
            return ww.storageValue = null, Pw !== KL && (ww.persisted = !1), !1
          }
          Uw = ZL(Fw)
        } catch (ww) {
          return !1
        }
        const uw = Pw === KL ? Uw : tp._parse(this._name);
        if (uw && this._hasCrossTabFeatureFlagIdentityMismatch(uw)) return !1;
        const jw = this._mergeCrossTabFeatureFlagProperties(Uw, Pw, Dw);
        return Pw === KL && this._splitStorage && !EL(this._partitionProps().main, Uw) || this._rememberCrossTabStorageFingerprint(Uw, Pw, !0, Fw), jw
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ww) {
        const Pw = this.props[lw],
          Uw = ww[lw];
        return !dU(Pw) && !dU(Uw) && Pw !== Uw
      }
      _rememberCrossTabStorageFingerprint(ww, Pw, Uw, Fw) {
        const Dw = this._slotWriteState(Pw);
        Dw.storageValue = Fw, Pw !== KL && (Dw.persisted = Uw);
        try {
          Dw.fingerprint = this._entryFingerprint(ww, Pw)
        } catch (ww) {
          Dw.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ww, Pw, Uw) {
        let Fw = !1;
        return tL.forEach((Uw => {
          var Dw;
          const uw = null === (Dw = io(Uw)) || void 0 === Dw ? void 0 : Dw.storageGroup;
          if (Pw === KL && this._splitStorage && uw || Pw !== KL && uw !== Pw) return;
          const jw = Uw in ww,
            pw = this._mergePendingCrossTabFeatureFlagChanges(Uw, jw ? ww[Uw] : void 0),
            ow = this._pendingCrossTabFeatureFlagChanges.has(Uw) ? Uw in this.props : jw;
          ow === Uw in this.props && EL(pw, this.props[Uw]) || (ow ? this._setProp(Uw, pw, !1) : this._deleteProp(Uw, !1), Fw = !0)
        })), Fw && Uw && this._crossTabFeatureFlagHandlers.forEach((ww => ww())), Fw
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ww = tp._get(this._name),
            Pw = this._slotWriteState(KL);
          let Uw, Fw = !1,
            Dw = !1;
          if (ww !== Pw.storageValue)
            if (MU(ww)) Pw.storageValue = null;
            else {
              if (Uw = ZL(ww), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Uw), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Dw = this._mergeCrossTabFeatureFlagProperties(Uw, KL, !1), !this._splitStorage || EL(this._partitionProps().main, Uw) ? this._rememberCrossTabStorageFingerprint(Uw, KL, !0, ww) : Pw.storageValue = ww, Fw = !0
            } return this._splitStorage && zo.forEach((ww => {
            const Pw = tp._get(this._groupEntryName(ww)),
              uw = this._slotWriteState(ww),
              jw = Uw || {},
              pw = Fw && tL.some((Pw => {
                var Uw;
                return (null === (Uw = io(Pw)) || void 0 === Uw ? void 0 : Uw.storageGroup) === ww && Pw in jw
              }));
            if (Pw === uw.storageValue && !pw) return;
            if (MU(Pw)) return uw.storageValue = null, uw.persisted = !1, void(pw && (Dw = this._mergeCrossTabFeatureFlagProperties(jw, ww, !1) || Dw));
            const ow = ZL(Pw);
            Dw = this._mergeCrossTabFeatureFlagProperties(ow, ww, !1) || Dw, this._rememberCrossTabStorageFingerprint(ow, ww, !0, Pw)
          })), Dw
        } catch (Fw) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ww, Pw) {
        this._pendingCrossTabFeatureFlagChanges.set(ww, Pw);
        const Uw = io(ww);
        (null == Uw ? void 0 : Uw.volatile) || (this._slotWriteState((this._splitStorage ? null == Uw ? void 0 : Uw.storageGroup : void 0) || KL).fingerprint = void 0, this._markGroupDirty(ww))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        tL.forEach((ww => this._pendingCrossTabFeatureFlagChanges.set(ww, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ww = tp._get(this._name),
            Pw = ZL(ww);
          this._slotWriteState(KL).storageValue = ww, tL.forEach((ww => {
            var Uw;
            const Fw = this._splitStorage ? null === (Uw = io(ww)) || void 0 === Uw ? void 0 : Uw.storageGroup : void 0,
              Dw = Fw ? tp._get(this._groupEntryName(Fw)) : null;
            if (Fw) {
              const ww = this._slotWriteState(Fw);
              ww.storageValue = Dw, ww.persisted = !MU(Dw)
            }
            const uw = Fw && !MU(Dw) ? ZL(Dw) : Pw;
            ww in this.props ? this._markPendingCrossTabFeatureFlagChanges(ww, uw[ww], this.props[ww]) : ww in uw && this._setCrossTabFeatureFlagChangesPending(ww, !0)
          }))
        } catch (Fw) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ww, Pw) {
        const Uw = this._pendingCrossTabFeatureFlagChanges.get(ww);
        if (!Uw) return Pw;
        if (!0 === Uw) return this.props[ww];
        if ("$active_feature_flags" === ww) {
          const Fw = new Set(sU(Pw) ? Pw : []),
            Dw = new Set(sU(this.props[ww]) ? this.props[ww] : []);
          return Uw.forEach((ww => Dw.has(ww) ? Fw.add(ww) : Fw.delete(ww))), Array.from(Fw)
        }
        const Fw = AU(Pw) ? nD({}, Pw) : {},
          Dw = AU(this.props[ww]) ? this.props[ww] : {};
        return Uw.forEach((ww => {
          ww in Dw ? Fw[ww] = Dw[ww] : delete Fw[ww]
        })), Fw
      }
      _markPendingCrossTabFeatureFlagChanges(ww, Pw, Uw) {
        if (!eL(ww)) return;
        const Fw = this._pendingCrossTabFeatureFlagChanges.get(ww);
        if (!0 === Fw) return;
        let Dw = Pw;
        if (this._splitStorageEligible) try {
          var uw;
          const Pw = this._splitStorage ? null === (uw = io(ww)) || void 0 === uw ? void 0 : uw.storageGroup : void 0,
            Uw = Pw ? this._groupEntryName(Pw) : this._name;
          Dw = ZL(tp._get(Uw))[ww]
        } catch (ww) {}
        const jw = new Set(Fw || []);
        if ("$active_feature_flags" === ww) {
          if (!dU(Pw) && !sU(Pw) || !dU(Dw) && !sU(Dw) || !sU(Uw)) return void this._setCrossTabFeatureFlagChangesPending(ww, !0);
          const Fw = new Set(Pw || []),
            uw = new Set(Dw || []),
            pw = new Set(Uw);
          new Set([...Fw, ...pw]).forEach((ww => {
            Fw.has(ww) !== pw.has(ww) && jw.add(ww)
          })), jw.forEach((ww => {
            uw.has(ww) === pw.has(ww) && jw.delete(ww)
          }))
        } else {
          if (!AU(Uw)) return void(EL(Dw, Uw) ? this._pendingCrossTabFeatureFlagChanges.delete(ww) : this._setCrossTabFeatureFlagChangesPending(ww, !0));
          {
            if (!dU(Pw) && !AU(Pw) || dU(Pw) && lU(Uw) && dU(Dw)) return void this._setCrossTabFeatureFlagChangesPending(ww, !0);
            const Fw = AU(Pw) ? Pw : {},
              uw = AU(Dw) ? Dw : {};
            new Set([...Object.keys(Fw), ...Object.keys(Uw)]).forEach((ww => {
              ww in Fw == ww in Uw && EL(Fw[ww], Uw[ww]) || jw.add(ww)
            })), jw.forEach((ww => {
              ww in uw == ww in Uw && EL(uw[ww], Uw[ww]) && jw.delete(ww)
            }))
          }
        }
        jw.size ? this._setCrossTabFeatureFlagChangesPending(ww, jw) : this._pendingCrossTabFeatureFlagChanges.delete(ww)
      }
      _saveDebounceMs() {
        var ww;
        const Pw = null === (ww = this._config) || void 0 === ww ? void 0 : ww.persistence_save_debounce_ms;
        return fU(Pw) && Pw > 0 ? Pw : 0
      }
      _rememberCurrentCookieProperties(ww) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ww) try {
            const Pw = gp(ww, this._config.cookie_persisted_properties || []),
              Uw = np(Pw, this._config.cookie_persisted_properties || []),
              Fw = JSON.stringify(Pw) + "|" + JSON.stringify(Uw),
              Dw = Lp._get(this._name) || void 0;
            Dw && ap(this._name, Dw) === Fw && (this._lastSeenCookiePropertiesFingerprint = Fw, this._lastSeenMainCookieValue = Dw)
          } catch (ww) {} else try {
            const ww = Lp._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ww ? ap(this._name, ww) : void 0, this._lastSeenMainCookieValue = ww
          } catch (ww) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ww) {
        let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Uw || this._cookieSyncSuppressed || !ww.cookieWinsOnConflict || "localstorage+cookie" !== ww.persistence.toLowerCase()) return !1;
        try {
          Pw = Lp._get(this._name) || void 0
        } catch (ww) {}
        if (!Pw || Pw === this._lastSeenMainCookieValue) return !1;
        const Fw = ap(this._name, Pw);
        let Dw;
        try {
          Dw = Zp(JSON.parse(Pw))
        } catch (ww) {
          return !1
        }
        if ((Lp._get(this._name) || void 0) !== Pw) return !1;
        this._lastSeenCookiePropertiesFingerprint = Fw, this._lastSeenMainCookieValue = Pw;
        const uw = sp(this._name, Pw),
          jw = [...Qp, ...uw.properties],
          ew = {};
        if (Object.keys(Dw).forEach((ww => {
            const Pw = Dw[ww];
            (dU(Pw) || MU(Pw) || "" === Pw || "$user_state" === ww && "anonymous" !== Pw && "identified" !== Pw) && (ew[ww] = !0, delete Dw[ww])
          })), lU(Dw)) return !1;
        const gw = "distinct_id" in Dw || "anonymous" === Dw.$user_state || "identified" === Dw.$user_state,
          nw = this.props,
          sw = nw[lw],
          aw = nw[nP],
          Aw = yj({}, nw);
        [...Qp, ...ww.cookie_persisted_properties || []].forEach((ww => {
          if (-1 !== jw.indexOf(ww) && !(ww in Dw) && !ew[ww] && (gw || "distinct_id" !== ww && "$user_state" !== ww)) {
            const Pw = Aw[ww];
            (uw.isValid || -1 === Qp.indexOf(ww) || !1 !== Pw && 0 !== Pw) && delete Aw[ww]
          }
        })), this.props = yj(Aw, Dw), tL.forEach((ww => {
          const Pw = ww in this.props;
          ww in nw === Pw && EL(nw[ww], this.props[ww]) || (Pw ? this._markPendingCrossTabFeatureFlagChanges(ww, nw[ww], this.props[ww]) : this._setCrossTabFeatureFlagChangesPending(ww, !0))
        })), !gw || "$user_state" in Dw || "$user_state" in this.props || this._setProp(nP, RP);
        const dw = this.props[lw],
          Hw = this.props[nP];
        return !gw || dw === sw && Hw === aw || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Hp._set(oL(this._name), !0), this._deleteProp(Ew), this._deleteProp(pw), this._deleteProp(Qw), this._deleteProp(ow), this._deleteProp(Ww), this._deleteProp(tw), this._deleteProp(Kw), this._deleteProp(Lw), this._deleteProp(Zw), "anonymous" !== Hw || "identified" !== aw && "anonymous" !== Dw.$user_state && (dU(sw) || dw === sw) || (gL(this.props, Dw), this._deleteProp(hw)), "identified" === Hw ? this.props.$user_id = dw : delete this.props.$user_id, this._deleteProp(qw)), !0
      }
      consumeCookieIdentityChange() {
        const ww = oL(this._name),
          Pw = this._cookieIdentityChangePending || !!Hp._get(ww);
        return this._cookieIdentityChangePending = !1, Pw && Hp._remove(ww), Pw
      }
      _beginCookieSyncSuppression() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ww || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (dU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[KL], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ww ? this._publishSuppressedCookieSnapshot() : dU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ww) {
        -1 === pL.indexOf(ww.persistence.toLowerCase()) && (xj.critical("Unknown persistence type " + ww.persistence + "; falling back to localStorage+cookie"), ww.persistence = "localStorage+cookie");
        const Pw = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Fw = [...Qp, ...ww];
          return nD(nD({}, tp), {}, {
            _parse(ww) {
              try {
                let uw, jw = {};
                try {
                  uw = Lp._get(ww) || void 0, jw = uw ? Zp(JSON.parse(uw)) : {}
                } catch (ww) {}
                const pw = JSON.parse(tp._get(ww) || "{}");
                let ow;
                if (Pw) {
                  const Pw = sp(ww, uw),
                    Uw = [...Qp, ...Pw.properties],
                    Lw = {};
                  Object.keys(jw).forEach((ww => {
                    const Pw = jw[ww];
                    MU(Pw) || "" === Pw || "$user_state" === ww && "anonymous" !== Pw && "identified" !== Pw || (Lw[ww] = Pw)
                  }));
                  const Kw = "distinct_id" in Lw || "anonymous" === Lw.$user_state || "identified" === Lw.$user_state;
                  if (Object.keys(Lw).length > 0) {
                    var Dw;
                    const ww = pw[lw],
                      uw = null !== (Dw = pw.$user_state) && void 0 !== Dw ? Dw : RP;
                    Fw.forEach((ww => {
                      if (-1 !== Uw.indexOf(ww) && !(ww in jw) && (Kw || "distinct_id" !== ww && "$user_state" !== ww)) {
                        const Uw = pw[ww];
                        (Pw.isValid || -1 === Qp.indexOf(ww) || !1 !== Uw && 0 !== Uw) && delete pw[ww]
                      }
                    })), !Kw || "$user_state" in jw || "$user_state" in pw || (pw[nP] = RP), !Kw || ("distinct_id" in Lw ? Lw[lw] : pw[lw]) === ww && ("$user_state" in Lw ? Lw[nP] : pw[nP]) === uw || (ep.forEach((ww => delete pw[ww])), "identified" === Lw.$user_state && "distinct_id" in Lw ? pw.$user_id = Lw[lw] : delete pw.$user_id, "identified" !== Lw.$user_state && (delete pw[jP], delete pw[hw]), delete pw.__alias)
                  }
                  ow = yj(pw, Lw)
                } else ow = yj(jw, pw);
                return Uw() || tp._set(ww, ow), ow
              } catch (ww) {}
              return null
            },
            _set(Uw, Fw, Dw, uw, jw, pw) {
              const ow = tp._set(Uw, Fw, void 0, void 0, pw);
              try {
                const Lw = gp(Fw, ww);
                if (Object.keys(Lw).length) {
                  if (Pw) {
                    const Pw = hp(Uw),
                      Kw = np(Lw, ww);
                    if (Lp._set(Pw, Kw, Dw, uw, jw, pw), Lp._get(Pw) !== JSON.stringify(Kw)) {
                      Lp._remove(Pw, uw);
                      const ww = gp(Fw);
                      return Lp._set(Uw, ww, Dw, uw, jw, pw), ow
                    }
                  }
                  Lp._set(Uw, Lw, Dw, uw, jw, pw)
                }
              } catch (ww) {
                tp._error(ww)
              }
              return ow
            },
            _remove(ww, Pw) {
              try {
                null == XP || XP.localStorage.removeItem(ww), Lp._remove(ww, Pw), Lp._remove(hp(ww), Pw)
              } catch (ww) {
                tp._error(ww)
              }
            }
          })
        }(ww.cookie_persisted_properties || [], ww.cookieWinsOnConflict, (() => !!this._disabled));
        let Uw, Fw = !1,
          Dw = !1;
        const uw = ww.persistence.toLowerCase();
        return "localstorage" === uw && tp._is_supported() ? (Uw = tp, Dw = !0) : "localstorage+cookie" === uw && Pw._is_supported() ? (Uw = Pw, Dw = !0, Fw = !0) : "sessionstorage" === uw && Hp._is_supported() ? Uw = Hp : "memory" === uw ? Uw = lp : "cookie" === uw && Lp._is_supported() ? (Uw = Lp, Fw = !0) : Pw._is_supported() ? (Uw = Pw, Dw = !0, Fw = !0) : Lp._is_supported() ? (Uw = Lp, Fw = !0) : Uw = lp, this._splitStorageEligible = Dw, this._storesIdentityInCookie = Fw, Uw
      }
      _groupEntryName(ww) {
        return `${this._name}__${ww}`
      }
      _resolveSplitStorage(ww) {
        return this._splitStorageEligible && !!ww.split_storage
      }
      properties() {
        const ww = {};
        return Cj(this.props, ((Pw, Uw) => {
          const Fw = io(Uw);
          if (!Fw || "event" === Fw.exposure) {
            var Dw;
            if (null == Fw || null === (Dw = Fw.shouldSkipFromEventProperties) || void 0 === Dw ? void 0 : Dw.call(Fw, Pw)) return;
            ww[Uw] = Pw
          }
        })), ww
      }
      load() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ww) return;
        const Pw = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Uw = Pw ? tp._parse(this._name) : null;
        let Fw = {};
        if (Pw) try {
          Fw = Zp(Lp._parse(this._name)), Cj(Fw, ((ww, Pw) => {
            (dU(ww) || MU(ww) || "" === ww) && delete Fw[Pw]
          }))
        } catch (ww) {}
        const Dw = this.LDw._parse(this._name);
        if (Dw && (this.props = yj({}, Dw)), this._splitStorage && this._loadGroupEntries(), Pw && Dw) {
          var uw, jw;
          const ww = null == Uw ? void 0 : Uw[lw],
            Pw = null !== (uw = null == Uw ? void 0 : Uw.$user_state) && void 0 !== uw ? uw : RP,
            pw = Dw[lw],
            ow = null !== (jw = Dw.$user_state) && void 0 !== jw ? jw : RP;
          if (pw !== ww || ow !== Pw) {
            this._cookieIdentityChangePending = !0, this._disabled || Hp._set(oL(this._name), !0);
            const Uw = yj({}, this.props);
            ep.forEach((ww => delete Uw[ww])), "anonymous" !== ow || "identified" !== Pw && "anonymous" !== Fw.$user_state && (dU(ww) || pw === ww) || (gL(Uw, Fw), delete Uw[hw]), this.props = Uw;
            const Dw = new Set;
            ep.forEach((ww => {
              var Pw;
              const Uw = null === (Pw = io(ww)) || void 0 === Pw ? void 0 : Pw.storageGroup;
              Uw && Dw.add(Uw)
            })), Dw.forEach((ww => {
              if (this._disabled) return;
              const Pw = {};
              Cj(this.props, ((Uw, Fw) => {
                var Dw;
                (null === (Dw = io(Fw)) || void 0 === Dw ? void 0 : Dw.storageGroup) === ww && (Pw[Fw] = Uw)
              })), lU(Pw) ? (tp._remove(this._groupEntryName(ww)), this._slotState[ww] = {}) : tp._set(this._groupEntryName(ww), Pw) && (this._slotState[ww] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Pw, ww)
              })
            }))
          }
        }
        Hp._get(oL(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ww of zo) {
          const Pw = tp._parse(this._groupEntryName(ww));
          if (Pw && !lU(Pw)) {
            const Uw = this._slotWriteState(ww);
            Uw.persisted = !0, this._mainCarriesGroupKey(ww) || (Uw.fingerprint = this._entryFingerprint(Pw, ww)), this._groupEntryIsStale(ww, Pw) || yj(this.props, Pw)
          }
        }
      }
      _mainCarriesGroupKey(ww) {
        return Object.keys(this.props).some((Pw => {
          var Uw;
          return (null === (Uw = io(Pw)) || void 0 === Uw ? void 0 : Uw.storageGroup) === ww
        }))
      }
      _groupEntryIsStale(ww, Pw) {
        const Uw = jL[ww];
        if (!Uw) return !1;
        const Fw = Pw[Uw],
          Dw = this.props[Uw];
        return fU(Fw) && fU(Dw) && Dw > Fw
      }
      refreshKey(ww) {
        var Pw;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ww)) return;
        const Uw = this._splitStorage ? null === (Pw = io(ww)) || void 0 === Pw ? void 0 : Pw.storageGroup : void 0,
          Fw = Uw ? tp._parse(this._groupEntryName(Uw)) : this.LDw._parse(this._name);
        if (Fw && ww in Fw) this._setProp(ww, Fw[ww], !1);
        else {
          if (Uw) {
            const Pw = this.LDw._parse(this._name);
            if (Pw && ww in Pw) return void this._setProp(ww, Pw[ww], !1)
          }
          this._deleteProp(ww, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ww = this._saveDebounceMs();
        ww > 0 ? dU(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ww)) : this._writeNow()
      }
      flush() {
        dU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ww) return;
        ww || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || QL.forEach((ww => this.refreshKey(ww))));
        const Pw = !ww && !this._storageMigrationInProgress;
        Pw || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Uw = !!Pw && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && xj.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Uw && this._crossTabFeatureFlagHandlers.forEach((ww => ww())));
        const Fw = this._writeEntry(this.LDw, this._name, this.props, KL);
        "written" === Fw && this._rememberCurrentCookieProperties(this.props), "failed" !== Fw && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Uw && this._crossTabFeatureFlagHandlers.forEach((ww => ww()))
      }
      _writeNowSplit() {
        const {
          main: ww,
          groups: Pw
        } = this._partitionProps(), Uw = this._writeEntry(this.LDw, this._name, ww, KL);
        "written" === Uw && this._rememberCurrentCookieProperties(ww), "failed" !== Uw && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), tL.forEach((ww => {
          var Pw;
          (null === (Pw = io(ww)) || void 0 === Pw ? void 0 : Pw.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ww)
        })));
        for (const Dw of zo) {
          var Fw;
          const ww = Pw[Dw];
          if (lU(ww) && !(null === (Fw = this._slotState[Dw]) || void 0 === Fw ? void 0 : Fw.persisted)) {
            tL.forEach((ww => {
              var Pw;
              (null === (Pw = io(ww)) || void 0 === Pw ? void 0 : Pw.storageGroup) === Dw && this._pendingCrossTabFeatureFlagChanges.delete(ww)
            }));
            continue
          }
          const Uw = this._writeEntry(tp, this._groupEntryName(Dw), ww, Dw);
          "failed" !== Uw && tL.forEach((ww => {
            const Pw = io(ww);
            (null == Pw ? void 0 : Pw.storageGroup) !== Dw || "written" !== Uw && Pw.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ww)
          }))
        }
      }
      _partitionProps() {
        const ww = {},
          Pw = {
            flags: {},
            surveys: {}
          };
        return Cj(this.props, ((Uw, Fw) => {
          var Dw;
          const uw = null === (Dw = io(Fw)) || void 0 === Dw ? void 0 : Dw.storageGroup;
          uw ? Pw[uw][Fw] = Uw : ww[Fw] = Uw
        })), {
          main: ww,
          groups: Pw
        }
      }
      _entryFingerprint(ww, Pw) {
        if (Pw === KL) return JSON.stringify(ww) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Uw = {};
        return Cj(ww, ((ww, Pw) => {
          var Fw;
          Uw[Pw] = (null === (Fw = io(Pw)) || void 0 === Fw ? void 0 : Fw.volatile) ? "__volatile__" : ww
        })), JSON.stringify(Uw)
      }
      _writeEntry(ww, Pw, Uw, Fw) {
        const Dw = this._slotWriteState(Fw);
        if (Fw !== KL && !Dw.uG && !dU(Dw.fingerprint)) return "skipped";
        let uw;
        try {
          if (uw = this._entryFingerprint(Uw, Fw), uw === Dw.fingerprint) return Dw.uG = !1, "skipped"
        } catch (ww) {
          uw = void 0
        }
        return ww._set(Pw, Uw, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Dw.uG = !1, Fw !== KL && (Dw.persisted = !0), dU(uw) || (Dw.fingerprint = uw), this._splitStorageEligible && (Dw.storageValue = tp._get(Pw)), "written") : (this._config.debug && xj.warn(`failed to persist storage entry "${Pw}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ww = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), dU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.LDw._remove(this._name, !1), this.LDw._remove(this._name, !0), !ww && this._ownsSplitStorage)
          for (const Pw of zo) tp._remove(this._groupEntryName(Pw));
        ww ? delete this._slotState[KL] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ww, Pw, Uw) {
        if (AU(ww)) {
          this.syncCookieProperties(), dU(Pw) && (Pw = "None"), this._expire_days = dU(Uw) ? this._default_expiry : Uw;
          let Fw = !1;
          if (Cj(ww, ((ww, Uw) => {
              this.props.hasOwnProperty(Uw) && this.props[Uw] !== Pw || (this._setProp(Uw, ww), Fw = !0)
            })), Fw) return this.save(), !0
        }
        return !1
      }
      register(ww, Pw) {
        if (AU(ww)) {
          this.syncCookieProperties(), this._expire_days = dU(Pw) ? this._default_expiry : Pw;
          let Uw = !1;
          if (Cj(ww, ((Pw, Fw) => {
              ww.hasOwnProperty(Fw) && (this.props[Fw] !== Pw || AU(Pw) || sU(Pw)) && (this._setProp(Fw, Pw), Uw = !0)
            })), Uw) return this.save(), !0
        }
        return !1
      }
      unregister(ww) {
        this.syncCookieProperties();
        const Pw = "string" == typeof ww ? [ww] : ww;
        let Uw = !1;
        for (const Fw of Pw) Fw in this.props && (this._deleteProp(Fw), Uw = !0);
        Uw && this.save()
      }
      update_campaign_params() {
        const ww = null == wU ? void 0 : wU.URL;
        if (ww === this._campaign_params_url) return;
        const Pw = Io(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Uw = !lU(cj(Pw));
        return Uw && this.register(Pw), this._campaign_params_url = ww, Uw ? Pw : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ww = null == wU ? void 0 : wU.referrer;
          return ww ? No(ww) : {}
        }())
      }
      update_referrer_info() {
        var ww;
        this.register_once({
          $referrer: UL(),
          $referring_domain: (null == wU ? void 0 : wU.referrer) && (null === (ww = yo(wU.referrer)) || void 0 === ww ? void 0 : ww.host) || PL
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ww = FL(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [dP]: this._storesIdentityInCookie ? {
            r: LL(ww.r),
            u: ww.u ? LL(ww.u) : void 0
          } : ww
        }, void 0)
      }
      get_initial_props() {
        const ww = {};
        Cj([lP, AP], (Pw => {
          const Uw = this.props[Pw];
          Uw && Cj(Uw, (function(Pw, Uw) {
            ww["$initial_" + EU(Uw)] = Pw
          }))
        }));
        const Pw = this.props[dP];
        if (Pw) {
          const Uw = function(ww) {
            const Pw = DL(ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Uw = {};
            return Cj(Pw, (function(ww, Pw) {
              Uw[`$initial_${EU(Pw)}`] = ww
            })), Uw
          }(Pw, this._config.disable_capture_url_hashes);
          yj(ww, Uw)
        }
        return ww
      }
      safe_merge(ww) {
        return Cj(this.props, (function(Pw, Uw) {
          Uw in ww || (ww[Uw] = Pw)
        })), ww
      }
      update_config(ww, Pw, Uw) {
        const Fw = ww.persistence !== Pw.persistence,
          Dw = !((ww, Pw) => {
            if (ww.length !== Pw.length) return !1;
            const Uw = [...ww].sort(),
              Fw = [...Pw].sort();
            return Uw.every(((ww, Pw) => ww === Fw[Pw]))
          })(ww.cookie_persisted_properties || [], Pw.cookie_persisted_properties || []),
          uw = Fw || Dw,
          jw = ww.cookieWinsOnConflict !== Pw.cookieWinsOnConflict,
          pw = ww.disable_persistence || !!Uw,
          ow = !!this._disabled && !pw;
        pw || this._syncCookieProperties(Pw, ow), this._config = ww, !pw && (Fw || Dw || jw) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(nD(nD({}, ww), {}, {
          cookie_persisted_properties: Pw.cookie_persisted_properties
        }), ow));
        const Lw = uw || jw ? this._buildStorage(ww) : this.LDw;
        this._truncateExistingPersonInfoForCookie();
        const Kw = this._resolveSplitStorage(ww),
          tw = uw || Kw !== this._splitStorage,
          ew = !pw && (tw || ww.cross_subdomain_cookie !== this._cross_subdomain || ww.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(ow);
        this._storageMigrationInProgress = tw;
        try {
          if (this._default_expiry = this._expire_days = ww.cookie_expiration, this.set_disabled(pw), this.set_cross_subdomain(ww.cross_subdomain_cookie), this.set_secure(ww.secure_cookie), tw) {
            const ww = this.props;
            this.clear(), this.LDw = Lw, this._splitStorage = Kw, this.props = ww, this.save()
          } else jw && (this.LDw = Lw, pw || (delete this._slotState[KL], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, ew && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ww = this.props[dP];
        if (!this._storesIdentityInCookie || !AU(ww) || "string" != typeof ww.r) return;
        const Pw = LL(ww.r),
          Uw = "string" == typeof ww.u ? LL(ww.u) : ww.u;
        Pw === ww.r && Uw === ww.u || this._setProp(dP, nD(nD({}, ww), {}, {
          r: Pw,
          u: Uw
        }))
      }
      set_disabled(ww) {
        this._disabled = ww, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ww) {
        ww !== this._cross_subdomain && (this._cross_subdomain = ww, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ww) {
        ww !== this._secure && (this._secure = ww, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ww, Pw) {
        const Uw = this.props.__timers || {};
        Uw[ww] = Pw, this._setProp(Yw, Uw), this.save()
      }
      remove_event_timer(ww) {
        const Pw = this.props.__timers || {},
          Uw = Pw[ww];
        return dU(Uw) || (delete Pw[ww], this._setProp(Yw, Pw), this.save()), Uw
      }
      get_property(ww) {
        return this.props[ww]
      }
      set_property(ww, Pw) {
        this._setProp(ww, Pw), this.save()
      }
      _setProp(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Fw;
        const Dw = this.props[ww];
        this.props[ww] = Pw, Uw && ("distinct_id" !== ww && "$user_state" !== ww || Dw === Pw || (this._localIdentityChangePending = !0), hL(ww) && !EL(Dw, Pw) && this._metaIdentifierChangePending.add(ww), this._markPendingCrossTabFeatureFlagChanges(ww, Dw, Pw), (null === (Fw = io(ww)) || void 0 === Fw ? void 0 : Fw.volatile) || this._markGroupDirty(ww))
      }
      _deleteProp(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ww], Pw && (eL(ww) && this._setCrossTabFeatureFlagChangesPending(ww, !0), hL(ww) && this._metaIdentifierChangePending.add(ww), this._markGroupDirty(ww))
      }
      _markGroupDirty(ww) {
        var Pw;
        const Uw = null === (Pw = io(ww)) || void 0 === Pw ? void 0 : Pw.storageGroup;
        Uw && (this._slotWriteState(Uw).uG = !0)
      }
      _slotWriteState(ww) {
        return this._slotState[ww] || (this._slotState[ww] = {})
      }
    };
    const nL = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      sL = "events",
      aL = "cancelEvents",
      AL = "popover",
      lL = "api",
      dL = "widget",
      HL = "survey shown",
      qL = "survey dismissed",
      ML = "survey sent",
      mL = "$survey_id",
      fL = "$survey_iteration",
      BL = "$survey_last_seen_date",
      zL = "popover",
      YL = "inline";

    function SL(ww) {
      let Pw = !0;
      return {
        dispose() {
          if (Pw) {
            Pw = !1;
            const Uw = ww();
            Uw && aU(Uw.then) && Uw.then(void 0, (() => {}))
          }
        }
      }
    }
    const iL = "product tour shown",
      kL = "$product_tour_last_seen_date",
      xL = "$product_tour_type",
      GL = Gj("[RateLimiter]");
    var vL = class {
      constructor(ww) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ww => {
          const Pw = ww.text;
          if (Pw && Pw.length) try {
            (JSON.parse(Pw).quota_limited || []).forEach((ww => {
              GL.info(`${ww||"events"} is quota limited.`), this.serverLimits[ww] = (new Date).getTime() + 6e4
            }))
          } catch (ww) {
            return void GL.warn(`could not rate limit - continuing. Error: "${null==ww?void 0:ww.message}"`, {
              text: Pw
            })
          }
        }, this.instance = ww, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ww;
        return (null === (ww = this.instance.config.rate_limiting) || void 0 === ww ? void 0 : ww.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ww;
        return Math.max((null === (ww = this.instance.config.rate_limiting) || void 0 === ww ? void 0 : ww.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Pw, Uw, Fw;
        const {
          captureEventsBurstLimit: Dw,
          captureEventsPerSecond: uw
        } = this, jw = (new Date).getTime(), pw = null !== (Pw = null === (Uw = this.instance.persistence) || void 0 === Uw ? void 0 : Uw.get_property("$capture_rate_limit")) && void 0 !== Pw ? Pw : {
          tokens: Dw,
          last: jw
        };
        pw.tokens += (jw - pw.last) / 1e3 * uw, pw.last = jw, pw.tokens > Dw && (pw.tokens = Dw);
        const ow = 1 > pw.tokens;
        if (ow || ww || (pw.tokens = Math.max(0, pw.tokens - 1)), ow && !ww) {
          const ww = (fU(pw.dropped) ? pw.dropped : 0) + 1;
          pw.dropped = ww, !this.lastEventRateLimited && this._captureWarning(ww) && (pw.dropped = 0)
        }
        return this.lastEventRateLimited = ow, null === (Fw = this.instance.persistence) || void 0 === Fw || Fw.set_property("$capture_rate_limit", pw), {
          isRateLimited: ow,
          remainingTokens: pw.tokens
        }
      }
      _isPropertyAllowed(ww) {
        const Pw = this.instance.config.property_denylist;
        return !sU(Pw) || !Pw.includes(ww)
      }
      _triggeringPage() {
        var ww;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == PU ? void 0 : PU.pathname)) return `${null!==(ww=PU.origin)&&void 0!==ww?ww:""}${PU.pathname}`
      }
      _captureWarning(ww) {
        var Pw, Uw;
        const {
          captureEventsBurstLimit: Fw,
          captureEventsPerSecond: Dw
        } = this, uw = this._triggeringPage(), jw = this._isPropertyAllowed("$session_id") ? null === (Pw = (Uw = this.instance).get_session_id) || void 0 === Pw ? void 0 : Pw.call(Uw) : void 0, pw = [`${ww} event(s) dropped since the last warning`, uw ? `triggered on ${uw}` : void 0, jw ? `session ${jw}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${pw}. Config is set to ${Dw} events per second and ${Fw} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ww) {
        const Pw = this.serverLimits[ww || "events"] || !1;
        return !1 !== Pw && (new Date).getTime() < Pw
      }
    };
    const CL = Gj("[RemoteConfig]");
    var yL = class {
      constructor(ww) {
        this._instance = ww
      }
      get remoteConfig() {
        var ww;
        return null === (ww = oU._POSTHOG_REMOTE_CONFIG) || void 0 === ww || null === (ww = ww[this._instance.config.token]) || void 0 === ww ? void 0 : ww.config
      }
      _loadRemoteConfigJs(ww) {
        var Pw, Uw, Fw;
        (null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw ? void 0 : Pw.loadExternalDependency) ? null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Fw = Uw.loadExternalDependency) || void 0 === Fw || Fw.call(Uw, this._instance, "remote-config", (() => ww(this.remoteConfig))): ww()
      }
      _loadRemoteConfigJSON(ww) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ww
        })
      }
      load() {
        try {
          if (this.remoteConfig) return CL.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void CL.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ww => {
            if (!ww) return CL.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ww => {
              this._onRemoteConfig(ww.json, ww)
            }));
            this._onRemoteConfig(ww)
          }))
        } catch (Fw) {
          CL.error("Error loading remote config", Fw), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ww, Pw) {
        !ww && Pw && (0 === Pw.statusCode ? Pw.error || CL.warn("Failed to fetch remote config from PostHog.") : CL.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ww ? {
            ok: !0,
            config: ww
          } : {
            ok: !1
          })
        } catch (ww) {
          CL.error("Error applying remote config", ww)
        }
        if (!1 !== (null == ww ? void 0 : ww.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Uw;
          null === (Uw = this._instance.featureFlags) || void 0 === Uw || Uw.ensureFlagsLoaded()
        } catch (ww) {
          CL.error("Error loading feature flags", ww)
        }
      }
    };
    var RL = Uint8Array,
      OL = Uint16Array,
      cL = Uint32Array,
      TL = new RL([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      JL = new RL([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      VL = new RL([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      rL = function(ww, Pw) {
        for (var Uw = new OL(31), Fw = 0; 31 > Fw; ++Fw) Uw[Fw] = Pw += 1 << ww[Fw - 1];
        var Dw = new cL(Uw[30]);
        for (Fw = 1; 30 > Fw; ++Fw)
          for (var uw = Uw[Fw]; Uw[Fw + 1] > uw; ++uw) Dw[uw] = uw - Uw[Fw] << 5 | Fw;
        return [Uw, Dw]
      },
      IL = rL(TL, 2),
      XL = IL[1];
    IL[0][28] = 258, XL[258] = 28;
    for (var NL = rL(JL, 0)[1], bL = new OL(32768), wK = 0; 32768 > wK; ++wK) {
      var PK = (43690 & wK) >>> 1 | (21845 & wK) << 1;
      bL[wK] = ((65280 & (PK = (61680 & (PK = (52428 & PK) >>> 2 | (13107 & PK) << 2)) >>> 4 | (3855 & PK) << 4)) >>> 8 | (255 & PK) << 8) >>> 1
    }
    var UK = function(ww, Pw, Uw) {
        for (var Fw = ww.length, Dw = 0, uw = new OL(Pw); Fw > Dw; ++Dw) ++uw[ww[Dw] - 1];
        var jw, pw = new OL(Pw);
        for (Dw = 0; Pw > Dw; ++Dw) pw[Dw] = pw[Dw - 1] + uw[Dw - 1] << 1;
        if (Uw) {
          jw = new OL(1 << Pw);
          var ow = 15 - Pw;
          for (Dw = 0; Fw > Dw; ++Dw)
            if (ww[Dw])
              for (var Lw = Dw << 4 | ww[Dw], Kw = Pw - ww[Dw], tw = pw[ww[Dw] - 1]++ << Kw, ew = tw | (1 << Kw) - 1; ew >= tw; ++tw) jw[bL[tw] >>> ow] = Lw
        } else
          for (jw = new OL(Fw), Dw = 0; Fw > Dw; ++Dw) jw[Dw] = bL[pw[ww[Dw] - 1]++] >>> 15 - ww[Dw];
        return jw
      },
      FK = new RL(288);
    for (wK = 0; 144 > wK; ++wK) FK[wK] = 8;
    for (wK = 144; 256 > wK; ++wK) FK[wK] = 9;
    for (wK = 256; 280 > wK; ++wK) FK[wK] = 7;
    for (wK = 280; 288 > wK; ++wK) FK[wK] = 8;
    var DK = new RL(32);
    for (wK = 0; 32 > wK; ++wK) DK[wK] = 5;
    var uK = UK(FK, 9, 0),
      jK = UK(DK, 5, 0),
      pK = function(ww) {
        return (ww / 8 | 0) + (7 & ww && 1)
      },
      oK = function(ww, Pw, Uw) {
        (null == Pw || 0 > Pw) && (Pw = 0), (null == Uw || Uw > ww.length) && (Uw = ww.length);
        var Fw = new(ww instanceof OL ? OL : ww instanceof cL ? cL : RL)(Uw - Pw);
        return Fw.set(ww.subarray(Pw, Uw)), Fw
      },
      LK = function(ww, Pw, Uw) {
        var Fw = Pw / 8 | 0;
        ww[Fw] |= Uw <<= 7 & Pw, ww[Fw + 1] |= Uw >>> 8
      },
      KK = function(ww, Pw, Uw) {
        var Fw = Pw / 8 | 0;
        ww[Fw] |= Uw <<= 7 & Pw, ww[Fw + 1] |= Uw >>> 8, ww[Fw + 2] |= Uw >>> 16
      },
      tK = function(ww, Pw) {
        for (var Uw = [], Fw = 0; ww.length > Fw; ++Fw) ww[Fw] && Uw.push({
          s: Fw,
          f: ww[Fw]
        });
        var Dw = Uw.length,
          uw = Uw.slice();
        if (!Dw) return [new RL(0), 0];
        if (1 == Dw) {
          var jw = new RL(Uw[0].s + 1);
          return jw[Uw[0].s] = 1, [jw, 1]
        }
        Uw.sort((function(ww, Pw) {
          return ww.f - Pw.f
        })), Uw.push({
          s: -1,
          f: 25001
        });
        var pw = Uw[0],
          ow = Uw[1],
          Lw = 0,
          Kw = 1,
          tw = 2;
        for (Uw[0] = {
            s: -1,
            f: pw.f + ow.f,
            l: pw,
            r: ow
          }; Kw != Dw - 1;) pw = Uw[Uw[tw].f > Uw[Lw].f ? Lw++ : tw++], ow = Uw[Lw != Kw && Uw[tw].f > Uw[Lw].f ? Lw++ : tw++], Uw[Kw++] = {
          s: -1,
          f: pw.f + ow.f,
          l: pw,
          r: ow
        };
        var ew = uw[0].s;
        for (Fw = 1; Dw > Fw; ++Fw) uw[Fw].s > ew && (ew = uw[Fw].s);
        var Qw = new OL(ew + 1),
          hw = eK(Uw[Kw - 1], Qw, 0);
        if (hw > Pw) {
          Fw = 0;
          var Ew = 0,
            Zw = hw - Pw,
            gw = 1 << Zw;
          for (uw.sort((function(ww, Pw) {
              return Qw[Pw.s] - Qw[ww.s] || ww.f - Pw.f
            })); Dw > Fw; ++Fw) {
            var Ww = uw[Fw].s;
            if (Pw >= Qw[Ww]) break;
            Ew += gw - (1 << hw - Qw[Ww]), Qw[Ww] = Pw
          }
          for (Ew >>>= Zw; Ew > 0;) {
            var nw = uw[Fw].s;
            Pw > Qw[nw] ? Ew -= 1 << Pw - Qw[nw]++ - 1 : ++Fw
          }
          for (; Fw >= 0 && Ew; --Fw) {
            var sw = uw[Fw].s;
            Qw[sw] == Pw && (--Qw[sw], ++Ew)
          }
          hw = Pw
        }
        return [new RL(Qw), hw]
      },
      eK = function(ww, Pw, Uw) {
        return -1 == ww.s ? Math.max(eK(ww.l, Pw, Uw + 1), eK(ww.r, Pw, Uw + 1)) : Pw[ww.s] = Uw
      },
      QK = function(ww) {
        for (var Pw = ww.length; Pw && !ww[--Pw];);
        for (var Uw = new OL(++Pw), Fw = 0, Dw = ww[0], uw = 1, jw = function(ww) {
            Uw[Fw++] = ww
          }, pw = 1; Pw >= pw; ++pw)
          if (ww[pw] == Dw && pw != Pw) ++uw;
          else {
            if (!Dw && uw > 2) {
              for (; uw > 138; uw -= 138) jw(32754);
              uw > 2 && (jw(uw > 10 ? uw - 11 << 5 | 28690 : uw - 3 << 5 | 12305), uw = 0)
            } else if (uw > 3) {
              for (jw(Dw), --uw; uw > 6; uw -= 6) jw(8304);
              uw > 2 && (jw(uw - 3 << 5 | 8208), uw = 0)
            }
            for (; uw--;) jw(Dw);
            uw = 1, Dw = ww[pw]
          } return [Uw.subarray(0, Fw), Pw]
      },
      hK = function(ww, Pw) {
        for (var Uw = 0, Fw = 0; Pw.length > Fw; ++Fw) Uw += ww[Fw] * Pw[Fw];
        return Uw
      },
      EK = function(ww, Pw, Uw) {
        var Fw = Uw.length,
          Dw = pK(Pw + 2);
        ww[Dw] = 255 & Fw, ww[Dw + 1] = Fw >>> 8, ww[Dw + 2] = 255 ^ ww[Dw], ww[Dw + 3] = 255 ^ ww[Dw + 1];
        for (var uw = 0; Fw > uw; ++uw) ww[Dw + uw + 4] = Uw[uw];
        return 8 * (Dw + 4 + Fw)
      },
      ZK = function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw) {
        LK(Pw, Kw++, Uw), ++Dw[256];
        for (var tw = tK(Dw, 15), ew = tw[0], Qw = tw[1], hw = tK(uw, 15), Ew = hw[0], Zw = hw[1], gw = QK(ew), Ww = gw[0], nw = gw[1], sw = QK(Ew), aw = sw[0], Aw = sw[1], lw = new OL(19), dw = 0; Ww.length > dw; ++dw) lw[31 & Ww[dw]]++;
        for (dw = 0; aw.length > dw; ++dw) lw[31 & aw[dw]]++;
        for (var Hw = tK(lw, 7), qw = Hw[0], Mw = Hw[1], mw = 19; mw > 4 && !qw[VL[mw - 1]]; --mw);
        var fw, Bw, zw, Yw, Sw = Lw + 5 << 3,
          iw = hK(Dw, FK) + hK(uw, DK) + jw,
          kw = hK(Dw, ew) + hK(uw, Ew) + jw + 14 + 3 * mw + hK(lw, qw) + (2 * lw[16] + 3 * lw[17] + 7 * lw[18]);
        if (iw >= Sw && kw >= Sw) return EK(Pw, Kw, ww.subarray(ow, ow + Lw));
        if (LK(Pw, Kw, 1 + (iw > kw)), Kw += 2, iw > kw) {
          fw = UK(ew, Qw, 0), Bw = ew, zw = UK(Ew, Zw, 0), Yw = Ew;
          var xw = UK(qw, Mw, 0);
          for (LK(Pw, Kw, nw - 257), LK(Pw, Kw + 5, Aw - 1), LK(Pw, Kw + 10, mw - 4), Kw += 14, dw = 0; mw > dw; ++dw) LK(Pw, Kw + 3 * dw, qw[VL[dw]]);
          Kw += 3 * mw;
          for (var Gw = [Ww, aw], vw = 0; 2 > vw; ++vw) {
            var Cw = Gw[vw];
            for (dw = 0; Cw.length > dw; ++dw) LK(Pw, Kw, xw[yw = 31 & Cw[dw]]), Kw += qw[yw], yw > 15 && (LK(Pw, Kw, Cw[dw] >>> 5 & 127), Kw += Cw[dw] >>> 12)
          }
        } else fw = uK, Bw = FK, zw = jK, Yw = DK;
        for (dw = 0; pw > dw; ++dw)
          if (Fw[dw] > 255) {
            var yw;
            KK(Pw, Kw, fw[257 + (yw = Fw[dw] >>> 18 & 31)]), Kw += Bw[yw + 257], yw > 7 && (LK(Pw, Kw, Fw[dw] >>> 23 & 31), Kw += TL[yw]);
            var Rw = 31 & Fw[dw];
            KK(Pw, Kw, zw[Rw]), Kw += Yw[Rw], Rw > 3 && (KK(Pw, Kw, Fw[dw] >>> 5 & 8191), Kw += JL[Rw])
          } else KK(Pw, Kw, fw[Fw[dw]]), Kw += Bw[Fw[dw]];
        return KK(Pw, Kw, fw[256]), Kw + Bw[256]
      },
      gK = new cL([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      WK = (new RL(0), function() {
        for (var ww = new cL(256), Pw = 0; 256 > Pw; ++Pw) {
          for (var Uw = Pw, Fw = 9; --Fw;) Uw = (1 & Uw && 3988292384) ^ Uw >>> 1;
          ww[Pw] = Uw
        }
        return ww
      }()),
      nK = function(ww, Pw, Uw) {
        for (; Uw; ++Pw) ww[Pw] = Uw, Uw >>>= 8
      };
    const sK = !!FU || !!UU,
      aK = new WeakMap,
      AK = "text/plain";
    let lK = 0,
      dK = !1;
    const HK = (ww, Pw) => {
        const [Uw, Fw] = ww.split("#"), [Dw, uw] = Uw.split("?");
        if (!uw) return ww;
        const jw = uw.split("&").filter((ww => ww.split("=")[0] !== Pw)).join("&");
        return `${Dw}${jw?`?${jw}`:""}${Fw?`#${Fw}`:""}`
      },
      qK = function(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Fw;
        const [Dw, uw] = ww.split("?"), jw = nD({}, Pw), pw = null !== (Fw = null == uw ? void 0 : uw.split("&").map((ww => {
          var Pw;
          const [Fw, Dw] = ww.split("="), uw = Uw && null !== (Pw = jw[Fw]) && void 0 !== Pw ? Pw : Dw;
          return delete jw[Fw], `${Fw}=${uw}`
        }))) && void 0 !== Fw ? Fw : [], ow = function(ww) {
          let Pw, Uw, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Dw = [];
          return Cj(ww, (function(ww, Fw) {
            dU(ww) || dU(Fw) || "undefined" === Fw || (Pw = encodeURIComponent((ww => ww instanceof File)(ww) ? ww.name : ww.toString()), Uw = encodeURIComponent(Fw), Dw[Dw.length] = Uw + "=" + Pw)
          })), Dw.join(Fw)
        }(jw);
        return ow && pw.push(ow), pw.length > 0 ? `${Dw}?${pw.join("&")}` : Dw
      },
      MK = ww => {
        if (ww._encodedBody) return ww._encodedBody;
        const {
          data: Pw,
          compression: Uw
        } = ww;
        if (!Pw) return;
        if (Uw === nL.GZipJS) {
          const ww = function(ww, Pw) {
            void 0 === Pw && (Pw = {});
            var Uw = function() {
                var ww = 4294967295;
                return {
                  p(Pw) {
                    for (var Uw = ww, Fw = 0; Pw.length > Fw; ++Fw) Uw = WK[255 & Uw ^ Pw[Fw]] ^ Uw >>> 8;
                    ww = Uw
                  },
                  d: () => 4294967295 ^ ww
                }
              }(),
              Fw = ww.length;
            Uw.p(ww);
            var Dw, uw, jw, pw, ow = (pw = 10 + ((Dw = Pw).filename && Dw.filename.length + 1 || 0), function(ww, Pw, Uw, Fw, Dw, uw) {
                var jw = ww.length,
                  pw = new RL(Fw + jw + 5 * (1 + Math.floor(jw / 7e3)) + 8),
                  ow = pw.subarray(Fw, pw.length - 8),
                  Lw = 0;
                if (!Pw || 8 > jw)
                  for (var Kw = 0; jw >= Kw; Kw += 65535) {
                    var tw = Kw + 65535;
                    jw > tw ? Lw = EK(ow, Lw, ww.subarray(Kw, tw)) : (ow[Kw] = uw, Lw = EK(ow, Lw, ww.subarray(Kw, jw)))
                  } else {
                    for (var ew = gK[Pw - 1], Qw = ew >>> 13, hw = 8191 & ew, Ew = (1 << Uw) - 1, Zw = new OL(32768), gw = new OL(Ew + 1), Ww = Math.ceil(Uw / 3), nw = 2 * Ww, sw = function(Pw) {
                        return (ww[Pw] ^ ww[Pw + 1] << Ww ^ ww[Pw + 2] << nw) & Ew
                      }, aw = new cL(25e3), Aw = new OL(288), lw = new OL(32), dw = 0, Hw = 0, qw = (Kw = 0, 0), Mw = 0, mw = 0; jw > Kw; ++Kw) {
                      var fw = sw(Kw),
                        Bw = 32767 & Kw,
                        zw = gw[fw];
                      if (Zw[Bw] = zw, gw[fw] = Bw, Kw >= Mw) {
                        var Yw = jw - Kw;
                        if ((dw > 7e3 || qw > 24576) && Yw > 423) {
                          Lw = ZK(ww, ow, 0, aw, Aw, lw, Hw, qw, mw, Kw - mw, Lw), qw = dw = Hw = 0, mw = Kw;
                          for (var Sw = 0; 286 > Sw; ++Sw) Aw[Sw] = 0;
                          for (Sw = 0; 30 > Sw; ++Sw) lw[Sw] = 0
                        }
                        var iw = 2,
                          kw = 0,
                          xw = hw,
                          Gw = Bw - zw & 32767;
                        if (Yw > 2 && fw == sw(Kw - Gw))
                          for (var vw = Math.min(Qw, Yw) - 1, Cw = Math.min(32767, Kw), yw = Math.min(258, Yw); Cw >= Gw && --xw && Bw != zw;) {
                            if (ww[Kw + iw] == ww[Kw + iw - Gw]) {
                              for (var Rw = 0; yw > Rw && ww[Kw + Rw] == ww[Kw + Rw - Gw]; ++Rw);
                              if (Rw > iw) {
                                if (iw = Rw, kw = Gw, Rw > vw) break;
                                var Ow = Math.min(Gw, Rw - 2),
                                  Tw = 0;
                                for (Sw = 0; Ow > Sw; ++Sw) {
                                  var Jw = Kw - Gw + Sw + 32768 & 32767,
                                    Vw = Jw - Zw[Jw] + 32768 & 32767;
                                  Vw > Tw && (Tw = Vw, zw = Jw)
                                }
                              }
                            }
                            Gw += (Bw = zw) - (zw = Zw[Bw]) + 32768 & 32767
                          }
                        if (kw) {
                          aw[qw++] = 268435456 | XL[iw] << 18 | NL[kw];
                          var rw = 31 & XL[iw],
                            Iw = 31 & NL[kw];
                          Hw += TL[rw] + JL[Iw], ++Aw[257 + rw], ++lw[Iw], Mw = Kw + iw, ++dw
                        } else aw[qw++] = ww[Kw], ++Aw[ww[Kw]]
                      }
                    }
                    Lw = ZK(ww, ow, uw, aw, Aw, lw, Hw, qw, mw, Kw - mw, Lw)
                  }
                return oK(pw, 0, Fw + pK(Lw) + 8)
              }(uw = ww, null == (jw = Pw).level ? 6 : jw.level, null == jw.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(uw.length)))) : 12 + jw.mem, pw, 0, !0)),
              Lw = ow.length;
            return function(ww, Pw) {
              var Uw = Pw.filename;
              if (ww[0] = 31, ww[1] = 139, ww[2] = 8, ww[8] = 2 > Pw.level ? 4 : 9 == Pw.level ? 2 : 0, ww[9] = 3, 0 != Pw.mtime && nK(ww, 4, Math.floor(new Date(Pw.mtime || Date.now()) / 1e3)), Uw) {
                ww[3] = 8;
                for (var Fw = 0; Uw.length >= Fw; ++Fw) ww[Fw + 10] = Uw.charCodeAt(Fw)
              }
            }(ow, Pw), nK(ow, Lw - 8, Uw.d()), nK(ow, Lw - 4, Fw), ow
          }(function(ww) {
            var Pw = ww.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ww);
            for (var Uw = new RL(ww.length + (ww.length >>> 1)), Fw = 0, Dw = function(ww) {
                Uw[Fw++] = ww
              }, uw = 0; Pw > uw; ++uw) {
              if (Fw + 5 > Uw.length) {
                var jw = new RL(Fw + 8 + (Pw - uw << 1));
                jw.set(Uw), Uw = jw
              }
              var pw = ww.charCodeAt(uw);
              128 > pw ? Dw(pw) : 2048 > pw ? (Dw(192 | pw >>> 6), Dw(128 | 63 & pw)) : pw > 55295 && 57344 > pw ? (Dw(240 | (pw = 65536 + (1047552 & pw) | 1023 & ww.charCodeAt(++uw)) >>> 18), Dw(128 | pw >>> 12 & 63), Dw(128 | pw >>> 6 & 63), Dw(128 | 63 & pw)) : (Dw(224 | pw >>> 12), Dw(128 | pw >>> 6 & 63), Dw(128 | 63 & pw))
            }
            return oK(Uw, 0, Fw)
          }(Co(Pw)), {
            mtime: 0
          });
          return {
            contentType: AK,
            body: ww.buffer.slice(ww.byteOffset, ww.byteOffset + ww.byteLength),
            estimatedSize: ww.byteLength
          }
        }
        if (Uw === nL.Base64) {
          const ww = function(ww) {
              return ww ? btoa(encodeURIComponent(ww).replace(/%([0-9A-F]{2})/g, ((ww, Pw) => String.fromCharCode(parseInt(Pw, 16))))) : ww
            }(Co(Pw)),
            Uw = (ww => "data=" + encodeURIComponent("string" == typeof ww ? ww : Co(ww)))(ww);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Uw,
            estimatedSize: new Blob([Uw]).size
          }
        }
        const Fw = Co(Pw);
        return {
          contentType: "application/json",
          body: Fw,
          estimatedSize: new Blob([Fw]).size
        }
      },
      mK = ww => {
        const Pw = () => "sendBeacon" === ww.transport ? {
          url: qK(ww.url, {
            compression: nL.Base64
          }),
          encodedBody: MK(nD(nD({}, ww), {}, {
            compression: nL.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: HK(ww.url, "compression"),
          encodedBody: MK(nD(nD({}, ww), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Uw;
        try {
          Uw = MK(ww)
        } catch (Uw) {
          if (nu(ww.compression, Ro(ww.url, "compression"))) return xj.error("Failed to gzip request body, sending uncompressed payload", Uw), Pw();
          throw Uw
        }
        return Uw && nu(ww.compression, Ro(ww.url, "compression")) && !((Fw = Uw.body) instanceof ArrayBuffer ? Wu(new Uint8Array(Fw)) : ArrayBuffer.isView(Fw) && Wu(new Uint8Array(Fw.buffer, Fw.byteOffset, Fw.byteLength))) ? (dK = !0, Pw()) : {
          url: ww.url,
          encodedBody: Uw
        };
        var Fw
      },
      fK = ww => {
        try {
          return mK(ww)
        } catch (uw) {
          var Pw;
          return xj.error(uw), void(null === (Pw = ww.callback) || void 0 === Pw || Pw.call(ww, {
            statusCode: 0,
            error: uw
          }))
        }
      },
      BK = function() {
        var ww = cU((function*(ww) {
          const Pw = yield function(ww) {
            return Hu.apply(this, arguments)
          }(Co(ww.data), uw.DEBUG, {
            rethrow: !0
          });
          if (!Pw) return ww;
          const Uw = yield Pw.arrayBuffer();
          return nD(nD({}, ww), {}, {
            _encodedBody: {
              contentType: AK,
              body: Uw,
              estimatedSize: Uw.byteLength
            }
          })
        }));
        return function(Pw) {
          return ww.apply(this, arguments)
        }
      }(),
      zK = /Failed to fetch|NetworkError|Load failed/i,
      YK = ww => "TypeError" === (null == ww ? void 0 : ww.name) && zK.test((null == ww ? void 0 : ww.message) || ""),
      SK = ww => {
        try {
          const Pw = function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ww || !ww) return;
            const Uw = ww.trim(),
              Fw = /^\d+\s*,/.test(Uw) ? Uw.slice(0, Uw.indexOf(",")).trim() : Uw;
            if (/^\d+$/.test(Fw)) {
              const ww = 1e3 * Math.min(Number(Fw), 300);
              return ww > 0 ? ww : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Fw)) return;
            const Dw = /^\w{3} \w{3} /.test(Fw) ? Fw + " GMT" : Fw,
              uw = Date.parse(Dw) - Pw;
            return Number.isFinite(uw) && uw > 0 ? Math.min(uw, jD) : void 0
          }(ww());
          return dU(Pw) ? void 0 : Math.min(Pw, 3e4)
        } catch (ww) {
          return
        }
      },
      iK = ww => {
        const Pw = fK(ww);
        if (!Pw) return;
        const Uw = new FU;
        aK.set(Uw, !0);
        const {
          url: Fw,
          encodedBody: Dw
        } = Pw;
        Uw.open(ww.method || "GET", Fw, !0);
        const {
          contentType: uw,
          body: jw
        } = null != Dw ? Dw : {};
        Cj(ww.headers, (function(ww, Pw) {
          Uw.setRequestHeader(Pw, ww)
        })), uw && Uw.setRequestHeader("Content-Type", uw), ww.timeout && (Uw.timeout = ww.timeout), Uw.onreadystatechange = () => {
          if (4 === Uw.readyState) {
            var Pw;
            const Fw = {
              statusCode: Uw.status,
              text: Uw.responseText
            };
            if (200 === Uw.status) try {
              Fw.json = JSON.parse(Uw.responseText)
            } catch (ww) {}
            null === (Pw = ww.callback) || void 0 === Pw || Pw.call(ww, Fw, SK((() => Uw.getResponseHeader("Retry-After"))))
          }
        }, Uw.send(jw)
      },
      kK = ww => {
        const Pw = fK(ww);
        if (!Pw) return;
        const {
          url: Uw,
          encodedBody: Fw
        } = Pw, {
          contentType: Dw,
          body: uw,
          estimatedSize: jw
        } = null != Fw ? Fw : {}, pw = new Headers;
        Cj(ww.headers, (function(ww, Pw) {
          pw.append(Pw, ww)
        })), Dw && pw.append("Content-Type", Dw);
        let ow = null,
          Lw = !1;
        if (DU) {
          const Pw = new DU;
          ow = {
            signal: Pw.signal,
            timeout: setTimeout((() => {
              Lw = !0;
              try {
                Pw.abort(KD("AbortError", "PostHog request timed out" + ((Uw = ww.timeout) ? ` after ${Uw}ms` : "")))
              } catch (ww) {
                tw(ww)
              }
              var Uw
            }), ww.timeout)
          }
        }
        let Kw = !1;
        const tw = Pw => {
          var Uw;
          Kw || (Kw = !0, Lw && "AbortError" === (null == Pw ? void 0 : Pw.name) || YK(Pw) ? xj.warn(Pw) : xj.error(Pw), null === (Uw = ww.callback) || void 0 === Uw || Uw.call(ww, {
            statusCode: 0,
            error: Pw
          }))
        };
        let ew = 0;
        const Qw = () => {
          lK -= ew, ew = 0, ow && clearTimeout(ow.timeout)
        };
        try {
          const Pw = nD({
              method: (null == ww ? void 0 : ww.method) || "GET",
              headers: pw,
              referrerPolicy: "strict-origin",
              body: uw,
              signal: null == ow ? void 0 : ow.signal
            }, ww.fetchOptions),
            Fw = null != jw ? jw : dU(uw) ? 0 : void 0;
          Pw.keepalive = "POST" === Pw.method && !ww._keepaliveDisabled && !1 !== Pw.keepalive && Pw.body === uw && !dU(Fw) && Fw >= 0 && 52428.8 > lK + Fw, Pw.keepalive && (ew = Fw, lK += ew), UU(Uw, Pw).then((Pw => Pw.text().then((Uw => {
            var Fw;
            if (Kw) return;
            const Dw = {
              statusCode: Pw.status,
              text: Uw
            };
            if (200 === Pw.status) try {
              Dw.json = JSON.parse(Uw)
            } catch (ww) {
              xj.error(ww)
            }
            Kw = !0, Qw(), null === (Fw = ww.callback) || void 0 === Fw || Fw.call(ww, Dw, SK((() => Pw.headers.get("Retry-After"))))
          })))).catch((ww => {
            Qw(), tw(ww)
          })).finally(Qw)
        } catch (ww) {
          Qw(), tw(ww)
        }
      },
      xK = ww => {
        try {
          var Pw;
          const {
            url: Uw,
            encodedBody: Fw
          } = mK(ww), {
            contentType: Dw,
            body: uw,
            estimatedSize: jw
          } = null != Fw ? Fw : {};
          if (!uw) return;
          const pw = uw instanceof Blob ? uw : new Blob([uw], {
            type: Dw
          });
          if (bP.sendBeacon(Uw, pw)) return;
          const ow = sU(ww.data) ? ww.data : null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.batch;
          if (sU(ow) && ow.length > 1 && (null != jw ? jw : 0) > 16384) {
            const Pw = Math.ceil(ow.length / 2),
              Uw = Pw => sU(ww.data) ? Pw : nD(nD({}, ww.data), {}, {
                batch: Pw
              });
            return xK(nD(nD({}, ww), {}, {
              data: Uw(ow.slice(0, Pw))
            })), void xK(nD(nD({}, ww), {}, {
              data: Uw(ow.slice(Pw))
            }))
          }
          xj.warn(`Beacon of ~${null!=jw?jw:0} bytes was rejected by the browser, falling back to ${UU?"fetch":"XHR"}`), UU ? kK(nD(nD({}, ww), {}, {
            _keepaliveDisabled: !0
          })) : iK(ww)
        } catch (ww) {
          xj.warn("Beacon send failed", ww)
        }
      },
      GK = (ww, Pw, Uw, Fw) => {
        const Dw = "query" === Fw ? "POST" === Pw ? "sent_at" : "_" : void 0;
        return qK(Uw === nL.GZipJS ? HK(ww, "compression") : ww, nD(nD({}, Dw ? {
          [Dw]: Date.now().toString()
        } : {}), Uw === nL.GZipJS ? {} : {
          compression: Uw
        }))
      },
      vK = (() => {
        const ww = [];
        return UU && ww.push({
          transport: "fetch",
          method: kK
        }), FU && ww.push({
          transport: "XHR",
          method: iK
        }), (null == bP ? void 0 : bP.sendBeacon) && ww.push({
          transport: "sendBeacon",
          method: xK
        }), ww
      })();
    let CK = !sK && -1 === (null == jU ? void 0 : jU.indexOf("MSIE")) && -1 === (null == jU ? void 0 : jU.indexOf("Mozilla"));

    function yK(ww, Pw, Uw) {
      var Fw, Dw, uw;
      Uw && (Pw = nD(nD({}, Pw), {}, {
        callback: ww => Uw(ww)
      })), ww.__loaded ? CK ? ww.__request_queue.push(Pw) : ww.rateLimiter.isServerRateLimited(Pw.batchKey) ? Pw.fireCallbackOnDrop && (null === (Dw = Pw.callback) || void 0 === Dw || Dw.call(Pw, {
        statusCode: 429
      })) : (Pw.transport = Pw.transport || ww.config.api_transport, Pw.headers = nD(nD({}, ww.config.request_headers), Pw.headers), Pw.compression = "best-available" === Pw.compression ? null !== (Fw = ww.compression) && void 0 !== Fw ? Fw : Pw.compressionFallback : Pw.compression, (dU(ww.config.disable_beacon) ? ww.config.__preview_disable_beacon : ww.config.disable_beacon) && (Pw.disableTransport = ["sendBeacon"]), Pw.fetchOptions = Pw.fetchOptions || ww.config.fetch_options, ((ww, Pw) => {
        var Uw, Fw, Dw;
        const uw = nD(nD({}, ww), {}, {
          callback: null != Pw ? Pw : Pw => {
            var Uw;
            return null === (Uw = ww.callback) || void 0 === Uw ? void 0 : Uw.call(ww, Pw)
          }
        });
        uw.timeout = uw.timeout || 6e4;
        const jw = null !== (Uw = uw.transport) && void 0 !== Uw ? Uw : "fetch";
        "sendBeacon" === jw && dU(uw.compression) && uw.data && (uw.compression = nL.Base64), "POST" === uw.method && uw.data && ("capture-body" === uw.timestampMode ? uw.data = (ww => {
          var Pw, Uw;
          const Fw = (sU(ww) ? ww : [ww]).map((ww => nD(nD({}, ww), ww.timestamp instanceof Date && !isNaN(ww.timestamp.getTime()) ? {
              timestamp: ww.timestamp.toISOString()
            } : {}))),
            Dw = Fw[0];
          return {
            api_key: null !== (Pw = null == Dw || null === (Uw = Dw.properties) || void 0 === Uw ? void 0 : Uw.token) && void 0 !== Pw ? Pw : null == Dw ? void 0 : Dw.token,
            batch: Fw,
            sent_at: (new Date).toISOString()
          }
        })(uw.data) : "body" === uw.timestampMode && (uw.data = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return sU(ww) ? ww.map((ww => nD(nD({}, ww), {}, {
            sent_at: Pw
          }))) : nD(nD({}, ww), {}, {
            sent_at: Pw
          })
        }(uw.data))), uw.url = GK(uw.url, uw.method, uw.compression, uw.timestampMode);
        const pw = vK.filter((ww => !uw.disableTransport || !ww.transport || !uw.disableTransport.includes(ww.transport))),
          ow = null !== (Fw = null === (Dw = function(ww, Pw) {
            for (let Uw = 0; ww.length > Uw; Uw++)
              if (Pw(ww[Uw])) return ww[Uw]
          }(pw, (ww => ww.transport === jw))) || void 0 === Dw ? void 0 : Dw.method) && void 0 !== Fw ? Fw : pw[0].method;
        if (!ow) throw new Error("No available transport method");
        const Lw = ww => {
          try {
            ow(ww)
          } catch (ww) {
            var Pw;
            YK(ww) ? xj.warn(ww) : xj.error(ww), null === (Pw = uw.callback) || void 0 === Pw || Pw.call(uw, {
              statusCode: 0,
              error: ww
            })
          }
        };
        "sendBeacon" !== jw && !uw.preferSyncCompression && uw.data && uw.compression === nL.GZipJS && uU && "undefined" != typeof Promise && !dK ? BK(uw).then((ww => {
          Lw(ww)
        })).catch((Pw => {
          if (su(Pw)) return dK = !0, void Lw(nD(nD({}, uw), {}, {
            compression: void 0,
            url: GK(ww.url, ww.method, void 0, ww.timestampMode)
          }));
          (ww => {
            if (!ww || "object" != typeof ww) return !1;
            const Pw = "name" in ww ? String(ww.name) : "";
            return su(ww) || Pw === gu
          })(Pw) && (dK = !0), Lw(uw)
        })) : Lw(uw)
      })(Pw, ((Fw, Dw) => {
        var uw, jw, pw;
        ww.rateLimiter.checkForLimiting(Fw), 400 > Fw.statusCode || null === (uw = (jw = ww.config).on_request_error) || void 0 === uw || uw.call(jw, Fw), Uw ? Uw(Fw, Dw) : null === (pw = Pw.callback) || void 0 === pw || pw.call(Pw, Fw)
      }))) : Pw.fireCallbackOnDrop && (null === (uw = Pw.callback) || void 0 === uw || uw.call(Pw, {
        statusCode: 0
      }))
    }
    var RK = class {
      constructor(ww, Pw) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = rU((null == Pw ? void 0 : Pw.flush_interval_ms) || 3e3, 250, 5e3, xj.createLogger("flush interval"), 3e3), this._sendRequest = ww
      }
      enqueue(ww) {
        this._queue.push(ww), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ww = this._queue.length > 0 ? this._formatQueue() : {},
          Pw = Object.values(ww);
        [...Pw.filter((ww => 0 === ww.url.indexOf("/e"))), ...Pw.filter((ww => 0 !== ww.url.indexOf("/e")))].map((ww => {
          this._sendRequestSafely(nD(nD({}, ww), {}, {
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
          const ww = this._formatQueue();
          for (const Pw in ww) this._sendRequestSafely(ww[Pw])
        }
      }
      _sendRequestSafely(ww, Pw) {
        try {
          this._sendRequest(ww, Pw)
        } catch (ww) {
          xj.error(ww)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ww = {},
          Pw = {};
        Cj(this._queue, (Uw => {
          var Fw;
          const Dw = Uw,
            uw = ((Dw ? Dw.batchKey : null) || Dw.url) + (Dw.batchGroup ? `:${Dw.batchGroup}` : "");
          dU(ww[uw]) && (ww[uw] = nD(nD({}, Dw), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Pw[uw] = []), null === (Fw = ww[uw].data) || void 0 === Fw || Fw.push(Dw.data), Dw.callback && Pw[uw].push(Dw.callback)
        }));
        for (const Uw in Pw) {
          const Fw = Pw[Uw];
          Fw.length && (ww[Uw].callback = ww => {
            for (const Pw of Fw) Pw(ww)
          })
        }
        return this._queue = [], ww
      }
    };
    const OK = ["retriesPerformedSoFar"];
    var cK = class {
        constructor(ww) {
          this._instance = ww, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!dU(XP) && "onLine" in XP.navigator) {
            if (this._areWeOnline = XP.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, rj(XP, "online", this._onlineListener), rj(XP, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ww, Pw) {
          let {
            retriesPerformedSoFar: Uw
          } = ww, Fw = qu(ww, OK);
          BU(Uw) && (Fw.url = qK(Fw.url, {
            retry_count: Uw
          })), yK(this._instance, Pw ? nD(nD({}, Fw), {}, {
            transport: Pw
          }) : Fw, ((ww, Pw) => {
            var Dw;
            if (200 !== ww.statusCode && (400 > ww.statusCode || ww.statusCode >= 500)) {
              if ((0 === ww.statusCode ? 3 : 10) > (null != Uw ? Uw : 0)) return void this._enqueue(nD({
                retriesPerformedSoFar: Uw
              }, Fw), Pw);
              0 === ww.statusCode && xj.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Uw?Uw:0} retries.`)
            }
            null === (Dw = Fw.callback) || void 0 === Dw || Dw.call(Fw, ww)
          }))
        }
        _enqueue(ww, Pw) {
          const Uw = ww.retriesPerformedSoFar || 0;
          ww.retriesPerformedSoFar = Uw + 1;
          const Fw = Math.max(function(ww) {
              const Pw = 3e3 * Math.pow(2, ww),
                Uw = Pw / 2,
                Fw = Math.min(18e5, Pw),
                Dw = (Math.random() - .5) * (Fw - Uw);
              return Math.ceil(Fw + Dw)
            }(Uw), null != Pw ? Pw : 0),
            Dw = Date.now() + Fw;
          this._queue.push({
            retryAt: Dw,
            requestOptions: ww
          });
          let uw = `Enqueued failed request for retry in ${Fw}`;
          navigator.onLine || (uw += " (Browser is offline)"), xj.warn(uw), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ww = Date.now(),
            Pw = [],
            Uw = this._queue.filter((Uw => ww > Uw.retryAt || (Pw.push(Uw), !1)));
          if (this._queue = Pw, Uw.length > 0)
            for (const {
                requestOptions: Fw
              }
              of Uw) this.retriableRequest(Fw)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, dU(XP) || (this._onlineListener && (XP.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (XP.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ww
            }
            of this._queue) try {
            this._instance._send_request(nD(nD({}, ww), {}, {
              callback: sU(ww.data) ? void 0 : ww.callback,
              transport: "sendBeacon"
            }))
          } catch (Fw) {
            xj.error(Fw)
          }
          this._queue = []
        }
      },
      TK = class {
        constructor(ww) {
          this._instance = ww, this._updateScrollData = () => {
            var ww, Pw, Uw, Fw;
            this._context || (this._context = {});
            const Dw = this.scrollElement(),
              uw = this.scrollY(),
              jw = Dw ? Math.max(0, Dw.scrollHeight - Dw.clientHeight) : 0,
              pw = uw + ((null == Dw ? void 0 : Dw.clientHeight) || 0),
              ow = (null == Dw ? void 0 : Dw.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(uw), this._context.maxScrollY = Math.max(uw, null !== (ww = this._context.maxScrollY) && void 0 !== ww ? ww : 0), this._context.maxScrollHeight = Math.max(jw, null !== (Pw = this._context.maxScrollHeight) && void 0 !== Pw ? Pw : 0), this._context.lastContentY = pw, this._context.maxContentY = Math.max(pw, null !== (Uw = this._context.maxContentY) && void 0 !== Uw ? Uw : 0), this._context.maxContentHeight = Math.max(ow, null !== (Fw = this._context.maxContentHeight) && void 0 !== Fw ? Fw : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ww = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ww
        }
        startMeasuringScrollPosition() {
          rj(XP, "scroll", this._updateScrollData, {
            capture: !0
          }), rj(XP, "scrollend", this._updateScrollData, {
            capture: !0
          }), rj(XP, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ww;
          if (!this._scrollRoot) return null == XP || null === (ww = XP.document) || void 0 === ww ? void 0 : ww.documentElement;
          {
            const ww = sU(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Uw of ww) {
              var Pw;
              const ww = null == XP || null === (Pw = XP.document) || void 0 === Pw ? void 0 : Pw.querySelector(Uw);
              if (ww) return ww
            }
          }
        }
        _scrollPosition(ww) {
          var Pw, Uw;
          const Fw = "y" === ww ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ww = this.scrollElement();
            return ww && ww[Fw] || 0
          }
          return XP ? "y" === ww ? XP.scrollY || XP.pageYOffset || (null === (Pw = XP.document) || void 0 === Pw || null === (Pw = Pw.documentElement) || void 0 === Pw ? void 0 : Pw.scrollTop) || 0 : XP.scrollX || XP.pageXOffset || (null === (Uw = XP.document) || void 0 === Uw || null === (Uw = Uw.documentElement) || void 0 === Uw ? void 0 : Uw.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const JK = ww => FL(null == ww ? void 0 : ww.config.mask_personal_data_properties, null == ww ? void 0 : ww.config.custom_personal_data_properties, null == ww ? void 0 : ww.config.disable_capture_url_hashes);
    var VK = class {
        constructor(ww, Pw, Uw, Fw) {
          this._onSessionIdCallback = ww => {
            const Pw = this._getStored();
            if (Pw && Pw.sessionId === ww) return;
            const Uw = {
              sessionId: ww,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [sP]: Uw
            })
          }, this._instance = ww, this._sessionIdManager = Pw, this._persistence = Uw, this._sessionSourceParamGenerator = Fw || JK, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[sP]
        }
        getSetOnceProps() {
          var ww;
          const Pw = null === (ww = this._getStored()) || void 0 === ww ? void 0 : ww.props;
          return Pw ? "r" in Pw ? DL(Pw, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Pw.referringDomain,
            $pathname: Pw.initialPathName,
            utm_source: Pw.utm_source,
            utm_campaign: Pw.utm_campaign,
            utm_medium: Pw.utm_medium,
            utm_content: Pw.utm_content,
            utm_term: Pw.utm_term
          } : {}
        }
        getSessionProps() {
          const ww = {};
          return Cj(cj(this.getSetOnceProps()), ((Pw, Uw) => {
            "$current_url" === Uw && (Uw = "url"), ww[`$session_entry_${EU(Uw)}`] = Pw
          })), ww
        }
      },
      rK = class {
        on(ww, Pw) {
          return this._events[ww] || (this._events[ww] = []), this._events[ww].push(Pw), () => {
            this._events[ww] = this._events[ww].filter((ww => ww !== Pw))
          }
        }
        emit(ww, Pw) {
          for (const Uw of this._events[ww] || []) Uw(Pw);
          for (const Uw of this._events["*"] || []) Uw(ww, Pw)
        }
        constructor() {
          this._events = {}
        }
      };
    const IK = Gj("[SessionId]"),
      XK = 864e5;
    var NK = class {
      on(ww, Pw) {
        return this._eventEmitter.on(ww, Pw)
      }
      constructor(ww, Pw, Uw) {
        var Fw;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new rK, this._sessionHasBeenIdleTooLong = (ww, Pw) => !(!BU(ww) || !BU(Pw)) && Math.abs(ww - Pw) > this.sessionTimeoutMs, !ww.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ww.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ww.config, this._persistence = ww.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Pw || Fp, this._windowIdGenerator = Uw || Fp;
        const Dw = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * rU(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, IK.createLogger("session_idle_timeout_seconds"), 1800), ww.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Dw + "_window_id", this._primary_window_exists_storage_key = "ph_" + Dw + "_primary_window_exists", this._canUseSessionStorage()) {
          const ww = Hp._parse(this._window_id_storage_key),
            Pw = Hp._parse(this._primary_window_exists_storage_key);
          ww && !Pw ? this._windowId = ww : Hp._remove(this._window_id_storage_key), Hp._set(this._primary_window_exists_storage_key, !0)
        }(null === (Fw = this._config.bootstrap) || void 0 === Fw ? void 0 : Fw.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ww) {
        return dU(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ww), this._sessionId && ww(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Pw => Pw !== ww))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Hp._is_supported()
      }
      _setWindowId(ww) {
        ww !== this._windowId && (this._windowId = ww, this._canUseSessionStorage() && Hp._set(this._window_id_storage_key, ww))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Hp._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ww) {
        const Pw = this._lastPersistedActivityTimestamp;
        return !MU(Pw) && !MU(ww) && 5e3 > Math.abs(ww - Pw)
      }
      _setSessionId(ww, Pw, Uw) {
        const Fw = Pw !== this._sessionActivityTimestamp,
          Dw = !(ww !== this._sessionId || Uw !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Uw, this._sessionActivityTimestamp = Pw, this._sessionId = ww, Dw && !Fw || Dw && this._isActivityChangeBelowGranularity(Pw) || (this._lastPersistedActivityTimestamp = Pw, this._persistence.register({
          [bw]: [Pw, ww, Uw]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ww;
        const Pw = null === (ww = this._config) || void 0 === ww ? void 0 : ww.persistence_save_debounce_ms;
        return BU(Pw) && Pw > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(bw) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ww;
        if (MU(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Pw, Uw] = this._getSessionId();
        Pw === this._sessionId && Uw === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [bw]: [this._sessionActivityTimestamp, null !== (ww = this._sessionId) && void 0 !== ww ? ww : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ww] = this._getSessionId(), Pw = BU(ww) ? ww : 0, Uw = BU(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Pw, Uw)
      }
      _isSessionIdleAfterCrossTabRefresh(ww) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ww, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ww = this._persistence.props[bw];
        return sU(ww) && 2 === ww.length && ww.push(ww[0]), ww || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Uw = (ww => {
              const Pw = ww.replace(/-/g, "");
              if (32 !== Pw.length) throw new Error("Not a valid UUID");
              if ("7" !== Pw[12]) throw new Error("Not a UUIDv7");
              return parseInt(Pw.substring(0, 12), 16)
            })(ww);
            return Uw > Pw + 6e4 ? void IK.error("Bootstrap sessionID cannot be in the future") : Uw
          } catch (ww) {
            return void IK.error("Invalid sessionID in bootstrap", ww)
          }
        }(ww);
        return !dU(Uw) && (Pw ? this._pendingBootstrapSession = {
          sessionId: ww,
          sessionStartTimestamp: Uw
        } : this._setSessionId(ww, (new Date).getTime(), Uw), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && XP && (XP.removeEventListener(TP, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Hp._remove(this._primary_window_exists_storage_key)
        }, rj(XP, TP, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Fw = Pw || (new Date).getTime(),
          Dw = this._sessionId;
        if (Uw) this._lastCookieSyncTimestamp = Fw;
        else if (MU(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Fw || Fw - this._lastCookieSyncTimestamp >= 1e3) {
          var uw, jw;
          null === (uw = (jw = this._persistence).syncCookieProperties) || void 0 === uw || uw.call(jw), this._lastCookieSyncTimestamp = Fw
        }
        let [, pw, ow] = this._getSessionId();
        const Lw = !dU(Dw) && pw !== Dw,
          Kw = this._freshestActivityTimestamp();
        let tw = this._getWindowId();
        const ew = this._pendingBootstrapSession,
          Qw = !!ew && (ew.sessionStartTimestamp > Fw + 6e4 || Fw - ew.sessionStartTimestamp > XK),
          hw = ew ? Qw : BU(ow) && Math.abs(Fw - ow) > XK;
        let Ew = !1,
          Zw = Lw,
          gw = !pw || !!ew;
        const Ww = pw;
        let nw = !gw && !ww && this._sessionHasBeenIdleTooLong(Fw, Kw);
        if (nw && (nw = this._isSessionIdleAfterCrossTabRefresh(Fw), nw || IK.info("cross-tab refresh kept the session alive", {
            sessionId: pw
          }), [, pw, ow] = this._getSessionId(), nw || (gw = !pw || !!ew)), gw || nw || hw) {
          Zw = !1;
          const ww = ew && !Qw;
          pw = ww ? ew.sessionId : this._sessionIdGenerator(), tw = this._windowIdGenerator(), IK.info("new session ID assigned", {
            sessionId: pw,
            windowId: tw,
            bootstrapped: !!ww,
            changeReason: {
              noSessionId: gw,
              activityTimeout: nw,
              sessionPastMaximumLength: hw
            }
          }), ow = ww ? ew.sessionStartTimestamp : Fw, this._pendingBootstrapSession = void 0, Ew = !0
        } else tw || (tw = this._windowIdGenerator(), Ew = !0), Zw = Zw || pw !== Ww, Zw && (IK.info("adopted cross-tab session id", {
          sessionId: pw,
          windowId: tw
        }), Ew = !0);
        const sw = BU(Kw) && ww && !hw ? Kw : Fw,
          aw = BU(ow) ? ow : (new Date).getTime();
        this._setWindowId(tw), this._setSessionId(pw, sw, aw), ww || this._resetIdleTimer();
        const Aw = {
          noSessionId: gw,
          activityTimeout: nw,
          sessionPastMaximumLength: hw,
          crossTabAdoption: Zw
        };
        return Ew && this._sessionIdChangedHandlers.forEach((ww => ww(pw, tw, Aw))), {
          sessionId: pw,
          windowId: tw,
          sessionStartTimestamp: aw,
          changeReason: Ew ? Aw : void 0,
          lastActivityTimestamp: Kw
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ww = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ww
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const bK = function(ww, Pw) {
      if (!ww) return !1;
      const Uw = ww.userAgent;
      if (Uw && VU(Uw, Pw)) return !0;
      try {
        const Uw = null == ww ? void 0 : ww.userAgentData;
        if ((null == Uw ? void 0 : Uw.brands) && Uw.brands.some((ww => VU(null == ww ? void 0 : ww.brand, Pw)))) return !0
      } catch (ww) {}
      return !!ww.webdriver
    };

    function wt() {
      return (wt = cU((function*() {
        const ww = null == bP ? void 0 : bP.userAgentData;
        if (null == ww ? void 0 : ww.getHighEntropyValues) try {
          const Pw = yield ww.getHighEntropyValues(["model"]), Uw = null == Pw ? void 0 : Pw.model;
          return HU(Uw) && Uw.length > 0 ? Uw : void 0
        } catch (ww) {
          return void xj.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ww)
        }
      }))).apply(this, arguments)
    }

    function Pt(ww, Pw) {
      let Uw = `$survey_${Pw}/${ww.id}`;
      return ww.current_iteration && ww.current_iteration > 0 && (Uw = `$survey_${Pw}/${ww.id}/${ww.current_iteration}`), Uw
    }

    function Ut(ww) {
      var Pw;
      return !!(null === (Pw = ww.conditions) || void 0 === Pw || null === (Pw = Pw.events) || void 0 === Pw || null === (Pw = Pw.values) || void 0 === Pw ? void 0 : Pw.length)
    }
    const Ft = (ww, Pw) => {
        if (!(ww => {
            try {
              new RegExp(ww)
            } catch (ww) {
              return !1
            }
            return !0
          })(Pw)) return !1;
        try {
          return new RegExp(Pw).test(ww)
        } catch (ww) {
          return !1
        }
      },
      Dt = ww => ww.toLowerCase(),
      ut = {
        exact: (ww, Pw) => Pw.some((Pw => ww.some((ww => Pw === ww)))),
        is_not: (ww, Pw) => Pw.every((Pw => ww.every((ww => Pw !== ww)))),
        regex: (ww, Pw) => Pw.some((Pw => ww.some((ww => Ft(Pw, ww))))),
        not_regex: (ww, Pw) => Pw.every((Pw => ww.every((ww => !Ft(Pw, ww))))),
        icontains: (ww, Pw) => Pw.map(Dt).some((Pw => ww.map(Dt).some((ww => Pw.includes(ww))))),
        not_icontains: (ww, Pw) => Pw.map(Dt).every((Pw => ww.map(Dt).every((ww => !Pw.includes(ww))))),
        gt: (ww, Pw) => Pw.some((Pw => {
          const Uw = parseFloat(Pw);
          return !isNaN(Uw) && ww.some((ww => Uw > parseFloat(ww)))
        })),
        lt: (ww, Pw) => Pw.some((Pw => {
          const Uw = parseFloat(Pw);
          return !isNaN(Uw) && ww.some((ww => Uw < parseFloat(ww)))
        }))
      };

    function jt(ww, Pw) {
      return !ww || Object.entries(ww).every((ww => {
        let [Uw, Fw] = ww;
        const Dw = null == Pw ? void 0 : Pw[Uw];
        if (null == Dw) return !1;
        const uw = ut[Fw.operator];
        return !!uw && uw(Fw.values.map(String), [String(Dw)])
      }))
    }

    function pt(ww, Pw, Uw) {
      return Co({
        distinct_id: ww,
        userPropertiesToSet: Pw,
        userPropertiesToSetOnce: Uw
      })
    }
    const ot = "custom",
      Lt = "i.posthog.com",
      Kt = /^\/static\//,
      tt = ["/s/", "/e/", "/i/"];
    var et = class {
      constructor(ww) {
        this._regionCache = {}, this.instance = ww
      }
      get apiHost() {
        const ww = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ww ? "https://us.i.posthog.com" : ww
      }
      get flagsApiHost() {
        const ww = this.instance.config.flags_api_host;
        return ww ? ww.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ww;
        let Pw = null === (ww = this.instance.config.ui_host) || void 0 === ww ? void 0 : ww.replace(/\/$/, "");
        return Pw || (Pw = this.apiHost.replace(`.${Lt}`, ".posthog.com")), "https://app.posthog.com" === Pw ? "https://us.posthog.com" : Pw
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : ot), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ww) {
        if (!Kt.test(ww)) return;
        const Pw = this.instance.config.asset_host;
        return "string" == typeof Pw && Pw.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ww) {
        const Pw = yo(ww);
        return Pw ? Pw.protocol + "//" + Pw.host + Pw.pathname : void 0
      }
      _prepareEndpoint(ww, Pw, Uw) {
        if ("ui" === ww) return Uw;
        let Fw = Uw;
        const Dw = this.instance.config.rewriteRequestPath;
        if (Dw) {
          var uw;
          const ww = (null === (uw = yo(Uw)) || void 0 === uw ? void 0 : uw.href) || Uw;
          Fw = Dw(new URL(ww)).toString()
        }
        if (Dw && "api" === ww && tt.some((ww => 0 === Pw.indexOf(ww)))) {
          const ww = this._urlKey(Fw);
          if (ww) {
            const Pw = this.apiHost;
            let Uw = this._ingestionEndpoints;
            (null == Uw ? void 0 : Uw.apiHost) === Pw && Uw.rewriteRequestPath === Dw || (Uw = {
              apiHost: Pw,
              rewriteRequestPath: Dw,
              urls: new Set
            }, this._ingestionEndpoints = Uw), Uw.urls.add(ww)
          }
        }
        return Fw
      }
      isIngestionEndpoint(ww) {
        const Pw = this._ingestionEndpoints,
          Uw = this._urlKey(ww);
        return (null == Pw ? void 0 : Pw.apiHost) === this.apiHost && Pw.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Uw && Pw.urls.has(Uw)
      }
      endpointFor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Pw && (Pw = "/" === Pw[0] ? Pw : `/${Pw}`), "ui" === ww) return this._prepareEndpoint(ww, Pw, this.uiHost + Pw);
        if ("flags" === ww) return this._prepareEndpoint(ww, Pw, this.flagsApiHost + Pw);
        if ("assets" === ww) {
          const Uw = this._staticAssetHostOverride(Pw);
          if (Uw) return this._prepareEndpoint(ww, Pw, `${Uw}${Pw}`)
        }
        if (this.region === ot) return this._prepareEndpoint(ww, Pw, this.apiHost + Pw);
        const Uw = Lt + Pw;
        switch (ww) {
          case "assets":
            return this._prepareEndpoint(ww, Pw, `https://${this.region}-assets.${Uw}`);
          case "api":
            return this._prepareEndpoint(ww, Pw, `https://${this.region}.${Uw}`)
        }
      }
    };
    const Qt = Gj("[Surveys]"),
      ht = ww => {
        try {
          const Pw = (ww => ((ww, Pw) => `seenSurvey_${function(ww){return ww.current_iteration&&ww.current_iteration>0?`${ww.id}_${ww.current_iteration}`:ww.id}(Pw)}`)(0, ww))(ww);
          if (localStorage.getItem(Pw)) return;
          localStorage.setItem(Pw, "true")
        } catch (ww) {
          Qt.error("Failed to persist survey seen state", ww)
        }
      },
      Et = [AL, dL, lL],
      Zt = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: zL
      },
      gt = Gj("[PostHog ExternalIntegrations]"),
      Wt = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var nt = class {
      constructor(ww) {
        this._instance = ww
      }
      _loadScript(ww, Pw) {
        var Uw, Fw;
        null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Fw = Uw.loadExternalDependency) || void 0 === Fw || Fw.call(Uw, this._instance, ww, (ww => {
          if (ww) return gt.error("failed to load script", ww);
          Pw()
        }))
      }
      startIfEnabledOrStop() {
        var ww;
        for (const [Dw, uw] of Object.entries(null !== (ww = this._instance.config.integrations) && void 0 !== ww ? ww : {})) {
          var Pw, Uw, Fw;
          uw && !(null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw || null === (Pw = Pw.integrations) || void 0 === Pw ? void 0 : Pw[Dw]) && this._loadScript(Wt[Dw], (() => {
            var ww;
            null === (ww = oU.__PosthogExtensions__) || void 0 === ww || null === (ww = ww.integrations) || void 0 === ww || null === (ww = ww[Dw]) || void 0 === ww || ww.start(this._instance)
          })), !uw && (null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Uw = Uw.integrations) || void 0 === Uw ? void 0 : Uw[Dw]) && (null === (Fw = oU.__PosthogExtensions__) || void 0 === Fw || null === (Fw = Fw.integrations) || void 0 === Fw || null === (Fw = Fw[Dw]) || void 0 === Fw || Fw.stop())
        }
      }
    };
    const st = "autocapture",
      At = "featureFlags",
      lt = "logs",
      dt = "surveys";
    var Ht = class {
        constructor(ww) {
          this._instance = ww
        }
        initialize() {}
        get(ww) {
          const Pw = this._instance.persistence;
          if ("string" == typeof ww) return null == Pw ? void 0 : Pw.get_property(ww);
          const Uw = {};
          for (const Fw of ww) {
            const ww = null == Pw ? void 0 : Pw.get_property(Fw);
            dU(ww) || (Uw[Fw] = ww)
          }
          return Uw
        }
        set(ww, Pw) {
          var Uw;
          null === (Uw = this._instance.persistence) || void 0 === Uw || Uw.register("string" == typeof ww ? {
            [ww]: Pw
          } : ww)
        }
        remove(ww) {
          var Pw;
          null === (Pw = this._instance.persistence) || void 0 === Pw || Pw.unregister(ww)
        }
      },
      qt = class {
        constructor(ww) {
          this.instance = ww, this._logger = xj, this.kv = new Ht(ww), this.onEvent = ww => SL(this.instance._addCaptureHook(((Pw, Uw) => {
            if (Uw) try {
              ww({
                event: Pw,
                properties: Uw.properties
              })
            } catch (ww) {
              this._logger.error("Browser extension event listener failed", ww)
            }
          }))), this.onRemoteConfig = ww => {
            const Pw = Pw => {
                try {
                  ww(Pw)
                } catch (ww) {
                  this._logger.error("Browser extension remote config listener failed", ww)
                }
              },
              Uw = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Pw);
            return this.instance._lastRemoteConfig && Pw(this.instance._lastRemoteConfig), SL(Uw)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ww;
          return null !== (ww = this.instance.get_property("$device_id")) && void 0 !== ww ? ww : this.distinctId
        }
        get deviceId() {
          const ww = this.instance.get_property(dw);
          return "string" == typeof ww ? ww : void 0
        }
        get library() {
          return {
            name: uw.LIB_NAME,
            version: uw.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.instance.persistence) || void 0 === Pw ? void 0 : Pw.get_initial_props()) && void 0 !== ww ? ww : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ww, Pw, Uw, Fw, Dw;
            const uw = null === (ww = this.instance.sessionManager) || void 0 === ww ? void 0 : ww.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Pw = null == uw ? void 0 : uw.sessionId) && void 0 !== Pw ? Pw : "",
              windowId: null !== (Uw = null == uw ? void 0 : uw.windowId) && void 0 !== Uw ? Uw : "",
              sessionStartTimestamp: null !== (Fw = null == uw ? void 0 : uw.sessionStartTimestamp) && void 0 !== Fw ? Fw : 0,
              lastActivityTimestamp: null !== (Dw = null == uw ? void 0 : uw.lastActivityTimestamp) && void 0 !== Dw ? Dw : 0
            }
          } catch (ww) {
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
          return aU(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ww) {
          let Pw;
          switch (ww) {
            case At:
            case "featureFlagsCommon":
              Pw = this.instance.featureFlags;
              break;
            case lt:
              Pw = this.instance.logs;
              break;
            case dt:
              Pw = this.instance.surveys;
              break;
            case st:
              Pw = this.instance.autocapture
          }
          return Pw
        }
        capture(ww, Pw, Uw) {
          Uw ? this.instance.capture(ww, Pw, {
            timestamp: Uw.timestamp,
            uuid: Uw.uuid,
            $set: Uw.set,
            $set_once: Uw.setOnce
          }) : this.instance.capture(ww, Pw)
        }
        registerDynamicEventProperties(ww) {
          return SL(this.instance._registerExtensionEventProperties(ww))
        }
        sendRequest(ww) {
          var Pw = this;
          return cU((function*(ww) {
            let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Fw;
            const Dw = null !== (Fw = Uw.target) && void 0 !== Fw ? Fw : "api",
              uw = Pw.instance.requestRouter.endpointFor(Dw, ww),
              jw = "api" === Dw && "/i/v1/logs" === ww,
              pw = {
                method: Uw.method,
                url: Uw.query ? qK(uw, Uw.query) : uw,
                data: Uw.body,
                headers: Uw.headers,
                timeout: Uw.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Uw.transport,
                compression: Uw.compression,
                compressionFallback: "flags" === Uw.target && "best-available" === Uw.compression ? KU.Base64 : void 0,
                timestampMode: Uw.sentAt
              };
            return jw && (pw.batchKey = "logs"), "sendBeacon" === Uw.transport ? (Pw.instance._send_request(pw), {
              statusCode: 202
            }) : new Promise((ww => {
              pw.callback = ww, Pw.instance._send_request(pw)
            }))
          })).apply(this, arguments)
        }
      };
    const Mt = {};
    let mt = 0;
    const ft = () => {},
      Bt = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      zt = "Surveys module not available",
      Yt = "sanitize_properties is deprecated. Use before_send instead",
      St = "Invalid value for property_denylist config: ",
      it = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      kt = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      xt = ww => "$" === ww.charAt(0) && !QU(kt, ww),
      Gt = /^[A-Za-z0-9_-]{1,400}$/,
      vt = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Ct = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      yt = ["token", "distinct_id", MP],
      Rt = "posthog",
      Ot = ww => {
        const Pw = {};
        return ww && "unset" !== ww ? ("2025-11-30" > ww || (Pw.strictMinimumDuration = !0), "2026-05-30" > ww || (Pw.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ww || (Pw.streamNetworkBody = !0), "2026-08-30" > ww || (Pw.captureJsonLd = !0), Pw) : Pw
      },
      ct = ww => {
        var Pw;
        return nD({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Vj(null == wU ? void 0 : wU.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: ft,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ww ? ww : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: PU && HU(null == PU ? void 0 : PU.search) && -1 !== PU.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == XP || null === (Pw = XP.location) || void 0 === Pw ? void 0 : Pw.protocol),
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
          on_request_error(ww) {
            xj.error("Bad HTTP status: " + ww.statusCode + " " + ww.text)
          },
          get_device_id: ww => ww,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: cP,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: ft
        }, (ww => ({
          rageclick: ww && ww >= "2026-05-30" ? {
            content_ignorelist: Jp,
            ignore_text_selection: !0
          } : !ww || "2025-11-30" > ww || {
            content_ignorelist: !0
          },
          capture_pageview: !ww || "2025-05-24" > ww || "history_change",
          session_recording: Ot(ww),
          external_scripts_inject_target: ww && ww >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ww && ww >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ww && ww >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ww || "2026-05-30" > ww),
          detect_google_search_app: !(!ww || "2026-05-30" > ww),
          disable_capture_url_hashes: !(!ww || "2026-06-25" > ww),
          cookieWinsOnConflict: !(!ww || "unset" === ww || "2026-08-29" > ww)
        }))(ww))
      },
      Tt = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Jt = ww => {
        const Pw = {};
        for (const [Dw, uw] of Tt) dU(ww[Dw]) || (Pw[uw] = ww[Dw]);
        const Uw = yj({}, Pw, ww),
          Fw = ww.__preview_external_dependency_versioned_paths;
        return dU(Fw) || (dU(ww.strict_script_versioning) && (Uw.strict_script_versioning = !!Fw), HU(Fw) && dU(ww.asset_host) && (Uw.asset_host = Fw)), sU(ww.property_blacklist) && (dU(ww.property_denylist) ? Uw.property_denylist = ww.property_blacklist : sU(ww.property_denylist) ? Uw.property_denylist = [...ww.property_blacklist, ...ww.property_denylist] : xj.error(St + ww.property_denylist)), Uw
      };
    var Vt = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ww) {
          xj.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ww
        }
      },
      rt = class ww {
        _removeExtension(ww) {
          if (!ww) return;
          const Pw = this._extensions.indexOf(ww); - 1 !== Pw && this._extensions.splice(Pw, 1)
        }
        _replaceExtension(ww, Pw) {
          var Uw;
          return this._removeExtension(ww), this._extensions.push(Pw), null === (Uw = Pw.initialize) || void 0 === Uw || Uw.call(Pw), Pw
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ww = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ww && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Pw, Uw, Fw;
          ww ? (Pw = `persistence is set to '${this.config.persistence}'`, Uw = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Fw = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Pw = "persistence is disabled (disable_persistence is true)", Uw = "on every page load", Fw = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Pw} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Uw}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Fw}`)
        }
        _syncCookielessIdentity() {
          const ww = this.persistence;
          if (!ww || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ww.load(!0);
          const Pw = this.get_distinct_id();
          if (!Pw || "$posthog_cookieless" === Pw) {
            const Pw = this.config.get_device_id(Fp());
            this.register({
              distinct_id: Pw,
              $device_id: Pw
            }), ww.set_property(nP, RP)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.featureFlags) || void 0 === Pw ? void 0 : Pw.hasLoadedFlags) && void 0 !== ww && ww
        }
        get flagsEndpointWasHit() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.featureFlags) || void 0 === Pw ? void 0 : Pw.hasLoadedFlags) && void 0 !== ww && ww
        }
        constructor() {
          var Pw;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Vt, this._personProcessingSetOncePropertiesSent = !1, this.version = uw.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new rK, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ct(), this.SentryIntegration = fo, this.sentryIntegration = ww => function(ww, Pw) {
            const Uw = mo(ww, Pw);
            return {
              name: Mo,
              processEvent: ww => Uw(ww)
            }
          }(this, ww), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new TK(this), this.pageViewManager = new Bo(this), this.rateLimiter = new vL(this), this.requestRouter = new et(this), this.consent = new qp(this), this.externalIntegrations = new nt(this);
          const Uw = null !== (Pw = ww.__defaultExtensionClasses) && void 0 !== Pw ? Pw : {};
          this.featureFlags = Uw.featureFlags && new Uw.featureFlags(this), this.toolbar = Uw.toolbar && new Uw.toolbar(this), this.surveys = Uw.surveys && new Uw.surveys(this), this.conversations = Uw.conversations && new Uw.conversations(this), this.logs = Uw.logs && new Uw.logs(this), this.metrics = Uw.metrics && new Uw.metrics(this), this.experiments = Uw.experiments && new Uw.experiments(this), this.exceptions = Uw.exceptions && new Uw.exceptions(this), this.people = {
            set: (ww, Pw, Uw) => {
              const Fw = HU(ww) ? {
                [ww]: Pw
              } : ww;
              this.setPersonProperties(Fw), null == Uw || Uw({})
            },
            set_once: (ww, Pw, Uw) => {
              const Fw = HU(ww) ? {
                [ww]: Pw
              } : ww;
              this.setPersonProperties(void 0, Fw), null == Uw || Uw({})
            }
          }, this.on("eventCaptured", (ww => xj.info(`send "${null==ww?void 0:ww.event}"`, ww)))
        }
        init(Pw, Uw, Fw) {
          if (Fw && Fw !== Rt) {
            var Dw;
            const uw = null !== (Dw = Mt[Fw]) && void 0 !== Dw ? Dw : new ww;
            return uw._init(Pw, Uw, Fw), Mt[Fw] = uw, Mt[Rt][Fw] = uw, uw
          }
          return this._init(Pw, Uw, Fw)
        }
        _init(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          var Fw, Dw, jw;
          const pw = HU(ww) ? ww.trim() : "";
          if (!pw) return xj.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var ow;
          if (this.__loaded) return pw !== (null === (ow = this.config) || void 0 === ow ? void 0 : ow.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${pw}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = ct(Pw.defaults), Pw.debug = this._checkLocalStorageForDebug(Pw.debug), this._originalUserConfig = Pw, this._triggered_notifs = [], Pw.person_profiles ? this._initialPersonProfilesConfig = Pw.person_profiles : Pw.process_person && (this._initialPersonProfilesConfig = Pw.process_person);
          const Lw = ct(Pw.defaults),
            Kw = Jt(Pw),
            tw = yj({}, Lw, Kw, {
              name: Uw,
              token: pw
            });
          AU(Lw.rageclick) && AU(Kw.rageclick) && (tw.rageclick = yj({}, Lw.rageclick, Kw.rageclick)), AU(Lw.session_recording) && AU(Kw.session_recording) && (tw.session_recording = yj({}, Lw.session_recording, Kw.session_recording)), this.set_config(tw), this.config.on_xhr_error && xj.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Pw.disable_compression ? void 0 : nL.GZipJS;
          const ew = this._is_persistence_disabled(),
            Qw = !this._inCookielessMode();
          if (this.persistence = new WL(this.config, ew, !0, Qw), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new WL(nD(nD({}, this.config), {}, {
              persistence: "sessionStorage"
            }), ew, !1, Qw), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !ew && Hp._is_supported()) {
            const ww = Hp._parse(this._sessionRegisteredPropertiesStorageKey);
            sU(ww) && ww.forEach((ww => {
              HU(ww) && this._sessionRegisteredPropKeys.add(ww)
            }))
          } else Hp._remove(this._sessionRegisteredPropertiesStorageKey);
          const hw = nD({}, this.persistence.props),
            Ew = nD({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new RK(((ww, Pw) => this._send_retriable_request(ww, Pw)), this.config.request_queue_config), this._retryQueue = new cK(this), this.__request_queue = [];
          const Zw = this._inCookielessMode();
          Zw || (this.sessionManager = new NK(this), this.sessionPropsManager = new VK(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ww, Pw, Uw) => {
            ((null == Uw ? void 0 : Uw.activityTimeout) || (null == Uw ? void 0 : Uw.sessionPastMaximumLength) || (null == Uw ? void 0 : Uw.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (xj.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Zw)
          }), 0)) : (xj.info("Initializing extensions synchronously"), this._initExtensions(Zw)), uw.DEBUG = uw.DEBUG || this.config.debug, uw.DEBUG && xj.info("Starting in debug mode", {
            this: this,
            config: Pw,
            thisC: nD({}, this.config),
            p: hw,
            s: Ew
          }), this.config.identity_distinct_id && !(null === (Fw = Pw.bootstrap) || void 0 === Fw ? void 0 : Fw.distinctID) && (Pw.bootstrap = nD(nD({}, Pw.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const gw = null === (Dw = Pw.bootstrap) || void 0 === Dw ? void 0 : Dw.distinctID;
          if (this._hasStableInitialDistinctId = !!gw && !qU(gw), null === (jw = Pw.bootstrap) || void 0 === jw ? void 0 : jw.distinctID) {
            const ww = Pw.bootstrap.distinctID,
              Uw = this.get_distinct_id(),
              Fw = this.persistence.get_property(nP);
            if (Pw.bootstrap.isIdentifiedID && null != Uw && Uw !== ww && "anonymous" === Fw) this.identify(ww);
            else if (Pw.bootstrap.isIdentifiedID && null != Uw && Uw !== ww && "identified" === Fw) xj.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Uw = this.config.get_device_id(Fp()),
                Fw = Pw.bootstrap.isIdentifiedID ? Uw : ww;
              this.persistence.set_property(nP, Pw.bootstrap.isIdentifiedID ? OP : RP), this.register({
                distinct_id: ww,
                $device_id: Fw
              })
            }
          }
          if (Zw) this.register_once({
            distinct_id: qP,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ww = this.config.get_device_id(Fp());
            this.register_once({
              distinct_id: ww,
              $device_id: ww
            }, ""), this.persistence.set_property(nP, RP)
          }
          return rj(XP, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), rj(XP, "pageshow", (() => {
            var ww;
            this._isPageUnloading = !1, this._isShutdown || null === (ww = this._retryQueue) || void 0 === ww || ww.resume()
          })), Pw.segment ? qo(this, (() => this._loaded())) : this._loaded(), aU(this.config._onCapture) && this.config._onCapture !== ft && (xj.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ww => this.config._onCapture(ww.event, ww)))), this.config.ip && xj.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return wt.apply(this, arguments)
          }().then((ww => {
            ww && this.register({
              [Hw]: ww
            })
          })).catch(ft), this
        }
        _isSharedExtension(ww) {
          const Pw = ww;
          return HU(Pw.name) && aU(Pw.setup)
        }
        _enrollExtension(ww, Pw) {
          var Uw = this;
          this._isSharedExtension(ww) ? Pw.push(cU((function*() {
            try {
              yield ww.setup(Uw._getBrowserClientAdapter())
            } catch (Uw) {
              xj.error(`Failed to set up extension "${ww.name}"`, Uw);
              try {
                var Pw;
                yield null === (Pw = ww.dispose) || void 0 === Pw ? void 0 : Pw.call(ww)
              } catch (Pw) {
                xj.error(`Failed to dispose extension "${ww.name}"`, Pw)
              }
            }
          }))) : this._extensions.push(ww)
        }
        _enrollFeatureFlags() {
          var Pw, Uw, Fw, Dw = this;
          const uw = null !== (Pw = null === (Uw = this.config.__extensionClasses) || void 0 === Uw ? void 0 : Uw.featureFlags) && void 0 !== Pw ? Pw : null === (Fw = ww.__defaultExtensionClasses) || void 0 === Fw ? void 0 : Fw.featureFlags;
          var jw, pw, ow;
          if (uw)
            if (this.featureFlags && this.featureFlags instanceof uw || (null === (jw = this._featureFlagsReloadingUnsubscribe) || void 0 === jw || jw.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new uw(this)), aU(this.featureFlags.onReloading) && aU(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ww = this.featureFlags;
                cU((function*() {
                  try {
                    yield ww.setup(Dw._getBrowserClientAdapter())
                  } catch (Pw) {
                    xj.error("Failed to set up feature flags", Pw);
                    const Fw = Dw._featureFlagsReloadingUnsubscribe;
                    Dw._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Fw || Fw()
                    } catch (ww) {
                      xj.error("Failed to unsubscribe feature flag reloading", ww)
                    }
                    try {
                      yield ww.dispose()
                    } catch (ww) {
                      xj.error("Failed to dispose feature flags", ww)
                    }
                  }
                }))()
              }
            } else null === (pw = (ow = this.featureFlags).initialize) || void 0 === pw || pw.call(ow)
        }
        _initExtensions(Pw) {
          const Uw = performance.now(),
            Fw = nD(nD({}, ww.__defaultExtensionClasses), this.config.__extensionClasses),
            Dw = [];
          var uw, jw, pw, ow, Lw, Kw, tw, ew;
          Fw.exceptions && this._extensions.push(this.exceptions = null !== (uw = this.exceptions) && void 0 !== uw ? uw : new Fw.exceptions(this)), Fw.historyAutocapture && this._extensions.push(this.historyAutocapture = new Fw.historyAutocapture(this)), Fw.tracingHeaders && this._extensions.push(this.tracingHeaders = new Fw.tracingHeaders(this)), Fw.siteApps && this._extensions.push(this.siteApps = new Fw.siteApps(this)), Fw.sessionRecording && !Pw && this._extensions.push(this.sessionRecording = new Fw.sessionRecording(this)), this.config.disable_scroll_properties || Dw.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Fw.autocapture && this._enrollExtension(this.autocapture = new Fw.autocapture(this), Dw), Fw.surveys && this._enrollExtension(this.surveys = null !== (jw = this.surveys) && void 0 !== jw ? jw : new Fw.surveys(this), Dw), Fw.logs && this._enrollExtension(this.logs = null !== (pw = this.logs) && void 0 !== pw ? pw : new Fw.logs(this), Dw), Fw.metrics && this._extensions.push(this.metrics = null !== (ow = this.metrics) && void 0 !== ow ? ow : new Fw.metrics(this)), Fw.conversations && this._extensions.push(this.conversations = null !== (Lw = this.conversations) && void 0 !== Lw ? Lw : new Fw.conversations(this)), Fw.productTours && this._extensions.push(this.productTours = new Fw.productTours(this)), Fw.heatmaps && this._extensions.push(this.heatmaps = new Fw.heatmaps(this)), Fw.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Fw.webVitalsAutocapture(this)), Fw.exceptionObserver && this._extensions.push(this.exceptionObserver = new Fw.exceptionObserver(this)), Fw.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Fw.deadClicksAutocapture(this, ao)), Fw.toolbar && this._extensions.push(this.toolbar = null !== (Kw = this.toolbar) && void 0 !== Kw ? Kw : new Fw.toolbar(this)), Fw.experiments && this._extensions.push(this.experiments = null !== (tw = this.experiments) && void 0 !== tw ? tw : new Fw.experiments(this)), Fw.webMCP && this._extensions.push(this.webMCP = null !== (ew = this.webMCP) && void 0 !== ew ? ew : new Fw.webMCP(this)), this._extensions.forEach((ww => {
            ww.initialize && Dw.push((() => {
              var Pw;
              null === (Pw = ww.initialize) || void 0 === Pw || Pw.call(ww)
            }))
          })), Dw.push((() => {
            if (this._pendingRemoteConfig) {
              const ww = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Pw => {
                var Uw;
                return null === (Uw = Pw.onRemoteConfig) || void 0 === Uw ? void 0 : Uw.call(Pw, ww)
              }))
            }
          })), this._processInitTaskQueue(Dw, Uw)
        }
        _processInitTaskQueue(ww, Pw) {
          for (; ww.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Pw >= 30 && ww.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ww, Pw)
            }), 0));
            const Uw = ww.shift();
            if (Uw) try {
              Uw()
            } catch (ww) {
              xj.error("Error initializing extension:", ww)
            }
          }
          const Uw = Math.round(performance.now() - Pw);
          this.register_for_session({
            [mP]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [fP]: Uw
          }), this.config.__preview_deferred_init_extensions && xj.info(`PostHog extensions initialized (${Uw}ms)`)
        }
        _onRemoteConfig(ww) {
          if (!wU || !wU.body) return xj.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ww)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ww), this._lastRemoteConfig = ww, this.compression = void 0, ww.ok) {
            var Pw;
            const Uw = ww.config;
            Uw.supportedCompression && !this.config.disable_compression && (this.compression = QU(Uw.supportedCompression, nL.GZipJS) ? nL.GZipJS : QU(Uw.supportedCompression, nL.Base64) ? nL.Base64 : void 0), (null === (Pw = Uw.analytics) || void 0 === Pw ? void 0 : Pw.endpoint) && (this.analyticsDefaultEndpoint = Uw.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : cP
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ww), this._extensions.forEach((Pw => {
            var Uw;
            return null === (Uw = Pw.onRemoteConfig) || void 0 === Uw ? void 0 : Uw.call(Pw, ww)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ww) {
            xj.critical("`loaded` function failed", ww)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == PU ? void 0 : PU.hostname)) {
            const ww = PU.hostname,
              Pw = this.config.internal_or_test_user_hostname;
            ("string" == typeof Pw ? ww === Pw : Pw.test(ww)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new yL(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ww;
          this.is_capturing() && this.config.request_batching && (null === (ww = this._requestQueue) || void 0 === ww || ww.enable())
        }
        _dom_loaded() {
          this.is_capturing() && vj(this.__request_queue, (ww => this._send_retriable_request(ww))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ww, Pw, Uw, Fw, Dw, uw;
          this._isPageUnloading = !0, null === (ww = this.surveys) || void 0 === ww || null === (Pw = ww.handlePageUnload) || void 0 === Pw || Pw.call(ww), null === (Uw = this.metrics) || void 0 === Uw || Uw.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(VP), null === (Fw = this.logs) || void 0 === Fw || Fw.flushLogs("sendBeacon"), null === (Dw = this._requestQueue) || void 0 === Dw || Dw.unload(), null === (uw = this._retryQueue) || void 0 === uw || uw.unload()) : this._shouldCapturePageleave() && this.capture(VP, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ww) {
          yK(this, ww)
        }
        _send_retriable_request(ww, Pw) {
          this._retryQueue ? this._retryQueue.retriableRequest(ww, Pw) : this._send_request(Pw ? nD(nD({}, ww), {}, {
            transport: Pw
          }) : ww)
        }
        _execute_array(ww) {
          mt++;
          try {
            let Pw;
            const Uw = [],
              Fw = [],
              Dw = [];
            vj(ww, (ww => {
              if (ww)
                if (Pw = ww[0], sU(Pw)) Dw.push(ww);
                else if (aU(ww)) try {
                ww.call(this)
              } catch (Pw) {
                xj.error("Error executing queued PostHog call", ww, Pw)
              } else sU(ww) && "alias" === Pw ? Uw.push(ww) : sU(ww) && -1 !== Pw.indexOf("capture") && aU(this[Pw]) ? Dw.push(ww) : Fw.push(ww)
            }));
            const uw = function(ww, Pw) {
              vj(ww, (function(ww) {
                try {
                  if (sU(ww[0])) {
                    let Uw = Pw;
                    Cj(ww, (function(ww) {
                      Uw = Uw[ww[0]].apply(Uw, ww.slice(1))
                    }))
                  } else Pw[ww[0]].apply(Pw, ww.slice(1))
                } catch (Pw) {
                  xj.error("Error executing queued PostHog call", ww, Pw)
                }
              }))
            };
            uw(Uw, this), uw(Fw, this), uw(Dw, this)
          } finally {
            mt--
          }
        }
        push(Pw) {
          if (mt > 0 && sU(Pw) && HU(Pw[0])) {
            const Uw = ww.prototype[Pw[0]];
            aU(Uw) && Uw.apply(this, Pw.slice(1))
          } else this._execute_array([Pw])
        }
        get _facebookClickIdChannel() {
          return {
            property: mw,
            persistenceKey: fw,
            cookieName: "_fbc",
            pattern: vt,
            register: (ww, Pw) => {
              var Uw;
              return null === (Uw = this.persistence) || void 0 === Uw ? void 0 : Uw.register({
                [fw]: {
                  value: ww,
                  delivered: Pw
                }
              })
            },
            unregister: () => {
              var ww;
              return null === (ww = this.persistence) || void 0 === ww ? void 0 : ww.unregister(fw)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Bw,
            persistenceKey: zw,
            cookieName: "_fbp",
            pattern: Ct,
            register: (ww, Pw) => {
              var Uw;
              return null === (Uw = this.persistence) || void 0 === Uw ? void 0 : Uw.register({
                [zw]: {
                  value: ww,
                  delivered: Pw
                }
              })
            },
            unregister: () => {
              var ww;
              return null === (ww = this.persistence) || void 0 === ww ? void 0 : ww.unregister(zw)
            }
          }
        }
        _getPersistedMetaIdentifier(ww) {
          var Pw;
          const Uw = null === (Pw = this.persistence) || void 0 === Pw ? void 0 : Pw.get_property(ww.persistenceKey);
          return HU(Uw) && ww.pattern.test(Uw) ? {
            value: Uw,
            delivered: !1
          } : AU(Uw) && HU(Uw.value) && ww.pattern.test(Uw.value) ? {
            value: Uw.value,
            delivered: !0 === Uw.delivered
          } : void 0
        }
        _storeMetaIdentifier(ww, Pw, Uw) {
          return Pw === (null == Uw ? void 0 : Uw.value) ? {
            value: Pw,
            pending: !Uw.delivered
          } : (ww.register(Pw, !1), {
            value: Pw,
            pending: !0
          })
        }
        _readMetaCookie(ww) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Pw = Xj(ww.cookieName);
          return HU(Pw) && ww.pattern.test(Pw) ? Pw : void 0
        }
        _updateFacebookClickId(ww, Pw, Uw, Fw) {
          if (!this.persistence) return;
          const Dw = this._facebookClickIdChannel;
          this.persistence.refreshKey(Dw.persistenceKey);
          const uw = this._getPersistedMetaIdentifier(Dw);
          if (Fw) return void Dw.unregister();
          if (Uw) return HU(Pw) && vt.test(Pw) ? this._storeMetaIdentifier(Dw, Pw, uw) : void Dw.unregister();
          const jw = HU(ww) && Gt.test(ww) ? ww : void 0,
            pw = this._readMetaCookie(Dw);
          return pw && ((ww, Pw, Uw) => {
            const Fw = ww.split(".");
            if (Pw) return Fw[3] === Pw;
            if (!Uw) return !0;
            const Dw = Uw.value.split(".");
            return Fw[3] === Dw[3] || Number(Fw[2]) > Number(Dw[2])
          })(pw, jw, uw) ? this._storeMetaIdentifier(Dw, pw, uw) : jw ? (null == uw ? void 0 : uw.value.split(".")[3]) === jw ? {
            value: uw.value,
            pending: !uw.delivered
          } : this._storeMetaIdentifier(Dw, `fb.1.${Date.now()}.${jw}`, uw) : uw ? {
            value: uw.value,
            pending: !uw.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ww, Pw, Uw) {
          if (!this.persistence) return;
          const Fw = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Fw.persistenceKey);
          const Dw = this._getPersistedMetaIdentifier(Fw);
          if (Uw) return void Fw.unregister();
          if (Pw) return HU(ww) && Ct.test(ww) ? this._storeMetaIdentifier(Fw, ww, Dw) : void Fw.unregister();
          const uw = this._readMetaCookie(Fw);
          return uw ? this._storeMetaIdentifier(Fw, uw, Dw) : Dw ? {
            value: Dw.value,
            pending: !Dw.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ww, Pw) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ww.persistenceKey);
          const Uw = this._getPersistedMetaIdentifier(ww);
          (null == Uw ? void 0 : Uw.value) !== Pw || Uw.delivered || ww.register(Pw, !0)
        }
        capture(ww, Pw, Uw) {
          var Fw, Dw;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void xj.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (dU(ww) || !HU(ww)) return void xj.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ww && this._inCookielessMode()) return;
          const uw = !this.config.opt_out_useragent_filter && this._is_bot();
          if (uw && !this.config.__preview_capture_bot_pageviews) return;
          const jw = (null == Uw ? void 0 : Uw.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == jw ? void 0 : jw.isRateLimited) return void xj.critical("This capture call is ignored due to client rate limiting.");
          let pw;
          (null == Pw ? void 0 : Pw.$current_url) && !HU(null == Pw ? void 0 : Pw.$current_url) && (xj.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Pw || delete Pw.$current_url), "$exception" !== ww || (null == Uw ? void 0 : Uw._originatedFromCaptureException) || xj.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (pw = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const ow = new Date,
            Lw = (null == Uw ? void 0 : Uw.timestamp) || ow,
            Kw = LD(null == Uw ? void 0 : Uw.uuid, Fp);
          let tw = {
            uuid: Kw,
            event: ww,
            properties: this.calculateEventProperties(ww, Pw || {}, Lw, Kw)
          };
          "$pageview" === ww && this.config.__preview_capture_bot_pageviews && uw && (tw.event = "$bot_pageview", tw.properties.$browser_type = "bot"), jw && (tw.properties.$lib_rate_limit_remaining_tokens = jw.remainingTokens);
          const ew = "$feature_flag_called" === ww && !1 === tw.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Uw ? void 0 : Uw.$set) && !ew && (tw.$set = null == Uw ? void 0 : Uw.$set);
          const Qw = AU(null == Pw ? void 0 : Pw.$set) ? Pw.$set : void 0,
            hw = sU(null == Pw ? void 0 : Pw.$unset) ? Pw.$unset : [],
            Ew = (null == Uw ? void 0 : Uw.$unset) || [],
            Zw = ww => {
              var Pw;
              const Fw = !!(null == Uw ? void 0 : Uw.$set) && ww in Uw.$set;
              return {
                hasProvided: Fw || !!Qw && ww in Qw,
                provided: Fw ? null == Uw || null === (Pw = Uw.$set) || void 0 === Pw ? void 0 : Pw[ww] : null == Qw ? void 0 : Qw[ww],
                unset: -1 !== hw.indexOf(ww) || -1 !== Ew.indexOf(ww)
              }
            },
            gw = Zw(mw),
            Ww = Zw(Bw),
            nw = [{
              channel: this._facebookClickIdChannel,
              hasProvided: gw.hasProvided,
              update: this._updateFacebookClickId(null == pw ? void 0 : pw.fbclid, gw.provided, gw.hasProvided, gw.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Ww.hasProvided,
              update: this._updateFacebookBrowserId(Ww.provided, Ww.hasProvided, Ww.unset)
            }];
          for (const {
              channel: mw,
              hasProvided: Bw,
              update: zw
            }
            of nw) zw && !0 === tw.properties.$process_person_profile && zw.pending && !Bw && !ew && (tw.$set = nD({
            [mw.property]: zw.value
          }, tw.$set));
          const sw = null == Uw ? void 0 : Uw.$unset;
          sw && (tw.$unset = sw);
          const aw = ew ? void 0 : this._calculate_set_once_properties(null == Uw ? void 0 : Uw.$set_once, ww !== IP, ww === rP);
          if (aw && (tw.$set_once = aw), (null == Uw ? void 0 : Uw._noTruncate) || (Aw = this.config.properties_string_max_length, tw = function(ww, Pw) {
              const Uw = new Set;
              return function ww(Fw, Dw) {
                if (Fw !== Object(Fw)) return Pw ? Pw(Fw) : Fw;
                if (Uw.has(Fw)) return;
                let uw;
                if (Uw.add(Fw), sU(Fw)) uw = [], vj(Fw, (Pw => {
                  uw.push(ww(Pw))
                }));
                else {
                  const Pw = {};
                  Cj(xU(Fw) ? Tj(Fw) : Fw, ((Fw, Dw) => {
                    Uw.has(Fw) || (Pw[Dw] = ww(Fw, Dw))
                  })), uw = Pw
                }
                return uw
              }(ww)
            }(tw, (ww => HU(ww) ? ww.slice(0, Aw) : ww))), tw.timestamp = Lw, dU(null == Uw ? void 0 : Uw.timestamp) || (tw.properties.$event_time_override_provided = !0, tw.properties.$event_time_override_system_time = ow), ew && (tw.properties = function(ww) {
              let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Uw = {},
                Fw = Pw => {
                  void 0 !== ww[Pw] && (Uw[Pw] = ww[Pw])
                };
              return Zu.forEach(Fw), Pw.forEach(Fw), Uw
            }(tw.properties, yt)), ww === qL || ww === ML) {
            const Uw = null == Pw ? void 0 : Pw[mL],
              Fw = null == Pw ? void 0 : Pw[fL];
            ht({
              id: Uw,
              current_iteration: Fw
            }), tw.$set = nD(nD({}, tw.$set), {}, {
              [Pt({
                id: Uw,
                current_iteration: Fw
              }, ww === ML ? "responded" : "dismissed")]: !0
            })
          } else ww === HL && (tw.$set = nD(nD({}, tw.$set), {}, {
            [BL]: (new Date).toISOString()
          }));
          var Aw;
          if (ww === iL) {
            const ww = null == Pw ? void 0 : Pw[xL];
            ww && (tw.$set = nD(nD({}, tw.$set), {}, {
              [`${kL}/${ww}`]: (new Date).toISOString()
            }))
          }
          const lw = nD(nD({}, tw.properties.$set), tw.$set);
          if (lU(lw) || this.setPersonPropertiesForFlags(lw), !mU(this.config.before_send)) {
            const ww = this._runBeforeSend(tw);
            if (!ww) return;
            tw = ww, tw.uuid = LD(tw.uuid, Fp)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && xt(ww) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const dw = nw.filter((ww => {
            let {
              channel: Pw,
              update: Uw
            } = ww;
            var Fw, Dw, uw;
            const jw = null !== (Fw = null === (Dw = tw.$set) || void 0 === Dw ? void 0 : Dw[Pw.property]) && void 0 !== Fw ? Fw : AU(null === (uw = tw.properties) || void 0 === uw ? void 0 : uw.$set) ? tw.properties.$set[Pw.property] : void 0;
            return (null == Uw ? void 0 : Uw.pending) && jw === Uw.value
          }));
          this._internalEventEmitter.emit("eventCaptured", tw);
          const Hw = null !== (Fw = null == Uw ? void 0 : Uw._url) && void 0 !== Fw ? Fw : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            qw = "recordings" === (null == Uw ? void 0 : Uw._batchKey) || /\/s\/(?:\?|$)/.test(Hw),
            Mw = nD(nD(nD({
              method: "POST",
              url: Hw,
              data: tw,
              compression: "best-available",
              preferSyncCompression: null == Uw ? void 0 : Uw.send_instantly,
              timestampMode: qw ? "body" : "capture-body",
              batchKey: null == Uw ? void 0 : Uw._batchKey
            }, qw && (null === (Dw = tw.properties) || void 0 === Dw ? void 0 : Dw.$session_id) ? {
              batchGroup: tw.properties.$session_id + (tw.properties.$window_id ? `-${tw.properties.$window_id}` : "")
            } : {}), (null == Uw ? void 0 : Uw.transport) ? {
              transport: Uw.transport
            } : {}), dw.length ? {
              fireCallbackOnDrop: !0,
              callback: ww => {
                if (ww.statusCode >= 200 && 300 > ww.statusCode)
                  for (const {
                      channel: Pw,
                      update: Uw
                    }
                    of dw) this._markMetaIdentifierDelivered(Pw, Uw.value)
              }
            } : {});
          if (!this.config.request_batching || Uw && !(null == Uw ? void 0 : Uw._batchKey) || (null == Uw ? void 0 : Uw.send_instantly)) {
            var fw;
            let ww;
            !Mw.transport && !Mw.callback && lU(null !== (fw = this.config.request_headers) && void 0 !== fw ? fw : {}) && this._isPageUnloading && (ww = "sendBeacon"), this._send_retriable_request(Mw, ww)
          } else this._requestQueue.enqueue(Mw);
          return tw
        }
        _addCaptureHook(ww) {
          return this.on("eventCaptured", (Pw => ww(Pw.event, Pw)))
        }
        getExtension(ww) {
          var Pw;
          return null === (Pw = this._browserClientAdapter) || void 0 === Pw ? void 0 : Pw.getExtension(ww)
        }
        _getBrowserClientAdapter() {
          var ww;
          return null !== (ww = this._browserClientAdapter) && void 0 !== ww ? ww : this._browserClientAdapter = new qt(this)
        }
        _registerExtensionEventProperties(ww) {
          this._extensionEventPropertyProducers.push(ww);
          let Pw = !0;
          return () => {
            if (!Pw) return;
            Pw = !1;
            const Uw = this._extensionEventPropertyProducers.indexOf(ww); - 1 !== Uw && this._extensionEventPropertyProducers.splice(Uw, 1)
          }
        }
        _processCookieIdentityChange() {
          let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Pw, Uw, Fw;
          return !!(null === (Pw = this.persistence) || void 0 === Pw ? void 0 : Pw.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Fw = this.sessionPersistence) || void 0 === Fw || Fw.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Uw = this.featureFlags) || void 0 === Uw || Uw.reset(), ww && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ww, Pw, Uw, Fw, uw) {
          if (Uw = Uw || new Date, !this.persistence || !this.sessionPersistence) return Pw;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const jw = uw ? void 0 : this.persistence.remove_event_timer(ww);
          let pw = nD({}, Pw);
          if (pw.token = this.config.token, pw.$config_defaults = this.config.defaults, this._inCookielessMode() && (pw[MP] = !0), "$snapshot" === ww) {
            const ww = nD(nD({}, this.persistence.properties()), this.sessionPersistence.properties());
            return pw.distinct_id = ww.distinct_id, (!HU(pw.distinct_id) && !fU(pw.distinct_id) || qU(pw.distinct_id)) && xj.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), pw
          }
          const ow = function(ww, Pw, Uw) {
            let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var uw, jw, pw, ow;
            if (!jU) return {};
            const Lw = ww ? [...To, ...Pw || []] : [],
              [Kw, tw] = XF(jU),
              [ew, Qw] = function(ww) {
                for (let Pw = 0; PD.length > Pw; Pw++) {
                  const [Uw, Fw, Dw] = PD[Pw], uw = ww.match(Uw);
                  if (uw) {
                    const Pw = Dw && ww.match(Dw) || uw;
                    return [Fw, (null == Pw ? void 0 : Pw[1]) || ""]
                  }
                }
                return ["", ""]
              }(jU),
              hw = function() {
                const ww = "u" > typeof navigator ? navigator : void 0;
                return (null == ww ? void 0 : ww.brave) ? {
                  brave: !0
                } : {}
              }(),
              Ew = {};
            dU(Uw) || (Ew.detectGoogleSearchApp = Uw);
            const Zw = {},
              gw = null === (uw = navigator) || void 0 === uw || null === (uw = uw.userAgentData) || void 0 === uw ? void 0 : uw.platform,
              Ww = null === (jw = navigator) || void 0 === jw ? void 0 : jw.maxTouchPoints,
              nw = null == XP || null === (pw = XP.screen) || void 0 === pw ? void 0 : pw.width,
              sw = null == XP || null === (ow = XP.screen) || void 0 === ow ? void 0 : ow.height,
              aw = null == XP ? void 0 : XP.devicePixelRatio;
            dU(gw) || (Zw.userAgentDataPlatform = gw), dU(Ww) || (Zw.maxTouchPoints = Ww), dU(nw) || (Zw.screenWidth = nw), dU(sw) || (Zw.screenHeight = sw), dU(aw) || (Zw.devicePixelRatio = aw);
            const Aw = yj(cj({
              $os: Kw,
              $os_version: tw,
              $browser: JF(jU, navigator.vendor, hw, Ew),
              $webview_app: ew,
              $webview_app_version: Qw,
              $device: NF(jU),
              $device_type: bF(jU, Zw),
              $timezone: ko(),
              $timezone_offset: uL()
            }), {
              $current_url: Oo(Fw ? tD(null == PU ? void 0 : PU.href) : null == PU ? void 0 : PU.href, Lw, Vo),
              $host: null == PU ? void 0 : PU.host,
              $pathname: null == PU ? void 0 : PU.pathname,
              $raw_user_agent: jU.length > 1e3 ? jU.substring(0, 997) + "..." : jU,
              $browser_version: rF(jU, navigator.vendor, hw, Ew),
              $browser_language: bo(),
              $browser_language_prefix: wL(),
              $screen_height: null == XP ? void 0 : XP.screen.height,
              $screen_width: null == XP ? void 0 : XP.screen.width,
              $viewport_height: null == XP ? void 0 : XP.innerHeight,
              $viewport_width: null == XP ? void 0 : XP.innerWidth,
              $lib: Dw.LIB_NAME,
              $lib_version: Dw.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Dw.SDK_DIST_CHANNEL && (Aw.$sdk_dist_channel = Dw.SDK_DIST_CHANNEL), Aw
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ww,
              windowId: Pw
            } = this.sessionManager.checkAndGetSessionAndWindowId(uw, Uw.getTime(), !0);
            pw.$session_id = ww, pw.$window_id = Pw
          }
          this.sessionPropsManager && yj(pw, this.sessionPropsManager.getSessionProps());
          try {
            var Lw;
            if (this.sessionRecording) {
              const Pw = this.sessionRecording.sdkDebugProperties,
                Uw = !this._replayDebugPropertiesPaused && xt(ww);
              for (const ww in Pw)(Uw || QU(it, ww)) && (pw[ww] = Pw[ww])
            }
            pw.$sdk_debug_retry_queue_size = null === (Lw = this._retryQueue) || void 0 === Lw ? void 0 : Lw.length
          } catch (ww) {
            pw.$sdk_debug_error_capturing_properties = String(ww)
          }
          let Kw;
          if (this.requestRouter.region === ot && (pw.$lib_custom_api_host = this.config.api_host), Kw = "$pageview" !== ww || uw ? "$pageleave" !== ww || uw ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Uw) : this.pageViewManager.doPageView(Uw, Fw), pw = yj(pw, Kw), "$pageview" === ww && wU && (pw.title = wU.title), !dU(jw)) {
            const ww = Uw.getTime() - jw;
            pw.$duration = parseFloat((ww / 1e3).toFixed(3))
          }
          jU && this.config.opt_out_useragent_filter && (pw.$browser_type = this._is_bot() ? "bot" : "browser");
          const tw = this.persistence.properties(),
            ew = this.sessionPersistence.properties(),
            Qw = pw.$groups,
            hw = tw.$groups;
          AU(Qw) && !lU(Qw) && (pw.$groups = nD(nD({}, AU(hw) ? hw : {}), Qw)), Cj(["$referrer", "$referring_domain"], (ww => {
            ww in tw && delete ew[ww]
          }));
          const Ew = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Dw of this._extensionEventPropertyProducers.slice()) try {
              yj(Ew, Dw())
            } catch (ww) {
              xj.error("Failed to produce browser extension event properties", ww)
            }
          pw = yj({}, ow, tw, ew, nD(nD({}, Ew), pw)), pw.$is_identified = this._isIdentified(), sU(this.config.property_denylist) ? Cj(this.config.property_denylist, (function(ww) {
            delete pw[ww]
          })) : xj.error(St + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Zw = this.config.sanitize_properties;
          Zw && (xj.error(Yt), pw = Zw(pw, ww));
          const gw = this._hasPersonProcessing();
          return pw.$process_person_profile = gw, gw && !uw && this._requirePersonProcessing("_calculate_event_properties"), pw
        }
        _calculate_set_once_properties(ww) {
          let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Fw;
          if (!this.persistence || !this._hasPersonProcessing()) return ww;
          if (this._personProcessingSetOncePropertiesSent && !Uw) return ww;
          const Dw = this.persistence.get_initial_props(),
            uw = null === (Fw = this.sessionPropsManager) || void 0 === Fw ? void 0 : Fw.getSetOnceProps();
          let jw = yj({}, Dw, uw || {}, ww || {});
          const pw = this.config.sanitize_properties;
          return pw && (xj.error(Yt), jw = pw(jw, "$set_once")), Pw && (this._personProcessingSetOncePropertiesSent = !0), lU(jw) ? void 0 : jw
        }
        register(ww, Pw) {
          var Uw;
          null === (Uw = this.persistence) || void 0 === Uw || Uw.register(ww, Pw)
        }
        register_once(ww, Pw, Uw) {
          var Fw;
          null === (Fw = this.persistence) || void 0 === Fw || Fw.register_once(ww, Pw, Uw)
        }
        register_for_session(ww) {
          var Pw, Uw;
          null === (Pw = this.persistence) || void 0 === Pw || Pw.syncCookieProperties(), this._processCookieIdentityChange(), null === (Uw = this.sessionPersistence) || void 0 === Uw || Uw.register(ww), Object.keys(ww).forEach((ww => this._sessionRegisteredPropKeys.add(ww))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ww) {
          var Pw;
          null === (Pw = this.persistence) || void 0 === Pw || Pw.unregister(ww)
        }
        unregister_for_session(ww) {
          var Pw;
          null === (Pw = this.sessionPersistence) || void 0 === Pw || Pw.unregister(ww), this._sessionRegisteredPropKeys.delete(ww), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ww, Pw) {
          this.register({
            [ww]: Pw
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ww => {
            var Pw;
            null === (Pw = this.sessionPersistence) || void 0 === Pw || Pw.unregister(ww)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ww;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ww = this.sessionPersistence) || void 0 === ww ? void 0 : ww._disabled) || !Hp._is_supported()) return void Hp._remove(this._sessionRegisteredPropertiesStorageKey);
          const Pw = [];
          this._sessionRegisteredPropKeys.forEach((ww => Pw.push(ww))), Pw.length > 0 ? Hp._set(this._sessionRegisteredPropertiesStorageKey, Pw) : Hp._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ww, Pw) {
          var Uw;
          return null === (Uw = this.featureFlags) || void 0 === Uw ? void 0 : Uw.getFeatureFlag(ww, Pw)
        }
        getFeatureFlagPayload(ww) {
          var Pw;
          return null === (Pw = this.featureFlags) || void 0 === Pw ? void 0 : Pw.getFeatureFlagPayload(ww)
        }
        getFeatureFlagResult(ww, Pw) {
          var Uw;
          return null === (Uw = this.featureFlags) || void 0 === Uw ? void 0 : Uw.getFeatureFlagResult(ww, Pw)
        }
        getAllFeatureFlags() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.featureFlags) || void 0 === Pw ? void 0 : Pw.getAllFeatureFlags()) && void 0 !== ww ? ww : []
        }
        isFeatureEnabled(ww, Pw) {
          var Uw, Fw;
          return null !== (Uw = null === (Fw = this.featureFlags) || void 0 === Fw ? void 0 : Fw.isFeatureEnabled(ww, Pw)) && void 0 !== Uw ? Uw : null == Pw ? void 0 : Pw.defaultValue
        }
        reloadFeatureFlags() {
          var ww;
          null === (ww = this.featureFlags) || void 0 === ww || ww.reloadFeatureFlags()
        }
        updateFlags(ww, Pw, Uw) {
          var Fw;
          null === (Fw = this.featureFlags) || void 0 === Fw || Fw.updateFlags(ww, Pw, Uw)
        }
        updateEarlyAccessFeatureEnrollment(ww, Pw, Uw) {
          var Fw;
          null === (Fw = this.featureFlags) || void 0 === Fw || Fw.updateEarlyAccessFeatureEnrollment(ww, Pw, Uw)
        }
        getEarlyAccessFeatures(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          var Fw;
          return null === (Fw = this.featureFlags) || void 0 === Fw ? void 0 : Fw.getEarlyAccessFeatures(ww, Pw, Uw)
        }
        on(ww, Pw) {
          return this._internalEventEmitter.on(ww, Pw)
        }
        onFeatureFlags(ww) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ww) : (ww([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ww) {
          return this.surveys ? this.surveys.onSurveysLoaded(ww) : (ww([], {
            isLoaded: !1,
            error: zt
          }), () => {})
        }
        onSessionId(ww) {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = this.sessionManager) || void 0 === Uw ? void 0 : Uw.onSessionId(ww)) && void 0 !== Pw ? Pw : () => {}
        }
        getSurveys(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ww, Pw) : ww([], {
            isLoaded: !1,
            error: zt
          })
        }
        getActiveMatchingSurveys(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ww, Pw) : ww([], {
            isLoaded: !1,
            error: zt
          })
        }
        onActiveMatchingSurveysChanged(ww) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ww) : (ww([], {
            isLoaded: !1,
            error: zt
          }), () => {})
        }
        renderSurvey(ww, Pw) {
          var Uw;
          null === (Uw = this.surveys) || void 0 === Uw || Uw.renderSurvey(ww, Pw)
        }
        displaySurvey(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zt;
          var Uw;
          null === (Uw = this.surveys) || void 0 === Uw || Uw.displaySurvey(ww, Pw)
        }
        cancelPendingSurvey(ww) {
          var Pw;
          null === (Pw = this.surveys) || void 0 === Pw || Pw.cancelPendingSurvey(ww)
        }
        canRenderSurvey(ww) {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = this.surveys) || void 0 === Uw ? void 0 : Uw.canRenderSurvey(ww)) && void 0 !== Pw ? Pw : {
            visible: !1,
            disabledReason: zt
          }
        }
        canRenderSurveyAsync(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Uw, Fw;
          return null !== (Uw = null === (Fw = this.surveys) || void 0 === Fw ? void 0 : Fw.canRenderSurveyAsync(ww, Pw)) && void 0 !== Uw ? Uw : Promise.resolve({
            visible: !1,
            disabledReason: zt
          })
        }
        _validateIdentifyId(ww) {
          return !ww || qU(ww) ? (xj.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ww ? (xj.critical(`The string "${ww}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ww.toLowerCase()) && !["undefined", "null"].includes(ww.toLowerCase()) || (xj.critical(`The string "${ww}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ww, Pw, Uw) {
          if (!this.__loaded || !this.persistence) return xj.uninitializedWarning("posthog.identify");
          if (fU(ww) && (ww = ww.toString(), xj.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ww)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Fw = this.get_distinct_id(),
            Dw = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Fw,
            uw = this._processCookieIdentityChange(!1),
            jw = this.persistence._beginCookieSyncSuppression();
          let pw = !1;
          try {
            const Fw = this.get_distinct_id();
            this.register({
              $user_id: ww
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Fw
            }, ""), ww !== Fw && ww !== this.get_property("__alias") && (this.unregister(qw), this.register({
              distinct_id: ww
            }));
            const jw = (this.persistence.get_property("$user_state") || "anonymous") === RP,
              Lw = ww !== Fw,
              Kw = !Lw && jw;
            if (Lw && jw) {
              var ow;
              const Dw = this.config.reuseAnonymousId ? {
                distinct_id: ww
              } : {
                distinct_id: ww,
                $anon_distinct_id: Fw
              };
              this.persistence.set_property(nP, OP), this.setPersonPropertiesForFlags({
                $set: Pw || {},
                $set_once: Uw || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Dw, {
                $set: Pw || {},
                $set_once: Uw || {}
              }) && (this._cachedPersonProperties = pt(ww, Pw, Uw)), null === (ow = this.featureFlags) || void 0 === ow || ow.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Fw)
            } else if (Kw) {
              this.persistence.set_property(nP, OP);
              const Fw = Pw || {},
                Dw = Uw || {};
              this.setPersonPropertiesForFlags({
                $set: Fw,
                $set_once: Dw
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Fw,
                $set_once: Dw
              }) && (this._cachedPersonProperties = pt(ww, Pw, Uw))
            } else(Pw || Uw) && this.setPersonProperties(Pw, Uw);
            Lw || Dw || uw ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Zw)) : Kw && (Pw || Uw) && this.reloadFeatureFlags(), pw = !0
          } finally {
            jw && this.persistence._endCookieSyncSuppression(pw)
          }
        }
        setPersonProperties(ww, Pw) {
          if (!ww && !Pw) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Uw = pt(this.get_distinct_id(), ww, Pw);
          this._cachedPersonProperties !== Uw ? (this.setPersonPropertiesForFlags({
            $set: ww || {},
            $set_once: Pw || {}
          }, !0), this.capture("$set", {
            $set: ww || {},
            $set_once: Pw || {}
          }) && (this._cachedPersonProperties = Uw)) : xj.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ww) {
          var Pw;
          const Uw = (sU(ww) ? ww : [ww]).filter((ww => HU(ww) && ww.length > 0));
          0 !== Uw.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Pw = this.featureFlags) || void 0 === Pw || Pw.unsetPersonPropertiesForFlags(Uw, !0), this.capture("$set", {
            $unset: Uw
          }), this._cachedPersonProperties = null)
        }
        group(ww, Pw, Uw) {
          var Fw;
          if (!ww || !Pw) return void xj.error("posthog.group requires a group type and group key");
          null === (Fw = this.persistence) || void 0 === Fw || Fw.syncCookieProperties(), this._processCookieIdentityChange();
          const Dw = this.getGroups(),
            uw = Dw[ww] !== Pw;
          if (uw && this.resetGroupPropertiesForFlags(ww), this.register({
              $groups: nD(nD({}, Dw), {}, {
                [ww]: Pw
              })
            }), (uw || Uw) && this._hasPersonProcessing()) {
            const Fw = {
              $group_type: ww,
              $group_key: Pw
            };
            Uw && (Fw.$group_set = Uw), this.capture(IP, Fw)
          }
          Uw && this.setGroupPropertiesForFlags({
            [ww]: Uw
          }), uw && !Uw && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ww) {
          let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Uw;
          null === (Uw = this.featureFlags) || void 0 === Uw || Uw.setPersonPropertiesForFlags(ww, Pw)
        }
        resetPersonPropertiesForFlags() {
          let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Pw;
          null === (Pw = this.featureFlags) || void 0 === Pw || Pw.resetPersonPropertiesForFlags(ww)
        }
        setGroupPropertiesForFlags(ww) {
          let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Uw;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Uw = this.featureFlags) || void 0 === Uw || Uw.setGroupPropertiesForFlags(ww, Pw))
        }
        resetGroupPropertiesForFlags(ww) {
          var Pw;
          null === (Pw = this.featureFlags) || void 0 === Pw || Pw.resetGroupPropertiesForFlags(ww)
        }
        reset(ww) {
          const Pw = zU(ww) ? ww : null == ww ? void 0 : ww.resetDeviceID,
            Uw = zU(ww) || null == ww ? void 0 : ww.bootstrap;
          this._reset(Pw, !1, Uw)
        }
        _reset(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          var Fw, Dw, uw, jw, pw, ow;
          if (xj.info("reset"), !this.__loaded) return xj.uninitializedWarning("posthog.reset");
          const Lw = null == Uw ? void 0 : Uw.sessionID;
          this.config.bootstrap = Uw || (null === (Fw = this._originalUserConfig) || void 0 === Fw ? void 0 : Fw.bootstrap) || {}, null === (Dw = this.featureFlags) || void 0 === Dw || null === (uw = Dw.updateConfig) || void 0 === uw || uw.call(Dw, this.config, this._shouldDisableFlags());
          const Kw = this.get_property(dw),
            tw = this.get_property(Hw),
            ew = this.get_property(Tw);
          null === (jw = this.sessionRecording) || void 0 === jw || jw.flushBeforeIdentityReset();
          const Qw = this.is_capturing();
          Pw || this.consent.reset(), Pw || !Qw || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const hw = null === (pw = this.persistence) || void 0 === pw || null === (ow = pw._beginCookieSyncSuppression) || void 0 === ow ? void 0 : ow.call(pw),
            Ew = this._isConsentTransition;
          this._isConsentTransition = Ew || Pw;
          let Zw = !1;
          try {
            var gw, Ww, nw, sw, aw, Aw, lw, qw, Mw, mw, fw, Bw, zw;
            if (null === (gw = this.persistence) || void 0 === gw || gw.clear(), null === (Ww = this.sessionPersistence) || void 0 === Ww || Ww.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), dU(ew) || null === (mw = this.persistence) || void 0 === mw || mw.register({
                $session_recording_remote_config: ew
              }), null === (nw = this.surveys) || void 0 === nw || nw.reset(), null === (sw = this.featureFlags) || void 0 === sw || sw.reset(), null === (aw = this.conversations) || void 0 === aw || aw.reset(), null === (Aw = this.logs) || void 0 === Aw || Aw.reset(), null === (lw = this.metrics) || void 0 === lw || lw.reset(), null === (qw = this.persistence) || void 0 === qw || qw.set_property("$user_state", "anonymous"), null === (Mw = this.sessionManager) || void 0 === Mw || Mw.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: qP,
              $device_id: null
            }, "");
            else {
              const Pw = this.config.get_device_id(Fp());
              this.register_once({
                distinct_id: Pw,
                $device_id: ww ? Pw : Kw
              }, ""), ww || dU(tw) || this.register({
                [Hw]: tw
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Uw && (Uw.distinctID && !this._inCookielessMode() && (null === (zw = this.persistence) || void 0 === zw || zw.set_property("$user_state", Uw.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Uw.distinctID
              })), null === (fw = this.featureFlags) || void 0 === fw || fw.initialize(), !mU(Lw) && !(null === (Bw = this.sessionManager) || void 0 === Bw ? void 0 : Bw.setBootstrapSessionId(Lw, !0)))) {
              const ww = nD({}, Uw);
              delete ww.sessionID, this.config.bootstrap = ww
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Zw = !0
          } finally {
            var Yw, Sw;
            this._isConsentTransition = Ew, hw && (null === (Yw = this.persistence) || void 0 === Yw || null === (Sw = Yw._endCookieSyncSuppression) || void 0 === Sw || Sw.call(Yw, Zw))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ww) {
          var Pw = this;
          return cU((function*() {
            if (!Pw.__loaded) return void xj.uninitializedWarning("posthog.shutdown");
            Pw._isShutdown = !0, clearTimeout(Pw._extensionInitTimeout), Pw._extensionInitTimeout = void 0;
            const ww = Pw._featureFlagsReloadingUnsubscribe;
            Pw._featureFlagsReloadingUnsubscribe = void 0;
            for (const Uw of [() => {
                var ww;
                return null === (ww = Pw.sessionRecording) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = Pw.logs) || void 0 === ww ? void 0 : ww.flushLogs("sendBeacon")
              }, () => {
                var ww;
                return null === (ww = Pw.metrics) || void 0 === ww ? void 0 : ww.flush("sendBeacon")
              }, () => {
                var ww;
                return null === (ww = Pw.metrics) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = Pw.logs) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = Pw.surveys) || void 0 === ww ? void 0 : ww.dispose()
              }, () => {
                var ww;
                return null === (ww = Pw.autocapture) || void 0 === ww ? void 0 : ww.dispose()
              }, () => null == ww ? void 0 : ww(), () => {
                var ww;
                return null === (ww = Pw._requestQueue) || void 0 === ww ? void 0 : ww.unload()
              }, () => {
                var ww;
                return null === (ww = Pw._retryQueue) || void 0 === ww ? void 0 : ww.unload()
              }, () => {
                var ww;
                return null === (ww = Pw.featureFlags) || void 0 === ww ? void 0 : ww.destroy()
              }, () => {
                var ww;
                return null === (ww = Pw.persistence) || void 0 === ww ? void 0 : ww.destroy()
              }, () => {
                var ww;
                return null === (ww = Pw.sessionPersistence) || void 0 === ww ? void 0 : ww.destroy()
              }]) try {
              const ww = Uw();
              ww && aU(ww.then) && ww.then(void 0, (ww => {
                xj.error("Error during shutdown", ww)
              }))
            } catch (ww) {
              xj.error("Error during shutdown", ww)
            }
          }))()
        }
        setIdentity(ww, Pw) {
          var Uw;
          delete this.config.identity_claims, this.config.identity_distinct_id = ww, this.config.identity_hash = Pw, this.alias(ww), null === (Uw = this.conversations) || void 0 === Uw || Uw._onIdentityChanged()
        }
        clearIdentity() {
          var ww;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ww = this.conversations) || void 0 === ww || ww._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ww, Pw;
          return null !== (ww = null === (Pw = this.sessionManager) || void 0 === Pw ? void 0 : Pw.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ww ? ww : ""
        }
        get_session_replay_url(ww) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Pw,
            sessionStartTimestamp: Uw
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Fw = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Pw}`);
          if ((null == ww ? void 0 : ww.withTimestamp) && Uw) {
            var Dw;
            const Pw = null !== (Dw = ww.timestampLookBack) && void 0 !== Dw ? Dw : 10;
            if (!Uw) return Fw;
            Fw += `?t=${Math.max(Math.floor(((new Date).getTime()-Uw)/1e3)-Pw,0)}`
          }
          return Fw
        }
        alias(ww, Pw) {
          return ww === this.get_property("$people_distinct_id") ? (xj.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (dU(Pw) && (Pw = this.get_distinct_id()), ww !== Pw ? (this._register_single(qw, ww), this.capture("$create_alias", {
            alias: ww,
            distinct_id: Pw
          })) : (xj.warn("alias matches current distinct_id - skipping api call."), this.identify(ww), -1)) : void 0
        }
        set_config(ww) {
          const Pw = nD({}, this.config);
          if (AU(ww)) {
            var Uw, Fw, Dw, jw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw;
            yj(this.config, Jt(ww));
            const aw = this._is_persistence_disabled();
            if (this.persistence) {
              const ww = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var gw, Ww;
              if (ww && this.sessionPersistence !== this.persistence && (null === (gw = this.sessionPersistence) || void 0 === gw || gw.remove(), null === (Ww = this.sessionPersistence) || void 0 === Ww || Ww.destroy()), this.persistence.update_config(this.config, Pw, aw), ww) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new WL(nD(nD({}, this.config), {}, {
                persistence: "sessionStorage"
              }), aw, !1);
              else {
                var nw;
                null === (nw = this.sessionPersistence) || void 0 === nw || nw.update_config(nD(nD({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), nD(nD({}, Pw), {}, {
                  persistence: "sessionStorage"
                }), aw)
              }
            }
            const Aw = this._checkLocalStorageForDebug(this.config.debug);
            var sw;
            zU(Aw) && (this.config.debug = Aw), zU(this.config.debug) && (this.config.debug ? (uw.DEBUG = !0, tp._is_supported() && tp._set("ph_debug", !0), xj.info("set_config", {
              config: ww,
              oldConfig: Pw,
              newConfig: nD({}, this.config)
            })) : (uw.DEBUG = !1, tp._is_supported() && tp._remove("ph_debug"))), null === (Uw = this.featureFlags) || void 0 === Uw || null === (Fw = Uw.updateConfig) || void 0 === Fw || Fw.call(Uw, this.config, this._shouldDisableFlags()), null === (Dw = this.exceptionObserver) || void 0 === Dw || Dw.onConfigChange(), null === (jw = this.exceptions) || void 0 === jw || jw.onConfigChange(), null === (pw = this.metrics) || void 0 === pw || pw.onConfigChange(), null === (ow = this.webMCP) || void 0 === ow || ow.startIfEnabled(), null === (Lw = this.sessionRecording) || void 0 === Lw || Lw.startIfEnabledOrStop(), null === (Kw = this.tracingHeaders) || void 0 === Kw || Kw.startIfEnabledOrStop(), null === (tw = this.autocapture) || void 0 === tw || tw.startIfEnabled(), null === (ew = this.heatmaps) || void 0 === ew || ew.startIfEnabled(), ("capture_pageview" in ww || "disable_capture_url_hashes" in ww) && (null === (sw = this.historyAutocapture) || void 0 === sw || sw.startIfEnabledOrStop()), null === (Qw = this.exceptionObserver) || void 0 === Qw || Qw.startIfEnabledOrStop(), null === (hw = this.deadClicksAutocapture) || void 0 === hw || hw.startIfEnabledOrStop(), null === (Ew = this.surveys) || void 0 === Ew || Ew.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Zw = this.externalIntegrations) || void 0 === Zw || Zw.startIfEnabledOrStop(), !Pw.segment && this.config.segment && this.persistence && qo(this, ft, !1)
          }
        }
        _overrideSDKInfo(ww, Pw) {
          uw.LIB_NAME = ww, uw.LIB_VERSION = Pw
        }
        startSessionRecording(ww) {
          const Pw = !0 === ww,
            Uw = {
              sampling: Pw || !!(null == ww ? void 0 : ww.sampling),
              linked_flag: Pw || !!(null == ww ? void 0 : ww.linked_flag),
              url_trigger: Pw || !!(null == ww ? void 0 : ww.url_trigger),
              event_trigger: Pw || !!(null == ww ? void 0 : ww.event_trigger)
            };
          var Fw, Dw, uw, jw, pw;
          Object.values(Uw).some(Boolean) && (null === (Fw = this.sessionManager) || void 0 === Fw || Fw.checkAndGetSessionAndWindowId(), Uw.sampling && (null === (Dw = this.sessionRecording) || void 0 === Dw || Dw.overrideSampling()), Uw.linked_flag && (null === (uw = this.sessionRecording) || void 0 === uw || uw.overrideLinkedFlag()), Uw.url_trigger && (null === (jw = this.sessionRecording) || void 0 === jw || jw.overrideTrigger("url")), Uw.event_trigger && (null === (pw = this.sessionRecording) || void 0 === pw || pw.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ww;
          return !!(null === (ww = this.sessionRecording) || void 0 === ww ? void 0 : ww.started)
        }
        captureException(ww, Pw) {
          try {
            if (!this.exceptions) return;
            const Uw = this.exceptions.buildProperties(ww, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(nD(nD({}, Uw), Pw))
          } catch (ww) {
            return
          }
        }
        addExceptionStep(ww, Pw) {
          var Uw;
          null === (Uw = this.exceptions) || void 0 === Uw || Uw.addExceptionStep(ww, Pw)
        }
        captureLog(ww) {
          var Pw;
          null === (Pw = this.logs) || void 0 === Pw || Pw.captureLog(ww)
        }
        get logger() {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = this.logs) || void 0 === Uw ? void 0 : Uw.logger) && void 0 !== Pw ? Pw : ww._noopLogger
        }
        startExceptionAutocapture(ww) {
          this.set_config({
            capture_exceptions: null == ww || ww
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ww) {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = this.toolbar) || void 0 === Uw ? void 0 : Uw.loadToolbar(ww)) && void 0 !== Pw && Pw
        }
        get_property(ww) {
          var Pw;
          return null === (Pw = this.persistence) || void 0 === Pw ? void 0 : Pw.props[ww]
        }
        getSessionProperty(ww) {
          var Pw;
          return null === (Pw = this.sessionPersistence) || void 0 === Pw ? void 0 : Pw.props[ww]
        }
        toString() {
          var ww;
          let Pw = null !== (ww = this.config.name) && void 0 !== ww ? ww : Rt;
          return Pw !== Rt && (Pw = "posthog." + Pw), Pw
        }
        _isIdentified() {
          var ww, Pw;
          return "identified" === (null === (ww = this.persistence) || void 0 === ww ? void 0 : ww.get_property("$user_state")) || "identified" === (null === (Pw = this.sessionPersistence) || void 0 === Pw ? void 0 : Pw.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ww, Pw;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && lU(this.getGroups()) && !(null === (ww = this.persistence) || void 0 === ww || null === (ww = ww.props) || void 0 === ww ? void 0 : ww.__alias) && !(null === (Pw = this.persistence) || void 0 === Pw || null === (Pw = Pw.props) || void 0 === Pw ? void 0 : Pw.$epp))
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
        _requirePersonProcessing(ww) {
          return "never" === this.config.person_profiles ? (xj.error(ww + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(HP, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ww = this.consent.isOptedOut();
          return this.config.disable_persistence || ww && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ww, Pw;
          const Uw = this._is_persistence_disabled();
          var Fw, Dw, uw;
          return this.is_capturing() || null === (Fw = this.logs) || void 0 === Fw || Fw._onOptOut(), (null === (ww = this.persistence) || void 0 === ww ? void 0 : ww._disabled) !== Uw && (null === (Dw = this.persistence) || void 0 === Dw || Dw.set_disabled(Uw)), (null === (Pw = this.sessionPersistence) || void 0 === Pw ? void 0 : Pw._disabled) !== Uw && (null === (uw = this.sessionPersistence) || void 0 === uw || uw.set_disabled(Uw)), this._persistSessionRegisteredPropKeys(), Uw
        }
        opt_in_capturing(Pw) {
          var Uw;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Fw, Dw, uw, jw, pw, ow;
              null === (Fw = this.sessionRecording) || void 0 === Fw || Fw.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Dw = this.sessionManager) || void 0 === Dw || Dw.destroy(), null === (uw = this.pageViewManager) || void 0 === uw || uw.destroy(), this.sessionManager = new NK(this), this.pageViewManager = new Bo(this), this.persistence && (this.sessionPropsManager = new VK(this, this.sessionManager, this.persistence));
              const Pw = null !== (jw = null === (pw = this.config.__extensionClasses) || void 0 === pw ? void 0 : pw.sessionRecording) && void 0 !== jw ? jw : null === (ow = ww.__defaultExtensionClasses) || void 0 === ow ? void 0 : ow.sessionRecording;
              var Lw, Kw;
              Pw && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Pw(this)), this._lastRemoteConfig && (null === (Lw = this.sessionRecording) || void 0 === Lw || null === (Kw = Lw.onRemoteConfig) || void 0 === Kw || Kw.call(Lw, this._lastRemoteConfig)))
            }
            var tw, ew;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Uw = this.sessionRecording) || void 0 === Uw || Uw.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (tw = this.surveys) || void 0 === tw || tw.loadIfEnabled()), (dU(null == Pw ? void 0 : Pw.captureEventName) || (null == Pw ? void 0 : Pw.captureEventName)) && this.capture(null !== (ew = null == Pw ? void 0 : Pw.captureEventName) && void 0 !== ew ? ew : "$opt_in", null == Pw ? void 0 : Pw.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else xj.warn(Bt)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : xj.warn(Bt)
        }
        _enterCookielessMode() {
          var ww, Pw;
          const Uw = this.sessionRecording;
          null == Uw || Uw.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: qP,
            $device_id: null
          }), this._removeExtension(Uw), this.sessionRecording = void 0, null === (ww = this.sessionManager) || void 0 === ww || ww.destroy(), null === (Pw = this.pageViewManager) || void 0 === Pw || Pw.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ww = this.consent.consent;
          return 1 === ww ? "granted" : 0 === ww ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return bP ? bK(bP, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          wU && ("visible" === wU.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(JP, {
            title: wU.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (wU.removeEventListener(aw, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), rj(wU, aw, this._visibilityStateListener)))
        }
        debug(ww) {
          !1 === ww ? (null == XP || XP.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == XP || XP.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ww = this._originalUserConfig || {};
          return "advanced_disable_flags" in ww ? !!ww.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (xj.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ww, Pw, Uw, Fw, Dw) {
            const uw = Pw in ww && !mU(ww[Pw]),
              jw = Uw in ww && !mU(ww[Uw]);
            return uw ? ww[Pw] : !!jw && (Dw && Dw.warn(`Config field '${Uw}' is deprecated. Please use '${Pw}' instead. The old field will be removed in a future major version.`), ww[Uw])
          }(ww, "advanced_disable_flags", "advanced_disable_decide", 0, xj)
        }
        _runBeforeSend(ww) {
          var Pw;
          if (mU(this.config.before_send)) return ww;
          const Uw = Object.keys(null !== (Pw = ww.properties) && void 0 !== Pw ? Pw : {}).filter(SU),
            Fw = sU(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Dw = ww;
          for (const uw of Fw) try {
            if (Dw = uw(Dw), mU(Dw)) {
              const Pw = `Event '${ww.event}' was rejected in beforeSend function`;
              return YU(ww.event) ? xj.warn(`${Pw}. This can cause unexpected behavior.`) : xj.info(Pw), null
            }
            Dw.properties && !lU(Dw.properties) || xj.warn(`Event '${ww.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Pw) {
            return xj.error(`Error in beforeSend function for event '${ww.event}':`, Pw), null
          }
          for (const uw of Uw)
            if (Dw.properties && mU(Dw.properties[uw])) return xj.warn(`Event '${ww.event}' had its '${uw}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Dw
        }
        getPageViewId() {
          var ww;
          return null === (ww = this.pageViewManager._currentPageview) || void 0 === ww ? void 0 : ww.pageViewId
        }
        captureTraceFeedback(ww, Pw) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ww),
            $ai_feedback_text: Pw
          })
        }
        captureTraceMetric(ww, Pw, Uw) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ww),
            $ai_metric_name: Pw,
            $ai_metric_value: String(Uw)
          })
        }
        _checkLocalStorageForDebug(ww) {
          const Pw = zU(ww) && !ww,
            Uw = tp._is_supported() && "true" === tp._get("ph_debug");
          return !Pw && (!!Uw || ww)
        }
      };
    rt.__defaultExtensionClasses = {}, rt._noopLogger = (() => {
        const ww = () => {};
        return {
          trace: ww,
          debug: ww,
          info: ww,
          warn: ww,
          error: ww,
          fatal: ww
        }
      })(),
      function(ww, Pw) {
        for (let Uw = 0; Pw.length > Uw; Uw++) ww.prototype[Pw[Uw]] = Oj(ww.prototype[Pw[Uw]])
      }(rt, ["identify"]);
    var It = class {
      constructor(ww) {
        this.disabled = !1 === ww;
        const Pw = AU(ww) ? ww : {};
        this.thresholdPx = Pw.threshold_px || 30, this.timeoutMs = Pw.timeout_ms || 1e3, this.clickCount = Pw.click_count || 3, this.clicks = []
      }
      isRageClick(ww, Pw, Uw) {
        if (this.disabled) return !1;
        const Fw = this.clicks[this.clicks.length - 1];
        if (Fw && Math.abs(ww - Fw.x) + Math.abs(Pw - Fw.y) < this.thresholdPx && this.timeoutMs > Uw - Fw.timestamp) {
          if (this.clicks.push({
              x: ww,
              y: Pw,
              timestamp: Uw
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ww,
          y: Pw,
          timestamp: Uw
        }];
        return !1
      }
    };
    const Xt = "$copy_autocapture",
      Nt = Gj("[AutoCapture]");

    function bt(ww, Pw) {
      return Pw.length > ww ? Pw.slice(0, ww) + "..." : Pw
    }

    function we(ww) {
      if (ww.previousElementSibling) return ww.previousElementSibling;
      let Pw = ww;
      do {
        Pw = Pw.previousSibling
      } while (Pw && !fp(Pw));
      return Pw
    }
    var Pe = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ww) {
          var Pw;
          if (!uo(ww)) return !0;
          const Uw = null !== (Pw = this._refreshConfig().css_selector_ignorelist) && void 0 !== Pw ? Pw : cp,
            Fw = new Set;
          let Dw = ww;
          for (; Dw;) {
            if (Fw.size >= 1e3 || Fw.has(Dw)) return !0;
            Fw.add(Dw);
            const ww = Dw,
              Pw = kp(ww);
            if (QU(Pw, "ph-no-capture") || QU(Pw, "ph-sensitive") || jo(ww) || Uw.some((Pw => yp(ww, Pw)))) return !0;
            const uw = Dw.parentNode;
            Dw = Yp(uw) ? uw.host : uw && fp(uw) ? uw : null
          }
          return !1
        }
        _trackPointer(ww) {
          if (!this.isEnabled || "pointercancel" === ww.type) return void this._clearPointer();
          if ("pointerdown" === ww.type) {
            this._clearPointer();
            const Uw = vp(ww);
            var Pw;
            return void(ww.isPrimary && 0 === ww.button && !ww.ctrlKey && Uw && fp(Uw) && (this._pointerDown = {
              target: Uw,
              excluded: this._isExcludedPointerTarget(Uw),
              id: ww.pointerId,
              x: ww.clientX,
              y: ww.clientY,
              released: !1,
              distinctId: null === (Pw = this._client) || void 0 === Pw ? void 0 : Pw.distinctId
            }))
          }
          const Uw = this._pointerDown;
          Uw && (ww.pointerId !== Uw.id || Math.abs(ww.clientX - Uw.x) > 5 || Math.abs(ww.clientY - Uw.y) > 5 ? this._clearPointer() : "pointerup" === ww.type && (Uw.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ww) {
          var Pw;
          const Uw = this._pointerDown;
          this._clearPointer();
          const Fw = vp(ww);
          if ((null == Uw ? void 0 : Uw.released) && Uw.target.isConnected && Uw.distinctId === (null === (Pw = this._client) || void 0 === Pw ? void 0 : Pw.distinctId) && ww.pointerId === Uw.id && (ww.detail > 0 || "touch" === ww.pointerType || "pen" === ww.pointerType) && 0 === ww.button && 5 >= Math.abs(ww.clientX - Uw.x) && 5 >= Math.abs(ww.clientY - Uw.y) && Fw && (Bp(Fw, "html") || Bp(Fw, "body"))) {
            var Dw;
            if (Uw.excluded) return null;
            const ww = null !== (Dw = this._refreshConfig().css_selector_ignorelist) && void 0 !== Dw ? Dw : cp;
            return [Fw, null == wU ? void 0 : wU.documentElement, null == wU ? void 0 : wU.body].some((Pw => {
              if (!Pw) return !1;
              const Uw = kp(Pw);
              return QU(Uw, "ph-no-capture") || QU(Uw, "ph-sensitive") || !uo(Pw) || jo(Pw) || ww.some((ww => yp(Pw, ww)))
            })) ? null : Uw.target
          }
        }
        constructor(ww) {
          this._configSource = ww, this.name = st, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new It(this._config.rageclick), this._elementSelectors = null
        }
        setup(ww) {
          this._compileUrlPatterns(), this._client = ww;
          const Pw = ww.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Pw.dispose() : (this._remoteConfigSubscription = Pw, this.startIfEnabled())
        }
        dispose() {
          var ww;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ww = this._remoteConfigSubscription) || void 0 === ww || ww.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ww, Pw;
          return this._refreshConfig(), this._config.url_allowlist = null === (ww = this._config.url_allowlist) || void 0 === ww ? void 0 : ww.map((ww => new RegExp(ww))), this._config.url_ignorelist = null === (Pw = this._config.url_ignorelist) || void 0 === Pw ? void 0 : Pw.map((ww => new RegExp(ww))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Nt.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!XP || !wU) return;
          const ww = this._domEventHandler = ww => {
            ww = ww || (null == XP ? void 0 : XP.event);
            try {
              if ("blur" === ww.type) return void this._clearPointer();
              if (0 === ww.type.indexOf("pointer")) return void this._trackPointer(ww);
              const Pw = "click" === ww.type ? this._recoverClickTarget(ww) : void 0;
              if (MU(Pw)) return;
              this._captureEvent(ww, "$autocapture", Pw)
            } catch (ww) {
              Nt.error("Failed to capture event", ww)
            }
          };
          if (rj(XP, "blur", ww), rj(wU, "submit", ww, {
              capture: !0
            }), rj(wU, "change", ww, {
              capture: !0
            }), rj(wU, "click", ww, {
              capture: !0
            }), Cj(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Pw => {
              rj(wU, Pw, ww, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ww = this._copiedTextHandler = ww => {
              ww = ww || (null == XP ? void 0 : XP.event);
              try {
                this._captureEvent(ww, Xt)
              } catch (ww) {
                Nt.error("Failed to capture clipboard event", ww)
              }
            };
            rj(wU, "copy", ww, {
              capture: !0
            }), rj(wU, "cut", ww, {
              capture: !0
            }), rj(wU, "paste", ww, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == XP || XP.removeEventListener("blur", this._domEventHandler), Cj(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ww => {
            null == wU || wU.removeEventListener(ww, this._domEventHandler, !0)
          })), null == wU || wU.removeEventListener("submit", this._domEventHandler, !0), null == wU || wU.removeEventListener("change", this._domEventHandler, !0), null == wU || wU.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == wU || wU.removeEventListener("copy", this._copiedTextHandler, !0), null == wU || wU.removeEventListener("cut", this._copiedTextHandler, !0), null == wU || wU.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ww) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ww.ok) return void this.startIfEnabled();
          const Pw = ww.config;
          Pw.elementsChainAsString && (this._elementsChainAsString = Pw.elementsChainAsString);
          const Uw = Pw.autocapture_opt_out;
          var Fw;
          zU(Uw) && (null === (Fw = this._client) || void 0 === Fw || Fw.kv.set("$autocapture_disabled_server_side", Uw), this._isDisabledServerSide = Uw), this.startIfEnabled()
        }
        setElementSelectors(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ww.size ? this._elementSelectorsByOwner.set(Pw, new Set(ww)) : this._elementSelectorsByOwner.delete(Pw);
          const Uw = new Set;
          this._elementSelectorsByOwner.forEach((ww => {
            ww.forEach((ww => Uw.add(ww)))
          })), this._elementSelectors = Uw
        }
        getElementSelectors(ww, Pw) {
          var Uw;
          const Fw = [];
          return null === (Uw = this._elementSelectors) || void 0 === Uw || Uw.forEach((Uw => {
            const Dw = null == wU ? void 0 : wU.querySelectorAll(Uw);
            null == Dw || Dw.forEach((Dw => {
              ww !== Dw && Pw !== Dw || QU(Fw, Uw) || Fw.push(Uw)
            }))
          })), Fw
        }
        get isEnabled() {
          var ww, Pw;
          if (this._disposed) return !1;
          const Uw = null === (ww = this._client) || void 0 === ww ? void 0 : ww.kv.get(Sw),
            Fw = this._isDisabledServerSide,
            Dw = this._refreshConfig();
          if (!Dw.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const uw = Dw.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (MU(Fw) && !zU(Uw) && !uw) return !1;
          const jw = null !== (Pw = this._isDisabledServerSide) && void 0 !== Pw ? Pw : !!Uw;
          return !!Dw.enabled && !jw
        }
        _captureEvent(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Fw = Uw || vp(ww);
          zp(Fw) && (Fw = Fw.parentNode || null);
          const Dw = this._compileUrlPatterns();
          var uw;
          "$autocapture" === Pw && "click" === ww.type && ww instanceof MouseEvent && Dw.rageclick && (null === (uw = this.rageclicks) || void 0 === uw ? void 0 : uw.isRageClick(ww.clientX, ww.clientY, ww.timeStamp || (new Date).getTime())) && Uo(Fw, Dw.rageclick) && this._captureEvent(ww, "$rageclick", Uw);
          const jw = Pw === Xt,
            pw = jw ? nD(nD({}, Dw), {}, {
              dom_event_allowlist: void 0
            }) : Dw;
          if (Fw && function(ww, Pw, Uw, Fw, Dw, uw) {
              var jw;
              if (!XP || Fo(ww)) return !1;
              if ((null == Uw ? void 0 : Uw.url_allowlist) && !ip(Uw.url_allowlist, uw)) return !1;
              if ((null == Uw ? void 0 : Uw.url_ignorelist) && ip(Uw.url_ignorelist, uw)) return !1;
              if (null == Uw ? void 0 : Uw.dom_event_allowlist) {
                const ww = Uw.dom_event_allowlist;
                if (ww && !ww.some((ww => Pw.type === ww))) return !1
              }
              const {
                parentIsUsefulElement: pw,
                targetElementList: ow
              } = Do(ww, Fw);
              if (! function(ww, Pw) {
                  const Uw = null == Pw ? void 0 : Pw.element_allowlist;
                  if (dU(Uw)) return !0;
                  for (const Fw of ww)
                    if (Uw.some((ww => Fw.tagName.toLowerCase() === ww))) return !0;
                  return !1
                }(ow, Uw)) return !1;
              if (!Rp(ow, null == Uw ? void 0 : Uw.css_selector_allowlist)) return !1;
              if (Rp(ow, null !== (jw = null == Uw ? void 0 : Uw.css_selector_ignorelist) && void 0 !== jw ? jw : cp)) return !1;
              try {
                const Uw = XP.getComputedStyle(ww);
                if (Uw && "pointer" === Uw.getPropertyValue("cursor") && "click" === Pw.type) return !0
              } catch (ww) {}
              const Lw = ww.tagName.toLowerCase();
              switch (Lw) {
                case "html":
                  return !1;
                case "form":
                  return (Dw || ["submit"]).indexOf(Pw.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Dw || ["change", "click"]).indexOf(Pw.type) >= 0;
                default:
                  return pw ? (Dw || ["click"]).indexOf(Pw.type) >= 0 : (Dw || ["click"]).indexOf(Pw.type) >= 0 && (Cp.indexOf(Lw) > -1 || "true" === ww.getAttribute("contenteditable"))
              }
            }(Fw, ww, pw, jw, jw ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Dw.getCurrentUrl
              }
            })) {
            var ow;
            const {
              props: Uw,
              explicitNoCapture: uw,
              target: jw
            } = function(ww, Pw) {
              let {
                e: Uw,
                maskAllElementAttributes: Fw,
                maskAllText: Dw,
                elementAttributeIgnoreList: uw,
                elementsChainAsString: jw,
                disableCaptureUrlHashes: pw
              } = Pw;
              var ow, Lw;
              if (!fp(ww)) return {
                props: {}
              };
              const Kw = [ww],
                tw = new Set([ww]);
              let ew = ww;
              for (; ew.parentNode && !Bp(ew, "body") && 1e3 > Kw.length;)
                if (Yp(ew.parentNode)) {
                  const ww = ew.parentNode.host;
                  if (tw.has(ww)) break;
                  tw.add(ww), Kw.push(ww), ew = ww
                } else {
                  if (!fp(ew.parentNode)) break;
                  if (tw.has(ew.parentNode)) break;
                  tw.add(ew.parentNode), Kw.push(ew.parentNode), ew = ew.parentNode
                } const Qw = "click" === Uw.type && "http://www.w3.org/2000/svg" === ww.namespaceURI ? Kw.findIndex((ww => Bp(ww, "button") || Bp(ww, "a"))) : -1;
              Qw > 0 && (Dw = Dw || Kw.slice(0, Qw + 1).some((ww => !uo(ww) || jo(ww))));
              const hw = [],
                Ew = {};
              let Zw, gw = !1,
                Ww = !1;
              if (Cj(Kw, (ww => {
                  const Pw = uo(ww);
                  if (Bp(ww, "a") && !Fw && !(null == uw ? void 0 : uw.includes("href"))) {
                    const Uw = ww.getAttribute("href");
                    gw = !!(Pw && Uw && ho(Uw)) && (pw ? tD(Uw) : Uw)
                  }
                  QU(kp(ww), "ph-no-capture") && (Ww = !0), hw.push(function(ww, Pw, Uw, Fw) {
                    let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const uw = ww.tagName.toLowerCase(),
                      jw = {
                        tag_name: uw
                      };
                    Cp.indexOf(uw) > -1 && !Uw && (jw.$el_text = "a" === uw.toLowerCase() || "button" === uw.toLowerCase() ? bt(1024, Eo(ww)) : bt(1024, Gp(ww)));
                    const pw = kp(ww);
                    Pw || (null == Fw ? void 0 : Fw.includes("class")) || 0 >= pw.length || (jw.classes = pw.filter((function(ww) {
                      return "" !== ww
                    }))), Cj(ww.attributes, (function(Uw) {
                      var uw;
                      if ((!jo(ww) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Uw.name)) && !(null == Fw ? void 0 : Fw.includes(Uw.name)) && !Pw && ho(Uw.value) && (!HU(uw = Uw.name) || "_ngcontent" !== uw.substring(0, 10) && "_nghost" !== uw.substring(0, 7))) {
                        let ww = Uw.value;
                        "class" === Uw.name && (ww = Sp(ww).join(" ")), jw["attr__" + Uw.name] = bt(1024, "href" === Uw.name && Dw ? tD(ww) : ww)
                      }
                    }));
                    let ow = 1,
                      Lw = 1,
                      Kw = ww;
                    for (; Kw = we(Kw);) ow++, Kw.tagName === ww.tagName && Lw++;
                    return jw.nth_child = ow, jw.nth_of_type = Lw, jw
                  }(ww, Fw, Dw, uw, pw)), Cj(function(ww) {
                    if (!uo(ww)) return {};
                    const Pw = {};
                    return Cj(ww.attributes, (function(ww) {
                      if (ww.name && 0 === ww.name.indexOf("data-ph-capture-attribute")) {
                        const Uw = ww.name.replace("data-ph-capture-attribute-", ""),
                          Fw = ww.value;
                        Uw && Fw && ho(Fw) && (Pw[Uw] = Fw)
                      }
                    })), Pw
                  }(ww), ((ww, Pw) => {
                    ({}).hasOwnProperty.call(Ew, Pw) || (Ew[Pw] = ww)
                  }))
                })), Ww) return {
                props: {},
                explicitNoCapture: Ww
              };
              if (Qw > 0 && (ww = Kw[Qw], hw.splice(0, Qw)), Dw || (hw[0].$el_text = Bp(ww, "a") || Bp(ww, "button") ? Eo(ww) : Gp(ww)), gw) {
                var nw, sw;
                hw[0].attr__href = gw;
                const ww = null === (nw = yo(gw)) || void 0 === nw ? void 0 : nw.host,
                  Pw = null == XP || null === (sw = XP.location) || void 0 === sw ? void 0 : sw.host;
                ww && Pw && ww !== Pw && (Zw = gw)
              }
              return {
                props: yj((Aw = Uw.type, {
                  $event_type: Aw,
                  $ce_version: 1
                }), jw ? {} : {
                  $elements: hw
                }, {
                  $elements_chain: (aw = hw, sU(aw) ? function(ww) {
                    return ww.map((ww => {
                      var Pw, Uw;
                      let Fw = "";
                      if (ww.tag_name && (Fw += ww.tag_name), ww.attr_class) {
                        ww.attr_class.sort();
                        for (const Pw of ww.attr_class) Fw += `.${Pw.replace(/"/g,"")}`
                      }
                      const Dw = nD(nD(nD(nD({}, ww.text ? {
                          text: ww.text
                        } : {}), {}, {
                          "nth-child": null !== (Pw = ww.nth_child) && void 0 !== Pw ? Pw : 0,
                          "nth-of-type": null !== (Uw = ww.nth_of_type) && void 0 !== Uw ? Uw : 0
                        }, ww.href ? {
                          href: ww.href
                        } : {}), ww.attr_id ? {
                          attr_id: ww.attr_id
                        } : {}), ww.attributes),
                        uw = {};
                      return Rj(Dw).sort(((ww, Pw) => {
                        let [Uw] = ww, [Fw] = Pw;
                        return function(ww, Pw) {
                          return Pw > ww ? -1 : ww > Pw ? 1 : 0
                        }(Uw, Fw)
                      })).forEach((ww => {
                        let [Pw, Uw] = ww;
                        return uw[go(Pw.toString())] = go(Uw.toString())
                      })), Fw += ":", Fw += Rj(uw).map((ww => {
                        let [Pw, Uw] = ww;
                        return `${Pw}="${Uw}"`
                      })).join(""), Fw
                    })).join(";")
                  }(function(ww) {
                    return ww.map((ww => {
                      var Pw, Uw;
                      const Fw = {
                        text: null === (Pw = ww.$el_text) || void 0 === Pw ? void 0 : Pw.slice(0, 400),
                        tag_name: ww.tag_name,
                        href: null === (Uw = ww.attr__href) || void 0 === Uw ? void 0 : Uw.slice(0, 2048),
                        attr_class: Wo(ww),
                        attr_id: ww.attr__id,
                        nth_child: ww.nth_child,
                        nth_of_type: ww.nth_of_type,
                        attributes: {}
                      };
                      return Rj(ww).filter((ww => {
                        let [Pw] = ww;
                        return 0 === Pw.indexOf("attr__")
                      })).forEach((ww => {
                        let [Pw, Uw] = ww;
                        return Fw.attributes[Pw] = Uw
                      })), Fw
                    }))
                  }(aw)) : "")
                }, (null === (ow = hw[0]) || void 0 === ow ? void 0 : ow.$el_text) ? {
                  $el_text: null === (Lw = hw[0]) || void 0 === Lw ? void 0 : Lw.$el_text
                } : {}, Zw && "click" === Uw.type ? {
                  $external_click_url: Zw
                } : {}, Ew),
                target: ww
              };
              var aw, Aw
            }(Fw, {
              e: ww,
              maskAllElementAttributes: Dw.maskAllElementAttributes,
              maskAllText: Dw.maskAllText,
              elementAttributeIgnoreList: Dw.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Dw.disableCaptureUrlHashes
            });
            if (uw) return !1;
            const pw = this.getElementSelectors(Fw, jw);
            if (pw && pw.length > 0 && (Uw.$element_selectors = pw), Pw === Xt) {
              const Pw = ww.type || "clipboard";
              if ("paste" !== Pw) {
                var Lw, Kw;
                const ww = null == XP || null === (Lw = XP.getSelection()) || void 0 === Lw ? void 0 : Lw.toString(),
                  Pw = xp(ww);
                if (!Pw) return !1;
                Uw.$selected_content = Pw, Uw.$clipboard_text_length = null !== (Kw = null == ww ? void 0 : ww.length) && void 0 !== Kw ? Kw : 0
              }
              Uw.$copy_type = Pw
            }
            return null === (ow = this._client) || void 0 === ow || ow.capture(Pw, Uw), !0
          }
        }
        isBrowserSupported() {
          return aU(null == wU ? void 0 : wU.querySelectorAll)
        }
      },
      Ue = class {
        constructor(ww) {
          this._instance = ww
        }
        refresh(ww) {
          const Pw = this._instance.config,
            Uw = AU(Pw.autocapture) ? Pw.autocapture : void 0;
          ww.enabled = !!Pw.autocapture, ww.rageclick = Pw.rageclick, ww.maskAllElementAttributes = Pw.mask_all_element_attributes, ww.maskAllText = Pw.mask_all_text, ww.disableCaptureUrlHashes = Pw.disable_capture_url_hashes, ww.getCurrentUrl = Pw.get_current_url, ww.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ww.url_allowlist = null == Uw ? void 0 : Uw.url_allowlist, ww.url_ignorelist = null == Uw ? void 0 : Uw.url_ignorelist, ww.dom_event_allowlist = null == Uw ? void 0 : Uw.dom_event_allowlist, ww.element_allowlist = null == Uw ? void 0 : Uw.element_allowlist, ww.css_selector_allowlist = null == Uw ? void 0 : Uw.css_selector_allowlist, ww.css_selector_ignorelist = null == Uw ? void 0 : Uw.css_selector_ignorelist, ww.element_attribute_ignorelist = null == Uw ? void 0 : Uw.element_attribute_ignorelist, ww.capture_copied_text = null == Uw ? void 0 : Uw.capture_copied_text
        }
      };
    const Fe = Gj("[ExceptionAutocapture]"),
      De = () => {},
      ue = ww => {
        var Pw;
        if (aU(ww)) return null !== (Pw = ww.__posthog_layer__) && void 0 !== Pw ? Pw : ww.__rrweb_layer__
      };

    function je(ww, Pw, Uw) {
      try {
        if (!(Pw in ww)) return De;
        const Fw = {
            next: ww[Pw]
          },
          Dw = Uw((function() {
            for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
            return Fw.next.apply(this, Pw)
          }));
        return aU(Dw) && (Dw.prototype = Dw.prototype || {}, Object.defineProperties(Dw, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Fw
          }
        })), ww[Pw] = Dw, () => {
          if (ww[Pw] === Dw) return void(ww[Pw] = Fw.next);
          let Uw = ww[Pw],
            uw = ue(Uw);
          for (; uw;) {
            if (uw.next === Dw) return void(uw.next = Fw.next);
            Uw = uw.next, uw = ue(Uw)
          }
        }
      } catch (ww) {
        return De
      }
    }
    const pe = Gj("[TracingHeaders]"),
      oe = Gj("[Web Vitals]"),
      Le = 9e5,
      Ke = ["CLS", "FCP", "INP", "LCP"],
      te = ["INP", "LCP"],
      ee = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Qe = "disabled",
      he = "lazy_loading",
      Ee = Gj("[SessionRecording]"),
      Ze = [BP, zP, YP, SP, iP, kP, xP, GP, vP],
      ge = Gj("[Heatmaps]");

    function We(ww) {
      return AU(ww) && "clientX" in ww && "clientY" in ww && fU(ww.clientX) && fU(ww.clientY)
    }
    const ne = Gj("[Product Tours]"),
      se = ww => {
        var Pw;
        return !ww.config.disable_product_tours && !!(null === (Pw = ww.persistence) || void 0 === Pw ? void 0 : Pw.get_property(yw))
      },
      ae = ["$set_once", "$set"],
      Ae = Gj("[SiteApps]"),
      le = "Error while initializing PostHog app with config id ",
      de = (ww, Pw) => (null == ww ? void 0 : ww.then) ? ww.then(Pw) : Pw(ww),
      He = "SDK is not enabled or survey functionality is not yet loaded",
      qe = "Disabled. Not loading surveys.";
    var Me = class {
      constructor(ww, Pw) {
        this._configSource = ww, this._initialClientState = Pw, this.name = dt, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ww => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ww.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Qt.warn("Remote config unavailable. Not loading surveys.");
          const Pw = ww.config.surveys;
          if (mU(Pw)) return Qt.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = zU(Pw) ? Pw : Pw.length > 0, Qt.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ww => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Pw => this._notifyActiveMatchingSurveyCallback(Pw, ww)))
        }
      }
      setup(ww) {
        if (!this._disposed) return this._initializingClient = ww, de(ww.kv.initialize(), (() => {
          if (this._initializingClient !== ww || this._disposed) return;
          this._initializingClient = void 0, this._client = ww;
          const Pw = ww.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Pw.dispose() : (this._remoteConfigSubscription = Pw, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ww, Pw, Uw, Fw, Dw;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ww = this._remoteConfigSubscription) || void 0 === ww || ww.dispose(), this._remoteConfigSubscription = void 0, null === (Pw = this._surveyEventReceiver) || void 0 === Pw || Pw.dispose(), this._surveyEventReceiver = null, null === (Uw = this._surveyManager) || void 0 === Uw || null === (Fw = Uw.dispose) || void 0 === Fw || Fw.call(Uw), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ww => {
          ww.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Dw = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Dw || Dw.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ww => clearTimeout(ww))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ww, Pw;
        null === (ww = this._surveyManager) || void 0 === ww || null === (Pw = ww.clearInMemoryInProgressSurveyState) || void 0 === Pw || Pw.call(ww);
        try {
          var Uw;
          null === (Uw = this._surveyEventReceiver) || void 0 === Uw || Uw.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ww = [];
          for (let Pw = 0; Pw < localStorage.length; Pw++) {
            const Uw = localStorage.key(Pw);
            ((null == Uw ? void 0 : Uw.startsWith("seenSurvey_")) || (null == Uw ? void 0 : Uw.startsWith("inProgressSurvey_"))) && ww.push(Uw)
          }
          ww.forEach((ww => localStorage.removeItem(ww)))
        } catch (ww) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ww = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Qt.info("Already initializing surveys, skipping...");
        if (ww.disableSurveys) return void Qt.info(qe);
        if (ww.cookielessMode && this._configSource.isOptedOut()) return void Qt.info("Not loading surveys in cookieless mode without consent.");
        const Pw = this._configSource.getExtensions();
        if (!Pw) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (dU(this._isSurveysEnabled) && !ww.advancedEnableSurveys) return;
        const Uw = this._isSurveysEnabled || ww.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ww = Pw.generateSurveys;
          if (ww) return this._completeSurveyInitialization(ww, Uw), void(this._isInitializingSurveys = !1);
          const Fw = Pw.loadExternalDependency;
          if (!Fw) return this._handleSurveyLoadError(yP), void(this._isInitializingSurveys = !1);
          Fw((ww => {
            try {
              if (this._disposed) return;
              const Pw = this._configSource.getExtensions();
              ww || !(null == Pw ? void 0 : Pw.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ww) : this._completeSurveyInitialization(Pw.generateSurveys, Uw)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ww) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ww), ww
        }
      }
      _completeSurveyInitialization(ww, Pw) {
        var Uw, Fw;
        if (this._disposed) return;
        this._surveyManager = ww(Pw), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Dw = null === (Uw = null !== (Fw = this._client) && void 0 !== Fw ? Fw : this._initialClientState) || void 0 === Uw ? void 0 : Uw.kv.get(pP);
        Dw && this._registerEventOrActionBasedSurveys(Dw), Qt.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ww, Pw) {
        this._surveyInitializationFailed = !0, Qt.error(ww, Pw), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ww
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ww
        })
      }
      onSurveysLoaded(ww) {
        return this._surveyCallbacks.push(ww), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Pw => Pw !== ww))
        }
      }
      getSurveys(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Uw;
        const Fw = null !== (Uw = this._client) && void 0 !== Uw ? Uw : this._initialClientState;
        if (!Fw || this._disposed) return;
        if (this._config.disableSurveys) return Qt.info(qe), ww([]);
        const Dw = Fw.kv.get(pP);
        if (Dw && !Pw) return ww(Dw, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Pw => {
          let {
            surveys: Uw,
            context: Fw
          } = Pw;
          this._disposed || ww(Uw, Fw)
        })).catch((ww => Qt.error("Error in survey callback", ww)));
        const uw = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Fw.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ww => {
          try {
            return this._handleSurveyResponse(Fw, ww)
          } catch (ww) {
            return Qt.error("Error processing surveys response", ww), this._handleSurveyResponse(Fw, {
              statusCode: 0,
              error: ww
            })
          }
        }), (ww => this._handleSurveyResponse(Fw, {
          statusCode: 0,
          error: ww
        })));
        this._getSurveysInFlightPromise = uw;
        const jw = () => {
          this._getSurveysInFlightPromise === uw && (this._getSurveysInFlightPromise = null)
        };
        uw.then((Pw => {
          jw(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Pw.context), ww(Pw.surveys, Pw.context))
        }), jw).catch((ww => Qt.error("Error in survey callback", ww)))
      }
      _sendSurveysRequest(ww, Pw) {
        const Uw = this._client;
        return Uw ? Uw.sendRequest(ww, Pw) : new Promise((ww => ww({
          statusCode: 0,
          error: new Error(He)
        })))
      }
      _handleSurveyResponse(ww, Pw) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: He
          }
        };
        const Uw = Pw.statusCode;
        if (200 !== Uw || !Pw.json) {
          const ww = `Surveys API could not be loaded, status: ${Uw}`;
          return 0 !== Uw ? Qt.error(ww) : Pw.error || Qt.warn(ww), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ww
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Fw = Pw.json.surveys || [];
        return ww.kv.set({
          [pP]: Fw,
          [oP]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Fw), {
          surveys: Fw,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ww) {
        var Pw;
        const Uw = ww.filter((ww => function(ww) {
          return !(!ww.start_date || ww.end_date)
        }(ww) && (Ut(ww) || function(ww) {
          var Pw;
          return !!(null === (Pw = ww.conditions) || void 0 === Pw || null === (Pw = Pw.actions) || void 0 === Pw || null === (Pw = Pw.values) || void 0 === Pw ? void 0 : Pw.length)
        }(ww))));
        null === (Pw = this._surveyEventReceiver) || void 0 === Pw || Pw.replace(Uw)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ww, Pw;
        const Uw = null === (ww = null !== (Pw = this._client) && void 0 !== Pw ? Pw : this._initialClientState) || void 0 === ww ? void 0 : ww.kv.get(oP);
        return fU(Uw) && Date.now() - Uw > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return fU(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ww, Pw) {
        var Uw;
        const Fw = {
          id: ww,
          current_iteration: null !== (Uw = null == Pw ? void 0 : Pw.iteration) && void 0 !== Uw ? Uw : null
        };
        ht(Fw);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ww) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ww) {
        for (const Pw of this._surveyCallbacks) try {
          if (!ww.isLoaded) return Pw([], ww);
          this.getSurveys(Pw)
        } catch (ww) {
          Qt.error("Error in survey callback", ww)
        }
      }
      getActiveMatchingSurveys(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!mU(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ww, Pw);
        Qt.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ww) {
        var Pw, Uw;
        if (this._disposed) return () => {};
        const Fw = {
          callback: ww,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Fw), this._startActiveMatchingSurveyConditions();
        const Dw = null === (Pw = null !== (Uw = this._client) && void 0 !== Uw ? Uw : this._initialClientState) || void 0 === Pw ? void 0 : Pw.kv.get(pP);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Dw && !mU(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Fw, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Fw), () => {
          var ww;
          Fw.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ww => ww !== Fw)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ww = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ww || ww.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ww, Pw, Uw;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ww = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ww || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Pw = (Uw = this._configSource).onMatchingConditionsChanged) || void 0 === Pw ? void 0 : Pw.call(Uw, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ww, Pw) {
        if (this._disposed || !ww.active) return;
        const Uw = ++ww.revision,
          Fw = Fw => {
            if (!this._disposed && ww.active && Uw === ww.revision) try {
              const Uw = null != Pw ? Pw : {
                  isLoaded: !0
                },
                Dw = JSON.stringify([Fw, Uw]);
              if (Dw === ww.lastResult) return;
              ww.lastResult = Dw, ww.callback(Fw, Uw)
            } catch (ww) {
              Qt.error("Error in active matching surveys callback", ww)
            }
          };
        try {
          Pw && !Pw.isLoaded ? Fw([]) : this.getActiveMatchingSurveys(Fw)
        } catch (ww) {
          Qt.error("Error in active matching surveys callback", ww)
        }
      }
      _getSurveyById(ww) {
        let Pw = null;
        return this.getSurveys((Uw => {
          var Fw;
          Pw = null !== (Fw = Uw.find((Pw => Pw.id === ww))) && void 0 !== Fw ? Fw : null
        })), Pw
      }
      _checkSurveyEligibility(ww) {
        if (mU(this._surveyManager)) return {
          eligible: !1,
          reason: He
        };
        const Pw = "string" == typeof ww ? this._getSurveyById(ww) : ww;
        return Pw ? this._surveyManager.checkSurveyEligibility(Pw) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ww) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (mU(this._surveyManager)) return {
          eligible: !1,
          reason: He
        };
        const Pw = "string" == typeof ww ? this._getSurveyById(ww) : ww;
        return Pw ? this._surveyManager.checkSurveyRenderability(Pw) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ww) {
        if (mU(this._surveyManager)) return Qt.warn("init was not called"), {
          visible: !1,
          disabledReason: He
        };
        const Pw = this._checkSurveyRenderability(ww);
        return {
          visible: Pw.eligible,
          disabledReason: Pw.reason
        }
      }
      canRenderSurveyAsync(ww, Pw) {
        return mU(this._surveyManager) ? (Qt.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: He
        })) : new Promise((Uw => {
          this.getSurveys((Pw => {
            var Fw;
            const Dw = null !== (Fw = Pw.find((Pw => Pw.id === ww))) && void 0 !== Fw ? Fw : null;
            if (Dw) {
              const ww = this._checkSurveyRenderability(Dw);
              Uw({
                visible: ww.eligible,
                disabledReason: ww.reason
              })
            } else Uw({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Pw)
        }))
      }
      renderSurvey(ww, Pw, Uw) {
        var Fw;
        if (!this._configSource.isCapturing()) return;
        if (mU(this._surveyManager)) return void Qt.warn("init was not called");
        const Dw = "string" == typeof ww ? this._getSurveyById(ww) : ww;
        if (!(null == Dw ? void 0 : Dw.id)) return void Qt.warn("Survey not found");
        if (!Et.includes(Dw.type)) return void Qt.warn(`Surveys of type ${Dw.type} cannot be rendered in the app`);
        const uw = null == wU ? void 0 : wU.querySelector(Pw);
        if (uw) {
          if (null === (Fw = Dw.appearance) || void 0 === Fw ? void 0 : Fw.surveyPopupDelaySeconds) {
            Qt.info(`Rendering survey ${Dw.id} with delay of ${Dw.appearance.surveyPopupDelaySeconds} seconds`);
            const ww = setTimeout((() => {
              var Pw, Fw;
              this._renderTimeouts.delete(ww), !this._disposed && this._configSource.isCapturing() && (Qt.info(`Rendering survey ${Dw.id} with delay of ${null===(Pw=Dw.appearance)||void 0===Pw?void 0:Pw.surveyPopupDelaySeconds} seconds`), null === (Fw = this._surveyManager) || void 0 === Fw || Fw.renderSurvey(Dw, uw, Uw), Qt.info(`Survey ${Dw.id} rendered`))
            }), 1e3 * Dw.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ww)
          }
          this._surveyManager.renderSurvey(Dw, uw, Uw)
        } else Qt.warn("Survey element not found")
      }
      displaySurvey(ww, Pw) {
        var Uw;
        if (!this._configSource.isCapturing()) return;
        if (mU(this._surveyManager)) return void Qt.warn("init was not called");
        const Fw = this._getSurveyById(ww);
        if (!Fw) return void Qt.warn("Survey not found");
        let Dw = Fw;
        if ((null === (Uw = Fw.appearance) || void 0 === Uw ? void 0 : Uw.surveyPopupDelaySeconds) && Pw.ignoreDelay && (Dw = nD(nD({}, Fw), {}, {
            appearance: nD(nD({}, Fw.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Pw.displayType !== zL && Pw.initialResponses && Qt.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Pw.ignoreConditions) {
          const ww = this._checkSurveyEligibility(Fw);
          if (!ww.eligible) return void Qt.warn("Survey is not eligible to be displayed: ", ww.reason)
        }
        Pw.displayType !== YL ? this._surveyManager.handlePopoverSurvey(Dw, Pw) : this.renderSurvey(Dw, Pw.selector, Pw.properties)
      }
      cancelPendingSurvey(ww) {
        mU(this._surveyManager) ? Qt.warn("init was not called") : this._surveyManager.cancelSurvey(ww)
      }
      handlePageUnload() {
        var ww, Pw;
        null === (ww = this._surveyManager) || void 0 === ww || null === (Pw = ww.handlePageUnload) || void 0 === Pw || Pw.call(ww)
      }
    };

    function me(ww, Pw, Uw) {
      if (mU(ww)) return !1;
      switch (Uw) {
        case "exact":
          return ww === Pw;
        case "contains": {
          const Uw = Pw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Uw, "i").test(ww)
        }
        case "regex":
          try {
            return new RegExp(Pw).test(ww)
          } catch (ww) {
            return !1
          }
        default:
          return !1
      }
    }
    var fe = class {
        constructor(ww) {
          this._instance = ww, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new rK, this._checkStep = (ww, Pw) => this._checkStepEvent(ww, Pw) && this._checkStepUrl(ww, Pw) && this._checkStepElement(ww, Pw) && this._checkStepProperties(ww, Pw), this._checkStepEvent = (ww, Pw) => !(null == Pw ? void 0 : Pw.event) || (null == ww ? void 0 : ww.event) === (null == Pw ? void 0 : Pw.event)
        }
        init() {
          var ww, Pw;
          dU(null === (ww = this._instance) || void 0 === ww ? void 0 : ww._addCaptureHook) || (this._captureHookUnsubscribe = null === (Pw = this._instance) || void 0 === Pw ? void 0 : Pw._addCaptureHook(((ww, Pw) => {
            this.on(ww, Pw)
          })))
        }
        dispose() {
          var ww, Pw;
          null === (ww = this._captureHookUnsubscribe) || void 0 === ww || ww.call(this), this._captureHookUnsubscribe = void 0, null === (Pw = this._instance) || void 0 === Pw || null === (Pw = Pw.autocapture) || void 0 === Pw || Pw.setElementSelectors(new Set, this), this._debugEventEmitter = new rK
        }
        register(ww) {
          var Pw, Uw;
          if (!dU(null === (Pw = this._instance) || void 0 === Pw ? void 0 : Pw._addCaptureHook) && (ww.forEach((ww => {
              var Pw;
              this._actionRegistry.add(ww), null === (Pw = ww.steps) || void 0 === Pw || Pw.forEach((ww => {
                this._actionEvents.add((null == ww ? void 0 : ww.event) || "")
              }))
            })), null === (Uw = this._instance) || void 0 === Uw ? void 0 : Uw.autocapture)) {
            const ww = new Set;
            this._actionRegistry.forEach((Pw => {
              var Uw;
              null === (Uw = Pw.steps) || void 0 === Uw || Uw.forEach((Pw => {
                (null == Pw ? void 0 : Pw.selector) && ww.add(Pw.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ww, this)
          }
        }
        replace(ww) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ww)
        }
        on(ww, Pw) {
          null != Pw && 0 != ww.length && (this._actionEvents.has(ww) || this._actionEvents.has(Pw.event)) && this._actionRegistry.forEach((ww => {
            this._checkAction(Pw, ww) && this._debugEventEmitter.emit("actionCaptured", ww.name)
          }))
        }
        _addActionHook(ww) {
          this.onAction("actionCaptured", (Pw => ww(Pw)))
        }
        _checkAction(ww, Pw) {
          if (null == (null == Pw ? void 0 : Pw.steps)) return !1;
          for (const Uw of Pw.steps)
            if (this._checkStep(ww, Uw)) return !0;
          return !1
        }
        onAction(ww, Pw) {
          return this._debugEventEmitter.on(ww, Pw)
        }
        _checkStepUrl(ww, Pw) {
          if (null == Pw ? void 0 : Pw.url) {
            var Uw;
            const Fw = null == ww || null === (Uw = ww.properties) || void 0 === Uw ? void 0 : Uw.$current_url;
            if (!Fw || "string" != typeof Fw) return !1;
            if (!me(Fw, Pw.url, Pw.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ww, Pw) {
          return !!this._checkStepHref(ww, Pw) && !!this._checkStepText(ww, Pw) && !!this._checkStepSelector(ww, Pw)
        }
        _checkStepHref(ww, Pw) {
          var Uw;
          if (!(null == Pw ? void 0 : Pw.href)) return !0;
          const Fw = this._getElementsList(ww);
          if (Fw.length > 0) return Fw.some((ww => me(ww.href, Pw.href, Pw.href_matching || "exact")));
          const Dw = (null == ww || null === (Uw = ww.properties) || void 0 === Uw ? void 0 : Uw.$elements_chain) || "";
          return !!Dw && me(function(ww) {
            const Pw = ww.match(/(?::|")href="(.*?)"/);
            return Pw ? Pw[1] : ""
          }(Dw), Pw.href, Pw.href_matching || "exact")
        }
        _checkStepText(ww, Pw) {
          var Uw;
          if (!(null == Pw ? void 0 : Pw.text)) return !0;
          const Fw = this._getElementsList(ww);
          if (Fw.length > 0) return Fw.some((ww => me(ww.text, Pw.text, Pw.text_matching || "exact") || me(ww.$el_text, Pw.text, Pw.text_matching || "exact")));
          const Dw = (null == ww || null === (Uw = ww.properties) || void 0 === Uw ? void 0 : Uw.$elements_chain) || "";
          return !!Dw && (uw = function(ww) {
            const Pw = [],
              Uw = /(?::|")text="(.*?)"/g;
            let Fw;
            for (; !mU(Fw = Uw.exec(ww));) Pw.includes(Fw[1]) || Pw.push(Fw[1]);
            return Pw
          }(Dw), jw = Pw.text, pw = Pw.text_matching || "exact", uw.some((ww => me(ww, jw, pw))));
          var uw, jw, pw
        }
        _checkStepSelector(ww, Pw) {
          var Uw, Fw;
          if (!(null == Pw ? void 0 : Pw.selector)) return !0;
          const Dw = null == ww || null === (Uw = ww.properties) || void 0 === Uw ? void 0 : Uw.$element_selectors;
          if (null == Dw ? void 0 : Dw.includes(Pw.selector)) return !0;
          const uw = (null == ww || null === (Fw = ww.properties) || void 0 === Fw ? void 0 : Fw.$elements_chain) || "";
          if (Pw.selector_regex && uw) try {
            return new RegExp(Pw.selector_regex).test(uw)
          } catch (ww) {
            return !1
          }
          return !1
        }
        _getElementsList(ww) {
          var Pw;
          return null == (null == ww || null === (Pw = ww.properties) || void 0 === Pw ? void 0 : Pw.$elements) ? [] : null == ww ? void 0 : ww.properties.$elements
        }
        _checkStepProperties(ww, Pw) {
          return !(null == Pw ? void 0 : Pw.properties) || 0 === Pw.properties.length || jt(Pw.properties.reduce(((ww, Pw) => {
            const Uw = sU(Pw.value) ? Pw.value.map(String) : null != Pw.value ? [String(Pw.value)] : [];
            return ww[Pw.key] = {
              values: Uw,
              operator: Pw.operator || "exact"
            }, ww
          }), {}), null == ww ? void 0 : ww.properties)
        }
      },
      Be = class {
        constructor(ww, Pw) {
          var Uw, Fw;
          this._pendingActivatedItems = [], this._instance = ww, this._onActivationChanged = Pw, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Uw = this._instance) || void 0 === Uw || null === (Fw = Uw.onSessionId) || void 0 === Fw ? void 0 : Fw.call(Uw, (ww => this._onSessionIdChanged(ww)))
        }
        _shouldPersistArmedActivation(ww) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ww) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ww, Pw) {
          return !!ww && jt(ww.propertyFilters, null == Pw ? void 0 : Pw.properties)
        }
        _buildEventToItemMap(ww, Pw) {
          const Uw = new Map;
          return ww.forEach((ww => {
            var Fw;
            null === (Fw = ww.conditions) || void 0 === Fw || null === (Fw = Fw[Pw]) || void 0 === Fw || null === (Fw = Fw.values) || void 0 === Fw || Fw.forEach((Pw => {
              if (null == Pw ? void 0 : Pw.name) {
                const Fw = Uw.get(Pw.name) || [];
                Fw.push(ww.id), Uw.set(Pw.name, Fw)
              }
            }))
          })), Uw
        }
        _getMatchingItems(ww, Pw, Uw) {
          const Fw = (Uw === sL ? this._eventToItems : this._cancelEventToItems).get(ww);
          let Dw = [];
          return this._getItems((ww => {
            Dw = ww.filter((ww => null == Fw ? void 0 : Fw.includes(ww.id)))
          })), Dw.filter((Fw => {
            var Dw;
            const uw = null === (Dw = Fw.conditions) || void 0 === Dw || null === (Dw = Dw[Uw]) || void 0 === Dw || null === (Dw = Dw.values) || void 0 === Dw ? void 0 : Dw.find((Pw => Pw.name === ww));
            return this._doesEventMatchFilter(uw, Pw)
          }))
        }
        register(ww) {
          this._register(ww, !1)
        }
        replace(ww) {
          this._register(ww, !0)
        }
        _register(ww, Pw) {
          var Uw;
          dU(null === (Uw = this._instance) || void 0 === Uw ? void 0 : Uw._addCaptureHook) || (this._setupEventBasedItems(ww, Pw), this._setupActionBasedItems(ww, Pw))
        }
        _setupActionBasedItems(ww, Pw) {
          const Uw = ww.filter((ww => {
            var Pw;
            return null === (Pw = ww.conditions) || void 0 === Pw || null === (Pw = Pw.actions) || void 0 === Pw || null === (Pw = Pw.values) || void 0 === Pw ? void 0 : Pw.length
          }));
          var Fw;
          if (Pw && this._actionToItems.clear(), 0 === Uw.length) return void(Pw && (null === (Fw = this._actionMatcher) || void 0 === Fw || Fw.replace([])));
          this._actionMatcher || (this._actionMatcher = new fe(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ww => this.onAction(ww))));
          const Dw = [];
          Uw.forEach((ww => {
            var Pw;
            null === (Pw = ww.conditions) || void 0 === Pw || null === (Pw = Pw.actions) || void 0 === Pw || Pw.values.forEach((Pw => {
              if (Dw.push(Pw), Pw.name) {
                var Uw;
                const Fw = null !== (Uw = this._actionToItems.get(Pw.name)) && void 0 !== Uw ? Uw : [];
                Fw.includes(ww.id) || Fw.push(ww.id), this._actionToItems.set(Pw.name, Fw)
              }
            }))
          })), Pw ? this._actionMatcher.replace(Dw) : this._actionMatcher.register(Dw)
        }
        _mergeItemMaps(ww, Pw) {
          Pw.forEach(((Pw, Uw) => {
            var Fw;
            const Dw = null !== (Fw = ww.get(Uw)) && void 0 !== Fw ? Fw : [];
            Pw.forEach((ww => {
              Dw.includes(ww) || Dw.push(ww)
            })), ww.set(Uw, Dw)
          }))
        }
        _setupEventBasedItems(ww, Pw) {
          var Uw, Fw;
          const Dw = ww.filter((ww => {
              var Pw, Uw;
              return (null === (Pw = ww.conditions) || void 0 === Pw ? void 0 : Pw.events) && (null === (Uw = ww.conditions) || void 0 === Uw || null === (Uw = Uw.events) || void 0 === Uw || null === (Uw = Uw.values) || void 0 === Uw ? void 0 : Uw.length) > 0
            })),
            uw = ww.filter((ww => {
              var Pw, Uw;
              return (null === (Pw = ww.conditions) || void 0 === Pw ? void 0 : Pw.cancelEvents) && (null === (Uw = ww.conditions) || void 0 === Uw || null === (Uw = Uw.cancelEvents) || void 0 === Uw || null === (Uw = Uw.values) || void 0 === Uw ? void 0 : Uw.length) > 0
            })),
            jw = this._buildEventToItemMap(ww, sL),
            pw = this._buildEventToItemMap(ww, aL);
          Pw ? (this._eventToItems = jw, this._cancelEventToItems = pw) : (this._mergeItemMaps(this._eventToItems, jw), this._mergeItemMaps(this._cancelEventToItems, pw)), (0 !== Dw.length || 0 !== uw.length || ww.some((ww => {
            var Pw;
            return null === (Pw = ww.conditions) || void 0 === Pw || null === (Pw = Pw.actions) || void 0 === Pw || null === (Pw = Pw.values) || void 0 === Pw ? void 0 : Pw.length
          }))) && (null !== (Uw = this._captureHookUnsubscribe) && void 0 !== Uw || (this._captureHookUnsubscribe = null === (Fw = this._instance) || void 0 === Fw ? void 0 : Fw._addCaptureHook(((ww, Pw) => {
            this.onEvent(ww, Pw)
          }))))
        }
        onEvent(ww, Pw) {
          var Uw, Fw;
          const Dw = this._getLogger(),
            uw = (null == Pw || null === (Uw = Pw.properties) || void 0 === Uw ? void 0 : Uw.$survey_id) || (null == Pw || null === (Fw = Pw.properties) || void 0 === Fw ? void 0 : Fw.$product_tour_id);
          if (uw && this.getActivatedIds().includes(uw)) {
            const Uw = this._activationOutcome(ww, uw, Pw);
            if ("consume" === Uw) return Dw.info("event consumed activated item, removing it", {
              event: ww,
              itemId: uw
            }), void this._deactivateItems([uw]);
            if ("persist" === Uw) return Dw.info("shown item promoted to persisted activation", {
              event: ww,
              itemId: uw
            }), this._persistActivation(uw), void this._clearActivationTimestamps([uw])
          }
          if (this._cancelEventToItems.has(ww)) {
            const Uw = this._getMatchingItems(ww, Pw, aL);
            Uw.length > 0 && (Dw.info("cancel event matched, cancelling items", {
              event: ww,
              itemsToCancel: Uw.map((ww => ww.id))
            }), this._deactivateItems(Uw.map((ww => ww.id))), Uw.forEach((ww => this._cancelPendingItem(ww.id))))
          }
          if (!this._eventToItems.has(ww)) return;
          Dw.info("event name matched", {
            event: ww,
            eventPayload: Pw,
            items: this._eventToItems.get(ww)
          });
          const jw = this._getMatchingItems(ww, Pw, sL);
          this._activateItems(jw.map((ww => ww.id)))
        }
        onAction(ww) {
          this._actionToItems.has(ww) && this._activateItems(this._actionToItems.get(ww) || [])
        }
        _activateItems(ww) {
          var Pw, Uw;
          if (0 === ww.length) return;
          const Fw = !!(null === (Pw = this._instance) || void 0 === Pw || null === (Uw = Pw.get_session_id) || void 0 === Uw ? void 0 : Uw.call(Pw)),
            Dw = [];
          for (const uw of ww) Fw && this._shouldPersistArmedActivation(uw) ? this._persistActivation(uw) && this._recordActivationTimestamp(uw) : Dw.push(uw);
          Dw.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Dw])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ww) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Pw => Pw !== ww));
          const Pw = this._getPersistedActivatedIds();
          return !Pw.includes(ww) && (this._setActivatedItems([...Pw, ww]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ww) {
          const Pw = new Set(ww);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ww => !Pw.has(ww)));
          const Uw = this._getRawPersistedActivatedIds(),
            Fw = Uw.filter((ww => !Pw.has(ww)));
          Fw.length !== Uw.length && (this._setActivatedItems(Fw), 0 === Fw.length && this._clearActivationSession()), this._clearActivationTimestamps(ww), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ww;
            null === (ww = this._onActivationChanged) || void 0 === ww || ww.call(this)
          } catch (ww) {
            this._getLogger().error("Error while handling activated items change", ww)
          }
        }
        _getRawActivationTimestamps() {
          var ww;
          const Pw = this._getActivationTimestampsKey();
          if (!Pw) return {};
          const Uw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.props[Pw];
          return Uw && "object" == typeof Uw ? Uw : {}
        }
        _recordActivationTimestamp(ww) {
          if (!this._getActivationTimestampsKey()) return;
          const Pw = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(nD(nD({}, Pw), {}, {
            [ww]: Date.now()
          }))
        }
        _clearActivationTimestamps(ww) {
          if (!this._getActivationTimestampsKey()) return;
          const Pw = this._getRawActivationTimestamps(),
            Uw = {};
          let Fw = !1;
          for (const [Dw, uw] of Object.entries(Pw)) ww.includes(Dw) ? Fw = !0 : Uw[Dw] = uw;
          Fw && (lU(Uw) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Uw))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ww) {
          if (!this._getPersistedActivatedIds().includes(ww)) return;
          const Pw = this._getRawActivationTimestamps()[ww];
          return fU(Pw) ? Pw : void 0
        }
        _getRawPersistedActivatedIds() {
          var ww;
          const Pw = this._getActivatedKey();
          return (null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.props[Pw]) || []
        }
        _getPersistedActivatedIds() {
          var ww, Pw, Uw;
          const Fw = this._getRawPersistedActivatedIds();
          if (0 === Fw.length) return [];
          const Dw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.props[this._getActivatedSessionKey()],
            uw = null === (Pw = this._instance) || void 0 === Pw || null === (Uw = Pw.get_session_id) || void 0 === Uw ? void 0 : Uw.call(Pw);
          return uw && Dw === uw ? Fw : []
        }
        _stampActivationSession() {
          var ww, Pw;
          const Uw = null === (ww = this._instance) || void 0 === ww || null === (Pw = ww.get_session_id) || void 0 === Pw ? void 0 : Pw.call(ww);
          Uw && this._setActivatedSession(Uw)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ww) {
          var Pw;
          const Uw = null === (Pw = this._instance) || void 0 === Pw || null === (Pw = Pw.persistence) || void 0 === Pw ? void 0 : Pw.props[this._getActivatedSessionKey()];
          if (Uw && Uw !== ww) {
            const ww = this._getRawPersistedActivatedIds(),
              Pw = this._getRawActivationTimestamps();
            ww.length > 0 && (this._setActivatedItems([]), ww.filter((ww => fU(Pw[ww]))).forEach((ww => this._cancelPendingItem(ww)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ww.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ww => !this._isItemPermanentlyIneligible(ww)))
        }
        dispose() {
          var ww, Pw, Uw;
          null === (ww = this._sessionIdUnsubscribe) || void 0 === ww || ww.call(this), this._sessionIdUnsubscribe = void 0, null === (Pw = this._captureHookUnsubscribe) || void 0 === Pw || Pw.call(this), this._captureHookUnsubscribe = void 0, null === (Uw = this._actionMatcher) || void 0 === Uw || Uw.dispose(), this._actionMatcher = void 0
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
      ze = class extends Be {
        constructor(ww, Pw) {
          super(ww, Pw)
        }
        _getActivatedKey() {
          return LP
        }
        _getActivatedSessionKey() {
          return KP
        }
        _getActivationTimestampsKey() {
          return tP
        }
        _writeActivationTimestamps(ww) {
          var Pw;
          null === (Pw = this._instance) || void 0 === Pw || null === (Pw = Pw.persistence) || void 0 === Pw || Pw.register({
            $surveys_activated_timestamps: ww
          })
        }
        _clearActivationTimestampsStore() {
          var ww;
          null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww || ww.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ww) {
          var Pw;
          let Uw;
          this._getItems((Pw => {
            Uw = Pw.find((Pw => Pw.id === ww))
          }));
          const Fw = null == Uw || null === (Pw = Uw.appearance) || void 0 === Pw ? void 0 : Pw.surveyPopupDelaySeconds;
          return fU(Fw) && Fw > 0
        }
        _getShownEventName() {
          return HL
        }
        _getItems(ww) {
          var Pw;
          null === (Pw = this._instance) || void 0 === Pw || Pw.getSurveys(ww)
        }
        _cancelPendingItem(ww) {
          var Pw;
          null === (Pw = this._instance) || void 0 === Pw || Pw.cancelPendingSurvey(ww)
        }
        _getLogger() {
          return Qt
        }
        _setActivatedItems(ww) {
          var Pw;
          null === (Pw = this._instance) || void 0 === Pw || null === (Pw = Pw.persistence) || void 0 === Pw || Pw.register({
            $surveys_activated: ww
          })
        }
        _setActivatedSession(ww) {
          var Pw;
          null === (Pw = this._instance) || void 0 === Pw || null === (Pw = Pw.persistence) || void 0 === Pw || Pw.register({
            $surveys_activated_session: ww
          })
        }
        _clearActivatedSession() {
          var ww;
          null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww || ww.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ww, Pw, Uw) {
          var Fw;
          if (ww === ML && !1 === (null == Uw || null === (Fw = Uw.properties) || void 0 === Fw ? void 0 : Fw.$survey_completed)) return "ignore";
          let Dw;
          return this._getItems((ww => {
            Dw = ww.find((ww => ww.id === Pw))
          })), !Dw || function(ww) {
            var Pw;
            return Ut(ww) && !!(null === (Pw = ww.conditions) || void 0 === Pw || null === (Pw = Pw.events) || void 0 === Pw ? void 0 : Pw.repeatedActivation) || "always" === ww.schedule
          }(Dw) ? ww === HL ? "consume" : "ignore" : ww === HL ? "persist" : ww === qL || ww === ML ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Ye = class {
        constructor(ww) {
          this._instance = ww
        }
        initialize() {}
        get(ww) {
          if ("string" == typeof ww) return this._instance.get_property(ww);
          const Pw = {};
          for (const Uw of ww) {
            const ww = this._instance.get_property(Uw);
            dU(ww) || (Pw[Uw] = ww)
          }
          return Pw
        }
        set(ww, Pw) {
          this._instance.register("string" == typeof ww ? {
            [ww]: Pw
          } : ww)
        }
        remove(ww) {
          "string" != typeof ww ? ww.forEach((ww => this._instance.unregister(ww))) : this._instance.unregister(ww)
        }
      },
      Se = class {
        constructor(ww) {
          this._instance = ww
        }
        get() {
          const ww = this._instance.config;
          return {
            disableSurveys: ww.disable_surveys,
            cookielessMode: !!ww.cookieless_mode,
            advancedEnableSurveys: ww.advanced_enable_surveys,
            requestTimeoutMs: ww.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ww = null == oU ? void 0 : oU.__PosthogExtensions__;
          if (!ww) return;
          const {
            generateSurveys: Pw,
            loadExternalDependency: Uw
          } = ww;
          return {
            generateSurveys: Pw ? ww => Pw(this._instance, ww) : void 0,
            loadExternalDependency: Uw ? ww => Uw(this._instance, "surveys", ww) : void 0
          }
        }
        createEventReceiver(ww) {
          return new ze(this._instance, ww)
        }
        onMatchingConditionsChanged(ww) {
          const Pw = this._instance._addCaptureHook((Pw => {
              "$pageview" !== Pw && Pw !== HL && Pw !== qL && Pw !== ML || ww()
            })),
            Uw = () => ww();
          rj(XP, "PHSurveyShown", Uw);
          let Fw = !1;
          const Dw = this._instance.onFeatureFlags((() => {
            Fw && ww()
          }));
          return Fw = !0, () => {
            Fw = !1, Pw(), Dw(), null == XP || XP.removeEventListener("PHSurveyShown", Uw)
          }
        }
      };
    const ie = (null == XP ? void 0 : XP.location) ? co(XP.location.hash, "__posthog") || co(location.hash, "state") : null,
      ke = "_postHogToolbarParams",
      xe = Gj("[Toolbar]"),
      Ge = Gj("[FeatureFlags]"),
      ve = Gj("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Ce = "\" failed. Feature flags didn't load in time.",
      ye = [502, 504],
      Re = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Oe = "connection_error",
      ce = ww => {
        const Pw = {};
        for (let Uw = 0; ww.length > Uw; Uw++) Pw[ww[Uw]] = !0;
        return Pw
      },
      Te = ww => {
        const Pw = {};
        for (const [Uw, Fw] of Rj(ww || {})) Fw && (Pw[Uw] = Fw);
        return Pw
      };
    var Je = class {
      constructor(ww) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Ge, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ww = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ww && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ww, Pw;
          const Uw = this._refreshIntervalMs,
            Fw = null !== (ww = this._dueRefreshIntervalMs) && void 0 !== ww ? ww : Uw;
          dU(Uw) || dU(Fw) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Pw = this._lastRefreshAt) && void 0 !== Pw ? Pw : 0) < Fw || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Uw : Math.min(2 * Fw, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ww;
          "visible" === (null === (ww = this._document) || void 0 === ww ? void 0 : ww.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ww
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ww) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ww) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ww, this._logger = ww.logger.createLogger("[FeatureFlags]"), de(ww.kv.initialize(), (() => {
          this._initializingClient === ww && (this._initializingClient = void 0, this._client = ww, this._finishSetup(ww))
        }))
      }
      _finishSetup(ww) {
        var Pw;
        if (this._client === ww) return this._window && rj(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ww.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Pw = this._crossTabPersistence) || void 0 === Pw ? void 0 : Pw.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ww;
        const Pw = this._config.refreshIntervalMs,
          Uw = !this._config.remoteRequestsDisabled && this._document && !dU(Pw) && Pw > 0 ? Pw : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Uw), Uw !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), dU(Uw) || (this._refreshIntervalMs = Uw, this._dueRefreshIntervalMs = Uw, this._scheduleNextRefresh(), (null === (ww = this._document) || void 0 === ww ? void 0 : ww.addEventListener) && (rj(this._document, aw, this._onVisibilityChange), vj(Re, (ww => {
          rj(this._document, ww, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        dU(this._refreshIntervalMs) || (dU(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ww, Pw;
        dU(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ww = this._document) || void 0 === ww || null === (Pw = ww.removeEventListener) || void 0 === Pw || Pw.call(ww, "visibilitychange", this._onVisibilityChange), vj(Re, (ww => {
          var Pw, Uw;
          null === (Pw = this._document) || void 0 === Pw || null === (Uw = Pw.removeEventListener) || void 0 === Uw || Uw.call(Pw, ww, this._onUserInteraction, {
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
        var ww, Pw, Uw;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "bP"), this._settleReloads(this._activeReloads, "bP"), this._client && (this._clearDebouncer(), null === (ww = this._dynamicProperties) || void 0 === ww || ww.dispose(), this._dynamicProperties = void 0, null === (Pw = this._crossTabPersistenceUnsubscribe) || void 0 === Pw || Pw.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Uw = this._window) || void 0 === Uw || Uw.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ww) {
        var Pw;
        return this._bootstrapState && ww in this._bootstrapState ? this._bootstrapState[ww] : null === (Pw = this._client) || void 0 === Pw ? void 0 : Pw.kv.get(ww)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ww;
        return !dU(null === (ww = this._client) || void 0 === ww ? void 0 : ww.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ww) {
        this._persist((() => {
          var Pw;
          return null === (Pw = this._client) || void 0 === Pw ? void 0 : Pw.kv.set(ww)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ww, Pw, Uw) {
        if (!this._crossTabPersistence || !ww.$enabled_feature_flags) return;
        const Fw = this._prop("$enabled_feature_flags") || {},
          Dw = ww.$enabled_feature_flags || {},
          uw = Pw.flags || Pw.featureFlags,
          jw = Pw.flags ? Object.entries(Pw.flags).filter((ww => {
            let [, Pw] = ww;
            return !(null == Pw ? void 0 : Pw.failed)
          })).map((ww => {
            let [Pw] = ww;
            return Pw
          })) : [],
          Lw = !!Pw.errorsWhileComputingFlags && !!Pw.flags,
          hw = Lw ? jw : Uw && !sU(uw) ? Object.keys(uw || {}) : Array.from(new Set([...Object.keys(Fw), ...Object.keys(Dw)])),
          Ew = this._prop("$feature_flag_payloads") || {},
          Zw = ww.$feature_flag_payloads || {},
          gw = Lw || Uw ? hw : Array.from(new Set([...Object.keys(Ew), ...Object.keys(Zw)])),
          nw = !Lw && !Uw,
          sw = !!nw || hw,
          aw = !!nw || gw,
          Aw = {
            [pw]: sw,
            [Qw]: sw,
            [Ww]: aw
          };
        ww.$feature_flag_details && (Aw[ow] = sw);
        for (const pw of [tw, Kw, ew]) dU(ww[pw]) || (Aw[pw] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Aw)
      }
      _remove(ww) {
        this._persist((() => {
          var Pw;
          return null === (Pw = this._client) || void 0 === Pw ? void 0 : Pw.kv.remove(ww)
        }))
      }
      _persist(ww) {
        try {
          ww()
        } catch (ww) {
          this._logger.error("Failed to update feature flag persistence", ww)
        }
      }
      _rebuildEventProperties() {
        const ww = {};
        for (const Fw of [pw, Ww, tw, nw]) {
          const Pw = this._prop(Fw);
          dU(Pw) || (ww[Fw] = Pw)
        }
        this._baseEventProperties = ww;
        const Pw = nD({}, ww),
          Uw = this._prop(Qw);
        if (Uw)
          for (const [Fw, Dw] of Object.entries(Uw)) Pw[`$feature/${Fw}`] = Dw;
        this._eventPropertiesWithFlagValues = Pw
      }
      _isCacheStale() {
        const ww = this._config.cacheTtlMs;
        if (!ww || 0 >= ww) return !1;
        const Pw = this._prop(Kw);
        return "number" != typeof Pw || Date.now() - Pw > ww
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ww = this._config.evaluationContexts;
        return (null == ww ? void 0 : ww.length) ? ww.filter((ww => {
          const Pw = ww && "string" == typeof ww && ww.trim().length > 0;
          return Pw || this._logger.error("Invalid evaluation context found:", ww, "Expected non-empty string"), Pw
        })) : []
      }
      _getValidFlagKeys() {
        const ww = this._config.flagKeys;
        if (!dU(ww)) return ww.filter((ww => {
          const Pw = ww && "string" == typeof ww && ww.trim().length > 0;
          return Pw || this._logger.error("Invalid flag key found:", ww, "Expected non-empty string"), Pw
        }))
      }
      initialize() {
        var ww, Pw;
        const Uw = this._config,
          Fw = null !== (ww = null === (Pw = Uw.bootstrap) || void 0 === Pw ? void 0 : Pw.featureFlags) && void 0 !== ww ? ww : {};
        if (Object.keys(Fw).length) {
          var Dw, uw;
          const ww = null !== (Dw = null === (uw = Uw.bootstrap) || void 0 === uw ? void 0 : uw.featureFlagPayloads) && void 0 !== Dw ? Dw : {},
            Pw = Object.keys(Fw).filter((ww => !dU(Fw[ww]))).reduce(((ww, Pw) => (ww[Pw] = Fw[Pw], ww)), {}),
            jw = Object.keys(ww).filter((ww => Pw[ww])).reduce(((Pw, Uw) => (Pw[Uw] = ww[Uw], Pw)), {});
          return this._receivedFeatureFlags({
            featureFlags: Pw,
            featureFlagPayloads: jw
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ww, Pw, Uw) {
        var Fw, Dw;
        const uw = (null == Uw ? void 0 : Uw.merge) && null !== (Fw = this._prop("$enabled_feature_flags")) && void 0 !== Fw ? Fw : {},
          jw = (null == Uw ? void 0 : Uw.merge) && null !== (Dw = this._prop("$feature_flag_payloads")) && void 0 !== Dw ? Dw : {},
          pw = nD(nD({}, uw), ww),
          ow = nD(nD({}, jw), Pw),
          Lw = {};
        for (const [Kw, tw] of Object.entries(pw)) Lw[Kw] = {
          key: Kw,
          enabled: hu(tw),
          variant: Eu(tw),
          reason: void 0,
          metadata: dU(null == ow ? void 0 : ow[Kw]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: ow[Kw]
          }
        };
        this._receivedFeatureFlags({
          flags: Lw
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ww = this._prop(ow),
          Pw = this._prop(nw),
          Uw = this._prop(sw);
        if (!Uw && !Pw) return ww || {};
        const Fw = yj({}, ww || {}),
          Dw = [...new Set([...Object.keys(Uw || {}), ...Object.keys(Pw || {})])];
        for (const pw of Dw) {
          var uw, jw;
          const ww = Fw[pw],
            Dw = null == Pw ? void 0 : Pw[pw],
            ow = dU(Dw) ? null !== (uw = null == ww ? void 0 : ww.enabled) && void 0 !== uw && uw : !!Dw,
            Lw = dU(Dw) ? null == ww ? void 0 : ww.variant : "string" == typeof Dw ? Dw : void 0,
            Kw = null == Uw ? void 0 : Uw[pw],
            tw = nD(nD({}, ww), {}, {
              enabled: ow,
              variant: ow ? null != Lw ? Lw : null == ww ? void 0 : ww.variant : void 0
            });
          ow !== (null == ww ? void 0 : ww.enabled) && (tw.original_enabled = null == ww ? void 0 : ww.enabled), Lw !== (null == ww ? void 0 : ww.variant) && (tw.original_variant = null == ww ? void 0 : ww.variant), Kw && (tw.metadata = nD(nD({}, null == ww ? void 0 : ww.metadata), {}, {
            payload: Kw,
            original_payload: null == ww || null === (jw = ww.metadata) || void 0 === jw ? void 0 : jw.payload
          })), Fw[pw] = tw
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ww,
          overriddenPayloads: Uw,
          finalDetails: Fw
        }), this._override_warning = !0), Fw
      }
      getAllFeatureFlags() {
        const ww = this.getFlagVariants(),
          Pw = this.getFlagPayloads();
        return Object.keys(ww).map((Uw => {
          const Fw = ww[Uw];
          return {
            key: Uw,
            enabled: hu(Fw),
            variant: Eu(Fw),
            payload: Qu(Pw[Uw])
          }
        }))
      }
      getFlagVariants() {
        const ww = this._prop(Qw),
          Pw = this._prop(nw);
        if (!Pw) return ww || {};
        const Uw = yj({}, ww || {}),
          Fw = Object.keys(Pw);
        for (let Dw = 0; Fw.length > Dw; Dw++) Uw[Fw[Dw]] = Pw[Fw[Dw]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ww,
          overriddenFlags: Pw,
          finalFlags: Uw
        }), this._override_warning = !0), Uw
      }
      getFlagPayloads() {
        const ww = this._prop(Ww),
          Pw = this._prop(sw);
        if (!Pw) return ww || {};
        const Uw = yj({}, ww || {}),
          Fw = Object.keys(Pw);
        for (let Dw = 0; Fw.length > Dw; Dw++) Uw[Fw[Dw]] = Pw[Fw[Dw]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ww,
          overriddenPayloads: Pw,
          finalPayloads: Uw
        }), this._override_warning = !0), Uw
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ww => {
          try {
            ww()
          } catch (ww) {
            this._logger.error("Error while running feature flags reloading callback", ww)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ww => {
          this._pendingReloads.add(ww), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ww, Pw) {
        ww.forEach((ww => ww({
          status: Pw
        }))), ww.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ww) {
        return this._reloadingHandlers.push(ww), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Pw => Pw !== ww))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ww) {
        this.$anon_distinct_id = ww
      }
      setReloadingPaused(ww) {
        this._reloadingDisabled = ww
      }
      resetFlagCallReported() {
        this._remove(Zw)
      }
      _callFlagsEndpoint(ww) {
        var Pw;
        this._clearDebouncer();
        const Uw = this._client;
        if (!Uw || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Fw = {
          token: Uw.projectToken,
          distinct_id: Uw.distinctId,
          groups: Uw.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: nD(nD(nD({}, Uw.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Uw.library.name,
            $lib_version: Uw.library.version
          }),
          group_properties: this._prop(hw),
          timezone: ko()
        };
        dU(Uw.deviceId) || (Fw.$device_id = Uw.deviceId), ((null == ww ? void 0 : ww.disableFlags) || this._config.featureFlagsDisabled) && (Fw.disable_flags = !0);
        const Dw = this._getValidEvaluationEnvironments();
        Dw.length && (Fw.evaluation_contexts = Dw);
        const uw = this._getValidFlagKeys();
        dU(uw) || (Fw.flag_keys = uw);
        const jw = this._config.onlyEvaluateSurveyFeatureFlags,
          pw = "/flags/?v=2" + (jw ? "&only_evaluate_survey_feature_flags=true" : ""),
          ow = this._requestGeneration,
          Kw = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Kw, this._requestInFlight = !0;
        const tw = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          ew = ww => {
            var Pw, Uw;
            const Dw = null !== (Pw = ww.json) && void 0 !== Pw ? Pw : {},
              uw = 200 !== ww.statusCode;
            if (this._requestInFlight = !1, ow !== this._requestGeneration) return void tw();
            if (this._trackStatusZeroReachability(ww.statusCode), uw || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Fw.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Kw, "skipped");
            this._flagsLoadedFromRemote = !uw;
            const pw = [];
            ww.error ? pw.push(ww.error instanceof Error && "AbortError" === ww.error.name ? "timeout" : ww.error instanceof Error ? Oe : "unknown_error") : 200 !== ww.statusCode && pw.push(`api_error_${ww.statusCode}`), Dw.errorsWhileComputingFlags && pw.push("errors_while_computing_flags");
            const ew = !!(null === (Uw = Dw.quotaLimited) || void 0 === Uw ? void 0 : Uw.includes("feature_flags"));
            ew && pw.push("quota_limited"), this._set({
              [Lw]: pw
            }), ew ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Fw.disable_flags || this._receivedFeatureFlags(Dw, uw, {
              partialResponse: jw
            }), this._settleReloads(Kw, Fw.disable_flags ? "skipped" : pw.length || !Dw.flags && !Dw.featureFlags ? "error" : "loaded"), tw()
          },
          Qw = ww => {
            this._requestInFlight = !1, ow === this._requestGeneration ? (this._set({
              [Lw]: [Oe]
            }), this._logger.error("Feature flag request failed", ww), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Kw, "error"), tw()) : tw()
          };
        let Ew = null !== (Pw = this._config.requestMaxRetries) && void 0 !== Pw ? Pw : 1;
        const Zw = () => Ew > 0 && ow === this._requestGeneration,
          gw = () => {
            if (ow !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Kw, "skipped"), void tw();
            try {
              Uw.sendRequest(pw, {
                target: "flags",
                method: "POST",
                body: Fw,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ww => {
                if ((ww => ye.includes(ww.statusCode) || (ww => 0 === ww.statusCode && ww.error instanceof Error && "AbortError" === ww.error.name)(ww))(ww) && Zw()) return Ew--, void setTimeout(gw, 500);
                ew(ww)
              })).catch(Qw)
            } catch (ww) {
              Qw(ww)
            }
          };
        gw()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Go(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ww) {
        this._consecutiveStatusZeroFailures = vo(ww, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Uw;
        if (Pw.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ww + Ce);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Fw = this.getFeatureFlagResult(ww, Pw);
        return null !== (Uw = null == Fw ? void 0 : Fw.variant) && void 0 !== Uw ? Uw : null == Fw ? void 0 : Fw.enabled
      }
      getFeatureFlagDetails(ww) {
        return this.getFlagsWithDetails()[ww]
      }
      getFeatureFlagPayload(ww) {
        const Pw = this.getFeatureFlagResult(ww, {
          send_event: !1
        });
        return null == Pw ? void 0 : Pw.payload
      }
      getFeatureFlagResult(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Pw.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ww + Ce);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Uw = this.getFlagVariants(),
          Fw = ww in Uw,
          Dw = Uw[ww],
          uw = this.getFlagPayloads()[ww],
          jw = String(Dw),
          pw = this._prop("$feature_flag_request_id") || void 0,
          ow = this._prop("$feature_flag_evaluated_at") || void 0;
        let Lw, Kw = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var tw;
          const ww = null === (tw = this._client) || void 0 === tw || null === (tw = tw.session) || void 0 === tw ? void 0 : tw.sessionId,
            Pw = this._prop(gw);
          ww && ww !== Pw && (Kw = {}, Lw = ww)
        }
        if (!Pw.send_event && "send_event" in Pw) Lw && this._set({
          [Zw]: Kw,
          [gw]: Lw
        });
        else if (ww in Kw && Kw[ww].includes(jw)) Lw && this._set({
          [Zw]: Kw,
          [gw]: Lw
        });
        else {
          var ew, Qw, hw, Ew, Ww, nw, sw, aw, Aw, lw, dw, Hw, qw;
          sU(Kw[ww]) ? Kw[ww].push(jw) : Kw[ww] = [jw], this._set(nD({
            [Zw]: Kw
          }, Lw ? {
            [gw]: Lw
          } : {}));
          const Pw = this.getFeatureFlagDetails(ww),
            Uw = [...null !== (ew = this._prop("$feature_flag_errors")) && void 0 !== ew ? ew : []];
          dU(Dw) && Uw.push("flag_missing");
          const Fw = {
            $feature_flag: ww,
            $feature_flag_response: Dw,
            $feature_flag_payload: null != uw ? uw : null,
            $feature_flag_request_id: pw,
            $feature_flag_evaluated_at: ow,
            $feature_flag_bootstrapped_response: null !== (Qw = null === (hw = this._config.bootstrap) || void 0 === hw || null === (hw = hw.featureFlags) || void 0 === hw ? void 0 : hw[ww]) && void 0 !== Qw ? Qw : null,
            $feature_flag_bootstrapped_payload: null !== (Ew = null === (Ww = this._config.bootstrap) || void 0 === Ww || null === (Ww = Ww.featureFlagPayloads) || void 0 === Ww ? void 0 : Ww[ww]) && void 0 !== Ew ? Ew : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          dU(null == Pw || null === (nw = Pw.metadata) || void 0 === nw ? void 0 : nw.has_experiment) || (Fw.$feature_flag_has_experiment = Pw.metadata.has_experiment), dU(null == Pw || null === (sw = Pw.metadata) || void 0 === sw ? void 0 : sw.version) || (Fw.$feature_flag_version = Pw.metadata.version);
          const tw = null !== (aw = null == Pw || null === (Aw = Pw.reason) || void 0 === Aw ? void 0 : Aw.description) && void 0 !== aw ? aw : null == Pw || null === (lw = Pw.reason) || void 0 === lw ? void 0 : lw.code;
          tw && (Fw.$feature_flag_reason = tw), (null == Pw || null === (dw = Pw.metadata) || void 0 === dw ? void 0 : dw.id) && (Fw.$feature_flag_id = Pw.metadata.id), dU(null == Pw ? void 0 : Pw.original_variant) && dU(null == Pw ? void 0 : Pw.original_enabled) || (Fw.$feature_flag_original_response = dU(Pw.original_variant) ? Pw.original_enabled : Pw.original_variant), (null == Pw || null === (Hw = Pw.metadata) || void 0 === Hw ? void 0 : Hw.original_payload) && (Fw.$feature_flag_original_payload = null == Pw || null === (qw = Pw.metadata) || void 0 === qw ? void 0 : qw.original_payload), Uw.length && (Fw.$feature_flag_error = Uw.join(",")), this._captureFeatureFlagCalled(Fw)
        }
        return Fw ? {
          key: ww,
          enabled: !!Dw,
          variant: "string" == typeof Dw ? Dw : void 0,
          payload: Qu(uw)
        } : void 0
      }
      _captureFeatureFlagCalled(ww) {
        try {
          var Pw;
          null === (Pw = this._client) || void 0 === Pw || Pw.capture("$feature_flag_called", ww)
        } catch (ww) {
          this._logger.error("Failed to capture feature flag call", ww)
        }
      }
      getRemoteConfigPayload(ww, Pw) {
        this._getRemoteConfigPayload(ww, Pw)
      }
      _getRemoteConfigPayload(ww, Pw) {
        var Uw = this;
        return cU((function*() {
          const Fw = Uw._client;
          if (!Fw) return;
          const Dw = {
              distinct_id: Fw.distinctId,
              token: Fw.projectToken,
              person_properties: {
                $lib: Fw.library.name,
                $lib_version: Fw.library.version
              }
            },
            uw = Uw._getValidEvaluationEnvironments();
          uw.length && (Dw.evaluation_contexts = uw);
          const jw = Uw._getValidFlagKeys();
          let pw;
          dU(jw) || (Dw.flag_keys = jw);
          try {
            var ow;
            const Pw = null === (ow = (yield Fw.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Dw,
              compression: Uw._config.compression,
              sentAt: "body",
              timeoutMs: Uw._config.requestTimeoutMs
            })).json) || void 0 === ow ? void 0 : ow.featureFlagPayloads;
            pw = (null == Pw ? void 0 : Pw[ww]) || void 0
          } catch (ww) {
            return void Uw._logger.error("Remote config feature flag request failed", ww)
          }
          try {
            Pw(pw)
          } catch (ww) {
            Uw._logger.error("Remote config feature flag callback failed", ww)
          }
        }))()
      }
      isFeatureEnabled(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Pw.fresh && !this._flagsLoadedFromRemote) return Pw.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ww + Ce), Pw.defaultValue;
        const Uw = this.getFeatureFlag(ww, Pw);
        return dU(Uw) ? Pw.defaultValue : !!Uw
      }
      addFeatureFlagsHandler(ww) {
        this.featureFlagEventHandlers.push(ww)
      }
      removeFeatureFlagsHandler(ww) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Pw => Pw !== ww))
      }
      receivedFeatureFlags(ww, Pw, Uw) {
        this._receivedFeatureFlags(ww, Pw, Uw)
      }
      _receivedFeatureFlags(ww, Pw, Uw) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Fw = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Dw = arguments.length > 4 ? arguments[4] : void 0,
            uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ge;
          const jw = ((ww, Pw) => {
              const Uw = ww.flags;
              if (Uw) {
                const Pw = Object.fromEntries(Object.keys(Uw).map((ww => {
                    var Pw;
                    return [ww, null !== (Pw = Uw[ww].variant) && void 0 !== Pw ? Pw : Uw[ww].enabled]
                  }))),
                  Fw = Object.fromEntries(Object.keys(Uw).filter((ww => Uw[ww].enabled)).filter((ww => {
                    var Pw;
                    return !dU(null === (Pw = Uw[ww].metadata) || void 0 === Pw ? void 0 : Pw.payload)
                  })).map((ww => {
                    var Pw;
                    return [ww, null === (Pw = Uw[ww].metadata) || void 0 === Pw ? void 0 : Pw.payload]
                  })));
                return nD(nD({}, ww), {}, {
                  featureFlags: Pw,
                  featureFlagPayloads: Fw
                })
              }
              return ww.featureFlags && Pw.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ww
            })(ww, uw),
            Lw = jw.flags,
            hw = jw.featureFlags,
            Ew = jw.featureFlagPayloads;
          if (!hw) return;
          const Zw = ww.requestId,
            gw = ww.evaluatedAt;
          if (sU(hw)) {
            uw.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ww = {};
            if (hw)
              for (let Pw = 0; hw.length > Pw; Pw++) ww[hw[Pw]] = !0;
            return {
              [pw]: hw,
              [Qw]: ww,
              [ew]: !1
            }
          }
          let nw = hw,
            sw = Ew,
            aw = Lw;
          if (null == Dw ? void 0 : Dw.partialResponse) {
            const ww = Object.keys(nw),
              Dw = sw || {};
            nw = nD(nD({}, Pw), nw), sw = nD(nD({}, Uw), Dw), ww.forEach((ww => {
              ww in Dw || null == sw || delete sw[ww]
            })), aw = nD(nD({}, Fw), aw)
          } else if (ww.errorsWhileComputingFlags)
            if (Lw) {
              const ww = new Set(Object.keys(Lw).filter((ww => {
                var Pw;
                return !(null === (Pw = Lw[ww]) || void 0 === Pw ? void 0 : Pw.failed)
              })));
              nw = nD(nD({}, Pw), Object.fromEntries(Object.entries(nw).filter((Pw => {
                let [Uw] = Pw;
                return ww.has(Uw)
              }))));
              const Dw = Object.fromEntries(Object.entries(sw || {}).filter((Pw => {
                let [Uw] = Pw;
                return ww.has(Uw)
              })));
              sw = nD(nD({}, Uw), Dw), ww.forEach((ww => {
                ww in Dw || null == sw || delete sw[ww]
              })), aw = nD(nD({}, Fw), Object.fromEntries(Object.entries(aw || {}).filter((Pw => {
                let [Uw] = Pw;
                return ww.has(Uw)
              }))))
            } else nw = nD(nD({}, Pw), nw), sw = nD(nD({}, Uw), sw), aw = nD(nD({}, Fw), aw);
          return nD(nD({
            [pw]: Object.keys(Te(nw)),
            [Qw]: nw || {},
            [Ww]: sw || {},
            [ow]: aw || {},
            [ew]: !0 === ww.minimalFlagCalledEvents
          }, Zw ? {
            [tw]: Zw
          } : {}), gw ? {
            [Kw]: gw
          } : {})
        }(ww, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Uw, this._logger);
        if (Fw)
          if (!1 === (null == Uw ? void 0 : Uw.persist)) {
            const ww = !dU(this._client.kv.get(Qw));
            this._bootstrapState = Fw, ww || this._set(Fw)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Fw, ww, !!(null == Uw ? void 0 : Uw.partialResponse)), this._set(Fw);
        else Pw && this._fallBackToPersistedFlags();
        Pw || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Pw)
      }
      override(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ww,
          suppressWarning: Pw
        })
      }
      overrideFeatureFlags(ww) {
        this._overrideFeatureFlags(ww)
      }
      _overrideFeatureFlags(ww) {
        if (this._client) {
          if (!1 === ww) return this._remove([nw, sw]), this._fireFeatureFlagsCallbacks(), void ve.info("All overrides cleared");
          if (sU(ww)) return this._set({
            [nw]: ce(ww)
          }), this._fireFeatureFlagsCallbacks(), void ve.info("Flag overrides set", {
            flags: ww
          });
          if (ww && "object" == typeof ww && ("flags" in ww || "payloads" in ww)) {
            var Pw;
            const Uw = ww;
            this._override_warning = Boolean(null !== (Pw = Uw.suppressWarning) && void 0 !== Pw && Pw);
            const Fw = {},
              Dw = Uw.flags,
              uw = Uw.payloads;
            return Dw && (Fw[nw] = sU(Dw) ? ce(Dw) : Dw), uw && (Fw[sw] = uw), Object.keys(Fw).length && this._set(Fw), !1 === Dw && !1 === uw ? this._remove([nw, sw]) : !1 === Dw ? this._remove(nw) : !1 === uw && this._remove(sw), this._fireFeatureFlagsCallbacks(), !1 === Dw ? ve.info("Flag overrides cleared") : Dw && ve.info("Flag overrides set", {
              flags: Dw
            }), void(!1 === uw ? ve.info("Payload overrides cleared") : uw && ve.info("Payload overrides set", {
              payloads: uw
            }))
          }
          if (ww && "object" == typeof ww) return this._set({
            [nw]: ww
          }), this._fireFeatureFlagsCallbacks(), void ve.info("Flag overrides set", {
            flags: ww
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ww
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ww) {
        if (this.addFeatureFlagsHandler(ww), this._hasLoadedFlags) {
          const {
            flags: Pw,
            flagVariants: Uw
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ww(Pw, Uw)
          } catch (ww) {
            this._logger.error("Error while running feature flags callback", ww)
          }
        }
        return () => this.removeFeatureFlagsHandler(ww)
      }
      updateEarlyAccessFeatureEnrollment(ww, Pw, Uw) {
        var Fw;
        const Dw = (this._prop("$early_access_features") || []).find((Pw => Pw.flagKey === ww)),
          uw = {
            [`$feature_enrollment/${ww}`]: Pw
          },
          jw = {
            $feature_flag: ww,
            $feature_enrollment: Pw,
            $set: uw
          };
        Dw && (jw.$early_access_feature_name = Dw.name), Uw && (jw.$feature_enrollment_stage = Uw);
        const ow = nD(nD({}, this.getFlagVariants()), {}, {
          [ww]: Pw
        });
        null === (Fw = this._crossTabPersistence) || void 0 === Fw || Fw.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ww],
          $enabled_feature_flags: [ww],
          $stored_person_properties: Object.keys(uw)
        }), this._set({
          [pw]: Object.keys(Te(ow)),
          [Qw]: ow,
          [Ew]: nD(nD({}, this._prop("$stored_person_properties") || {}), uw)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Lw;
          null === (Lw = this._client) || void 0 === Lw || Lw.capture("$feature_enrollment_update", jw)
        } catch (ww) {
          this._logger.error("Failed to capture early access feature enrollment", ww)
        }
      }
      getEarlyAccessFeatures(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        const Fw = this._prop(jw);
        !Fw || Pw ? this._getEarlyAccessFeatures(ww, Uw) : ww(Fw)
      }
      _getEarlyAccessFeatures(ww, Pw) {
        var Uw = this;
        return cU((function*() {
          const Fw = Uw._client;
          if (!Fw) return;
          const Dw = Pw ? `&${Pw.map((ww=>`stage=${ww}`)).join("&")}` : "";
          let uw;
          try {
            const ww = yield Fw.sendRequest(`/api/early_access_features/?token=${Fw.projectToken}${Dw}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ww.json) return;
            uw = ww.json.earlyAccessFeatures, Uw._set({
              [jw]: uw
            })
          } catch (ww) {
            return void Uw._logger.error("Early access feature request failed", ww)
          }
          try {
            ww(uw)
          } catch (ww) {
            Uw._logger.error("Early access feature callback failed", ww)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ww = this.getFlags(),
          Pw = this.getFlagVariants();
        return {
          flags: ww.filter((ww => Pw[ww])),
          flagVariants: Object.keys(Pw).filter((ww => Pw[ww])).reduce(((ww, Uw) => (ww[Uw] = Pw[Uw], ww)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ww) {
        this._rebuildEventProperties();
        const {
          flags: Pw,
          flagVariants: Uw
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Fw => {
          try {
            Fw(Pw, Uw, {
              errorsLoading: ww
            })
          } catch (ww) {
            this._logger.error("Error while running feature flags callback", ww)
          }
        }))
      }
      setPersonPropertiesForFlags(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ww, Pw)
      }
      _setPersonPropertiesForFlags(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Uw = this._prop("$stored_person_properties") || {},
          Fw = (null == ww ? void 0 : ww.$set) || ((null == ww ? void 0 : ww.$set_once) ? {} : ww),
          Dw = null == ww ? void 0 : ww.$set_once,
          uw = {};
        if (Dw)
          for (const jw in Dw)({}).hasOwnProperty.call(Dw, jw) && (jw in Uw || (uw[jw] = Dw[jw]));
        this._set({
          [Ew]: nD(nD(nD({}, Uw), uw), Fw)
        }), Pw && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Uw = nD({}, this._prop("$stored_person_properties") || {});
        ww.forEach((ww => {
          delete Uw[ww]
        })), this._set({
          [Ew]: Uw
        }), Pw && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Ew), ww && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Uw = this._prop("$stored_group_properties") || {},
          Fw = nD({}, Uw);
        for (const Dw of Object.keys(ww)) Fw[Dw] = nD(nD({}, Uw[Dw]), ww[Dw]);
        this._set({
          [hw]: Fw
        }), Pw && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ww) {
        if (ww) {
          const Pw = this._prop("$stored_group_properties") || {};
          this._set({
            [hw]: nD(nD({}, Pw), {}, {
              [ww]: {}
            })
          })
        } else this._remove(hw)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "bP"), this._settleReloads(this._activeReloads, "bP"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Ve = Gj("[FeatureFlags]");
    var re = class {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ww, Pw)
      }
      update(ww, Pw) {
        this._snapshot = ((ww, Pw) => {
          var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
          return {
            bootstrap: {
              featureFlags: null !== (Uw = null === (Fw = ww.bootstrap) || void 0 === Fw ? void 0 : Fw.featureFlags) && void 0 !== Uw ? Uw : void 0,
              featureFlagPayloads: null !== (Dw = null === (uw = ww.bootstrap) || void 0 === uw ? void 0 : uw.featureFlagPayloads) && void 0 !== Dw ? Dw : void 0
            },
            remoteRequestsDisabled: Pw,
            featureFlagsDisabled: !!ww.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ww.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ww.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ww.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (jw = ww.remote_config_refresh_interval_ms) && void 0 !== jw ? jw : 3e5,
            idleRefreshBackoff: dU(ww.remote_config_refresh_interval_ms),
            requestTimeoutMs: ww.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (pw = ww.feature_flag_request_max_retries) && void 0 !== pw ? pw : 1),
            compression: ww.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (ow = null !== (Lw = ww.evaluation_contexts) && void 0 !== Lw ? Lw : ww.evaluation_environments) && void 0 !== ow ? ow : [],
            flagKeys: sU(ww.flag_keys) ? ww.flag_keys : void 0
          }
        })(ww, Pw), !ww.evaluation_environments || ww.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Ve.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), dU(ww.flag_keys) || sU(ww.flag_keys) || Ve.error("Invalid flag_keys found:", ww.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ie = ww => xU(ww) && ("RangeError" === ww.name && 0 === ww.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ww.name && "too much recursion" === ww.message),
      Xe = Gj("[Error tracking]"),
      Ne = "webkit-masked-url:",
      be = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      wQ = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Ne],
      PQ = ["__firefox__", "__gCrWeb"],
      UQ = "Refusing to render web experiment since the viewer is a likely bot",
      FQ = {
        icontains: (ww, Pw) => Pw.toLowerCase().indexOf(ww.toLowerCase()) > -1,
        not_icontains: (ww, Pw) => -1 === Pw.toLowerCase().indexOf(ww.toLowerCase()),
        regex: (ww, Pw) => Ft(Pw, ww),
        not_regex: (ww, Pw) => !Ft(Pw, ww),
        exact: (ww, Pw) => Pw === ww,
        is_not: (ww, Pw) => Pw !== ww
      },
      DQ = Gj("[Conversations]"),
      uQ = "Conversations not available yet.";

    function jQ(ww, Pw) {
      var Uw, Fw, Dw, uw, jw, pw, ow;
      const Lw = null !== (Uw = null == ww ? void 0 : ww.flushIntervalMs) && void 0 !== Uw ? Uw : 3e3,
        Kw = null !== (Fw = null == ww ? void 0 : ww.maxBufferSize) && void 0 !== Fw ? Fw : 100,
        tw = (null == Pw ? void 0 : Pw.consoleCapture) ? void 0 : null !== (Dw = null == ww ? void 0 : ww.maxLogsPerInterval) && void 0 !== Dw ? Dw : 1e3,
        ew = dU(tw) ? Math.max(Kw, 2048) : Math.max(Kw, tw),
        Qw = nD(nD({}, function() {
          let ww = "",
            Pw = "";
          try {
            var Uw;
            const Fw = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Dw = null == Fw || null === (Uw = Fw.navigator) || void 0 === Uw ? void 0 : Uw.userAgent;
            Dw && ([ww, Pw] = XF(Dw))
          } catch (ww) {}
          return function(ww, Pw) {
            const Uw = function(ww) {
              if (ww) return {}.hasOwnProperty.call(sj, ww) ? sj[ww] : ww
            }(ww);
            return nD(nD({}, Uw ? {
              "os.name": Uw
            } : {}), Pw ? {
              "os.version": Pw
            } : {})
          }(ww, Pw)
        }()), null == ww ? void 0 : ww.resourceAttributes);
      return {
        serviceName: null !== (uw = null !== (jw = null == Qw ? void 0 : Qw["service.name"]) && void 0 !== jw ? jw : null == ww ? void 0 : ww.serviceName) && void 0 !== uw ? uw : null == Pw ? void 0 : Pw.serviceNameDefault,
        serviceVersion: null !== (pw = null == Qw ? void 0 : Qw["service.version"]) && void 0 !== pw ? pw : null == ww ? void 0 : ww.serviceVersion,
        environment: null !== (ow = null == Qw ? void 0 : Qw["deployment.environment"]) && void 0 !== ow ? ow : null == ww ? void 0 : ww.environment,
        resourceAttributes: Qw,
        beforeSend: null == ww ? void 0 : ww.beforeSend,
        flushIntervalMs: Lw,
        maxBufferSize: Kw,
        maxQueueSize: ew,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Lw,
        maxLogsPerInterval: tw,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const pQ = ["debug", "log", "warn", "error", "info"],
      oQ = ww => {
        for (; null == ww ? void 0 : ww.__rrweb_original__;) ww = ww.__rrweb_original__;
        return ww
      },
      LQ = "console",
      KQ = "__posthogHandledLogsRequestError",
      tQ = (ww, Pw) => {
        const Uw = ww instanceof Error ? ww : new Error(Pw);
        return Uw[KQ] = !0, Uw
      },
      eQ = ww => !!ww && "object" == typeof ww && !0 === ww[KQ];
    var QQ = class {
      get _coreLogger() {
        var ww = this;
        return nD(nD({}, this._logger), {}, {
          error: function() {
            for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
            Uw.some(eQ) || ww._logger.error(...Uw)
          }
        })
      }
      constructor(ww, Pw) {
        var Uw;
        this._configSource = ww, this._getSdkContext = Pw, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Gj("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ww, Pw;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ww = this._core) || void 0 === ww || ww.onReconnect(), null === (Pw = this._consoleCore) || void 0 === Pw || Pw.onReconnect())
        }, this._isLogsEnabled = !!(null === (Uw = ww.get()) || void 0 === Uw ? void 0 : Uw.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Fw) {
            this._window = void 0
          }
          this._window && (rj(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ww, Pw, Uw, Fw) {
        this._listenForReconnect();
        const Dw = jQ(this._configSource.get(), Uw);
        return [new Bj(this._createHost(ww, Pw), Dw, this._coreLogger, (() => this._getSdkContext()), (ww => ww()), void 0, Fw), Dw]
      }
      _getCore() {
        const ww = this._configSource.get();
        var Pw;
        return this._core && this._resolvedFrom === ww || (null === (Pw = this._core) || void 0 === Pw || Pw.reset(), this._resolvedFrom = ww, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ww => {
          this._queue = ww
        }))), this._core
      }
      _getConsoleCore() {
        const ww = this._configSource.get();
        var Pw;
        return this._consoleCore && this._consoleResolvedFrom === ww || (null === (Pw = this._consoleCore) || void 0 === Pw || Pw.reset(), this._consoleResolvedFrom = ww, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ww => {
          this._consoleQueue = ww
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, LQ)), this._consoleCore
      }
      setup(ww) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ww, this._logger = ww.logger.createLogger("[logs]"), de(ww.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ww)
        }))
      }
      _finishSetup(ww) {
        var Pw;
        this._listenForReconnect(), (null === (Pw = this._configSource.get()) || void 0 === Pw ? void 0 : Pw.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ww.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Uw = !1;
        const Fw = ww.onRemoteConfig((ww => {
          var Pw;
          Uw = ww.ok && !0 === (null === (Pw = ww.config.logs) || void 0 === Pw ? void 0 : Pw.captureConsoleLogs), this.onRemoteConfig(ww)
        }));
        this._disposed ? Fw.dispose() : (this._remoteConfigSubscription = Fw, Uw || this.loadIfEnabled())
      }
      dispose() {
        var ww, Pw, Uw, Fw, Dw, uw, jw;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ww = this._remoteConfigSubscription) || void 0 === ww || ww.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Pw = this._window) || void 0 === Pw || Pw.removeEventListener("online", this._onReconnect), null === (Uw = this._consoleLogsDispose) || void 0 === Uw || Uw.call(this), this._consoleLogsDispose = void 0, null === (Fw = this._core) || void 0 === Fw || Fw.clearQueue(), null === (Dw = this._consoleCore) || void 0 === Dw || Dw.clearQueue(), null === (uw = this._core) || void 0 === uw || uw.reset(), null === (jw = this._consoleCore) || void 0 === jw || jw.reset())
      }
      onRemoteConfig(ww) {
        var Pw, Uw;
        if (this._disposed) return;
        const Fw = ww.ok ? null === (Pw = ww.config.logs) || void 0 === Pw ? void 0 : Pw.captureConsoleLogs : void 0;
        mU(Fw) ? this._stopRecorderStartedByPersistedHint() : (null === (Uw = this._client) || void 0 === Uw || Uw.kv.set(this._configSource.captureHintKey, !!Fw), Fw ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ww, Pw, Uw, Fw;
        this._stopConsoleRecorder(), null === (ww = this._core) || void 0 === ww || ww.clearQueue(), this._queue = [], null === (Pw = this._core) || void 0 === Pw || Pw.reset(), null === (Uw = this._consoleCore) || void 0 === Uw || Uw.clearQueue(), this._consoleQueue = [], null === (Fw = this._consoleCore) || void 0 === Fw || Fw.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ww) {
        !this._disposed && this._client && this._getCore().captureLog(ww)
      }
      captureConsoleLog(ww) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ww)
      }
      captureBufferedConsoleLog(ww, Pw, Uw) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ww, {
          context: Pw,
          occurredAtMs: Uw
        })
      }
      _onOptOut() {
        var ww;
        this._stopConsoleRecorder(), null === (ww = this._consoleCore) || void 0 === ww || ww.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ww, Pw = this;
        if (this._isRecordingConsole || !(null === (ww = this._window) || void 0 === ww ? void 0 : ww.console)) return;
        const Uw = jQ(this._configSource.get()).maxBufferSize;
        let Fw = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Fw = !1
        }));
        for (const Dw of pQ) {
          let uw;
          try {
            uw = oQ(this._window.console[Dw])
          } catch (ww) {
            continue
          }
          uw && this._consoleRecorderUnpatchers.push(je(this._window.console, Dw, (ww => {
            const jw = function() {
              for (var uw = arguments.length, jw = new Array(uw), pw = 0; pw < uw; pw++) jw[pw] = arguments[pw];
              try {
                Fw && Pw._recordConsoleEntry(Dw, jw, Uw)
              } catch (Dw) {}
              return ww.apply(Pw._window.console, jw)
            };
            return jw.__rrweb_original__ = uw, jw
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ww, Pw, Uw) {
        var Fw;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Pw.length)
          if (null === (Fw = this._client) || void 0 === Fw ? void 0 : Fw.canCapture) {
            if (Uw > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ww,
                  args: Pw,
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
          for (const ww of this._consoleRecorderUnpatchers) ww();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ww = this._consoleBuffer;
        return this._stopConsoleRecorder(), ww
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ww, Pw) => this.captureLog({
            body: ww,
            level: "trace",
            attributes: Pw
          }),
          debug: (ww, Pw) => this.captureLog({
            body: ww,
            level: "debug",
            attributes: Pw
          }),
          info: (ww, Pw) => this.captureLog({
            body: ww,
            level: "info",
            attributes: Pw
          }),
          warn: (ww, Pw) => this.captureLog({
            body: ww,
            level: "warn",
            attributes: Pw
          }),
          error: (ww, Pw) => this.captureLog({
            body: ww,
            level: "error",
            attributes: Pw
          }),
          fatal: (ww, Pw) => this.captureLog({
            body: ww,
            level: "fatal",
            attributes: Pw
          })
        }), this._capture_logger
      }
      flushLogs(ww) {
        this._client && (ww ? this._flushViaTransport(ww) : (this._core && this._core.flush().catch((ww => this._logFlushError(ww))), this._consoleCore && this._consoleCore.flush().catch((ww => this._logFlushError(ww)))))
      }
      flush() {
        var ww = this;
        return cU((function*() {
          var Pw, Uw;
          const Fw = null === (Pw = ww._core) || void 0 === Pw ? void 0 : Pw.flush().catch((Pw => ww._logFlushError(Pw))),
            Dw = null === (Uw = ww._consoleCore) || void 0 === Uw ? void 0 : Uw.flush().catch((Pw => ww._logFlushError(Pw)));
          yield Fw, yield Dw
        }))()
      }
      _logFlushError(ww) {
        eQ(ww) || this._logger.error("PostHog logs flush failed:", ww)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ww = this._getConsoleLoader();
        if (ww) {
          this._isLoading = !0;
          try {
            ww(((ww, Pw) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ww || !Pw) this._logger.error("Could not load logs script", ww), this._stopConsoleRecorder();
                else {
                  const ww = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Pw.initialize(this._client), this._isLoaded = !0, ww.length > 0 && Pw.replay(this._client, ww)
                }
            }))
          } catch (ww) {
            throw this._isLoading = !1, ww
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ww, Pw) {
        const Uw = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Uw.canCapture
          },
          getPersistedProperty: Pw => Pw === LU.LogsQueue ? ww() : void 0,
          setPersistedProperty(ww, Uw) {
            ww === LU.LogsQueue && Pw(null != Uw ? Uw : [])
          },
          _sendLogsBatch: ww => this._sendLogsBatch(ww),
          getLibraryId: () => Uw.library.name,
          getLibraryVersion: () => Uw.library.version
        }
      }
      _sendLogsBatch(ww) {
        return new Promise((Pw => {
          if (Go(this._consecutiveStatusZeroFailures, 3)) return void Pw({
            kind: "fatal",
            error: tQ(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Uw = !1;
          const Fw = ww => {
              Uw || (Uw = !0, clearTimeout(Dw), Pw(ww))
            },
            Dw = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Fw({
                kind: "retry-later",
                error: tQ(void 0, "logs request timed out")
              })
            }), 9e4),
            uw = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ww,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ww => {
            var Pw;
            const Uw = ww.statusCode;
            this._trackEndpointReachability(Uw, uw), Uw >= 200 && 300 > Uw ? Fw({
              kind: "ok"
            }) : 413 === Uw ? Fw({
              kind: "too-large"
            }) : 0 !== Uw && 408 !== Uw && 429 !== Uw && 500 > Uw ? Fw({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Uw}`)
            }) : 0 === Uw ? (ww.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Fw({
              kind: "retry-later",
              error: tQ(ww.error, "logs request failed before receiving an HTTP response")
            })) : Fw({
              kind: "retry-later",
              error: null !== (Pw = ww.error) && void 0 !== Pw ? Pw : new Error(`logs request failed with status ${Uw}`)
            })
          }), (ww => {
            Fw({
              kind: "retry-later",
              error: ww
            })
          }))
        }))
      }
      _trackEndpointReachability(ww, Pw) {
        (0 !== ww || Pw) && (this._consecutiveStatusZeroFailures = vo(ww, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ww) {
        this._queue.length > 0 && this._drainQueueViaTransport(ww, this._queue, this._resolvedConfig, this._client.library.name, (ww => {
          this._queue = ww
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ww, this._consoleQueue, this._consoleResolvedConfig, LQ, (ww => {
          this._consoleQueue = ww
        }))
      }
      _drainQueueViaTransport(ww, Pw, Uw, Fw, Dw) {
        if (0 === Pw.length) return;
        const uw = Pw.map((ww => ww.record));
        Dw([]);
        const jw = qj(uw, Hj(Uw, this._client.library.name, this._client.library.version), Fw, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: jw,
          compression: "best-available",
          transport: ww,
          timeoutMs: 6e4
        }).catch((ww => this._logFlushError(ww)))
      }
    };
    const hQ = Gj("[NetworkMetrics]"),
      EQ = () => {
        var ww;
        return (null == XP || null === (ww = XP.performance) || void 0 === ww ? void 0 : ww.now) ? XP.performance.now() : Date.now()
      },
      ZQ = {
        "http:": 80,
        "https:": 443
      },
      gQ = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      WQ = (ww, Pw) => {
        var Uw;
        const Fw = String(Pw);
        return {
          method: String(ww).toUpperCase(),
          url: (null === (Uw = yo(Fw)) || void 0 === Uw ? void 0 : Uw.href) || Fw
        }
      },
      nQ = function(ww, Pw, Uw, Fw, Dw, uw) {
        let jw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var pw, ow;
          const Lw = Dw();
          if (!Lw) return;
          const Kw = Uw || void 0,
            tw = EQ() - Fw,
            ew = yo(Pw.url);
          if (ew && "http:" !== ew.protocol && "https:" !== ew.protocol) return;
          const Qw = {
              url: (null == ew ? void 0 : ew.href) || Pw.url,
              method: Pw.method
            },
            hw = aU(Lw.name) ? Lw.name(Qw) : HU(Lw.name) ? Lw.name : "http.client.request.duration";
          if (!hw) return;
          const Ew = jw && !Kw ? void 0 : ((ww, Pw) => ww ? 400 > ww ? void 0 : String(ww) : (null == Pw ? void 0 : Pw.name) || "_OTHER")(Kw, uw),
            Zw = nD(nD(nD(nD(nD({}, (ww => {
              const Pw = gQ.has(ww) ? ww : "_OTHER";
              return nD({
                "http.request.method": Pw
              }, "_OTHER" === Pw && ww !== Pw ? {
                "http.request.method_original": ww
              } : {})
            })(Qw.method)), ew ? (ww => {
              return {
                "server.address": ww.hostname.startsWith("[") && ww.hostname.endsWith("]") ? ww.hostname.slice(1, -1) : ww.hostname,
                "server.port": Number(ww.port) || ZQ[ww.protocol],
                "url.scheme": ww.protocol.slice(0, -1),
                "url.template": (Pw = ww.pathname, Pw.split("/").map((ww => (ww => /^\d+$/.test(ww) || ww.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ww))(ww) ? ":id" : ww)).join("/"))
              };
              var Pw
            })(ew) : {}), Kw ? {
              "http.response.status_code": Kw
            } : {}), Ew ? {
              "error.type": Ew
            } : {}), null === (pw = Lw.attributes) || void 0 === pw ? void 0 : pw.call(Lw, Qw, {
              status: Kw,
              durationMs: tw
            }));
          null === (ow = ww.metrics) || void 0 === ow || ow.histogram(hw, tw, {
            unit: "ms",
            attributes: Zw
          })
        } catch (ww) {
          hQ.error("Failed to record network metric", ww)
        }
      },
      sQ = () => {},
      aQ = (ww, Pw) => aU(null == XP ? void 0 : XP.fetch) ? je(XP, "fetch", (Uw => function() {
        for (var Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
        const jw = EQ(),
          pw = Uw.apply(this, Dw);
        if (!Pw()) return pw;
        try {
          var ow, Lw, Kw;
          const [Uw, Fw] = Dw, uw = WQ(null !== (ow = null !== (Lw = null == Fw ? void 0 : Fw.method) && void 0 !== Lw ? Lw : null == Uw ? void 0 : Uw.method) && void 0 !== ow ? ow : "GET", null !== (Kw = null == Uw ? void 0 : Uw.url) && void 0 !== Kw ? Kw : Uw);
          return pw.then((Uw => (nQ(ww, uw, null == Uw ? void 0 : Uw.status, jw, Pw, void 0, !0), Uw)), (Uw => {
            throw nQ(ww, uw, void 0, jw, Pw, Uw), Uw
          }))
        } catch (ww) {
          return hQ.error("Failed to observe fetch", ww), pw
        }
      })) : sQ,
      AQ = (ww, Pw) => {
        var Uw;
        const Fw = null == XP || null === (Uw = XP.XMLHttpRequest) || void 0 === Uw ? void 0 : Uw.prototype;
        if (!Fw) return sQ;
        const Dw = new WeakMap,
          uw = je(Fw, "open", (ww => function() {
            for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
            try {
              (() => aK.has(this))() || Dw.set(this, WQ(Uw[0], Uw[1]))
            } catch (ww) {
              hQ.error("Failed to observe XHR open", ww)
            }
            return ww.apply(this, Uw)
          })),
          jw = je(Fw, "send", (Uw => function() {
            let Fw;
            try {
              const Uw = Dw.get(this);
              if (Uw && Pw()) {
                const Dw = EQ();
                Fw = () => {
                  this.removeEventListener("loadend", Fw), nQ(ww, Uw, this.status, Dw, Pw)
                }, rj(this, "loadend", Fw)
              }
            } catch (ww) {
              hQ.error("Failed to observe XHR send", ww)
            }
            try {
              for (var uw = arguments.length, jw = new Array(uw), pw = 0; pw < uw; pw++) jw[pw] = arguments[pw];
              return Uw.apply(this, jw)
            } catch (ww) {
              throw Fw && this.removeEventListener("loadend", Fw), ww
            }
          }));
        return () => {
          uw(), jw()
        }
      },
      lQ = new WeakMap,
      dQ = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      HQ = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function qQ(ww) {
      if (ww) return !0 === ww ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ww.intent,
        model: !1 !== ww.model
      }
    }

    function MQ(ww, Pw) {
      return {}.hasOwnProperty.call(ww, Pw)
    }

    function mQ(ww, Pw) {
      const Uw = Object.create(ww);
      return Pw && Object.defineProperty(Uw, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Pw
      }), Uw
    }

    function fQ(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!HU(ww)) return;
      const Fw = ww.trim();
      return Fw ? (Uw ? function(ww, Pw) {
        return function(ww) {
          return ww.length >= 10240 && (mu.test(ww) || function(ww) {
            const Pw = zu.exec(ww);
            if (!Pw) return !1;
            let Uw;
            try {
              Uw = decodeURIComponent(ww.slice(Pw[0].length))
            } catch (ww) {
              return !1
            }
            return Yu.test(Uw.replace(/[\r\n]/g, ""))
          }(ww) || Bu.test(ww) && fu.test(ww))
        }(ww) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ww, Pw, Uw) {
          const Fw = 4 * Uw.maxStringLength;
          if (ww.length > Fw) {
            const Dw = Pw(ww.slice(0, function(ww, Pw) {
              let Uw = Pw;
              for (; Uw > 0 && !xu.test(ww[Uw - 1]);) Uw--;
              return Uw
            }(ww, Fw)));
            if (Dw.length >= 2 * Uw.maxStringLength) return Dw + Uw.truncationSuffix
          }
          return Pw(ww)
        }(ww, (ww => function(ww) {
          return oj(ww, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ww) {
          let Pw = ww.replace(cu, " ");
          return Pw = Pw.replace(Tu, Mu), Pw = Pw.replace(Ju, Mu), Pw = Pw.replace(Vu, `$1${Mu}`), Pw = Pw.replace(Iu, tj), Pw = Pw.replace(ru, Mu), Pw = Pw.replace(Nu, `$1${Mu}`), Pw = Pw.replace(bu, `$1${Mu}`), Pw
        }(Lj(ww)))), Pw)
      }(Fw, HQ) : Fw).slice(0, Pw) : void 0
    }

    function BQ(ww) {
      try {
        return AU(ww) && !0 === ww.isError
      } catch (ww) {
        return !1
      }
    }
    const zQ = {
        featureFlags: class extends Je {
          constructor(ww) {
            const Pw = new re(ww.config, ww._shouldDisableFlags());
            super(Pw), this.name = At, this._instance = ww, this._mutableConfigSource = Pw
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ww, Pw) {
            this._mutableConfigSource.update(ww, Pw), this._onConfigUpdated()
          }
        }
      },
      YQ = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ww;
            return !!(null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww ? void 0 : ww.isStarted)
          }
          get status() {
            var ww, Pw;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ww = null === (Pw = this._lazyLoadedSessionRecording) || void 0 === Pw ? void 0 : Pw.status) && void 0 !== ww ? ww : this._recordingStatus
          }
          constructor(ww) {
            if (this._instance = ww, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Qe, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ww, Pw;
                if (!(null == wU ? void 0 : wU.visibilityState) || "visible" === wU.visibilityState) return !0;
                const Uw = null == XP || null === (ww = XP.performance) || void 0 === ww || null === (Pw = ww.getEntriesByType) || void 0 === Pw ? void 0 : Pw.call(ww, "visibility-state");
                return !(null == Uw ? void 0 : Uw.length) || Uw.some((ww => "visible" === ww.name))
              })(), this._onVisibilityChange = () => {
                var ww, Pw;
                "visible" === (null == wU ? void 0 : wU.visibilityState) && (this._documentWasEverVisible = !0, null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || null === (Pw = ww.setDocumentWasEverVisible) || void 0 === Pw || Pw.call(ww, !0))
              }, !this._instance.sessionManager) throw Ee.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == wU ? void 0 : wU.addEventListener) && rj(wU, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ww = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Pw;
            this._sessionRecordingDisposed = !0, null == wU || null === (Pw = wU.removeEventListener) || void 0 === Pw || Pw.call(wU, "visibilitychange", this._onVisibilityChange), ww ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ww;
            const Pw = !!(null === (ww = this._instance.get_property("$session_recording_remote_config")) || void 0 === ww ? void 0 : ww.enabled),
              Uw = !this._config.disable_session_recording,
              Fw = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return XP && Pw && Uw && !Fw
          }
          startIfEnabledOrStop(ww) {
            var Pw;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Pw = this._lazyLoadedSessionRecording) || void 0 === Pw ? void 0 : Pw.isStarted)) return;
            const Uw = !dU(Object.assign) && !dU(Array.from);
            this._isRecordingEnabled && Uw ? (this._lazyLoadAndStart(ww), Ee.info("starting")) : (this._recordingStatus = Qe, this.stopRecording())
          }
          _lazyLoadAndStart(ww) {
            var Pw, Uw;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = he), (null == oU || null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw || null === (Pw = Pw.rrweb) || void 0 === Pw ? void 0 : Pw.record) && (null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw ? void 0 : Uw.initSessionRecording)) this._onScriptLoaded(ww);
              else {
                var Fw, Dw;
                const Pw = this._instance.sessionManager;
                null === (Fw = oU.__PosthogExtensions__) || void 0 === Fw || null === (Dw = Fw.loadExternalDependency) || void 0 === Dw || Dw.call(Fw, this._instance, this._scriptName, (Uw => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Pw) return Uw ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Ee.error("could not load recorder", Uw)) : void this._onScriptLoaded(ww);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ww, Pw;
            null === (ww = this._persistFlagsOnSessionListener) || void 0 === ww || ww.call(this), this._persistFlagsOnSessionListener = void 0, null === (Pw = this._lazyLoadedSessionRecording) || void 0 === Pw || Pw.stop()
          }
          _discardRecording() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Pw, Uw;
            null === (Pw = this._persistFlagsOnSessionListener) || void 0 === Pw || Pw.call(this), this._persistFlagsOnSessionListener = void 0, null === (Uw = this._lazyLoadedSessionRecording) || void 0 === Uw || Uw.discard({
              discardProducerEvents: ww
            })
          }
          _resetSampling() {
            var ww, Pw;
            null === (ww = this._persistence) || void 0 === ww || ww.unregister("$session_is_sampled"), null === (Pw = this._persistence) || void 0 === Pw || Pw.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ww, Pw) {
            if (mU(ww)) return null;
            const Uw = fU(ww) ? ww : parseFloat(ww);
            return "number" != typeof(Fw = Uw) || !Number.isFinite(Fw) || 0 > Fw || Fw > 1 ? (Ee.warn(`${Pw} must be between 0 and 1. Ignoring invalid value:`, ww), null) : Uw;
            var Fw
          }
          _persistRemoteConfig(ww) {
            if (this._persistence) {
              var Pw, Uw;
              const Fw = this._persistence,
                Dw = () => {
                  var Pw;
                  const Uw = !1 === ww.sessionRecording ? void 0 : ww.sessionRecording,
                    Dw = this._validateSampleRate(null === (Pw = this._config.session_recording) || void 0 === Pw ? void 0 : Pw.sampleRate, "session_recording.sampleRate"),
                    uw = this._validateSampleRate(null == Uw ? void 0 : Uw.sampleRate, "remote config sampleRate"),
                    jw = null != Dw ? Dw : uw;
                  mU(jw) && this._resetSampling();
                  const pw = null == Uw ? void 0 : Uw.minimumDurationMilliseconds;
                  Fw.register({
                    [Tw]: nD(nD({
                      cache_timestamp: Date.now(),
                      enabled: !!Uw
                    }, Uw), {}, {
                      networkPayloadCapture: nD({
                        capturePerformance: ww.capturePerformance
                      }, null == Uw ? void 0 : Uw.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Uw ? void 0 : Uw.recordCanvas,
                        fps: null == Uw ? void 0 : Uw.canvasFps,
                        quality: null == Uw ? void 0 : Uw.canvasQuality
                      },
                      sampleRate: jw,
                      minimumDurationMilliseconds: dU(pw) ? null : pw,
                      endpoint: null == Uw ? void 0 : Uw.endpoint,
                      triggerMatchType: null == Uw ? void 0 : Uw.triggerMatchType,
                      masking: null == Uw ? void 0 : Uw.masking,
                      urlTriggers: null == Uw ? void 0 : Uw.urlTriggers,
                      version: null == Uw ? void 0 : Uw.version,
                      triggerGroups: null == Uw ? void 0 : Uw.triggerGroups
                    })
                  })
                };
              Dw(), null === (Pw = this._persistFlagsOnSessionListener) || void 0 === Pw || Pw.call(this), this._persistFlagsOnSessionListener = null === (Uw = this._instance.sessionManager) || void 0 === Uw ? void 0 : Uw.onSessionId(Dw)
            }
          }
          onRemoteConfig(ww) {
            const Pw = ww.ok ? ww.config : void 0;
            return Pw && "sessionRecording" in Pw ? !1 === Pw.sessionRecording ? (this._persistRemoteConfig(Pw), void this._discardRecording()) : (this._persistRemoteConfig(Pw), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [zP]: !0
            }), Ee.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Uw;
            (null === (Uw = this._lazyLoadedSessionRecording) || void 0 === Uw ? void 0 : Uw.log) ? this._lazyLoadedSessionRecording.log(ww, Pw): Ee.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ww, Pw;
            const Uw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.persistence) || void 0 === ww ? void 0 : ww.get_property(Tw);
            return (null == Uw || null === (Pw = Uw.scriptConfig) || void 0 === Pw ? void 0 : Pw.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ww = this._instance.get_property(Tw);
            if (!ww) return !1;
            let Pw;
            try {
              Pw = "object" == typeof ww ? ww : JSON.parse(ww)
            } catch (ww) {
              return Ee.warn("persisted remote config for session recording is invalid and will be ignored", ww), !1
            }
            return !mU(Pw.cache_timestamp) && 36e5 >= Date.now() - Pw.cache_timestamp
          }
          _onScriptLoaded(ww) {
            var Pw, Uw, Fw;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw ? void 0 : Pw.initSessionRecording)) return Ee.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [BP]: !0
              });
              var Dw;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Dw = oU.__PosthogExtensions__) || void 0 === Dw ? void 0 : Dw.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Ee.info("persisted remote config is stale, requesting fresh config before starting"), void new yL(this._instance).load()
              }
              this._recordingStatus = he, null === (Uw = (Fw = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Uw || Uw.call(Fw, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ww)
            } else this._recordingStatus = Qe
          }
          onRRwebEmit(ww) {
            var Pw, Uw;
            null === (Pw = this._lazyLoadedSessionRecording) || void 0 === Pw || null === (Uw = Pw.onRRwebEmit) || void 0 === Uw || Uw.call(Pw, ww)
          }
          overrideLinkedFlag() {
            var ww, Pw;
            this._lazyLoadedSessionRecording || null === (Pw = this._persistence) || void 0 === Pw || Pw.register({
              $replay_override_linked_flag: !0
            }), null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || ww.overrideLinkedFlag()
          }
          overrideSampling() {
            var ww, Pw;
            this._lazyLoadedSessionRecording || null === (Pw = this._persistence) || void 0 === Pw || Pw.register({
              $replay_override_sampling: !0
            }), null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || ww.overrideSampling()
          }
          overrideTrigger(ww) {
            var Pw, Uw;
            this._lazyLoadedSessionRecording || null === (Uw = this._persistence) || void 0 === Uw || Uw.register({
              ["url" === ww ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Pw = this._lazyLoadedSessionRecording) || void 0 === Pw || Pw.overrideTrigger(ww)
          }
          get sdkDebugProperties() {
            var ww;
            const Pw = {};
            for (const Fw of Ze) {
              var Uw;
              const ww = null === (Uw = this._instance.sessionPersistence) || void 0 === Uw ? void 0 : Uw.get_property(Fw);
              dU(ww) || (Pw[Fw] = ww)
            }
            return nD(nD({}, Pw), (null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww ? void 0 : ww.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ww, Pw) {
            var Uw;
            return !!(null === (Uw = this._lazyLoadedSessionRecording) || void 0 === Uw ? void 0 : Uw.tryAddCustomEvent(ww, Pw))
          }
          flushBeforeIdentityReset() {
            var ww, Pw;
            null === (ww = this._lazyLoadedSessionRecording) || void 0 === ww || null === (Pw = ww.flushBeforeIdentityReset) || void 0 === Pw || Pw.call(ww)
          }
        }
      },
      SQ = {
        autocapture: class extends Pe {
          constructor(ww) {
            super(new Ue(ww)), this.instance = ww
          }
        },
        historyAutocapture: class {
          constructor(ww) {
            this._isFlushingPageview = !1, this._instance = ww, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ww = this._getCaptureOptions();
            return !!(ww.path || ww.search || this._shouldCaptureHashChanges(ww))
          }
          startIfEnabled() {
            this.isEnabled && (xj.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, xj.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            XP && XP.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ww) {
            var Pw;
            if (!XP || (null === (Pw = XP.history[ww]) || void 0 === Pw ? void 0 : Pw.__posthog_wrapped__)) return;
            const Uw = this;
            je(XP.history, ww, (Pw => function(Fw, Dw, uw) {
              var jw;
              Uw._isUrlChanging(uw) && Uw._flushPendingPageview(), Pw.call(this, Fw, Dw, uw), Uw._capturePageview(ww, !Uw._isFlushingPageview && "popstate" !== (null == XP || null === (jw = XP.event) || void 0 === jw ? void 0 : jw.type))
            }))
          }
          _getCurrentLocation() {
            const ww = null == XP ? void 0 : XP.location;
            if (null == ww ? void 0 : ww.pathname) return {
              pathname: ww.pathname,
              search: ww.search,
              hash: ww.hash
            }
          }
          _getCaptureOptions() {
            const ww = this._instance.config.capture_pageview;
            return "history_change" === ww ? {
              path: !0
            } : AU(ww) ? ww : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ww) {
            const Pw = this._getCaptureOptions(),
              Uw = this._lastLocation;
            return !(!Uw || !(Pw.path && ww.pathname !== Uw.pathname || Pw.search && ww.search !== Uw.search || this._shouldCaptureHashChanges(Pw) && ww.hash !== Uw.hash))
          }
          _capturePageview(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Pw || this._flushPendingPageview();
              const Uw = this._getCurrentLocation();
              if (!Uw) return;
              if (this._hasLocationChanged(Uw)) {
                const Uw = () => this._instance.capture(JP, {
                  navigation_type: ww
                });
                Pw ? (this._pendingPageview = Uw, Promise.resolve().then((() => this._flushPendingPageview()))) : Uw()
              }
              this._lastLocation = Uw
            } catch (Pw) {
              xj.error(`Error capturing ${ww} pageview`, Pw)
            }
          }
          _isUrlChanging(ww) {
            var Pw, Uw;
            return !(mU(ww) || !XP) && (null === (Pw = yo(String(ww))) || void 0 === Pw ? void 0 : Pw.href) !== (null === (Uw = XP.location) || void 0 === Uw ? void 0 : Uw.href)
          }
          _flushPendingPageview() {
            const ww = this._pendingPageview;
            if (ww) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ww()
              } catch (ww) {
                xj.error("Error capturing deferred pageview", ww)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ww = () => {
              this._capturePageview("popstate")
            };
            rj(XP, "popstate", ww), this._popstateListener = () => {
              XP && XP.removeEventListener("popstate", ww)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ww = () => {
              this._capturePageview("hashchange")
            };
            rj(XP, "hashchange", ww), this._hashchangeListener = () => {
              XP && XP.removeEventListener("hashchange", ww)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ww) {
            var Pw;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ww, this._enabledServerSide = !!(null === (Pw = this.instance.persistence) || void 0 === Pw ? void 0 : Pw.props[iw]), this.rageclicks = new It(ww.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ww = 5e3;
            return AU(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ww = this._config.capture_heatmaps.flush_interval_milliseconds), ww
          }
          get isEnabled() {
            return mU(this._config.capture_heatmaps) ? mU(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              ge.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ww;
              clearInterval(null !== (ww = this._flushInterval) && void 0 !== ww ? ww : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const Pw = ww.config;
            if (!("heatmaps" in Pw)) return;
            const Uw = !!Pw.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [iw]: Uw
            }), this._enabledServerSide = Uw, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ww = this._buffer;
            return this._buffer = void 0, ww
          }
          _onDeadClick(ww) {
            We(ww.originalEvent) && this._onClick(ww.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == wU ? void 0 : wU.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            XP && wU && (this._flushHandler = this._flush.bind(this), rj(XP, TP, this._flushHandler), this._onClickHandler = ww => this._onClick(ww || (null == XP ? void 0 : XP.event)), rj(wU, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ww => this._onMouseMove(ww || (null == XP ? void 0 : XP.event)), rj(wU, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Ao(this.instance, so, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), rj(wU, aw, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ww;
            XP && wU && (this._flushHandler && XP.removeEventListener(TP, this._flushHandler), this._onClickHandler && wU.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && wU.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && wU.removeEventListener(aw, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ww = this._deadClicksCapture) || void 0 === ww || ww.stop(), this._initialized = !1)
          }
          _getProperties(ww, Pw) {
            const Uw = this.instance.scrollManager.scrollY(),
              Fw = this.instance.scrollManager.scrollX(),
              Dw = this.instance.scrollManager.scrollElement(),
              uw = function(ww, Pw, Uw) {
                let Fw = ww;
                for (; Fw && fp(Fw) && !Bp(Fw, "body");) {
                  if (Fw === Uw) return !1;
                  let pw;
                  try {
                    var Dw, uw, jw;
                    pw = null === (Dw = null !== (uw = null === (jw = Fw.ownerDocument) || void 0 === jw ? void 0 : jw.defaultView) && void 0 !== uw ? uw : XP) || void 0 === Dw ? void 0 : Dw.getComputedStyle(Fw).position
                  } catch (ww) {
                    return !1
                  }
                  if (QU(Pw, pw)) return !0;
                  Fw = Op(Fw)
                }
                return !1
              }(vp(ww), ["fixed", "sticky"], Dw);
            return {
              x: ww.clientX + (uw ? 0 : Fw),
              y: ww.clientY + (uw ? 0 : Uw),
              target_fixed: uw,
              type: Pw
            }
          }
          _onClick(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Uw;
            if (mp(ww.target) || !We(ww)) return;
            const Fw = this._getProperties(ww, Pw);
            (null === (Uw = this.rageclicks) || void 0 === Uw ? void 0 : Uw.isRageClick(ww.clientX, ww.clientY, (new Date).getTime())) && Uo(vp(ww), this.instance.config.rageclick) && this._capture(nD(nD({}, Fw), {}, {
              type: "rageclick"
            })), this._capture(Fw)
          }
          _onMouseMove(ww) {
            !mp(ww.target) && We(ww) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ww, "mousemove"))
            }), 500))
          }
          _capture(ww) {
            if (!XP) return;
            const Pw = this._config.disable_capture_url_hashes ? tD(XP.location.href) : XP.location.href,
              Uw = this._config.custom_personal_data_properties,
              Fw = this._config.mask_personal_data_properties ? [...To, ...Uw || []] : [],
              Dw = Oo(Pw, Fw, Vo);
            this._buffer = this._buffer || {}, this._buffer[Dw] || (this._buffer[Dw] = []), this._buffer[Dw].push(ww)
          }
          _flush() {
            this._buffer && !lU(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Ao,
        webVitalsAutocapture: class {
          constructor(ww) {
            var Pw;
            this._instance = ww, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", nD({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ww, Pw) => nD(nD({}, ww), {}, {
                [`$web_vitals_${Pw.name}_event`]: nD({}, Pw),
                [`$web_vitals_${Pw.name}_value`]: Pw.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ww => {
              var Pw;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, mU(null == ww ? void 0 : ww.name) || mU(null == ww ? void 0 : ww.value)) return void oe.error("Invalid metric received", ww);
              const Uw = "string" == typeof ww.navigationURL ? ww.navigationURL : void 0,
                Fw = this._maskedURL(Uw);
              if (dU(Fw)) return;
              const Dw = fU(ww.navigationId) || "string" == typeof ww.navigationId ? `navigation:${ww.navigationId}` : `url:${Fw}`;
              if (this._maxAllowedValue && ww.value >= this._maxAllowedValue) return void oe.error("Ignoring metric with value >= " + this._maxAllowedValue, ww);
              this._buffer.navigationKey !== Dw && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), dU(this._buffer.navigationKey) && (this._buffer.navigationKey = Dw, this._buffer.url = Fw), this._buffer.firstMetricTimestamp = dU(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const uw = null === (Pw = this._instance.sessionManager) || void 0 === Pw ? void 0 : Pw.checkAndGetSessionAndWindowId(!0),
                jw = nD(nD(nD({}, ww), Uw ? {
                  navigationURL: Fw
                } : {}), {}, {
                  $current_url: Fw,
                  timestamp: Date.now()
                });
              if (delete jw.entries, AU(ww.attribution) && this.attributionMetrics.indexOf(ww.name) > -1) {
                const Pw = {};
                for (const Uw of ee) {
                  const Fw = "url" === Uw && "string" == typeof ww.attribution[Uw] ? this._maskedURL(ww.attribution[Uw]) : ww.attribution[Uw];
                  dU(Fw) || (Pw[Uw] = Fw)
                }
                jw.attribution = Pw
              } else delete jw.attribution;
              dU(uw) || (jw.$session_id = uw.sessionId, jw.$window_id = uw.windowId), this._buffer.metrics.push(jw), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ww, Pw, Uw, Fw, Dw = !1;
              const uw = oU.__PosthogExtensions__,
                jw = null == uw ? void 0 : uw.postHogWebVitalsCallbacksByFlavor,
                pw = (null == jw ? void 0 : jw[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && dU(jw) ? null == uw ? void 0 : uw.postHogWebVitalsCallbacks : void 0);
              if (!dU(pw)) {
                const uw = pw.withoutAttribution,
                  jw = this.attributionMetrics;
                Dw = !dU(uw), ww = jw.indexOf("LCP") > -1 ? pw.onLCP : (null == uw ? void 0 : uw.onLCP) || pw.onLCP, Pw = jw.indexOf("CLS") > -1 ? pw.onCLS : (null == uw ? void 0 : uw.onCLS) || pw.onCLS, Uw = jw.indexOf("FCP") > -1 ? pw.onFCP : (null == uw ? void 0 : uw.onFCP) || pw.onFCP, Fw = jw.indexOf("INP") > -1 ? pw.onINP : (null == uw ? void 0 : uw.onINP) || pw.onINP
              }
              if (!(ww && Pw && Uw && Fw)) return void oe.error("web vitals callbacks not loaded - not starting");
              const ow = {
                  reportSoftNavs: this.useSoftNavs
                },
                Lw = Dw && this.attributionMetrics.indexOf("INP") > -1 ? nD(nD({}, ow), {}, {
                  includeProcessedEventEntries: !1
                }) : ow;
              this.allowedMetrics.indexOf("LCP") > -1 && ww(this._addToBuffer.bind(this), ow), this.allowedMetrics.indexOf("CLS") > -1 && Pw(this._addToBuffer.bind(this), ow), this.allowedMetrics.indexOf("FCP") > -1 && Uw(this._addToBuffer.bind(this), ow), this.allowedMetrics.indexOf("INP") > -1 && Fw(this._addToBuffer.bind(this), Lw), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Pw = this._instance.persistence) || void 0 === Pw ? void 0 : Pw.props[vw]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ww, Pw;
            const Uw = AU(this._perfConfig) ? null === (ww = this._perfConfig) || void 0 === ww ? void 0 : ww.web_vitals_allowed_metrics : void 0;
            return mU(Uw) ? (null === (Pw = this._instance.persistence) || void 0 === Pw ? void 0 : Pw.props.$web_vitals_allowed_metrics) || Ke : Uw
          }
          get flushToCaptureTimeoutMs() {
            return (AU(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ww = AU(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return zU(ww) ? ww ? Ke : [] : sU(ww) ? ww : te
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ww = AU(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ww && ww
          }
          get _maxAllowedValue() {
            const ww = AU(this._perfConfig) && fU(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Le;
            return ww > 0 && 6e4 >= ww ? Le : ww
          }
          get isEnabled() {
            const ww = null == PU ? void 0 : PU.protocol;
            if ("http:" !== ww && "https:" !== ww) return oe.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Pw = AU(this._perfConfig) ? this._perfConfig.web_vitals : zU(this._perfConfig) ? this._perfConfig : void 0;
            return zU(Pw) ? Pw : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (oe.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const Pw = ww.config;
            if (!("capturePerformance" in Pw)) return;
            const Uw = AU(Pw.capturePerformance) && !!Pw.capturePerformance.web_vitals,
              Fw = AU(Pw.capturePerformance) ? Pw.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [vw]: Uw
            }), this._instance.persistence.register({
              [Ow]: Fw
            })), this._enabledServerSide = Uw, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ww) {
            var Pw;
            const Uw = oU.__PosthogExtensions__,
              Fw = this._callbackFlavor,
              Dw = null == Uw ? void 0 : Uw.postHogWebVitalsCallbacksByFlavor;
            (null == Dw ? void 0 : Dw[Fw]) || "web-vitals" === Fw && dU(Dw) && (null == Uw ? void 0 : Uw.postHogWebVitalsCallbacks) ? ww() : null == Uw || null === (Pw = Uw.loadExternalDependency) || void 0 === Pw || Pw.call(Uw, this._instance, Fw, (Pw => {
              Pw ? oe.error("failed to load script", Pw) : ww()
            }))
          }
          _maskedURL(ww) {
            const Pw = ww || (null == XP ? void 0 : XP.location.href);
            if (!Pw) return void oe.error("Could not determine current URL");
            const Uw = this._instance.config.disable_capture_url_hashes ? tD(Pw) : Pw,
              Fw = this._instance.config.custom_personal_data_properties,
              Dw = this._instance.config.mask_personal_data_properties ? [...To, ...Fw || []] : [];
            return Oo(Uw, Dw, Vo)
          }
        }
      },
      iQ = {
        exceptionObserver: class {
          constructor(ww) {
            var Pw;
            this._startCapturing = () => {
              var ww;
              if (!XP || !this.isEnabled || !(null === (ww = oU.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.errorWrappingFunctions)) return;
              const Pw = oU.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Uw = oU.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Fw = oU.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Pw(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Uw(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Fw(this.captureException.bind(this)))
              } catch (ww) {
                Fe.error("failed to start", ww), this._stopCapturing()
              }
            }, this._instance = ww, this._remoteEnabled = !!(null === (Pw = this._instance.persistence) || void 0 === Pw ? void 0 : Pw.props[kw]), this._rateLimiter = new IU(nD(nD({}, function() {
              let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Pw, Uw, Fw, Dw;
              return {
                refillRate: null !== (Pw = null !== (Uw = ww.exceptionRateLimiterRefillRate) && void 0 !== Uw ? Uw : ww.__exceptionRateLimiterRefillRate) && void 0 !== Pw ? Pw : 1,
                bucketSize: null !== (Fw = null !== (Dw = ww.exceptionRateLimiterBucketSize) && void 0 !== Dw ? Dw : ww.__exceptionRateLimiterBucketSize) && void 0 !== Fw ? Fw : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Fe
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ww = this._instance.config.capture_exceptions;
            let Pw = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return AU(ww) ? Pw = nD(nD({}, Pw), ww) : (dU(ww) ? this._remoteEnabled : ww) && (Pw = nD(nD({}, Pw), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Pw
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Fe.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ww) {
            var Pw, Uw, Fw;
            (null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw ? void 0 : Pw.errorWrappingFunctions) ? ww(): null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Fw = Uw.loadExternalDependency) || void 0 === Fw || Fw.call(Uw, this._instance, "exception-autocapture", (Pw => {
              if (Pw) return Fe.error("failed to load script", Pw);
              ww()
            }))
          }
          _stopCapturing() {
            var ww, Pw, Uw;
            null === (ww = this._unwrapOnError) || void 0 === ww || ww.call(this), this._unwrapOnError = void 0, null === (Pw = this._unwrapUnhandledRejection) || void 0 === Pw || Pw.call(this), this._unwrapUnhandledRejection = void 0, null === (Uw = this._unwrapConsoleError) || void 0 === Uw || Uw.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const Pw = ww.config;
            "autocaptureExceptions" in Pw && (this._remoteEnabled = !!Pw.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [kw]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ww) {
            try {
              var Pw, Uw, Fw;
              const Dw = null !== (Pw = null == ww || null === (Uw = ww.$exception_list) || void 0 === Uw || null === (Uw = Uw[0]) || void 0 === Uw ? void 0 : Uw.type) && void 0 !== Pw ? Pw : "Exception";
              if (this._rateLimiter.consumeRateLimit(Dw)) return void Fe.info("Skipping exception capture because of client rate limiting.", {
                exception: Dw
              });
              null === (Fw = this._instance.exceptions) || void 0 === Fw || Fw.sendExceptionEvent(ww)
            } catch (ww) {}
          }
        },
        exceptions: class {
          constructor(ww) {
            var Pw, Uw;
            this._suppressionRules = [], this._errorPropertiesBuilder = new qD([new rD, new uu, new XD, new ID, new Fu, new Uu, new bD, new Du], function(ww) {
              for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
              return function(Pw) {
                let Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Dw = [],
                  uw = Pw.split("\n"),
                  jw = Math.min(uw.length, Fw + 1e3),
                  pw = [];
                for (let Kw = Fw; jw > Kw; Kw++) {
                  const Pw = uw[Kw];
                  if (Pw.length > 1024) continue;
                  const Fw = CD.test(Pw) ? Pw.replace(CD, "$1") : Pw;
                  if (!Fw.match(/\S*Error: /)) {
                    for (const Pw of Uw) {
                      const Uw = Pw(Fw, ww);
                      if (Uw) {
                        Dw.push(Uw);
                        const ww = RD(Dw);
                        if (ww) {
                          for (let Pw = pw.length - 1; Pw >= 0; Pw--) {
                            const Uw = pw[Pw];
                            if (ww.start >= Uw.start + Uw.length) break;
                            pw.pop()
                          }
                          pw.push(ww)
                        }
                        break
                      }
                    }
                    if (JD(Dw, pw) >= 50) break
                  }
                }
                const ow = [...pw].sort(((ww, Pw) => Pw.start - ww.start)),
                  Lw = ow[ow.length - 1];
                if (Lw) {
                  const ww = cD(Dw, Lw);
                  Dw.splice(Lw.start - ww, ww);
                  for (const Pw of ow) Pw.start -= ww
                }
                for (const ww of ow) OD(Dw, ww);
                return pw.some((ww => 0 === ww.start && Dw.length === ww.length)) && function(ww) {
                    const Pw = ww.map((ww => `${ww.function}|${ww.filename}|${ww.lineno}|${ww.colno}|${ww.module}`));
                    let Uw = 0;
                    for (let Fw = 1; Pw.length > Fw; Fw++) VD(Pw, Fw, Uw) && (Uw = Fw);
                    ww.push(...ww.splice(0, Uw))
                  }(Dw),
                  function(ww) {
                    if (!ww.length) return [];
                    const Pw = Array.from(ww);
                    return Pw.reverse(), Pw.slice(0, 50).map((ww => {
                      return nD(nD({}, ww), {}, {
                        filename: ww.filename || (Uw = Pw, Uw[Uw.length - 1] || {}).filename,
                        function: ww.function || "?"
                      });
                      var Uw
                    }))
                  }(Dw)
              }
            }("web:javascript", kD, vD)), this._instance = ww, this._suppressionRules = null !== (Pw = null === (Uw = this._instance.persistence) || void 0 === Uw ? void 0 : Uw.get_property("$error_tracking_suppression_rules")) && void 0 !== Pw ? Pw : [], this._exceptionStepsConfig = Ku(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new tu(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Ku(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ww) {
            var Pw, Uw, Fw;
            if (!ww.ok) return;
            const Dw = ww.config;
            if (!("errorTracking" in Dw)) return;
            const uw = null !== (Pw = null === (Uw = Dw.errorTracking) || void 0 === Uw ? void 0 : Uw.suppressionRules) && void 0 !== Pw ? Pw : [],
              jw = null === (Fw = Dw.errorTracking) || void 0 === Fw ? void 0 : Fw.captureExtensionExceptions;
            this._suppressionRules = uw, this._instance.persistence && this._instance.persistence.register({
              [xw]: this._suppressionRules,
              [Gw]: jw
            })
          }
          get _captureExtensionExceptions() {
            var ww;
            const Pw = !!this._instance.get_property(Gw),
              Uw = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ww = null != Uw ? Uw : Pw) && void 0 !== ww && ww
          }
          buildProperties(ww, Pw) {
            return this._errorPropertiesBuilder.buildFromUnknown(ww, {
              syntheticException: null == Pw ? void 0 : Pw.syntheticException,
              mechanism: {
                handled: null == Pw ? void 0 : Pw.handled
              }
            })
          }
          addExceptionStep(ww, Pw) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!HU(ww) || 0 === ww.trim().length) return void Xe.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Uw,
                droppedKeys: Fw
              } = function(ww) {
                if (!ww) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Pw = [];
                return {
                  sanitizedProperties: Object.keys(ww).reduce(((Uw, Fw) => ou.has(Fw) ? (Pw.push(Fw), Uw) : (Uw[Fw] = ww[Fw], Uw)), {}),
                  droppedKeys: Pw
                }
              }(this._coerceExceptionStepProperties(Pw));
              Fw.length > 0 && Xe.warn("Ignoring reserved exception step fields", {
                droppedKeys: Fw
              }), this._exceptionStepsBuffer.add(nD({
                [ju]: ww,
                [pu]: (new Date).toISOString()
              }, Uw))
            } catch (ww) {
              Xe.error("Failed to add exception step. Ignoring breadcrumb.", ww)
            }
          }
          sendExceptionEvent(ww) {
            try {
              const Pw = ww.$exception_list;
              if (this._isExceptionList(Pw)) {
                if (this._matchesSuppressionRule(Pw)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Xe.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Pw)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Xe.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Pw)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Xe.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Pw)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Xe.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Uw = this._exceptionStepsConfig.enabled && mU(ww.$exception_steps) ? this._addBufferedExceptionSteps(ww) : ww,
                Fw = function() {
                  if ("u" > typeof process) {
                    var ww;
                    const Pw = null === (ww = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ww ? void 0 : ww.trim();
                    if (Pw) return Pw
                  }
                  const Pw = globalThis._posthogReleaseId;
                  return "string" == typeof Pw && Pw.length > 0 ? Pw : void 0
                }();
              Fw && (Uw.$release_id = Fw);
              try {
                const ww = this._instance.capture("$exception", Uw, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ww && this._exceptionStepsBuffer.clear(), ww
              } catch (ww) {
                return Ie(ww) || Xe.error("Failed to capture exception event. Dropping this exception.", ww), void this._exceptionStepsBuffer.clear()
              }
            } catch (ww) {
              return void(Ie(ww) || Xe.error("Failed to process exception event. Ignoring this exception.", ww))
            }
          }
          _addBufferedExceptionSteps(ww) {
            try {
              const Pw = this._exceptionStepsBuffer.getAttachable();
              return 0 === Pw.length ? ww : nD(nD({}, ww), {}, {
                $exception_steps: Pw
              })
            } catch (Dw) {
              return Xe.error("Failed to read buffered exception steps. Capturing exception without steps.", Dw), ww
            }
          }
          _addDroppedExceptionStep(ww) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [ju]: ww,
              [pu]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ww) {
            return AU(ww) ? nD({}, ww) : {}
          }
          _getExceptionStepsConfig() {
            var ww, Pw;
            return null !== (ww = null === (Pw = this._instance.config.error_tracking) || void 0 === Pw ? void 0 : Pw.exception_steps) && void 0 !== ww ? ww : {}
          }
          _matchesSuppressionRule(ww) {
            if (0 === ww.length) return !1;
            try {
              const Pw = ww.reduce(((ww, Pw) => {
                let {
                  type: Uw,
                  value: Fw
                } = Pw;
                return HU(Uw) && Uw.length > 0 && ww.$exception_types.push(Uw), HU(Fw) && Fw.length > 0 && ww.$exception_values.push(Fw), ww
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ww => {
                const Uw = ww.values.map((ww => {
                  const Uw = ut[ww.operator],
                    Fw = Pw[ww.key];
                  if (!Uw || !Fw) return !1;
                  const Dw = sU(ww.value) ? ww.value : [ww.value];
                  return Dw.length > 0 && Uw(Dw, Fw)
                }));
                return "OR" === ww.type ? Uw.some(Boolean) : Uw.every(Boolean)
              }))
            } catch (ww) {
              return Xe.warn("Failed to evaluate suppression rules. Capturing the exception.", ww), !1
            }
          }
          _isExtensionException(ww) {
            const Pw = ww.flatMap((ww => {
                var Pw, Uw;
                return null !== (Pw = null === (Uw = ww.stacktrace) || void 0 === Uw ? void 0 : Uw.frames) && void 0 !== Pw ? Pw : []
              })),
              Uw = Pw.filter((ww => {
                let {
                  filename: Pw
                } = ww;
                return !!Pw && wQ.some((ww => Pw.startsWith(ww)))
              }));
            return 0 !== Uw.length && (!Uw.every((ww => {
              let {
                filename: Pw
              } = ww;
              return !!Pw && Pw.startsWith(Ne)
            })) || ww.some((ww => {
              let {
                type: Pw,
                value: Uw
              } = ww;
              return "NoResponse" === Pw || HU(Uw) && be.some((ww => {
                let {
                  value: Pw,
                  exact: Fw
                } = ww;
                return Fw ? Uw === Pw : Uw.includes(Pw)
              }))
            })) && !Pw.some((ww => {
              let {
                in_app: Pw,
                filename: Uw
              } = ww;
              return Pw && !(null == Uw ? void 0 : Uw.startsWith(Ne))
            })))
          }
          _isInjectedBrowserScriptException(ww) {
            return ww.some((ww => {
              let {
                value: Pw
              } = ww;
              return HU(Pw) && PQ.some((ww => Pw.includes(ww)))
            }))
          }
          _isPostHogException(ww) {
            if (ww.length > 0) {
              var Pw, Uw, Fw, Dw;
              const uw = null !== (Pw = null === (Uw = ww[0].stacktrace) || void 0 === Uw ? void 0 : Uw.frames) && void 0 !== Pw ? Pw : [],
                jw = uw[uw.length - 1];
              return null !== (Fw = null == jw || null === (Dw = jw.filename) || void 0 === Dw ? void 0 : Dw.includes("posthog.com/static")) && void 0 !== Fw && Fw
            }
            return !1
          }
          _isExceptionList(ww) {
            return !mU(ww) && sU(ww)
          }
        }
      },
      kQ = nD({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ww) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ww
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ww) {
            if (!ww.ok) return;
            const Pw = ww.config;
            if ("productTours" in Pw) {
              var Uw, Fw;
              if (this._persistence && this._persistence.register({
                  [yw]: !!Pw.productTours
                }), !se(this._instance)) return !this._productTourManager && mU(null === (Uw = this._persistence) || void 0 === Uw ? void 0 : Uw.props.ph_product_tours) || ne.info("product tours disabled; stopping and clearing cached tours"), null === (Fw = this._productTourManager) || void 0 === Fw || Fw.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && se(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ww) {
            var Pw, Uw, Fw;
            (null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw ? void 0 : Pw.generateProductTours) ? ww(): null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Fw = Uw.loadExternalDependency) || void 0 === Fw || Fw.call(Uw, this._instance, "product-tours", (Pw => {
              Pw ? ne.error("Could not load product tours script", Pw) : ww()
            }))
          }
          _startProductTours() {
            var ww;
            !this._productTourManager && (null === (ww = oU.__PosthogExtensions__) || void 0 === ww ? void 0 : ww.generateProductTours) && (this._productTourManager = oU.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (sU(this._cachedTours) && !Pw) return void ww(this._cachedTours, {
              isLoaded: !0
            });
            const Uw = this._persistence;
            if (Uw) {
              const Fw = Uw.props[eP];
              if (sU(Fw) && !Pw) return this._cachedTours = Fw, void ww(Fw, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Pw => {
                if (!se(this._instance)) return void ww([], {
                  isLoaded: !0
                });
                const Fw = Pw.statusCode;
                if (200 !== Fw || !Pw.json) {
                  const Uw = `Product Tours API could not be loaded, status: ${Fw}`;
                  return 0 === Fw ? Pw.error || ne.warn(Uw) : ne.error(Uw), void ww([], {
                    isLoaded: !1,
                    error: Uw
                  })
                }
                const Dw = sU(Pw.json.product_tours) ? Pw.json.product_tours : [];
                this._cachedTours = Dw, Uw && Uw.register({
                  [eP]: Dw
                }), ww(Dw, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ww) {
            mU(this._productTourManager) ? ww([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ww)
          }
          showProductTour(ww) {
            var Pw;
            null === (Pw = this._productTourManager) || void 0 === Pw || Pw.showTourById(ww)
          }
          previewTour(ww) {
            this._productTourManager ? this._productTourManager.previewTour(ww) : this._loadScript((() => {
              var Pw;
              this._startProductTours(), null === (Pw = this._productTourManager) || void 0 === Pw || Pw.previewTour(ww)
            }))
          }
          dismissProductTour() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.nextStep()
          }
          previousStep() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.previousStep()
          }
          clearCache() {
            var ww;
            this._cachedTours = null, null === (ww = this._persistence) || void 0 === ww || ww.unregister("ph_product_tours")
          }
          resetTour(ww) {
            var Pw;
            null === (Pw = this._productTourManager) || void 0 === Pw || Pw.resetTour(ww)
          }
          resetAllTours() {
            var ww;
            null === (ww = this._productTourManager) || void 0 === ww || ww.resetAllTours()
          }
          cancelPendingTour(ww) {
            var Pw;
            null === (Pw = this._productTourManager) || void 0 === Pw || Pw.cancelPendingTour(ww)
          }
        }
      }, zQ),
      xQ = {
        siteApps: class {
          constructor(ww) {
            this._instance = ww, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ww, Pw) {
            if (!Pw) return;
            const Uw = this.globalsForEvent(Pw);
            this._bufferedInvocations.push(Uw), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ww;
            return null === (ww = oU._POSTHOG_REMOTE_CONFIG) || void 0 === ww || null === (ww = ww[this._instance.config.token]) || void 0 === ww ? void 0 : ww.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ww = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ww(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ww) {
            var Pw, Uw, Fw, Dw, uw, jw, pw;
            if (!ww) throw new Error("Event payload is required");
            const ow = {},
              Lw = this._instance.get_property("$groups") || [],
              Kw = this._instance.get_property("$stored_group_properties") || {};
            for (const [Qw, hw] of Object.entries(Kw)) ow[Qw] = {
              id: Lw[Qw],
              type: Qw,
              properties: hw
            };
            const {
              $set_once: tw,
              $set: ew
            } = ww;
            return {
              event: nD(nD({}, qu(ww, ae)), {}, {
                properties: nD(nD(nD({}, ww.properties), ew ? {
                  $set: nD(nD({}, null !== (Pw = null === (Uw = ww.properties) || void 0 === Uw ? void 0 : Uw.$set) && void 0 !== Pw ? Pw : {}), ew)
                } : {}), tw ? {
                  $set_once: nD(nD({}, null !== (Fw = null === (Dw = ww.properties) || void 0 === Dw ? void 0 : Dw.$set_once) && void 0 !== Fw ? Fw : {}), tw)
                } : {}),
                elements_chain: null !== (uw = null === (jw = ww.properties) || void 0 === jw ? void 0 : jw.$elements_chain) && void 0 !== uw ? uw : "",
                distinct_id: null === (pw = ww.properties) || void 0 === pw ? void 0 : pw.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: ow
            }
          }
          _prepareElementForSiteApp(ww) {
            var Pw;
            const Uw = null === (Pw = ww.tagName) || void 0 === Pw ? void 0 : Pw.toLowerCase();
            return "style" === Uw && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ww) || (Ae.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Uw && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ww) || (Ae.error("prepare_external_dependency_script returned null"), null) : ww
          }
          _patchSiteAppElementInsertionMethods() {
            var ww, Pw, Uw, Fw, Dw, uw, jw, pw;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const ow = null == wU ? void 0 : wU.defaultView,
              Lw = null == ow || null === (ww = ow.Node) || void 0 === ww ? void 0 : ww.prototype;
            if (!ow || !Lw) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Kw = [],
              tw = this,
              ew = new WeakSet,
              Qw = (ww, Pw, Uw) => {
                if (!(null == ww ? void 0 : ww[Pw])) return;
                const Fw = ww[Pw];
                ww[Pw] = Uw(Fw), Kw.push((() => {
                  ww[Pw] = Fw
                }))
              },
              hw = ww => {
                if (ew.has(ww)) return ww;
                const Pw = tw._prepareElementForSiteApp(ww);
                return Pw && ew.add(Pw), Pw
              },
              Ew = ww => ww.map((ww => "string" == typeof ww ? ww : hw(ww))).filter((ww => !MU(ww)));
            return Qw(Lw, "appendChild", (ww => function(Pw) {
              const Uw = hw(Pw);
              return Uw ? ww.call(this, Uw) : Pw
            })), Qw(Lw, "insertBefore", (ww => function(Pw, Uw) {
              const Fw = hw(Pw);
              return Fw ? ww.call(this, Fw, Uw) : Pw
            })), Qw(Lw, "replaceChild", (ww => function(Pw, Uw) {
              const Fw = hw(Pw);
              return Fw ? ww.call(this, Fw, Uw) : Uw
            })), [null === (Pw = ow.Element) || void 0 === Pw ? void 0 : Pw.prototype, null === (Uw = ow.Document) || void 0 === Uw ? void 0 : Uw.prototype, null === (Fw = ow.DocumentFragment) || void 0 === Fw ? void 0 : Fw.prototype].forEach((ww => {
              Qw(ww, "append", (ww => function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                return ww.apply(this, Ew(Uw))
              })), Qw(ww, "prepend", (ww => function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                return ww.apply(this, Ew(Uw))
              }))
            })), [null === (Dw = ow.Element) || void 0 === Dw ? void 0 : Dw.prototype, null === (uw = ow.CharacterData) || void 0 === uw ? void 0 : uw.prototype, null === (jw = ow.DocumentType) || void 0 === jw ? void 0 : jw.prototype].forEach((ww => {
              Qw(ww, "before", (ww => function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                return ww.apply(this, Ew(Uw))
              })), Qw(ww, "after", (ww => function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                return ww.apply(this, Ew(Uw))
              })), Qw(ww, "replaceWith", (ww => function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                const Dw = Ew(Uw);
                return Uw.length && !Dw.length ? void 0 : ww.apply(this, Dw)
              }))
            })), Qw(null === (pw = ow.Element) || void 0 === pw ? void 0 : pw.prototype, "insertAdjacentElement", (ww => function(Pw, Uw) {
              const Fw = hw(Uw);
              return Fw ? ww.call(this, Pw, Fw) : null
            })), this._restoreSiteAppElementPatches = () => {
              Kw.forEach((ww => ww())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ww = !1;
            return () => {
              var Pw;
              ww || (ww = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Pw = this._restoreSiteAppElementPatches) || void 0 === Pw || Pw.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ww) {
            let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Uw = this._patchSiteAppElementInsertionMethods();
            try {
              const Fw = ww(Uw);
              return Pw && Uw(), Fw
            } catch (ww) {
              throw Uw(), ww
            }
          }
          setupSiteApp(ww) {
            const Pw = this.apps[ww.id],
              Uw = () => {
                var Uw;
                !Pw.errored && this._bufferedInvocations.length && (Ae.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ww.id}`), this._bufferedInvocations.forEach((ww => this._runWithPreparedSiteAppElements((() => {
                  var Uw;
                  return null === (Uw = Pw.processEvent) || void 0 === Uw ? void 0 : Uw.call(Pw, ww)
                })))), Pw.processedBuffer = !0), Object.values(this.apps).every((ww => ww.processedBuffer || ww.errored)) && (null === (Uw = this._stopBuffering) || void 0 === Uw || Uw.call(this))
              };
            let Fw = !1;
            const Dw = Dw => {
              Pw.errored = !Dw, Pw.loaded = !0, Ae.info(`Site app with id ${ww.id} ${Dw?"loaded":"errored"}`), Fw && Uw()
            };
            try {
              const {
                processEvent: Uw
              } = this._runWithPreparedSiteAppElements((Pw => ww.init({
                posthog: this._instance,
                callback(ww) {
                  Pw(), Dw(ww)
                }
              })), !1);
              Uw && (Pw.processEvent = Uw), Fw = !0
            } catch (Pw) {
              Ae.error(le + ww.id, Pw), Dw(!1)
            }
            if (Fw && Pw.loaded) try {
              Uw()
            } catch (Uw) {
              Ae.error(`Error while processing buffered events PostHog app with config id ${ww.id}`, Uw), Pw.errored = !0
            }
          }
          _setupSiteApps() {
            const ww = this.siteAppLoaders || [];
            for (const Pw of ww) this.apps[Pw.id] = {
              id: Pw.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Pw of ww) this.setupSiteApp(Pw)
          }
          _onCapturedEvent(ww) {
            if (0 === Object.keys(this.apps).length) return;
            const Pw = this.globalsForEvent(ww);
            for (const Uw of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ww;
                return null === (ww = Uw.processEvent) || void 0 === ww ? void 0 : ww.call(Uw, Pw)
              }))
            } catch (Pw) {
              Ae.error(`Error while processing event ${ww.event} for site app ${Uw.id}`, Pw)
            }
          }
          onRemoteConfig(ww) {
            var Pw, Uw, Fw;
            if (null === (Pw = this.siteAppLoaders) || void 0 === Pw ? void 0 : Pw.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ww => this._onCapturedEvent(ww)))) : void Ae.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Uw = this._stopBuffering) || void 0 === Uw || Uw.call(this), !ww.ok) return;
            const Dw = ww.config;
            if (null === (Fw = Dw.siteApps) || void 0 === Fw ? void 0 : Fw.length)
              if (this.isEnabled)
                for (const {
                    id: pw,
                    url: ow
                  }
                  of Dw.siteApps) {
                  var uw, jw;
                  oU[`__$$ph_site_app_${pw}`] = this._instance, null === (uw = oU.__PosthogExtensions__) || void 0 === uw || null === (jw = uw.loadSiteApp) || void 0 === jw || jw.call(uw, this._instance, ow, (ww => {
                    if (ww) return Ae.error(le + pw, ww)
                  }))
                } else Ae.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      GQ = {
        tracingHeaders: class {
          constructor(ww) {
            this._instance = ww, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ww = this._syncHostnamesForPatch();
              var Pw, Uw;
              ww ? (dU(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw || null === (Pw = Pw.tracingHeadersPatchFns) || void 0 === Pw ? void 0 : Pw._patchXHR(ww, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), dU(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Uw = Uw.tracingHeadersPatchFns) || void 0 === Uw ? void 0 : Uw._patchFetch(ww, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ww) {
            var Pw, Uw, Fw;
            (null === (Pw = oU.__PosthogExtensions__) || void 0 === Pw ? void 0 : Pw.tracingHeadersPatchFns) ? ww(): null === (Uw = oU.__PosthogExtensions__) || void 0 === Uw || null === (Fw = Uw.loadExternalDependency) || void 0 === Fw || Fw.call(Uw, this._instance, "tracing-headers", (Pw => {
              if (Pw) return pe.error("failed to load script", Pw);
              ww()
            }))
          }
          _getConfiguredHostnames() {
            var ww, Pw;
            return null !== (ww = null !== (Pw = this._instance.config.tracing_headers) && void 0 !== Pw ? Pw : this._instance.config.addTracingHeaders) && void 0 !== ww ? ww : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ww = this._getConfiguredHostnames();
            return sU(ww) ? (sU(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ww) : this._hostnamesForPatch = [...ww], ww.length > 0 ? this._hostnamesForPatch : void 0) : (sU(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ww || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ww, Pw;
            null === (ww = this._restoreXHRPatch) || void 0 === ww || ww.call(this), null === (Pw = this._restoreFetchPatch) || void 0 === Pw || Pw.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      vQ = nD({
        surveys: class extends Me {
          constructor(ww) {
            var Pw;
            super(new Se(ww), (Pw = ww, {
              get projectToken() {
                return Pw.config.token
              },
              kv: new Ye(Pw)
            })), this._instance = ww
          }
          _sendSurveysRequest(ww, Pw) {
            const Uw = Pw.query ? qK(ww, Pw.query) : ww;
            return new Promise((ww => {
              var Fw;
              this._instance._send_request({
                method: Pw.method,
                url: this._instance.requestRouter.endpointFor(null !== (Fw = Pw.target) && void 0 !== Fw ? Fw : "api", Uw),
                data: Pw.body,
                headers: Pw.headers,
                timeout: Pw.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Pw.transport,
                compression: Pw.compression,
                timestampMode: Pw.sentAt,
                callback: ww
              })
            }))
          }
        }
      }, zQ),
      CQ = {
        toolbar: class {
          constructor(ww) {
            this.instance = ww
          }
          _setToolbarState(ww) {
            oU.ph_toolbar_state = ww
          }
          _getToolbarState() {
            var ww;
            return null !== (ww = oU.ph_toolbar_state) && void 0 !== ww ? ww : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Fw, Dw;
            if (Ij(this.instance.config)) return !1;
            if (!XP || !wU) return !1;
            ww = null !== (Fw = ww) && void 0 !== Fw ? Fw : XP.location, Uw = null !== (Dw = Uw) && void 0 !== Dw ? Dw : XP.history;
            try {
              if (!Pw) {
                try {
                  XP.localStorage.setItem("test", "test"), XP.localStorage.removeItem("test")
                } catch (ww) {
                  return !1
                }
                Pw = null == XP ? void 0 : XP.localStorage
              }
              const Fw = ie || co(ww.hash, "__posthog") || co(ww.hash, "state");
              let Dw;
              const uw = Fw ? eD((() => JSON.parse(atob(decodeURIComponent(Fw))))) || eD((() => JSON.parse(decodeURIComponent(Fw)))) : null;
              return uw && "ph_authorize" === uw.action ? (Dw = uw, Dw.source = "url", Dw && Object.keys(Dw).length > 0 && (uw.desiredHash ? ww.hash = uw.desiredHash : Uw ? Uw.replaceState(Uw.state, "", ww.pathname + ww.search) : ww.hash = "")) : (Dw = JSON.parse(Pw.getItem(ke) || "{}"), Dw.source = "localstorage", delete Dw.userIntent), !(!Dw.token || this.instance.config.token !== Dw.token || (this.loadToolbar(Dw), 0))
            } catch (ww) {
              return !1
            }
          }
          _callLoadToolbar(ww) {
            const Pw = oU.ph_load_toolbar || oU.ph_load_editor;
            !mU(Pw) && aU(Pw) ? Pw(ww, this.instance) : xe.warn("No toolbar load function found")
          }
          loadToolbar(ww) {
            const Pw = !!(null == wU ? void 0 : wU.getElementById("__POSTHOG_TOOLBAR__"));
            if (!XP || Pw) return !1;
            const Uw = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Fw = nD(nD({
                token: this.instance.config.token
              }, ww), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Uw ? {
                instrument: !1
              } : {});
            if (XP.localStorage.setItem(ke, JSON.stringify(nD(nD({}, Fw), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Fw);
            else if (0 === this._getToolbarState()) {
              var Dw, uw;
              this._setToolbarState(1), null === (Dw = oU.__PosthogExtensions__) || void 0 === Dw || null === (uw = Dw.loadExternalDependency) || void 0 === uw || uw.call(Dw, this.instance, "toolbar", (ww => {
                if (ww) return xe.error("[Toolbar] Failed to load", ww), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Fw)
              })), rj(XP, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Fw)
              }))
            }
            return !0
          }
          _loadEditor(ww) {
            return this.loadToolbar(ww)
          }
          maybeLoadEditor() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ww, Pw, Uw)
          }
        }
      },
      yQ = nD({
        experiments: class ww {
          get _config() {
            return this._instance.config
          }
          constructor(Pw) {
            var Uw = this;
            this._instance = Pw, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Pw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Uw.getWebExperiments((Pw => {
                ww._logInfo("retrieved web experiments from the server"), Uw._flagToExperiments = new Map, Pw.forEach((Pw => {
                  if (Pw.feature_flag_key) {
                    var Fw;
                    Uw._flagToExperiments && (ww._logInfo("setting flag key ", Pw.feature_flag_key, " to web experiment ", Pw), null === (Fw = Uw._flagToExperiments) || void 0 === Fw || Fw.set(Pw.feature_flag_key, Pw));
                    const Dw = Uw._instance.getFeatureFlag(Pw.feature_flag_key);
                    HU(Dw) && Pw.variants[Dw] && Uw._applyTransforms(Pw.name, Dw, Pw.variants[Dw].transforms)
                  } else if (Pw.variants)
                    for (const Dw in Pw.variants) {
                      const Fw = Pw.variants[Dw];
                      ww._matchesTestVariant(Fw, Uw._instance) && Uw._applyTransforms(Pw.name, Dw, Fw.transforms)
                    }
                }))
              }), Pw)
            }, this._instance.onFeatureFlags((ww => {
              this.onFeatureFlags(ww)
            }))
          }
          initialize() {}
          onFeatureFlags(Pw) {
            if (this._is_bot()) ww._logInfo(UQ);
            else if (!this._config.disable_web_experiments) {
              if (mU(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ww._logInfo("applying feature flags", Pw), Pw.forEach((ww => {
                var Pw;
                if (this._flagToExperiments && (null === (Pw = this._flagToExperiments) || void 0 === Pw ? void 0 : Pw.has(ww))) {
                  var Uw;
                  const Pw = this._instance.getFeatureFlag(ww),
                    Fw = null === (Uw = this._flagToExperiments) || void 0 === Uw ? void 0 : Uw.get(ww);
                  Pw && (null == Fw ? void 0 : Fw.variants[Pw]) && this._applyTransforms(Fw.name, Pw, Fw.variants[Pw].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Pw = ww.getWindowLocation();
            if (null == Pw ? void 0 : Pw.search) {
              const Uw = Ro(null == Pw ? void 0 : Pw.search, "__experiment_id"),
                Fw = Ro(null == Pw ? void 0 : Pw.search, "__experiment_variant");
              Uw && Fw && (ww._logInfo(`previewing web experiments ${Uw} && ${Fw}`), this.getWebExperiments((ww => {
                this._showPreviewWebExperiment(parseInt(Uw), Fw, ww)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ww, Pw, Uw) {
            if (this._config.disable_web_experiments && !Uw) return ww([]);
            const Fw = this._instance.get_property("$web_experiments");
            if (Fw && !Pw) return ww(Fw);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Pw => ww(200 === Pw.statusCode && Pw.json && Pw.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Pw, Uw, Fw) {
            const Dw = Fw.filter((ww => ww.id === Pw));
            Dw && Dw.length > 0 && (ww._logInfo(`Previewing web experiment [${Dw[0].name}] with variant [${Uw}]`), this._applyTransforms(Dw[0].name, Uw, Dw[0].variants[Uw].transforms))
          }
          static _matchesTestVariant(Pw, Uw) {
            return !mU(Pw.conditions) && ww._matchUrlConditions(Pw, Uw) && ww._matchUTMConditions(Pw)
          }
          static _matchUrlConditions(Pw, Uw) {
            var Fw;
            if (mU(Pw.conditions) || mU(null === (Fw = Pw.conditions) || void 0 === Fw ? void 0 : Fw.url)) return !0;
            const Dw = ww.getWindowLocation();
            if (Dw) {
              var uw, jw, pw;
              const ww = Mp(Uw, Dw.href);
              return !(null === (uw = Pw.conditions) || void 0 === uw ? void 0 : uw.url) || FQ[null !== (jw = null === (pw = Pw.conditions) || void 0 === pw ? void 0 : pw.urlMatchType) && void 0 !== jw ? jw : "icontains"](Pw.conditions.url, ww)
            }
            return !1
          }
          static getWindowLocation() {
            return null == XP ? void 0 : XP.location
          }
          static _matchUTMConditions(ww) {
            var Pw;
            if (mU(ww.conditions) || mU(null === (Pw = ww.conditions) || void 0 === Pw ? void 0 : Pw.utm)) return !0;
            const Uw = Io();
            if (Uw.utm_source) {
              var Fw, Dw, uw, jw, pw, ow, Lw, Kw;
              const Pw = !(null === (Fw = ww.conditions) || void 0 === Fw || null === (Fw = Fw.utm) || void 0 === Fw ? void 0 : Fw.utm_campaign) || (null === (Dw = ww.conditions) || void 0 === Dw || null === (Dw = Dw.utm) || void 0 === Dw ? void 0 : Dw.utm_campaign) == Uw.utm_campaign,
                tw = !(null === (uw = ww.conditions) || void 0 === uw || null === (uw = uw.utm) || void 0 === uw ? void 0 : uw.utm_source) || (null === (jw = ww.conditions) || void 0 === jw || null === (jw = jw.utm) || void 0 === jw ? void 0 : jw.utm_source) == Uw.utm_source,
                ew = !(null === (pw = ww.conditions) || void 0 === pw || null === (pw = pw.utm) || void 0 === pw ? void 0 : pw.utm_medium) || (null === (ow = ww.conditions) || void 0 === ow || null === (ow = ow.utm) || void 0 === ow ? void 0 : ow.utm_medium) == Uw.utm_medium,
                Qw = !(null === (Lw = ww.conditions) || void 0 === Lw || null === (Lw = Lw.utm) || void 0 === Lw ? void 0 : Lw.utm_term) || (null === (Kw = ww.conditions) || void 0 === Kw || null === (Kw = Kw.utm) || void 0 === Kw ? void 0 : Kw.utm_term) == Uw.utm_term;
              return Pw && ew && Qw && tw
            }
            return !1
          }
          static _logInfo(ww) {
            for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
            xj.info(`[WebExperiments] ${ww}`, Uw)
          }
          _applyTransforms(Pw, Uw, Fw) {
            this._is_bot() ? ww._logInfo(UQ) : "control" !== Uw ? Fw.forEach((Fw => {
              if (Fw.selector) {
                var Dw;
                ww._logInfo(`applying transform of variant ${Uw} for experiment ${Pw} `, Fw);
                const uw = null === (Dw = document) || void 0 === Dw ? void 0 : Dw.querySelectorAll(Fw.selector);
                null == uw || uw.forEach((ww => {
                  const Pw = ww;
                  Fw.html && (Pw.innerHTML = Fw.html), Fw.css && Pw.setAttribute("style", Fw.css)
                }))
              }
            })) : ww._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return bP && this._instance ? bK(bP, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, zQ),
      RQ = {
        conversations: class {
          constructor(ww) {
            this._instance = ww, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ww) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ww.ok, !ww.ok) return;
            const Pw = ww.config.conversations;
            mU(Pw) || (zU(Pw) ? this._isConversationsEnabled = Pw : (this._isConversationsEnabled = Pw.enabled, this._remoteConfig = Pw), this.loadIfEnabled())
          }
          reset() {
            var ww;
            null === (ww = this._conversationsManager) || void 0 === ww || ww.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Ij(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ww = null == oU ? void 0 : oU.__PosthogExtensions__;
            if (ww && !dU(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Pw = ww.initConversations;
                  if (Pw) return this._completeInitialization(Pw), void(this._isInitializing = !1);
                  const Uw = ww.loadExternalDependency;
                  if (!Uw) return void this._handleLoadError(yP);
                  Uw(this._instance, "conversations", (Pw => {
                    Pw || !ww.initConversations ? this._handleLoadError("Could not load conversations script", Pw) : this._completeInitialization(ww.initConversations), this._isInitializing = !1
                  }))
                } catch (ww) {
                  this._handleLoadError("Error initializing conversations", ww), this._isInitializing = !1
                }
              } else DQ.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ww) {
            if (this._remoteConfig) try {
              this._conversationsManager = ww(this._remoteConfig, this._instance), this._loadFailed = !1, DQ.info("Conversations loaded successfully")
            } catch (ww) {
              this._handleLoadError("Error completing conversations initialization", ww)
            } else DQ.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ww, Pw) {
            DQ.error(ww, Pw), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : DQ.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !MU(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Ij(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : dU(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? mU(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == oU ? void 0 : oU.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ww, Pw;
            return null !== (ww = null === (Pw = this._conversationsManager) || void 0 === Pw ? void 0 : Pw.isVisible()) && void 0 !== ww && ww
          }
          sendMessage(ww, Pw, Uw) {
            var Fw = this;
            return cU((function*() {
              return Fw._conversationsManager ? Fw._conversationsManager.sendMessage(ww, Pw, Uw) : (DQ.warn(uQ), null)
            }))()
          }
          getMessages(ww, Pw) {
            var Uw = this;
            return cU((function*() {
              return Uw._conversationsManager ? Uw._conversationsManager.getMessages(ww, Pw) : (DQ.warn(uQ), null)
            }))()
          }
          markAsRead(ww) {
            var Pw = this;
            return cU((function*() {
              return Pw._conversationsManager ? Pw._conversationsManager.markAsRead(ww) : (DQ.warn(uQ), null)
            }))()
          }
          getTickets(ww) {
            var Pw = this;
            return cU((function*() {
              return Pw._conversationsManager ? Pw._conversationsManager.getTickets(ww) : (DQ.warn(uQ), null)
            }))()
          }
          requestRestoreLink(ww) {
            var Pw = this;
            return cU((function*() {
              return Pw._conversationsManager ? Pw._conversationsManager.requestRestoreLink(ww) : (DQ.warn(uQ), null)
            }))()
          }
          restoreFromToken(ww) {
            var Pw = this;
            return cU((function*() {
              return Pw._conversationsManager ? Pw._conversationsManager.restoreFromToken(ww) : (DQ.warn(uQ), null)
            }))()
          }
          restoreFromUrlToken() {
            var ww = this;
            return cU((function*() {
              return ww._conversationsManager ? ww._conversationsManager.restoreFromUrlToken() : (DQ.warn(uQ), null)
            }))()
          }
          getCurrentTicketId() {
            var ww, Pw;
            return null !== (ww = null === (Pw = this._conversationsManager) || void 0 === Pw ? void 0 : Pw.getCurrentTicketId()) && void 0 !== ww ? ww : null
          }
          getWidgetSessionId() {
            var ww, Pw;
            return null !== (ww = null === (Pw = this._conversationsManager) || void 0 === Pw ? void 0 : Pw.getWidgetSessionId()) && void 0 !== ww ? ww : null
          }
          _onIdentityChanged() {
            var ww;
            null === (ww = this._conversationsManager) || void 0 === ww || ww.setIdentity()
          }
          _onIdentityCleared() {
            var ww;
            null === (ww = this._conversationsManager) || void 0 === ww || ww.clearIdentity()
          }
        }
      },
      OQ = {
        logs: class extends QQ {
          constructor(ww) {
            super({
              get() {
                var Pw;
                return null == ww || null === (Pw = ww.config) || void 0 === Pw ? void 0 : Pw.logs
              },
              captureHintKey: Rw,
              get remoteConfigWillArrive() {
                var Pw, Uw;
                return !(null === (Pw = ww._shouldDisableFlags) || void 0 === Pw ? void 0 : Pw.call(ww)) || !!(null === (Uw = oU._POSTHOG_REMOTE_CONFIG) || void 0 === Uw || null === (Uw = Uw[ww.config.token]) || void 0 === Uw ? void 0 : Uw.config)
              }
            }, (() => function(ww) {
              var Pw;
              const Uw = {};
              if (Uw.distinctId = ww.get_distinct_id(), ww.sessionManager) {
                const {
                  sessionId: Pw,
                  windowId: Fw,
                  sessionStartTimestamp: Dw,
                  lastActivityTimestamp: uw
                } = ww.sessionManager.checkAndGetSessionAndWindowId(!0);
                Uw.sessionId = Pw, Uw.windowId = Fw, mU(Dw) || (Uw.sessionStartTimestamp = Dw), mU(uw) || (Uw.lastActivityTimestamp = uw)
              }
              if ((null == oU || null === (Pw = oU.location) || void 0 === Pw ? void 0 : Pw.href) && (Uw.currentUrl = ww.config.disable_capture_url_hashes ? tD(oU.location.href) : oU.location.href), ww.featureFlags) {
                const Pw = ww.featureFlags.getFlags();
                Pw && Pw.length > 0 && (Uw.activeFeatureFlags = Pw)
              }
              return Uw
            }(ww))), this._instance = ww, this.name = lt, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ww = Gj("[logs]"),
              Pw = null == oU ? void 0 : oU.__PosthogExtensions__;
            if (!Pw) return void ww.error("PostHog Extensions not found.");
            const Uw = Pw.loadExternalDependency;
            if (Uw) return ww => {
              Uw(this._instance, "logs", (Uw => {
                const Fw = Pw.logs;
                ww(Uw, (null == Fw ? void 0 : Fw.initializeLogs) ? {
                  initialize: ww => Fw.initializeLogs(ww),
                  replay(ww, Pw) {
                    var Uw;
                    return null === (Uw = Fw.replayConsoleBuffer) || void 0 === Uw ? void 0 : Uw.call(Fw, ww, Pw)
                  }
                } : void 0)
              }))
            };
            ww.error(yP)
          }
        }
      },
      cQ = {
        metrics: class {
          constructor(ww) {
            this._instance = ww, this._logger = Gj("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ww;
            if (this._disposed) return;
            const Pw = !!(null === (ww = this._instance.config.metrics) || void 0 === ww ? void 0 : ww.network);
            Pw && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ww => {
              let Pw = !0;
              const Uw = () => Pw ? (ww => {
                  var Pw;
                  const Uw = null === (Pw = ww.config.metrics) || void 0 === Pw ? void 0 : Pw.network;
                  return !0 === Uw ? {} : Uw || void 0
                })(ww) : void 0,
                Fw = aQ(ww, Uw),
                Dw = AQ(ww, Uw);
              return () => {
                Pw = !1, Fw(), Dw()
              }
            })(this._instance) : !Pw && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ww;
            const Pw = null === (ww = this._instance) || void 0 === ww || null === (ww = ww.config) || void 0 === ww ? void 0 : ww.metrics;
            var Uw;
            return this._core && this._resolvedFrom === Pw || (null === (Uw = this._core) || void 0 === Uw || Uw.reset(), this._resolvedFrom = Pw, this._core = new ij(this._createHost(), function(ww) {
              var Pw, Uw, Fw, Dw, uw;
              const jw = null == ww ? void 0 : ww.resourceAttributes;
              return {
                serviceName: null !== (Pw = null == jw ? void 0 : jw["service.name"]) && void 0 !== Pw ? Pw : null == ww ? void 0 : ww.serviceName,
                serviceVersion: null !== (Uw = null == jw ? void 0 : jw["service.version"]) && void 0 !== Uw ? Uw : null == ww ? void 0 : ww.serviceVersion,
                environment: null !== (Fw = null == jw ? void 0 : jw["deployment.environment"]) && void 0 !== Fw ? Fw : null == ww ? void 0 : ww.environment,
                resourceAttributes: jw,
                beforeSend: null == ww ? void 0 : ww.beforeSend,
                flushIntervalMs: null !== (Dw = null == ww ? void 0 : ww.flushIntervalMs) && void 0 !== Dw ? Dw : 1e4,
                maxSeriesPerFlush: null !== (uw = null == ww ? void 0 : ww.maxSeriesPerFlush) && void 0 !== uw ? uw : 1e3
              }
            }(Pw), this._logger)), this._core
          }
          count(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Uw = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ww, Pw, Uw)
          }
          gauge(ww, Pw, Uw) {
            this._getCore().gauge(ww, Pw, Uw)
          }
          histogram(ww, Pw, Uw) {
            this._getCore().histogram(ww, Pw, Uw)
          }
          flush(ww) {
            if (!this._core) return Promise.resolve();
            if (ww) {
              const Pw = this._core.drainWindow();
              return Pw && this._sendMetricsBatch(Pw, ww), Promise.resolve()
            }
            return this._core.flush().catch((ww => this._logger.error("PostHog metrics flush failed:", ww)))
          }
          reset() {
            var ww;
            null === (ww = this._core) || void 0 === ww || ww.reset()
          }
          dispose() {
            var ww, Pw;
            this._disposed = !0, null === (ww = this._stopNetworkMetrics) || void 0 === ww || ww.call(this), this._stopNetworkMetrics = void 0, null === (Pw = this._core) || void 0 === Pw || Pw.reset()
          }
          _createHost() {
            const ww = this._instance,
              Pw = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ww.is_capturing()
              },
              _sendMetricsBatch: ww => Pw._sendMetricsBatch(ww),
              getLibraryId: () => uw.LIB_NAME,
              getLibraryVersion: () => uw.LIB_VERSION
            }
          }
          _sendMetricsBatch(ww, Pw) {
            return new Promise((Uw => {
              let Fw = !1;
              const Dw = ww => {
                  Fw || (Fw = !0, clearTimeout(uw), Uw(ww))
                },
                uw = setTimeout((() => Dw({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(nD(nD({
                method: "POST",
                url: this._metricsUrl(),
                data: ww,
                compression: "best-available",
                batchKey: "metrics"
              }, Pw && {
                transport: Pw
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ww) {
                  const Pw = ww.statusCode;
                  if (Pw >= 200 && 300 > Pw) Dw({
                    kind: "ok"
                  });
                  else if (413 === Pw) Dw({
                    kind: "too-large"
                  });
                  else if (0 !== Pw && 408 !== Pw && 429 !== Pw && 500 > Pw) Dw({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Pw}`)
                  });
                  else {
                    var Uw;
                    Dw({
                      kind: "retry-later",
                      error: null !== (Uw = ww.error) && void 0 !== Uw ? Uw : new Error(`metrics request failed with status ${Pw}`)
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
      TQ = {
        webMCP: class {
          constructor(ww) {
            this._instance = ww, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ww = null == wU ? void 0 : wU.modelContext;
            if (!ww || !aU(ww.registerTool)) return;
            const Pw = lQ.get(ww);
            if (Pw) return Pw.instances.add(this._instance), void(this._isPatched = !0);
            const Uw = {
                instances: new Set([this._instance])
              },
              Fw = ww.registerTool,
              Dw = this;
            je(ww, "registerTool", (ww => {
              const Pw = ww;
              return function(ww) {
                let Fw = ww;
                for (var uw = arguments.length, jw = new Array(uw > 1 ? uw - 1 : 0), pw = 1; pw < uw; pw++) jw[pw - 1] = arguments[pw];
                try {
                  Fw = Dw._wrapTool(ww, Uw)
                } catch (Uw) {
                  return Pw.call(this, ww, ...jw)
                }
                return Pw.call(this, Fw, ...jw)
              }
            })), ww.registerTool !== Fw && (lQ.set(ww, Uw), this._isPatched = !0)
          }
          _wrapTool(ww, Pw) {
            if (!ww || !aU(ww.execute)) return ww;
            const Uw = ww.execute,
              Fw = this,
              {
                tool: Dw,
                injected: uw
              } = function(ww, Pw) {
                const Uw = {
                    intent: !1,
                    model: !1
                  },
                  Fw = ww.inputSchema;
                if (! function(ww) {
                    return !!dU(ww) || AU(ww) && Object.keys(ww).every((ww => dQ.has(ww) || ww.startsWith("x-"))) && !0 !== ww.additionalProperties && !AU(ww.additionalProperties) && (!ww.type || "object" === ww.type) && (!ww.properties || AU(ww.properties)) && (!ww.required || sU(ww.required))
                  }(Fw)) return {
                  tool: mQ(ww),
                  injected: Uw
                };
                const Dw = (null == Fw ? void 0 : Fw.properties) || {},
                  uw = ww => MQ(Dw, ww) || sU(null == Fw ? void 0 : Fw.required) && Fw.required.includes(ww);
                if (Uw.intent = Pw.intent && !uw("context"), Uw.model = Pw.model && !uw("llm_model"), !Uw.intent && !Uw.model) return {
                  tool: mQ(ww),
                  injected: Uw
                };
                const jw = nD({}, Dw),
                  pw = sU(null == Fw ? void 0 : Fw.required) ? [...Fw.required] : [];
                return Uw.intent && (jw.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, pw.includes("context") || pw.push("context")), Uw.model && (jw.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, pw.includes("llm_model") || pw.push("llm_model")), {
                  tool: mQ(ww, nD(nD({}, Fw), {}, {
                    type: (null == Fw ? void 0 : Fw.type) || "object",
                    properties: jw,
                    required: pw
                  })),
                  injected: Uw
                }
              }(ww, function(ww) {
                const Pw = {
                  intent: !1,
                  model: !1
                };
                for (const Uw of ww.instances) {
                  const ww = qQ(Uw.config.capture_webmcp);
                  Pw.intent || (Pw.intent = !0 === (null == ww ? void 0 : ww.intent)), Pw.model || (Pw.model = !0 === (null == ww ? void 0 : ww.model))
                }
                return Pw
              }(Pw));
            return Object.defineProperty(Dw, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var jw = arguments.length, pw = new Array(jw), ow = 0; ow < jw; ow++) pw[ow] = arguments[ow];
                const Lw = new Date,
                  Kw = function(ww, Pw) {
                    if (!AU(ww)) return {};
                    try {
                      const Uw = Pw.intent ? fQ(ww.context, 2048, !0) : void 0,
                        Fw = Pw.model ? fQ(ww.llm_model, 256) : void 0;
                      return nD(nD({}, Uw && "{}" !== Uw ? {
                        intent: Uw
                      } : {}), Fw && "unknown" !== Fw.toLowerCase() ? {
                        model: Fw
                      } : {})
                    } catch (ww) {
                      return {}
                    }
                  }(pw[0], uw),
                  tw = function(ww, Pw) {
                    const Uw = ww[0];
                    if (!AU(Uw)) return ww;
                    try {
                      const Fw = Pw.intent && MQ(Uw, "context"),
                        Dw = Pw.model && MQ(Uw, "llm_model");
                      if (!Fw && !Dw) return ww;
                      const uw = nD({}, Uw);
                      return Fw && delete uw.context, Dw && delete uw.llm_model, [uw, ...ww.slice(1)]
                    } catch (Pw) {
                      return ww
                    }
                  }(pw, uw);
                let ew;
                try {
                  ew = Uw.apply(this === Dw ? ww : this, tw)
                } catch (ww) {
                  throw Fw._captureToolCall(Pw, Dw, Lw, !0, Kw), ww
                }
                return (Qw = ew) && "function" == typeof Qw.then ? Promise.resolve(ew).then((ww => (Fw._captureToolCall(Pw, Dw, Lw, BQ(ww), Kw), ww)), (ww => {
                  throw Fw._captureToolCall(Pw, Dw, Lw, !0, Kw), ww
                })) : (Fw._captureToolCall(Pw, Dw, Lw, BQ(ew), Kw), ew);
                var Qw
              }
            }), Dw
          }
          _captureToolCall(ww, Pw, Uw, Fw, Dw) {
            const uw = Date.now() - Uw.getTime();
            for (const jw of ww.instances) {
              const pw = qQ(jw.config.capture_webmcp);
              if (pw) try {
                jw.capture("$mcp_tool_call", nD(nD({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Pw.name,
                  $mcp_resource_name: Pw.name,
                  $mcp_tool_description: Pw.description,
                  $mcp_server_name: null == PU ? void 0 : PU.hostname,
                  $mcp_duration_ms: uw,
                  $mcp_is_error: Fw
                }, pw.intent && Dw.intent ? {
                  $mcp_intent: Dw.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), pw.model && Dw.model ? {
                  $mcp_llm_model: Dw.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Uw
                })
              } catch (ww) {
                continue
              }
            }
          }
        }
      };
    rt.__defaultExtensionClasses = nD({}, nD(nD(nD(nD(nD(nD(nD(nD(nD(nD(nD(nD(nD(nD({}, zQ), YQ), SQ), iQ), kQ), xQ), vQ), GQ), CQ), yQ), RQ), OQ), cQ), TQ));
    const JQ = function() {
      uw.SDK_DIST_CHANNEL = "npm";
      const ww = Mt[Rt] = new rt;
      return function() {
        function ww() {
          ww.done || (ww.done = !0, CK = !1, Cj(Mt, (function(ww) {
            ww._dom_loaded()
          })))
        }(null == wU ? void 0 : wU.addEventListener) ? "complete" === wU.readyState ? ww() : rj(wU, "DOMContentLoaded", ww, {
          capture: !1
        }): XP && xj.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ww
    }()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);