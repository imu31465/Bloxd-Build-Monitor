export const id = 310;
export const ids = [310];
export const modules = {
  43337: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => sd,
      d: () => YK
    });
    const tU = "0.9.4",
      aU = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: tU
      };
    var gU = aU;
    const pU = "$early_access_features",
      nU = "$active_feature_flags",
      NU = "$feature_flag_details",
      dU = "$feature_flag_errors",
      AU = "$feature_flag_evaluated_at",
      oU = "$feature_flag_request_id",
      WU = "$minimal_flag_called_events",
      KU = "$enabled_feature_flags",
      xU = "$stored_group_properties",
      LU = "$stored_person_properties",
      eU = "$flag_call_reported",
      bU = "$flag_call_reported_session_id",
      qU = "$feature_flag_payloads",
      CU = "$override_feature_flags",
      vU = "$override_feature_flag_payloads",
      iU = "visibilitychange",
      sU = "$people_distinct_id",
      GU = "distinct_id",
      PU = "$device_id",
      hU = "$device_model",
      EU = "__alias",
      yU = "__cmpns",
      cU = "$fbc",
      zU = "$fbc_persistence",
      JU = "$fbp",
      SU = "$fbp_persistence",
      ZU = "__timers",
      jU = "$autocapture_disabled_server_side",
      QU = "$heatmaps_enabled_server_side",
      rU = "$exception_capture_enabled_server_side",
      IU = "$error_tracking_suppression_rules",
      kU = "$error_tracking_capture_extension_exceptions",
      BU = "$web_vitals_enabled_server_side",
      MU = "$dead_clicks_enabled_server_side",
      XU = "$product_tours_enabled_server_side",
      RU = "$logs_capture_enabled_server_side",
      fU = "$web_vitals_allowed_metrics",
      lU = "$session_recording_remote_config",
      OU = "$session_recording_enabled_server_side",
      TU = "$replay_sample_rate",
      HU = "$replay_override_sampling",
      mU = "$replay_override_linked_flag",
      wU = "$replay_override_url_trigger",
      YU = "$replay_override_event_trigger",
      VU = "$sesid",
      DU = "$session_is_sampled",
      Uu = "$session_past_minimum_duration",
      uu = "$session_recording_url_trigger_activated_session",
      Fu = "$session_recording_event_trigger_activated_session",
      tu = "$debug_first_full_snapshot_timestamp",
      au = "$sess_rec_flush_size",
      gu = "$groups",
      pu = "$surveys",
      nu = "$surveys_loaded_at",
      Nu = "$surveys_activated",
      du = "$surveys_activated_session",
      Au = "$surveys_activated_timestamps",
      ou = "ph_product_tours",
      Wu = "$product_tours_activated",
      Ku = "$product_tours_activated_session",
      xu = "$conversations_widget_session_id",
      Lu = "$conversations_ticket_id",
      eu = "$conversations_widget_state",
      bu = "$conversations_user_traits",
      qu = "$user_state",
      Cu = "$client_session_props",
      vu = "$capture_rate_limit",
      iu = "$initial_campaign_params",
      su = "$initial_referrer_info",
      Gu = "$initial_person_info",
      Pu = "$epp",
      hu = "$posthog_cookieless",
      Eu = "$cookieless_mode",
      yu = "$sdk_debug_extensions_init_method",
      cu = "$sdk_debug_extensions_init_time_ms",
      zu = "$sdk_debug_recording_script_not_loaded",
      Ju = "$sdk_debug_replay_stale_config",
      Su = "$sdk_debug_replay_event_trigger_status",
      Zu = "$sdk_debug_replay_linked_flag_trigger_status",
      ju = "$sdk_debug_replay_matched_recording_trigger_groups",
      Qu = "$sdk_debug_replay_pending_trigger_conditions",
      ru = "$sdk_debug_replay_remote_trigger_matching_config",
      Iu = "$sdk_debug_replay_trigger_groups_count",
      ku = "$sdk_debug_replay_url_trigger_status",
      Bu = "$session_recording_start_reason",
      Mu = "PostHog loadExternalDependency extension not found.",
      Xu = "anonymous",
      Ru = "identified",
      fu = "identified_only",
      lu = "beforeunload",
      Ou = "$pageview",
      Tu = "$pageleave",
      Hu = "$identify",
      mu = "$groupidentify",
      wu = "u" > typeof window ? window : void 0,
      Yu = "u" > typeof globalThis ? globalThis : wu,
      Vu = null == Yu ? void 0 : Yu.navigator,
      Du = null == Yu ? void 0 : Yu.document,
      UF = null == Yu ? void 0 : Yu.location,
      uF = null == Yu ? void 0 : Yu.fetch,
      FF = (null == Yu ? void 0 : Yu.XMLHttpRequest) && "withCredentials" in new Yu.XMLHttpRequest ? Yu.XMLHttpRequest : void 0,
      tF = null == Yu ? void 0 : Yu.AbortController,
      aF = null == Yu ? void 0 : Yu.CompressionStream,
      gF = null == Vu ? void 0 : Vu.userAgent,
      pF = "undefined" != typeof globalThis ? globalThis : wu;
    pF && "undefined" == typeof self && (pF.self = pF), pF && "undefined" == typeof File && (pF.File = function() {});
    const nF = null != wu ? wu : {};
    var NF = function(UU) {
        return UU.AnonymousId = "anonymous_id", UU.DistinctId = "distinct_id", UU.Props = "props", UU.EnablePersonProcessing = "enable_person_processing", UU.PersonMode = "person_mode", UU.FeatureFlagDetails = "feature_flag_details", UU.FeatureFlags = "feature_flags", UU.FeatureFlagPayloads = "feature_flag_payloads", UU.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", UU.BootstrapFeatureFlags = "bootstrap_feature_flags", UU.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", UU.OverrideFeatureFlags = "override_feature_flags", UU.Queue = "queue", UU.AiQueue = "ai_queue", UU.AiCaptureQueue = "ai_capture_queue", UU.LogsQueue = "logs_queue", UU.OptedOut = "opted_out", UU.SessionId = "session_id", UU.SessionStartTimestamp = "session_start_timestamp", UU.SessionLastTimestamp = "session_timestamp", UU.PersonProperties = "person_properties", UU.GroupProperties = "group_properties", UU.InstalledAppBuild = "installed_app_build", UU.InstalledAppVersion = "installed_app_version", UU.SessionReplay = "session_replay", UU.PushRegistered = "push_registered", UU.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", UU.SurveyLastSeenDate = "survey_last_seen_date", UU.SurveysInProgress = "surveys_in_progress", UU.SurveysSeen = "surveys_seen", UU.Surveys = "surveys", UU.RemoteConfig = "remote_config", UU.FlagsEndpointWasHit = "flags_endpoint_was_hit", UU.DeviceId = "device_id", UU
      }({}),
      dF = function(UU) {
        return UU.GZipJS = "gzip-js", UU.Base64 = "base64", UU
      }({});
    const AF = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      oF = ["token"];

    function WF(UU, uU) {
      return -1 !== UU.indexOf(uU)
    }
    const KF = function(UU) {
        return UU.trim()
      },
      xF = function(UU) {
        return UU.replace(/^\$/, "")
      };

    function LF(UU) {
      var uU;
      const FU = [];
      return null !== (uU = JSON.stringify(UU, (function(UU, uU) {
        if ("bigint" == typeof uU) return uU.toString();
        if ("function" != typeof uU && "symbol" != typeof uU) {
          if (uU instanceof Error) return {
            name: uU.name,
            message: uU.message,
            stack: uU.stack
          };
          if (uU && "object" == typeof uU) {
            for (; FU.length > 0 && FU[FU.length - 1] !== this;) FU.pop();
            if (FU.includes(uU)) return "[Circular]";
            FU.push(uU)
          }
          return uU
        }
      }))) && void 0 !== uU ? uU : "null"
    }
    const eF = Object.prototype,
      bF = eF.hasOwnProperty,
      qF = eF.toString,
      CF = Array.isArray || function(UU) {
        return "[object Array]" === qF.call(UU)
      },
      vF = UU => "function" == typeof UU,
      iF = UU => UU === Object(UU) && !CF(UU),
      sF = UU => {
        if (iF(UU)) {
          for (const uU in UU)
            if (bF.call(UU, uU)) return !1;
          return !0
        }
        return !1
      },
      GF = UU => void 0 === UU,
      PF = UU => "[object String]" == qF.call(UU),
      hF = UU => PF(UU) && 0 === UU.trim().length,
      EF = UU => null === UU,
      yF = UU => GF(UU) || EF(UU),
      cF = UU => "[object Number]" == qF.call(UU) && UU == UU,
      zF = UU => cF(UU) && UU > 0,
      JF = UU => "[object Boolean]" === qF.call(UU),
      SF = UU => WF(AF, UU),
      ZF = UU => WF(oF, UU);

    function jF(UU) {
      return null === UU || "object" != typeof UU
    }

    function QF(UU, uU) {
      return {}.toString.call(UU) === `[object ${uU}]`
    }

    function rF(UU) {
      switch ({}.toString.call(UU)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return kF(UU, Error)
      }
    }

    function IF(UU) {
      return "u" > typeof Event && kF(UU, Event)
    }

    function kF(UU, uU) {
      try {
        return UU instanceof uU
      } catch (UU) {
        return !1
      }
    }
    const BF = [!0, "true", 1, "1", "yes"],
      MF = UU => WF(BF, UU),
      XF = [!1, "false", 0, "0", "no"];

    function RF(UU, uU, FU, tU, aU, gU, pU) {
      try {
        var nU = UU[gU](pU),
          NU = nU.value
      } catch (UU) {
        return void FU(UU)
      }
      nU.done ? uU(NU) : Promise.resolve(NU).then(tU, aU)
    }

    function fF(UU) {
      return function() {
        var uU = this,
          FU = arguments;
        return new Promise((function(tU, aU) {
          var gU = UU.apply(uU, FU);

          function pU(UU) {
            RF(gU, tU, aU, pU, nU, "next", UU)
          }

          function nU(UU) {
            RF(gU, tU, aU, pU, nU, "throw", UU)
          }
          pU(void 0)
        }))
      }
    }
    const lF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      OF = new Map,
      TF = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!UU) return !1;
        const FU = function(UU, uU) {
            let FU = "";
            for (let tU = 0; uU.length > tU; tU++) {
              const UU = uU[tU];
              FU += UU.length + ":" + UU
            }
            return UU.length + ":" + UU + "|" + uU.length + ":" + FU
          }(UU, uU),
          tU = OF.get(FU);
        if (void 0 !== tU) return tU;
        const aU = UU.toLowerCase(),
          gU = lF.concat(uU).some((UU => -1 !== aU.indexOf(UU.toLowerCase())));
        return 256 > OF.size || OF.clear(), OF.set(FU, gU), gU
      };

    function HF(UU, uU, FU, tU, aU) {
      return uU > FU && (tU.warn("min cannot be greater than max."), uU = FU), cF(UU) ? UU > FU ? (tU.warn(" cannot be  greater than max: " + FU + ". Using max value instead."), FU) : uU > UU ? (tU.warn(" cannot be less than min: " + uU + ". Using min value instead."), uU) : UU : (tU.warn(" must be a number. using max or fallback. max: " + FU + ", fallback: " + aU), HF(null != aU ? aU : FU, uU, FU, tU))
    }
    var mF = class {
      constructor(UU) {
        this._buckets = {}, this._onBucketRateLimited = UU._onBucketRateLimited, this._bucketSize = HF(UU.bucketSize, 0, 100, UU._logger), this._refillRate = HF(UU.refillRate, 0, this._bucketSize, UU._logger), this._refillInterval = HF(UU.refillInterval, 0, 864e5, UU._logger)
      }
      _applyRefill(UU, uU) {
        const FU = Math.floor((uU - UU.lastAccess) / this._refillInterval);
        FU > 0 && (UU.tokens = Math.min(UU.tokens + FU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + FU * this._refillInterval)
      }
      consumeRateLimit(UU) {
        var uU;
        const FU = Date.now(),
          tU = String(UU);
        let aU = this._buckets[tU];
        return aU ? this._applyRefill(aU, FU) : (aU = {
          tokens: this._bucketSize,
          lastAccess: FU
        }, this._buckets[tU] = aU), 0 === aU.tokens || (aU.tokens--, 0 === aU.tokens && (null === (uU = this._onBucketRateLimited) || void 0 === uU || uU.call(this, UU)), 0 === aU.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const wF = "Mobile",
      YF = "Android",
      VF = "Tablet",
      DF = "Android Tablet",
      Ut = "iPad",
      ut = "Apple Watch",
      Ft = "Safari",
      tt = "BlackBerry",
      gt = "Samsung Internet",
      pt = "Chrome",
      nt = "Chrome iOS",
      Nt = "Internet Explorer",
      dt = "Internet Explorer Mobile",
      At = "Opera",
      ot = "Microsoft Edge",
      Wt = "Firefox",
      Kt = "Firefox iOS",
      xt = "Nintendo",
      Lt = "PlayStation",
      et = "Xbox",
      bt = "Android Mobile",
      qt = "Mobile Safari",
      Ct = "Windows",
      vt = "Windows Phone",
      it = "Nokia",
      st = "Ouya",
      Gt = "Generic " + wF.toLowerCase(),
      Pt = "Generic " + VF.toLowerCase(),
      ht = "Konqueror",
      Et = "Oculus Browser",
      yt = "Vivaldi",
      ct = "Yandex",
      zt = "Whale",
      Jt = "DuckDuckGo",
      St = "Pale Moon",
      Zt = "Waterfox",
      jt = "Brave",
      Qt = "Claude",
      rt = "Codex",
      It = "ChatGPT",
      kt = "Google Search App",
      Bt = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Mt = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Xt = new RegExp(et, "i"),
      Rt = new RegExp("PlayStation \\w+", "i"),
      ft = new RegExp("Nintendo \\w+", "i"),
      lt = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Ot = {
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
      Tt = function(UU, uU, FU, tU) {
        uU = uU || "";
        const aU = function(UU) {
          return (null == UU ? void 0 : UU.brave) ? jt : null
        }(FU);
        return aU || ((null == tU ? void 0 : tU.detectGoogleSearchApp) && WF(UU, "GSA/") ? kt : WF(UU, " OPR/") && WF(UU, "Mini") ? "Opera Mini" : WF(UU, " OPR/") ? At : lt.test(UU) ? tt : WF(UU, "IEMobile") || WF(UU, "WPDesktop") ? dt : WF(UU, "OculusBrowser") ? Et : WF(UU, "SamsungBrowser") ? gt : WF(UU, "Edge") || WF(UU, "Edg/") ? ot : WF(UU, "Vivaldi/") ? yt : WF(UU, "YaBrowser/") ? ct : WF(UU, "Whale/") ? zt : WF(UU, "DuckDuckGo/") || WF(UU, "Ddg/") ? Jt : WF(UU, "Claude/") ? Qt : WF(UU, "Codex/") ? rt : WF(UU, "ChatGPT/") ? It : WF(UU, "FBIOS") ? "Facebook Mobile" : WF(UU, "UCWEB") || WF(UU, "UCBrowser") ? "UC Browser" : WF(UU, "CriOS") ? nt : WF(UU, "CrMo") || WF(UU, pt) ? pt : WF(UU, YF) && WF(UU, Ft) ? bt : WF(UU, "FxiOS") ? Kt : WF(UU.toLowerCase(), ht.toLowerCase()) ? ht : WF(UU, "Brave/") ? jt : ((UU, uU) => uU && WF(uU, "Apple") || function(UU) {
          return WF(UU, Ft) && !WF(UU, pt) && !WF(UU, YF)
        }(UU))(UU, uU) ? WF(UU, wF) ? qt : Ft : WF(UU, "PaleMoon/") ? St : WF(UU, "Waterfox/") ? Zt : WF(UU, Wt) ? Wt : WF(UU, "MSIE") || WF(UU, "Trident/") ? Nt : WF(UU, "Gecko") ? Wt : "")
      },
      Ht = {
        [dt]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [ot]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [pt]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [nt]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Ft]: [Bt],
        [qt]: [Bt],
        [At]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Wt]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Kt]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [ht]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [tt]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Bt],
        [bt]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [gt]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Et]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [yt]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [ct]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [zt]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [jt]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Qt]: [Mt],
        [rt]: [Mt],
        [It]: [Mt],
        [Jt]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [St]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Zt]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [kt]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Nt]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      mt = function(UU, uU, FU, tU) {
        const aU = Tt(UU, uU, FU, tU),
          gU = Ht[aU];
        if (GF(gU)) return null;
        for (let pU = 0; gU.length > pU; pU++) {
          const uU = UU.match(gU[pU]);
          if (uU) return parseFloat(uU[uU.length - 2])
        }
        return null
      },
      wt = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), UU => [et, UU && UU[1] || ""]],
        [new RegExp(xt, "i"), [xt, ""]],
        [new RegExp(Lt, "i"), [Lt, ""]],
        [lt, [tt, ""]],
        [new RegExp(Ct, "i"), (UU, uU) => {
          if (/Phone/.test(uU) || /WPDesktop/.test(uU)) return [vt, ""];
          if (new RegExp(wF).test(uU) && !/IEMobile\b/.test(uU)) return ["Windows Mobile", ""];
          const FU = /Windows NT ([0-9.]+)/i.exec(uU);
          if (FU && FU[1]) {
            let UU = Ot[FU[1]] || "";
            return /arm/i.test(uU) && (UU = "RT"), [Ct, UU]
          }
          return [Ct, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, UU => UU && UU[3] ? ["iOS", [UU[3], UU[4], UU[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, UU => {
          let uU = "";
          return UU && UU.length >= 3 && (uU = GF(UU[2]) ? UU[3] : UU[2]), ["watchOS", uU]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), UU => UU && UU[2] ? [YF, [UU[2], UU[3], UU[4] || "0"].join(".")] : [YF, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, UU => {
          const uU = ["Mac OS X", ""];
          return UU && UU[1] && (uU[1] = [UU[1], UU[2], UU[3] || "0"].join(".")), uU
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Yt = function(UU) {
        for (let uU = 0; wt.length > uU; uU++) {
          const [FU, tU] = wt[uU], aU = FU.exec(UU), gU = aU && (vF(tU) ? tU(aU, UU) : tU);
          if (gU) return gU
        }
        return ["", ""]
      },
      Vt = function(UU) {
        return ft.test(UU) ? xt : Rt.test(UU) ? Lt : Xt.test(UU) ? et : new RegExp(st, "i").test(UU) ? st : new RegExp("(Windows Phone|WPDesktop)", "i").test(UU) ? vt : /iPad/.test(UU) ? Ut : /iPod/.test(UU) ? "iPod Touch" : /iPhone/.test(UU) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(UU) ? ut : lt.test(UU) ? tt : /(kobo)\s(ereader|touch)/i.test(UU) ? "Kobo" : new RegExp(it, "i").test(UU) ? it : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(UU) || /(kf[a-z]+)( bui|\)).+silk\//i.test(UU) ? "Kindle Fire" : /(Android|ZTE)/i.test(UU) ? new RegExp(wF).test(UU) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(UU) || /pixel[\daxl ]{1,6}/i.test(UU) && !/pixel c/i.test(UU) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(UU) || /lmy47v/i.test(UU) && !/QTAQZ3/i.test(UU) ? YF : DF : new RegExp("(pda|Mobile)", "i").test(UU) ? Gt : new RegExp(VF, "i").test(UU) && !new RegExp("Tablet pc", "i").test(UU) ? Pt : ""
      },
      Dt = function(UU, uU) {
        var FU;
        const tU = Vt(UU);
        return tU === Ut || tU === DF || "Kobo" === tU || "Kindle Fire" === tU || tU === Pt ? VF : tU === xt || tU === et || tU === Lt || tU === st ? "Console" : tU === ut ? "Wearable" : tU ? wF : "Android" === (null == uU ? void 0 : uU.userAgentDataPlatform) && (null !== (FU = null == uU ? void 0 : uU.maxTouchPoints) && void 0 !== FU ? FU : 0) > 0 ? 600 > Math.min(null !== (aU = null == uU ? void 0 : uU.screenWidth) && void 0 !== aU ? aU : 0, null !== (gU = null == uU ? void 0 : uU.screenHeight) && void 0 !== gU ? gU : 0) / (null !== (pU = null == uU ? void 0 : uU.devicePixelRatio) && void 0 !== pU ? pU : 1) ? wF : VF : "Desktop";
        var aU, gU, pU
      },
      Ua = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      ua = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ua],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ua],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ua],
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
      Fa = "[Truncated]",
      ta = "[Unserializable]";

    function aa(UU) {
      let uU = "";
      for (let FU = 0; UU.length > FU; FU++) {
        const tU = UU.charCodeAt(FU);
        if (55296 > tU || tU > 56319) uU += 56320 > tU || tU > 57343 ? UU[FU] : "\ufffd";
        else {
          const tU = UU.charCodeAt(FU + 1);
          56320 > tU || tU > 57343 ? uU += "\ufffd" : (uU += UU[FU] + UU[FU + 1], FU++)
        }
      }
      return uU
    }

    function ga(UU, uU) {
      if (!uU) return UU;
      let FU = [];
      try {
        FU = Object.keys(uU)
      } catch (UU) {
        FU = []
      }
      for (const tU of FU) {
        let FU;
        try {
          FU = uU[tU]
        } catch (UU) {
          FU = ta
        }
        Object.defineProperty(UU, tU, {
          value: FU,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return UU
    }
    Date, Date;
    const pa = 3e5;
    var na = class {
      record(UU) {
        if ("too-large" === UU.kind) return;
        if ("retry-later" !== UU.kind) return void this.reset();
        if (!UU.retryAfterMs) return;
        const uU = this.isOpen(),
          FU = Date.now(),
          tU = Math.min(UU.retryAfterMs, pa);
        if (!uU) return this._installedAt = FU, void(this._until = FU + tU);
        this._until = Math.max(this._until, Math.min(FU + tU, this._installedAt + pa))
      }
      remainingMs() {
        const UU = Date.now();
        if (this._installedAt - 5e3 > UU) return this.reset(), 0;
        const uU = Math.min(pa, Math.max(0, this._until - UU));
        return 0 === uU && this.reset(), uU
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
    const Na = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function da(UU, uU) {
      return "string" == typeof(FU = UU) && Na.test(FU) ? UU : uU();
      var FU
    }

    function Aa(UU, uU) {
      const FU = new Error(uU);
      try {
        Object.defineProperty(FU, "name", {
          value: UU,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (UU) {}
      return FU
    }

    function oa(UU) {
      return UU ? UU.split("#")[0] : UU
    }

    function Wa(UU) {
      try {
        return UU()
      } catch (UU) {
        return
      }
    }

    function Ka(UU, uU) {
      const FU = setTimeout(UU, uU);
      return null != FU && FU.unref && (null == FU || FU.unref()), FU
    }

    function xa(UU, uU, FU) {
      return La.apply(this, arguments)
    }

    function La() {
      return (La = fF((function*(UU, uU, FU) {
        let tU;
        try {
          return yield Promise.race([UU, new Promise(((UU, aU) => {
            tU = Ka((() => {
              try {
                null == FU || FU(), UU()
              } catch (UU) {
                aU(UU)
              }
            }), uU)
          }))])
        } finally {
          clearTimeout(tU)
        }
      }))).apply(this, arguments)
    }

    function ea(UU) {
      return ea = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ea(UU)
    }

    function ba(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU) {
          if ("object" != ea(UU) || !UU) return UU;
          var uU = UU[Symbol.toPrimitive];
          if (void 0 !== uU) {
            var FU = uU.call(UU, "string");
            if ("object" != ea(FU)) return FU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(UU)
        }(UU);
        return "symbol" == ea(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function qa(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function Ca(UU) {
      for (var uU = 1; arguments.length > uU; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? qa(Object(FU), !0).forEach((function(uU) {
          ba(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : qa(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }
    let va, ia, sa, Ga;

    function Pa(UU) {
      var uU;
      const FU = globalThis._posthogChunkIds,
        tU = globalThis._debugIds;
      if (!FU && !tU) return;
      const aU = FU ? Object.keys(FU) : [],
        gU = tU ? Object.keys(tU) : [];
      if (Ga && ha(FU, aU, ia) && ha(tU, gU, sa)) return Ga;
      ia = FU ? Ca({}, FU) : void 0, sa = tU ? Ca({}, tU) : void 0, Ga = {}, null !== (uU = va) && void 0 !== uU || (va = {});
      const pU = (uU, FU) => {
        for (const aU of uU) {
          const uU = FU[aU];
          if (!uU) continue;
          const gU = null == va ? void 0 : va[aU];
          if (gU) {
            Ga[gU] = uU;
            continue
          }
          const pU = UU(aU);
          for (let UU = pU.length - 1; UU >= 0; UU--) {
            var tU;
            const FU = null === (tU = pU[UU]) || void 0 === tU ? void 0 : tU.filename;
            if (FU) {
              Ga[FU] = uU, va[aU] = FU;
              break
            }
          }
        }
      };
      return tU && pU(gU, tU), FU && pU(aU, FU), Ga
    }

    function ha(UU, uU, FU) {
      return UU && FU ? uU.length === Object.keys(FU).length && uU.every((uU => UU[uU] === FU[uU])) : UU === FU
    }
    var Ea = class {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = UU, this.stackParser = uU, this.modifiers = FU
      }
      buildFromUnknown(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = uU && uU.mechanism || {
            handled: !0,
            type: "generic"
          },
          tU = this.buildCoercingContext(FU, uU, 0).apply(UU),
          aU = this.buildParsingContext(uU),
          gU = this.parseStacktrace(tU, aU);
        return {
          $exception_list: this.convertToExceptionList(gU, FU),
          $exception_level: "error"
        }
      }
      modifyFrames(UU) {
        var uU = this;
        return fF((function*() {
          for (const FU of UU) FU.stacktrace && FU.stacktrace.frames && CF(FU.stacktrace.frames) && (FU.stacktrace.frames = yield uU.applyModifiers(FU.stacktrace.frames));
          return UU
        }))()
      }
      coerceFallback(UU) {
        var uU;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (uU = UU.syntheticException) || void 0 === uU ? void 0 : uU.stack,
          synthetic: !0
        }
      }
      parseStacktrace(UU, uU) {
        var FU;
        let tU, aU;
        if (null != UU.cause && (tU = this.parseStacktrace(UU.cause, uU)), "" != UU.stack && null != UU.stack) try {
          aU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? uU.skipFirstLines : 0), uU.chunkIdMap)
        } catch (UU) {}
        return Ca(Ca({}, UU), {}, {
          cause: tU,
          stack: aU,
          errors: null === (FU = UU.errors) || void 0 === FU ? void 0 : FU.map((UU => this.parseStacktrace(UU, uU)))
        })
      }
      applyChunkIds(UU, uU) {
        return UU.map((UU => (UU.filename && uU && (UU.chunk_id = uU[UU.filename]), UU)))
      }
      applyCoercers(UU, uU) {
        for (const FU of this.coercers)
          if (FU.match(UU)) return FU.coerce(UU, uU);
        return this.coerceFallback(uU)
      }
      applyModifiers(UU) {
        var uU = this;
        return fF((function*() {
          let FU = UU;
          for (const UU of uU.modifiers) FU = yield UU(FU);
          return FU
        }))()
      }
      convertToExceptionList(UU, uU) {
        const FU = [],
          tU = (UU, aU, gU) => {
            var pU;
            const nU = FU.length,
              NU = void 0 === aU ? Ca(Ca({
                type: "string" == typeof uU.type && uU.type.length > 0 ? uU.type : "generic"
              }, "boolean" == typeof uU.handled ? {
                handled: uU.handled
              } : void 0 === uU.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof uU.synthetic ? uU.synthetic : UU.synthetic,
                exception_id: nU
              }) : {
                type: "chained",
                source: gU,
                synthetic: UU.synthetic,
                exception_id: nU,
                parent_id: aU
              },
              dU = {
                type: UU.type,
                value: UU.value,
                mechanism: NU
              };
            UU.stack && (dU.stacktrace = {
              type: "raw",
              frames: UU.stack
            }), FU.push(dU), UU.cause && tU(UU.cause, nU, "cause");
            for (const uU of null !== (pU = UU.errors) && void 0 !== pU ? pU : []) tU(uU, nU, "member")
          };
        return tU(UU), FU
      }
      buildParsingContext(UU) {
        var uU;
        return {
          chunkIdMap: Pa(this.stackParser),
          skipFirstLines: null !== (uU = UU.skipFirstLines) && void 0 !== uU ? uU : 1
        }
      }
      getAggregateErrors(UU) {
        try {
          if (rF(UU)) {
            let FU = Object.getPrototypeOf(UU);
            for (let tU = 0; FU && 100 > tU; tU++) {
              var uU;
              const tU = null === (uU = Object.getOwnPropertyDescriptor(FU, "constructor")) || void 0 === uU ? void 0 : uU.value;
              if ("function" == typeof tU && "AggregateError" === tU.name) {
                const uU = UU.errors;
                return CF(uU) ? uU : void 0
              }
              FU = Object.getPrototypeOf(FU)
            }
          }
        } catch (UU) {}
      }
      buildCoercingContext(UU, uU) {
        var FU = this;
        let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aU = 0,
          gU = 0,
          pU = !1;
        const nU = new Set,
          NU = [],
          dU = {},
          AU = function(UU, uU) {
            let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const AU = oU(uU, tU),
              WU = AU.apply;
            if (AU.apply = uU => {
                NU.push(UU);
                try {
                  return WU(uU)
                } finally {
                  NU.pop()
                }
              }, tU > 4 || tU > 0 && -1 !== NU.indexOf(UU)) return FU.coerceFallback(AU);
            const KU = "object" == typeof UU && null !== UU || "function" == typeof UU;
            if (0 === tU && aU >= 50 || KU && nU.has(UU)) return;
            KU && nU.add(UU), 0 === tU && aU++;
            const xU = FU.getAggregateErrors(UU);
            let LU, eU;
            pU || (pU = !!xU);
            try {
              if (LU = FU.applyCoercers(UU, AU), !LU) throw dU
            } catch (UU) {
              if (UU === dU) return void(0 === tU && aU--);
              if (!pU) throw UU;
              LU = FU.coerceFallback(AU)
            }
            if (!xU || aU >= 50) return LU;
            try {
              eU = xU.length
            } catch (UU) {
              return LU
            }
            if (!Number.isInteger(eU) || 0 > eU || eU > 4294967295) return LU;
            const bU = [];
            for (let pU = 0; 50 > aU && 1e3 > gU && eU > pU; pU++) {
              let tU;
              gU++;
              try {
                tU = AU.next(xU[pU])
              } catch (UU) {
                aU++, tU = FU.coerceFallback(oU(uU + 1))
              }
              tU && bU.push(tU)
            }
            return Ca(Ca({}, LU), {}, {
              errors: bU
            })
          },
          oU = function(FU) {
            let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Ca(Ca({}, uU), {}, {
              syntheticException: 0 == FU ? uU.syntheticException : void 0,
              mechanism: 0 == FU ? UU : {},
              apply(UU) {
                const uU = AU(UU, FU, tU + 1);
                if (!uU) throw dU;
                return uU
              },
              next: UU => AU(UU, FU + 1)
            })
          },
          WU = oU(tU);
        return Ca(Ca({}, WU), {}, {
          apply: UU => {
            var uU;
            return null !== (uU = AU(UU, tU)) && void 0 !== uU ? uU : this.coerceFallback(WU)
          }
        })
      }
    };
    const ya = /^([a-z][a-z0-9.+-]+):/i,
      ca = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function za(UU) {
      if (!UU || "<anonymous>" === UU) return !1;
      const uU = ya.exec(UU);
      return !uU || ca.includes(uU[1].toLowerCase())
    }

    function Ja(UU, uU, FU, tU, aU) {
      const gU = {
        platform: UU,
        filename: uU,
        function: "<anonymous>" === FU ? "?" : FU,
        in_app: za(uU)
      };
      return GF(tU) || (gU.lineno = tU), GF(aU) || (gU.colno = aU), gU
    }
    const Sa = (UU, uU) => {
        const FU = -1 !== UU.indexOf("safari-extension"),
          tU = -1 !== UU.indexOf("safari-web-extension");
        return FU || tU ? [-1 !== UU.indexOf("@") ? UU.split("@")[0] : "?", FU ? `safari-extension:${uU}` : `safari-web-extension:${uU}`] : [UU, uU]
      },
      Za = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      ja = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Qa = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ra = (UU, uU) => {
        const FU = Za.exec(UU);
        if (FU) {
          const [, UU, tU, aU] = FU;
          return Ja(uU, UU, "?", +tU, +aU)
        }
        const tU = ja.exec(UU);
        if (tU) {
          if (tU[2] && 0 === tU[2].indexOf("eval")) {
            const UU = Qa.exec(tU[2]);
            UU && (tU[2] = UU[1], tU[3] = UU[2], tU[4] = UU[3])
          }
          const [UU, FU] = Sa(tU[1] || "?", tU[2]);
          return Ja(uU, FU, UU, tU[3] ? +tU[3] : void 0, tU[4] ? +tU[4] : void 0)
        }
      },
      Ia = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      ka = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ba = (UU, uU) => {
        const FU = Ia.exec(UU);
        if (FU) {
          if (FU[3] && FU[3].indexOf(" > eval") > -1) {
            const UU = ka.exec(FU[3]);
            UU && (FU[1] = FU[1] || "eval", FU[3] = UU[1], FU[4] = UU[2], FU[5] = "")
          }
          let UU = FU[3],
            tU = FU[1] || "?";
          return [tU, UU] = Sa(tU, UU), Ja(uU, UU, tU, FU[4] ? +FU[4] : void 0, FU[5] ? +FU[5] : void 0)
        }
      },
      Ma = /\(error: (.*)\)/;

    function Xa(UU, uU) {
      return UU.filename === uU.filename && UU.function === uU.function && UU.module === uU.module && UU.lineno === uU.lineno && UU.colno === uU.colno
    }

    function Ra(UU) {
      for (let uU = 1; 10 >= uU; uU++) {
        const FU = UU.length - 2 * uU;
        if (0 > FU) break;
        let tU = !0;
        for (let aU = 0; uU > aU; aU++)
          if (!Xa(UU[FU + aU], UU[FU + uU + aU])) {
            tU = !1;
            break
          } if (tU) {
          for (let tU = 0; uU > tU; tU++) UU[FU + tU] = UU[FU + uU + tU];
          return UU.length = FU + uU, {
            start: FU,
            length: uU
          }
        }
      }
    }

    function fa(UU, uU) {
      const FU = uU.start + uU.length,
        tU = Oa(UU, uU);
      tU && UU.splice(FU + tU === UU.length ? FU : uU.start, tU)
    }

    function la(UU, uU) {
      let FU = uU.start;
      for (; FU > 0 && Xa(UU[FU - 1], UU[FU - 1 + uU.length]);) FU--;
      return uU.start - FU
    }

    function Oa(UU, uU) {
      const FU = uU.start + uU.length;
      let tU = FU;
      for (; UU.length > tU && Xa(UU[tU], UU[tU - uU.length]);) tU++;
      return tU - FU
    }

    function Ta(UU, uU) {
      const FU = uU[0];
      let tU = UU.length - (FU ? la(UU, FU) : 0);
      for (const aU of uU) tU -= Oa(UU, aU);
      return tU
    }

    function Ha(UU, uU, FU) {
      for (let tU = 0; UU.length > tU; tU++) {
        const aU = UU[(uU + tU) % UU.length],
          gU = UU[(FU + tU) % UU.length];
        if (aU !== gU) return gU > aU
      }
      return !1
    }
    var ma = class {
        match(UU) {
          return this.isDOMException(UU) || this.isDOMError(UU)
        }
        coerce(UU, uU) {
          const FU = PF(UU.stack);
          return {
            type: this.getType(UU),
            value: this.getValue(UU),
            stack: FU ? UU.stack : void 0,
            cause: UU.cause ? uU.next(UU.cause) : void 0,
            synthetic: !1
          }
        }
        getType(UU) {
          return this.isDOMError(UU) ? "DOMError" : "DOMException"
        }
        getValue(UU) {
          const uU = UU.name || (this.isDOMError(UU) ? "DOMError" : "DOMException");
          return UU.message ? `${uU}: ${UU.message}` : uU
        }
        isDOMException(UU) {
          return QF(UU, "DOMException")
        }
        isDOMError(UU) {
          return QF(UU, "DOMError")
        }
      },
      wa = class {
        match(UU) {
          return rF(UU)
        }
        coerce(UU, uU) {
          var FU;
          const tU = this.getStack(UU),
            aU = void 0 === tU ? null === (FU = uU.syntheticException) || void 0 === FU ? void 0 : FU.stack : void 0,
            gU = !!aU;
          return {
            type: this.getType(UU),
            value: this.getMessage(UU, uU),
            stack: null != tU ? tU : aU,
            cause: UU.cause ? uU.next(UU.cause) : void 0,
            synthetic: gU
          }
        }
        getType(UU) {
          return UU.name || UU.constructor.name
        }
        getMessage(UU, uU) {
          const FU = UU.message;
          return String(FU.error && "string" == typeof FU.error.message ? FU.error.message : FU)
        }
        getStack(UU) {
          try {
            const uU = UU.stacktrace;
            if ("string" == typeof uU && uU.length > 0) return uU;
            const FU = UU.stack;
            return "string" == typeof FU && FU.length > 0 ? FU : void 0
          } catch (UU) {
            return
          }
        }
      },
      Ya = class {
        match(UU) {
          return !!QF(UU, "ErrorEvent") && (null != UU.error || this._hasUsableMessage(UU))
        }
        coerce(UU, uU) {
          var FU;
          if (null != UU.error) return uU.apply(UU.error);
          const tU = uU.apply(UU.message);
          return Ca(Ca({}, tU), {}, {
            stack: null !== (FU = this._buildLocationStack(UU)) && void 0 !== FU ? FU : tU.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(UU) {
          return PF(UU.message) && UU.message.length > 0
        }
        _buildLocationStack(UU) {
          var uU, FU;
          const tU = UU,
            aU = null !== (uU = tU.lineno) && void 0 !== uU ? uU : 0,
            gU = null !== (FU = tU.colno) && void 0 !== FU ? FU : 0;
          if (PF(tU.filename) && 0 !== tU.filename.length && 0 !== aU) return `Error\n    at ${tU.filename}:${aU}:${gU}`
        }
      };
    const Va = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Da = class {
      match(UU) {
        return "string" == typeof UU
      }
      coerce(UU, uU) {
        var FU;
        const [tU, aU] = this.getInfos(UU);
        return {
          type: null != tU ? tU : "Error",
          value: null != aU ? aU : UU,
          stack: null === (FU = uU.syntheticException) || void 0 === FU ? void 0 : FU.stack,
          synthetic: !0
        }
      }
      getInfos(UU) {
        let uU = "Error",
          FU = UU;
        const tU = UU.match(Va);
        return tU && (uU = tU[1], FU = tU[2]), [uU, FU]
      }
    };
    const Ug = ["fatal", "error", "warning", "log", "info", "debug"];

    function ug(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const FU = Object.keys(UU);
      if (FU.sort(), !FU.length) return "[object has no keys]";
      for (let tU = FU.length; tU > 0; tU--) {
        const UU = FU.slice(0, tU).join(", ");
        if (uU >= UU.length) return tU === FU.length ? UU : UU.length > uU ? `${UU.slice(0,uU)}...` : UU
      }
      return ""
    }
    var Fg = class {
        match(UU) {
          return "object" == typeof UU && null !== UU
        }
        coerce(UU, uU) {
          var FU, tU;
          const aU = this.getErrorPropertyFromObject(UU);
          return aU ? uU.apply(aU) : {
            type: this.getType(UU),
            value: this.getValue(UU),
            stack: null !== (FU = this.getStack(UU)) && void 0 !== FU ? FU : null === (tU = uU.syntheticException) || void 0 === tU ? void 0 : tU.stack,
            level: this.isSeverityLevel(UU.level) ? UU.level : "error",
            synthetic: !0
          }
        }
        getType(UU) {
          if (IF(UU)) return UU.constructor.name;
          const uU = "name" in UU ? UU.name : void 0;
          return PF(uU) && !hF(uU) ? uU : "Error"
        }
        getValue(UU) {
          if ("name" in UU && "string" == typeof UU.name) {
            let uU = `'${UU.name}' captured as exception`;
            return "message" in UU && "string" == typeof UU.message && (uU += ` with message: '${UU.message}'`), uU
          }
          if ("message" in UU && "string" == typeof UU.message) return UU.message;
          const uU = this.getObjectClassName(UU);
          return `${uU&&"Object"!==uU?`'${uU}'`:"Object"} captured as exception with keys: ${ug(UU)}`
        }
        isSeverityLevel(UU) {
          return PF(UU) && !hF(UU) && Ug.indexOf(UU) >= 0
        }
        getStack(UU) {
          try {
            return PF(UU.stacktrace) && UU.stacktrace.length > 0 ? UU.stacktrace : PF(UU.stack) && UU.stack.length > 0 ? UU.stack : void 0
          } catch (UU) {
            return
          }
        }
        getErrorPropertyFromObject(UU) {
          for (const uU in UU)
            if ({}.hasOwnProperty.call(UU, uU)) {
              const FU = UU[uU];
              if (rF(FU)) return FU
            }
        }
        getObjectClassName(UU) {
          try {
            const uU = Object.getPrototypeOf(UU);
            return uU ? uU.constructor.name : void 0
          } catch (UU) {
            return
          }
        }
      },
      tg = class {
        match(UU) {
          return IF(UU)
        }
        coerce(UU, uU) {
          var FU;
          const tU = UU.constructor.name;
          return {
            type: tU,
            value: `${tU} captured as exception with keys: ${ug(UU)}`,
            stack: null === (FU = uU.syntheticException) || void 0 === FU ? void 0 : FU.stack,
            synthetic: !0
          }
        }
      },
      ag = class {
        match(UU) {
          return jF(UU)
        }
        coerce(UU, uU) {
          var FU;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(UU)}`,
            stack: null === (FU = uU.syntheticException) || void 0 === FU ? void 0 : FU.stack,
            synthetic: !0
          }
        }
      },
      gg = class {
        match(UU) {
          return QF(UU, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(UU)
        }
        isCustomEventWrappingRejection(UU) {
          if (!IF(UU)) return !1;
          try {
            const uU = UU.detail;
            return null != uU && "object" == typeof uU && "reason" in uU
          } catch (UU) {
            return !1
          }
        }
        coerce(UU, uU) {
          var FU;
          const tU = this.getUnhandledRejectionReason(UU);
          return jF(tU) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(tU)}`,
            stack: null === (FU = uU.syntheticException) || void 0 === FU ? void 0 : FU.stack,
            synthetic: !0
          } : uU.apply(tU)
        }
        getUnhandledRejectionReason(UU) {
          try {
            if ("reason" in UU) return UU.reason;
            if ("detail" in UU && null != UU.detail && "object" == typeof UU.detail && "reason" in UU.detail) return UU.detail.reason
          } catch (UU) {}
          return UU
        }
      };
    const pg = "$message",
      ng = "$timestamp",
      Ng = new Set([pg, ng]),
      dg = {
        enabled: !0,
        max_bytes: 32768
      };

    function Ag(UU) {
      var uU;
      return UU ? {
        enabled: null !== (uU = UU.enabled) && void 0 !== uU ? uU : dg.enabled,
        max_bytes: Wg(UU.max_bytes, dg.max_bytes)
      } : Ca({}, dg)
    }
    var og = class {
      constructor(UU) {
        this._entries = [], this._totalBytes = 0, this._config = Ag(UU)
      }
      setConfig(UU) {
        this._config = Ag(UU), this._trimToMaxBytes()
      }
      add(UU) {
        const uU = function(UU) {
          let uU;
          try {
            uU = LF(UU)
          } catch (UU) {
            return
          }
          try {
            const UU = JSON.parse(uU);
            if (!iF(UU)) return;
            const FU = UU,
              tU = FU[pg],
              aU = FU[ng];
            if (!PF(tU) || 0 === tU.trim().length) return;
            if (!PF(aU) && !cF(aU)) return;
            return {
              step: FU,
              json: uU
            }
          } catch (UU) {
            return
          }
        }(UU);
        if (!uU) return;
        const FU = function(UU) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(UU).length;
          const uU = encodeURIComponent(UU);
          let FU = 0;
          for (let tU = 0; uU.length > tU; tU++) "%" === uU[tU] ? (FU += 1, tU += 2) : FU += 1;
          return FU
        }(uU.json);
        FU > this._config.max_bytes || (this._entries.push({
          step: uU.step,
          bytes: FU
        }), this._totalBytes += FU, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((UU => UU.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const UU = this._entries.shift();
          UU && (this._totalBytes -= UU.bytes)
        }
      }
    };

    function Wg(UU, uU) {
      if (!cF(UU) || 1 / 0 === UU || -1 / 0 === UU) return uU;
      const FU = Math.floor(UU);
      return 0 > FU ? uU : FU
    }
    const Kg = UU => {
      if ("string" != typeof UU) return UU;
      try {
        return JSON.parse(UU)
      } catch (aU) {
        return UU
      }
    };

    function xg(UU) {
      return "string" == typeof UU || UU
    }

    function Lg(UU) {
      return "string" == typeof UU ? UU : void 0
    }
    const eg = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      bg = "NativeGzipValidationError",
      qg = UU => UU.length >= 2 && 31 === UU[0] && 139 === UU[1],
      Cg = (UU, uU) => UU === dF.GZipJS || uU === dF.GZipJS || "gzip" === uU,
      vg = UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : "");
    let ig;
    const sg = UU => {
        throw Aa(bg, `Native gzip produced invalid output: ${UU}`)
      },
      Gg = (Pg = fF((function*(UU, uU) {
        18 > UU.size && sg("too-short");
        const FU = new Uint8Array(yield UU.slice(0, 10).arrayBuffer());
        qg(FU) && 8 === FU[2] || sg("invalid-header");
        const tU = new DataView(yield UU.slice(UU.size - 8).arrayBuffer());
        tU.getUint32(0, !0) !== (UU => {
          const uU = (() => {
            if (ig) return ig;
            ig = [];
            for (let UU = 0; 256 > UU; UU++) {
              let uU = UU;
              for (let UU = 0; 8 > UU; UU++) uU = 1 & uU ? 3988292384 ^ uU >>> 1 : uU >>> 1;
              ig[UU] = uU >>> 0
            }
            return ig
          })();
          let FU = 4294967295;
          for (let tU = 0; UU.length > tU; tU++) FU = uU[255 & (FU ^ UU[tU])] ^ FU >>> 8;
          return (4294967295 ^ FU) >>> 0
        })(uU) && sg("invalid-crc");
        const aU = uU.length >>> 0;
        tU.getUint32(4, !0) !== aU && sg("invalid-size")
      })), function(UU, uU) {
        return Pg.apply(this, arguments)
      });
    var Pg;

    function hg() {
      return hg = fF((function*(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const uU = (new TextEncoder).encode(UU),
            FU = new globalThis.CompressionStream("gzip"),
            aU = FU.writable.getWriter(),
            gU = aU.write(uU).then((() => aU.close())).catch((tU = fF((function*(UU) {
              try {
                yield aU.abort(UU)
              } catch (UU) {}
              throw UU
            })), function(UU) {
              return tU.apply(this, arguments)
            })),
            pU = new Response(FU.readable).blob(),
            [nU] = yield Promise.all([pU, gU]);
          return yield Gg(nU, uU), nU
        } catch (UU) {
          if (null == FU ? void 0 : FU.rethrow) throw UU;
          return uU && console.error("Failed to gzip compress data", UU), null
        }
        var tU
      })), hg.apply(this, arguments)
    }

    function Eg(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if ({}.hasOwnProperty.call(UU, tU)) {
            if (uU.includes(tU)) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; gU.length > tU; tU++) uU.includes(FU = gU[tU]) || {}.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    const yg = "[redacted]",
      cg = /^[A-Za-z0-9+/\n\r]+=*$/,
      zg = /^[A-Za-z0-9_-]+={0,2}$/,
      Jg = /[-_]/,
      Sg = /^data:[^,\s]*;base64,/i,
      Zg = /^[A-Za-z0-9+/_-]+={0,2}$/,
      jg = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Qg = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      rg = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Ig = /[\s<>"]/,
      kg = new RegExp(rg.source, "i"),
      Bg = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Mg = new RegExp(`^${Bg.source}`, "i"),
      Xg = new RegExp(Bg.source, "gi"),
      Rg = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      fg = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      lg = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Og = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Tg = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Hg = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      mg = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      wg = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Yg = /\d+/g,
      Vg = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Dg = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Up(UU) {
      return function(UU) {
        return Qg.test(UU)
      }(UU) || Rg.test(UU) || fg.test(UU)
    }

    function Fp(UU) {
      return UU.split("&", 129).length > 128
    }

    function tp(UU, uU, FU) {
      return Up(UU) || uU.includes(";") && function(UU) {
        return UU.split(";").some((UU => Up(UU.split("=", 1)[0])))
      }(uU) ? yg : kg.test(uU) ? FU ? dp(uU, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : yg : uU
    }

    function ap(UU, uU) {
      const FU = new URLSearchParams;
      let tU = !1,
        aU = !1;
      for (const [gU, pU] of new URLSearchParams(UU)) {
        const UU = Ap(gU),
          nU = Ap(pU);
        tU || (tU = UU !== gU || nU !== pU);
        const NU = tp(UU, nU, uU);
        tU || (tU = NU !== nU), aU = Up(UU) || NU !== nU, FU.append(UU, NU)
      }
      return {
        changed: tU,
        lastFieldSensitive: aU,
        serialized: FU.toString()
      }
    }

    function gp(UU, uU) {
      if (!UU.includes("=")) return {
        value: pp(UU, uU),
        lastFieldSensitive: !1
      };
      const FU = ap(UU, uU);
      return {
        value: FU.changed ? FU.serialized : UU,
        lastFieldSensitive: FU.lastFieldSensitive
      }
    }

    function pp(UU, uU) {
      return uU ? dp(UU, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : kg.test(UU) ? yg : UU
    }

    function np(UU, uU, FU) {
      return "#" === UU ? !uU.fragment && (uU.fragment = !0) : "?" === UU && (uU.fragment ? "=" !== FU && !uU.fragmentQuery && (uU.fragmentQuery = !0) : !uU.query && (uU.query = !0))
    }

    function Np(UU, uU) {
      var FU;
      if (UU.length > 8192 && Mg.test(UU)) return yg;
      const {
        address: tU,
        suffix: aU
      } = uU.stripPunctuation ? function(UU) {
        let uU = UU.length;
        for (; uU > 0 && ".,;:!?)]}'".includes(UU[uU - 1]);) uU--;
        return {
          address: UU.slice(0, uU),
          suffix: UU.slice(uU)
        }
      }(UU) : {
        address: UU,
        suffix: ""
      };
      let gU;
      try {
        gU = new URL(tU)
      } catch (UU) {
        return yg + aU
      }
      const pU = gU.search.slice(1),
        nU = "" !== gU.hash,
        NU = function(UU) {
          const uU = UU.slice(1),
            FU = uU.indexOf("?");
          return 0 > FU ? {
            head: uU,
            tail: null
          } : {
            head: uU.slice(0, FU),
            tail: uU.slice(FU + 1)
          }
        }(gU.hash);
      if (Fp(pU) || Fp(NU.head) || Fp(null !== (FU = NU.tail) && void 0 !== FU ? FU : "")) return yg + aU;
      let dU = !1;
      (gU.username || gU.password) && (gU.username = yg, gU.password = "", dU = !0);
      const AU = ap(pU, uU.allowNestedUrls);
      AU.changed && (gU.search = AU.serialized, dU = !0);
      const oU = gp(NU.head, uU.allowNestedUrls),
        WU = null === NU.tail ? null : (KU = NU.tail, oU.lastFieldSensitive ? {
          value: "" === KU ? "" : yg,
          lastFieldSensitive: !0
        } : gp(KU, uU.allowNestedUrls));
      var KU;
      const xU = null === WU ? oU.value : `${oU.value}?${WU.value}`;
      xU !== gU.hash.slice(1) && (gU.hash = xU, dU = !0);
      const LU = nU ? null != WU ? WU : oU : AU;
      return (dU ? Ap(gU.toString()) : tU) + (LU.lastFieldSensitive ? "" : aU)
    }

    function dp(UU, uU) {
      return UU.replace(rg, (FU => function(UU, uU) {
        const FU = function(UU) {
          if (!UU.includes("://")) return [];
          const uU = [...UU.matchAll(Xg)].map((UU => UU.index)),
            FU = [],
            tU = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let aU = 0,
            gU = !1,
            pU = "";
          for (let nU = 0; UU.length > nU && uU.length > aU; nU++) {
            uU[aU] === nU && (nU > 0 && "=" !== pU && FU.push(nU), aU++);
            const NU = UU[nU];
            np(NU, tU, pU) ? (pU = NU, gU = !0) : gU && "=&".includes(NU) && (pU = NU)
          }
          return FU
        }(UU);
        if (0 === FU.length) return Np(UU, uU);
        let tU = "",
          aU = 0;
        for (const gU of FU) tU += Np(UU.slice(aU, gU), Ca(Ca({}, uU), {}, {
          stripPunctuation: !1
        })), aU = gU;
        return tU + Np(UU.slice(aU), uU)
      }(FU, Ca(Ca({}, uU), {}, {
        stripPunctuation: uU.stripPunctuation && FU.length !== UU.length
      }))))
    }

    function Ap(UU) {
      return UU.replace(jg, yg)
    }

    function op(UU) {
      let uU = 0,
        FU = !1;
      for (let tU = UU.length - 1; tU >= 0; tU--) {
        let aU = UU.charCodeAt(tU) - 48;
        if (0 > aU || aU > 9) return !1;
        FU && (aU *= 2, aU > 9 && (aU -= 9)), uU += aU, FU = !FU
      }
      return uU % 10 == 0
    }

    function Wp(UU) {
      const uU = [];
      for (let gU = Yg.exec(UU); null !== gU; gU = Yg.exec(UU)) uU.push({
        digits: gU[0],
        start: gU.index,
        end: gU.index + gU[0].length
      });
      let FU = "",
        tU = 0,
        aU = 0;
      for (; uU.length > aU;) {
        let gU = "",
          pU = -1;
        for (let UU = aU; uU.length > UU && (gU += uU[UU].digits, 19 >= gU.length); UU++) gU.length >= 13 && op(gU) && (pU = UU);
        0 > pU ? aU++ : (FU += UU.slice(tU, uU[aU].start) + yg, tU = uU[pU].end, aU = pU + 1)
      }
      return FU + UU.slice(tU)
    }
    const Kp = {}.propertyIsEnumerable;

    function xp(UU, uU) {
      try {
        return bp(UU, uU, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (UU) {
        return []
      }
    }

    function Lp(UU, uU, FU, tU) {
      if (0 >= FU.remainingNodes) return {
        stringValue: Fa
      };
      if (FU.remainingNodes--, JF(UU)) return {
        boolValue: UU
      };
      if ("bigint" == typeof UU) return function(UU, uU) {
        const FU = UU.toString(),
          tU = BigInt("9223372036854775808");
        return UU >= tU || -tU > UU ? (null == uU || uU.debug(`Attribute ${FU} is outside the int64 range; encoding it as a string`), {
          stringValue: FU
        }) : {
          intValue: FU
        }
      }(UU, uU);
      if ("number" == typeof UU) {
        if (!Number.isFinite(UU)) return {
          stringValue: String(UU)
        };
        if (Number.isInteger(UU)) {
          if (Number.isSafeInteger(UU)) return {
            intValue: String(UU)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(UU)
          };
          const FU = BigInt(UU).toString();
          return UU >= 0x8000000000000000 || -0x8000000000000000 > UU ? (null == uU || uU.debug(`Attribute ${FU} is outside the int64 range; encoding it as a string`), {
            stringValue: FU
          }) : {
            intValue: FU
          }
        }
        return {
          doubleValue: UU
        }
      }
      if ("string" == typeof UU) return {
        stringValue: aa(UU)
      };
      if ("function" == typeof UU) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof UU) return {
        stringValue: String(UU)
      };
      if ("object" == typeof UU && null !== UU) {
        if (FU.ancestors.has(UU)) return {
          stringValue: "[Circular]"
        };
        if (tU >= 20) return {
          stringValue: Fa
        };
        if (UU instanceof Date) {
          const uU = UU.getTime(),
            FU = Number.isFinite(uU) ? UU.toISOString() : String(UU);
          return {
            stringValue: "string" == typeof FU ? aa(FU) : String(FU)
          }
        }
        FU.ancestors.add(UU);
        try {
          try {
            const aU = UU.toJSON;
            if ("function" == typeof aU) return Lp(aU.call(UU), uU, FU, tU + 1)
          } catch (UU) {}
          return CF(UU) ? {
            arrayValue: {
              values: ep(UU, uU, FU, tU + 1)
            }
          } : {
            kvlistValue: {
              values: bp(UU, uU, FU, tU + 1)
            }
          }
        } finally {
          FU.ancestors.delete(UU)
        }
      }
      return {
        stringValue: aa(String(UU))
      }
    }

    function ep(UU, uU, FU, tU) {
      const aU = [],
        gU = Math.min(UU.length, 1e3);
      let pU = 0;
      for (; gU > pU && FU.remainingNodes > 0; pU++) try {
        const gU = pU in UU ? UU[pU] : void 0;
        if (yF(gU)) continue;
        aU.push(Lp(gU, uU, FU, tU))
      } catch (UU) {
        aU.push({
          stringValue: ta
        })
      }
      return UU.length > pU && aU.push({
        stringValue: Fa
      }), aU
    }

    function bp(UU, uU, FU, tU) {
      const aU = [];
      for (const gU in UU)
        if (Kp.call(UU, gU)) {
          if (!gU) {
            null == uU || uU.debug("Dropping an attribute with an empty key");
            continue
          }
          if (aU.length >= 1e3 || 0 >= FU.remainingNodes) {
            null == uU || uU.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const pU = UU[gU];
            if (EF(pU) || GF(pU)) continue;
            aU.push({
              key: aa(gU),
              value: Lp(pU, uU, FU, tU)
            })
          } catch (UU) {
            aU.push({
              key: aa(gU),
              value: {
                stringValue: ta
              }
            })
          }
        } return aU
    }

    function qp(UU, uU, FU) {
      return Ca(Ca(Ca(Ca({}, ga({}, UU.resourceAttributes)), {}, {
        "service.name": UU.serviceName || "unknown_service"
      }, UU.environment && {
        "deployment.environment": UU.environment
      }), UU.serviceVersion && {
        "service.version": UU.serviceVersion
      }), {}, {
        "telemetry.sdk.name": uU,
        "telemetry.sdk.version": FU
      })
    }
    const Cp = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function vp(UU, uU) {
      const FU = ga({}, UU),
        tU = {};
      for (const aU of Cp)({}).hasOwnProperty.call(FU, aU) && (tU[aU] = FU[aU], delete FU[aU]);
      return [...xp(FU, uU), ...xp(tU, uU)]
    }
    const ip = {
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
      sp = {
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
      Gp = sp.info;

    function Pp(UU) {
      try {
        return aa(String(UU))
      } catch (UU) {
        return ta
      }
    }

    function hp(UU, uU, FU, tU) {
      const aU = UU.level || "info",
        {
          text: gU,
          number: pU
        } = sp[aU] || Gp,
        nU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(UU) + "000000"
        }(cF(tU) ? tU : void 0),
        NU = {};
      uU.distinctId && (NU.posthogDistinctId = uU.distinctId), uU.sessionId && (NU.sessionId = uU.sessionId), uU.windowId && (NU["window.id"] = uU.windowId), yF(uU.sessionStartTimestamp) || (NU.sessionStartTimestamp = String(uU.sessionStartTimestamp)), yF(uU.lastActivityTimestamp) || (NU.lastActivityTimestamp = String(uU.lastActivityTimestamp)), uU.currentUrl && (NU["url.full"] = uU.currentUrl), uU.screenName && (NU["screen.name"] = uU.screenName), uU.appState && (NU["app.state"] = uU.appState), uU.activeFeatureFlags && uU.activeFeatureFlags.length > 0 && (NU.feature_flags = uU.activeFeatureFlags);
      const dU = Ca({}, NU),
        AU = UU.attributes;
      if (AU) {
        let UU = [];
        try {
          UU = Object.keys(AU)
        } catch (uU) {
          UU = []
        }
        for (const FU of UU) {
          let UU;
          try {
            UU = AU[FU]
          } catch (uU) {
            UU = ta
          }
          Object.defineProperty(dU, FU, {
            value: UU,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const oU = {
        timeUnixNano: nU,
        observedTimeUnixNano: nU,
        severityNumber: pU,
        severityText: gU,
        body: {
          stringValue: Pp(UU.body)
        },
        attributes: xp(dU, FU)
      };
      return UU.trace_id && (oU.traceId = UU.trace_id), UU.span_id && (oU.spanId = UU.span_id), GF(UU.trace_flags) || (oU.flags = UU.trace_flags), oU
    }

    function Ep(UU, uU, FU) {
      return qp(UU, uU, FU)
    }

    function yp(UU, uU, FU, tU) {
      return {
        resourceLogs: [{
          resource: {
            attributes: vp(uU)
          },
          scopeLogs: [{
            scope: {
              name: FU,
              version: tU
            },
            logRecords: UU
          }]
        }]
      }
    }
    var cp = class {
      constructor(UU) {
        this._onFire = UU, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(UU) {
        this.clear(), this._firesAt = Date.now() + UU, this._timer = Ka((() => {
          this._timer = void 0, this._onFire()
        }), UU)
      }
      armNoEarlierThan(UU) {
        this._timer && Date.now() + UU <= this._firesAt || this.arm(UU)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function zp() {
      return .75 + .5 * Math.random()
    }

    function Jp(UU, uU, FU, tU) {
      const aU = Math.min(Math.max(0, uU - 1), 6),
        gU = UU * Math.pow(2, aU);
      return Math.round((void 0 === tU ? gU : Math.min(gU, Math.max(tU, UU))) * FU)
    }
    var Sp = class {
      constructor(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          pU = arguments.length > 6 ? arguments[6] : void 0;
        var nU;
        this._instance = UU, this._config = uU, this._logger = FU, this._getContext = tU, this._onReady = aU, this._waitForStoragePersist = gU, this._scopeName = pU, this._flushTimer = new cp((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new na, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = uU.maxBufferSize, this._maxQueueSize = Math.max(null !== (nU = uU.maxQueueSize) && void 0 !== nU ? nU : uU.maxBufferSize, uU.maxBufferSize), this._flushIntervalMs = uU.flushIntervalMs, this._maxBatchRecordsPerPost = uU.maxBatchRecordsPerPost, this._rateCapWindowMs = uU.rateCapWindowMs, this._maxLogsPerInterval = uU.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(NF.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(UU, uU) {
        var FU;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == UU ? void 0 : UU.body)) return;
        const tU = this._runBeforeSend(UU);
        if (null === tU) return;
        if (!tU.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const aU = {
          record: hp(tU, null !== (FU = null == uU ? void 0 : uU.context) && void 0 !== FU ? FU : this._getContext(), this._logger, null == uU ? void 0 : uU.occurredAtMs)
        };
        this._onReady((() => this._enqueue(aU)))
      }
      _runBeforeSend(UU) {
        const uU = this._config.beforeSend;
        if (!uU) return UU;
        const FU = CF(uU) ? uU : [uU];
        let tU = UU;
        for (const aU of FU) try {
          const UU = aU(tU);
          if (!UU) return this._logger.info("Log was rejected in beforeSend function"), null;
          tU = UU
        } catch (UU) {
          return this._logger.error("Error in beforeSend function for log:", UU), null
        }
        return tU
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const UU = Date.now(),
          uU = UU - this._intervalWindowStart;
        return this._rateCapWindowMs > uU && uU >= 0 || (this._intervalWindowStart = UU, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var UU = this;
        return fF((function*() {
          if (!UU._instance.isDisabled) return UU._flushPromise || (UU._flushPromise = UU._flushInner().finally((() => {
            UU._flushPromise = null
          }))), UU._flushPromise
        }))()
      }
      _flushInner() {
        var UU = this;
        return fF((function*() {
          var uU;
          UU._flushTimer.clear();
          let FU = null !== (uU = UU._instance.getPersistedProperty(NF.LogsQueue)) && void 0 !== uU ? uU : [];
          if (0 === FU.length) return;
          const tU = FU.length;
          let aU = 0;
          for (; FU.length > 0 && tU > aU;) {
            var gU, pU;
            const uU = UU._queueGeneration;
            UU._evictedSinceAdvance = 0;
            const tU = Math.min(FU.length, UU._maxBatchRecordsPerPost),
              nU = FU.slice(0, tU),
              NU = yp(nU.map((UU => UU.record)), UU._buildResourceAttributes(), null !== (gU = UU._scopeName) && void 0 !== gU ? gU : UU._instance.getLibraryId(), UU._instance.getLibraryVersion()),
              dU = yield UU._instance._sendLogsBatch(NU);
            if (UU._queueGeneration !== uU) return;
            if ("too-large" === dU.kind && nU.length > 1) UU._maxBatchRecordsPerPost = Math.max(1, Math.floor(nU.length / 2)), UU._logger.warn(`Logs batch of size ${nU.length} was too large for the ingestion endpoint, reducing batch size to ${UU._maxBatchRecordsPerPost}`);
            else {
              if (UU._retryAfter.record(dU), UU._flushTimer.pending && UU._flushTimer.arm(Math.max(UU._flushIntervalMs, UU._retryAfter.remainingMs())), "retry-later" === dU.kind) throw dU.error;
              if ("too-large" === dU.kind ? UU._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === dU.kind && UU._config.maxBatchRecordsPerPost > UU._maxBatchRecordsPerPost && (UU._maxBatchRecordsPerPost = Math.min(UU._config.maxBatchRecordsPerPost, UU._maxBatchRecordsPerPost + 1)), yield UU._persistQueueAdvance(nU.length), FU = null !== (pU = UU._instance.getPersistedProperty(NF.LogsQueue)) && void 0 !== pU ? pU : [], aU += nU.length, "fatal" === dU.kind) throw dU.error
            }
          }
        }))()
      }
      _persistQueueAdvance(UU) {
        var uU = this;
        return fF((function*() {
          var FU;
          const tU = Math.max(0, UU - uU._evictedSinceAdvance),
            aU = null !== (FU = uU._instance.getPersistedProperty(NF.LogsQueue)) && void 0 !== FU ? FU : [];
          uU._instance.setPersistedProperty(NF.LogsQueue, aU.slice(tU)), yield uU._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Ep(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(UU) {
        var uU;
        if (this._instance.optedOut) return;
        const FU = null !== (uU = this._instance.getPersistedProperty(NF.LogsQueue)) && void 0 !== uU ? uU : [];
        this._maxQueueSize > FU.length || (FU.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), FU.push(UU), this._instance.setPersistedProperty(NF.LogsQueue, FU), this._maxBufferSize > FU.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Jp(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const UU = this._instance.getPersistedProperty(NF.LogsQueue);
        return !!UU && UU.length > 0
      }
      shutdown(UU) {
        var uU = this;
        return fF((function*() {
          uU._flushTimer.clear();
          const FU = uU.flush().catch((() => {}));
          void 0 !== UU ? yield xa(FU, UU): yield FU
        }))()
      }
      flushWithTimeout(UU) {
        var uU = this;
        return fF((function*() {
          const FU = uU.flush();
          yield xa(FU, UU, (() => {
            FU.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (UU => {
          this._consecutiveFlushFailures++, this._flushJitter = zp(), this._logger.error("PostHog logs flush failed:", UU)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Zp = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function jp(UU) {
      return String(UU) + "000000"
    }

    function Qp(UU, uU, FU, tU) {
      let aU = "";
      return tU && (aU = Object.keys(tU).sort().map((UU => `${JSON.stringify(UU)}:${JSON.stringify(tU[UU])}`)).join(",")), `${UU}\0${uU}\0${null!=FU?FU:""}\0${aU}`
    }
    var rp = class {
      constructor(UU, uU, FU) {
        this._instance = UU, this._config = uU, this._logger = FU, this._series = new Map, this._flushTimer = new cp((() => this.flush().catch((UU => {
          this._logger.error("Metrics flush failed:", UU)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new na, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: UU,
          type: "count",
          value: uU,
          unit: null == FU ? void 0 : FU.unit,
          attributes: null == FU ? void 0 : FU.attributes
        })
      }
      gauge(UU, uU, FU) {
        this._capture({
          name: UU,
          type: "gauge",
          value: uU,
          unit: null == FU ? void 0 : FU.unit,
          attributes: null == FU ? void 0 : FU.attributes
        })
      }
      histogram(UU, uU, FU) {
        this._capture({
          name: UU,
          type: "histogram",
          value: uU,
          unit: null == FU ? void 0 : FU.unit,
          attributes: null == FU ? void 0 : FU.attributes
        })
      }
      flush() {
        var UU = this;
        const uU = this._flushPromise,
          FU = function() {
            var FU = fF((function*() {
              uU && (yield uU.catch((() => {}))), yield UU._doFlush()
            }));
            return function() {
              return FU.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === FU && (this._flushPromise = null)
          }));
        return this._flushPromise = FU, FU
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const UU = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(UU)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(UU) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const uU = this._runBeforeSend(UU);
        if (null === uU) return;
        if (!uU.name || "string" != typeof uU.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof uU.value || !Number.isFinite(uU.value)) return void this._logger.warn(`Dropping metric '${uU.name}': value must be a finite number`);
        if ("count" === uU.type && 0 > uU.value) return void this._logger.warn(`Dropping count '${uU.name}': counters are monotonic, value must be >= 0`);
        let FU, tU;
        try {
          FU = uU.attributes ? Ca({}, uU.attributes) : void 0, tU = Qp(uU.type, uU.name, uU.unit, FU)
        } catch (UU) {
          return void this._logger.warn(`Dropping metric '${uU.name}': attributes could not be serialized`, UU)
        }
        let aU = this._series.get(tU);
        if (!aU) {
          if (!this._admitNewSeries()) return;
          aU = {
            name: uU.name,
            type: uU.type,
            unit: uU.unit,
            attributes: FU,
            windowStartMs: Date.now()
          }, this._series.set(tU, aU)
        }
        const gU = this._typeByName.get(uU.name);
        void 0 === gU ? this._typeByName.set(uU.name, uU.type) : gU === uU.type || this._typeCollisionWarned.has(uU.name) || (this._typeCollisionWarned.add(uU.name), this._logger.warn(`Metric name '${uU.name}' is already used as a ${gU}; recording it as a ${uU.type} too will blend both series in charts. Use a distinct name.`)), this._fold(aU, uU.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(UU, uU) {
        switch (UU.type) {
          case "count":
            var FU;
            UU.total = (null !== (FU = UU.total) && void 0 !== FU ? FU : 0) + uU;
            break;
          case "gauge":
            UU.last = uU;
            break;
          case "histogram": {
            UU.hist || (UU.hist = {
              count: 0,
              sum: 0,
              min: uU,
              max: uU,
              bucketCounts: new Array(Zp.length + 1).fill(0)
            });
            const FU = UU.hist;
            FU.count += 1, FU.sum += uU, FU.min = Math.min(FU.min, uU), FU.max = Math.max(FU.max, uU), FU.bucketCounts[function(UU, uU) {
              for (let FU = 0; uU.length > FU; FU++)
                if (uU[FU] >= UU) return FU;
              return uU.length
            }(uU, Zp)] += 1;
            break
          }
        }
      }
      _runBeforeSend(UU) {
        const uU = this._config.beforeSend;
        if (!uU) return UU;
        const FU = CF(uU) ? uU : [uU];
        let tU = UU;
        for (const aU of FU) try {
          const UU = aU(tU);
          if (!UU) return this._logger.info("Metric was rejected in beforeSend function"), null;
          tU = UU
        } catch (UU) {
          return this._logger.error("Error in beforeSend function for metric:", UU), null
        }
        return tU
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Jp(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var UU = this;
        return fF((function*() {
          if (UU._flushTimer.clear(), 0 === UU._series.size) return;
          const uU = UU._series;
          UU._series = new Map, UU._seriesCapWarned = !1, UU._typeByName = new Map, UU._typeCollisionWarned = new Set;
          const FU = UU._generation,
            tU = yield UU._instance._sendMetricsBatch(UU._buildPayload(uU));
          if (FU === UU._generation) switch (UU._retryAfter.record(tU), "retry-later" === tU.kind ? (UU._consecutiveFlushFailures++, UU._flushJitter = zp()) : (UU._consecutiveFlushFailures = 0, UU._flushJitter = 1), UU._flushTimer.pending && UU._flushTimer.arm(UU._nextFlushDelay()), tU.kind) {
            case "ok":
              return;
            case "retry-later":
              return UU._mergeWindowBack(uU), void UU._flushTimer.armNoEarlierThan(UU._nextFlushDelay());
            case "too-large":
              return void UU._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void UU._logger.error("Failed to send metrics batch:", tU.error)
          }
        }))()
      }
      _buildPayload(UU) {
        return uU = this._buildMetrics(UU), FU = function(UU, uU, FU) {
          return qp(UU, uU, FU)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), tU = this._instance.getLibraryId(), aU = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: vp(FU)
            },
            scopeMetrics: [{
              scope: {
                name: tU,
                version: aU
              },
              metrics: uU
            }]
          }]
        };
        var uU, FU, tU, aU
      }
      _buildMetrics(UU) {
        const uU = jp(Date.now()),
          FU = new Map;
        for (const pU of UU.values()) {
          var tU;
          const UU = Qp(pU.type, pU.name, pU.unit, void 0);
          let nU = FU.get(UU);
          nU || (nU = Ca({
            name: pU.name
          }, pU.unit && {
            unit: pU.unit
          }), "count" === pU.type ? nU.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === pU.type ? nU.gauge = {
            dataPoints: []
          } : nU.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, FU.set(UU, nU));
          const NU = xp(null !== (tU = pU.attributes) && void 0 !== tU ? tU : {}, this._logger),
            dU = jp(pU.windowStartMs);
          if ("count" === pU.type) {
            var aU;
            const UU = {
              attributes: NU,
              startTimeUnixNano: dU,
              timeUnixNano: uU,
              asDouble: null !== (aU = pU.total) && void 0 !== aU ? aU : 0
            };
            nU.sum.dataPoints.push(UU)
          } else if ("gauge" === pU.type) {
            var gU;
            const UU = {
              attributes: NU,
              timeUnixNano: uU,
              asDouble: null !== (gU = pU.last) && void 0 !== gU ? gU : 0
            };
            nU.gauge.dataPoints.push(UU)
          } else pU.hist && nU.histogram.dataPoints.push({
            attributes: NU,
            startTimeUnixNano: dU,
            timeUnixNano: uU,
            count: pU.hist.count,
            sum: pU.hist.sum,
            min: pU.hist.min,
            max: pU.hist.max,
            bucketCounts: pU.hist.bucketCounts,
            explicitBounds: Zp
          })
        }
        return Array.from(FU.values())
      }
      _mergeWindowBack(UU) {
        for (const [tU, aU] of UU) {
          const UU = this._series.get(tU);
          if (UU) switch (UU.windowStartMs = Math.min(UU.windowStartMs, aU.windowStartMs), UU.type) {
            case "count":
              var uU, FU;
              UU.total = (null !== (uU = UU.total) && void 0 !== uU ? uU : 0) + (null !== (FU = aU.total) && void 0 !== FU ? FU : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (aU.hist)
                if (UU.hist) {
                  UU.hist.count += aU.hist.count, UU.hist.sum += aU.hist.sum, UU.hist.min = Math.min(UU.hist.min, aU.hist.min), UU.hist.max = Math.max(UU.hist.max, aU.hist.max);
                  for (let uU = 0; UU.hist.bucketCounts.length > uU; uU++) UU.hist.bucketCounts[uU] += aU.hist.bucketCounts[uU]
                } else UU.hist = aU.hist
          } else this._admitNewSeries() && this._series.set(tU, aU)
        }
      }
    };
    const Ip = function(UU) {
        let {
          debugEnabled: uU
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = {
          _log(FU) {
            let tU;
            try {
              tU = typeof window > "u" ? void 0 : window
            } catch (UU) {
              return
            }
            for (var gU = arguments.length, pU = new Array(gU > 1 ? gU - 1 : 0), nU = 1; nU < gU; nU++) pU[nU - 1] = arguments[nU];
            tU && (aU.DEBUG || tU.POSTHOG_DEBUG || uU) && !GF(tU.console) && tU.console && ("__rrweb_original__" in tU.console[FU] ? tU.console[FU].__rrweb_original__ : tU.console[FU])(UU, ...pU)
          },
          debug() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            FU._log("debug", ...uU)
          },
          info() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            FU._log("log", ...uU)
          },
          warn() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            FU._log("warn", ...uU)
          },
          error() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            FU._log("error", ...uU)
          },
          critical() {
            for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
            console.error(UU, ...FU)
          },
          uninitializedWarning(UU) {
            FU.error(`You must initialize PostHog before calling ${UU}`)
          },
          createLogger: (uU, FU) => Ip(`${UU} ${uU}`, FU)
        };
        return FU
      },
      kp = Ip("[PostHog.js]"),
      Bp = kp.createLogger;

    function Mp(UU, uU) {
      CF(UU) && UU.forEach(uU)
    }

    function Xp(UU, uU) {
      if (!yF(UU))
        if (CF(UU)) UU.forEach(uU);
        else if ((UU => UU instanceof FormData)(UU)) UU.forEach(((UU, FU) => uU(UU, FU)));
      else
        for (const FU in UU) bF.call(UU, FU) && uU(UU[FU], FU)
    }
    const Rp = function(UU) {
      for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
      for (const aU of FU)
        for (const uU in aU) void 0 !== aU[uU] && (UU[uU] = aU[uU]);
      return UU
    };

    function fp(UU) {
      const uU = Object.keys(UU);
      let FU = uU.length;
      const tU = new Array(FU);
      for (; FU--;) tU[FU] = [uU[FU], UU[uU[FU]]];
      return tU
    }
    const lp = function(UU) {
        return function() {
          try {
            for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
            return UU.apply(this, FU)
          } catch (UU) {
            kp.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), kp.critical(UU)
          }
        }
      },
      Op = function(UU) {
        const uU = {};
        return Xp(UU, (function(UU, FU) {
          (PF(UU) && UU.length > 0 || cF(UU)) && (uU[FU] = UU)
        })), uU
      };

    function Tp(UU) {
      const uU = Ca({}, UU);
      for (const FU of ["name", "message", "stack", "cause", "errors"]) try {
        FU in UU && (uU[FU] = UU[FU])
      } catch (UU) {}
      return uU
    }
    const Hp = ["herokuapp.com", "vercel.app", "netlify.app"];

    function mp(UU) {
      const uU = null == UU ? void 0 : UU.hostname;
      if (!PF(uU)) return !1;
      const FU = uU.split(".").slice(-2).join(".");
      for (const tU of Hp)
        if (FU === tU) return !1;
      return !0
    }

    function wp(UU, uU, FU, tU) {
      const {
        capture: aU = !1,
        passive: gU = !0
      } = null != tU ? tU : {};
      null == UU || UU.addEventListener(uU, FU, {
        capture: aU,
        passive: gU
      })
    }

    function Yp(UU) {
      return "ph_toolbar_internal" === UU.name
    }
    const Vp = UU => {
      if (Du) {
        try {
          const uU = UU + "=",
            FU = Du.cookie.split(";").filter((UU => UU.length));
          for (let UU = 0; FU.length > UU; UU++) {
            let tU = FU[UU];
            for (;
              " " == tU.charAt(0);) tU = tU.substring(1, tU.length);
            if (0 === tU.indexOf(uU)) return decodeURIComponent(tU.substring(uU.length, tU.length))
          }
        } catch (UU) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(UU) {
      return 0 > UU ? Math.ceil(UU) : Math.floor(UU)
    }), Number.isInteger || (Number.isInteger = function(UU) {
      return cF(UU) && isFinite(UU) && Math.floor(UU) === UU
    });
    var Dp = class UU {
        constructor(UU) {
          if (this.bytes = UU, 16 !== UU.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(uU, FU, tU, aU) {
          if (!Number.isInteger(uU) || !Number.isInteger(FU) || !Number.isInteger(tU) || !Number.isInteger(aU) || 0 > uU || 0 > FU || 0 > tU || 0 > aU || uU > 0xffffffffffff || FU > 4095 || tU > 1073741823 || aU > 4294967295) throw new RangeError("invalid field value");
          const gU = new Uint8Array(16);
          return gU[0] = uU / Math.pow(2, 40), gU[1] = uU / Math.pow(2, 32), gU[2] = uU / Math.pow(2, 24), gU[3] = uU / Math.pow(2, 16), gU[4] = uU / 256, gU[5] = uU, gU[6] = 112 | FU >>> 8, gU[7] = FU, gU[8] = 128 | tU >>> 24, gU[9] = tU >>> 16, gU[10] = tU >>> 8, gU[11] = tU, gU[12] = aU >>> 24, gU[13] = aU >>> 16, gU[14] = aU >>> 8, gU[15] = aU, new UU(gU)
        }
        toString() {
          let UU = "";
          for (let uU = 0; this.bytes.length > uU; uU++) UU = UU + (this.bytes[uU] >>> 4).toString(16) + (15 & this.bytes[uU]).toString(16), 3 !== uU && 5 !== uU && 7 !== uU && 9 !== uU || (UU += "-");
          if (36 !== UU.length) throw new Error("Invalid UUIDv7 was generated");
          return UU
        }
        clone() {
          return new UU(this.bytes.slice(0))
        }
        equals(UU) {
          return 0 === this.compareTo(UU)
        }
        compareTo(UU) {
          for (let uU = 0; 16 > uU; uU++) {
            const FU = this.bytes[uU] - UU.bytes[uU];
            if (0 !== FU) return Math.sign(FU)
          }
          return 0
        }
      },
      Un = class {
        generate() {
          const UU = this.generateOrAbort();
          if (!GF(UU)) return UU;
          {
            this._timestamp = 0;
            const UU = this.generateOrAbort();
            if (GF(UU)) throw new Error("Could not generate UUID after timestamp reset");
            return UU
          }
        }
        generateOrAbort() {
          const UU = (() => {
            const UU = Date.now();
            return cF(UU) && isFinite(UU) ? Math.min(Math.max(Math.floor(UU), 0), 0xffffffffffff) : 0
          })();
          if (UU > this._timestamp) this._timestamp = UU, this._resetCounter();
          else {
            if (this._timestamp >= UU + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Dp.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Fn
        }
      };
    let un = UU => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let uU = 0; UU.length > uU; uU++) UU[uU] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return UU
    };
    wu && !GF(wu.crypto) && crypto.getRandomValues && (un = UU => crypto.getRandomValues(UU));
    var Fn = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (un(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let tn;
    const an = () => gn().toString(),
      gn = () => (tn || (tn = new Un)).generate();
    let pn = "";
    const nn = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Nn = null;
    const dn = {
      _is_supported() {
        if (!EF(Nn)) return Nn;
        if (Nn = !1, Du) try {
          const UU = `__ph_cookie_support_${an()}`;
          dn._set(UU, "xyz"), Nn = '"xyz"' === Vp(UU), dn._remove(UU)
        } catch (tU) {
          Nn = !1
        }
        return Nn
      },
      _error(UU) {
        kp.error("cookieStore error: " + UU)
      },
      _get: Vp,
      _parse(UU) {
        let uU;
        try {
          uU = JSON.parse(dn._get(UU)) || {}
        } catch (UU) {}
        return uU
      },
      _set(UU, uU, FU, tU, aU) {
        if (!Du) return !1;
        try {
          let gU = "",
            pU = "";
          const nU = function(UU, uU) {
            if (uU) {
              let uU = function(UU) {
                let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Du;
                if (pn) return pn;
                if (!uU) return "";
                if (["localhost", "127.0.0.1"].includes(UU)) return "";
                const FU = UU.split(".");
                let tU = Math.min(FU.length, 8);
                const aU = "dmn_chk_" + an();
                for (; !pn && tU--;) {
                  const UU = FU.slice(tU).join("."),
                    gU = aU + "=1;domain=." + UU + ";path=/";
                  uU.cookie = gU + ";max-age=3", uU.cookie.includes(aU) && (uU.cookie = gU + ";max-age=0", pn = UU)
                }
                return pn
              }(UU);
              if (!uU) {
                const FU = (UU => {
                  const uU = UU.match(nn);
                  return uU ? uU[0] : ""
                })(UU);
                FU !== uU && kp.info("Warning: cookie subdomain discovery mismatch", FU, uU), uU = FU
              }
              return uU ? "; domain=." + uU : ""
            }
            return ""
          }(Du.location.hostname, tU);
          if (FU) {
            const UU = new Date;
            UU.setTime(UU.getTime() + 864e5 * FU), gU = "; expires=" + UU.toUTCString()
          }
          aU && (pU = "; secure");
          const NU = UU + "=" + encodeURIComponent(JSON.stringify(uU)) + gU + "; SameSite=Lax; path=/" + nU + pU;
          return NU.length > 3686.4 && kp.warn("cookieStore warning: large cookie, len=" + NU.length), Du.cookie = NU, !0
        } catch (UU) {
          return !1
        }
      },
      _remove(UU, uU) {
        if ((null == Du ? void 0 : Du.cookie) && (!uU || !EF(Vp(UU)))) try {
          dn._set(UU, "", -1, uU)
        } catch (UU) {
          return
        }
      }
    };
    let An = null;
    const Wn = {
        _is_supported() {
          if (!EF(An)) return An;
          let UU = !0;
          if (GF(wu)) UU = !1;
          else try {
            const uU = "__mplssupport__";
            Wn._set(uU, "xyz"), '"xyz"' !== Wn._get(uU) && (UU = !1), Wn._remove(uU)
          } catch (aU) {
            UU = !1
          }
          return UU || kp.error("localStorage unsupported; falling back to cookie store"), An = UU, UU
        },
        _error(UU) {
          kp.error("localStorage error: " + UU)
        },
        _get(UU) {
          try {
            return null == wu ? void 0 : wu.localStorage.getItem(UU)
          } catch (UU) {
            Wn._error(UU)
          }
          return null
        },
        _parse(UU) {
          try {
            return JSON.parse(Wn._get(UU)) || {}
          } catch (UU) {}
          return null
        },
        _set(UU, uU) {
          try {
            return null == wu || wu.localStorage.setItem(UU, JSON.stringify(uU)), !0
          } catch (UU) {
            Wn._error(UU)
          }
          return !1
        },
        _remove(UU) {
          try {
            null == wu || wu.localStorage.removeItem(UU)
          } catch (UU) {
            Wn._error(UU)
          }
        }
      },
      Kn = [LU, nU, KU, NU, qU, oU, AU, dU, eU],
      xn = [PU, GU, VU, DU, Pu, Gu, zU, qu],
      Ln = UU => UU + "_cpm",
      en = ["__proto__", "constructor", "prototype"],
      bn = UU => {
        if (!iF(UU)) return {};
        const uU = {};
        return Object.keys(UU).forEach((FU => {
          -1 === en.indexOf(FU) && (uU[FU] = UU[FU])
        })), uU
      },
      qn = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const FU = {};
        return [...xn, ...uU].forEach((uU => {
          const tU = UU[uU];
          GF(tU) || EF(tU) || "" === tU || (FU[uU] = tU)
        })), FU
      },
      Cn = UU => {
        let uU = 5381,
          FU = 2166136261;
        for (let tU = 0; UU.length > tU; tU++) {
          const aU = UU.charCodeAt(tU);
          uU = 33 * uU ^ aU, FU = Math.imul(FU ^ aU, 16777619)
        }
        return UU.length.toString(36) + "." + (uU >>> 0).toString(36) + "." + (FU >>> 0).toString(36)
      },
      vn = (UU, uU) => ({
        p: uU,
        f: Cn(JSON.stringify(UU))
      }),
      sn = (UU, uU) => {
        if (!uU) return {
          properties: [],
          isValid: !1
        };
        try {
          const FU = dn._parse(Ln(UU)),
            tU = (null == FU ? void 0 : FU.f) === Cn(uU) && CF(FU.p);
          return {
            properties: tU ? FU.p : [],
            isValid: tU
          }
        } catch (UU) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Gn = (UU, uU) => uU + "|" + (dn._get(Ln(UU)) || ""),
      Pn = {},
      hn = {
        _is_supported: () => !0,
        _error(UU) {
          kp.error("memoryStorage error: " + UU)
        },
        _get: UU => UU in Pn ? Pn[UU] : null,
        _parse: UU => UU in Pn ? Pn[UU] : null,
        _set: (UU, uU) => (Pn[UU] = uU, !0),
        _remove(UU) {
          delete Pn[UU]
        }
      };
    let En = null;
    const yn = {
      _is_supported() {
        if (!EF(En)) return En;
        if (En = !0, GF(wu)) En = !1;
        else try {
          const UU = "__support__";
          yn._set(UU, "xyz"), '"xyz"' !== yn._get(UU) && (En = !1), yn._remove(UU)
        } catch (tU) {
          En = !1
        }
        return En
      },
      _error(UU) {
        kp.error("sessionStorage error: ", UU)
      },
      _get(UU) {
        try {
          return null == wu ? void 0 : wu.sessionStorage.getItem(UU)
        } catch (UU) {
          yn._error(UU)
        }
        return null
      },
      _parse(UU) {
        try {
          return JSON.parse(yn._get(UU)) || null
        } catch (UU) {}
        return null
      },
      _set(UU, uU) {
        try {
          return null == wu || wu.sessionStorage.setItem(UU, JSON.stringify(uU)), !0
        } catch (UU) {
          yn._error(UU)
        }
        return !1
      },
      _remove(UU) {
        try {
          null == wu || wu.sessionStorage.removeItem(UU)
        } catch (UU) {
          yn._error(UU)
        }
      }
    };
    var cn = class {
      constructor(UU) {
        this._instance = UU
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
      optInOut(UU) {
        this.ML._set(this._storageKey, UU ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.ML._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: UU,
          opt_out_capturing_cookie_prefix: uU,
          consent_persistence_name: FU
        } = this._instance.config;
        return FU || (uU ? uU + UU : "__ph_opt_in_out_" + UU)
      }
      get _storedConsent() {
        const UU = this.ML._get(this._storageKey);
        return MF(UU) ? 1 : WF(XF, UU) ? 0 : -1
      }
      get ML() {
        const UU = this._config.opt_out_capturing_persistence_type,
          uU = "localStorage" === UU ? Wn : dn,
          FU = uU._is_supported() ? uU : hn;
        if (!this._persistentStore || this._persistentStore !== FU) {
          this._persistentStore = FU;
          const uU = "localStorage" === UU ? dn : Wn;
          uU._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(MF(uU._get(this._storageKey))), uU._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Vu ? void 0 : Vu.doNotTrack, null == Vu ? void 0 : Vu.msDoNotTrack, nF.doNotTrack, null == Vu ? void 0 : Vu.globalPrivacyControl].some((UU => MF(UU)))
      }
    };

    function zn(UU, uU) {
      var FU;
      const tU = null == UU || null === (FU = UU.config) || void 0 === FU ? void 0 : FU.get_current_url;
      if (!vF(tU)) return uU;
      try {
        const UU = tU(uU);
        return PF(UU) && UU ? UU : uU
      } catch (UU) {
        return kp.error("Error in get_current_url, falling back to window.location.href", UU), uU
      }
    }

    function Jn(UU) {
      var uU;
      return UU instanceof Element && ("__POSTHOG_TOOLBAR__" === UU.id || !!(null === (uU = UU.closest) || void 0 === uU ? void 0 : uU.call(UU, ".toolbar-global-fade-container")))
    }

    function Sn(UU) {
      return !!UU && 1 === UU.nodeType
    }

    function Zn(UU, uU) {
      return !!UU && !!UU.tagName && UU.tagName.toLowerCase() === uU.toLowerCase()
    }

    function jn(UU) {
      return !!UU && 3 === UU.nodeType
    }

    function Qn(UU) {
      return !!UU && 11 === UU.nodeType && Sn(UU.host)
    }

    function rn(UU) {
      return UU ? KF(UU).split(/\s+/) : []
    }

    function In(UU, uU) {
      const FU = function(UU) {
        var uU;
        const FU = null == wu || null === (uU = wu.location) || void 0 === uU ? void 0 : uU.href;
        return GF(FU) ? void 0 : zn(UU, FU)
      }(uU);
      return !!(FU && UU && UU.some((UU => FU.match(UU))))
    }

    function kn(UU) {
      let uU = "";
      switch (typeof UU.className) {
        case "string":
          uU = UU.className;
          break;
        case "object":
          uU = (UU.className && "baseVal" in UU.className ? UU.className.baseVal : null) || UU.getAttribute("class") || "";
          break;
        default:
          uU = ""
      }
      return rn(uU)
    }

    function Bn(UU) {
      return yF(UU) ? null : KF(UU).split(/(\s+)/).filter((UU => bN(UU))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Mn(UU) {
      let uU = "";
      return NN(UU) && !dN(UU) && UU.childNodes && UU.childNodes.length && Xp(UU.childNodes, (function(UU) {
        var FU;
        jn(UU) && UU.textContent && (uU += null !== (FU = Bn(UU.textContent)) && void 0 !== FU ? FU : "")
      })), KF(uU)
    }

    function Xn(UU) {
      var uU;
      return GF(UU.target) ? UU.srcElement || null : (null === (uU = UU.target) || void 0 === uU ? void 0 : uU.shadowRoot) ? UU.composedPath()[0] || null : UU.target || null
    }
    const Rn = ["a", "button", "form", "input", "select", "textarea", "label"];

    function fn(UU, uU) {
      const FU = UU.matches || UU.matchesSelector || UU.msMatchesSelector || UU.mozMatchesSelector || UU.webkitMatchesSelector || UU.oMatchesSelector;
      try {
        return !!FU && FU.call(UU, uU)
      } catch (UU) {
        return !1
      }
    }

    function On(UU, uU) {
      if (GF(uU)) return !0;
      for (const FU of UU)
        if (uU.some((UU => fn(FU, UU)))) return !0;
      return !1
    }

    function Tn(UU) {
      const uU = UU.parentNode;
      return !(!uU || !Sn(uU)) && uU
    }
    const Hn = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      mn = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      wn = [...mn, "+", "-", "\u2212", "\u2013"],
      Yn = wn.length + 10,
      Vn = ["button", "a", "input", "select", "textarea", "label"],
      Dn = ["button", "link", "tab", "menuitem", "option"],
      UN = (UU, uU) => /[a-z0-9]/i.test(uU) ? WF(wn, uU) ? new RegExp(`\\b${uU}\\b`).test(UU) : UU.includes(uU) : UU === uU,
      uN = UU => WF(Vn, UU.tagName.toLowerCase()) || WF(Dn, (UU.getAttribute("role") || "").toLowerCase());

    function FN(UU) {
      let uU = "",
        FU = "";
      const tU = UU => {
        Sn(UU) && NN(UU) && !dN(UU) && (uU += ` ${Mn(UU)}`, FU = FU || UU.getAttribute("aria-label") || "", Xp(UU.childNodes, tU))
      };
      tU(UU), uU = KF(uU.replace(/\s+/g, " "));
      const aU = (bN(uU) ? uU : "").toLowerCase(),
        gU = UU.getAttribute("aria-label") || (aU ? "" : FU);
      return {
        safeText: aU,
        ariaLabel: KF(gU).toLowerCase()
      }
    }
    const tN = [".ph-no-rageclick", ".ph-no-capture"],
      aN = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function gN(UU, uU) {
      if (!wu || pN(UU)) return !1;
      let FU, tU, aU;
      var gU, pU;
      if (JF(uU) ? (FU = !!uU && tN, tU = void 0, aU = !1) : (FU = null !== (gU = null == uU ? void 0 : uU.css_selector_ignorelist) && void 0 !== gU ? gU : tN, tU = null == uU ? void 0 : uU.content_ignorelist, aU = null !== (pU = null == uU ? void 0 : uU.ignore_text_selection) && void 0 !== pU && pU), !1 === FU) return !1;
      if (aU && function(UU) {
          return !(!UU || !Sn(UU)) && (!!Zn(UU, "textarea") || (Zn(UU, "input") ? WF(aN, (UU.getAttribute("type") || "").toLowerCase()) : function(UU) {
            var uU;
            if (UU.isContentEditable) return !0;
            const FU = null === (uU = UU.getAttribute) || void 0 === uU ? void 0 : uU.call(UU, "contenteditable");
            return "true" === FU || "" === FU
          }(UU)))
        }(UU)) return !1;
      const {
        targetElementList: nU
      } = nN(UU, !1);
      return !(tU && function(UU, uU) {
        let FU, {
          safeText: tU,
          ariaLabel: aU
        } = uU;
        if (!0 === UU) FU = mn;
        else {
          if (!CF(UU)) return !1;
          if (UU.length > Yn) return kp.error(`[PostHog] content_ignorelist array cannot exceed ${Yn} items. Use css_selector_ignorelist for more complex matching.`), !1;
          FU = UU.map((UU => UU.toLowerCase()))
        }
        return FU.some((UU => UN(tU, UU) || UN(aU, UU)))
      }(tU, function(UU, uU) {
        for (const FU of uU)
          if (uN(FU)) return FN(FU);
        for (const FU of uU) {
          try {
            if ("pointer" !== (null == wu ? void 0 : wu.getComputedStyle(FU).getPropertyValue("cursor"))) break
          } catch (UU) {
            break
          }
          const uU = FN(FU);
          if (uU.safeText || uU.ariaLabel) return uU
        }
        return FN(UU)
      }(UU, nU)) || On(nU, FU))
    }
    const pN = UU => !UU || Zn(UU, "html") || !Sn(UU),
      nN = (UU, uU) => {
        if (!wu || pN(UU)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let FU = !1;
        const tU = [UU];
        let aU = UU;
        for (; aU.parentNode && !Zn(aU, "body");) {
          if (Qn(aU.parentNode)) {
            tU.push(aU.parentNode.host), aU = aU.parentNode.host;
            continue
          }
          const gU = Tn(aU);
          if (!gU) break;
          if (uU || Rn.indexOf(gU.tagName.toLowerCase()) > -1) FU = !0;
          else try {
            const UU = wu.getComputedStyle(gU);
            UU && "pointer" === UU.getPropertyValue("cursor") && (FU = !0)
          } catch (UU) {}
          tU.push(gU), aU = gU
        }
        return {
          parentIsUsefulElement: FU,
          targetElementList: tU
        }
      };

    function NN(UU) {
      const uU = new Set;
      let FU = 0;
      for (let gU = UU; gU.parentNode && !Zn(gU, "body"); gU = gU.parentNode) {
        if (FU++ >= 1e3 || uU.has(gU)) return !1;
        uU.add(gU);
        const UU = kn(gU);
        if (WF(UU, "ph-sensitive") || WF(UU, "ph-no-capture")) return !1
      }
      if (WF(kn(UU), "ph-include")) return !0;
      const tU = UU.type || "";
      if (PF(tU)) switch (tU.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const aU = UU.name || UU.id || "";
      return !PF(aU) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(aU.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function dN(UU) {
      return !!(Zn(UU, "input") && !["button", "checkbox", "submit", "reset"].includes(UU.type) || Zn(UU, "select") || Zn(UU, "textarea") || "true" === UU.getAttribute("contenteditable"))
    }
    const AN = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      oN = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      WN = [16, 15, 14, 13],
      KN = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      xN = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      LN = /[0-9A-Za-z_]/;

    function eN(UU) {
      let uU = 0,
        FU = !1;
      for (let tU = UU.length - 1; tU >= 0; tU--) {
        let aU = UU.charCodeAt(tU) - 48;
        FU && (aU *= 2, aU > 9 && (aU -= 9)), uU += aU, FU = !FU
      }
      return uU % 10 == 0
    }

    function bN(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (yF(UU)) return !1;
      if (PF(UU)) {
        if (UU = KF(UU), uU ? AN.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
            let uU;
            for (oN.lastIndex = 0; uU = oN.exec(UU);) {
              const UU = uU[2];
              if (!UU) continue;
              const FU = UU.replace(/[- ]/g, "");
              for (let uU = 0; FU.length > uU; uU++)
                for (const UU of WN) {
                  const tU = uU + UU;
                  if (FU.length >= tU) {
                    const UU = FU.slice(uU, tU);
                    if (AN.test(UU) && eN(UU)) return !0
                  }
                }
            }
            return !1
          }(UU)) return !1;
        if (uU ? KN.test(UU) : function(UU) {
            let uU;
            for (xN.lastIndex = 0; uU = xN.exec(UU);) {
              const UU = uU[1],
                FU = uU[3];
              if (!(UU && FU && LN.test(UU) && LN.test(FU))) return !0
            }
            return !1
          }(UU)) return !1
      }
      return !0
    }

    function qN(UU) {
      let uU = Mn(UU);
      return uU = `${uU} ${CN(UU)}`.trim(), bN(uU) ? uU : ""
    }

    function CN(UU) {
      let uU = "";
      return UU && UU.childNodes && UU.childNodes.length && Xp(UU.childNodes, (function(UU) {
        var FU;
        if (UU && "span" === (null === (FU = UU.tagName) || void 0 === FU ? void 0 : FU.toLowerCase())) try {
          const FU = Mn(UU);
          uU = `${uU} ${FU}`.trim(), UU.childNodes && UU.childNodes.length && (uU = `${uU} ${CN(UU)}`.trim())
        } catch (UU) {
          kp.error("[AutoCapture]", UU)
        }
      })), uU
    }

    function vN(UU) {
      return UU.replace(/"|\\"/g, '\\"')
    }

    function iN(UU) {
      const uU = UU.attr__class;
      if (uU) return CF(uU) ? uU : rn(uU)
    }
    const sN = Bp("[Dead Clicks]"),
      GN = () => !0,
      PN = UU => {
        var uU;
        const FU = !!(null === (uU = UU.instance.persistence) || void 0 === uU ? void 0 : uU.get_property(MU)),
          tU = UU.instance.config.capture_dead_clicks;
        return JF(tU) ? tU : !!iF(tU) || FU
      };
    var hN = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(UU, uU, FU) {
        this.instance = UU, this.isEnabled = uU, this.onCapture = FU, this.startIfEnabledOrStop()
      }
      onRemoteConfig(UU) {
        if (!UU.ok) return;
        const uU = UU.config;
        "captureDeadClicks" in uU && (this.instance.persistence && this.instance.persistence.register({
          [MU]: uU.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(UU) {
        var uU, FU, tU;
        (null === (uU = nF.__PosthogExtensions__) || void 0 === uU ? void 0 : uU.initDeadClicksAutocapture) ? UU(): null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (tU = FU.loadExternalDependency) || void 0 === tU || tU.call(FU, this.instance, "dead-clicks-autocapture", (uU => {
          uU ? sN.error("failed to load script", uU) : UU()
        }))
      }
      _start() {
        var UU;
        if (Du) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (UU = nF.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.initDeadClicksAutocapture)) {
            const UU = iF(this.instance.config.capture_dead_clicks) ? Ca({}, this.instance.config.capture_dead_clicks) : {};
            UU.__onCapture = this.onCapture, this.onCapture && (UU.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = nF.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, UU), this._lazyLoadedDeadClicksAutocapture.start(Du), sN.info("starting...")
          }
        } else sN.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, sN.info("stopping..."))
      }
    };
    const EN = Bp("[SegmentIntegration]");

    function yN(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tU = UU.config.segment;
      if (!tU) return uU();
      const {
        analytics: aU,
        filterProperties: gU
      } = (UU => vF(UU.register))(pU = tU) ? {
        analytics: pU
      } : pU;
      var pU;
      ! function(UU, uU, FU, tU) {
        const aU = uU => {
            const aU = () => uU.anonymousId() || an();
            UU.config.get_device_id = aU, tU && uU.id() && (UU.register({
              distinct_id: uU.id(),
              $device_id: aU()
            }), UU.persistence.set_property(qu, Ru)), FU(tU ? void 0 : uU.anonymousId() || void 0)
          },
          gU = uU.user();
        "then" in gU && vF(gU.then) ? gU.then(aU) : aU(gU)
      }(UU, aU, (FU => {
        aU.register(function(UU, uU) {
          let {
            filterProperties: FU
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || EN.warn("This browser does not have Promise support, and can not use the segment integration");
          const tU = (tU, aU) => {
            if (!aU) return tU;
            const gU = !!uU && tU.event.anonymousId === uU && !tU.event.userId;
            gU || tU.event.userId || tU.event.anonymousId === UU.get_distinct_id() || (EN.info("No userId set, resetting PostHog"), UU.reset()), gU || (uU = void 0), tU.event.userId && tU.event.userId !== UU.get_distinct_id() && (EN.info("UserId set, identifying with PostHog"), UU.identify(tU.event.userId));
            let pU = UU.calculateEventProperties(aU, tU.event.properties);
            if (!yF(FU)) {
              const UU = tU.event.properties || {},
                uU = {};
              for (const FU of Object.keys(pU)) bF.call(UU, FU) || (uU[FU] = pU[FU]);
              const aU = ((UU, uU) => {
                const FU = CF(UU) ? UU : [UU];
                let tU = Ca({}, uU);
                for (const aU of FU) try {
                  if (tU = aU(tU), yF(tU)) return null
                } catch (UU) {
                  return EN.error("Error in Segment filterProperties:", UU), null
                }
                return tU
              })(FU, uU);
              if (yF(aU)) return tU;
              pU = aU
            }
            return tU.event.properties = Object.assign({}, pU, tU.event.properties), tU
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: UU => tU(UU, UU.event.event),
            page: UU => tU(UU, Ou),
            identify: UU => tU(UU, Hu),
            screen: UU => tU(UU, "$screen")
          }
        }(UU, FU, {
          filterProperties: gU
        })).then((() => {
          uU()
        }), (UU => {
          EN.error("Failed to register the Segment integration", UU), uU()
        }))
      }), FU)
    }
    const cN = "posthog-js";

    function zN(UU) {
      let {
        organization: uU,
        projectId: FU,
        prefix: tU,
        severityAllowList: aU = ["error"],
        sendExceptionsToPostHog: gU = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return pU => {
        var nU, NU, dU, AU, oU;
        if ("*" !== aU && !aU.includes(pU.level) || !UU.__loaded) return pU;
        pU.tags || (pU.tags = {});
        const WU = UU.requestRouter.endpointFor("ui", `/project/${UU.config.token}/person/${UU.get_distinct_id()}`);
        pU.tags["PostHog Person URL"] = WU, UU.sessionRecordingStarted() && (pU.tags["PostHog Recording URL"] = UU.get_session_replay_url({
          withTimestamp: !0
        }));
        const KU = (null === (nU = pU.exception) || void 0 === nU ? void 0 : nU.values) || [],
          xU = KU.map((UU => Ca(Ca({}, UU), {}, {
            stacktrace: UU.stacktrace ? Ca(Ca({}, UU.stacktrace), {}, {
              type: "raw",
              frames: (UU.stacktrace.frames || []).map((UU => Ca(Ca({}, UU), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          LU = {
            $exception_message: (null === (NU = KU[0]) || void 0 === NU ? void 0 : NU.value) || pU.message,
            $exception_type: null === (dU = KU[0]) || void 0 === dU ? void 0 : dU.type,
            $exception_level: pU.level,
            $exception_list: xU,
            $sentry_event_id: pU.event_id,
            $sentry_exception: pU.exception,
            $sentry_exception_message: (null === (AU = KU[0]) || void 0 === AU ? void 0 : AU.value) || pU.message,
            $sentry_exception_type: null === (oU = KU[0]) || void 0 === oU ? void 0 : oU.type,
            $sentry_tags: pU.tags
          };
        var eU;
        return uU && FU && (LU.$sentry_url = (tU || "https://sentry.io/organizations/") + uU + "/issues/?project=" + FU + "&query=" + pU.event_id), gU && (null === (eU = UU.exceptions) || void 0 === eU || eU.sendExceptionEvent(LU)), pU
      }
    }
    var JN = class {
        constructor(UU, uU, FU, tU, aU, gU) {
          this.name = cN, this.setupOnce = function(pU) {
            pU(zN(UU, {
              organization: uU,
              projectId: FU,
              prefix: tU,
              severityAllowList: aU,
              sendExceptionsToPostHog: null == gU || gU
            }))
          }
        }
      },
      SN = class {
        constructor(UU) {
          this._onSessionIdChange = (UU, uU, FU) => {
            FU && (FU.noSessionId || FU.activityTimeout || FU.sessionPastMaximumLength || FU.crossTabAdoption) && (kp.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: UU,
              changeReason: FU
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = UU, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var UU;
          this._unsubscribeSessionId = null === (UU = this._instance.sessionManager) || void 0 === UU ? void 0 : UU.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var UU;
          null === (UU = this._unsubscribeSessionId) || void 0 === UU || UU.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(UU, uU) {
          var FU;
          const tU = this._previousPageViewProperties(UU, uU);
          return this._currentPageview = {
            pathname: null !== (FU = null == wu ? void 0 : wu.location.pathname) && void 0 !== FU ? FU : "",
            pageViewId: uU,
            timestamp: UU
          }, this._instance.scrollManager.resetContext(), tU
        }
        doPageLeave(UU) {
          var uU;
          return this._previousPageViewProperties(UU, null === (uU = this._currentPageview) || void 0 === uU ? void 0 : uU.pageViewId)
        }
        doEvent() {
          var UU;
          return {
            $pageview_id: null === (UU = this._currentPageview) || void 0 === UU ? void 0 : UU.pageViewId
          }
        }
        _previousPageViewProperties(UU, uU) {
          const FU = this._currentPageview;
          if (!FU) return {
            $pageview_id: uU
          };
          let tU = {
            $pageview_id: uU,
            $prev_pageview_id: FU.pageViewId
          };
          const aU = this._instance.scrollManager.getContext();
          if (aU && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: UU,
              lastScrollY: uU,
              maxScrollY: FU,
              maxContentHeight: gU,
              lastContentY: pU,
              maxContentY: nU
            } = aU;
            if (!(GF(UU) || GF(uU) || GF(FU) || GF(gU) || GF(pU) || GF(nU))) {
              UU = Math.ceil(UU), uU = Math.ceil(uU), FU = Math.ceil(FU), gU = Math.ceil(gU), pU = Math.ceil(pU), nU = Math.ceil(nU);
              const aU = UU > 1 ? HF(uU / UU, 0, 1, kp) : 1,
                NU = UU > 1 ? HF(FU / UU, 0, 1, kp) : 1,
                dU = gU > 1 ? HF(pU / gU, 0, 1, kp) : 1,
                AU = gU > 1 ? HF(nU / gU, 0, 1, kp) : 1;
              tU = Rp(tU, {
                $prev_pageview_last_scroll: uU,
                $prev_pageview_last_scroll_percentage: aU,
                $prev_pageview_max_scroll: FU,
                $prev_pageview_max_scroll_percentage: NU,
                $prev_pageview_last_content: pU,
                $prev_pageview_last_content_percentage: dU,
                $prev_pageview_max_content: nU,
                $prev_pageview_max_content_percentage: AU
              })
            }
          }
          return FU.pathname && (tU.$prev_pageview_pathname = FU.pathname), FU.timestamp && (tU.$prev_pageview_duration = (UU.getTime() - FU.timestamp.getTime()) / 1e3), tU
        }
      };
    const ZN = ["flags", "surveys"],
      jN = {
        [sU]: {
          exposure: "hidden"
        },
        [EU]: {
          exposure: "hidden"
        },
        [yU]: {
          exposure: "hidden"
        },
        [ZU]: {
          exposure: "hidden"
        },
        [zU]: {
          exposure: "hidden"
        },
        [SU]: {
          exposure: "hidden"
        },
        [jU]: {
          exposure: "event"
        },
        [QU]: {
          exposure: "hidden"
        },
        [RU]: {
          exposure: "hidden"
        },
        [rU]: {
          exposure: "event"
        },
        [IU]: {
          exposure: "hidden"
        },
        [kU]: {
          exposure: "event"
        },
        [BU]: {
          exposure: "event"
        },
        [MU]: {
          exposure: "event"
        },
        [XU]: {
          exposure: "hidden"
        },
        [fU]: {
          exposure: "event"
        },
        [lU]: {
          exposure: "hidden"
        },
        [OU]: {
          exposure: "hidden"
        },
        [VU]: {
          exposure: "hidden"
        },
        [DU]: {
          exposure: "event"
        },
        [TU]: {
          exposure: "event",
          shouldSkipFromEventProperties: UU => EF(UU)
        },
        [Uu]: {
          exposure: "event"
        },
        [uu]: {
          exposure: "event"
        },
        [Fu]: {
          exposure: "event"
        },
        [tu]: {
          exposure: "event"
        },
        [au]: {
          exposure: "hidden"
        },
        [KU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [nU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pU]: {
          exposure: "hidden"
        },
        [NU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [qU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [oU]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [WU]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [CU]: {
          exposure: "hidden"
        },
        [vU]: {
          exposure: "hidden"
        },
        [LU]: {
          exposure: "hidden"
        },
        [xU]: {
          exposure: "hidden"
        },
        [pu]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [nu]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Nu]: {
          exposure: "event"
        },
        [du]: {
          exposure: "hidden"
        },
        [Au]: {
          exposure: "hidden"
        },
        [ou]: {
          exposure: "hidden"
        },
        [Wu]: {
          exposure: "hidden"
        },
        [Ku]: {
          exposure: "hidden"
        },
        [xu]: {
          exposure: "event"
        },
        [Lu]: {
          exposure: "event"
        },
        [eu]: {
          exposure: "event"
        },
        [bu]: {
          exposure: "event"
        },
        [eU]: {
          exposure: "hidden"
        },
        [bU]: {
          exposure: "hidden"
        },
        [gu]: {
          exposure: "event"
        },
        [dU]: {
          exposure: "hidden"
        },
        [AU]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [qu]: {
          exposure: "hidden"
        },
        [Cu]: {
          exposure: "hidden"
        },
        [vu]: {
          exposure: "hidden"
        },
        [iu]: {
          exposure: "hidden"
        },
        [su]: {
          exposure: "hidden"
        },
        [Gu]: {
          exposure: "hidden"
        },
        [Pu]: {
          exposure: "hidden"
        },
        [HU]: {
          exposure: "event"
        },
        [mU]: {
          exposure: "event"
        },
        [wU]: {
          exposure: "event"
        },
        [YU]: {
          exposure: "event"
        },
        [yu]: {
          exposure: "event"
        },
        [cu]: {
          exposure: "event"
        },
        [zu]: {
          exposure: "hidden"
        },
        [Ju]: {
          exposure: "hidden"
        },
        [Su]: {
          exposure: "hidden"
        },
        [Zu]: {
          exposure: "hidden"
        },
        [ju]: {
          exposure: "hidden"
        },
        [Qu]: {
          exposure: "hidden"
        },
        [ru]: {
          exposure: "hidden"
        },
        [Iu]: {
          exposure: "hidden"
        },
        [ku]: {
          exposure: "hidden"
        },
        [Bu]: {
          exposure: "event"
        }
      },
      QN = [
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
      rN = UU => {
        const uU = jN[UU];
        if (uU) return uU;
        for (const [FU, tU] of QN)
          if (0 === UU.indexOf(FU)) return tU
      };

    function IN() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (tU) {
        return
      }
    }
    const kN = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (tU) {
          return !1
        }
      },
      BN = (UU, uU) => UU >= uU && kN(),
      MN = (UU, uU, FU, tU) => {
        if (0 === UU) {
          if (kN()) {
            const UU = uU + 1;
            return UU === FU && tU(), UU
          }
          return uU
        }
        return 0
      },
      XN = (UU, uU) => {
        try {
          let FU;
          return JSON.stringify(UU, ((UU, uU) => {
            var tU;
            return rF(uU) ? (null !== (tU = FU) && void 0 !== tU || (FU = new WeakMap), FU.has(uU) || FU.set(uU, Tp(uU)), FU.get(uU)) : "bigint" == typeof uU ? uU.toString() : uU
          }), uU)
        } catch (uU) {
          return LF(UU)
        }
      },
      RN = UU => {
        const uU = null == Du ? void 0 : Du.createElement("a");
        return GF(uU) ? null : (uU.href = UU, uU)
      },
      fN = function(UU, uU) {
        const FU = ((UU.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let tU;
        for (let aU = 0; FU.length > aU; aU++) {
          const UU = FU[aU].split("=");
          if (UU[0] === uU) {
            tU = UU;
            break
          }
        }
        if (!CF(tU) || 2 > tU.length) return "";
        {
          let UU = tU[1];
          try {
            UU = decodeURIComponent(UU)
          } catch (uU) {
            kp.error("Skipping decoding for malformed query param: " + UU)
          }
          return UU.replace(/\+/g, " ")
        }
      },
      lN = function(UU, uU, FU) {
        if (!UU || !uU || !uU.length) return UU;
        const tU = UU.split("#"),
          aU = tU[1],
          gU = (tU[0] || "").split("?"),
          pU = gU[1],
          nU = gU[0],
          NU = (pU || "").split("&"),
          dU = [];
        for (let oU = 0; NU.length > oU; oU++) {
          const UU = NU[oU].split("=");
          CF(UU) && (uU.includes(UU[0]) ? dU.push(UU[0] + "=" + FU) : dU.push(NU[oU]))
        }
        let AU = nU;
        return null != pU && (AU += "?" + dU.join("&")), null != aU && (AU += "#" + aU), AU
      },
      ON = function(UU, uU) {
        const FU = UU.match(new RegExp(uU + "=([^&]*)"));
        return FU ? FU[1] : null
      },
      TN = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      HN = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...TN],
      mN = "<masked>",
      wN = ["li_fat_id"];

    function YN(UU, uU, FU) {
      if (!Du) return {};
      const tU = uU ? [...TN, ...FU || []] : [],
        aU = VN(lN(Du.URL, tU, mN), UU),
        gU = function() {
          const UU = {};
          return Xp(wN, (function(uU) {
            const FU = Vp(uU);
            UU[uU] = FU || null
          })), UU
        }();
      return Rp(gU, aU)
    }

    function VN(UU, uU) {
      const FU = HN.concat(uU || []),
        tU = {};
      return Xp(FU, (function(uU) {
        const FU = fN(UU, uU);
        tU[uU] = FU || null
      })), tU
    }

    function DN(UU) {
      const uU = function(UU) {
          return UU ? 0 === UU.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === UU.search("https?://(.*)bing.com") ? "bing" : 0 === UU.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === UU.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(UU),
        FU = "yahoo" != uU ? "q" : "p",
        tU = {};
      if (!EF(uU)) {
        tU.$search_engine = uU;
        const UU = Du ? fN(Du.referrer, FU) : "";
        UU.length && (tU.ph_keyword = UU)
      }
      return tU
    }

    function Ud() {
      return navigator.language || navigator.userLanguage
    }

    function ud() {
      const UU = Ud();
      return "string" == typeof UU ? UU.split("-")[0] : void 0
    }
    const Fd = "$direct";

    function td() {
      return (null == Du ? void 0 : Du.referrer) || Fd
    }

    function gd(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tU = UU ? [...TN, ...uU || []] : [],
        aU = FU ? oa(null == UF ? void 0 : UF.href) : null == UF ? void 0 : UF.href,
        gU = null == aU ? void 0 : aU.substring(0, 1e3);
      return {
        r: td().substring(0, 1e3),
        u: gU ? lN(gU, tU, mN) : void 0
      }
    }

    function pd(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var FU;
      const {
        r: tU,
        u: aU
      } = UU, gU = uU ? oa(aU) : aU, pU = {
        $referrer: tU,
        $referring_domain: null == tU ? void 0 : tU == Fd ? Fd : null === (FU = RN(tU)) || void 0 === FU ? void 0 : FU.host
      };
      if (gU) {
        pU.$current_url = gU;
        const UU = RN(gU);
        pU.$host = null == UU ? void 0 : UU.host, pU.$pathname = null == UU ? void 0 : UU.pathname;
        const uU = VN(gU);
        Rp(pU, uU)
      }
      if (tU) {
        const UU = DN(tU);
        Rp(pU, UU)
      }
      return pU
    }

    function nd() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (tU) {
        return
      }
    }
    const Nd = {
        flags: AU,
        surveys: nu
      },
      dd = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Ad = UU => `${UU}_cookie_identity_change_pending`,
      od = UU => {
        let uU = "",
          FU = 0;
        for (const tU of UU) {
          const UU = encodeURIComponent(JSON.stringify(tU).slice(1, -1)).length;
          if (FU + UU > 1e3) break;
          uU += tU, FU += UU
        }
        return uU
      },
      Wd = "main",
      Kd = [KU, nU, NU, qU, oU, AU, WU, LU],
      xd = UU => -1 !== Kd.indexOf(UU),
      Ld = [zU, SU],
      ed = UU => -1 !== Ld.indexOf(UU),
      bd = (UU, uU) => {
        try {
          return JSON.stringify(UU) === JSON.stringify(uU)
        } catch (gU) {
          return UU === uU
        }
      },
      qd = UU => {
        if (!UU) return {};
        const uU = JSON.parse(UU);
        return iF(uU) ? uU : {}
      },
      Cd = (UU, uU) => {
        Xp(UU, ((FU, tU) => {
          const aU = rN(tU);
          aU && "event" !== aU.exposure || {}.hasOwnProperty.call(uU, tU) || delete UU[tU]
        }))
      };
    var vd = class {
      constructor(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !UU.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = UU, this._ownsSplitStorage = FU, this.props = {}, this._campaign_params_url = void 0, this._name = (UU => {
            let uU = "";
            return UU.token && (uU = UU.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), UU.persistence_name ? "ph_" + UU.persistence_name : "ph_" + uU + "_posthog"
          })(UU), this._disabled = UU.disable_persistence || !!uU, this.ML = this._buildStorage(UU), this._splitStorage = this._resolveSplitStorage(UU), this.load(tU), this._markLoadedCrossTabFeatureFlagChangesPending(), UU.debug && kp.info("Persistence loaded", UU.persistence, Ca({}, this.props)), this.update_config(UU, UU, uU), this.save(), wu) {
          const UU = () => this.flush();
          wp(wu, "beforeunload", UU, {
            capture: !1
          }), wp(wu, "pagehide", UU, {
            capture: !1
          }), this._onStorage = UU => {
            if (this._splitStorageEligible && (!UU.storageArea || UU.storageArea === (null == wu ? void 0 : wu.localStorage)) && UU.key)
              if (UU.key !== this._name) {
                if (this._splitStorage) {
                  const uU = ZN.find((uU => UU.key === this._groupEntryName(uU)));
                  uU && this._syncCrossTabFeatureFlagProperties(UU.key, uU)
                }
              } else this._syncCrossTabFeatureFlagProperties(UU.key, Wd)
          }, wp(wu, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(UU) {
        Object.entries(UU).forEach((UU => {
          let [uU, FU] = UU;
          const tU = this._pendingCrossTabFeatureFlagChanges.get(uU);
          if (!xd(uU) || !0 === tU) return;
          if (!0 === FU) return void this._setCrossTabFeatureFlagChangesPending(uU, !0);
          const aU = new Set(tU || []);
          FU.forEach((UU => aU.add(UU))), aU.size && this._setCrossTabFeatureFlagChangesPending(uU, aU)
        }))
      }
      onCrossTabFeatureFlagChange(UU) {
        return this._crossTabFeatureFlagHandlers.add(UU), () => this._crossTabFeatureFlagHandlers.delete(UU)
      }
      destroy() {
        this._onStorage && wu && (wu.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(UU, uU) {
        let FU, tU, aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (tU = Wn._get(UU), EF(tU)) {
            const UU = this._slotWriteState(uU);
            return UU.storageValue = null, uU !== Wd && (UU.persisted = !1), !1
          }
          FU = qd(tU)
        } catch (UU) {
          return !1
        }
        const gU = uU === Wd ? FU : Wn._parse(this._name);
        if (gU && this._hasCrossTabFeatureFlagIdentityMismatch(gU)) return !1;
        const pU = this._mergeCrossTabFeatureFlagProperties(FU, uU, aU);
        return uU === Wd && this._splitStorage && !bd(this._partitionProps().main, FU) || this._rememberCrossTabStorageFingerprint(FU, uU, !0, tU), pU
      }
      _hasCrossTabFeatureFlagIdentityMismatch(UU) {
        const uU = this.props[GU],
          FU = UU[GU];
        return !GF(uU) && !GF(FU) && uU !== FU
      }
      _rememberCrossTabStorageFingerprint(UU, uU, FU, tU) {
        const aU = this._slotWriteState(uU);
        aU.storageValue = tU, uU !== Wd && (aU.persisted = FU);
        try {
          aU.fingerprint = this._entryFingerprint(UU, uU)
        } catch (UU) {
          aU.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(UU, uU, FU) {
        let tU = !1;
        return Kd.forEach((FU => {
          var aU;
          const gU = null === (aU = rN(FU)) || void 0 === aU ? void 0 : aU.storageGroup;
          if (uU === Wd && this._splitStorage && gU || uU !== Wd && gU !== uU) return;
          const pU = FU in UU,
            nU = this._mergePendingCrossTabFeatureFlagChanges(FU, pU ? UU[FU] : void 0),
            NU = this._pendingCrossTabFeatureFlagChanges.has(FU) ? FU in this.props : pU;
          NU === FU in this.props && bd(nU, this.props[FU]) || (NU ? this._setProp(FU, nU, !1) : this._deleteProp(FU, !1), tU = !0)
        })), tU && FU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())), tU
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const UU = Wn._get(this._name),
            uU = this._slotWriteState(Wd);
          let FU, tU = !1,
            aU = !1;
          if (UU !== uU.storageValue)
            if (EF(UU)) uU.storageValue = null;
            else {
              if (FU = qd(UU), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(FU), this._crossTabFeatureFlagIdentityMismatch) return !1;
              aU = this._mergeCrossTabFeatureFlagProperties(FU, Wd, !1), !this._splitStorage || bd(this._partitionProps().main, FU) ? this._rememberCrossTabStorageFingerprint(FU, Wd, !0, UU) : uU.storageValue = UU, tU = !0
            } return this._splitStorage && ZN.forEach((UU => {
            const uU = Wn._get(this._groupEntryName(UU)),
              gU = this._slotWriteState(UU),
              pU = FU || {},
              nU = tU && Kd.some((uU => {
                var FU;
                return (null === (FU = rN(uU)) || void 0 === FU ? void 0 : FU.storageGroup) === UU && uU in pU
              }));
            if (uU === gU.storageValue && !nU) return;
            if (EF(uU)) return gU.storageValue = null, gU.persisted = !1, void(nU && (aU = this._mergeCrossTabFeatureFlagProperties(pU, UU, !1) || aU));
            const NU = qd(uU);
            aU = this._mergeCrossTabFeatureFlagProperties(NU, UU, !1) || aU, this._rememberCrossTabStorageFingerprint(NU, UU, !0, uU)
          })), aU
        } catch (tU) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(UU, uU) {
        this._pendingCrossTabFeatureFlagChanges.set(UU, uU);
        const FU = rN(UU);
        (null == FU ? void 0 : FU.volatile) || (this._slotWriteState((this._splitStorage ? null == FU ? void 0 : FU.storageGroup : void 0) || Wd).fingerprint = void 0, this._markGroupDirty(UU))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        Kd.forEach((UU => this._pendingCrossTabFeatureFlagChanges.set(UU, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const UU = Wn._get(this._name),
            uU = qd(UU);
          this._slotWriteState(Wd).storageValue = UU, Kd.forEach((UU => {
            var FU;
            const tU = this._splitStorage ? null === (FU = rN(UU)) || void 0 === FU ? void 0 : FU.storageGroup : void 0,
              aU = tU ? Wn._get(this._groupEntryName(tU)) : null;
            if (tU) {
              const UU = this._slotWriteState(tU);
              UU.storageValue = aU, UU.persisted = !EF(aU)
            }
            const gU = tU && !EF(aU) ? qd(aU) : uU;
            UU in this.props ? this._markPendingCrossTabFeatureFlagChanges(UU, gU[UU], this.props[UU]) : UU in gU && this._setCrossTabFeatureFlagChangesPending(UU, !0)
          }))
        } catch (tU) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(UU, uU) {
        const FU = this._pendingCrossTabFeatureFlagChanges.get(UU);
        if (!FU) return uU;
        if (!0 === FU) return this.props[UU];
        if ("$active_feature_flags" === UU) {
          const tU = new Set(CF(uU) ? uU : []),
            aU = new Set(CF(this.props[UU]) ? this.props[UU] : []);
          return FU.forEach((UU => aU.has(UU) ? tU.add(UU) : tU.delete(UU))), Array.from(tU)
        }
        const tU = iF(uU) ? Ca({}, uU) : {},
          aU = iF(this.props[UU]) ? this.props[UU] : {};
        return FU.forEach((UU => {
          UU in aU ? tU[UU] = aU[UU] : delete tU[UU]
        })), tU
      }
      _markPendingCrossTabFeatureFlagChanges(UU, uU, FU) {
        if (!xd(UU)) return;
        const tU = this._pendingCrossTabFeatureFlagChanges.get(UU);
        if (!0 === tU) return;
        let aU = uU;
        if (this._splitStorageEligible) try {
          var gU;
          const uU = this._splitStorage ? null === (gU = rN(UU)) || void 0 === gU ? void 0 : gU.storageGroup : void 0,
            FU = uU ? this._groupEntryName(uU) : this._name;
          aU = qd(Wn._get(FU))[UU]
        } catch (UU) {}
        const pU = new Set(tU || []);
        if ("$active_feature_flags" === UU) {
          if (!GF(uU) && !CF(uU) || !GF(aU) && !CF(aU) || !CF(FU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
          const tU = new Set(uU || []),
            gU = new Set(aU || []),
            nU = new Set(FU);
          new Set([...tU, ...nU]).forEach((UU => {
            tU.has(UU) !== nU.has(UU) && pU.add(UU)
          })), pU.forEach((UU => {
            gU.has(UU) === nU.has(UU) && pU.delete(UU)
          }))
        } else {
          if (!iF(FU)) return void(bd(aU, FU) ? this._pendingCrossTabFeatureFlagChanges.delete(UU) : this._setCrossTabFeatureFlagChangesPending(UU, !0));
          {
            if (!GF(uU) && !iF(uU) || GF(uU) && sF(FU) && GF(aU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
            const tU = iF(uU) ? uU : {},
              gU = iF(aU) ? aU : {};
            new Set([...Object.keys(tU), ...Object.keys(FU)]).forEach((UU => {
              UU in tU == UU in FU && bd(tU[UU], FU[UU]) || pU.add(UU)
            })), pU.forEach((UU => {
              UU in gU == UU in FU && bd(gU[UU], FU[UU]) && pU.delete(UU)
            }))
          }
        }
        pU.size ? this._setCrossTabFeatureFlagChangesPending(UU, pU) : this._pendingCrossTabFeatureFlagChanges.delete(UU)
      }
      _saveDebounceMs() {
        var UU;
        const uU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
        return cF(uU) && uU > 0 ? uU : 0
      }
      _rememberCurrentCookieProperties(UU) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (UU) try {
            const uU = qn(UU, this._config.cookie_persisted_properties || []),
              FU = vn(uU, this._config.cookie_persisted_properties || []),
              tU = JSON.stringify(uU) + "|" + JSON.stringify(FU),
              aU = dn._get(this._name) || void 0;
            aU && Gn(this._name, aU) === tU && (this._lastSeenCookiePropertiesFingerprint = tU, this._lastSeenMainCookieValue = aU)
          } catch (UU) {} else try {
            const UU = dn._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = UU ? Gn(this._name, UU) : void 0, this._lastSeenMainCookieValue = UU
          } catch (UU) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(UU) {
        let uU, FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !FU || this._cookieSyncSuppressed || !UU.cookieWinsOnConflict || "localstorage+cookie" !== UU.persistence.toLowerCase()) return !1;
        try {
          uU = dn._get(this._name) || void 0
        } catch (UU) {}
        if (!uU || uU === this._lastSeenMainCookieValue) return !1;
        const tU = Gn(this._name, uU);
        let aU;
        try {
          aU = bn(JSON.parse(uU))
        } catch (UU) {
          return !1
        }
        if ((dn._get(this._name) || void 0) !== uU) return !1;
        this._lastSeenCookiePropertiesFingerprint = tU, this._lastSeenMainCookieValue = uU;
        const gU = sn(this._name, uU),
          pU = [...xn, ...gU.properties],
          WU = {};
        if (Object.keys(aU).forEach((UU => {
            const uU = aU[UU];
            (GF(uU) || EF(uU) || "" === uU || "$user_state" === UU && "anonymous" !== uU && "identified" !== uU) && (WU[UU] = !0, delete aU[UU])
          })), sF(aU)) return !1;
        const bU = "distinct_id" in aU || "anonymous" === aU.$user_state || "identified" === aU.$user_state,
          CU = this.props,
          vU = CU[GU],
          iU = CU[qu],
          sU = Rp({}, CU);
        [...xn, ...UU.cookie_persisted_properties || []].forEach((UU => {
          if (-1 !== pU.indexOf(UU) && !(UU in aU) && !WU[UU] && (bU || "distinct_id" !== UU && "$user_state" !== UU)) {
            const uU = sU[UU];
            (gU.isValid || -1 === xn.indexOf(UU) || !1 !== uU && 0 !== uU) && delete sU[UU]
          }
        })), this.props = Rp(sU, aU), Kd.forEach((UU => {
          const uU = UU in this.props;
          UU in CU === uU && bd(CU[UU], this.props[UU]) || (uU ? this._markPendingCrossTabFeatureFlagChanges(UU, CU[UU], this.props[UU]) : this._setCrossTabFeatureFlagChangesPending(UU, !0))
        })), !bU || "$user_state" in aU || "$user_state" in this.props || this._setProp(qu, Xu);
        const PU = this.props[GU],
          hU = this.props[qu];
        return !bU || PU === vU && hU === iU || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, yn._set(Ad(this._name), !0), this._deleteProp(LU), this._deleteProp(nU), this._deleteProp(KU), this._deleteProp(NU), this._deleteProp(qU), this._deleteProp(oU), this._deleteProp(AU), this._deleteProp(dU), this._deleteProp(eU), "anonymous" !== hU || "identified" !== iU && "anonymous" !== aU.$user_state && (GF(vU) || PU === vU) || (Cd(this.props, aU), this._deleteProp(xU)), "identified" === hU ? this.props.$user_id = PU : delete this.props.$user_id, this._deleteProp(EU)), !0
      }
      consumeCookieIdentityChange() {
        const UU = Ad(this._name),
          uU = this._cookieIdentityChangePending || !!yn._get(UU);
        return this._cookieIdentityChangePending = !1, uU && yn._remove(UU), uU
      }
      _beginCookieSyncSuppression() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !UU || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (GF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Wd], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          UU ? this._publishSuppressedCookieSnapshot() : GF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(UU) {
        -1 === dd.indexOf(UU.persistence.toLowerCase()) && (kp.critical("Unknown persistence type " + UU.persistence + "; falling back to localStorage+cookie"), UU.persistence = "localStorage+cookie");
        const uU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const tU = [...xn, ...UU];
          return Ca(Ca({}, Wn), {}, {
            _parse(UU) {
              try {
                let gU, pU = {};
                try {
                  gU = dn._get(UU) || void 0, pU = gU ? bn(JSON.parse(gU)) : {}
                } catch (UU) {}
                const nU = JSON.parse(Wn._get(UU) || "{}");
                let NU;
                if (uU) {
                  const uU = sn(UU, gU),
                    FU = [...xn, ...uU.properties],
                    dU = {};
                  Object.keys(pU).forEach((UU => {
                    const uU = pU[UU];
                    EF(uU) || "" === uU || "$user_state" === UU && "anonymous" !== uU && "identified" !== uU || (dU[UU] = uU)
                  }));
                  const AU = "distinct_id" in dU || "anonymous" === dU.$user_state || "identified" === dU.$user_state;
                  if (Object.keys(dU).length > 0) {
                    var aU;
                    const UU = nU[GU],
                      gU = null !== (aU = nU.$user_state) && void 0 !== aU ? aU : Xu;
                    tU.forEach((UU => {
                      if (-1 !== FU.indexOf(UU) && !(UU in pU) && (AU || "distinct_id" !== UU && "$user_state" !== UU)) {
                        const FU = nU[UU];
                        (uU.isValid || -1 === xn.indexOf(UU) || !1 !== FU && 0 !== FU) && delete nU[UU]
                      }
                    })), !AU || "$user_state" in pU || "$user_state" in nU || (nU[qu] = Xu), !AU || ("distinct_id" in dU ? dU[GU] : nU[GU]) === UU && ("$user_state" in dU ? dU[qu] : nU[qu]) === gU || (Kn.forEach((UU => delete nU[UU])), "identified" === dU.$user_state && "distinct_id" in dU ? nU.$user_id = dU[GU] : delete nU.$user_id, "identified" !== dU.$user_state && (delete nU[gu], delete nU[xU]), delete nU.__alias)
                  }
                  NU = Rp(nU, dU)
                } else NU = Rp(pU, nU);
                return FU() || Wn._set(UU, NU), NU
              } catch (UU) {}
              return null
            },
            _set(FU, tU, aU, gU, pU, nU) {
              const NU = Wn._set(FU, tU, void 0, void 0, nU);
              try {
                const dU = qn(tU, UU);
                if (Object.keys(dU).length) {
                  if (uU) {
                    const uU = Ln(FU),
                      AU = vn(dU, UU);
                    if (dn._set(uU, AU, aU, gU, pU, nU), dn._get(uU) !== JSON.stringify(AU)) {
                      dn._remove(uU, gU);
                      const UU = qn(tU);
                      return dn._set(FU, UU, aU, gU, pU, nU), NU
                    }
                  }
                  dn._set(FU, dU, aU, gU, pU, nU)
                }
              } catch (UU) {
                Wn._error(UU)
              }
              return NU
            },
            _remove(UU, uU) {
              try {
                null == wu || wu.localStorage.removeItem(UU), dn._remove(UU, uU), dn._remove(Ln(UU), uU)
              } catch (UU) {
                Wn._error(UU)
              }
            }
          })
        }(UU.cookie_persisted_properties || [], UU.cookieWinsOnConflict, (() => !!this._disabled));
        let FU, tU = !1,
          aU = !1;
        const gU = UU.persistence.toLowerCase();
        return "localstorage" === gU && Wn._is_supported() ? (FU = Wn, aU = !0) : "localstorage+cookie" === gU && uU._is_supported() ? (FU = uU, aU = !0, tU = !0) : "sessionstorage" === gU && yn._is_supported() ? FU = yn : "memory" === gU ? FU = hn : "cookie" === gU && dn._is_supported() ? (FU = dn, tU = !0) : uU._is_supported() ? (FU = uU, aU = !0, tU = !0) : dn._is_supported() ? (FU = dn, tU = !0) : FU = hn, this._splitStorageEligible = aU, this._storesIdentityInCookie = tU, FU
      }
      _groupEntryName(UU) {
        return `${this._name}__${UU}`
      }
      _resolveSplitStorage(UU) {
        return this._splitStorageEligible && !!UU.split_storage
      }
      properties() {
        const UU = {};
        return Xp(this.props, ((uU, FU) => {
          const tU = rN(FU);
          if (!tU || "event" === tU.exposure) {
            var aU;
            if (null == tU || null === (aU = tU.shouldSkipFromEventProperties) || void 0 === aU ? void 0 : aU.call(tU, uU)) return;
            UU[FU] = uU
          }
        })), UU
      }
      load() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !UU) return;
        const uU = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          FU = uU ? Wn._parse(this._name) : null;
        let tU = {};
        if (uU) try {
          tU = bn(dn._parse(this._name)), Xp(tU, ((UU, uU) => {
            (GF(UU) || EF(UU) || "" === UU) && delete tU[uU]
          }))
        } catch (UU) {}
        const aU = this.ML._parse(this._name);
        if (aU && (this.props = Rp({}, aU)), this._splitStorage && this._loadGroupEntries(), uU && aU) {
          var gU, pU;
          const UU = null == FU ? void 0 : FU[GU],
            uU = null !== (gU = null == FU ? void 0 : FU.$user_state) && void 0 !== gU ? gU : Xu,
            nU = aU[GU],
            NU = null !== (pU = aU.$user_state) && void 0 !== pU ? pU : Xu;
          if (nU !== UU || NU !== uU) {
            this._cookieIdentityChangePending = !0, this._disabled || yn._set(Ad(this._name), !0);
            const FU = Rp({}, this.props);
            Kn.forEach((UU => delete FU[UU])), "anonymous" !== NU || "identified" !== uU && "anonymous" !== tU.$user_state && (GF(UU) || nU === UU) || (Cd(FU, tU), delete FU[xU]), this.props = FU;
            const aU = new Set;
            Kn.forEach((UU => {
              var uU;
              const FU = null === (uU = rN(UU)) || void 0 === uU ? void 0 : uU.storageGroup;
              FU && aU.add(FU)
            })), aU.forEach((UU => {
              if (this._disabled) return;
              const uU = {};
              Xp(this.props, ((FU, tU) => {
                var aU;
                (null === (aU = rN(tU)) || void 0 === aU ? void 0 : aU.storageGroup) === UU && (uU[tU] = FU)
              })), sF(uU) ? (Wn._remove(this._groupEntryName(UU)), this._slotState[UU] = {}) : Wn._set(this._groupEntryName(UU), uU) && (this._slotState[UU] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(uU, UU)
              })
            }))
          }
        }
        yn._get(Ad(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const UU of ZN) {
          const uU = Wn._parse(this._groupEntryName(UU));
          if (uU && !sF(uU)) {
            const FU = this._slotWriteState(UU);
            FU.persisted = !0, this._mainCarriesGroupKey(UU) || (FU.fingerprint = this._entryFingerprint(uU, UU)), this._groupEntryIsStale(UU, uU) || Rp(this.props, uU)
          }
        }
      }
      _mainCarriesGroupKey(UU) {
        return Object.keys(this.props).some((uU => {
          var FU;
          return (null === (FU = rN(uU)) || void 0 === FU ? void 0 : FU.storageGroup) === UU
        }))
      }
      _groupEntryIsStale(UU, uU) {
        const FU = Nd[UU];
        if (!FU) return !1;
        const tU = uU[FU],
          aU = this.props[FU];
        return cF(tU) && cF(aU) && aU > tU
      }
      refreshKey(UU) {
        var uU;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(UU)) return;
        const FU = this._splitStorage ? null === (uU = rN(UU)) || void 0 === uU ? void 0 : uU.storageGroup : void 0,
          tU = FU ? Wn._parse(this._groupEntryName(FU)) : this.ML._parse(this._name);
        if (tU && UU in tU) this._setProp(UU, tU[UU], !1);
        else {
          if (FU) {
            const uU = this.ML._parse(this._name);
            if (uU && UU in uU) return void this._setProp(UU, uU[UU], !1)
          }
          this._deleteProp(UU, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const UU = this._saveDebounceMs();
        UU > 0 ? GF(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), UU)) : this._writeNow()
      }
      flush() {
        GF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !UU) return;
        UU || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Ld.forEach((UU => this.refreshKey(UU))));
        const uU = !UU && !this._storageMigrationInProgress;
        uU || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const FU = !!uU && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && kp.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(FU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())));
        const tU = this._writeEntry(this.ML, this._name, this.props, Wd);
        "written" === tU && this._rememberCurrentCookieProperties(this.props), "failed" !== tU && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), FU && this._crossTabFeatureFlagHandlers.forEach((UU => UU()))
      }
      _writeNowSplit() {
        const {
          main: UU,
          groups: uU
        } = this._partitionProps(), FU = this._writeEntry(this.ML, this._name, UU, Wd);
        "written" === FU && this._rememberCurrentCookieProperties(UU), "failed" !== FU && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Kd.forEach((UU => {
          var uU;
          (null === (uU = rN(UU)) || void 0 === uU ? void 0 : uU.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(UU)
        })));
        for (const aU of ZN) {
          var tU;
          const UU = uU[aU];
          if (sF(UU) && !(null === (tU = this._slotState[aU]) || void 0 === tU ? void 0 : tU.persisted)) {
            Kd.forEach((UU => {
              var uU;
              (null === (uU = rN(UU)) || void 0 === uU ? void 0 : uU.storageGroup) === aU && this._pendingCrossTabFeatureFlagChanges.delete(UU)
            }));
            continue
          }
          const FU = this._writeEntry(Wn, this._groupEntryName(aU), UU, aU);
          "failed" !== FU && Kd.forEach((UU => {
            const uU = rN(UU);
            (null == uU ? void 0 : uU.storageGroup) !== aU || "written" !== FU && uU.volatile || this._pendingCrossTabFeatureFlagChanges.delete(UU)
          }))
        }
      }
      _partitionProps() {
        const UU = {},
          uU = {
            flags: {},
            surveys: {}
          };
        return Xp(this.props, ((FU, tU) => {
          var aU;
          const gU = null === (aU = rN(tU)) || void 0 === aU ? void 0 : aU.storageGroup;
          gU ? uU[gU][tU] = FU : UU[tU] = FU
        })), {
          main: UU,
          groups: uU
        }
      }
      _entryFingerprint(UU, uU) {
        if (uU === Wd) return JSON.stringify(UU) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const FU = {};
        return Xp(UU, ((UU, uU) => {
          var tU;
          FU[uU] = (null === (tU = rN(uU)) || void 0 === tU ? void 0 : tU.volatile) ? "__volatile__" : UU
        })), JSON.stringify(FU)
      }
      _writeEntry(UU, uU, FU, tU) {
        const aU = this._slotWriteState(tU);
        if (tU !== Wd && !aU.NL && !GF(aU.fingerprint)) return "skipped";
        let gU;
        try {
          if (gU = this._entryFingerprint(FU, tU), gU === aU.fingerprint) return aU.NL = !1, "skipped"
        } catch (UU) {
          gU = void 0
        }
        return UU._set(uU, FU, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (aU.NL = !1, tU !== Wd && (aU.persisted = !0), GF(gU) || (aU.fingerprint = gU), this._splitStorageEligible && (aU.storageValue = Wn._get(uU)), "written") : (this._config.debug && kp.warn(`failed to persist storage entry "${uU}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: UU = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), GF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.ML._remove(this._name, !1), this.ML._remove(this._name, !0), !UU && this._ownsSplitStorage)
          for (const uU of ZN) Wn._remove(this._groupEntryName(uU));
        UU ? delete this._slotState[Wd] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(UU, uU, FU) {
        if (iF(UU)) {
          this.syncCookieProperties(), GF(uU) && (uU = "None"), this._expire_days = GF(FU) ? this._default_expiry : FU;
          let tU = !1;
          if (Xp(UU, ((UU, FU) => {
              this.props.hasOwnProperty(FU) && this.props[FU] !== uU || (this._setProp(FU, UU), tU = !0)
            })), tU) return this.save(), !0
        }
        return !1
      }
      register(UU, uU) {
        if (iF(UU)) {
          this.syncCookieProperties(), this._expire_days = GF(uU) ? this._default_expiry : uU;
          let FU = !1;
          if (Xp(UU, ((uU, tU) => {
              UU.hasOwnProperty(tU) && (this.props[tU] !== uU || iF(uU) || CF(uU)) && (this._setProp(tU, uU), FU = !0)
            })), FU) return this.save(), !0
        }
        return !1
      }
      unregister(UU) {
        this.syncCookieProperties();
        const uU = "string" == typeof UU ? [UU] : UU;
        let FU = !1;
        for (const tU of uU) tU in this.props && (this._deleteProp(tU), FU = !0);
        FU && this.save()
      }
      update_campaign_params() {
        const UU = null == Du ? void 0 : Du.URL;
        if (UU === this._campaign_params_url) return;
        const uU = YN(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          FU = !sF(Op(uU));
        return FU && this.register(uU), this._campaign_params_url = UU, FU ? uU : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const UU = null == Du ? void 0 : Du.referrer;
          return UU ? DN(UU) : {}
        }())
      }
      update_referrer_info() {
        var UU;
        this.register_once({
          $referrer: td(),
          $referring_domain: (null == Du ? void 0 : Du.referrer) && (null === (UU = RN(Du.referrer)) || void 0 === UU ? void 0 : UU.host) || Fd
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const UU = gd(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Gu]: this._storesIdentityInCookie ? {
            r: od(UU.r),
            u: UU.u ? od(UU.u) : void 0
          } : UU
        }, void 0)
      }
      get_initial_props() {
        const UU = {};
        Xp([su, iu], (uU => {
          const FU = this.props[uU];
          FU && Xp(FU, (function(uU, FU) {
            UU["$initial_" + xF(FU)] = uU
          }))
        }));
        const uU = this.props[Gu];
        if (uU) {
          const FU = function(UU) {
            const uU = pd(UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              FU = {};
            return Xp(uU, (function(UU, uU) {
              FU[`$initial_${xF(uU)}`] = UU
            })), FU
          }(uU, this._config.disable_capture_url_hashes);
          Rp(UU, FU)
        }
        return UU
      }
      safe_merge(UU) {
        return Xp(this.props, (function(uU, FU) {
          FU in UU || (UU[FU] = uU)
        })), UU
      }
      update_config(UU, uU, FU) {
        const tU = UU.persistence !== uU.persistence,
          aU = !((UU, uU) => {
            if (UU.length !== uU.length) return !1;
            const FU = [...UU].sort(),
              tU = [...uU].sort();
            return FU.every(((UU, uU) => UU === tU[uU]))
          })(UU.cookie_persisted_properties || [], uU.cookie_persisted_properties || []),
          gU = tU || aU,
          pU = UU.cookieWinsOnConflict !== uU.cookieWinsOnConflict,
          nU = UU.disable_persistence || !!FU,
          NU = !!this._disabled && !nU;
        nU || this._syncCookieProperties(uU, NU), this._config = UU, !nU && (tU || aU || pU) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Ca(Ca({}, UU), {}, {
          cookie_persisted_properties: uU.cookie_persisted_properties
        }), NU));
        const dU = gU || pU ? this._buildStorage(UU) : this.ML;
        this._truncateExistingPersonInfoForCookie();
        const AU = this._resolveSplitStorage(UU),
          oU = gU || AU !== this._splitStorage,
          WU = !nU && (oU || UU.cross_subdomain_cookie !== this._cross_subdomain || UU.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(NU);
        this._storageMigrationInProgress = oU;
        try {
          if (this._default_expiry = this._expire_days = UU.cookie_expiration, this.set_disabled(nU), this.set_cross_subdomain(UU.cross_subdomain_cookie), this.set_secure(UU.secure_cookie), oU) {
            const UU = this.props;
            this.clear(), this.ML = dU, this._splitStorage = AU, this.props = UU, this.save()
          } else pU && (this.ML = dU, nU || (delete this._slotState[Wd], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, WU && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const UU = this.props[Gu];
        if (!this._storesIdentityInCookie || !iF(UU) || "string" != typeof UU.r) return;
        const uU = od(UU.r),
          FU = "string" == typeof UU.u ? od(UU.u) : UU.u;
        uU === UU.r && FU === UU.u || this._setProp(Gu, Ca(Ca({}, UU), {}, {
          r: uU,
          u: FU
        }))
      }
      set_disabled(UU) {
        this._disabled = UU, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(UU) {
        UU !== this._cross_subdomain && (this._cross_subdomain = UU, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(UU) {
        UU !== this._secure && (this._secure = UU, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(UU, uU) {
        const FU = this.props.__timers || {};
        FU[UU] = uU, this._setProp(ZU, FU), this.save()
      }
      remove_event_timer(UU) {
        const uU = this.props.__timers || {},
          FU = uU[UU];
        return GF(FU) || (delete uU[UU], this._setProp(ZU, uU), this.save()), FU
      }
      get_property(UU) {
        return this.props[UU]
      }
      set_property(UU, uU) {
        this._setProp(UU, uU), this.save()
      }
      _setProp(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var tU;
        const aU = this.props[UU];
        this.props[UU] = uU, FU && ("distinct_id" !== UU && "$user_state" !== UU || aU === uU || (this._localIdentityChangePending = !0), ed(UU) && !bd(aU, uU) && this._metaIdentifierChangePending.add(UU), this._markPendingCrossTabFeatureFlagChanges(UU, aU, uU), (null === (tU = rN(UU)) || void 0 === tU ? void 0 : tU.volatile) || this._markGroupDirty(UU))
      }
      _deleteProp(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[UU], uU && (xd(UU) && this._setCrossTabFeatureFlagChangesPending(UU, !0), ed(UU) && this._metaIdentifierChangePending.add(UU), this._markGroupDirty(UU))
      }
      _markGroupDirty(UU) {
        var uU;
        const FU = null === (uU = rN(UU)) || void 0 === uU ? void 0 : uU.storageGroup;
        FU && (this._slotWriteState(FU).NL = !0)
      }
      _slotWriteState(UU) {
        return this._slotState[UU] || (this._slotState[UU] = {})
      }
    };
    const sd = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Gd = "events",
      Pd = "cancelEvents",
      hd = "popover",
      Ed = "api",
      yd = "widget",
      cd = "survey shown",
      zd = "survey dismissed",
      Jd = "survey sent",
      Sd = "$survey_id",
      Zd = "$survey_iteration",
      jd = "$survey_last_seen_date",
      Qd = "popover",
      rd = "inline";

    function Id(UU) {
      let uU = !0;
      return {
        dispose() {
          if (uU) {
            uU = !1;
            const FU = UU();
            FU && vF(FU.then) && FU.then(void 0, (() => {}))
          }
        }
      }
    }
    const kd = "product tour shown",
      Bd = "$product_tour_last_seen_date",
      Md = "$product_tour_type",
      Xd = Bp("[RateLimiter]");
    var Rd = class {
      constructor(UU) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = UU => {
          const uU = UU.text;
          if (uU && uU.length) try {
            (JSON.parse(uU).quota_limited || []).forEach((UU => {
              Xd.info(`${UU||"events"} is quota limited.`), this.serverLimits[UU] = (new Date).getTime() + 6e4
            }))
          } catch (UU) {
            return void Xd.warn(`could not rate limit - continuing. Error: "${null==UU?void 0:UU.message}"`, {
              text: uU
            })
          }
        }, this.instance = UU, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var UU;
        return (null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var UU;
        return Math.max((null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var uU, FU, tU;
        const {
          captureEventsBurstLimit: aU,
          captureEventsPerSecond: gU
        } = this, pU = (new Date).getTime(), nU = null !== (uU = null === (FU = this.instance.persistence) || void 0 === FU ? void 0 : FU.get_property("$capture_rate_limit")) && void 0 !== uU ? uU : {
          tokens: aU,
          last: pU
        };
        nU.tokens += (pU - nU.last) / 1e3 * gU, nU.last = pU, nU.tokens > aU && (nU.tokens = aU);
        const NU = 1 > nU.tokens;
        if (NU || UU || (nU.tokens = Math.max(0, nU.tokens - 1)), NU && !UU) {
          const UU = (cF(nU.dropped) ? nU.dropped : 0) + 1;
          nU.dropped = UU, !this.lastEventRateLimited && this._captureWarning(UU) && (nU.dropped = 0)
        }
        return this.lastEventRateLimited = NU, null === (tU = this.instance.persistence) || void 0 === tU || tU.set_property("$capture_rate_limit", nU), {
          isRateLimited: NU,
          remainingTokens: nU.tokens
        }
      }
      _isPropertyAllowed(UU) {
        const uU = this.instance.config.property_denylist;
        return !CF(uU) || !uU.includes(UU)
      }
      _triggeringPage() {
        var UU;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == UF ? void 0 : UF.pathname)) return `${null!==(UU=UF.origin)&&void 0!==UU?UU:""}${UF.pathname}`
      }
      _captureWarning(UU) {
        var uU, FU;
        const {
          captureEventsBurstLimit: tU,
          captureEventsPerSecond: aU
        } = this, gU = this._triggeringPage(), pU = this._isPropertyAllowed("$session_id") ? null === (uU = (FU = this.instance).get_session_id) || void 0 === uU ? void 0 : uU.call(FU) : void 0, nU = [`${UU} event(s) dropped since the last warning`, gU ? `triggered on ${gU}` : void 0, pU ? `session ${pU}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${nU}. Config is set to ${aU} events per second and ${tU} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(UU) {
        const uU = this.serverLimits[UU || "events"] || !1;
        return !1 !== uU && (new Date).getTime() < uU
      }
    };
    const fd = Bp("[RemoteConfig]");
    var ld = class {
      constructor(UU) {
        this._instance = UU
      }
      get remoteConfig() {
        var UU;
        return null === (UU = nF._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.config
      }
      _loadRemoteConfigJs(UU) {
        var uU, FU, tU;
        (null === (uU = nF.__PosthogExtensions__) || void 0 === uU ? void 0 : uU.loadExternalDependency) ? null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (tU = FU.loadExternalDependency) || void 0 === tU || tU.call(FU, this._instance, "remote-config", (() => UU(this.remoteConfig))): UU()
      }
      _loadRemoteConfigJSON(UU) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: UU
        })
      }
      load() {
        try {
          if (this.remoteConfig) return fd.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void fd.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((UU => {
            if (!UU) return fd.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((UU => {
              this._onRemoteConfig(UU.json, UU)
            }));
            this._onRemoteConfig(UU)
          }))
        } catch (tU) {
          fd.error("Error loading remote config", tU), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(UU, uU) {
        !UU && uU && (0 === uU.statusCode ? uU.error || fd.warn("Failed to fetch remote config from PostHog.") : fd.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(UU ? {
            ok: !0,
            config: UU
          } : {
            ok: !1
          })
        } catch (UU) {
          fd.error("Error applying remote config", UU)
        }
        if (!1 !== (null == UU ? void 0 : UU.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var FU;
          null === (FU = this._instance.featureFlags) || void 0 === FU || FU.ensureFlagsLoaded()
        } catch (UU) {
          fd.error("Error loading feature flags", UU)
        }
      }
    };
    var Od = Uint8Array,
      Td = Uint16Array,
      Hd = Uint32Array,
      md = new Od([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      wd = new Od([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Yd = new Od([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Vd = function(UU, uU) {
        for (var FU = new Td(31), tU = 0; 31 > tU; ++tU) FU[tU] = uU += 1 << UU[tU - 1];
        var aU = new Hd(FU[30]);
        for (tU = 1; 30 > tU; ++tU)
          for (var gU = FU[tU]; FU[tU + 1] > gU; ++gU) aU[gU] = gU - FU[tU] << 5 | tU;
        return [FU, aU]
      },
      Dd = Vd(md, 2),
      UA = Dd[1];
    Dd[0][28] = 258, UA[258] = 28;
    for (var uA = Vd(wd, 0)[1], FA = new Td(32768), tA = 0; 32768 > tA; ++tA) {
      var aA = (43690 & tA) >>> 1 | (21845 & tA) << 1;
      FA[tA] = ((65280 & (aA = (61680 & (aA = (52428 & aA) >>> 2 | (13107 & aA) << 2)) >>> 4 | (3855 & aA) << 4)) >>> 8 | (255 & aA) << 8) >>> 1
    }
    var gA = function(UU, uU, FU) {
        for (var tU = UU.length, aU = 0, gU = new Td(uU); tU > aU; ++aU) ++gU[UU[aU] - 1];
        var pU, nU = new Td(uU);
        for (aU = 0; uU > aU; ++aU) nU[aU] = nU[aU - 1] + gU[aU - 1] << 1;
        if (FU) {
          pU = new Td(1 << uU);
          var NU = 15 - uU;
          for (aU = 0; tU > aU; ++aU)
            if (UU[aU])
              for (var dU = aU << 4 | UU[aU], AU = uU - UU[aU], oU = nU[UU[aU] - 1]++ << AU, WU = oU | (1 << AU) - 1; WU >= oU; ++oU) pU[FA[oU] >>> NU] = dU
        } else
          for (pU = new Td(tU), aU = 0; tU > aU; ++aU) pU[aU] = FA[nU[UU[aU] - 1]++] >>> 15 - UU[aU];
        return pU
      },
      pA = new Od(288);
    for (tA = 0; 144 > tA; ++tA) pA[tA] = 8;
    for (tA = 144; 256 > tA; ++tA) pA[tA] = 9;
    for (tA = 256; 280 > tA; ++tA) pA[tA] = 7;
    for (tA = 280; 288 > tA; ++tA) pA[tA] = 8;
    var nA = new Od(32);
    for (tA = 0; 32 > tA; ++tA) nA[tA] = 5;
    var NA = gA(pA, 9, 0),
      dA = gA(nA, 5, 0),
      AA = function(UU) {
        return (UU / 8 | 0) + (7 & UU && 1)
      },
      oA = function(UU, uU, FU) {
        (null == uU || 0 > uU) && (uU = 0), (null == FU || FU > UU.length) && (FU = UU.length);
        var tU = new(UU instanceof Td ? Td : UU instanceof Hd ? Hd : Od)(FU - uU);
        return tU.set(UU.subarray(uU, FU)), tU
      },
      WA = function(UU, uU, FU) {
        var tU = uU / 8 | 0;
        UU[tU] |= FU <<= 7 & uU, UU[tU + 1] |= FU >>> 8
      },
      KA = function(UU, uU, FU) {
        var tU = uU / 8 | 0;
        UU[tU] |= FU <<= 7 & uU, UU[tU + 1] |= FU >>> 8, UU[tU + 2] |= FU >>> 16
      },
      xA = function(UU, uU) {
        for (var FU = [], tU = 0; UU.length > tU; ++tU) UU[tU] && FU.push({
          s: tU,
          f: UU[tU]
        });
        var aU = FU.length,
          gU = FU.slice();
        if (!aU) return [new Od(0), 0];
        if (1 == aU) {
          var pU = new Od(FU[0].s + 1);
          return pU[FU[0].s] = 1, [pU, 1]
        }
        FU.sort((function(UU, uU) {
          return UU.f - uU.f
        })), FU.push({
          s: -1,
          f: 25001
        });
        var nU = FU[0],
          NU = FU[1],
          dU = 0,
          AU = 1,
          oU = 2;
        for (FU[0] = {
            s: -1,
            f: nU.f + NU.f,
            l: nU,
            r: NU
          }; AU != aU - 1;) nU = FU[FU[oU].f > FU[dU].f ? dU++ : oU++], NU = FU[dU != AU && FU[oU].f > FU[dU].f ? dU++ : oU++], FU[AU++] = {
          s: -1,
          f: nU.f + NU.f,
          l: nU,
          r: NU
        };
        var WU = gU[0].s;
        for (tU = 1; aU > tU; ++tU) gU[tU].s > WU && (WU = gU[tU].s);
        var KU = new Td(WU + 1),
          xU = LA(FU[AU - 1], KU, 0);
        if (xU > uU) {
          tU = 0;
          var LU = 0,
            eU = xU - uU,
            bU = 1 << eU;
          for (gU.sort((function(UU, uU) {
              return KU[uU.s] - KU[UU.s] || UU.f - uU.f
            })); aU > tU; ++tU) {
            var qU = gU[tU].s;
            if (uU >= KU[qU]) break;
            LU += bU - (1 << xU - KU[qU]), KU[qU] = uU
          }
          for (LU >>>= eU; LU > 0;) {
            var CU = gU[tU].s;
            uU > KU[CU] ? LU -= 1 << uU - KU[CU]++ - 1 : ++tU
          }
          for (; tU >= 0 && LU; --tU) {
            var vU = gU[tU].s;
            KU[vU] == uU && (--KU[vU], ++LU)
          }
          xU = uU
        }
        return [new Od(KU), xU]
      },
      LA = function(UU, uU, FU) {
        return -1 == UU.s ? Math.max(LA(UU.l, uU, FU + 1), LA(UU.r, uU, FU + 1)) : uU[UU.s] = FU
      },
      eA = function(UU) {
        for (var uU = UU.length; uU && !UU[--uU];);
        for (var FU = new Td(++uU), tU = 0, aU = UU[0], gU = 1, pU = function(UU) {
            FU[tU++] = UU
          }, nU = 1; uU >= nU; ++nU)
          if (UU[nU] == aU && nU != uU) ++gU;
          else {
            if (!aU && gU > 2) {
              for (; gU > 138; gU -= 138) pU(32754);
              gU > 2 && (pU(gU > 10 ? gU - 11 << 5 | 28690 : gU - 3 << 5 | 12305), gU = 0)
            } else if (gU > 3) {
              for (pU(aU), --gU; gU > 6; gU -= 6) pU(8304);
              gU > 2 && (pU(gU - 3 << 5 | 8208), gU = 0)
            }
            for (; gU--;) pU(aU);
            gU = 1, aU = UU[nU]
          } return [FU.subarray(0, tU), uU]
      },
      bA = function(UU, uU) {
        for (var FU = 0, tU = 0; uU.length > tU; ++tU) FU += UU[tU] * uU[tU];
        return FU
      },
      qA = function(UU, uU, FU) {
        var tU = FU.length,
          aU = AA(uU + 2);
        UU[aU] = 255 & tU, UU[aU + 1] = tU >>> 8, UU[aU + 2] = 255 ^ UU[aU], UU[aU + 3] = 255 ^ UU[aU + 1];
        for (var gU = 0; tU > gU; ++gU) UU[aU + gU + 4] = FU[gU];
        return 8 * (aU + 4 + tU)
      },
      CA = function(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        WA(uU, AU++, FU), ++aU[256];
        for (var oU = xA(aU, 15), WU = oU[0], KU = oU[1], xU = xA(gU, 15), LU = xU[0], eU = xU[1], bU = eA(WU), qU = bU[0], CU = bU[1], vU = eA(LU), iU = vU[0], sU = vU[1], GU = new Td(19), PU = 0; qU.length > PU; ++PU) GU[31 & qU[PU]]++;
        for (PU = 0; iU.length > PU; ++PU) GU[31 & iU[PU]]++;
        for (var hU = xA(GU, 7), EU = hU[0], yU = hU[1], cU = 19; cU > 4 && !EU[Yd[cU - 1]]; --cU);
        var zU, JU, SU, ZU, jU = dU + 5 << 3,
          QU = bA(aU, pA) + bA(gU, nA) + pU,
          rU = bA(aU, WU) + bA(gU, LU) + pU + 14 + 3 * cU + bA(GU, EU) + (2 * GU[16] + 3 * GU[17] + 7 * GU[18]);
        if (QU >= jU && rU >= jU) return qA(uU, AU, UU.subarray(NU, NU + dU));
        if (WA(uU, AU, 1 + (QU > rU)), AU += 2, QU > rU) {
          zU = gA(WU, KU, 0), JU = WU, SU = gA(LU, eU, 0), ZU = LU;
          var IU = gA(EU, yU, 0);
          for (WA(uU, AU, CU - 257), WA(uU, AU + 5, sU - 1), WA(uU, AU + 10, cU - 4), AU += 14, PU = 0; cU > PU; ++PU) WA(uU, AU + 3 * PU, EU[Yd[PU]]);
          AU += 3 * cU;
          for (var kU = [qU, iU], BU = 0; 2 > BU; ++BU) {
            var MU = kU[BU];
            for (PU = 0; MU.length > PU; ++PU) WA(uU, AU, IU[XU = 31 & MU[PU]]), AU += EU[XU], XU > 15 && (WA(uU, AU, MU[PU] >>> 5 & 127), AU += MU[PU] >>> 12)
          }
        } else zU = NA, JU = pA, SU = dA, ZU = nA;
        for (PU = 0; nU > PU; ++PU)
          if (tU[PU] > 255) {
            var XU;
            KA(uU, AU, zU[257 + (XU = tU[PU] >>> 18 & 31)]), AU += JU[XU + 257], XU > 7 && (WA(uU, AU, tU[PU] >>> 23 & 31), AU += md[XU]);
            var RU = 31 & tU[PU];
            KA(uU, AU, SU[RU]), AU += ZU[RU], RU > 3 && (KA(uU, AU, tU[PU] >>> 5 & 8191), AU += wd[RU])
          } else KA(uU, AU, zU[tU[PU]]), AU += JU[tU[PU]];
        return KA(uU, AU, zU[256]), AU + JU[256]
      },
      vA = new Hd([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      iA = (new Od(0), function() {
        for (var UU = new Hd(256), uU = 0; 256 > uU; ++uU) {
          for (var FU = uU, tU = 9; --tU;) FU = (1 & FU && 3988292384) ^ FU >>> 1;
          UU[uU] = FU
        }
        return UU
      }()),
      sA = function(UU, uU, FU) {
        for (; FU; ++uU) UU[uU] = FU, FU >>>= 8
      };
    const GA = !!FF || !!uF,
      PA = new WeakMap,
      hA = "text/plain";
    let EA = 0,
      yA = !1;
    const cA = (UU, uU) => {
        const [FU, tU] = UU.split("#"), [aU, gU] = FU.split("?");
        if (!gU) return UU;
        const pU = gU.split("&").filter((UU => UU.split("=")[0] !== uU)).join("&");
        return `${aU}${pU?`?${pU}`:""}${tU?`#${tU}`:""}`
      },
      zA = function(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var tU;
        const [aU, gU] = UU.split("?"), pU = Ca({}, uU), nU = null !== (tU = null == gU ? void 0 : gU.split("&").map((UU => {
          var uU;
          const [tU, aU] = UU.split("="), gU = FU && null !== (uU = pU[tU]) && void 0 !== uU ? uU : aU;
          return delete pU[tU], `${tU}=${gU}`
        }))) && void 0 !== tU ? tU : [], NU = function(UU) {
          let uU, FU, tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aU = [];
          return Xp(UU, (function(UU, tU) {
            GF(UU) || GF(tU) || "undefined" === tU || (uU = encodeURIComponent((UU => UU instanceof File)(UU) ? UU.name : UU.toString()), FU = encodeURIComponent(tU), aU[aU.length] = FU + "=" + uU)
          })), aU.join(tU)
        }(pU);
        return NU && nU.push(NU), nU.length > 0 ? `${aU}?${nU.join("&")}` : aU
      },
      JA = UU => {
        if (UU._encodedBody) return UU._encodedBody;
        const {
          data: uU,
          compression: FU
        } = UU;
        if (!uU) return;
        if (FU === sd.GZipJS) {
          const UU = function(UU, uU) {
            void 0 === uU && (uU = {});
            var FU = function() {
                var UU = 4294967295;
                return {
                  p(uU) {
                    for (var FU = UU, tU = 0; uU.length > tU; ++tU) FU = iA[255 & FU ^ uU[tU]] ^ FU >>> 8;
                    UU = FU
                  },
                  d: () => 4294967295 ^ UU
                }
              }(),
              tU = UU.length;
            FU.p(UU);
            var aU, gU, pU, nU, NU = (nU = 10 + ((aU = uU).filename && aU.filename.length + 1 || 0), function(UU, uU, FU, tU, aU, gU) {
                var pU = UU.length,
                  nU = new Od(tU + pU + 5 * (1 + Math.floor(pU / 7e3)) + 8),
                  NU = nU.subarray(tU, nU.length - 8),
                  dU = 0;
                if (!uU || 8 > pU)
                  for (var AU = 0; pU >= AU; AU += 65535) {
                    var oU = AU + 65535;
                    pU > oU ? dU = qA(NU, dU, UU.subarray(AU, oU)) : (NU[AU] = gU, dU = qA(NU, dU, UU.subarray(AU, pU)))
                  } else {
                    for (var WU = vA[uU - 1], KU = WU >>> 13, xU = 8191 & WU, LU = (1 << FU) - 1, eU = new Td(32768), bU = new Td(LU + 1), qU = Math.ceil(FU / 3), CU = 2 * qU, vU = function(uU) {
                        return (UU[uU] ^ UU[uU + 1] << qU ^ UU[uU + 2] << CU) & LU
                      }, iU = new Hd(25e3), sU = new Td(288), GU = new Td(32), PU = 0, hU = 0, EU = (AU = 0, 0), yU = 0, cU = 0; pU > AU; ++AU) {
                      var zU = vU(AU),
                        JU = 32767 & AU,
                        SU = bU[zU];
                      if (eU[JU] = SU, bU[zU] = JU, AU >= yU) {
                        var ZU = pU - AU;
                        if ((PU > 7e3 || EU > 24576) && ZU > 423) {
                          dU = CA(UU, NU, 0, iU, sU, GU, hU, EU, cU, AU - cU, dU), EU = PU = hU = 0, cU = AU;
                          for (var jU = 0; 286 > jU; ++jU) sU[jU] = 0;
                          for (jU = 0; 30 > jU; ++jU) GU[jU] = 0
                        }
                        var QU = 2,
                          rU = 0,
                          IU = xU,
                          kU = JU - SU & 32767;
                        if (ZU > 2 && zU == vU(AU - kU))
                          for (var BU = Math.min(KU, ZU) - 1, MU = Math.min(32767, AU), XU = Math.min(258, ZU); MU >= kU && --IU && JU != SU;) {
                            if (UU[AU + QU] == UU[AU + QU - kU]) {
                              for (var RU = 0; XU > RU && UU[AU + RU] == UU[AU + RU - kU]; ++RU);
                              if (RU > QU) {
                                if (QU = RU, rU = kU, RU > BU) break;
                                var fU = Math.min(kU, RU - 2),
                                  lU = 0;
                                for (jU = 0; fU > jU; ++jU) {
                                  var OU = AU - kU + jU + 32768 & 32767,
                                    TU = OU - eU[OU] + 32768 & 32767;
                                  TU > lU && (lU = TU, SU = OU)
                                }
                              }
                            }
                            kU += (JU = SU) - (SU = eU[JU]) + 32768 & 32767
                          }
                        if (rU) {
                          iU[EU++] = 268435456 | UA[QU] << 18 | uA[rU];
                          var HU = 31 & UA[QU],
                            mU = 31 & uA[rU];
                          hU += md[HU] + wd[mU], ++sU[257 + HU], ++GU[mU], yU = AU + QU, ++PU
                        } else iU[EU++] = UU[AU], ++sU[UU[AU]]
                      }
                    }
                    dU = CA(UU, NU, gU, iU, sU, GU, hU, EU, cU, AU - cU, dU)
                  }
                return oA(nU, 0, tU + AA(dU) + 8)
              }(gU = UU, null == (pU = uU).level ? 6 : pU.level, null == pU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(gU.length)))) : 12 + pU.mem, nU, 0, !0)),
              dU = NU.length;
            return function(UU, uU) {
              var FU = uU.filename;
              if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > uU.level ? 4 : 9 == uU.level ? 2 : 0, UU[9] = 3, 0 != uU.mtime && sA(UU, 4, Math.floor(new Date(uU.mtime || Date.now()) / 1e3)), FU) {
                UU[3] = 8;
                for (var tU = 0; FU.length >= tU; ++tU) UU[tU + 10] = FU.charCodeAt(tU)
              }
            }(NU, uU), sA(NU, dU - 8, FU.d()), sA(NU, dU - 4, tU), NU
          }(function(UU) {
            var uU = UU.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(UU);
            for (var FU = new Od(UU.length + (UU.length >>> 1)), tU = 0, aU = function(UU) {
                FU[tU++] = UU
              }, gU = 0; uU > gU; ++gU) {
              if (tU + 5 > FU.length) {
                var pU = new Od(tU + 8 + (uU - gU << 1));
                pU.set(FU), FU = pU
              }
              var nU = UU.charCodeAt(gU);
              128 > nU ? aU(nU) : 2048 > nU ? (aU(192 | nU >>> 6), aU(128 | 63 & nU)) : nU > 55295 && 57344 > nU ? (aU(240 | (nU = 65536 + (1047552 & nU) | 1023 & UU.charCodeAt(++gU)) >>> 18), aU(128 | nU >>> 12 & 63), aU(128 | nU >>> 6 & 63), aU(128 | 63 & nU)) : (aU(224 | nU >>> 12), aU(128 | nU >>> 6 & 63), aU(128 | 63 & nU))
            }
            return oA(FU, 0, tU)
          }(XN(uU)), {
            mtime: 0
          });
          return {
            contentType: hA,
            body: UU.buffer.slice(UU.byteOffset, UU.byteOffset + UU.byteLength),
            estimatedSize: UU.byteLength
          }
        }
        if (FU === sd.Base64) {
          const UU = function(UU) {
              return UU ? btoa(encodeURIComponent(UU).replace(/%([0-9A-F]{2})/g, ((UU, uU) => String.fromCharCode(parseInt(uU, 16))))) : UU
            }(XN(uU)),
            FU = (UU => "data=" + encodeURIComponent("string" == typeof UU ? UU : XN(UU)))(UU);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: FU,
            estimatedSize: new Blob([FU]).size
          }
        }
        const tU = XN(uU);
        return {
          contentType: "application/json",
          body: tU,
          estimatedSize: new Blob([tU]).size
        }
      },
      SA = UU => {
        const uU = () => "sendBeacon" === UU.transport ? {
          url: zA(UU.url, {
            compression: sd.Base64
          }),
          encodedBody: JA(Ca(Ca({}, UU), {}, {
            compression: sd.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: cA(UU.url, "compression"),
          encodedBody: JA(Ca(Ca({}, UU), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let FU;
        try {
          FU = JA(UU)
        } catch (FU) {
          if (Cg(UU.compression, fN(UU.url, "compression"))) return kp.error("Failed to gzip request body, sending uncompressed payload", FU), uU();
          throw FU
        }
        return FU && Cg(UU.compression, fN(UU.url, "compression")) && !((tU = FU.body) instanceof ArrayBuffer ? qg(new Uint8Array(tU)) : ArrayBuffer.isView(tU) && qg(new Uint8Array(tU.buffer, tU.byteOffset, tU.byteLength))) ? (yA = !0, uU()) : {
          url: UU.url,
          encodedBody: FU
        };
        var tU
      },
      ZA = UU => {
        try {
          return SA(UU)
        } catch (gU) {
          var uU;
          return kp.error(gU), void(null === (uU = UU.callback) || void 0 === uU || uU.call(UU, {
            statusCode: 0,
            error: gU
          }))
        }
      },
      jA = function() {
        var UU = fF((function*(UU) {
          const uU = yield function(UU) {
            return hg.apply(this, arguments)
          }(XN(UU.data), gU.DEBUG, {
            rethrow: !0
          });
          if (!uU) return UU;
          const FU = yield uU.arrayBuffer();
          return Ca(Ca({}, UU), {}, {
            _encodedBody: {
              contentType: hA,
              body: FU,
              estimatedSize: FU.byteLength
            }
          })
        }));
        return function(uU) {
          return UU.apply(this, arguments)
        }
      }(),
      QA = /Failed to fetch|NetworkError|Load failed/i,
      rA = UU => "TypeError" === (null == UU ? void 0 : UU.name) && QA.test((null == UU ? void 0 : UU.message) || ""),
      IA = UU => {
        try {
          const uU = function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof UU || !UU) return;
            const FU = UU.trim(),
              tU = /^\d+\s*,/.test(FU) ? FU.slice(0, FU.indexOf(",")).trim() : FU;
            if (/^\d+$/.test(tU)) {
              const UU = 1e3 * Math.min(Number(tU), 300);
              return UU > 0 ? UU : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(tU)) return;
            const aU = /^\w{3} \w{3} /.test(tU) ? tU + " GMT" : tU,
              gU = Date.parse(aU) - uU;
            return Number.isFinite(gU) && gU > 0 ? Math.min(gU, pa) : void 0
          }(UU());
          return GF(uU) ? void 0 : Math.min(uU, 3e4)
        } catch (UU) {
          return
        }
      },
      kA = UU => {
        const uU = ZA(UU);
        if (!uU) return;
        const FU = new FF;
        PA.set(FU, !0);
        const {
          url: tU,
          encodedBody: aU
        } = uU;
        FU.open(UU.method || "GET", tU, !0);
        const {
          contentType: gU,
          body: pU
        } = null != aU ? aU : {};
        Xp(UU.headers, (function(UU, uU) {
          FU.setRequestHeader(uU, UU)
        })), gU && FU.setRequestHeader("Content-Type", gU), UU.timeout && (FU.timeout = UU.timeout), FU.onreadystatechange = () => {
          if (4 === FU.readyState) {
            var uU;
            const tU = {
              statusCode: FU.status,
              text: FU.responseText
            };
            if (200 === FU.status) try {
              tU.json = JSON.parse(FU.responseText)
            } catch (UU) {}
            null === (uU = UU.callback) || void 0 === uU || uU.call(UU, tU, IA((() => FU.getResponseHeader("Retry-After"))))
          }
        }, FU.send(pU)
      },
      BA = UU => {
        const uU = ZA(UU);
        if (!uU) return;
        const {
          url: FU,
          encodedBody: tU
        } = uU, {
          contentType: aU,
          body: gU,
          estimatedSize: pU
        } = null != tU ? tU : {}, nU = new Headers;
        Xp(UU.headers, (function(UU, uU) {
          nU.append(uU, UU)
        })), aU && nU.append("Content-Type", aU);
        let NU = null,
          dU = !1;
        if (tF) {
          const uU = new tF;
          NU = {
            signal: uU.signal,
            timeout: setTimeout((() => {
              dU = !0;
              try {
                uU.abort(Aa("AbortError", "PostHog request timed out" + ((FU = UU.timeout) ? ` after ${FU}ms` : "")))
              } catch (UU) {
                oU(UU)
              }
              var FU
            }), UU.timeout)
          }
        }
        let AU = !1;
        const oU = uU => {
          var FU;
          AU || (AU = !0, dU && "AbortError" === (null == uU ? void 0 : uU.name) || rA(uU) ? kp.warn(uU) : kp.error(uU), null === (FU = UU.callback) || void 0 === FU || FU.call(UU, {
            statusCode: 0,
            error: uU
          }))
        };
        let WU = 0;
        const KU = () => {
          EA -= WU, WU = 0, NU && clearTimeout(NU.timeout)
        };
        try {
          const uU = Ca({
              method: (null == UU ? void 0 : UU.method) || "GET",
              headers: nU,
              referrerPolicy: "strict-origin",
              body: gU,
              signal: null == NU ? void 0 : NU.signal
            }, UU.fetchOptions),
            tU = null != pU ? pU : GF(gU) ? 0 : void 0;
          uU.keepalive = "POST" === uU.method && !UU._keepaliveDisabled && !1 !== uU.keepalive && uU.body === gU && !GF(tU) && tU >= 0 && 52428.8 > EA + tU, uU.keepalive && (WU = tU, EA += WU), uF(FU, uU).then((uU => uU.text().then((FU => {
            var tU;
            if (AU) return;
            const aU = {
              statusCode: uU.status,
              text: FU
            };
            if (200 === uU.status) try {
              aU.json = JSON.parse(FU)
            } catch (UU) {
              kp.error(UU)
            }
            AU = !0, KU(), null === (tU = UU.callback) || void 0 === tU || tU.call(UU, aU, IA((() => uU.headers.get("Retry-After"))))
          })))).catch((UU => {
            KU(), oU(UU)
          })).finally(KU)
        } catch (UU) {
          KU(), oU(UU)
        }
      },
      MA = UU => {
        try {
          var uU;
          const {
            url: FU,
            encodedBody: tU
          } = SA(UU), {
            contentType: aU,
            body: gU,
            estimatedSize: pU
          } = null != tU ? tU : {};
          if (!gU) return;
          const nU = gU instanceof Blob ? gU : new Blob([gU], {
            type: aU
          });
          if (Vu.sendBeacon(FU, nU)) return;
          const NU = CF(UU.data) ? UU.data : null === (uU = UU.data) || void 0 === uU ? void 0 : uU.batch;
          if (CF(NU) && NU.length > 1 && (null != pU ? pU : 0) > 16384) {
            const uU = Math.ceil(NU.length / 2),
              FU = uU => CF(UU.data) ? uU : Ca(Ca({}, UU.data), {}, {
                batch: uU
              });
            return MA(Ca(Ca({}, UU), {}, {
              data: FU(NU.slice(0, uU))
            })), void MA(Ca(Ca({}, UU), {}, {
              data: FU(NU.slice(uU))
            }))
          }
          kp.warn(`Beacon of ~${null!=pU?pU:0} bytes was rejected by the browser, falling back to ${uF?"fetch":"XHR"}`), uF ? BA(Ca(Ca({}, UU), {}, {
            _keepaliveDisabled: !0
          })) : kA(UU)
        } catch (UU) {
          kp.warn("Beacon send failed", UU)
        }
      },
      XA = (UU, uU, FU, tU) => {
        const aU = "query" === tU ? "POST" === uU ? "sent_at" : "_" : void 0;
        return zA(FU === sd.GZipJS ? cA(UU, "compression") : UU, Ca(Ca({}, aU ? {
          [aU]: Date.now().toString()
        } : {}), FU === sd.GZipJS ? {} : {
          compression: FU
        }))
      },
      RA = (() => {
        const UU = [];
        return uF && UU.push({
          transport: "fetch",
          method: BA
        }), FF && UU.push({
          transport: "XHR",
          method: kA
        }), (null == Vu ? void 0 : Vu.sendBeacon) && UU.push({
          transport: "sendBeacon",
          method: MA
        }), UU
      })();
    let fA = !GA && -1 === (null == gF ? void 0 : gF.indexOf("MSIE")) && -1 === (null == gF ? void 0 : gF.indexOf("Mozilla"));

    function lA(UU, uU, FU) {
      var tU, aU, gU;
      FU && (uU = Ca(Ca({}, uU), {}, {
        callback: UU => FU(UU)
      })), UU.__loaded ? fA ? UU.__request_queue.push(uU) : UU.rateLimiter.isServerRateLimited(uU.batchKey) ? uU.fireCallbackOnDrop && (null === (aU = uU.callback) || void 0 === aU || aU.call(uU, {
        statusCode: 429
      })) : (uU.transport = uU.transport || UU.config.api_transport, uU.headers = Ca(Ca({}, UU.config.request_headers), uU.headers), uU.compression = "best-available" === uU.compression ? null !== (tU = UU.compression) && void 0 !== tU ? tU : uU.compressionFallback : uU.compression, (GF(UU.config.disable_beacon) ? UU.config.__preview_disable_beacon : UU.config.disable_beacon) && (uU.disableTransport = ["sendBeacon"]), uU.fetchOptions = uU.fetchOptions || UU.config.fetch_options, ((UU, uU) => {
        var FU, tU, aU;
        const gU = Ca(Ca({}, UU), {}, {
          callback: null != uU ? uU : uU => {
            var FU;
            return null === (FU = UU.callback) || void 0 === FU ? void 0 : FU.call(UU, uU)
          }
        });
        gU.timeout = gU.timeout || 6e4;
        const pU = null !== (FU = gU.transport) && void 0 !== FU ? FU : "fetch";
        "sendBeacon" === pU && GF(gU.compression) && gU.data && (gU.compression = sd.Base64), "POST" === gU.method && gU.data && ("capture-body" === gU.timestampMode ? gU.data = (UU => {
          var uU, FU;
          const tU = (CF(UU) ? UU : [UU]).map((UU => Ca(Ca({}, UU), UU.timestamp instanceof Date && !isNaN(UU.timestamp.getTime()) ? {
              timestamp: UU.timestamp.toISOString()
            } : {}))),
            aU = tU[0];
          return {
            api_key: null !== (uU = null == aU || null === (FU = aU.properties) || void 0 === FU ? void 0 : FU.token) && void 0 !== uU ? uU : null == aU ? void 0 : aU.token,
            batch: tU,
            sent_at: (new Date).toISOString()
          }
        })(gU.data) : "body" === gU.timestampMode && (gU.data = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return CF(UU) ? UU.map((UU => Ca(Ca({}, UU), {}, {
            sent_at: uU
          }))) : Ca(Ca({}, UU), {}, {
            sent_at: uU
          })
        }(gU.data))), gU.url = XA(gU.url, gU.method, gU.compression, gU.timestampMode);
        const nU = RA.filter((UU => !gU.disableTransport || !UU.transport || !gU.disableTransport.includes(UU.transport))),
          NU = null !== (tU = null === (aU = function(UU, uU) {
            for (let FU = 0; UU.length > FU; FU++)
              if (uU(UU[FU])) return UU[FU]
          }(nU, (UU => UU.transport === pU))) || void 0 === aU ? void 0 : aU.method) && void 0 !== tU ? tU : nU[0].method;
        if (!NU) throw new Error("No available transport method");
        const dU = UU => {
          try {
            NU(UU)
          } catch (UU) {
            var uU;
            rA(UU) ? kp.warn(UU) : kp.error(UU), null === (uU = gU.callback) || void 0 === uU || uU.call(gU, {
              statusCode: 0,
              error: UU
            })
          }
        };
        "sendBeacon" !== pU && !gU.preferSyncCompression && gU.data && gU.compression === sd.GZipJS && aF && "undefined" != typeof Promise && !yA ? jA(gU).then((UU => {
          dU(UU)
        })).catch((uU => {
          if (vg(uU)) return yA = !0, void dU(Ca(Ca({}, gU), {}, {
            compression: void 0,
            url: XA(UU.url, UU.method, void 0, UU.timestampMode)
          }));
          (UU => {
            if (!UU || "object" != typeof UU) return !1;
            const uU = "name" in UU ? String(UU.name) : "";
            return vg(UU) || uU === bg
          })(uU) && (yA = !0), dU(gU)
        })) : dU(gU)
      })(uU, ((tU, aU) => {
        var gU, pU, nU;
        UU.rateLimiter.checkForLimiting(tU), 400 > tU.statusCode || null === (gU = (pU = UU.config).on_request_error) || void 0 === gU || gU.call(pU, tU), FU ? FU(tU, aU) : null === (nU = uU.callback) || void 0 === nU || nU.call(uU, tU)
      }))) : uU.fireCallbackOnDrop && (null === (gU = uU.callback) || void 0 === gU || gU.call(uU, {
        statusCode: 0
      }))
    }
    var OA = class {
      constructor(UU, uU) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = HF((null == uU ? void 0 : uU.flush_interval_ms) || 3e3, 250, 5e3, kp.createLogger("flush interval"), 3e3), this._sendRequest = UU
      }
      enqueue(UU) {
        this._queue.push(UU), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const UU = this._queue.length > 0 ? this._formatQueue() : {},
          uU = Object.values(UU);
        [...uU.filter((UU => 0 === UU.url.indexOf("/e"))), ...uU.filter((UU => 0 !== UU.url.indexOf("/e")))].map((UU => {
          this._sendRequestSafely(Ca(Ca({}, UU), {}, {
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
          const UU = this._formatQueue();
          for (const uU in UU) this._sendRequestSafely(UU[uU])
        }
      }
      _sendRequestSafely(UU, uU) {
        try {
          this._sendRequest(UU, uU)
        } catch (UU) {
          kp.error(UU)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const UU = {},
          uU = {};
        Xp(this._queue, (FU => {
          var tU;
          const aU = FU,
            gU = ((aU ? aU.batchKey : null) || aU.url) + (aU.batchGroup ? `:${aU.batchGroup}` : "");
          GF(UU[gU]) && (UU[gU] = Ca(Ca({}, aU), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), uU[gU] = []), null === (tU = UU[gU].data) || void 0 === tU || tU.push(aU.data), aU.callback && uU[gU].push(aU.callback)
        }));
        for (const FU in uU) {
          const tU = uU[FU];
          tU.length && (UU[FU].callback = UU => {
            for (const uU of tU) uU(UU)
          })
        }
        return this._queue = [], UU
      }
    };
    const TA = ["retriesPerformedSoFar"];
    var HA = class {
        constructor(UU) {
          this._instance = UU, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!GF(wu) && "onLine" in wu.navigator) {
            if (this._areWeOnline = wu.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, wp(wu, "online", this._onlineListener), wp(wu, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(UU, uU) {
          let {
            retriesPerformedSoFar: FU
          } = UU, tU = Eg(UU, TA);
          zF(FU) && (tU.url = zA(tU.url, {
            retry_count: FU
          })), lA(this._instance, uU ? Ca(Ca({}, tU), {}, {
            transport: uU
          }) : tU, ((UU, uU) => {
            var aU;
            if (200 !== UU.statusCode && (400 > UU.statusCode || UU.statusCode >= 500)) {
              if ((0 === UU.statusCode ? 3 : 10) > (null != FU ? FU : 0)) return void this._enqueue(Ca({
                retriesPerformedSoFar: FU
              }, tU), uU);
              0 === UU.statusCode && kp.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=FU?FU:0} retries.`)
            }
            null === (aU = tU.callback) || void 0 === aU || aU.call(tU, UU)
          }))
        }
        _enqueue(UU, uU) {
          const FU = UU.retriesPerformedSoFar || 0;
          UU.retriesPerformedSoFar = FU + 1;
          const tU = Math.max(function(UU) {
              const uU = 3e3 * Math.pow(2, UU),
                FU = uU / 2,
                tU = Math.min(18e5, uU),
                aU = (Math.random() - .5) * (tU - FU);
              return Math.ceil(tU + aU)
            }(FU), null != uU ? uU : 0),
            aU = Date.now() + tU;
          this._queue.push({
            retryAt: aU,
            requestOptions: UU
          });
          let gU = `Enqueued failed request for retry in ${tU}`;
          navigator.onLine || (gU += " (Browser is offline)"), kp.warn(gU), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const UU = Date.now(),
            uU = [],
            FU = this._queue.filter((FU => UU > FU.retryAt || (uU.push(FU), !1)));
          if (this._queue = uU, FU.length > 0)
            for (const {
                requestOptions: tU
              }
              of FU) this.retriableRequest(tU)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, GF(wu) || (this._onlineListener && (wu.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (wu.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: UU
            }
            of this._queue) try {
            this._instance._send_request(Ca(Ca({}, UU), {}, {
              callback: CF(UU.data) ? void 0 : UU.callback,
              transport: "sendBeacon"
            }))
          } catch (tU) {
            kp.error(tU)
          }
          this._queue = []
        }
      },
      mA = class {
        constructor(UU) {
          this._instance = UU, this._updateScrollData = () => {
            var UU, uU, FU, tU;
            this._context || (this._context = {});
            const aU = this.scrollElement(),
              gU = this.scrollY(),
              pU = aU ? Math.max(0, aU.scrollHeight - aU.clientHeight) : 0,
              nU = gU + ((null == aU ? void 0 : aU.clientHeight) || 0),
              NU = (null == aU ? void 0 : aU.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(gU), this._context.maxScrollY = Math.max(gU, null !== (UU = this._context.maxScrollY) && void 0 !== UU ? UU : 0), this._context.maxScrollHeight = Math.max(pU, null !== (uU = this._context.maxScrollHeight) && void 0 !== uU ? uU : 0), this._context.lastContentY = nU, this._context.maxContentY = Math.max(nU, null !== (FU = this._context.maxContentY) && void 0 !== FU ? FU : 0), this._context.maxContentHeight = Math.max(NU, null !== (tU = this._context.maxContentHeight) && void 0 !== tU ? tU : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const UU = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), UU
        }
        startMeasuringScrollPosition() {
          wp(wu, "scroll", this._updateScrollData, {
            capture: !0
          }), wp(wu, "scrollend", this._updateScrollData, {
            capture: !0
          }), wp(wu, "resize", this._updateScrollData)
        }
        scrollElement() {
          var UU;
          if (!this._scrollRoot) return null == wu || null === (UU = wu.document) || void 0 === UU ? void 0 : UU.documentElement;
          {
            const UU = CF(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const FU of UU) {
              var uU;
              const UU = null == wu || null === (uU = wu.document) || void 0 === uU ? void 0 : uU.querySelector(FU);
              if (UU) return UU
            }
          }
        }
        _scrollPosition(UU) {
          var uU, FU;
          const tU = "y" === UU ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const UU = this.scrollElement();
            return UU && UU[tU] || 0
          }
          return wu ? "y" === UU ? wu.scrollY || wu.pageYOffset || (null === (uU = wu.document) || void 0 === uU || null === (uU = uU.documentElement) || void 0 === uU ? void 0 : uU.scrollTop) || 0 : wu.scrollX || wu.pageXOffset || (null === (FU = wu.document) || void 0 === FU || null === (FU = FU.documentElement) || void 0 === FU ? void 0 : FU.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const wA = UU => gd(null == UU ? void 0 : UU.config.mask_personal_data_properties, null == UU ? void 0 : UU.config.custom_personal_data_properties, null == UU ? void 0 : UU.config.disable_capture_url_hashes);
    var YA = class {
        constructor(UU, uU, FU, tU) {
          this._onSessionIdCallback = UU => {
            const uU = this._getStored();
            if (uU && uU.sessionId === UU) return;
            const FU = {
              sessionId: UU,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Cu]: FU
            })
          }, this._instance = UU, this._sessionIdManager = uU, this._persistence = FU, this._sessionSourceParamGenerator = tU || wA, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Cu]
        }
        getSetOnceProps() {
          var UU;
          const uU = null === (UU = this._getStored()) || void 0 === UU ? void 0 : UU.props;
          return uU ? "r" in uU ? pd(uU, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: uU.referringDomain,
            $pathname: uU.initialPathName,
            utm_source: uU.utm_source,
            utm_campaign: uU.utm_campaign,
            utm_medium: uU.utm_medium,
            utm_content: uU.utm_content,
            utm_term: uU.utm_term
          } : {}
        }
        getSessionProps() {
          const UU = {};
          return Xp(Op(this.getSetOnceProps()), ((uU, FU) => {
            "$current_url" === FU && (FU = "url"), UU[`$session_entry_${xF(FU)}`] = uU
          })), UU
        }
      },
      VA = class {
        on(UU, uU) {
          return this._events[UU] || (this._events[UU] = []), this._events[UU].push(uU), () => {
            this._events[UU] = this._events[UU].filter((UU => UU !== uU))
          }
        }
        emit(UU, uU) {
          for (const FU of this._events[UU] || []) FU(uU);
          for (const FU of this._events["*"] || []) FU(UU, uU)
        }
        constructor() {
          this._events = {}
        }
      };
    const DA = Bp("[SessionId]"),
      Uo = 864e5;
    var uo = class {
      on(UU, uU) {
        return this._eventEmitter.on(UU, uU)
      }
      constructor(UU, uU, FU) {
        var tU;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new VA, this._sessionHasBeenIdleTooLong = (UU, uU) => !(!zF(UU) || !zF(uU)) && Math.abs(UU - uU) > this.sessionTimeoutMs, !UU.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === UU.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = UU.config, this._persistence = UU.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = uU || an, this._windowIdGenerator = FU || an;
        const aU = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * HF(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, DA.createLogger("session_idle_timeout_seconds"), 1800), UU.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + aU + "_window_id", this._primary_window_exists_storage_key = "ph_" + aU + "_primary_window_exists", this._canUseSessionStorage()) {
          const UU = yn._parse(this._window_id_storage_key),
            uU = yn._parse(this._primary_window_exists_storage_key);
          UU && !uU ? this._windowId = UU : yn._remove(this._window_id_storage_key), yn._set(this._primary_window_exists_storage_key, !0)
        }(null === (tU = this._config.bootstrap) || void 0 === tU ? void 0 : tU.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(UU) {
        return GF(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(UU), this._sessionId && UU(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((uU => uU !== UU))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && yn._is_supported()
      }
      _setWindowId(UU) {
        UU !== this._windowId && (this._windowId = UU, this._canUseSessionStorage() && yn._set(this._window_id_storage_key, UU))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? yn._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(UU) {
        const uU = this._lastPersistedActivityTimestamp;
        return !EF(uU) && !EF(UU) && 5e3 > Math.abs(UU - uU)
      }
      _setSessionId(UU, uU, FU) {
        const tU = uU !== this._sessionActivityTimestamp,
          aU = !(UU !== this._sessionId || FU !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = FU, this._sessionActivityTimestamp = uU, this._sessionId = UU, aU && !tU || aU && this._isActivityChangeBelowGranularity(uU) || (this._lastPersistedActivityTimestamp = uU, this._persistence.register({
          [VU]: [uU, UU, FU]
        }))
      }
      _useCrossTabRefreshHardening() {
        var UU;
        const uU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
        return zF(uU) && uU > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(VU) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var UU;
        if (EF(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, uU, FU] = this._getSessionId();
        uU === this._sessionId && FU === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [VU]: [this._sessionActivityTimestamp, null !== (UU = this._sessionId) && void 0 !== UU ? UU : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [UU] = this._getSessionId(), uU = zF(UU) ? UU : 0, FU = zF(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(uU, FU)
      }
      _isSessionIdleAfterCrossTabRefresh(UU) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(UU, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const UU = this._persistence.props[VU];
        return CF(UU) && 2 === UU.length && UU.push(UU[0]), UU || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const FU = (UU => {
              const uU = UU.replace(/-/g, "");
              if (32 !== uU.length) throw new Error("Not a valid UUID");
              if ("7" !== uU[12]) throw new Error("Not a UUIDv7");
              return parseInt(uU.substring(0, 12), 16)
            })(UU);
            return FU > uU + 6e4 ? void DA.error("Bootstrap sessionID cannot be in the future") : FU
          } catch (UU) {
            return void DA.error("Invalid sessionID in bootstrap", UU)
          }
        }(UU);
        return !GF(FU) && (uU ? this._pendingBootstrapSession = {
          sessionId: UU,
          sessionStartTimestamp: FU
        } : this._setSessionId(UU, (new Date).getTime(), FU), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && wu && (wu.removeEventListener(lu, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && yn._remove(this._primary_window_exists_storage_key)
        }, wp(wu, lu, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const tU = uU || (new Date).getTime(),
          aU = this._sessionId;
        if (FU) this._lastCookieSyncTimestamp = tU;
        else if (EF(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > tU || tU - this._lastCookieSyncTimestamp >= 1e3) {
          var gU, pU;
          null === (gU = (pU = this._persistence).syncCookieProperties) || void 0 === gU || gU.call(pU), this._lastCookieSyncTimestamp = tU
        }
        let [, nU, NU] = this._getSessionId();
        const dU = !GF(aU) && nU !== aU,
          AU = this._freshestActivityTimestamp();
        let oU = this._getWindowId();
        const WU = this._pendingBootstrapSession,
          KU = !!WU && (WU.sessionStartTimestamp > tU + 6e4 || tU - WU.sessionStartTimestamp > Uo),
          xU = WU ? KU : zF(NU) && Math.abs(tU - NU) > Uo;
        let LU = !1,
          eU = dU,
          bU = !nU || !!WU;
        const qU = nU;
        let CU = !bU && !UU && this._sessionHasBeenIdleTooLong(tU, AU);
        if (CU && (CU = this._isSessionIdleAfterCrossTabRefresh(tU), CU || DA.info("cross-tab refresh kept the session alive", {
            sessionId: nU
          }), [, nU, NU] = this._getSessionId(), CU || (bU = !nU || !!WU)), bU || CU || xU) {
          eU = !1;
          const UU = WU && !KU;
          nU = UU ? WU.sessionId : this._sessionIdGenerator(), oU = this._windowIdGenerator(), DA.info("new session ID assigned", {
            sessionId: nU,
            windowId: oU,
            bootstrapped: !!UU,
            changeReason: {
              noSessionId: bU,
              activityTimeout: CU,
              sessionPastMaximumLength: xU
            }
          }), NU = UU ? WU.sessionStartTimestamp : tU, this._pendingBootstrapSession = void 0, LU = !0
        } else oU || (oU = this._windowIdGenerator(), LU = !0), eU = eU || nU !== qU, eU && (DA.info("adopted cross-tab session id", {
          sessionId: nU,
          windowId: oU
        }), LU = !0);
        const vU = zF(AU) && UU && !xU ? AU : tU,
          iU = zF(NU) ? NU : (new Date).getTime();
        this._setWindowId(oU), this._setSessionId(nU, vU, iU), UU || this._resetIdleTimer();
        const sU = {
          noSessionId: bU,
          activityTimeout: CU,
          sessionPastMaximumLength: xU,
          crossTabAdoption: eU
        };
        return LU && this._sessionIdChangedHandlers.forEach((UU => UU(nU, oU, sU))), {
          sessionId: nU,
          windowId: oU,
          sessionStartTimestamp: iU,
          changeReason: LU ? sU : void 0,
          lastActivityTimestamp: AU
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const UU = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: UU
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Fo = function(UU, uU) {
      if (!UU) return !1;
      const FU = UU.userAgent;
      if (FU && TF(FU, uU)) return !0;
      try {
        const FU = null == UU ? void 0 : UU.userAgentData;
        if ((null == FU ? void 0 : FU.brands) && FU.brands.some((UU => TF(null == UU ? void 0 : UU.brand, uU)))) return !0
      } catch (UU) {}
      return !!UU.webdriver
    };

    function to() {
      return (to = fF((function*() {
        const UU = null == Vu ? void 0 : Vu.userAgentData;
        if (null == UU ? void 0 : UU.getHighEntropyValues) try {
          const uU = yield UU.getHighEntropyValues(["model"]), FU = null == uU ? void 0 : uU.model;
          return PF(FU) && FU.length > 0 ? FU : void 0
        } catch (UU) {
          return void kp.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", UU)
        }
      }))).apply(this, arguments)
    }

    function ao(UU, uU) {
      let FU = `$survey_${uU}/${UU.id}`;
      return UU.current_iteration && UU.current_iteration > 0 && (FU = `$survey_${uU}/${UU.id}/${UU.current_iteration}`), FU
    }

    function go(UU) {
      var uU;
      return !!(null === (uU = UU.conditions) || void 0 === uU || null === (uU = uU.events) || void 0 === uU || null === (uU = uU.values) || void 0 === uU ? void 0 : uU.length)
    }
    const po = (UU, uU) => {
        if (!(UU => {
            try {
              new RegExp(UU)
            } catch (UU) {
              return !1
            }
            return !0
          })(uU)) return !1;
        try {
          return new RegExp(uU).test(UU)
        } catch (UU) {
          return !1
        }
      },
      no = UU => UU.toLowerCase(),
      No = {
        exact: (UU, uU) => uU.some((uU => UU.some((UU => uU === UU)))),
        is_not: (UU, uU) => uU.every((uU => UU.every((UU => uU !== UU)))),
        regex: (UU, uU) => uU.some((uU => UU.some((UU => po(uU, UU))))),
        not_regex: (UU, uU) => uU.every((uU => UU.every((UU => !po(uU, UU))))),
        icontains: (UU, uU) => uU.map(no).some((uU => UU.map(no).some((UU => uU.includes(UU))))),
        not_icontains: (UU, uU) => uU.map(no).every((uU => UU.map(no).every((UU => !uU.includes(UU))))),
        gt: (UU, uU) => uU.some((uU => {
          const FU = parseFloat(uU);
          return !isNaN(FU) && UU.some((UU => FU > parseFloat(UU)))
        })),
        lt: (UU, uU) => uU.some((uU => {
          const FU = parseFloat(uU);
          return !isNaN(FU) && UU.some((UU => FU < parseFloat(UU)))
        }))
      };

    function Ao(UU, uU) {
      return !UU || Object.entries(UU).every((UU => {
        let [FU, tU] = UU;
        const aU = null == uU ? void 0 : uU[FU];
        if (null == aU) return !1;
        const gU = No[tU.operator];
        return !!gU && gU(tU.values.map(String), [String(aU)])
      }))
    }

    function oo(UU, uU, FU) {
      return XN({
        distinct_id: UU,
        userPropertiesToSet: uU,
        userPropertiesToSetOnce: FU
      })
    }
    const Wo = "custom",
      Ko = "i.posthog.com",
      xo = /^\/static\//,
      Lo = ["/s/", "/e/", "/i/"];
    var eo = class {
      constructor(UU) {
        this._regionCache = {}, this.instance = UU
      }
      get apiHost() {
        const UU = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === UU ? "https://us.i.posthog.com" : UU
      }
      get flagsApiHost() {
        const UU = this.instance.config.flags_api_host;
        return UU ? UU.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var UU;
        let uU = null === (UU = this.instance.config.ui_host) || void 0 === UU ? void 0 : UU.replace(/\/$/, "");
        return uU || (uU = this.apiHost.replace(`.${Ko}`, ".posthog.com")), "https://app.posthog.com" === uU ? "https://us.posthog.com" : uU
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Wo), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(UU) {
        if (!xo.test(UU)) return;
        const uU = this.instance.config.asset_host;
        return "string" == typeof uU && uU.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(UU) {
        const uU = RN(UU);
        return uU ? uU.protocol + "//" + uU.host + uU.pathname : void 0
      }
      _prepareEndpoint(UU, uU, FU) {
        if ("ui" === UU) return FU;
        let tU = FU;
        const aU = this.instance.config.rewriteRequestPath;
        if (aU) {
          var gU;
          const UU = (null === (gU = RN(FU)) || void 0 === gU ? void 0 : gU.href) || FU;
          tU = aU(new URL(UU)).toString()
        }
        if (aU && "api" === UU && Lo.some((UU => 0 === uU.indexOf(UU)))) {
          const UU = this._urlKey(tU);
          if (UU) {
            const uU = this.apiHost;
            let FU = this._ingestionEndpoints;
            (null == FU ? void 0 : FU.apiHost) === uU && FU.rewriteRequestPath === aU || (FU = {
              apiHost: uU,
              rewriteRequestPath: aU,
              urls: new Set
            }, this._ingestionEndpoints = FU), FU.urls.add(UU)
          }
        }
        return tU
      }
      isIngestionEndpoint(UU) {
        const uU = this._ingestionEndpoints,
          FU = this._urlKey(UU);
        return (null == uU ? void 0 : uU.apiHost) === this.apiHost && uU.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!FU && uU.urls.has(FU)
      }
      endpointFor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (uU && (uU = "/" === uU[0] ? uU : `/${uU}`), "ui" === UU) return this._prepareEndpoint(UU, uU, this.uiHost + uU);
        if ("flags" === UU) return this._prepareEndpoint(UU, uU, this.flagsApiHost + uU);
        if ("assets" === UU) {
          const FU = this._staticAssetHostOverride(uU);
          if (FU) return this._prepareEndpoint(UU, uU, `${FU}${uU}`)
        }
        if (this.region === Wo) return this._prepareEndpoint(UU, uU, this.apiHost + uU);
        const FU = Ko + uU;
        switch (UU) {
          case "assets":
            return this._prepareEndpoint(UU, uU, `https://${this.region}-assets.${FU}`);
          case "api":
            return this._prepareEndpoint(UU, uU, `https://${this.region}.${FU}`)
        }
      }
    };
    const bo = Bp("[Surveys]"),
      qo = UU => {
        try {
          const uU = (UU => ((UU, uU) => `seenSurvey_${function(UU){return UU.current_iteration&&UU.current_iteration>0?`${UU.id}_${UU.current_iteration}`:UU.id}(uU)}`)(0, UU))(UU);
          if (localStorage.getItem(uU)) return;
          localStorage.setItem(uU, "true")
        } catch (UU) {
          bo.error("Failed to persist survey seen state", UU)
        }
      },
      Co = [hd, yd, Ed],
      vo = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Qd
      },
      io = Bp("[PostHog ExternalIntegrations]"),
      so = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Go = class {
      constructor(UU) {
        this._instance = UU
      }
      _loadScript(UU, uU) {
        var FU, tU;
        null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (tU = FU.loadExternalDependency) || void 0 === tU || tU.call(FU, this._instance, UU, (UU => {
          if (UU) return io.error("failed to load script", UU);
          uU()
        }))
      }
      startIfEnabledOrStop() {
        var UU;
        for (const [aU, gU] of Object.entries(null !== (UU = this._instance.config.integrations) && void 0 !== UU ? UU : {})) {
          var uU, FU, tU;
          gU && !(null === (uU = nF.__PosthogExtensions__) || void 0 === uU || null === (uU = uU.integrations) || void 0 === uU ? void 0 : uU[aU]) && this._loadScript(so[aU], (() => {
            var UU;
            null === (UU = nF.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.integrations) || void 0 === UU || null === (UU = UU[aU]) || void 0 === UU || UU.start(this._instance)
          })), !gU && (null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (FU = FU.integrations) || void 0 === FU ? void 0 : FU[aU]) && (null === (tU = nF.__PosthogExtensions__) || void 0 === tU || null === (tU = tU.integrations) || void 0 === tU || null === (tU = tU[aU]) || void 0 === tU || tU.stop())
        }
      }
    };
    const Po = "autocapture",
      ho = "featureFlags",
      Eo = "logs",
      yo = "surveys";
    var co = class {
        constructor(UU) {
          this._instance = UU
        }
        initialize() {}
        get(UU) {
          const uU = this._instance.persistence;
          if ("string" == typeof UU) return null == uU ? void 0 : uU.get_property(UU);
          const FU = {};
          for (const tU of UU) {
            const UU = null == uU ? void 0 : uU.get_property(tU);
            GF(UU) || (FU[tU] = UU)
          }
          return FU
        }
        set(UU, uU) {
          var FU;
          null === (FU = this._instance.persistence) || void 0 === FU || FU.register("string" == typeof UU ? {
            [UU]: uU
          } : UU)
        }
        remove(UU) {
          var uU;
          null === (uU = this._instance.persistence) || void 0 === uU || uU.unregister(UU)
        }
      },
      zo = class {
        constructor(UU) {
          this.instance = UU, this._logger = kp, this.kv = new co(UU), this.onEvent = UU => Id(this.instance._addCaptureHook(((uU, FU) => {
            if (FU) try {
              UU({
                event: uU,
                properties: FU.properties
              })
            } catch (UU) {
              this._logger.error("Browser extension event listener failed", UU)
            }
          }))), this.onRemoteConfig = UU => {
            const uU = uU => {
                try {
                  UU(uU)
                } catch (UU) {
                  this._logger.error("Browser extension remote config listener failed", UU)
                }
              },
              FU = this.instance._internalEventEmitter.on("extensionsRemoteConfig", uU);
            return this.instance._lastRemoteConfig && uU(this.instance._lastRemoteConfig), Id(FU)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var UU;
          return null !== (UU = this.instance.get_property("$device_id")) && void 0 !== UU ? UU : this.distinctId
        }
        get deviceId() {
          const UU = this.instance.get_property(PU);
          return "string" == typeof UU ? UU : void 0
        }
        get library() {
          return {
            name: gU.LIB_NAME,
            version: gU.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var UU, uU;
          return null !== (UU = null === (uU = this.instance.persistence) || void 0 === uU ? void 0 : uU.get_initial_props()) && void 0 !== UU ? UU : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var UU, uU, FU, tU, aU;
            const gU = null === (UU = this.instance.sessionManager) || void 0 === UU ? void 0 : UU.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (uU = null == gU ? void 0 : gU.sessionId) && void 0 !== uU ? uU : "",
              windowId: null !== (FU = null == gU ? void 0 : gU.windowId) && void 0 !== FU ? FU : "",
              sessionStartTimestamp: null !== (tU = null == gU ? void 0 : gU.sessionStartTimestamp) && void 0 !== tU ? tU : 0,
              lastActivityTimestamp: null !== (aU = null == gU ? void 0 : gU.lastActivityTimestamp) && void 0 !== aU ? aU : 0
            }
          } catch (UU) {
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
          return vF(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(UU) {
          let uU;
          switch (UU) {
            case ho:
            case "featureFlagsCommon":
              uU = this.instance.featureFlags;
              break;
            case Eo:
              uU = this.instance.logs;
              break;
            case yo:
              uU = this.instance.surveys;
              break;
            case Po:
              uU = this.instance.autocapture
          }
          return uU
        }
        capture(UU, uU, FU) {
          FU ? this.instance.capture(UU, uU, {
            timestamp: FU.timestamp,
            uuid: FU.uuid,
            $set: FU.set,
            $set_once: FU.setOnce
          }) : this.instance.capture(UU, uU)
        }
        registerDynamicEventProperties(UU) {
          return Id(this.instance._registerExtensionEventProperties(UU))
        }
        sendRequest(UU) {
          var uU = this;
          return fF((function*(UU) {
            let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var tU;
            const aU = null !== (tU = FU.target) && void 0 !== tU ? tU : "api",
              gU = uU.instance.requestRouter.endpointFor(aU, UU),
              pU = "api" === aU && "/i/v1/logs" === UU,
              nU = {
                method: FU.method,
                url: FU.query ? zA(gU, FU.query) : gU,
                data: FU.body,
                headers: FU.headers,
                timeout: FU.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: FU.transport,
                compression: FU.compression,
                compressionFallback: "flags" === FU.target && "best-available" === FU.compression ? dF.Base64 : void 0,
                timestampMode: FU.sentAt
              };
            return pU && (nU.batchKey = "logs"), "sendBeacon" === FU.transport ? (uU.instance._send_request(nU), {
              statusCode: 202
            }) : new Promise((UU => {
              nU.callback = UU, uU.instance._send_request(nU)
            }))
          })).apply(this, arguments)
        }
      };
    const Jo = {};
    let So = 0;
    const Zo = () => {},
      jo = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Qo = "Surveys module not available",
      ro = "sanitize_properties is deprecated. Use before_send instead",
      Io = "Invalid value for property_denylist config: ",
      ko = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Bo = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Mo = UU => "$" === UU.charAt(0) && !WF(Bo, UU),
      Xo = /^[A-Za-z0-9_-]{1,400}$/,
      Ro = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      fo = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Oo = ["token", "distinct_id", Eu],
      To = "posthog",
      Ho = UU => {
        const uU = {};
        return UU && "unset" !== UU ? ("2025-11-30" > UU || (uU.strictMinimumDuration = !0), "2026-05-30" > UU || (uU.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > UU || (uU.streamNetworkBody = !0), "2026-08-30" > UU || (uU.captureJsonLd = !0), uU) : uU
      },
      mo = UU => {
        var uU;
        return Ca({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: mp(null == Du ? void 0 : Du.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Zo,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != UU ? UU : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: UF && PF(null == UF ? void 0 : UF.search) && -1 !== UF.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == wu || null === (uU = wu.location) || void 0 === uU ? void 0 : uU.protocol),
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
          on_request_error(UU) {
            kp.error("Bad HTTP status: " + UU.statusCode + " " + UU.text)
          },
          get_device_id: UU => UU,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: fu,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Zo
        }, (UU => ({
          rageclick: UU && UU >= "2026-05-30" ? {
            content_ignorelist: wn,
            ignore_text_selection: !0
          } : !UU || "2025-11-30" > UU || {
            content_ignorelist: !0
          },
          capture_pageview: !UU || "2025-05-24" > UU || "history_change",
          session_recording: Ho(UU),
          external_scripts_inject_target: UU && UU >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: UU && UU >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: UU && UU >= "2026-05-30" ? 250 : 0,
          split_storage: !(!UU || "2026-05-30" > UU),
          detect_google_search_app: !(!UU || "2026-05-30" > UU),
          disable_capture_url_hashes: !(!UU || "2026-06-25" > UU),
          cookieWinsOnConflict: !(!UU || "unset" === UU || "2026-08-29" > UU)
        }))(UU))
      },
      wo = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Yo = UU => {
        const uU = {};
        for (const [aU, gU] of wo) GF(UU[aU]) || (uU[gU] = UU[aU]);
        const FU = Rp({}, uU, UU),
          tU = UU.__preview_external_dependency_versioned_paths;
        return GF(tU) || (GF(UU.strict_script_versioning) && (FU.strict_script_versioning = !!tU), PF(tU) && GF(UU.asset_host) && (FU.asset_host = tU)), CF(UU.property_blacklist) && (GF(UU.property_denylist) ? FU.property_denylist = UU.property_blacklist : CF(UU.property_denylist) ? FU.property_denylist = [...UU.property_blacklist, ...UU.property_denylist] : kp.error(Io + UU.property_denylist)), FU
      };
    var Vo = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(UU) {
          kp.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = UU
        }
      },
      Do = class UU {
        _removeExtension(UU) {
          if (!UU) return;
          const uU = this._extensions.indexOf(UU); - 1 !== uU && this._extensions.splice(uU, 1)
        }
        _replaceExtension(UU, uU) {
          var FU;
          return this._removeExtension(UU), this._extensions.push(uU), null === (FU = uU.initialize) || void 0 === FU || FU.call(uU), uU
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const UU = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!UU && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let uU, FU, tU;
          UU ? (uU = `persistence is set to '${this.config.persistence}'`, FU = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", tU = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (uU = "persistence is disabled (disable_persistence is true)", FU = "on every page load", tU = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${uU} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${FU}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${tU}`)
        }
        _syncCookielessIdentity() {
          const UU = this.persistence;
          if (!UU || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || UU.load(!0);
          const uU = this.get_distinct_id();
          if (!uU || "$posthog_cookieless" === uU) {
            const uU = this.config.get_device_id(an());
            this.register({
              distinct_id: uU,
              $device_id: uU
            }), UU.set_property(qu, Xu)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var UU, uU;
          return null !== (UU = null === (uU = this.featureFlags) || void 0 === uU ? void 0 : uU.hasLoadedFlags) && void 0 !== UU && UU
        }
        get flagsEndpointWasHit() {
          var UU, uU;
          return null !== (UU = null === (uU = this.featureFlags) || void 0 === uU ? void 0 : uU.hasLoadedFlags) && void 0 !== UU && UU
        }
        constructor() {
          var uU;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Vo, this._personProcessingSetOncePropertiesSent = !1, this.version = gU.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new VA, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = mo(), this.SentryIntegration = JN, this.sentryIntegration = UU => function(UU, uU) {
            const FU = zN(UU, uU);
            return {
              name: cN,
              processEvent: UU => FU(UU)
            }
          }(this, UU), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new mA(this), this.pageViewManager = new SN(this), this.rateLimiter = new Rd(this), this.requestRouter = new eo(this), this.consent = new cn(this), this.externalIntegrations = new Go(this);
          const FU = null !== (uU = UU.__defaultExtensionClasses) && void 0 !== uU ? uU : {};
          this.featureFlags = FU.featureFlags && new FU.featureFlags(this), this.toolbar = FU.toolbar && new FU.toolbar(this), this.surveys = FU.surveys && new FU.surveys(this), this.conversations = FU.conversations && new FU.conversations(this), this.logs = FU.logs && new FU.logs(this), this.metrics = FU.metrics && new FU.metrics(this), this.experiments = FU.experiments && new FU.experiments(this), this.exceptions = FU.exceptions && new FU.exceptions(this), this.people = {
            set: (UU, uU, FU) => {
              const tU = PF(UU) ? {
                [UU]: uU
              } : UU;
              this.setPersonProperties(tU), null == FU || FU({})
            },
            set_once: (UU, uU, FU) => {
              const tU = PF(UU) ? {
                [UU]: uU
              } : UU;
              this.setPersonProperties(void 0, tU), null == FU || FU({})
            }
          }, this.on("eventCaptured", (UU => kp.info(`send "${null==UU?void 0:UU.event}"`, UU)))
        }
        init(uU, FU, tU) {
          if (tU && tU !== To) {
            var aU;
            const gU = null !== (aU = Jo[tU]) && void 0 !== aU ? aU : new UU;
            return gU._init(uU, FU, tU), Jo[tU] = gU, Jo[To][tU] = gU, gU
          }
          return this._init(uU, FU, tU)
        }
        _init(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FU = arguments.length > 2 ? arguments[2] : void 0;
          var tU, aU, pU;
          const nU = PF(UU) ? UU.trim() : "";
          if (!nU) return kp.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var NU;
          if (this.__loaded) return nU !== (null === (NU = this.config) || void 0 === NU ? void 0 : NU.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${nU}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = mo(uU.defaults), uU.debug = this._checkLocalStorageForDebug(uU.debug), this._originalUserConfig = uU, this._triggered_notifs = [], uU.person_profiles ? this._initialPersonProfilesConfig = uU.person_profiles : uU.process_person && (this._initialPersonProfilesConfig = uU.process_person);
          const dU = mo(uU.defaults),
            AU = Yo(uU),
            oU = Rp({}, dU, AU, {
              name: FU,
              token: nU
            });
          iF(dU.rageclick) && iF(AU.rageclick) && (oU.rageclick = Rp({}, dU.rageclick, AU.rageclick)), iF(dU.session_recording) && iF(AU.session_recording) && (oU.session_recording = Rp({}, dU.session_recording, AU.session_recording)), this.set_config(oU), this.config.on_xhr_error && kp.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = uU.disable_compression ? void 0 : sd.GZipJS;
          const WU = this._is_persistence_disabled(),
            KU = !this._inCookielessMode();
          if (this.persistence = new vd(this.config, WU, !0, KU), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new vd(Ca(Ca({}, this.config), {}, {
              persistence: "sessionStorage"
            }), WU, !1, KU), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !WU && yn._is_supported()) {
            const UU = yn._parse(this._sessionRegisteredPropertiesStorageKey);
            CF(UU) && UU.forEach((UU => {
              PF(UU) && this._sessionRegisteredPropKeys.add(UU)
            }))
          } else yn._remove(this._sessionRegisteredPropertiesStorageKey);
          const xU = Ca({}, this.persistence.props),
            LU = Ca({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new OA(((UU, uU) => this._send_retriable_request(UU, uU)), this.config.request_queue_config), this._retryQueue = new HA(this), this.__request_queue = [];
          const eU = this._inCookielessMode();
          eU || (this.sessionManager = new uo(this), this.sessionPropsManager = new YA(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((UU, uU, FU) => {
            ((null == FU ? void 0 : FU.activityTimeout) || (null == FU ? void 0 : FU.sessionPastMaximumLength) || (null == FU ? void 0 : FU.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (kp.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(eU)
          }), 0)) : (kp.info("Initializing extensions synchronously"), this._initExtensions(eU)), gU.DEBUG = gU.DEBUG || this.config.debug, gU.DEBUG && kp.info("Starting in debug mode", {
            this: this,
            config: uU,
            thisC: Ca({}, this.config),
            p: xU,
            s: LU
          }), this.config.identity_distinct_id && !(null === (tU = uU.bootstrap) || void 0 === tU ? void 0 : tU.distinctID) && (uU.bootstrap = Ca(Ca({}, uU.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const bU = null === (aU = uU.bootstrap) || void 0 === aU ? void 0 : aU.distinctID;
          if (this._hasStableInitialDistinctId = !!bU && !hF(bU), null === (pU = uU.bootstrap) || void 0 === pU ? void 0 : pU.distinctID) {
            const UU = uU.bootstrap.distinctID,
              FU = this.get_distinct_id(),
              tU = this.persistence.get_property(qu);
            if (uU.bootstrap.isIdentifiedID && null != FU && FU !== UU && "anonymous" === tU) this.identify(UU);
            else if (uU.bootstrap.isIdentifiedID && null != FU && FU !== UU && "identified" === tU) kp.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const FU = this.config.get_device_id(an()),
                tU = uU.bootstrap.isIdentifiedID ? FU : UU;
              this.persistence.set_property(qu, uU.bootstrap.isIdentifiedID ? Ru : Xu), this.register({
                distinct_id: UU,
                $device_id: tU
              })
            }
          }
          if (eU) this.register_once({
            distinct_id: hu,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const UU = this.config.get_device_id(an());
            this.register_once({
              distinct_id: UU,
              $device_id: UU
            }, ""), this.persistence.set_property(qu, Xu)
          }
          return wp(wu, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), wp(wu, "pageshow", (() => {
            var UU;
            this._isPageUnloading = !1, this._isShutdown || null === (UU = this._retryQueue) || void 0 === UU || UU.resume()
          })), uU.segment ? yN(this, (() => this._loaded())) : this._loaded(), vF(this.config._onCapture) && this.config._onCapture !== Zo && (kp.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (UU => this.config._onCapture(UU.event, UU)))), this.config.ip && kp.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return to.apply(this, arguments)
          }().then((UU => {
            UU && this.register({
              [hU]: UU
            })
          })).catch(Zo), this
        }
        _isSharedExtension(UU) {
          const uU = UU;
          return PF(uU.name) && vF(uU.setup)
        }
        _enrollExtension(UU, uU) {
          var FU = this;
          this._isSharedExtension(UU) ? uU.push(fF((function*() {
            try {
              yield UU.setup(FU._getBrowserClientAdapter())
            } catch (FU) {
              kp.error(`Failed to set up extension "${UU.name}"`, FU);
              try {
                var uU;
                yield null === (uU = UU.dispose) || void 0 === uU ? void 0 : uU.call(UU)
              } catch (uU) {
                kp.error(`Failed to dispose extension "${UU.name}"`, uU)
              }
            }
          }))) : this._extensions.push(UU)
        }
        _enrollFeatureFlags() {
          var uU, FU, tU, aU = this;
          const gU = null !== (uU = null === (FU = this.config.__extensionClasses) || void 0 === FU ? void 0 : FU.featureFlags) && void 0 !== uU ? uU : null === (tU = UU.__defaultExtensionClasses) || void 0 === tU ? void 0 : tU.featureFlags;
          var pU, nU, NU;
          if (gU)
            if (this.featureFlags && this.featureFlags instanceof gU || (null === (pU = this._featureFlagsReloadingUnsubscribe) || void 0 === pU || pU.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new gU(this)), vF(this.featureFlags.onReloading) && vF(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const UU = this.featureFlags;
                fF((function*() {
                  try {
                    yield UU.setup(aU._getBrowserClientAdapter())
                  } catch (uU) {
                    kp.error("Failed to set up feature flags", uU);
                    const tU = aU._featureFlagsReloadingUnsubscribe;
                    aU._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == tU || tU()
                    } catch (UU) {
                      kp.error("Failed to unsubscribe feature flag reloading", UU)
                    }
                    try {
                      yield UU.dispose()
                    } catch (UU) {
                      kp.error("Failed to dispose feature flags", UU)
                    }
                  }
                }))()
              }
            } else null === (nU = (NU = this.featureFlags).initialize) || void 0 === nU || nU.call(NU)
        }
        _initExtensions(uU) {
          const FU = performance.now(),
            tU = Ca(Ca({}, UU.__defaultExtensionClasses), this.config.__extensionClasses),
            aU = [];
          var gU, pU, nU, NU, dU, AU, oU, WU;
          tU.exceptions && this._extensions.push(this.exceptions = null !== (gU = this.exceptions) && void 0 !== gU ? gU : new tU.exceptions(this)), tU.historyAutocapture && this._extensions.push(this.historyAutocapture = new tU.historyAutocapture(this)), tU.tracingHeaders && this._extensions.push(this.tracingHeaders = new tU.tracingHeaders(this)), tU.siteApps && this._extensions.push(this.siteApps = new tU.siteApps(this)), tU.sessionRecording && !uU && this._extensions.push(this.sessionRecording = new tU.sessionRecording(this)), this.config.disable_scroll_properties || aU.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), tU.autocapture && this._enrollExtension(this.autocapture = new tU.autocapture(this), aU), tU.surveys && this._enrollExtension(this.surveys = null !== (pU = this.surveys) && void 0 !== pU ? pU : new tU.surveys(this), aU), tU.logs && this._enrollExtension(this.logs = null !== (nU = this.logs) && void 0 !== nU ? nU : new tU.logs(this), aU), tU.metrics && this._extensions.push(this.metrics = null !== (NU = this.metrics) && void 0 !== NU ? NU : new tU.metrics(this)), tU.conversations && this._extensions.push(this.conversations = null !== (dU = this.conversations) && void 0 !== dU ? dU : new tU.conversations(this)), tU.productTours && this._extensions.push(this.productTours = new tU.productTours(this)), tU.heatmaps && this._extensions.push(this.heatmaps = new tU.heatmaps(this)), tU.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new tU.webVitalsAutocapture(this)), tU.exceptionObserver && this._extensions.push(this.exceptionObserver = new tU.exceptionObserver(this)), tU.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new tU.deadClicksAutocapture(this, PN)), tU.toolbar && this._extensions.push(this.toolbar = null !== (AU = this.toolbar) && void 0 !== AU ? AU : new tU.toolbar(this)), tU.experiments && this._extensions.push(this.experiments = null !== (oU = this.experiments) && void 0 !== oU ? oU : new tU.experiments(this)), tU.webMCP && this._extensions.push(this.webMCP = null !== (WU = this.webMCP) && void 0 !== WU ? WU : new tU.webMCP(this)), this._extensions.forEach((UU => {
            UU.initialize && aU.push((() => {
              var uU;
              null === (uU = UU.initialize) || void 0 === uU || uU.call(UU)
            }))
          })), aU.push((() => {
            if (this._pendingRemoteConfig) {
              const UU = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((uU => {
                var FU;
                return null === (FU = uU.onRemoteConfig) || void 0 === FU ? void 0 : FU.call(uU, UU)
              }))
            }
          })), this._processInitTaskQueue(aU, FU)
        }
        _processInitTaskQueue(UU, uU) {
          for (; UU.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - uU >= 30 && UU.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(UU, uU)
            }), 0));
            const FU = UU.shift();
            if (FU) try {
              FU()
            } catch (UU) {
              kp.error("Error initializing extension:", UU)
            }
          }
          const FU = Math.round(performance.now() - uU);
          this.register_for_session({
            [yu]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [cu]: FU
          }), this.config.__preview_deferred_init_extensions && kp.info(`PostHog extensions initialized (${FU}ms)`)
        }
        _onRemoteConfig(UU) {
          if (!Du || !Du.body) return kp.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(UU)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = UU), this._lastRemoteConfig = UU, this.compression = void 0, UU.ok) {
            var uU;
            const FU = UU.config;
            FU.supportedCompression && !this.config.disable_compression && (this.compression = WF(FU.supportedCompression, sd.GZipJS) ? sd.GZipJS : WF(FU.supportedCompression, sd.Base64) ? sd.Base64 : void 0), (null === (uU = FU.analytics) || void 0 === uU ? void 0 : uU.endpoint) && (this.analyticsDefaultEndpoint = FU.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : fu
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", UU), this._extensions.forEach((uU => {
            var FU;
            return null === (FU = uU.onRemoteConfig) || void 0 === FU ? void 0 : FU.call(uU, UU)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (UU) {
            kp.critical("`loaded` function failed", UU)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == UF ? void 0 : UF.hostname)) {
            const UU = UF.hostname,
              uU = this.config.internal_or_test_user_hostname;
            ("string" == typeof uU ? UU === uU : uU.test(UU)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new ld(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var UU;
          this.is_capturing() && this.config.request_batching && (null === (UU = this._requestQueue) || void 0 === UU || UU.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Mp(this.__request_queue, (UU => this._send_retriable_request(UU))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var UU, uU, FU, tU, aU, gU;
          this._isPageUnloading = !0, null === (UU = this.surveys) || void 0 === UU || null === (uU = UU.handlePageUnload) || void 0 === uU || uU.call(UU), null === (FU = this.metrics) || void 0 === FU || FU.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(Tu), null === (tU = this.logs) || void 0 === tU || tU.flushLogs("sendBeacon"), null === (aU = this._requestQueue) || void 0 === aU || aU.unload(), null === (gU = this._retryQueue) || void 0 === gU || gU.unload()) : this._shouldCapturePageleave() && this.capture(Tu, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(UU) {
          lA(this, UU)
        }
        _send_retriable_request(UU, uU) {
          this._retryQueue ? this._retryQueue.retriableRequest(UU, uU) : this._send_request(uU ? Ca(Ca({}, UU), {}, {
            transport: uU
          }) : UU)
        }
        _execute_array(UU) {
          So++;
          try {
            let uU;
            const FU = [],
              tU = [],
              aU = [];
            Mp(UU, (UU => {
              if (UU)
                if (uU = UU[0], CF(uU)) aU.push(UU);
                else if (vF(UU)) try {
                UU.call(this)
              } catch (uU) {
                kp.error("Error executing queued PostHog call", UU, uU)
              } else CF(UU) && "alias" === uU ? FU.push(UU) : CF(UU) && -1 !== uU.indexOf("capture") && vF(this[uU]) ? aU.push(UU) : tU.push(UU)
            }));
            const gU = function(UU, uU) {
              Mp(UU, (function(UU) {
                try {
                  if (CF(UU[0])) {
                    let FU = uU;
                    Xp(UU, (function(UU) {
                      FU = FU[UU[0]].apply(FU, UU.slice(1))
                    }))
                  } else uU[UU[0]].apply(uU, UU.slice(1))
                } catch (uU) {
                  kp.error("Error executing queued PostHog call", UU, uU)
                }
              }))
            };
            gU(FU, this), gU(tU, this), gU(aU, this)
          } finally {
            So--
          }
        }
        push(uU) {
          if (So > 0 && CF(uU) && PF(uU[0])) {
            const FU = UU.prototype[uU[0]];
            vF(FU) && FU.apply(this, uU.slice(1))
          } else this._execute_array([uU])
        }
        get _facebookClickIdChannel() {
          return {
            property: cU,
            persistenceKey: zU,
            cookieName: "_fbc",
            pattern: Ro,
            register: (UU, uU) => {
              var FU;
              return null === (FU = this.persistence) || void 0 === FU ? void 0 : FU.register({
                [zU]: {
                  value: UU,
                  delivered: uU
                }
              })
            },
            unregister: () => {
              var UU;
              return null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.unregister(zU)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: JU,
            persistenceKey: SU,
            cookieName: "_fbp",
            pattern: fo,
            register: (UU, uU) => {
              var FU;
              return null === (FU = this.persistence) || void 0 === FU ? void 0 : FU.register({
                [SU]: {
                  value: UU,
                  delivered: uU
                }
              })
            },
            unregister: () => {
              var UU;
              return null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.unregister(SU)
            }
          }
        }
        _getPersistedMetaIdentifier(UU) {
          var uU;
          const FU = null === (uU = this.persistence) || void 0 === uU ? void 0 : uU.get_property(UU.persistenceKey);
          return PF(FU) && UU.pattern.test(FU) ? {
            value: FU,
            delivered: !1
          } : iF(FU) && PF(FU.value) && UU.pattern.test(FU.value) ? {
            value: FU.value,
            delivered: !0 === FU.delivered
          } : void 0
        }
        _storeMetaIdentifier(UU, uU, FU) {
          return uU === (null == FU ? void 0 : FU.value) ? {
            value: uU,
            pending: !FU.delivered
          } : (UU.register(uU, !1), {
            value: uU,
            pending: !0
          })
        }
        _readMetaCookie(UU) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const uU = Vp(UU.cookieName);
          return PF(uU) && UU.pattern.test(uU) ? uU : void 0
        }
        _updateFacebookClickId(UU, uU, FU, tU) {
          if (!this.persistence) return;
          const aU = this._facebookClickIdChannel;
          this.persistence.refreshKey(aU.persistenceKey);
          const gU = this._getPersistedMetaIdentifier(aU);
          if (tU) return void aU.unregister();
          if (FU) return PF(uU) && Ro.test(uU) ? this._storeMetaIdentifier(aU, uU, gU) : void aU.unregister();
          const pU = PF(UU) && Xo.test(UU) ? UU : void 0,
            nU = this._readMetaCookie(aU);
          return nU && ((UU, uU, FU) => {
            const tU = UU.split(".");
            if (uU) return tU[3] === uU;
            if (!FU) return !0;
            const aU = FU.value.split(".");
            return tU[3] === aU[3] || Number(tU[2]) > Number(aU[2])
          })(nU, pU, gU) ? this._storeMetaIdentifier(aU, nU, gU) : pU ? (null == gU ? void 0 : gU.value.split(".")[3]) === pU ? {
            value: gU.value,
            pending: !gU.delivered
          } : this._storeMetaIdentifier(aU, `fb.1.${Date.now()}.${pU}`, gU) : gU ? {
            value: gU.value,
            pending: !gU.delivered
          } : void 0
        }
        _updateFacebookBrowserId(UU, uU, FU) {
          if (!this.persistence) return;
          const tU = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(tU.persistenceKey);
          const aU = this._getPersistedMetaIdentifier(tU);
          if (FU) return void tU.unregister();
          if (uU) return PF(UU) && fo.test(UU) ? this._storeMetaIdentifier(tU, UU, aU) : void tU.unregister();
          const gU = this._readMetaCookie(tU);
          return gU ? this._storeMetaIdentifier(tU, gU, aU) : aU ? {
            value: aU.value,
            pending: !aU.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(UU, uU) {
          if (!this.persistence) return;
          this.persistence.refreshKey(UU.persistenceKey);
          const FU = this._getPersistedMetaIdentifier(UU);
          (null == FU ? void 0 : FU.value) !== uU || FU.delivered || UU.register(uU, !0)
        }
        capture(UU, uU, FU) {
          var tU, aU;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void kp.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (GF(UU) || !PF(UU)) return void kp.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === UU && this._inCookielessMode()) return;
          const gU = !this.config.opt_out_useragent_filter && this._is_bot();
          if (gU && !this.config.__preview_capture_bot_pageviews) return;
          const pU = (null == FU ? void 0 : FU.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == pU ? void 0 : pU.isRateLimited) return void kp.critical("This capture call is ignored due to client rate limiting.");
          let nU;
          (null == uU ? void 0 : uU.$current_url) && !PF(null == uU ? void 0 : uU.$current_url) && (kp.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == uU || delete uU.$current_url), "$exception" !== UU || (null == FU ? void 0 : FU._originatedFromCaptureException) || kp.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (nU = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const NU = new Date,
            dU = (null == FU ? void 0 : FU.timestamp) || NU,
            AU = da(null == FU ? void 0 : FU.uuid, an);
          let oU = {
            uuid: AU,
            event: UU,
            properties: this.calculateEventProperties(UU, uU || {}, dU, AU)
          };
          "$pageview" === UU && this.config.__preview_capture_bot_pageviews && gU && (oU.event = "$bot_pageview", oU.properties.$browser_type = "bot"), pU && (oU.properties.$lib_rate_limit_remaining_tokens = pU.remainingTokens);
          const WU = "$feature_flag_called" === UU && !1 === oU.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == FU ? void 0 : FU.$set) && !WU && (oU.$set = null == FU ? void 0 : FU.$set);
          const KU = iF(null == uU ? void 0 : uU.$set) ? uU.$set : void 0,
            xU = CF(null == uU ? void 0 : uU.$unset) ? uU.$unset : [],
            LU = (null == FU ? void 0 : FU.$unset) || [],
            eU = UU => {
              var uU;
              const tU = !!(null == FU ? void 0 : FU.$set) && UU in FU.$set;
              return {
                hasProvided: tU || !!KU && UU in KU,
                provided: tU ? null == FU || null === (uU = FU.$set) || void 0 === uU ? void 0 : uU[UU] : null == KU ? void 0 : KU[UU],
                unset: -1 !== xU.indexOf(UU) || -1 !== LU.indexOf(UU)
              }
            },
            bU = eU(cU),
            qU = eU(JU),
            CU = [{
              channel: this._facebookClickIdChannel,
              hasProvided: bU.hasProvided,
              update: this._updateFacebookClickId(null == nU ? void 0 : nU.fbclid, bU.provided, bU.hasProvided, bU.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: qU.hasProvided,
              update: this._updateFacebookBrowserId(qU.provided, qU.hasProvided, qU.unset)
            }];
          for (const {
              channel: cU,
              hasProvided: JU,
              update: SU
            }
            of CU) SU && !0 === oU.properties.$process_person_profile && SU.pending && !JU && !WU && (oU.$set = Ca({
            [cU.property]: SU.value
          }, oU.$set));
          const vU = null == FU ? void 0 : FU.$unset;
          vU && (oU.$unset = vU);
          const iU = WU ? void 0 : this._calculate_set_once_properties(null == FU ? void 0 : FU.$set_once, UU !== mu, UU === Hu);
          if (iU && (oU.$set_once = iU), (null == FU ? void 0 : FU._noTruncate) || (sU = this.config.properties_string_max_length, oU = function(UU, uU) {
              const FU = new Set;
              return function UU(tU, aU) {
                if (tU !== Object(tU)) return uU ? uU(tU) : tU;
                if (FU.has(tU)) return;
                let gU;
                if (FU.add(tU), CF(tU)) gU = [], Mp(tU, (uU => {
                  gU.push(UU(uU))
                }));
                else {
                  const uU = {};
                  Xp(rF(tU) ? Tp(tU) : tU, ((tU, aU) => {
                    FU.has(tU) || (uU[aU] = UU(tU, aU))
                  })), gU = uU
                }
                return gU
              }(UU)
            }(oU, (UU => PF(UU) ? UU.slice(0, sU) : UU))), oU.timestamp = dU, GF(null == FU ? void 0 : FU.timestamp) || (oU.properties.$event_time_override_provided = !0, oU.properties.$event_time_override_system_time = NU), WU && (oU.properties = function(UU) {
              let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const FU = {},
                tU = uU => {
                  void 0 !== UU[uU] && (FU[uU] = UU[uU])
                };
              return eg.forEach(tU), uU.forEach(tU), FU
            }(oU.properties, Oo)), UU === zd || UU === Jd) {
            const FU = null == uU ? void 0 : uU[Sd],
              tU = null == uU ? void 0 : uU[Zd];
            qo({
              id: FU,
              current_iteration: tU
            }), oU.$set = Ca(Ca({}, oU.$set), {}, {
              [ao({
                id: FU,
                current_iteration: tU
              }, UU === Jd ? "responded" : "dismissed")]: !0
            })
          } else UU === cd && (oU.$set = Ca(Ca({}, oU.$set), {}, {
            [jd]: (new Date).toISOString()
          }));
          var sU;
          if (UU === kd) {
            const UU = null == uU ? void 0 : uU[Md];
            UU && (oU.$set = Ca(Ca({}, oU.$set), {}, {
              [`${Bd}/${UU}`]: (new Date).toISOString()
            }))
          }
          const GU = Ca(Ca({}, oU.properties.$set), oU.$set);
          if (sF(GU) || this.setPersonPropertiesForFlags(GU), !yF(this.config.before_send)) {
            const UU = this._runBeforeSend(oU);
            if (!UU) return;
            oU = UU, oU.uuid = da(oU.uuid, an)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Mo(UU) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const PU = CU.filter((UU => {
            let {
              channel: uU,
              update: FU
            } = UU;
            var tU, aU, gU;
            const pU = null !== (tU = null === (aU = oU.$set) || void 0 === aU ? void 0 : aU[uU.property]) && void 0 !== tU ? tU : iF(null === (gU = oU.properties) || void 0 === gU ? void 0 : gU.$set) ? oU.properties.$set[uU.property] : void 0;
            return (null == FU ? void 0 : FU.pending) && pU === FU.value
          }));
          this._internalEventEmitter.emit("eventCaptured", oU);
          const hU = null !== (tU = null == FU ? void 0 : FU._url) && void 0 !== tU ? tU : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            EU = "recordings" === (null == FU ? void 0 : FU._batchKey) || /\/s\/(?:\?|$)/.test(hU),
            yU = Ca(Ca(Ca({
              method: "POST",
              url: hU,
              data: oU,
              compression: "best-available",
              preferSyncCompression: null == FU ? void 0 : FU.send_instantly,
              timestampMode: EU ? "body" : "capture-body",
              batchKey: null == FU ? void 0 : FU._batchKey
            }, EU && (null === (aU = oU.properties) || void 0 === aU ? void 0 : aU.$session_id) ? {
              batchGroup: oU.properties.$session_id + (oU.properties.$window_id ? `-${oU.properties.$window_id}` : "")
            } : {}), (null == FU ? void 0 : FU.transport) ? {
              transport: FU.transport
            } : {}), PU.length ? {
              fireCallbackOnDrop: !0,
              callback: UU => {
                if (UU.statusCode >= 200 && 300 > UU.statusCode)
                  for (const {
                      channel: uU,
                      update: FU
                    }
                    of PU) this._markMetaIdentifierDelivered(uU, FU.value)
              }
            } : {});
          if (!this.config.request_batching || FU && !(null == FU ? void 0 : FU._batchKey) || (null == FU ? void 0 : FU.send_instantly)) {
            var zU;
            let UU;
            !yU.transport && !yU.callback && sF(null !== (zU = this.config.request_headers) && void 0 !== zU ? zU : {}) && this._isPageUnloading && (UU = "sendBeacon"), this._send_retriable_request(yU, UU)
          } else this._requestQueue.enqueue(yU);
          return oU
        }
        _addCaptureHook(UU) {
          return this.on("eventCaptured", (uU => UU(uU.event, uU)))
        }
        getExtension(UU) {
          var uU;
          return null === (uU = this._browserClientAdapter) || void 0 === uU ? void 0 : uU.getExtension(UU)
        }
        _getBrowserClientAdapter() {
          var UU;
          return null !== (UU = this._browserClientAdapter) && void 0 !== UU ? UU : this._browserClientAdapter = new zo(this)
        }
        _registerExtensionEventProperties(UU) {
          this._extensionEventPropertyProducers.push(UU);
          let uU = !0;
          return () => {
            if (!uU) return;
            uU = !1;
            const FU = this._extensionEventPropertyProducers.indexOf(UU); - 1 !== FU && this._extensionEventPropertyProducers.splice(FU, 1)
          }
        }
        _processCookieIdentityChange() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var uU, FU, tU;
          return !!(null === (uU = this.persistence) || void 0 === uU ? void 0 : uU.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (tU = this.sessionPersistence) || void 0 === tU || tU.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (FU = this.featureFlags) || void 0 === FU || FU.reset(), UU && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(UU, uU, FU, tU, gU) {
          if (FU = FU || new Date, !this.persistence || !this.sessionPersistence) return uU;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const pU = gU ? void 0 : this.persistence.remove_event_timer(UU);
          let nU = Ca({}, uU);
          if (nU.token = this.config.token, nU.$config_defaults = this.config.defaults, this._inCookielessMode() && (nU[Eu] = !0), "$snapshot" === UU) {
            const UU = Ca(Ca({}, this.persistence.properties()), this.sessionPersistence.properties());
            return nU.distinct_id = UU.distinct_id, (!PF(nU.distinct_id) && !cF(nU.distinct_id) || hF(nU.distinct_id)) && kp.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), nU
          }
          const NU = function(UU, uU, FU) {
            let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var gU, pU, nU, NU;
            if (!gF) return {};
            const dU = UU ? [...TN, ...uU || []] : [],
              [AU, oU] = Yt(gF),
              [WU, KU] = function(UU) {
                for (let uU = 0; ua.length > uU; uU++) {
                  const [FU, tU, aU] = ua[uU], gU = UU.match(FU);
                  if (gU) {
                    const uU = aU && UU.match(aU) || gU;
                    return [tU, (null == uU ? void 0 : uU[1]) || ""]
                  }
                }
                return ["", ""]
              }(gF),
              xU = function() {
                const UU = "u" > typeof navigator ? navigator : void 0;
                return (null == UU ? void 0 : UU.brave) ? {
                  brave: !0
                } : {}
              }(),
              LU = {};
            GF(FU) || (LU.detectGoogleSearchApp = FU);
            const eU = {},
              bU = null === (gU = navigator) || void 0 === gU || null === (gU = gU.userAgentData) || void 0 === gU ? void 0 : gU.platform,
              qU = null === (pU = navigator) || void 0 === pU ? void 0 : pU.maxTouchPoints,
              CU = null == wu || null === (nU = wu.screen) || void 0 === nU ? void 0 : nU.width,
              vU = null == wu || null === (NU = wu.screen) || void 0 === NU ? void 0 : NU.height,
              iU = null == wu ? void 0 : wu.devicePixelRatio;
            GF(bU) || (eU.userAgentDataPlatform = bU), GF(qU) || (eU.maxTouchPoints = qU), GF(CU) || (eU.screenWidth = CU), GF(vU) || (eU.screenHeight = vU), GF(iU) || (eU.devicePixelRatio = iU);
            const sU = Rp(Op({
              $os: AU,
              $os_version: oU,
              $browser: Tt(gF, navigator.vendor, xU, LU),
              $webview_app: WU,
              $webview_app_version: KU,
              $device: Vt(gF),
              $device_type: Dt(gF, eU),
              $timezone: IN(),
              $timezone_offset: nd()
            }), {
              $current_url: lN(tU ? oa(null == UF ? void 0 : UF.href) : null == UF ? void 0 : UF.href, dU, mN),
              $host: null == UF ? void 0 : UF.host,
              $pathname: null == UF ? void 0 : UF.pathname,
              $raw_user_agent: gF.length > 1e3 ? gF.substring(0, 997) + "..." : gF,
              $browser_version: mt(gF, navigator.vendor, xU, LU),
              $browser_language: Ud(),
              $browser_language_prefix: ud(),
              $screen_height: null == wu ? void 0 : wu.screen.height,
              $screen_width: null == wu ? void 0 : wu.screen.width,
              $viewport_height: null == wu ? void 0 : wu.innerHeight,
              $viewport_width: null == wu ? void 0 : wu.innerWidth,
              $lib: aU.LIB_NAME,
              $lib_version: aU.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return aU.SDK_DIST_CHANNEL && (sU.$sdk_dist_channel = aU.SDK_DIST_CHANNEL), sU
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: UU,
              windowId: uU
            } = this.sessionManager.checkAndGetSessionAndWindowId(gU, FU.getTime(), !0);
            nU.$session_id = UU, nU.$window_id = uU
          }
          this.sessionPropsManager && Rp(nU, this.sessionPropsManager.getSessionProps());
          try {
            var dU;
            if (this.sessionRecording) {
              const uU = this.sessionRecording.sdkDebugProperties,
                FU = !this._replayDebugPropertiesPaused && Mo(UU);
              for (const UU in uU)(FU || WF(ko, UU)) && (nU[UU] = uU[UU])
            }
            nU.$sdk_debug_retry_queue_size = null === (dU = this._retryQueue) || void 0 === dU ? void 0 : dU.length
          } catch (UU) {
            nU.$sdk_debug_error_capturing_properties = String(UU)
          }
          let AU;
          if (this.requestRouter.region === Wo && (nU.$lib_custom_api_host = this.config.api_host), AU = "$pageview" !== UU || gU ? "$pageleave" !== UU || gU ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(FU) : this.pageViewManager.doPageView(FU, tU), nU = Rp(nU, AU), "$pageview" === UU && Du && (nU.title = Du.title), !GF(pU)) {
            const UU = FU.getTime() - pU;
            nU.$duration = parseFloat((UU / 1e3).toFixed(3))
          }
          gF && this.config.opt_out_useragent_filter && (nU.$browser_type = this._is_bot() ? "bot" : "browser");
          const oU = this.persistence.properties(),
            WU = this.sessionPersistence.properties(),
            KU = nU.$groups,
            xU = oU.$groups;
          iF(KU) && !sF(KU) && (nU.$groups = Ca(Ca({}, iF(xU) ? xU : {}), KU)), Xp(["$referrer", "$referring_domain"], (UU => {
            UU in oU && delete WU[UU]
          }));
          const LU = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const aU of this._extensionEventPropertyProducers.slice()) try {
              Rp(LU, aU())
            } catch (UU) {
              kp.error("Failed to produce browser extension event properties", UU)
            }
          nU = Rp({}, NU, oU, WU, Ca(Ca({}, LU), nU)), nU.$is_identified = this._isIdentified(), CF(this.config.property_denylist) ? Xp(this.config.property_denylist, (function(UU) {
            delete nU[UU]
          })) : kp.error(Io + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const eU = this.config.sanitize_properties;
          eU && (kp.error(ro), nU = eU(nU, UU));
          const bU = this._hasPersonProcessing();
          return nU.$process_person_profile = bU, bU && !gU && this._requirePersonProcessing("_calculate_event_properties"), nU
        }
        _calculate_set_once_properties(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var tU;
          if (!this.persistence || !this._hasPersonProcessing()) return UU;
          if (this._personProcessingSetOncePropertiesSent && !FU) return UU;
          const aU = this.persistence.get_initial_props(),
            gU = null === (tU = this.sessionPropsManager) || void 0 === tU ? void 0 : tU.getSetOnceProps();
          let pU = Rp({}, aU, gU || {}, UU || {});
          const nU = this.config.sanitize_properties;
          return nU && (kp.error(ro), pU = nU(pU, "$set_once")), uU && (this._personProcessingSetOncePropertiesSent = !0), sF(pU) ? void 0 : pU
        }
        register(UU, uU) {
          var FU;
          null === (FU = this.persistence) || void 0 === FU || FU.register(UU, uU)
        }
        register_once(UU, uU, FU) {
          var tU;
          null === (tU = this.persistence) || void 0 === tU || tU.register_once(UU, uU, FU)
        }
        register_for_session(UU) {
          var uU, FU;
          null === (uU = this.persistence) || void 0 === uU || uU.syncCookieProperties(), this._processCookieIdentityChange(), null === (FU = this.sessionPersistence) || void 0 === FU || FU.register(UU), Object.keys(UU).forEach((UU => this._sessionRegisteredPropKeys.add(UU))), this._persistSessionRegisteredPropKeys()
        }
        unregister(UU) {
          var uU;
          null === (uU = this.persistence) || void 0 === uU || uU.unregister(UU)
        }
        unregister_for_session(UU) {
          var uU;
          null === (uU = this.sessionPersistence) || void 0 === uU || uU.unregister(UU), this._sessionRegisteredPropKeys.delete(UU), this._persistSessionRegisteredPropKeys()
        }
        _register_single(UU, uU) {
          this.register({
            [UU]: uU
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((UU => {
            var uU;
            null === (uU = this.sessionPersistence) || void 0 === uU || uU.unregister(UU)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var UU;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (UU = this.sessionPersistence) || void 0 === UU ? void 0 : UU._disabled) || !yn._is_supported()) return void yn._remove(this._sessionRegisteredPropertiesStorageKey);
          const uU = [];
          this._sessionRegisteredPropKeys.forEach((UU => uU.push(UU))), uU.length > 0 ? yn._set(this._sessionRegisteredPropertiesStorageKey, uU) : yn._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(UU, uU) {
          var FU;
          return null === (FU = this.featureFlags) || void 0 === FU ? void 0 : FU.getFeatureFlag(UU, uU)
        }
        getFeatureFlagPayload(UU) {
          var uU;
          return null === (uU = this.featureFlags) || void 0 === uU ? void 0 : uU.getFeatureFlagPayload(UU)
        }
        getFeatureFlagResult(UU, uU) {
          var FU;
          return null === (FU = this.featureFlags) || void 0 === FU ? void 0 : FU.getFeatureFlagResult(UU, uU)
        }
        getAllFeatureFlags() {
          var UU, uU;
          return null !== (UU = null === (uU = this.featureFlags) || void 0 === uU ? void 0 : uU.getAllFeatureFlags()) && void 0 !== UU ? UU : []
        }
        isFeatureEnabled(UU, uU) {
          var FU, tU;
          return null !== (FU = null === (tU = this.featureFlags) || void 0 === tU ? void 0 : tU.isFeatureEnabled(UU, uU)) && void 0 !== FU ? FU : null == uU ? void 0 : uU.defaultValue
        }
        reloadFeatureFlags() {
          var UU;
          null === (UU = this.featureFlags) || void 0 === UU || UU.reloadFeatureFlags()
        }
        updateFlags(UU, uU, FU) {
          var tU;
          null === (tU = this.featureFlags) || void 0 === tU || tU.updateFlags(UU, uU, FU)
        }
        updateEarlyAccessFeatureEnrollment(UU, uU, FU) {
          var tU;
          null === (tU = this.featureFlags) || void 0 === tU || tU.updateEarlyAccessFeatureEnrollment(UU, uU, FU)
        }
        getEarlyAccessFeatures(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 ? arguments[2] : void 0;
          var tU;
          return null === (tU = this.featureFlags) || void 0 === tU ? void 0 : tU.getEarlyAccessFeatures(UU, uU, FU)
        }
        on(UU, uU) {
          return this._internalEventEmitter.on(UU, uU)
        }
        onFeatureFlags(UU) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(UU) : (UU([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(UU) {
          return this.surveys ? this.surveys.onSurveysLoaded(UU) : (UU([], {
            isLoaded: !1,
            error: Qo
          }), () => {})
        }
        onSessionId(UU) {
          var uU, FU;
          return null !== (uU = null === (FU = this.sessionManager) || void 0 === FU ? void 0 : FU.onSessionId(UU)) && void 0 !== uU ? uU : () => {}
        }
        getSurveys(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(UU, uU) : UU([], {
            isLoaded: !1,
            error: Qo
          })
        }
        getActiveMatchingSurveys(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(UU, uU) : UU([], {
            isLoaded: !1,
            error: Qo
          })
        }
        onActiveMatchingSurveysChanged(UU) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(UU) : (UU([], {
            isLoaded: !1,
            error: Qo
          }), () => {})
        }
        renderSurvey(UU, uU) {
          var FU;
          null === (FU = this.surveys) || void 0 === FU || FU.renderSurvey(UU, uU)
        }
        displaySurvey(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vo;
          var FU;
          null === (FU = this.surveys) || void 0 === FU || FU.displaySurvey(UU, uU)
        }
        cancelPendingSurvey(UU) {
          var uU;
          null === (uU = this.surveys) || void 0 === uU || uU.cancelPendingSurvey(UU)
        }
        canRenderSurvey(UU) {
          var uU, FU;
          return null !== (uU = null === (FU = this.surveys) || void 0 === FU ? void 0 : FU.canRenderSurvey(UU)) && void 0 !== uU ? uU : {
            visible: !1,
            disabledReason: Qo
          }
        }
        canRenderSurveyAsync(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var FU, tU;
          return null !== (FU = null === (tU = this.surveys) || void 0 === tU ? void 0 : tU.canRenderSurveyAsync(UU, uU)) && void 0 !== FU ? FU : Promise.resolve({
            visible: !1,
            disabledReason: Qo
          })
        }
        _validateIdentifyId(UU) {
          return !UU || hF(UU) ? (kp.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === UU ? (kp.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(UU.toLowerCase()) && !["undefined", "null"].includes(UU.toLowerCase()) || (kp.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(UU, uU, FU) {
          if (!this.__loaded || !this.persistence) return kp.uninitializedWarning("posthog.identify");
          if (cF(UU) && (UU = UU.toString(), kp.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(UU)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const tU = this.get_distinct_id(),
            aU = this.persistence.syncCookieProperties() && this.get_distinct_id() !== tU,
            gU = this._processCookieIdentityChange(!1),
            pU = this.persistence._beginCookieSyncSuppression();
          let nU = !1;
          try {
            const tU = this.get_distinct_id();
            this.register({
              $user_id: UU
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: tU
            }, ""), UU !== tU && UU !== this.get_property("__alias") && (this.unregister(EU), this.register({
              distinct_id: UU
            }));
            const pU = (this.persistence.get_property("$user_state") || "anonymous") === Xu,
              dU = UU !== tU,
              AU = !dU && pU;
            if (dU && pU) {
              var NU;
              const aU = this.config.reuseAnonymousId ? {
                distinct_id: UU
              } : {
                distinct_id: UU,
                $anon_distinct_id: tU
              };
              this.persistence.set_property(qu, Ru), this.setPersonPropertiesForFlags({
                $set: uU || {},
                $set_once: FU || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", aU, {
                $set: uU || {},
                $set_once: FU || {}
              }) && (this._cachedPersonProperties = oo(UU, uU, FU)), null === (NU = this.featureFlags) || void 0 === NU || NU.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : tU)
            } else if (AU) {
              this.persistence.set_property(qu, Ru);
              const tU = uU || {},
                aU = FU || {};
              this.setPersonPropertiesForFlags({
                $set: tU,
                $set_once: aU
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: tU,
                $set_once: aU
              }) && (this._cachedPersonProperties = oo(UU, uU, FU))
            } else(uU || FU) && this.setPersonProperties(uU, FU);
            dU || aU || gU ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(eU)) : AU && (uU || FU) && this.reloadFeatureFlags(), nU = !0
          } finally {
            pU && this.persistence._endCookieSyncSuppression(nU)
          }
        }
        setPersonProperties(UU, uU) {
          if (!UU && !uU) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const FU = oo(this.get_distinct_id(), UU, uU);
          this._cachedPersonProperties !== FU ? (this.setPersonPropertiesForFlags({
            $set: UU || {},
            $set_once: uU || {}
          }, !0), this.capture("$set", {
            $set: UU || {},
            $set_once: uU || {}
          }) && (this._cachedPersonProperties = FU)) : kp.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(UU) {
          var uU;
          const FU = (CF(UU) ? UU : [UU]).filter((UU => PF(UU) && UU.length > 0));
          0 !== FU.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (uU = this.featureFlags) || void 0 === uU || uU.unsetPersonPropertiesForFlags(FU, !0), this.capture("$set", {
            $unset: FU
          }), this._cachedPersonProperties = null)
        }
        group(UU, uU, FU) {
          var tU;
          if (!UU || !uU) return void kp.error("posthog.group requires a group type and group key");
          null === (tU = this.persistence) || void 0 === tU || tU.syncCookieProperties(), this._processCookieIdentityChange();
          const aU = this.getGroups(),
            gU = aU[UU] !== uU;
          if (gU && this.resetGroupPropertiesForFlags(UU), this.register({
              $groups: Ca(Ca({}, aU), {}, {
                [UU]: uU
              })
            }), (gU || FU) && this._hasPersonProcessing()) {
            const tU = {
              $group_type: UU,
              $group_key: uU
            };
            FU && (tU.$group_set = FU), this.capture(mu, tU)
          }
          FU && this.setGroupPropertiesForFlags({
            [UU]: FU
          }), gU && !FU && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var FU;
          null === (FU = this.featureFlags) || void 0 === FU || FU.setPersonPropertiesForFlags(UU, uU)
        }
        resetPersonPropertiesForFlags() {
          let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var uU;
          null === (uU = this.featureFlags) || void 0 === uU || uU.resetPersonPropertiesForFlags(UU)
        }
        setGroupPropertiesForFlags(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var FU;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (FU = this.featureFlags) || void 0 === FU || FU.setGroupPropertiesForFlags(UU, uU))
        }
        resetGroupPropertiesForFlags(UU) {
          var uU;
          null === (uU = this.featureFlags) || void 0 === uU || uU.resetGroupPropertiesForFlags(UU)
        }
        reset(UU) {
          const uU = JF(UU) ? UU : null == UU ? void 0 : UU.resetDeviceID,
            FU = JF(UU) || null == UU ? void 0 : UU.bootstrap;
          this._reset(uU, !1, FU)
        }
        _reset(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FU = arguments.length > 2 ? arguments[2] : void 0;
          var tU, aU, gU, pU, nU, NU;
          if (kp.info("reset"), !this.__loaded) return kp.uninitializedWarning("posthog.reset");
          const dU = null == FU ? void 0 : FU.sessionID;
          this.config.bootstrap = FU || (null === (tU = this._originalUserConfig) || void 0 === tU ? void 0 : tU.bootstrap) || {}, null === (aU = this.featureFlags) || void 0 === aU || null === (gU = aU.updateConfig) || void 0 === gU || gU.call(aU, this.config, this._shouldDisableFlags());
          const AU = this.get_property(PU),
            oU = this.get_property(hU),
            WU = this.get_property(lU);
          null === (pU = this.sessionRecording) || void 0 === pU || pU.flushBeforeIdentityReset();
          const KU = this.is_capturing();
          uU || this.consent.reset(), uU || !KU || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const xU = null === (nU = this.persistence) || void 0 === nU || null === (NU = nU._beginCookieSyncSuppression) || void 0 === NU ? void 0 : NU.call(nU),
            LU = this._isConsentTransition;
          this._isConsentTransition = LU || uU;
          let eU = !1;
          try {
            var bU, qU, CU, vU, iU, sU, GU, EU, yU, cU, zU, JU, SU;
            if (null === (bU = this.persistence) || void 0 === bU || bU.clear(), null === (qU = this.sessionPersistence) || void 0 === qU || qU.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), GF(WU) || null === (cU = this.persistence) || void 0 === cU || cU.register({
                $session_recording_remote_config: WU
              }), null === (CU = this.surveys) || void 0 === CU || CU.reset(), null === (vU = this.featureFlags) || void 0 === vU || vU.reset(), null === (iU = this.conversations) || void 0 === iU || iU.reset(), null === (sU = this.logs) || void 0 === sU || sU.reset(), null === (GU = this.metrics) || void 0 === GU || GU.reset(), null === (EU = this.persistence) || void 0 === EU || EU.set_property("$user_state", "anonymous"), null === (yU = this.sessionManager) || void 0 === yU || yU.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: hu,
              $device_id: null
            }, "");
            else {
              const uU = this.config.get_device_id(an());
              this.register_once({
                distinct_id: uU,
                $device_id: UU ? uU : AU
              }, ""), UU || GF(oU) || this.register({
                [hU]: oU
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), FU && (FU.distinctID && !this._inCookielessMode() && (null === (SU = this.persistence) || void 0 === SU || SU.set_property("$user_state", FU.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: FU.distinctID
              })), null === (zU = this.featureFlags) || void 0 === zU || zU.initialize(), !yF(dU) && !(null === (JU = this.sessionManager) || void 0 === JU ? void 0 : JU.setBootstrapSessionId(dU, !0)))) {
              const UU = Ca({}, FU);
              delete UU.sessionID, this.config.bootstrap = UU
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, eU = !0
          } finally {
            var ZU, jU;
            this._isConsentTransition = LU, xU && (null === (ZU = this.persistence) || void 0 === ZU || null === (jU = ZU._endCookieSyncSuppression) || void 0 === jU || jU.call(ZU, eU))
          }
          this.reloadFeatureFlags()
        }
        shutdown(UU) {
          var uU = this;
          return fF((function*() {
            if (!uU.__loaded) return void kp.uninitializedWarning("posthog.shutdown");
            uU._isShutdown = !0, clearTimeout(uU._extensionInitTimeout), uU._extensionInitTimeout = void 0;
            const UU = uU._featureFlagsReloadingUnsubscribe;
            uU._featureFlagsReloadingUnsubscribe = void 0;
            for (const FU of [() => {
                var UU;
                return null === (UU = uU.sessionRecording) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = uU.logs) || void 0 === UU ? void 0 : UU.flushLogs("sendBeacon")
              }, () => {
                var UU;
                return null === (UU = uU.metrics) || void 0 === UU ? void 0 : UU.flush("sendBeacon")
              }, () => {
                var UU;
                return null === (UU = uU.metrics) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = uU.logs) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = uU.surveys) || void 0 === UU ? void 0 : UU.dispose()
              }, () => {
                var UU;
                return null === (UU = uU.autocapture) || void 0 === UU ? void 0 : UU.dispose()
              }, () => null == UU ? void 0 : UU(), () => {
                var UU;
                return null === (UU = uU._requestQueue) || void 0 === UU ? void 0 : UU.unload()
              }, () => {
                var UU;
                return null === (UU = uU._retryQueue) || void 0 === UU ? void 0 : UU.unload()
              }, () => {
                var UU;
                return null === (UU = uU.featureFlags) || void 0 === UU ? void 0 : UU.destroy()
              }, () => {
                var UU;
                return null === (UU = uU.persistence) || void 0 === UU ? void 0 : UU.destroy()
              }, () => {
                var UU;
                return null === (UU = uU.sessionPersistence) || void 0 === UU ? void 0 : UU.destroy()
              }]) try {
              const UU = FU();
              UU && vF(UU.then) && UU.then(void 0, (UU => {
                kp.error("Error during shutdown", UU)
              }))
            } catch (UU) {
              kp.error("Error during shutdown", UU)
            }
          }))()
        }
        setIdentity(UU, uU) {
          var FU;
          delete this.config.identity_claims, this.config.identity_distinct_id = UU, this.config.identity_hash = uU, this.alias(UU), null === (FU = this.conversations) || void 0 === FU || FU._onIdentityChanged()
        }
        clearIdentity() {
          var UU;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (UU = this.conversations) || void 0 === UU || UU._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var UU, uU;
          return null !== (UU = null === (uU = this.sessionManager) || void 0 === uU ? void 0 : uU.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== UU ? UU : ""
        }
        get_session_replay_url(UU) {
          if (!this.sessionManager) return "";
          const {
            sessionId: uU,
            sessionStartTimestamp: FU
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let tU = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${uU}`);
          if ((null == UU ? void 0 : UU.withTimestamp) && FU) {
            var aU;
            const uU = null !== (aU = UU.timestampLookBack) && void 0 !== aU ? aU : 10;
            if (!FU) return tU;
            tU += `?t=${Math.max(Math.floor(((new Date).getTime()-FU)/1e3)-uU,0)}`
          }
          return tU
        }
        alias(UU, uU) {
          return UU === this.get_property("$people_distinct_id") ? (kp.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (GF(uU) && (uU = this.get_distinct_id()), UU !== uU ? (this._register_single(EU, UU), this.capture("$create_alias", {
            alias: UU,
            distinct_id: uU
          })) : (kp.warn("alias matches current distinct_id - skipping api call."), this.identify(UU), -1)) : void 0
        }
        set_config(UU) {
          const uU = Ca({}, this.config);
          if (iF(UU)) {
            var FU, tU, aU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU;
            Rp(this.config, Yo(UU));
            const iU = this._is_persistence_disabled();
            if (this.persistence) {
              const UU = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var bU, qU;
              if (UU && this.sessionPersistence !== this.persistence && (null === (bU = this.sessionPersistence) || void 0 === bU || bU.remove(), null === (qU = this.sessionPersistence) || void 0 === qU || qU.destroy()), this.persistence.update_config(this.config, uU, iU), UU) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new vd(Ca(Ca({}, this.config), {}, {
                persistence: "sessionStorage"
              }), iU, !1);
              else {
                var CU;
                null === (CU = this.sessionPersistence) || void 0 === CU || CU.update_config(Ca(Ca({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Ca(Ca({}, uU), {}, {
                  persistence: "sessionStorage"
                }), iU)
              }
            }
            const sU = this._checkLocalStorageForDebug(this.config.debug);
            var vU;
            JF(sU) && (this.config.debug = sU), JF(this.config.debug) && (this.config.debug ? (gU.DEBUG = !0, Wn._is_supported() && Wn._set("ph_debug", !0), kp.info("set_config", {
              config: UU,
              oldConfig: uU,
              newConfig: Ca({}, this.config)
            })) : (gU.DEBUG = !1, Wn._is_supported() && Wn._remove("ph_debug"))), null === (FU = this.featureFlags) || void 0 === FU || null === (tU = FU.updateConfig) || void 0 === tU || tU.call(FU, this.config, this._shouldDisableFlags()), null === (aU = this.exceptionObserver) || void 0 === aU || aU.onConfigChange(), null === (pU = this.exceptions) || void 0 === pU || pU.onConfigChange(), null === (nU = this.metrics) || void 0 === nU || nU.onConfigChange(), null === (NU = this.webMCP) || void 0 === NU || NU.startIfEnabled(), null === (dU = this.sessionRecording) || void 0 === dU || dU.startIfEnabledOrStop(), null === (AU = this.tracingHeaders) || void 0 === AU || AU.startIfEnabledOrStop(), null === (oU = this.autocapture) || void 0 === oU || oU.startIfEnabled(), null === (WU = this.heatmaps) || void 0 === WU || WU.startIfEnabled(), ("capture_pageview" in UU || "disable_capture_url_hashes" in UU) && (null === (vU = this.historyAutocapture) || void 0 === vU || vU.startIfEnabledOrStop()), null === (KU = this.exceptionObserver) || void 0 === KU || KU.startIfEnabledOrStop(), null === (xU = this.deadClicksAutocapture) || void 0 === xU || xU.startIfEnabledOrStop(), null === (LU = this.surveys) || void 0 === LU || LU.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (eU = this.externalIntegrations) || void 0 === eU || eU.startIfEnabledOrStop(), !uU.segment && this.config.segment && this.persistence && yN(this, Zo, !1)
          }
        }
        _overrideSDKInfo(UU, uU) {
          gU.LIB_NAME = UU, gU.LIB_VERSION = uU
        }
        startSessionRecording(UU) {
          const uU = !0 === UU,
            FU = {
              sampling: uU || !!(null == UU ? void 0 : UU.sampling),
              linked_flag: uU || !!(null == UU ? void 0 : UU.linked_flag),
              url_trigger: uU || !!(null == UU ? void 0 : UU.url_trigger),
              event_trigger: uU || !!(null == UU ? void 0 : UU.event_trigger)
            };
          var tU, aU, gU, pU, nU;
          Object.values(FU).some(Boolean) && (null === (tU = this.sessionManager) || void 0 === tU || tU.checkAndGetSessionAndWindowId(), FU.sampling && (null === (aU = this.sessionRecording) || void 0 === aU || aU.overrideSampling()), FU.linked_flag && (null === (gU = this.sessionRecording) || void 0 === gU || gU.overrideLinkedFlag()), FU.url_trigger && (null === (pU = this.sessionRecording) || void 0 === pU || pU.overrideTrigger("url")), FU.event_trigger && (null === (nU = this.sessionRecording) || void 0 === nU || nU.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var UU;
          return !!(null === (UU = this.sessionRecording) || void 0 === UU ? void 0 : UU.started)
        }
        captureException(UU, uU) {
          try {
            if (!this.exceptions) return;
            const FU = this.exceptions.buildProperties(UU, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Ca(Ca({}, FU), uU))
          } catch (UU) {
            return
          }
        }
        addExceptionStep(UU, uU) {
          var FU;
          null === (FU = this.exceptions) || void 0 === FU || FU.addExceptionStep(UU, uU)
        }
        captureLog(UU) {
          var uU;
          null === (uU = this.logs) || void 0 === uU || uU.captureLog(UU)
        }
        get logger() {
          var uU, FU;
          return null !== (uU = null === (FU = this.logs) || void 0 === FU ? void 0 : FU.logger) && void 0 !== uU ? uU : UU._noopLogger
        }
        startExceptionAutocapture(UU) {
          this.set_config({
            capture_exceptions: null == UU || UU
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(UU) {
          var uU, FU;
          return null !== (uU = null === (FU = this.toolbar) || void 0 === FU ? void 0 : FU.loadToolbar(UU)) && void 0 !== uU && uU
        }
        get_property(UU) {
          var uU;
          return null === (uU = this.persistence) || void 0 === uU ? void 0 : uU.props[UU]
        }
        getSessionProperty(UU) {
          var uU;
          return null === (uU = this.sessionPersistence) || void 0 === uU ? void 0 : uU.props[UU]
        }
        toString() {
          var UU;
          let uU = null !== (UU = this.config.name) && void 0 !== UU ? UU : To;
          return uU !== To && (uU = "posthog." + uU), uU
        }
        _isIdentified() {
          var UU, uU;
          return "identified" === (null === (UU = this.persistence) || void 0 === UU ? void 0 : UU.get_property("$user_state")) || "identified" === (null === (uU = this.sessionPersistence) || void 0 === uU ? void 0 : uU.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var UU, uU;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && sF(this.getGroups()) && !(null === (UU = this.persistence) || void 0 === UU || null === (UU = UU.props) || void 0 === UU ? void 0 : UU.__alias) && !(null === (uU = this.persistence) || void 0 === uU || null === (uU = uU.props) || void 0 === uU ? void 0 : uU.$epp))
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
        _requirePersonProcessing(UU) {
          return "never" === this.config.person_profiles ? (kp.error(UU + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Pu, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const UU = this.consent.isOptedOut();
          return this.config.disable_persistence || UU && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var UU, uU;
          const FU = this._is_persistence_disabled();
          var tU, aU, gU;
          return this.is_capturing() || null === (tU = this.logs) || void 0 === tU || tU._onOptOut(), (null === (UU = this.persistence) || void 0 === UU ? void 0 : UU._disabled) !== FU && (null === (aU = this.persistence) || void 0 === aU || aU.set_disabled(FU)), (null === (uU = this.sessionPersistence) || void 0 === uU ? void 0 : uU._disabled) !== FU && (null === (gU = this.sessionPersistence) || void 0 === gU || gU.set_disabled(FU)), this._persistSessionRegisteredPropKeys(), FU
        }
        opt_in_capturing(uU) {
          var FU;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var tU, aU, gU, pU, nU, NU;
              null === (tU = this.sessionRecording) || void 0 === tU || tU.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (aU = this.sessionManager) || void 0 === aU || aU.destroy(), null === (gU = this.pageViewManager) || void 0 === gU || gU.destroy(), this.sessionManager = new uo(this), this.pageViewManager = new SN(this), this.persistence && (this.sessionPropsManager = new YA(this, this.sessionManager, this.persistence));
              const uU = null !== (pU = null === (nU = this.config.__extensionClasses) || void 0 === nU ? void 0 : nU.sessionRecording) && void 0 !== pU ? pU : null === (NU = UU.__defaultExtensionClasses) || void 0 === NU ? void 0 : NU.sessionRecording;
              var dU, AU;
              uU && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new uU(this)), this._lastRemoteConfig && (null === (dU = this.sessionRecording) || void 0 === dU || null === (AU = dU.onRemoteConfig) || void 0 === AU || AU.call(dU, this._lastRemoteConfig)))
            }
            var oU, WU;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (FU = this.sessionRecording) || void 0 === FU || FU.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (oU = this.surveys) || void 0 === oU || oU.loadIfEnabled()), (GF(null == uU ? void 0 : uU.captureEventName) || (null == uU ? void 0 : uU.captureEventName)) && this.capture(null !== (WU = null == uU ? void 0 : uU.captureEventName) && void 0 !== WU ? WU : "$opt_in", null == uU ? void 0 : uU.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else kp.warn(jo)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : kp.warn(jo)
        }
        _enterCookielessMode() {
          var UU, uU;
          const FU = this.sessionRecording;
          null == FU || FU.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: hu,
            $device_id: null
          }), this._removeExtension(FU), this.sessionRecording = void 0, null === (UU = this.sessionManager) || void 0 === UU || UU.destroy(), null === (uU = this.pageViewManager) || void 0 === uU || uU.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const UU = this.consent.consent;
          return 1 === UU ? "granted" : 0 === UU ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Vu ? Fo(Vu, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Du && ("visible" === Du.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Ou, {
            title: Du.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Du.removeEventListener(iU, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), wp(Du, iU, this._visibilityStateListener)))
        }
        debug(UU) {
          !1 === UU ? (null == wu || wu.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == wu || wu.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const UU = this._originalUserConfig || {};
          return "advanced_disable_flags" in UU ? !!UU.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (kp.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(UU, uU, FU, tU, aU) {
            const gU = uU in UU && !yF(UU[uU]),
              pU = FU in UU && !yF(UU[FU]);
            return gU ? UU[uU] : !!pU && (aU && aU.warn(`Config field '${FU}' is deprecated. Please use '${uU}' instead. The old field will be removed in a future major version.`), UU[FU])
          }(UU, "advanced_disable_flags", "advanced_disable_decide", 0, kp)
        }
        _runBeforeSend(UU) {
          var uU;
          if (yF(this.config.before_send)) return UU;
          const FU = Object.keys(null !== (uU = UU.properties) && void 0 !== uU ? uU : {}).filter(ZF),
            tU = CF(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let aU = UU;
          for (const gU of tU) try {
            if (aU = gU(aU), yF(aU)) {
              const uU = `Event '${UU.event}' was rejected in beforeSend function`;
              return SF(UU.event) ? kp.warn(`${uU}. This can cause unexpected behavior.`) : kp.info(uU), null
            }
            aU.properties && !sF(aU.properties) || kp.warn(`Event '${UU.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (uU) {
            return kp.error(`Error in beforeSend function for event '${UU.event}':`, uU), null
          }
          for (const gU of FU)
            if (aU.properties && yF(aU.properties[gU])) return kp.warn(`Event '${UU.event}' had its '${gU}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return aU
        }
        getPageViewId() {
          var UU;
          return null === (UU = this.pageViewManager._currentPageview) || void 0 === UU ? void 0 : UU.pageViewId
        }
        captureTraceFeedback(UU, uU) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(UU),
            $ai_feedback_text: uU
          })
        }
        captureTraceMetric(UU, uU, FU) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(UU),
            $ai_metric_name: uU,
            $ai_metric_value: String(FU)
          })
        }
        _checkLocalStorageForDebug(UU) {
          const uU = JF(UU) && !UU,
            FU = Wn._is_supported() && "true" === Wn._get("ph_debug");
          return !uU && (!!FU || UU)
        }
      };
    Do.__defaultExtensionClasses = {}, Do._noopLogger = (() => {
        const UU = () => {};
        return {
          trace: UU,
          debug: UU,
          info: UU,
          warn: UU,
          error: UU,
          fatal: UU
        }
      })(),
      function(UU, uU) {
        for (let FU = 0; uU.length > FU; FU++) UU.prototype[uU[FU]] = lp(UU.prototype[uU[FU]])
      }(Do, ["identify"]);
    var UW = class {
      constructor(UU) {
        this.disabled = !1 === UU;
        const uU = iF(UU) ? UU : {};
        this.thresholdPx = uU.threshold_px || 30, this.timeoutMs = uU.timeout_ms || 1e3, this.clickCount = uU.click_count || 3, this.clicks = []
      }
      isRageClick(UU, uU, FU) {
        if (this.disabled) return !1;
        const tU = this.clicks[this.clicks.length - 1];
        if (tU && Math.abs(UU - tU.x) + Math.abs(uU - tU.y) < this.thresholdPx && this.timeoutMs > FU - tU.timestamp) {
          if (this.clicks.push({
              x: UU,
              y: uU,
              timestamp: FU
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: UU,
          y: uU,
          timestamp: FU
        }];
        return !1
      }
    };
    const uW = "$copy_autocapture",
      FW = Bp("[AutoCapture]");

    function tW(UU, uU) {
      return uU.length > UU ? uU.slice(0, UU) + "..." : uU
    }

    function aW(UU) {
      if (UU.previousElementSibling) return UU.previousElementSibling;
      let uU = UU;
      do {
        uU = uU.previousSibling
      } while (uU && !Sn(uU));
      return uU
    }
    var gW = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(UU) {
          var uU;
          if (!NN(UU)) return !0;
          const FU = null !== (uU = this._refreshConfig().css_selector_ignorelist) && void 0 !== uU ? uU : Hn,
            tU = new Set;
          let aU = UU;
          for (; aU;) {
            if (tU.size >= 1e3 || tU.has(aU)) return !0;
            tU.add(aU);
            const UU = aU,
              uU = kn(UU);
            if (WF(uU, "ph-no-capture") || WF(uU, "ph-sensitive") || dN(UU) || FU.some((uU => fn(UU, uU)))) return !0;
            const gU = aU.parentNode;
            aU = Qn(gU) ? gU.host : gU && Sn(gU) ? gU : null
          }
          return !1
        }
        _trackPointer(UU) {
          if (!this.isEnabled || "pointercancel" === UU.type) return void this._clearPointer();
          if ("pointerdown" === UU.type) {
            this._clearPointer();
            const FU = Xn(UU);
            var uU;
            return void(UU.isPrimary && 0 === UU.button && !UU.ctrlKey && FU && Sn(FU) && (this._pointerDown = {
              target: FU,
              excluded: this._isExcludedPointerTarget(FU),
              id: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              released: !1,
              distinctId: null === (uU = this._client) || void 0 === uU ? void 0 : uU.distinctId
            }))
          }
          const FU = this._pointerDown;
          FU && (UU.pointerId !== FU.id || Math.abs(UU.clientX - FU.x) > 5 || Math.abs(UU.clientY - FU.y) > 5 ? this._clearPointer() : "pointerup" === UU.type && (FU.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(UU) {
          var uU;
          const FU = this._pointerDown;
          this._clearPointer();
          const tU = Xn(UU);
          if ((null == FU ? void 0 : FU.released) && FU.target.isConnected && FU.distinctId === (null === (uU = this._client) || void 0 === uU ? void 0 : uU.distinctId) && UU.pointerId === FU.id && (UU.detail > 0 || "touch" === UU.pointerType || "pen" === UU.pointerType) && 0 === UU.button && 5 >= Math.abs(UU.clientX - FU.x) && 5 >= Math.abs(UU.clientY - FU.y) && tU && (Zn(tU, "html") || Zn(tU, "body"))) {
            var aU;
            if (FU.excluded) return null;
            const UU = null !== (aU = this._refreshConfig().css_selector_ignorelist) && void 0 !== aU ? aU : Hn;
            return [tU, null == Du ? void 0 : Du.documentElement, null == Du ? void 0 : Du.body].some((uU => {
              if (!uU) return !1;
              const FU = kn(uU);
              return WF(FU, "ph-no-capture") || WF(FU, "ph-sensitive") || !NN(uU) || dN(uU) || UU.some((UU => fn(uU, UU)))
            })) ? null : FU.target
          }
        }
        constructor(UU) {
          this._configSource = UU, this.name = Po, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new UW(this._config.rageclick), this._elementSelectors = null
        }
        setup(UU) {
          this._compileUrlPatterns(), this._client = UU;
          const uU = UU.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? uU.dispose() : (this._remoteConfigSubscription = uU, this.startIfEnabled())
        }
        dispose() {
          var UU;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var UU, uU;
          return this._refreshConfig(), this._config.url_allowlist = null === (UU = this._config.url_allowlist) || void 0 === UU ? void 0 : UU.map((UU => new RegExp(UU))), this._config.url_ignorelist = null === (uU = this._config.url_ignorelist) || void 0 === uU ? void 0 : uU.map((UU => new RegExp(UU))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void FW.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!wu || !Du) return;
          const UU = this._domEventHandler = UU => {
            UU = UU || (null == wu ? void 0 : wu.event);
            try {
              if ("blur" === UU.type) return void this._clearPointer();
              if (0 === UU.type.indexOf("pointer")) return void this._trackPointer(UU);
              const uU = "click" === UU.type ? this._recoverClickTarget(UU) : void 0;
              if (EF(uU)) return;
              this._captureEvent(UU, "$autocapture", uU)
            } catch (UU) {
              FW.error("Failed to capture event", UU)
            }
          };
          if (wp(wu, "blur", UU), wp(Du, "submit", UU, {
              capture: !0
            }), wp(Du, "change", UU, {
              capture: !0
            }), wp(Du, "click", UU, {
              capture: !0
            }), Xp(["pointerdown", "pointermove", "pointerup", "pointercancel"], (uU => {
              wp(Du, uU, UU, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const UU = this._copiedTextHandler = UU => {
              UU = UU || (null == wu ? void 0 : wu.event);
              try {
                this._captureEvent(UU, uW)
              } catch (UU) {
                FW.error("Failed to capture clipboard event", UU)
              }
            };
            wp(Du, "copy", UU, {
              capture: !0
            }), wp(Du, "cut", UU, {
              capture: !0
            }), wp(Du, "paste", UU, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == wu || wu.removeEventListener("blur", this._domEventHandler), Xp(["pointerdown", "pointermove", "pointerup", "pointercancel"], (UU => {
            null == Du || Du.removeEventListener(UU, this._domEventHandler, !0)
          })), null == Du || Du.removeEventListener("submit", this._domEventHandler, !0), null == Du || Du.removeEventListener("change", this._domEventHandler, !0), null == Du || Du.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Du || Du.removeEventListener("copy", this._copiedTextHandler, !0), null == Du || Du.removeEventListener("cut", this._copiedTextHandler, !0), null == Du || Du.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(UU) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !UU.ok) return void this.startIfEnabled();
          const uU = UU.config;
          uU.elementsChainAsString && (this._elementsChainAsString = uU.elementsChainAsString);
          const FU = uU.autocapture_opt_out;
          var tU;
          JF(FU) && (null === (tU = this._client) || void 0 === tU || tU.kv.set("$autocapture_disabled_server_side", FU), this._isDisabledServerSide = FU), this.startIfEnabled()
        }
        setElementSelectors(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          UU.size ? this._elementSelectorsByOwner.set(uU, new Set(UU)) : this._elementSelectorsByOwner.delete(uU);
          const FU = new Set;
          this._elementSelectorsByOwner.forEach((UU => {
            UU.forEach((UU => FU.add(UU)))
          })), this._elementSelectors = FU
        }
        getElementSelectors(UU, uU) {
          var FU;
          const tU = [];
          return null === (FU = this._elementSelectors) || void 0 === FU || FU.forEach((FU => {
            const aU = null == Du ? void 0 : Du.querySelectorAll(FU);
            null == aU || aU.forEach((aU => {
              UU !== aU && uU !== aU || WF(tU, FU) || tU.push(FU)
            }))
          })), tU
        }
        get isEnabled() {
          var UU, uU;
          if (this._disposed) return !1;
          const FU = null === (UU = this._client) || void 0 === UU ? void 0 : UU.kv.get(jU),
            tU = this._isDisabledServerSide,
            aU = this._refreshConfig();
          if (!aU.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const gU = aU.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (EF(tU) && !JF(FU) && !gU) return !1;
          const pU = null !== (uU = this._isDisabledServerSide) && void 0 !== uU ? uU : !!FU;
          return !!aU.enabled && !pU
        }
        _captureEvent(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            FU = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let tU = FU || Xn(UU);
          jn(tU) && (tU = tU.parentNode || null);
          const aU = this._compileUrlPatterns();
          var gU;
          "$autocapture" === uU && "click" === UU.type && UU instanceof MouseEvent && aU.rageclick && (null === (gU = this.rageclicks) || void 0 === gU ? void 0 : gU.isRageClick(UU.clientX, UU.clientY, UU.timeStamp || (new Date).getTime())) && gN(tU, aU.rageclick) && this._captureEvent(UU, "$rageclick", FU);
          const pU = uU === uW,
            nU = pU ? Ca(Ca({}, aU), {}, {
              dom_event_allowlist: void 0
            }) : aU;
          if (tU && function(UU, uU, FU, tU, aU, gU) {
              var pU;
              if (!wu || pN(UU)) return !1;
              if ((null == FU ? void 0 : FU.url_allowlist) && !In(FU.url_allowlist, gU)) return !1;
              if ((null == FU ? void 0 : FU.url_ignorelist) && In(FU.url_ignorelist, gU)) return !1;
              if (null == FU ? void 0 : FU.dom_event_allowlist) {
                const UU = FU.dom_event_allowlist;
                if (UU && !UU.some((UU => uU.type === UU))) return !1
              }
              const {
                parentIsUsefulElement: nU,
                targetElementList: NU
              } = nN(UU, tU);
              if (! function(UU, uU) {
                  const FU = null == uU ? void 0 : uU.element_allowlist;
                  if (GF(FU)) return !0;
                  for (const tU of UU)
                    if (FU.some((UU => tU.tagName.toLowerCase() === UU))) return !0;
                  return !1
                }(NU, FU)) return !1;
              if (!On(NU, null == FU ? void 0 : FU.css_selector_allowlist)) return !1;
              if (On(NU, null !== (pU = null == FU ? void 0 : FU.css_selector_ignorelist) && void 0 !== pU ? pU : Hn)) return !1;
              try {
                const FU = wu.getComputedStyle(UU);
                if (FU && "pointer" === FU.getPropertyValue("cursor") && "click" === uU.type) return !0
              } catch (UU) {}
              const dU = UU.tagName.toLowerCase();
              switch (dU) {
                case "html":
                  return !1;
                case "form":
                  return (aU || ["submit"]).indexOf(uU.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (aU || ["change", "click"]).indexOf(uU.type) >= 0;
                default:
                  return nU ? (aU || ["click"]).indexOf(uU.type) >= 0 : (aU || ["click"]).indexOf(uU.type) >= 0 && (Rn.indexOf(dU) > -1 || "true" === UU.getAttribute("contenteditable"))
              }
            }(tU, UU, nU, pU, pU ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: aU.getCurrentUrl
              }
            })) {
            var NU;
            const {
              props: FU,
              explicitNoCapture: gU,
              target: pU
            } = function(UU, uU) {
              let {
                e: FU,
                maskAllElementAttributes: tU,
                maskAllText: aU,
                elementAttributeIgnoreList: gU,
                elementsChainAsString: pU,
                disableCaptureUrlHashes: nU
              } = uU;
              var NU, dU;
              if (!Sn(UU)) return {
                props: {}
              };
              const AU = [UU],
                oU = new Set([UU]);
              let WU = UU;
              for (; WU.parentNode && !Zn(WU, "body") && 1e3 > AU.length;)
                if (Qn(WU.parentNode)) {
                  const UU = WU.parentNode.host;
                  if (oU.has(UU)) break;
                  oU.add(UU), AU.push(UU), WU = UU
                } else {
                  if (!Sn(WU.parentNode)) break;
                  if (oU.has(WU.parentNode)) break;
                  oU.add(WU.parentNode), AU.push(WU.parentNode), WU = WU.parentNode
                } const KU = "click" === FU.type && "http://www.w3.org/2000/svg" === UU.namespaceURI ? AU.findIndex((UU => Zn(UU, "button") || Zn(UU, "a"))) : -1;
              KU > 0 && (aU = aU || AU.slice(0, KU + 1).some((UU => !NN(UU) || dN(UU))));
              const xU = [],
                LU = {};
              let eU, bU = !1,
                qU = !1;
              if (Xp(AU, (UU => {
                  const uU = NN(UU);
                  if (Zn(UU, "a") && !tU && !(null == gU ? void 0 : gU.includes("href"))) {
                    const FU = UU.getAttribute("href");
                    bU = !!(uU && FU && bN(FU)) && (nU ? oa(FU) : FU)
                  }
                  WF(kn(UU), "ph-no-capture") && (qU = !0), xU.push(function(UU, uU, FU, tU) {
                    let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const gU = UU.tagName.toLowerCase(),
                      pU = {
                        tag_name: gU
                      };
                    Rn.indexOf(gU) > -1 && !FU && (pU.$el_text = "a" === gU.toLowerCase() || "button" === gU.toLowerCase() ? tW(1024, qN(UU)) : tW(1024, Mn(UU)));
                    const nU = kn(UU);
                    uU || (null == tU ? void 0 : tU.includes("class")) || 0 >= nU.length || (pU.classes = nU.filter((function(UU) {
                      return "" !== UU
                    }))), Xp(UU.attributes, (function(FU) {
                      var gU;
                      if ((!dN(UU) || -1 !== ["name", "id", "class", "aria-label"].indexOf(FU.name)) && !(null == tU ? void 0 : tU.includes(FU.name)) && !uU && bN(FU.value) && (!PF(gU = FU.name) || "_ngcontent" !== gU.substring(0, 10) && "_nghost" !== gU.substring(0, 7))) {
                        let UU = FU.value;
                        "class" === FU.name && (UU = rn(UU).join(" ")), pU["attr__" + FU.name] = tW(1024, "href" === FU.name && aU ? oa(UU) : UU)
                      }
                    }));
                    let NU = 1,
                      dU = 1,
                      AU = UU;
                    for (; AU = aW(AU);) NU++, AU.tagName === UU.tagName && dU++;
                    return pU.nth_child = NU, pU.nth_of_type = dU, pU
                  }(UU, tU, aU, gU, nU)), Xp(function(UU) {
                    if (!NN(UU)) return {};
                    const uU = {};
                    return Xp(UU.attributes, (function(UU) {
                      if (UU.name && 0 === UU.name.indexOf("data-ph-capture-attribute")) {
                        const FU = UU.name.replace("data-ph-capture-attribute-", ""),
                          tU = UU.value;
                        FU && tU && bN(tU) && (uU[FU] = tU)
                      }
                    })), uU
                  }(UU), ((UU, uU) => {
                    ({}).hasOwnProperty.call(LU, uU) || (LU[uU] = UU)
                  }))
                })), qU) return {
                props: {},
                explicitNoCapture: qU
              };
              if (KU > 0 && (UU = AU[KU], xU.splice(0, KU)), aU || (xU[0].$el_text = Zn(UU, "a") || Zn(UU, "button") ? qN(UU) : Mn(UU)), bU) {
                var CU, vU;
                xU[0].attr__href = bU;
                const UU = null === (CU = RN(bU)) || void 0 === CU ? void 0 : CU.host,
                  uU = null == wu || null === (vU = wu.location) || void 0 === vU ? void 0 : vU.host;
                UU && uU && UU !== uU && (eU = bU)
              }
              return {
                props: Rp((sU = FU.type, {
                  $event_type: sU,
                  $ce_version: 1
                }), pU ? {} : {
                  $elements: xU
                }, {
                  $elements_chain: (iU = xU, CF(iU) ? function(UU) {
                    return UU.map((UU => {
                      var uU, FU;
                      let tU = "";
                      if (UU.tag_name && (tU += UU.tag_name), UU.attr_class) {
                        UU.attr_class.sort();
                        for (const uU of UU.attr_class) tU += `.${uU.replace(/"/g,"")}`
                      }
                      const aU = Ca(Ca(Ca(Ca({}, UU.text ? {
                          text: UU.text
                        } : {}), {}, {
                          "nth-child": null !== (uU = UU.nth_child) && void 0 !== uU ? uU : 0,
                          "nth-of-type": null !== (FU = UU.nth_of_type) && void 0 !== FU ? FU : 0
                        }, UU.href ? {
                          href: UU.href
                        } : {}), UU.attr_id ? {
                          attr_id: UU.attr_id
                        } : {}), UU.attributes),
                        gU = {};
                      return fp(aU).sort(((UU, uU) => {
                        let [FU] = UU, [tU] = uU;
                        return function(UU, uU) {
                          return uU > UU ? -1 : UU > uU ? 1 : 0
                        }(FU, tU)
                      })).forEach((UU => {
                        let [uU, FU] = UU;
                        return gU[vN(uU.toString())] = vN(FU.toString())
                      })), tU += ":", tU += fp(gU).map((UU => {
                        let [uU, FU] = UU;
                        return `${uU}="${FU}"`
                      })).join(""), tU
                    })).join(";")
                  }(function(UU) {
                    return UU.map((UU => {
                      var uU, FU;
                      const tU = {
                        text: null === (uU = UU.$el_text) || void 0 === uU ? void 0 : uU.slice(0, 400),
                        tag_name: UU.tag_name,
                        href: null === (FU = UU.attr__href) || void 0 === FU ? void 0 : FU.slice(0, 2048),
                        attr_class: iN(UU),
                        attr_id: UU.attr__id,
                        nth_child: UU.nth_child,
                        nth_of_type: UU.nth_of_type,
                        attributes: {}
                      };
                      return fp(UU).filter((UU => {
                        let [uU] = UU;
                        return 0 === uU.indexOf("attr__")
                      })).forEach((UU => {
                        let [uU, FU] = UU;
                        return tU.attributes[uU] = FU
                      })), tU
                    }))
                  }(iU)) : "")
                }, (null === (NU = xU[0]) || void 0 === NU ? void 0 : NU.$el_text) ? {
                  $el_text: null === (dU = xU[0]) || void 0 === dU ? void 0 : dU.$el_text
                } : {}, eU && "click" === FU.type ? {
                  $external_click_url: eU
                } : {}, LU),
                target: UU
              };
              var iU, sU
            }(tU, {
              e: UU,
              maskAllElementAttributes: aU.maskAllElementAttributes,
              maskAllText: aU.maskAllText,
              elementAttributeIgnoreList: aU.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: aU.disableCaptureUrlHashes
            });
            if (gU) return !1;
            const nU = this.getElementSelectors(tU, pU);
            if (nU && nU.length > 0 && (FU.$element_selectors = nU), uU === uW) {
              const uU = UU.type || "clipboard";
              if ("paste" !== uU) {
                var dU, AU;
                const UU = null == wu || null === (dU = wu.getSelection()) || void 0 === dU ? void 0 : dU.toString(),
                  uU = Bn(UU);
                if (!uU) return !1;
                FU.$selected_content = uU, FU.$clipboard_text_length = null !== (AU = null == UU ? void 0 : UU.length) && void 0 !== AU ? AU : 0
              }
              FU.$copy_type = uU
            }
            return null === (NU = this._client) || void 0 === NU || NU.capture(uU, FU), !0
          }
        }
        isBrowserSupported() {
          return vF(null == Du ? void 0 : Du.querySelectorAll)
        }
      },
      pW = class {
        constructor(UU) {
          this._instance = UU
        }
        refresh(UU) {
          const uU = this._instance.config,
            FU = iF(uU.autocapture) ? uU.autocapture : void 0;
          UU.enabled = !!uU.autocapture, UU.rageclick = uU.rageclick, UU.maskAllElementAttributes = uU.mask_all_element_attributes, UU.maskAllText = uU.mask_all_text, UU.disableCaptureUrlHashes = uU.disable_capture_url_hashes, UU.getCurrentUrl = uU.get_current_url, UU.remoteRequestsDisabled = this._instance._shouldDisableFlags(), UU.url_allowlist = null == FU ? void 0 : FU.url_allowlist, UU.url_ignorelist = null == FU ? void 0 : FU.url_ignorelist, UU.dom_event_allowlist = null == FU ? void 0 : FU.dom_event_allowlist, UU.element_allowlist = null == FU ? void 0 : FU.element_allowlist, UU.css_selector_allowlist = null == FU ? void 0 : FU.css_selector_allowlist, UU.css_selector_ignorelist = null == FU ? void 0 : FU.css_selector_ignorelist, UU.element_attribute_ignorelist = null == FU ? void 0 : FU.element_attribute_ignorelist, UU.capture_copied_text = null == FU ? void 0 : FU.capture_copied_text
        }
      };
    const nW = Bp("[ExceptionAutocapture]"),
      NW = () => {},
      dW = UU => {
        var uU;
        if (vF(UU)) return null !== (uU = UU.__posthog_layer__) && void 0 !== uU ? uU : UU.__rrweb_layer__
      };

    function AW(UU, uU, FU) {
      try {
        if (!(uU in UU)) return NW;
        const tU = {
            next: UU[uU]
          },
          aU = FU((function() {
            for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
            return tU.next.apply(this, uU)
          }));
        return vF(aU) && (aU.prototype = aU.prototype || {}, Object.defineProperties(aU, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: tU
          }
        })), UU[uU] = aU, () => {
          if (UU[uU] === aU) return void(UU[uU] = tU.next);
          let FU = UU[uU],
            gU = dW(FU);
          for (; gU;) {
            if (gU.next === aU) return void(gU.next = tU.next);
            FU = gU.next, gU = dW(FU)
          }
        }
      } catch (UU) {
        return NW
      }
    }
    const oW = Bp("[TracingHeaders]"),
      WW = Bp("[Web Vitals]"),
      KW = 9e5,
      xW = ["CLS", "FCP", "INP", "LCP"],
      LW = ["INP", "LCP"],
      eW = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      bW = "disabled",
      qW = "lazy_loading",
      CW = Bp("[SessionRecording]"),
      vW = [zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku],
      iW = Bp("[Heatmaps]");

    function sW(UU) {
      return iF(UU) && "clientX" in UU && "clientY" in UU && cF(UU.clientX) && cF(UU.clientY)
    }
    const GW = Bp("[Product Tours]"),
      PW = UU => {
        var uU;
        return !UU.config.disable_product_tours && !!(null === (uU = UU.persistence) || void 0 === uU ? void 0 : uU.get_property(XU))
      },
      hW = ["$set_once", "$set"],
      EW = Bp("[SiteApps]"),
      yW = "Error while initializing PostHog app with config id ",
      cW = (UU, uU) => (null == UU ? void 0 : UU.then) ? UU.then(uU) : uU(UU),
      zW = "SDK is not enabled or survey functionality is not yet loaded",
      JW = "Disabled. Not loading surveys.";
    var SW = class {
      constructor(UU, uU) {
        this._configSource = UU, this._initialClientState = uU, this.name = yo, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = UU => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!UU.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), bo.warn("Remote config unavailable. Not loading surveys.");
          const uU = UU.config.surveys;
          if (yF(uU)) return bo.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = JF(uU) ? uU : uU.length > 0, bo.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = UU => {
          this._activeMatchingSurveyCallbacks.slice().forEach((uU => this._notifyActiveMatchingSurveyCallback(uU, UU)))
        }
      }
      setup(UU) {
        if (!this._disposed) return this._initializingClient = UU, cW(UU.kv.initialize(), (() => {
          if (this._initializingClient !== UU || this._disposed) return;
          this._initializingClient = void 0, this._client = UU;
          const uU = UU.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? uU.dispose() : (this._remoteConfigSubscription = uU, this.loadIfEnabled())
        }))
      }
      dispose() {
        var UU, uU, FU, tU, aU;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, null === (uU = this._surveyEventReceiver) || void 0 === uU || uU.dispose(), this._surveyEventReceiver = null, null === (FU = this._surveyManager) || void 0 === FU || null === (tU = FU.dispose) || void 0 === tU || tU.call(FU), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((UU => {
          UU.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (aU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === aU || aU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((UU => clearTimeout(UU))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var UU, uU;
        null === (UU = this._surveyManager) || void 0 === UU || null === (uU = UU.clearInMemoryInProgressSurveyState) || void 0 === uU || uU.call(UU);
        try {
          var FU;
          null === (FU = this._surveyEventReceiver) || void 0 === FU || FU.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const UU = [];
          for (let uU = 0; uU < localStorage.length; uU++) {
            const FU = localStorage.key(uU);
            ((null == FU ? void 0 : FU.startsWith("seenSurvey_")) || (null == FU ? void 0 : FU.startsWith("inProgressSurvey_"))) && UU.push(FU)
          }
          UU.forEach((UU => localStorage.removeItem(UU)))
        } catch (UU) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const UU = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void bo.info("Already initializing surveys, skipping...");
        if (UU.disableSurveys) return void bo.info(JW);
        if (UU.cookielessMode && this._configSource.isOptedOut()) return void bo.info("Not loading surveys in cookieless mode without consent.");
        const uU = this._configSource.getExtensions();
        if (!uU) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (GF(this._isSurveysEnabled) && !UU.advancedEnableSurveys) return;
        const FU = this._isSurveysEnabled || UU.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const UU = uU.generateSurveys;
          if (UU) return this._completeSurveyInitialization(UU, FU), void(this._isInitializingSurveys = !1);
          const tU = uU.loadExternalDependency;
          if (!tU) return this._handleSurveyLoadError(Mu), void(this._isInitializingSurveys = !1);
          tU((UU => {
            try {
              if (this._disposed) return;
              const uU = this._configSource.getExtensions();
              UU || !(null == uU ? void 0 : uU.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", UU) : this._completeSurveyInitialization(uU.generateSurveys, FU)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (UU) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", UU), UU
        }
      }
      _completeSurveyInitialization(UU, uU) {
        var FU, tU;
        if (this._disposed) return;
        this._surveyManager = UU(uU), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const aU = null === (FU = null !== (tU = this._client) && void 0 !== tU ? tU : this._initialClientState) || void 0 === FU ? void 0 : FU.kv.get(pu);
        aU && this._registerEventOrActionBasedSurveys(aU), bo.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(UU, uU) {
        this._surveyInitializationFailed = !0, bo.error(UU, uU), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: UU
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: UU
        })
      }
      onSurveysLoaded(UU) {
        return this._surveyCallbacks.push(UU), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((uU => uU !== UU))
        }
      }
      getSurveys(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var FU;
        const tU = null !== (FU = this._client) && void 0 !== FU ? FU : this._initialClientState;
        if (!tU || this._disposed) return;
        if (this._config.disableSurveys) return bo.info(JW), UU([]);
        const aU = tU.kv.get(pu);
        if (aU && !uU) return UU(aU, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((uU => {
          let {
            surveys: FU,
            context: tU
          } = uU;
          this._disposed || UU(FU, tU)
        })).catch((UU => bo.error("Error in survey callback", UU)));
        const gU = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: tU.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((UU => {
          try {
            return this._handleSurveyResponse(tU, UU)
          } catch (UU) {
            return bo.error("Error processing surveys response", UU), this._handleSurveyResponse(tU, {
              statusCode: 0,
              error: UU
            })
          }
        }), (UU => this._handleSurveyResponse(tU, {
          statusCode: 0,
          error: UU
        })));
        this._getSurveysInFlightPromise = gU;
        const pU = () => {
          this._getSurveysInFlightPromise === gU && (this._getSurveysInFlightPromise = null)
        };
        gU.then((uU => {
          pU(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(uU.context), UU(uU.surveys, uU.context))
        }), pU).catch((UU => bo.error("Error in survey callback", UU)))
      }
      _sendSurveysRequest(UU, uU) {
        const FU = this._client;
        return FU ? FU.sendRequest(UU, uU) : new Promise((UU => UU({
          statusCode: 0,
          error: new Error(zW)
        })))
      }
      _handleSurveyResponse(UU, uU) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: zW
          }
        };
        const FU = uU.statusCode;
        if (200 !== FU || !uU.json) {
          const UU = `Surveys API could not be loaded, status: ${FU}`;
          return 0 !== FU ? bo.error(UU) : uU.error || bo.warn(UU), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: UU
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const tU = uU.json.surveys || [];
        return UU.kv.set({
          [pu]: tU,
          [nu]: Date.now()
        }), this._registerEventOrActionBasedSurveys(tU), {
          surveys: tU,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(UU) {
        var uU;
        const FU = UU.filter((UU => function(UU) {
          return !(!UU.start_date || UU.end_date)
        }(UU) && (go(UU) || function(UU) {
          var uU;
          return !!(null === (uU = UU.conditions) || void 0 === uU || null === (uU = uU.actions) || void 0 === uU || null === (uU = uU.values) || void 0 === uU ? void 0 : uU.length)
        }(UU))));
        null === (uU = this._surveyEventReceiver) || void 0 === uU || uU.replace(FU)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var UU, uU;
        const FU = null === (UU = null !== (uU = this._client) && void 0 !== uU ? uU : this._initialClientState) || void 0 === UU ? void 0 : UU.kv.get(nu);
        return cF(FU) && Date.now() - FU > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return cF(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(UU, uU) {
        var FU;
        const tU = {
          id: UU,
          current_iteration: null !== (FU = null == uU ? void 0 : uU.iteration) && void 0 !== FU ? FU : null
        };
        qo(tU);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (UU) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(UU) {
        for (const uU of this._surveyCallbacks) try {
          if (!UU.isLoaded) return uU([], UU);
          this.getSurveys(uU)
        } catch (UU) {
          bo.error("Error in survey callback", UU)
        }
      }
      getActiveMatchingSurveys(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!yF(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(UU, uU);
        bo.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(UU) {
        var uU, FU;
        if (this._disposed) return () => {};
        const tU = {
          callback: UU,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(tU), this._startActiveMatchingSurveyConditions();
        const aU = null === (uU = null !== (FU = this._client) && void 0 !== FU ? FU : this._initialClientState) || void 0 === uU ? void 0 : uU.kv.get(pu);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !aU && !yF(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(tU, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(tU), () => {
          var UU;
          tU.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((UU => UU !== tU)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (UU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === UU || UU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var UU, uU, FU;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (UU = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== UU || (this._activeMatchingSurveyConditionsUnsubscribe = null === (uU = (FU = this._configSource).onMatchingConditionsChanged) || void 0 === uU ? void 0 : uU.call(FU, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(UU, uU) {
        if (this._disposed || !UU.active) return;
        const FU = ++UU.revision,
          tU = tU => {
            if (!this._disposed && UU.active && FU === UU.revision) try {
              const FU = null != uU ? uU : {
                  isLoaded: !0
                },
                aU = JSON.stringify([tU, FU]);
              if (aU === UU.lastResult) return;
              UU.lastResult = aU, UU.callback(tU, FU)
            } catch (UU) {
              bo.error("Error in active matching surveys callback", UU)
            }
          };
        try {
          uU && !uU.isLoaded ? tU([]) : this.getActiveMatchingSurveys(tU)
        } catch (UU) {
          bo.error("Error in active matching surveys callback", UU)
        }
      }
      _getSurveyById(UU) {
        let uU = null;
        return this.getSurveys((FU => {
          var tU;
          uU = null !== (tU = FU.find((uU => uU.id === UU))) && void 0 !== tU ? tU : null
        })), uU
      }
      _checkSurveyEligibility(UU) {
        if (yF(this._surveyManager)) return {
          eligible: !1,
          reason: zW
        };
        const uU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        return uU ? this._surveyManager.checkSurveyEligibility(uU) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(UU) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (yF(this._surveyManager)) return {
          eligible: !1,
          reason: zW
        };
        const uU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        return uU ? this._surveyManager.checkSurveyRenderability(uU) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(UU) {
        if (yF(this._surveyManager)) return bo.warn("init was not called"), {
          visible: !1,
          disabledReason: zW
        };
        const uU = this._checkSurveyRenderability(UU);
        return {
          visible: uU.eligible,
          disabledReason: uU.reason
        }
      }
      canRenderSurveyAsync(UU, uU) {
        return yF(this._surveyManager) ? (bo.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: zW
        })) : new Promise((FU => {
          this.getSurveys((uU => {
            var tU;
            const aU = null !== (tU = uU.find((uU => uU.id === UU))) && void 0 !== tU ? tU : null;
            if (aU) {
              const UU = this._checkSurveyRenderability(aU);
              FU({
                visible: UU.eligible,
                disabledReason: UU.reason
              })
            } else FU({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), uU)
        }))
      }
      renderSurvey(UU, uU, FU) {
        var tU;
        if (!this._configSource.isCapturing()) return;
        if (yF(this._surveyManager)) return void bo.warn("init was not called");
        const aU = "string" == typeof UU ? this._getSurveyById(UU) : UU;
        if (!(null == aU ? void 0 : aU.id)) return void bo.warn("Survey not found");
        if (!Co.includes(aU.type)) return void bo.warn(`Surveys of type ${aU.type} cannot be rendered in the app`);
        const gU = null == Du ? void 0 : Du.querySelector(uU);
        if (gU) {
          if (null === (tU = aU.appearance) || void 0 === tU ? void 0 : tU.surveyPopupDelaySeconds) {
            bo.info(`Rendering survey ${aU.id} with delay of ${aU.appearance.surveyPopupDelaySeconds} seconds`);
            const UU = setTimeout((() => {
              var uU, tU;
              this._renderTimeouts.delete(UU), !this._disposed && this._configSource.isCapturing() && (bo.info(`Rendering survey ${aU.id} with delay of ${null===(uU=aU.appearance)||void 0===uU?void 0:uU.surveyPopupDelaySeconds} seconds`), null === (tU = this._surveyManager) || void 0 === tU || tU.renderSurvey(aU, gU, FU), bo.info(`Survey ${aU.id} rendered`))
            }), 1e3 * aU.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(UU)
          }
          this._surveyManager.renderSurvey(aU, gU, FU)
        } else bo.warn("Survey element not found")
      }
      displaySurvey(UU, uU) {
        var FU;
        if (!this._configSource.isCapturing()) return;
        if (yF(this._surveyManager)) return void bo.warn("init was not called");
        const tU = this._getSurveyById(UU);
        if (!tU) return void bo.warn("Survey not found");
        let aU = tU;
        if ((null === (FU = tU.appearance) || void 0 === FU ? void 0 : FU.surveyPopupDelaySeconds) && uU.ignoreDelay && (aU = Ca(Ca({}, tU), {}, {
            appearance: Ca(Ca({}, tU.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), uU.displayType !== Qd && uU.initialResponses && bo.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === uU.ignoreConditions) {
          const UU = this._checkSurveyEligibility(tU);
          if (!UU.eligible) return void bo.warn("Survey is not eligible to be displayed: ", UU.reason)
        }
        uU.displayType !== rd ? this._surveyManager.handlePopoverSurvey(aU, uU) : this.renderSurvey(aU, uU.selector, uU.properties)
      }
      cancelPendingSurvey(UU) {
        yF(this._surveyManager) ? bo.warn("init was not called") : this._surveyManager.cancelSurvey(UU)
      }
      handlePageUnload() {
        var UU, uU;
        null === (UU = this._surveyManager) || void 0 === UU || null === (uU = UU.handlePageUnload) || void 0 === uU || uU.call(UU)
      }
    };

    function ZW(UU, uU, FU) {
      if (yF(UU)) return !1;
      switch (FU) {
        case "exact":
          return UU === uU;
        case "contains": {
          const FU = uU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(FU, "i").test(UU)
        }
        case "regex":
          try {
            return new RegExp(uU).test(UU)
          } catch (UU) {
            return !1
          }
        default:
          return !1
      }
    }
    var jW = class {
        constructor(UU) {
          this._instance = UU, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new VA, this._checkStep = (UU, uU) => this._checkStepEvent(UU, uU) && this._checkStepUrl(UU, uU) && this._checkStepElement(UU, uU) && this._checkStepProperties(UU, uU), this._checkStepEvent = (UU, uU) => !(null == uU ? void 0 : uU.event) || (null == UU ? void 0 : UU.event) === (null == uU ? void 0 : uU.event)
        }
        init() {
          var UU, uU;
          GF(null === (UU = this._instance) || void 0 === UU ? void 0 : UU._addCaptureHook) || (this._captureHookUnsubscribe = null === (uU = this._instance) || void 0 === uU ? void 0 : uU._addCaptureHook(((UU, uU) => {
            this.on(UU, uU)
          })))
        }
        dispose() {
          var UU, uU;
          null === (UU = this._captureHookUnsubscribe) || void 0 === UU || UU.call(this), this._captureHookUnsubscribe = void 0, null === (uU = this._instance) || void 0 === uU || null === (uU = uU.autocapture) || void 0 === uU || uU.setElementSelectors(new Set, this), this._debugEventEmitter = new VA
        }
        register(UU) {
          var uU, FU;
          if (!GF(null === (uU = this._instance) || void 0 === uU ? void 0 : uU._addCaptureHook) && (UU.forEach((UU => {
              var uU;
              this._actionRegistry.add(UU), null === (uU = UU.steps) || void 0 === uU || uU.forEach((UU => {
                this._actionEvents.add((null == UU ? void 0 : UU.event) || "")
              }))
            })), null === (FU = this._instance) || void 0 === FU ? void 0 : FU.autocapture)) {
            const UU = new Set;
            this._actionRegistry.forEach((uU => {
              var FU;
              null === (FU = uU.steps) || void 0 === FU || FU.forEach((uU => {
                (null == uU ? void 0 : uU.selector) && UU.add(uU.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(UU, this)
          }
        }
        replace(UU) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(UU)
        }
        on(UU, uU) {
          null != uU && 0 != UU.length && (this._actionEvents.has(UU) || this._actionEvents.has(uU.event)) && this._actionRegistry.forEach((UU => {
            this._checkAction(uU, UU) && this._debugEventEmitter.emit("actionCaptured", UU.name)
          }))
        }
        _addActionHook(UU) {
          this.onAction("actionCaptured", (uU => UU(uU)))
        }
        _checkAction(UU, uU) {
          if (null == (null == uU ? void 0 : uU.steps)) return !1;
          for (const FU of uU.steps)
            if (this._checkStep(UU, FU)) return !0;
          return !1
        }
        onAction(UU, uU) {
          return this._debugEventEmitter.on(UU, uU)
        }
        _checkStepUrl(UU, uU) {
          if (null == uU ? void 0 : uU.url) {
            var FU;
            const tU = null == UU || null === (FU = UU.properties) || void 0 === FU ? void 0 : FU.$current_url;
            if (!tU || "string" != typeof tU) return !1;
            if (!ZW(tU, uU.url, uU.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(UU, uU) {
          return !!this._checkStepHref(UU, uU) && !!this._checkStepText(UU, uU) && !!this._checkStepSelector(UU, uU)
        }
        _checkStepHref(UU, uU) {
          var FU;
          if (!(null == uU ? void 0 : uU.href)) return !0;
          const tU = this._getElementsList(UU);
          if (tU.length > 0) return tU.some((UU => ZW(UU.href, uU.href, uU.href_matching || "exact")));
          const aU = (null == UU || null === (FU = UU.properties) || void 0 === FU ? void 0 : FU.$elements_chain) || "";
          return !!aU && ZW(function(UU) {
            const uU = UU.match(/(?::|")href="(.*?)"/);
            return uU ? uU[1] : ""
          }(aU), uU.href, uU.href_matching || "exact")
        }
        _checkStepText(UU, uU) {
          var FU;
          if (!(null == uU ? void 0 : uU.text)) return !0;
          const tU = this._getElementsList(UU);
          if (tU.length > 0) return tU.some((UU => ZW(UU.text, uU.text, uU.text_matching || "exact") || ZW(UU.$el_text, uU.text, uU.text_matching || "exact")));
          const aU = (null == UU || null === (FU = UU.properties) || void 0 === FU ? void 0 : FU.$elements_chain) || "";
          return !!aU && (gU = function(UU) {
            const uU = [],
              FU = /(?::|")text="(.*?)"/g;
            let tU;
            for (; !yF(tU = FU.exec(UU));) uU.includes(tU[1]) || uU.push(tU[1]);
            return uU
          }(aU), pU = uU.text, nU = uU.text_matching || "exact", gU.some((UU => ZW(UU, pU, nU))));
          var gU, pU, nU
        }
        _checkStepSelector(UU, uU) {
          var FU, tU;
          if (!(null == uU ? void 0 : uU.selector)) return !0;
          const aU = null == UU || null === (FU = UU.properties) || void 0 === FU ? void 0 : FU.$element_selectors;
          if (null == aU ? void 0 : aU.includes(uU.selector)) return !0;
          const gU = (null == UU || null === (tU = UU.properties) || void 0 === tU ? void 0 : tU.$elements_chain) || "";
          if (uU.selector_regex && gU) try {
            return new RegExp(uU.selector_regex).test(gU)
          } catch (UU) {
            return !1
          }
          return !1
        }
        _getElementsList(UU) {
          var uU;
          return null == (null == UU || null === (uU = UU.properties) || void 0 === uU ? void 0 : uU.$elements) ? [] : null == UU ? void 0 : UU.properties.$elements
        }
        _checkStepProperties(UU, uU) {
          return !(null == uU ? void 0 : uU.properties) || 0 === uU.properties.length || Ao(uU.properties.reduce(((UU, uU) => {
            const FU = CF(uU.value) ? uU.value.map(String) : null != uU.value ? [String(uU.value)] : [];
            return UU[uU.key] = {
              values: FU,
              operator: uU.operator || "exact"
            }, UU
          }), {}), null == UU ? void 0 : UU.properties)
        }
      },
      QW = class {
        constructor(UU, uU) {
          var FU, tU;
          this._pendingActivatedItems = [], this._instance = UU, this._onActivationChanged = uU, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (FU = this._instance) || void 0 === FU || null === (tU = FU.onSessionId) || void 0 === tU ? void 0 : tU.call(FU, (UU => this._onSessionIdChanged(UU)))
        }
        _shouldPersistArmedActivation(UU) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(UU) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(UU, uU) {
          return !!UU && Ao(UU.propertyFilters, null == uU ? void 0 : uU.properties)
        }
        _buildEventToItemMap(UU, uU) {
          const FU = new Map;
          return UU.forEach((UU => {
            var tU;
            null === (tU = UU.conditions) || void 0 === tU || null === (tU = tU[uU]) || void 0 === tU || null === (tU = tU.values) || void 0 === tU || tU.forEach((uU => {
              if (null == uU ? void 0 : uU.name) {
                const tU = FU.get(uU.name) || [];
                tU.push(UU.id), FU.set(uU.name, tU)
              }
            }))
          })), FU
        }
        _getMatchingItems(UU, uU, FU) {
          const tU = (FU === Gd ? this._eventToItems : this._cancelEventToItems).get(UU);
          let aU = [];
          return this._getItems((UU => {
            aU = UU.filter((UU => null == tU ? void 0 : tU.includes(UU.id)))
          })), aU.filter((tU => {
            var aU;
            const gU = null === (aU = tU.conditions) || void 0 === aU || null === (aU = aU[FU]) || void 0 === aU || null === (aU = aU.values) || void 0 === aU ? void 0 : aU.find((uU => uU.name === UU));
            return this._doesEventMatchFilter(gU, uU)
          }))
        }
        register(UU) {
          this._register(UU, !1)
        }
        replace(UU) {
          this._register(UU, !0)
        }
        _register(UU, uU) {
          var FU;
          GF(null === (FU = this._instance) || void 0 === FU ? void 0 : FU._addCaptureHook) || (this._setupEventBasedItems(UU, uU), this._setupActionBasedItems(UU, uU))
        }
        _setupActionBasedItems(UU, uU) {
          const FU = UU.filter((UU => {
            var uU;
            return null === (uU = UU.conditions) || void 0 === uU || null === (uU = uU.actions) || void 0 === uU || null === (uU = uU.values) || void 0 === uU ? void 0 : uU.length
          }));
          var tU;
          if (uU && this._actionToItems.clear(), 0 === FU.length) return void(uU && (null === (tU = this._actionMatcher) || void 0 === tU || tU.replace([])));
          this._actionMatcher || (this._actionMatcher = new jW(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((UU => this.onAction(UU))));
          const aU = [];
          FU.forEach((UU => {
            var uU;
            null === (uU = UU.conditions) || void 0 === uU || null === (uU = uU.actions) || void 0 === uU || uU.values.forEach((uU => {
              if (aU.push(uU), uU.name) {
                var FU;
                const tU = null !== (FU = this._actionToItems.get(uU.name)) && void 0 !== FU ? FU : [];
                tU.includes(UU.id) || tU.push(UU.id), this._actionToItems.set(uU.name, tU)
              }
            }))
          })), uU ? this._actionMatcher.replace(aU) : this._actionMatcher.register(aU)
        }
        _mergeItemMaps(UU, uU) {
          uU.forEach(((uU, FU) => {
            var tU;
            const aU = null !== (tU = UU.get(FU)) && void 0 !== tU ? tU : [];
            uU.forEach((UU => {
              aU.includes(UU) || aU.push(UU)
            })), UU.set(FU, aU)
          }))
        }
        _setupEventBasedItems(UU, uU) {
          var FU, tU;
          const aU = UU.filter((UU => {
              var uU, FU;
              return (null === (uU = UU.conditions) || void 0 === uU ? void 0 : uU.events) && (null === (FU = UU.conditions) || void 0 === FU || null === (FU = FU.events) || void 0 === FU || null === (FU = FU.values) || void 0 === FU ? void 0 : FU.length) > 0
            })),
            gU = UU.filter((UU => {
              var uU, FU;
              return (null === (uU = UU.conditions) || void 0 === uU ? void 0 : uU.cancelEvents) && (null === (FU = UU.conditions) || void 0 === FU || null === (FU = FU.cancelEvents) || void 0 === FU || null === (FU = FU.values) || void 0 === FU ? void 0 : FU.length) > 0
            })),
            pU = this._buildEventToItemMap(UU, Gd),
            nU = this._buildEventToItemMap(UU, Pd);
          uU ? (this._eventToItems = pU, this._cancelEventToItems = nU) : (this._mergeItemMaps(this._eventToItems, pU), this._mergeItemMaps(this._cancelEventToItems, nU)), (0 !== aU.length || 0 !== gU.length || UU.some((UU => {
            var uU;
            return null === (uU = UU.conditions) || void 0 === uU || null === (uU = uU.actions) || void 0 === uU || null === (uU = uU.values) || void 0 === uU ? void 0 : uU.length
          }))) && (null !== (FU = this._captureHookUnsubscribe) && void 0 !== FU || (this._captureHookUnsubscribe = null === (tU = this._instance) || void 0 === tU ? void 0 : tU._addCaptureHook(((UU, uU) => {
            this.onEvent(UU, uU)
          }))))
        }
        onEvent(UU, uU) {
          var FU, tU;
          const aU = this._getLogger(),
            gU = (null == uU || null === (FU = uU.properties) || void 0 === FU ? void 0 : FU.$survey_id) || (null == uU || null === (tU = uU.properties) || void 0 === tU ? void 0 : tU.$product_tour_id);
          if (gU && this.getActivatedIds().includes(gU)) {
            const FU = this._activationOutcome(UU, gU, uU);
            if ("consume" === FU) return aU.info("event consumed activated item, removing it", {
              event: UU,
              itemId: gU
            }), void this._deactivateItems([gU]);
            if ("persist" === FU) return aU.info("shown item promoted to persisted activation", {
              event: UU,
              itemId: gU
            }), this._persistActivation(gU), void this._clearActivationTimestamps([gU])
          }
          if (this._cancelEventToItems.has(UU)) {
            const FU = this._getMatchingItems(UU, uU, Pd);
            FU.length > 0 && (aU.info("cancel event matched, cancelling items", {
              event: UU,
              itemsToCancel: FU.map((UU => UU.id))
            }), this._deactivateItems(FU.map((UU => UU.id))), FU.forEach((UU => this._cancelPendingItem(UU.id))))
          }
          if (!this._eventToItems.has(UU)) return;
          aU.info("event name matched", {
            event: UU,
            eventPayload: uU,
            items: this._eventToItems.get(UU)
          });
          const pU = this._getMatchingItems(UU, uU, Gd);
          this._activateItems(pU.map((UU => UU.id)))
        }
        onAction(UU) {
          this._actionToItems.has(UU) && this._activateItems(this._actionToItems.get(UU) || [])
        }
        _activateItems(UU) {
          var uU, FU;
          if (0 === UU.length) return;
          const tU = !!(null === (uU = this._instance) || void 0 === uU || null === (FU = uU.get_session_id) || void 0 === FU ? void 0 : FU.call(uU)),
            aU = [];
          for (const gU of UU) tU && this._shouldPersistArmedActivation(gU) ? this._persistActivation(gU) && this._recordActivationTimestamp(gU) : aU.push(gU);
          aU.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...aU])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(UU) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((uU => uU !== UU));
          const uU = this._getPersistedActivatedIds();
          return !uU.includes(UU) && (this._setActivatedItems([...uU, UU]), this._stampActivationSession(), !0)
        }
        _deactivateItems(UU) {
          const uU = new Set(UU);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((UU => !uU.has(UU)));
          const FU = this._getRawPersistedActivatedIds(),
            tU = FU.filter((UU => !uU.has(UU)));
          tU.length !== FU.length && (this._setActivatedItems(tU), 0 === tU.length && this._clearActivationSession()), this._clearActivationTimestamps(UU), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var UU;
            null === (UU = this._onActivationChanged) || void 0 === UU || UU.call(this)
          } catch (UU) {
            this._getLogger().error("Error while handling activated items change", UU)
          }
        }
        _getRawActivationTimestamps() {
          var UU;
          const uU = this._getActivationTimestampsKey();
          if (!uU) return {};
          const FU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[uU];
          return FU && "object" == typeof FU ? FU : {}
        }
        _recordActivationTimestamp(UU) {
          if (!this._getActivationTimestampsKey()) return;
          const uU = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Ca(Ca({}, uU), {}, {
            [UU]: Date.now()
          }))
        }
        _clearActivationTimestamps(UU) {
          if (!this._getActivationTimestampsKey()) return;
          const uU = this._getRawActivationTimestamps(),
            FU = {};
          let tU = !1;
          for (const [aU, gU] of Object.entries(uU)) UU.includes(aU) ? tU = !0 : FU[aU] = gU;
          tU && (sF(FU) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(FU))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(UU) {
          if (!this._getPersistedActivatedIds().includes(UU)) return;
          const uU = this._getRawActivationTimestamps()[UU];
          return cF(uU) ? uU : void 0
        }
        _getRawPersistedActivatedIds() {
          var UU;
          const uU = this._getActivatedKey();
          return (null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[uU]) || []
        }
        _getPersistedActivatedIds() {
          var UU, uU, FU;
          const tU = this._getRawPersistedActivatedIds();
          if (0 === tU.length) return [];
          const aU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.props[this._getActivatedSessionKey()],
            gU = null === (uU = this._instance) || void 0 === uU || null === (FU = uU.get_session_id) || void 0 === FU ? void 0 : FU.call(uU);
          return gU && aU === gU ? tU : []
        }
        _stampActivationSession() {
          var UU, uU;
          const FU = null === (UU = this._instance) || void 0 === UU || null === (uU = UU.get_session_id) || void 0 === uU ? void 0 : uU.call(UU);
          FU && this._setActivatedSession(FU)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(UU) {
          var uU;
          const FU = null === (uU = this._instance) || void 0 === uU || null === (uU = uU.persistence) || void 0 === uU ? void 0 : uU.props[this._getActivatedSessionKey()];
          if (FU && FU !== UU) {
            const UU = this._getRawPersistedActivatedIds(),
              uU = this._getRawActivationTimestamps();
            UU.length > 0 && (this._setActivatedItems([]), UU.filter((UU => cF(uU[UU]))).forEach((UU => this._cancelPendingItem(UU)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), UU.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((UU => !this._isItemPermanentlyIneligible(UU)))
        }
        dispose() {
          var UU, uU, FU;
          null === (UU = this._sessionIdUnsubscribe) || void 0 === UU || UU.call(this), this._sessionIdUnsubscribe = void 0, null === (uU = this._captureHookUnsubscribe) || void 0 === uU || uU.call(this), this._captureHookUnsubscribe = void 0, null === (FU = this._actionMatcher) || void 0 === FU || FU.dispose(), this._actionMatcher = void 0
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
      rW = class extends QW {
        constructor(UU, uU) {
          super(UU, uU)
        }
        _getActivatedKey() {
          return Nu
        }
        _getActivatedSessionKey() {
          return du
        }
        _getActivationTimestampsKey() {
          return Au
        }
        _writeActivationTimestamps(UU) {
          var uU;
          null === (uU = this._instance) || void 0 === uU || null === (uU = uU.persistence) || void 0 === uU || uU.register({
            $surveys_activated_timestamps: UU
          })
        }
        _clearActivationTimestampsStore() {
          var UU;
          null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(UU) {
          var uU;
          let FU;
          this._getItems((uU => {
            FU = uU.find((uU => uU.id === UU))
          }));
          const tU = null == FU || null === (uU = FU.appearance) || void 0 === uU ? void 0 : uU.surveyPopupDelaySeconds;
          return cF(tU) && tU > 0
        }
        _getShownEventName() {
          return cd
        }
        _getItems(UU) {
          var uU;
          null === (uU = this._instance) || void 0 === uU || uU.getSurveys(UU)
        }
        _cancelPendingItem(UU) {
          var uU;
          null === (uU = this._instance) || void 0 === uU || uU.cancelPendingSurvey(UU)
        }
        _getLogger() {
          return bo
        }
        _setActivatedItems(UU) {
          var uU;
          null === (uU = this._instance) || void 0 === uU || null === (uU = uU.persistence) || void 0 === uU || uU.register({
            $surveys_activated: UU
          })
        }
        _setActivatedSession(UU) {
          var uU;
          null === (uU = this._instance) || void 0 === uU || null === (uU = uU.persistence) || void 0 === uU || uU.register({
            $surveys_activated_session: UU
          })
        }
        _clearActivatedSession() {
          var UU;
          null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU || UU.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(UU, uU, FU) {
          var tU;
          if (UU === Jd && !1 === (null == FU || null === (tU = FU.properties) || void 0 === tU ? void 0 : tU.$survey_completed)) return "ignore";
          let aU;
          return this._getItems((UU => {
            aU = UU.find((UU => UU.id === uU))
          })), !aU || function(UU) {
            var uU;
            return go(UU) && !!(null === (uU = UU.conditions) || void 0 === uU || null === (uU = uU.events) || void 0 === uU ? void 0 : uU.repeatedActivation) || "always" === UU.schedule
          }(aU) ? UU === cd ? "consume" : "ignore" : UU === cd ? "persist" : UU === zd || UU === Jd ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      IW = class {
        constructor(UU) {
          this._instance = UU
        }
        initialize() {}
        get(UU) {
          if ("string" == typeof UU) return this._instance.get_property(UU);
          const uU = {};
          for (const FU of UU) {
            const UU = this._instance.get_property(FU);
            GF(UU) || (uU[FU] = UU)
          }
          return uU
        }
        set(UU, uU) {
          this._instance.register("string" == typeof UU ? {
            [UU]: uU
          } : UU)
        }
        remove(UU) {
          "string" != typeof UU ? UU.forEach((UU => this._instance.unregister(UU))) : this._instance.unregister(UU)
        }
      },
      kW = class {
        constructor(UU) {
          this._instance = UU
        }
        get() {
          const UU = this._instance.config;
          return {
            disableSurveys: UU.disable_surveys,
            cookielessMode: !!UU.cookieless_mode,
            advancedEnableSurveys: UU.advanced_enable_surveys,
            requestTimeoutMs: UU.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const UU = null == nF ? void 0 : nF.__PosthogExtensions__;
          if (!UU) return;
          const {
            generateSurveys: uU,
            loadExternalDependency: FU
          } = UU;
          return {
            generateSurveys: uU ? UU => uU(this._instance, UU) : void 0,
            loadExternalDependency: FU ? UU => FU(this._instance, "surveys", UU) : void 0
          }
        }
        createEventReceiver(UU) {
          return new rW(this._instance, UU)
        }
        onMatchingConditionsChanged(UU) {
          const uU = this._instance._addCaptureHook((uU => {
              "$pageview" !== uU && uU !== cd && uU !== zd && uU !== Jd || UU()
            })),
            FU = () => UU();
          wp(wu, "PHSurveyShown", FU);
          let tU = !1;
          const aU = this._instance.onFeatureFlags((() => {
            tU && UU()
          }));
          return tU = !0, () => {
            tU = !1, uU(), aU(), null == wu || wu.removeEventListener("PHSurveyShown", FU)
          }
        }
      };
    const BW = (null == wu ? void 0 : wu.location) ? ON(wu.location.hash, "__posthog") || ON(location.hash, "state") : null,
      MW = "_postHogToolbarParams",
      XW = Bp("[Toolbar]"),
      RW = Bp("[FeatureFlags]"),
      fW = Bp("[FeatureFlags]", {
        debugEnabled: !0
      }),
      lW = "\" failed. Feature flags didn't load in time.",
      OW = [502, 504],
      TW = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      HW = "connection_error",
      mW = UU => {
        const uU = {};
        for (let FU = 0; UU.length > FU; FU++) uU[UU[FU]] = !0;
        return uU
      },
      wW = UU => {
        const uU = {};
        for (const [FU, tU] of fp(UU || {})) tU && (uU[FU] = tU);
        return uU
      };
    var YW = class {
      constructor(UU) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = RW, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const UU = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, UU && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var UU, uU;
          const FU = this._refreshIntervalMs,
            tU = null !== (UU = this._dueRefreshIntervalMs) && void 0 !== UU ? UU : FU;
          GF(FU) || GF(tU) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (uU = this._lastRefreshAt) && void 0 !== uU ? uU : 0) < tU || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? FU : Math.min(2 * tU, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var UU;
          "visible" === (null === (UU = this._document) || void 0 === UU ? void 0 : UU.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = UU
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(UU) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (UU) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = UU, this._logger = UU.logger.createLogger("[FeatureFlags]"), cW(UU.kv.initialize(), (() => {
          this._initializingClient === UU && (this._initializingClient = void 0, this._client = UU, this._finishSetup(UU))
        }))
      }
      _finishSetup(UU) {
        var uU;
        if (this._client === UU) return this._window && wp(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = UU.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (uU = this._crossTabPersistence) || void 0 === uU ? void 0 : uU.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var UU;
        const uU = this._config.refreshIntervalMs,
          FU = !this._config.remoteRequestsDisabled && this._document && !GF(uU) && uU > 0 ? uU : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = FU), FU !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), GF(FU) || (this._refreshIntervalMs = FU, this._dueRefreshIntervalMs = FU, this._scheduleNextRefresh(), (null === (UU = this._document) || void 0 === UU ? void 0 : UU.addEventListener) && (wp(this._document, iU, this._onVisibilityChange), Mp(TW, (UU => {
          wp(this._document, UU, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        GF(this._refreshIntervalMs) || (GF(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var UU, uU;
        GF(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (UU = this._document) || void 0 === UU || null === (uU = UU.removeEventListener) || void 0 === uU || uU.call(UU, "visibilitychange", this._onVisibilityChange), Mp(TW, (UU => {
          var uU, FU;
          null === (uU = this._document) || void 0 === uU || null === (FU = uU.removeEventListener) || void 0 === FU || FU.call(uU, UU, this._onUserInteraction, {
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
        var UU, uU, FU;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "oU"), this._settleReloads(this._activeReloads, "oU"), this._client && (this._clearDebouncer(), null === (UU = this._dynamicProperties) || void 0 === UU || UU.dispose(), this._dynamicProperties = void 0, null === (uU = this._crossTabPersistenceUnsubscribe) || void 0 === uU || uU.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (FU = this._window) || void 0 === FU || FU.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(UU) {
        var uU;
        return this._bootstrapState && UU in this._bootstrapState ? this._bootstrapState[UU] : null === (uU = this._client) || void 0 === uU ? void 0 : uU.kv.get(UU)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var UU;
        return !GF(null === (UU = this._client) || void 0 === UU ? void 0 : UU.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(UU) {
        this._persist((() => {
          var uU;
          return null === (uU = this._client) || void 0 === uU ? void 0 : uU.kv.set(UU)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(UU, uU, FU) {
        if (!this._crossTabPersistence || !UU.$enabled_feature_flags) return;
        const tU = this._prop("$enabled_feature_flags") || {},
          aU = UU.$enabled_feature_flags || {},
          gU = uU.flags || uU.featureFlags,
          pU = uU.flags ? Object.entries(uU.flags).filter((UU => {
            let [, uU] = UU;
            return !(null == uU ? void 0 : uU.failed)
          })).map((UU => {
            let [uU] = UU;
            return uU
          })) : [],
          dU = !!uU.errorsWhileComputingFlags && !!uU.flags,
          xU = dU ? pU : FU && !CF(gU) ? Object.keys(gU || {}) : Array.from(new Set([...Object.keys(tU), ...Object.keys(aU)])),
          LU = this._prop("$feature_flag_payloads") || {},
          eU = UU.$feature_flag_payloads || {},
          bU = dU || FU ? xU : Array.from(new Set([...Object.keys(LU), ...Object.keys(eU)])),
          CU = !dU && !FU,
          vU = !!CU || xU,
          iU = !!CU || bU,
          sU = {
            [nU]: vU,
            [KU]: vU,
            [qU]: iU
          };
        UU.$feature_flag_details && (sU[NU] = vU);
        for (const nU of [oU, AU, WU]) GF(UU[nU]) || (sU[nU] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(sU)
      }
      _remove(UU) {
        this._persist((() => {
          var uU;
          return null === (uU = this._client) || void 0 === uU ? void 0 : uU.kv.remove(UU)
        }))
      }
      _persist(UU) {
        try {
          UU()
        } catch (UU) {
          this._logger.error("Failed to update feature flag persistence", UU)
        }
      }
      _rebuildEventProperties() {
        const UU = {};
        for (const tU of [nU, qU, oU, CU]) {
          const uU = this._prop(tU);
          GF(uU) || (UU[tU] = uU)
        }
        this._baseEventProperties = UU;
        const uU = Ca({}, UU),
          FU = this._prop(KU);
        if (FU)
          for (const [tU, aU] of Object.entries(FU)) uU[`$feature/${tU}`] = aU;
        this._eventPropertiesWithFlagValues = uU
      }
      _isCacheStale() {
        const UU = this._config.cacheTtlMs;
        if (!UU || 0 >= UU) return !1;
        const uU = this._prop(AU);
        return "number" != typeof uU || Date.now() - uU > UU
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const UU = this._config.evaluationContexts;
        return (null == UU ? void 0 : UU.length) ? UU.filter((UU => {
          const uU = UU && "string" == typeof UU && UU.trim().length > 0;
          return uU || this._logger.error("Invalid evaluation context found:", UU, "Expected non-empty string"), uU
        })) : []
      }
      _getValidFlagKeys() {
        const UU = this._config.flagKeys;
        if (!GF(UU)) return UU.filter((UU => {
          const uU = UU && "string" == typeof UU && UU.trim().length > 0;
          return uU || this._logger.error("Invalid flag key found:", UU, "Expected non-empty string"), uU
        }))
      }
      initialize() {
        var UU, uU;
        const FU = this._config,
          tU = null !== (UU = null === (uU = FU.bootstrap) || void 0 === uU ? void 0 : uU.featureFlags) && void 0 !== UU ? UU : {};
        if (Object.keys(tU).length) {
          var aU, gU;
          const UU = null !== (aU = null === (gU = FU.bootstrap) || void 0 === gU ? void 0 : gU.featureFlagPayloads) && void 0 !== aU ? aU : {},
            uU = Object.keys(tU).filter((UU => !GF(tU[UU]))).reduce(((UU, uU) => (UU[uU] = tU[uU], UU)), {}),
            pU = Object.keys(UU).filter((UU => uU[UU])).reduce(((uU, FU) => (uU[FU] = UU[FU], uU)), {});
          return this._receivedFeatureFlags({
            featureFlags: uU,
            featureFlagPayloads: pU
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(UU, uU, FU) {
        var tU, aU;
        const gU = (null == FU ? void 0 : FU.merge) && null !== (tU = this._prop("$enabled_feature_flags")) && void 0 !== tU ? tU : {},
          pU = (null == FU ? void 0 : FU.merge) && null !== (aU = this._prop("$feature_flag_payloads")) && void 0 !== aU ? aU : {},
          nU = Ca(Ca({}, gU), UU),
          NU = Ca(Ca({}, pU), uU),
          dU = {};
        for (const [AU, oU] of Object.entries(nU)) dU[AU] = {
          key: AU,
          enabled: xg(oU),
          variant: Lg(oU),
          reason: void 0,
          metadata: GF(null == NU ? void 0 : NU[AU]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: NU[AU]
          }
        };
        this._receivedFeatureFlags({
          flags: dU
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const UU = this._prop(NU),
          uU = this._prop(CU),
          FU = this._prop(vU);
        if (!FU && !uU) return UU || {};
        const tU = Rp({}, UU || {}),
          aU = [...new Set([...Object.keys(FU || {}), ...Object.keys(uU || {})])];
        for (const nU of aU) {
          var gU, pU;
          const UU = tU[nU],
            aU = null == uU ? void 0 : uU[nU],
            NU = GF(aU) ? null !== (gU = null == UU ? void 0 : UU.enabled) && void 0 !== gU && gU : !!aU,
            dU = GF(aU) ? null == UU ? void 0 : UU.variant : "string" == typeof aU ? aU : void 0,
            AU = null == FU ? void 0 : FU[nU],
            oU = Ca(Ca({}, UU), {}, {
              enabled: NU,
              variant: NU ? null != dU ? dU : null == UU ? void 0 : UU.variant : void 0
            });
          NU !== (null == UU ? void 0 : UU.enabled) && (oU.original_enabled = null == UU ? void 0 : UU.enabled), dU !== (null == UU ? void 0 : UU.variant) && (oU.original_variant = null == UU ? void 0 : UU.variant), AU && (oU.metadata = Ca(Ca({}, null == UU ? void 0 : UU.metadata), {}, {
            payload: AU,
            original_payload: null == UU || null === (pU = UU.metadata) || void 0 === pU ? void 0 : pU.payload
          })), tU[nU] = oU
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: UU,
          overriddenPayloads: FU,
          finalDetails: tU
        }), this._override_warning = !0), tU
      }
      getAllFeatureFlags() {
        const UU = this.getFlagVariants(),
          uU = this.getFlagPayloads();
        return Object.keys(UU).map((FU => {
          const tU = UU[FU];
          return {
            key: FU,
            enabled: xg(tU),
            variant: Lg(tU),
            payload: Kg(uU[FU])
          }
        }))
      }
      getFlagVariants() {
        const UU = this._prop(KU),
          uU = this._prop(CU);
        if (!uU) return UU || {};
        const FU = Rp({}, UU || {}),
          tU = Object.keys(uU);
        for (let aU = 0; tU.length > aU; aU++) FU[tU[aU]] = uU[tU[aU]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: UU,
          overriddenFlags: uU,
          finalFlags: FU
        }), this._override_warning = !0), FU
      }
      getFlagPayloads() {
        const UU = this._prop(qU),
          uU = this._prop(vU);
        if (!uU) return UU || {};
        const FU = Rp({}, UU || {}),
          tU = Object.keys(uU);
        for (let aU = 0; tU.length > aU; aU++) FU[tU[aU]] = uU[tU[aU]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: UU,
          overriddenPayloads: uU,
          finalPayloads: FU
        }), this._override_warning = !0), FU
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((UU => {
          try {
            UU()
          } catch (UU) {
            this._logger.error("Error while running feature flags reloading callback", UU)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((UU => {
          this._pendingReloads.add(UU), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(UU, uU) {
        UU.forEach((UU => UU({
          status: uU
        }))), UU.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(UU) {
        return this._reloadingHandlers.push(UU), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((uU => uU !== UU))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(UU) {
        this.$anon_distinct_id = UU
      }
      setReloadingPaused(UU) {
        this._reloadingDisabled = UU
      }
      resetFlagCallReported() {
        this._remove(eU)
      }
      _callFlagsEndpoint(UU) {
        var uU;
        this._clearDebouncer();
        const FU = this._client;
        if (!FU || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const tU = {
          token: FU.projectToken,
          distinct_id: FU.distinctId,
          groups: FU.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Ca(Ca(Ca({}, FU.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: FU.library.name,
            $lib_version: FU.library.version
          }),
          group_properties: this._prop(xU),
          timezone: IN()
        };
        GF(FU.deviceId) || (tU.$device_id = FU.deviceId), ((null == UU ? void 0 : UU.disableFlags) || this._config.featureFlagsDisabled) && (tU.disable_flags = !0);
        const aU = this._getValidEvaluationEnvironments();
        aU.length && (tU.evaluation_contexts = aU);
        const gU = this._getValidFlagKeys();
        GF(gU) || (tU.flag_keys = gU);
        const pU = this._config.onlyEvaluateSurveyFeatureFlags,
          nU = "/flags/?v=2" + (pU ? "&only_evaluate_survey_feature_flags=true" : ""),
          NU = this._requestGeneration,
          AU = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = AU, this._requestInFlight = !0;
        const oU = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          WU = UU => {
            var uU, FU;
            const aU = null !== (uU = UU.json) && void 0 !== uU ? uU : {},
              gU = 200 !== UU.statusCode;
            if (this._requestInFlight = !1, NU !== this._requestGeneration) return void oU();
            if (this._trackStatusZeroReachability(UU.statusCode), gU || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), tU.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(AU, "skipped");
            this._flagsLoadedFromRemote = !gU;
            const nU = [];
            UU.error ? nU.push(UU.error instanceof Error && "AbortError" === UU.error.name ? "timeout" : UU.error instanceof Error ? HW : "unknown_error") : 200 !== UU.statusCode && nU.push(`api_error_${UU.statusCode}`), aU.errorsWhileComputingFlags && nU.push("errors_while_computing_flags");
            const WU = !!(null === (FU = aU.quotaLimited) || void 0 === FU ? void 0 : FU.includes("feature_flags"));
            WU && nU.push("quota_limited"), this._set({
              [dU]: nU
            }), WU ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : tU.disable_flags || this._receivedFeatureFlags(aU, gU, {
              partialResponse: pU
            }), this._settleReloads(AU, tU.disable_flags ? "skipped" : nU.length || !aU.flags && !aU.featureFlags ? "error" : "loaded"), oU()
          },
          KU = UU => {
            this._requestInFlight = !1, NU === this._requestGeneration ? (this._set({
              [dU]: [HW]
            }), this._logger.error("Feature flag request failed", UU), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(AU, "error"), oU()) : oU()
          };
        let LU = null !== (uU = this._config.requestMaxRetries) && void 0 !== uU ? uU : 1;
        const eU = () => LU > 0 && NU === this._requestGeneration,
          bU = () => {
            if (NU !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(AU, "skipped"), void oU();
            try {
              FU.sendRequest(nU, {
                target: "flags",
                method: "POST",
                body: tU,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((UU => {
                if ((UU => OW.includes(UU.statusCode) || (UU => 0 === UU.statusCode && UU.error instanceof Error && "AbortError" === UU.error.name)(UU))(UU) && eU()) return LU--, void setTimeout(bU, 500);
                WU(UU)
              })).catch(KU)
            } catch (UU) {
              KU(UU)
            }
          };
        bU()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return BN(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(UU) {
        this._consecutiveStatusZeroFailures = MN(UU, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var FU;
        if (uU.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + UU + lW);
        if (this._checkAndTriggerStaleRefresh()) return;
        const tU = this.getFeatureFlagResult(UU, uU);
        return null !== (FU = null == tU ? void 0 : tU.variant) && void 0 !== FU ? FU : null == tU ? void 0 : tU.enabled
      }
      getFeatureFlagDetails(UU) {
        return this.getFlagsWithDetails()[UU]
      }
      getFeatureFlagPayload(UU) {
        const uU = this.getFeatureFlagResult(UU, {
          send_event: !1
        });
        return null == uU ? void 0 : uU.payload
      }
      getFeatureFlagResult(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (uU.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + UU + lW);
        if (this._checkAndTriggerStaleRefresh()) return;
        const FU = this.getFlagVariants(),
          tU = UU in FU,
          aU = FU[UU],
          gU = this.getFlagPayloads()[UU],
          pU = String(aU),
          nU = this._prop("$feature_flag_request_id") || void 0,
          NU = this._prop("$feature_flag_evaluated_at") || void 0;
        let dU, AU = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var oU;
          const UU = null === (oU = this._client) || void 0 === oU || null === (oU = oU.session) || void 0 === oU ? void 0 : oU.sessionId,
            uU = this._prop(bU);
          UU && UU !== uU && (AU = {}, dU = UU)
        }
        if (!uU.send_event && "send_event" in uU) dU && this._set({
          [eU]: AU,
          [bU]: dU
        });
        else if (UU in AU && AU[UU].includes(pU)) dU && this._set({
          [eU]: AU,
          [bU]: dU
        });
        else {
          var WU, KU, xU, LU, qU, CU, vU, iU, sU, GU, PU, hU, EU;
          CF(AU[UU]) ? AU[UU].push(pU) : AU[UU] = [pU], this._set(Ca({
            [eU]: AU
          }, dU ? {
            [bU]: dU
          } : {}));
          const uU = this.getFeatureFlagDetails(UU),
            FU = [...null !== (WU = this._prop("$feature_flag_errors")) && void 0 !== WU ? WU : []];
          GF(aU) && FU.push("flag_missing");
          const tU = {
            $feature_flag: UU,
            $feature_flag_response: aU,
            $feature_flag_payload: null != gU ? gU : null,
            $feature_flag_request_id: nU,
            $feature_flag_evaluated_at: NU,
            $feature_flag_bootstrapped_response: null !== (KU = null === (xU = this._config.bootstrap) || void 0 === xU || null === (xU = xU.featureFlags) || void 0 === xU ? void 0 : xU[UU]) && void 0 !== KU ? KU : null,
            $feature_flag_bootstrapped_payload: null !== (LU = null === (qU = this._config.bootstrap) || void 0 === qU || null === (qU = qU.featureFlagPayloads) || void 0 === qU ? void 0 : qU[UU]) && void 0 !== LU ? LU : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          GF(null == uU || null === (CU = uU.metadata) || void 0 === CU ? void 0 : CU.has_experiment) || (tU.$feature_flag_has_experiment = uU.metadata.has_experiment), GF(null == uU || null === (vU = uU.metadata) || void 0 === vU ? void 0 : vU.version) || (tU.$feature_flag_version = uU.metadata.version);
          const oU = null !== (iU = null == uU || null === (sU = uU.reason) || void 0 === sU ? void 0 : sU.description) && void 0 !== iU ? iU : null == uU || null === (GU = uU.reason) || void 0 === GU ? void 0 : GU.code;
          oU && (tU.$feature_flag_reason = oU), (null == uU || null === (PU = uU.metadata) || void 0 === PU ? void 0 : PU.id) && (tU.$feature_flag_id = uU.metadata.id), GF(null == uU ? void 0 : uU.original_variant) && GF(null == uU ? void 0 : uU.original_enabled) || (tU.$feature_flag_original_response = GF(uU.original_variant) ? uU.original_enabled : uU.original_variant), (null == uU || null === (hU = uU.metadata) || void 0 === hU ? void 0 : hU.original_payload) && (tU.$feature_flag_original_payload = null == uU || null === (EU = uU.metadata) || void 0 === EU ? void 0 : EU.original_payload), FU.length && (tU.$feature_flag_error = FU.join(",")), this._captureFeatureFlagCalled(tU)
        }
        return tU ? {
          key: UU,
          enabled: !!aU,
          variant: "string" == typeof aU ? aU : void 0,
          payload: Kg(gU)
        } : void 0
      }
      _captureFeatureFlagCalled(UU) {
        try {
          var uU;
          null === (uU = this._client) || void 0 === uU || uU.capture("$feature_flag_called", UU)
        } catch (UU) {
          this._logger.error("Failed to capture feature flag call", UU)
        }
      }
      getRemoteConfigPayload(UU, uU) {
        this._getRemoteConfigPayload(UU, uU)
      }
      _getRemoteConfigPayload(UU, uU) {
        var FU = this;
        return fF((function*() {
          const tU = FU._client;
          if (!tU) return;
          const aU = {
              distinct_id: tU.distinctId,
              token: tU.projectToken,
              person_properties: {
                $lib: tU.library.name,
                $lib_version: tU.library.version
              }
            },
            gU = FU._getValidEvaluationEnvironments();
          gU.length && (aU.evaluation_contexts = gU);
          const pU = FU._getValidFlagKeys();
          let nU;
          GF(pU) || (aU.flag_keys = pU);
          try {
            var NU;
            const uU = null === (NU = (yield tU.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: aU,
              compression: FU._config.compression,
              sentAt: "body",
              timeoutMs: FU._config.requestTimeoutMs
            })).json) || void 0 === NU ? void 0 : NU.featureFlagPayloads;
            nU = (null == uU ? void 0 : uU[UU]) || void 0
          } catch (UU) {
            return void FU._logger.error("Remote config feature flag request failed", UU)
          }
          try {
            uU(nU)
          } catch (UU) {
            FU._logger.error("Remote config feature flag callback failed", UU)
          }
        }))()
      }
      isFeatureEnabled(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (uU.fresh && !this._flagsLoadedFromRemote) return uU.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + UU + lW), uU.defaultValue;
        const FU = this.getFeatureFlag(UU, uU);
        return GF(FU) ? uU.defaultValue : !!FU
      }
      addFeatureFlagsHandler(UU) {
        this.featureFlagEventHandlers.push(UU)
      }
      removeFeatureFlagsHandler(UU) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((uU => uU !== UU))
      }
      receivedFeatureFlags(UU, uU, FU) {
        this._receivedFeatureFlags(UU, uU, FU)
      }
      _receivedFeatureFlags(UU, uU, FU) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const tU = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            aU = arguments.length > 4 ? arguments[4] : void 0,
            gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : RW;
          const pU = ((UU, uU) => {
              const FU = UU.flags;
              if (FU) {
                const uU = Object.fromEntries(Object.keys(FU).map((UU => {
                    var uU;
                    return [UU, null !== (uU = FU[UU].variant) && void 0 !== uU ? uU : FU[UU].enabled]
                  }))),
                  tU = Object.fromEntries(Object.keys(FU).filter((UU => FU[UU].enabled)).filter((UU => {
                    var uU;
                    return !GF(null === (uU = FU[UU].metadata) || void 0 === uU ? void 0 : uU.payload)
                  })).map((UU => {
                    var uU;
                    return [UU, null === (uU = FU[UU].metadata) || void 0 === uU ? void 0 : uU.payload]
                  })));
                return Ca(Ca({}, UU), {}, {
                  featureFlags: uU,
                  featureFlagPayloads: tU
                })
              }
              return UU.featureFlags && uU.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), UU
            })(UU, gU),
            dU = pU.flags,
            xU = pU.featureFlags,
            LU = pU.featureFlagPayloads;
          if (!xU) return;
          const eU = UU.requestId,
            bU = UU.evaluatedAt;
          if (CF(xU)) {
            gU.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const UU = {};
            if (xU)
              for (let uU = 0; xU.length > uU; uU++) UU[xU[uU]] = !0;
            return {
              [nU]: xU,
              [KU]: UU,
              [WU]: !1
            }
          }
          let CU = xU,
            vU = LU,
            iU = dU;
          if (null == aU ? void 0 : aU.partialResponse) {
            const UU = Object.keys(CU),
              aU = vU || {};
            CU = Ca(Ca({}, uU), CU), vU = Ca(Ca({}, FU), aU), UU.forEach((UU => {
              UU in aU || null == vU || delete vU[UU]
            })), iU = Ca(Ca({}, tU), iU)
          } else if (UU.errorsWhileComputingFlags)
            if (dU) {
              const UU = new Set(Object.keys(dU).filter((UU => {
                var uU;
                return !(null === (uU = dU[UU]) || void 0 === uU ? void 0 : uU.failed)
              })));
              CU = Ca(Ca({}, uU), Object.fromEntries(Object.entries(CU).filter((uU => {
                let [FU] = uU;
                return UU.has(FU)
              }))));
              const aU = Object.fromEntries(Object.entries(vU || {}).filter((uU => {
                let [FU] = uU;
                return UU.has(FU)
              })));
              vU = Ca(Ca({}, FU), aU), UU.forEach((UU => {
                UU in aU || null == vU || delete vU[UU]
              })), iU = Ca(Ca({}, tU), Object.fromEntries(Object.entries(iU || {}).filter((uU => {
                let [FU] = uU;
                return UU.has(FU)
              }))))
            } else CU = Ca(Ca({}, uU), CU), vU = Ca(Ca({}, FU), vU), iU = Ca(Ca({}, tU), iU);
          return Ca(Ca({
            [nU]: Object.keys(wW(CU)),
            [KU]: CU || {},
            [qU]: vU || {},
            [NU]: iU || {},
            [WU]: !0 === UU.minimalFlagCalledEvents
          }, eU ? {
            [oU]: eU
          } : {}), bU ? {
            [AU]: bU
          } : {})
        }(UU, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), FU, this._logger);
        if (tU)
          if (!1 === (null == FU ? void 0 : FU.persist)) {
            const UU = !GF(this._client.kv.get(KU));
            this._bootstrapState = tU, UU || this._set(tU)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(tU, UU, !!(null == FU ? void 0 : FU.partialResponse)), this._set(tU);
        else uU && this._fallBackToPersistedFlags();
        uU || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(uU)
      }
      override(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: UU,
          suppressWarning: uU
        })
      }
      overrideFeatureFlags(UU) {
        this._overrideFeatureFlags(UU)
      }
      _overrideFeatureFlags(UU) {
        if (this._client) {
          if (!1 === UU) return this._remove([CU, vU]), this._fireFeatureFlagsCallbacks(), void fW.info("All overrides cleared");
          if (CF(UU)) return this._set({
            [CU]: mW(UU)
          }), this._fireFeatureFlagsCallbacks(), void fW.info("Flag overrides set", {
            flags: UU
          });
          if (UU && "object" == typeof UU && ("flags" in UU || "payloads" in UU)) {
            var uU;
            const FU = UU;
            this._override_warning = Boolean(null !== (uU = FU.suppressWarning) && void 0 !== uU && uU);
            const tU = {},
              aU = FU.flags,
              gU = FU.payloads;
            return aU && (tU[CU] = CF(aU) ? mW(aU) : aU), gU && (tU[vU] = gU), Object.keys(tU).length && this._set(tU), !1 === aU && !1 === gU ? this._remove([CU, vU]) : !1 === aU ? this._remove(CU) : !1 === gU && this._remove(vU), this._fireFeatureFlagsCallbacks(), !1 === aU ? fW.info("Flag overrides cleared") : aU && fW.info("Flag overrides set", {
              flags: aU
            }), void(!1 === gU ? fW.info("Payload overrides cleared") : gU && fW.info("Payload overrides set", {
              payloads: gU
            }))
          }
          if (UU && "object" == typeof UU) return this._set({
            [CU]: UU
          }), this._fireFeatureFlagsCallbacks(), void fW.info("Flag overrides set", {
            flags: UU
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: UU
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(UU) {
        if (this.addFeatureFlagsHandler(UU), this._hasLoadedFlags) {
          const {
            flags: uU,
            flagVariants: FU
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            UU(uU, FU)
          } catch (UU) {
            this._logger.error("Error while running feature flags callback", UU)
          }
        }
        return () => this.removeFeatureFlagsHandler(UU)
      }
      updateEarlyAccessFeatureEnrollment(UU, uU, FU) {
        var tU;
        const aU = (this._prop("$early_access_features") || []).find((uU => uU.flagKey === UU)),
          gU = {
            [`$feature_enrollment/${UU}`]: uU
          },
          pU = {
            $feature_flag: UU,
            $feature_enrollment: uU,
            $set: gU
          };
        aU && (pU.$early_access_feature_name = aU.name), FU && (pU.$feature_enrollment_stage = FU);
        const NU = Ca(Ca({}, this.getFlagVariants()), {}, {
          [UU]: uU
        });
        null === (tU = this._crossTabPersistence) || void 0 === tU || tU.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [UU],
          $enabled_feature_flags: [UU],
          $stored_person_properties: Object.keys(gU)
        }), this._set({
          [nU]: Object.keys(wW(NU)),
          [KU]: NU,
          [LU]: Ca(Ca({}, this._prop("$stored_person_properties") || {}), gU)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var dU;
          null === (dU = this._client) || void 0 === dU || dU.capture("$feature_enrollment_update", pU)
        } catch (UU) {
          this._logger.error("Failed to capture early access feature enrollment", UU)
        }
      }
      getEarlyAccessFeatures(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = this._prop(pU);
        !tU || uU ? this._getEarlyAccessFeatures(UU, FU) : UU(tU)
      }
      _getEarlyAccessFeatures(UU, uU) {
        var FU = this;
        return fF((function*() {
          const tU = FU._client;
          if (!tU) return;
          const aU = uU ? `&${uU.map((UU=>`stage=${UU}`)).join("&")}` : "";
          let gU;
          try {
            const UU = yield tU.sendRequest(`/api/early_access_features/?token=${tU.projectToken}${aU}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!UU.json) return;
            gU = UU.json.earlyAccessFeatures, FU._set({
              [pU]: gU
            })
          } catch (UU) {
            return void FU._logger.error("Early access feature request failed", UU)
          }
          try {
            UU(gU)
          } catch (UU) {
            FU._logger.error("Early access feature callback failed", UU)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const UU = this.getFlags(),
          uU = this.getFlagVariants();
        return {
          flags: UU.filter((UU => uU[UU])),
          flagVariants: Object.keys(uU).filter((UU => uU[UU])).reduce(((UU, FU) => (UU[FU] = uU[FU], UU)), {})
        }
      }
      _fireFeatureFlagsCallbacks(UU) {
        this._rebuildEventProperties();
        const {
          flags: uU,
          flagVariants: FU
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((tU => {
          try {
            tU(uU, FU, {
              errorsLoading: UU
            })
          } catch (UU) {
            this._logger.error("Error while running feature flags callback", UU)
          }
        }))
      }
      setPersonPropertiesForFlags(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(UU, uU)
      }
      _setPersonPropertiesForFlags(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = this._prop("$stored_person_properties") || {},
          tU = (null == UU ? void 0 : UU.$set) || ((null == UU ? void 0 : UU.$set_once) ? {} : UU),
          aU = null == UU ? void 0 : UU.$set_once,
          gU = {};
        if (aU)
          for (const pU in aU)({}).hasOwnProperty.call(aU, pU) && (pU in FU || (gU[pU] = aU[pU]));
        this._set({
          [LU]: Ca(Ca(Ca({}, FU), gU), tU)
        }), uU && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = Ca({}, this._prop("$stored_person_properties") || {});
        UU.forEach((UU => {
          delete FU[UU]
        })), this._set({
          [LU]: FU
        }), uU && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(LU), UU && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = this._prop("$stored_group_properties") || {},
          tU = Ca({}, FU);
        for (const aU of Object.keys(UU)) tU[aU] = Ca(Ca({}, FU[aU]), UU[aU]);
        this._set({
          [xU]: tU
        }), uU && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(UU) {
        if (UU) {
          const uU = this._prop("$stored_group_properties") || {};
          this._set({
            [xU]: Ca(Ca({}, uU), {}, {
              [UU]: {}
            })
          })
        } else this._remove(xU)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "oU"), this._settleReloads(this._activeReloads, "oU"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const VW = Bp("[FeatureFlags]");
    var DW = class {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(UU, uU)
      }
      update(UU, uU) {
        this._snapshot = ((UU, uU) => {
          var FU, tU, aU, gU, pU, nU, NU, dU;
          return {
            bootstrap: {
              featureFlags: null !== (FU = null === (tU = UU.bootstrap) || void 0 === tU ? void 0 : tU.featureFlags) && void 0 !== FU ? FU : void 0,
              featureFlagPayloads: null !== (aU = null === (gU = UU.bootstrap) || void 0 === gU ? void 0 : gU.featureFlagPayloads) && void 0 !== aU ? aU : void 0
            },
            remoteRequestsDisabled: uU,
            featureFlagsDisabled: !!UU.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!UU.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!UU.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: UU.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (pU = UU.remote_config_refresh_interval_ms) && void 0 !== pU ? pU : 3e5,
            idleRefreshBackoff: GF(UU.remote_config_refresh_interval_ms),
            requestTimeoutMs: UU.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (nU = UU.feature_flag_request_max_retries) && void 0 !== nU ? nU : 1),
            compression: UU.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (NU = null !== (dU = UU.evaluation_contexts) && void 0 !== dU ? dU : UU.evaluation_environments) && void 0 !== NU ? NU : [],
            flagKeys: CF(UU.flag_keys) ? UU.flag_keys : void 0
          }
        })(UU, uU), !UU.evaluation_environments || UU.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (VW.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), GF(UU.flag_keys) || CF(UU.flag_keys) || VW.error("Invalid flag_keys found:", UU.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const UK = UU => rF(UU) && ("RangeError" === UU.name && 0 === UU.message.indexOf("Maximum call stack size exceeded") || "InternalError" === UU.name && "too much recursion" === UU.message),
      uK = Bp("[Error tracking]"),
      FK = "webkit-masked-url:",
      tK = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      aK = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", FK],
      gK = ["__firefox__", "__gCrWeb"],
      pK = "Refusing to render web experiment since the viewer is a likely bot",
      nK = {
        icontains: (UU, uU) => uU.toLowerCase().indexOf(UU.toLowerCase()) > -1,
        not_icontains: (UU, uU) => -1 === uU.toLowerCase().indexOf(UU.toLowerCase()),
        regex: (UU, uU) => po(uU, UU),
        not_regex: (UU, uU) => !po(uU, UU),
        exact: (UU, uU) => uU === UU,
        is_not: (UU, uU) => uU !== UU
      },
      NK = Bp("[Conversations]"),
      dK = "Conversations not available yet.";

    function AK(UU, uU) {
      var FU, tU, aU, gU, pU, nU, NU;
      const dU = null !== (FU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== FU ? FU : 3e3,
        AU = null !== (tU = null == UU ? void 0 : UU.maxBufferSize) && void 0 !== tU ? tU : 100,
        oU = (null == uU ? void 0 : uU.consoleCapture) ? void 0 : null !== (aU = null == UU ? void 0 : UU.maxLogsPerInterval) && void 0 !== aU ? aU : 1e3,
        WU = GF(oU) ? Math.max(AU, 2048) : Math.max(AU, oU),
        KU = Ca(Ca({}, function() {
          let UU = "",
            uU = "";
          try {
            var FU;
            const tU = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              aU = null == tU || null === (FU = tU.navigator) || void 0 === FU ? void 0 : FU.userAgent;
            aU && ([UU, uU] = Yt(aU))
          } catch (UU) {}
          return function(UU, uU) {
            const FU = function(UU) {
              if (UU) return {}.hasOwnProperty.call(ip, UU) ? ip[UU] : UU
            }(UU);
            return Ca(Ca({}, FU ? {
              "os.name": FU
            } : {}), uU ? {
              "os.version": uU
            } : {})
          }(UU, uU)
        }()), null == UU ? void 0 : UU.resourceAttributes);
      return {
        serviceName: null !== (gU = null !== (pU = null == KU ? void 0 : KU["service.name"]) && void 0 !== pU ? pU : null == UU ? void 0 : UU.serviceName) && void 0 !== gU ? gU : null == uU ? void 0 : uU.serviceNameDefault,
        serviceVersion: null !== (nU = null == KU ? void 0 : KU["service.version"]) && void 0 !== nU ? nU : null == UU ? void 0 : UU.serviceVersion,
        environment: null !== (NU = null == KU ? void 0 : KU["deployment.environment"]) && void 0 !== NU ? NU : null == UU ? void 0 : UU.environment,
        resourceAttributes: KU,
        beforeSend: null == UU ? void 0 : UU.beforeSend,
        flushIntervalMs: dU,
        maxBufferSize: AU,
        maxQueueSize: WU,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: dU,
        maxLogsPerInterval: oU,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const oK = ["debug", "log", "warn", "error", "info"],
      WK = UU => {
        for (; null == UU ? void 0 : UU.__rrweb_original__;) UU = UU.__rrweb_original__;
        return UU
      },
      KK = "console",
      xK = "__posthogHandledLogsRequestError",
      LK = (UU, uU) => {
        const FU = UU instanceof Error ? UU : new Error(uU);
        return FU[xK] = !0, FU
      },
      eK = UU => !!UU && "object" == typeof UU && !0 === UU[xK];
    var bK = class {
      get _coreLogger() {
        var UU = this;
        return Ca(Ca({}, this._logger), {}, {
          error: function() {
            for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
            FU.some(eK) || UU._logger.error(...FU)
          }
        })
      }
      constructor(UU, uU) {
        var FU;
        this._configSource = UU, this._getSdkContext = uU, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Bp("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var UU, uU;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (UU = this._core) || void 0 === UU || UU.onReconnect(), null === (uU = this._consoleCore) || void 0 === uU || uU.onReconnect())
        }, this._isLogsEnabled = !!(null === (FU = UU.get()) || void 0 === FU ? void 0 : FU.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (tU) {
            this._window = void 0
          }
          this._window && (wp(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(UU, uU, FU, tU) {
        this._listenForReconnect();
        const aU = AK(this._configSource.get(), FU);
        return [new Sp(this._createHost(UU, uU), aU, this._coreLogger, (() => this._getSdkContext()), (UU => UU()), void 0, tU), aU]
      }
      _getCore() {
        const UU = this._configSource.get();
        var uU;
        return this._core && this._resolvedFrom === UU || (null === (uU = this._core) || void 0 === uU || uU.reset(), this._resolvedFrom = UU, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (UU => {
          this._queue = UU
        }))), this._core
      }
      _getConsoleCore() {
        const UU = this._configSource.get();
        var uU;
        return this._consoleCore && this._consoleResolvedFrom === UU || (null === (uU = this._consoleCore) || void 0 === uU || uU.reset(), this._consoleResolvedFrom = UU, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (UU => {
          this._consoleQueue = UU
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, KK)), this._consoleCore
      }
      setup(UU) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = UU, this._logger = UU.logger.createLogger("[logs]"), cW(UU.kv.initialize(), (() => {
          this._disposed || this._finishSetup(UU)
        }))
      }
      _finishSetup(UU) {
        var uU;
        this._listenForReconnect(), (null === (uU = this._configSource.get()) || void 0 === uU ? void 0 : uU.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && UU.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let FU = !1;
        const tU = UU.onRemoteConfig((UU => {
          var uU;
          FU = UU.ok && !0 === (null === (uU = UU.config.logs) || void 0 === uU ? void 0 : uU.captureConsoleLogs), this.onRemoteConfig(UU)
        }));
        this._disposed ? tU.dispose() : (this._remoteConfigSubscription = tU, FU || this.loadIfEnabled())
      }
      dispose() {
        var UU, uU, FU, tU, aU, gU, pU;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (uU = this._window) || void 0 === uU || uU.removeEventListener("online", this._onReconnect), null === (FU = this._consoleLogsDispose) || void 0 === FU || FU.call(this), this._consoleLogsDispose = void 0, null === (tU = this._core) || void 0 === tU || tU.clearQueue(), null === (aU = this._consoleCore) || void 0 === aU || aU.clearQueue(), null === (gU = this._core) || void 0 === gU || gU.reset(), null === (pU = this._consoleCore) || void 0 === pU || pU.reset())
      }
      onRemoteConfig(UU) {
        var uU, FU;
        if (this._disposed) return;
        const tU = UU.ok ? null === (uU = UU.config.logs) || void 0 === uU ? void 0 : uU.captureConsoleLogs : void 0;
        yF(tU) ? this._stopRecorderStartedByPersistedHint() : (null === (FU = this._client) || void 0 === FU || FU.kv.set(this._configSource.captureHintKey, !!tU), tU ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var UU, uU, FU, tU;
        this._stopConsoleRecorder(), null === (UU = this._core) || void 0 === UU || UU.clearQueue(), this._queue = [], null === (uU = this._core) || void 0 === uU || uU.reset(), null === (FU = this._consoleCore) || void 0 === FU || FU.clearQueue(), this._consoleQueue = [], null === (tU = this._consoleCore) || void 0 === tU || tU.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(UU) {
        !this._disposed && this._client && this._getCore().captureLog(UU)
      }
      captureConsoleLog(UU) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(UU)
      }
      captureBufferedConsoleLog(UU, uU, FU) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(UU, {
          context: uU,
          occurredAtMs: FU
        })
      }
      _onOptOut() {
        var UU;
        this._stopConsoleRecorder(), null === (UU = this._consoleCore) || void 0 === UU || UU.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var UU, uU = this;
        if (this._isRecordingConsole || !(null === (UU = this._window) || void 0 === UU ? void 0 : UU.console)) return;
        const FU = AK(this._configSource.get()).maxBufferSize;
        let tU = !0;
        this._consoleRecorderUnpatchers.push((() => {
          tU = !1
        }));
        for (const aU of oK) {
          let gU;
          try {
            gU = WK(this._window.console[aU])
          } catch (UU) {
            continue
          }
          gU && this._consoleRecorderUnpatchers.push(AW(this._window.console, aU, (UU => {
            const pU = function() {
              for (var gU = arguments.length, pU = new Array(gU), nU = 0; nU < gU; nU++) pU[nU] = arguments[nU];
              try {
                tU && uU._recordConsoleEntry(aU, pU, FU)
              } catch (aU) {}
              return UU.apply(uU._window.console, pU)
            };
            return pU.__rrweb_original__ = gU, pU
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(UU, uU, FU) {
        var tU;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== uU.length)
          if (null === (tU = this._client) || void 0 === tU ? void 0 : tU.canCapture) {
            if (FU > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: UU,
                  args: uU,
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
          for (const UU of this._consoleRecorderUnpatchers) UU();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const UU = this._consoleBuffer;
        return this._stopConsoleRecorder(), UU
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (UU, uU) => this.captureLog({
            body: UU,
            level: "trace",
            attributes: uU
          }),
          debug: (UU, uU) => this.captureLog({
            body: UU,
            level: "debug",
            attributes: uU
          }),
          info: (UU, uU) => this.captureLog({
            body: UU,
            level: "info",
            attributes: uU
          }),
          warn: (UU, uU) => this.captureLog({
            body: UU,
            level: "warn",
            attributes: uU
          }),
          error: (UU, uU) => this.captureLog({
            body: UU,
            level: "error",
            attributes: uU
          }),
          fatal: (UU, uU) => this.captureLog({
            body: UU,
            level: "fatal",
            attributes: uU
          })
        }), this._capture_logger
      }
      flushLogs(UU) {
        this._client && (UU ? this._flushViaTransport(UU) : (this._core && this._core.flush().catch((UU => this._logFlushError(UU))), this._consoleCore && this._consoleCore.flush().catch((UU => this._logFlushError(UU)))))
      }
      flush() {
        var UU = this;
        return fF((function*() {
          var uU, FU;
          const tU = null === (uU = UU._core) || void 0 === uU ? void 0 : uU.flush().catch((uU => UU._logFlushError(uU))),
            aU = null === (FU = UU._consoleCore) || void 0 === FU ? void 0 : FU.flush().catch((uU => UU._logFlushError(uU)));
          yield tU, yield aU
        }))()
      }
      _logFlushError(UU) {
        eK(UU) || this._logger.error("PostHog logs flush failed:", UU)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const UU = this._getConsoleLoader();
        if (UU) {
          this._isLoading = !0;
          try {
            UU(((UU, uU) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (UU || !uU) this._logger.error("Could not load logs script", UU), this._stopConsoleRecorder();
                else {
                  const UU = this._takeConsoleBuffer();
                  this._consoleLogsDispose = uU.initialize(this._client), this._isLoaded = !0, UU.length > 0 && uU.replay(this._client, UU)
                }
            }))
          } catch (UU) {
            throw this._isLoading = !1, UU
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(UU, uU) {
        const FU = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !FU.canCapture
          },
          getPersistedProperty: uU => uU === NF.LogsQueue ? UU() : void 0,
          setPersistedProperty(UU, FU) {
            UU === NF.LogsQueue && uU(null != FU ? FU : [])
          },
          _sendLogsBatch: UU => this._sendLogsBatch(UU),
          getLibraryId: () => FU.library.name,
          getLibraryVersion: () => FU.library.version
        }
      }
      _sendLogsBatch(UU) {
        return new Promise((uU => {
          if (BN(this._consecutiveStatusZeroFailures, 3)) return void uU({
            kind: "fatal",
            error: LK(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let FU = !1;
          const tU = UU => {
              FU || (FU = !0, clearTimeout(aU), uU(UU))
            },
            aU = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), tU({
                kind: "retry-later",
                error: LK(void 0, "logs request timed out")
              })
            }), 9e4),
            gU = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: UU,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((UU => {
            var uU;
            const FU = UU.statusCode;
            this._trackEndpointReachability(FU, gU), FU >= 200 && 300 > FU ? tU({
              kind: "ok"
            }) : 413 === FU ? tU({
              kind: "too-large"
            }) : 0 !== FU && 408 !== FU && 429 !== FU && 500 > FU ? tU({
              kind: "fatal",
              error: new Error(`logs request failed with status ${FU}`)
            }) : 0 === FU ? (UU.error || this._logger.warn("Logs request failed before receiving an HTTP response"), tU({
              kind: "retry-later",
              error: LK(UU.error, "logs request failed before receiving an HTTP response")
            })) : tU({
              kind: "retry-later",
              error: null !== (uU = UU.error) && void 0 !== uU ? uU : new Error(`logs request failed with status ${FU}`)
            })
          }), (UU => {
            tU({
              kind: "retry-later",
              error: UU
            })
          }))
        }))
      }
      _trackEndpointReachability(UU, uU) {
        (0 !== UU || uU) && (this._consecutiveStatusZeroFailures = MN(UU, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(UU) {
        this._queue.length > 0 && this._drainQueueViaTransport(UU, this._queue, this._resolvedConfig, this._client.library.name, (UU => {
          this._queue = UU
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(UU, this._consoleQueue, this._consoleResolvedConfig, KK, (UU => {
          this._consoleQueue = UU
        }))
      }
      _drainQueueViaTransport(UU, uU, FU, tU, aU) {
        if (0 === uU.length) return;
        const gU = uU.map((UU => UU.record));
        aU([]);
        const pU = yp(gU, Ep(FU, this._client.library.name, this._client.library.version), tU, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: pU,
          compression: "best-available",
          transport: UU,
          timeoutMs: 6e4
        }).catch((UU => this._logFlushError(UU)))
      }
    };
    const qK = Bp("[NetworkMetrics]"),
      CK = () => {
        var UU;
        return (null == wu || null === (UU = wu.performance) || void 0 === UU ? void 0 : UU.now) ? wu.performance.now() : Date.now()
      },
      vK = {
        "http:": 80,
        "https:": 443
      },
      iK = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      sK = (UU, uU) => {
        var FU;
        const tU = String(uU);
        return {
          method: String(UU).toUpperCase(),
          url: (null === (FU = RN(tU)) || void 0 === FU ? void 0 : FU.href) || tU
        }
      },
      GK = function(UU, uU, FU, tU, aU, gU) {
        let pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var nU, NU;
          const dU = aU();
          if (!dU) return;
          const AU = FU || void 0,
            oU = CK() - tU,
            WU = RN(uU.url);
          if (WU && "http:" !== WU.protocol && "https:" !== WU.protocol) return;
          const KU = {
              url: (null == WU ? void 0 : WU.href) || uU.url,
              method: uU.method
            },
            xU = vF(dU.name) ? dU.name(KU) : PF(dU.name) ? dU.name : "http.client.request.duration";
          if (!xU) return;
          const LU = pU && !AU ? void 0 : ((UU, uU) => UU ? 400 > UU ? void 0 : String(UU) : (null == uU ? void 0 : uU.name) || "_OTHER")(AU, gU),
            eU = Ca(Ca(Ca(Ca(Ca({}, (UU => {
              const uU = iK.has(UU) ? UU : "_OTHER";
              return Ca({
                "http.request.method": uU
              }, "_OTHER" === uU && UU !== uU ? {
                "http.request.method_original": UU
              } : {})
            })(KU.method)), WU ? (UU => {
              return {
                "server.address": UU.hostname.startsWith("[") && UU.hostname.endsWith("]") ? UU.hostname.slice(1, -1) : UU.hostname,
                "server.port": Number(UU.port) || vK[UU.protocol],
                "url.scheme": UU.protocol.slice(0, -1),
                "url.template": (uU = UU.pathname, uU.split("/").map((UU => (UU => /^\d+$/.test(UU) || UU.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(UU))(UU) ? ":id" : UU)).join("/"))
              };
              var uU
            })(WU) : {}), AU ? {
              "http.response.status_code": AU
            } : {}), LU ? {
              "error.type": LU
            } : {}), null === (nU = dU.attributes) || void 0 === nU ? void 0 : nU.call(dU, KU, {
              status: AU,
              durationMs: oU
            }));
          null === (NU = UU.metrics) || void 0 === NU || NU.histogram(xU, oU, {
            unit: "ms",
            attributes: eU
          })
        } catch (UU) {
          qK.error("Failed to record network metric", UU)
        }
      },
      PK = () => {},
      hK = (UU, uU) => vF(null == wu ? void 0 : wu.fetch) ? AW(wu, "fetch", (FU => function() {
        for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
        const pU = CK(),
          nU = FU.apply(this, aU);
        if (!uU()) return nU;
        try {
          var NU, dU, AU;
          const [FU, tU] = aU, gU = sK(null !== (NU = null !== (dU = null == tU ? void 0 : tU.method) && void 0 !== dU ? dU : null == FU ? void 0 : FU.method) && void 0 !== NU ? NU : "GET", null !== (AU = null == FU ? void 0 : FU.url) && void 0 !== AU ? AU : FU);
          return nU.then((FU => (GK(UU, gU, null == FU ? void 0 : FU.status, pU, uU, void 0, !0), FU)), (FU => {
            throw GK(UU, gU, void 0, pU, uU, FU), FU
          }))
        } catch (UU) {
          return qK.error("Failed to observe fetch", UU), nU
        }
      })) : PK,
      EK = (UU, uU) => {
        var FU;
        const tU = null == wu || null === (FU = wu.XMLHttpRequest) || void 0 === FU ? void 0 : FU.prototype;
        if (!tU) return PK;
        const aU = new WeakMap,
          gU = AW(tU, "open", (UU => function() {
            for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
            try {
              (() => PA.has(this))() || aU.set(this, sK(FU[0], FU[1]))
            } catch (UU) {
              qK.error("Failed to observe XHR open", UU)
            }
            return UU.apply(this, FU)
          })),
          pU = AW(tU, "send", (FU => function() {
            let tU;
            try {
              const FU = aU.get(this);
              if (FU && uU()) {
                const aU = CK();
                tU = () => {
                  this.removeEventListener("loadend", tU), GK(UU, FU, this.status, aU, uU)
                }, wp(this, "loadend", tU)
              }
            } catch (UU) {
              qK.error("Failed to observe XHR send", UU)
            }
            try {
              for (var gU = arguments.length, pU = new Array(gU), nU = 0; nU < gU; nU++) pU[nU] = arguments[nU];
              return FU.apply(this, pU)
            } catch (UU) {
              throw tU && this.removeEventListener("loadend", tU), UU
            }
          }));
        return () => {
          gU(), pU()
        }
      },
      yK = new WeakMap,
      cK = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      zK = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function JK(UU) {
      if (UU) return !0 === UU ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== UU.intent,
        model: !1 !== UU.model
      }
    }

    function SK(UU, uU) {
      return {}.hasOwnProperty.call(UU, uU)
    }

    function ZK(UU, uU) {
      const FU = Object.create(UU);
      return uU && Object.defineProperty(FU, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: uU
      }), FU
    }

    function jK(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!PF(UU)) return;
      const tU = UU.trim();
      return tU ? (FU ? function(UU, uU) {
        return function(UU) {
          return UU.length >= 10240 && (cg.test(UU) || function(UU) {
            const uU = Sg.exec(UU);
            if (!uU) return !1;
            let FU;
            try {
              FU = decodeURIComponent(UU.slice(uU[0].length))
            } catch (UU) {
              return !1
            }
            return Zg.test(FU.replace(/[\r\n]/g, ""))
          }(UU) || Jg.test(UU) && zg.test(UU))
        }(UU) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(UU, uU, FU) {
          const tU = 4 * FU.maxStringLength;
          if (UU.length > tU) {
            const aU = uU(UU.slice(0, function(UU, uU) {
              let FU = uU;
              for (; FU > 0 && !Ig.test(UU[FU - 1]);) FU--;
              return FU
            }(UU, tU)));
            if (aU.length >= 2 * FU.maxStringLength) return aU + FU.truncationSuffix
          }
          return uU(UU)
        }(UU, (UU => function(UU) {
          return dp(UU, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(UU) {
          let uU = UU.replace(lg, " ");
          return uU = uU.replace(Og, yg), uU = uU.replace(Tg, yg), uU = uU.replace(Hg, `$1${yg}`), uU = uU.replace(wg, Wp), uU = uU.replace(mg, yg), uU = uU.replace(Vg, `$1${yg}`), uU = uU.replace(Dg, `$1${yg}`), uU
        }(Ap(UU)))), uU)
      }(tU, zK) : tU).slice(0, uU) : void 0
    }

    function QK(UU) {
      try {
        return iF(UU) && !0 === UU.isError
      } catch (UU) {
        return !1
      }
    }
    const rK = {
        featureFlags: class extends YW {
          constructor(UU) {
            const uU = new DW(UU.config, UU._shouldDisableFlags());
            super(uU), this.name = ho, this._instance = UU, this._mutableConfigSource = uU
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(UU, uU) {
            this._mutableConfigSource.update(UU, uU), this._onConfigUpdated()
          }
        }
      },
      IK = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var UU;
            return !!(null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.isStarted)
          }
          get status() {
            var UU, uU;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (UU = null === (uU = this._lazyLoadedSessionRecording) || void 0 === uU ? void 0 : uU.status) && void 0 !== UU ? UU : this._recordingStatus
          }
          constructor(UU) {
            if (this._instance = UU, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = bW, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var UU, uU;
                if (!(null == Du ? void 0 : Du.visibilityState) || "visible" === Du.visibilityState) return !0;
                const FU = null == wu || null === (UU = wu.performance) || void 0 === UU || null === (uU = UU.getEntriesByType) || void 0 === uU ? void 0 : uU.call(UU, "visibility-state");
                return !(null == FU ? void 0 : FU.length) || FU.some((UU => "visible" === UU.name))
              })(), this._onVisibilityChange = () => {
                var UU, uU;
                "visible" === (null == Du ? void 0 : Du.visibilityState) && (this._documentWasEverVisible = !0, null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (uU = UU.setDocumentWasEverVisible) || void 0 === uU || uU.call(UU, !0))
              }, !this._instance.sessionManager) throw CW.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Du ? void 0 : Du.addEventListener) && wp(Du, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: UU = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var uU;
            this._sessionRecordingDisposed = !0, null == Du || null === (uU = Du.removeEventListener) || void 0 === uU || uU.call(Du, "visibilitychange", this._onVisibilityChange), UU ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var UU;
            const uU = !!(null === (UU = this._instance.get_property("$session_recording_remote_config")) || void 0 === UU ? void 0 : UU.enabled),
              FU = !this._config.disable_session_recording,
              tU = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return wu && uU && FU && !tU
          }
          startIfEnabledOrStop(UU) {
            var uU;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (uU = this._lazyLoadedSessionRecording) || void 0 === uU ? void 0 : uU.isStarted)) return;
            const FU = !GF(Object.assign) && !GF(Array.from);
            this._isRecordingEnabled && FU ? (this._lazyLoadAndStart(UU), CW.info("starting")) : (this._recordingStatus = bW, this.stopRecording())
          }
          _lazyLoadAndStart(UU) {
            var uU, FU;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = qW), (null == nF || null === (uU = nF.__PosthogExtensions__) || void 0 === uU || null === (uU = uU.rrweb) || void 0 === uU ? void 0 : uU.record) && (null === (FU = nF.__PosthogExtensions__) || void 0 === FU ? void 0 : FU.initSessionRecording)) this._onScriptLoaded(UU);
              else {
                var tU, aU;
                const uU = this._instance.sessionManager;
                null === (tU = nF.__PosthogExtensions__) || void 0 === tU || null === (aU = tU.loadExternalDependency) || void 0 === aU || aU.call(tU, this._instance, this._scriptName, (FU => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === uU) return FU ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), CW.error("could not load recorder", FU)) : void this._onScriptLoaded(UU);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var UU, uU;
            null === (UU = this._persistFlagsOnSessionListener) || void 0 === UU || UU.call(this), this._persistFlagsOnSessionListener = void 0, null === (uU = this._lazyLoadedSessionRecording) || void 0 === uU || uU.stop()
          }
          _discardRecording() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var uU, FU;
            null === (uU = this._persistFlagsOnSessionListener) || void 0 === uU || uU.call(this), this._persistFlagsOnSessionListener = void 0, null === (FU = this._lazyLoadedSessionRecording) || void 0 === FU || FU.discard({
              discardProducerEvents: UU
            })
          }
          _resetSampling() {
            var UU, uU;
            null === (UU = this._persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (uU = this._persistence) || void 0 === uU || uU.unregister("$replay_sample_rate")
          }
          _validateSampleRate(UU, uU) {
            if (yF(UU)) return null;
            const FU = cF(UU) ? UU : parseFloat(UU);
            return "number" != typeof(tU = FU) || !Number.isFinite(tU) || 0 > tU || tU > 1 ? (CW.warn(`${uU} must be between 0 and 1. Ignoring invalid value:`, UU), null) : FU;
            var tU
          }
          _persistRemoteConfig(UU) {
            if (this._persistence) {
              var uU, FU;
              const tU = this._persistence,
                aU = () => {
                  var uU;
                  const FU = !1 === UU.sessionRecording ? void 0 : UU.sessionRecording,
                    aU = this._validateSampleRate(null === (uU = this._config.session_recording) || void 0 === uU ? void 0 : uU.sampleRate, "session_recording.sampleRate"),
                    gU = this._validateSampleRate(null == FU ? void 0 : FU.sampleRate, "remote config sampleRate"),
                    pU = null != aU ? aU : gU;
                  yF(pU) && this._resetSampling();
                  const nU = null == FU ? void 0 : FU.minimumDurationMilliseconds;
                  tU.register({
                    [lU]: Ca(Ca({
                      cache_timestamp: Date.now(),
                      enabled: !!FU
                    }, FU), {}, {
                      networkPayloadCapture: Ca({
                        capturePerformance: UU.capturePerformance
                      }, null == FU ? void 0 : FU.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == FU ? void 0 : FU.recordCanvas,
                        fps: null == FU ? void 0 : FU.canvasFps,
                        quality: null == FU ? void 0 : FU.canvasQuality
                      },
                      sampleRate: pU,
                      minimumDurationMilliseconds: GF(nU) ? null : nU,
                      endpoint: null == FU ? void 0 : FU.endpoint,
                      triggerMatchType: null == FU ? void 0 : FU.triggerMatchType,
                      masking: null == FU ? void 0 : FU.masking,
                      urlTriggers: null == FU ? void 0 : FU.urlTriggers,
                      version: null == FU ? void 0 : FU.version,
                      triggerGroups: null == FU ? void 0 : FU.triggerGroups
                    })
                  })
                };
              aU(), null === (uU = this._persistFlagsOnSessionListener) || void 0 === uU || uU.call(this), this._persistFlagsOnSessionListener = null === (FU = this._instance.sessionManager) || void 0 === FU ? void 0 : FU.onSessionId(aU)
            }
          }
          onRemoteConfig(UU) {
            const uU = UU.ok ? UU.config : void 0;
            return uU && "sessionRecording" in uU ? !1 === uU.sessionRecording ? (this._persistRemoteConfig(uU), void this._discardRecording()) : (this._persistRemoteConfig(uU), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Ju]: !0
            }), CW.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var FU;
            (null === (FU = this._lazyLoadedSessionRecording) || void 0 === FU ? void 0 : FU.log) ? this._lazyLoadedSessionRecording.log(UU, uU): CW.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var UU, uU;
            const FU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.persistence) || void 0 === UU ? void 0 : UU.get_property(lU);
            return (null == FU || null === (uU = FU.scriptConfig) || void 0 === uU ? void 0 : uU.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const UU = this._instance.get_property(lU);
            if (!UU) return !1;
            let uU;
            try {
              uU = "object" == typeof UU ? UU : JSON.parse(UU)
            } catch (UU) {
              return CW.warn("persisted remote config for session recording is invalid and will be ignored", UU), !1
            }
            return !yF(uU.cache_timestamp) && 36e5 >= Date.now() - uU.cache_timestamp
          }
          _onScriptLoaded(UU) {
            var uU, FU, tU;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (uU = nF.__PosthogExtensions__) || void 0 === uU ? void 0 : uU.initSessionRecording)) return CW.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [zu]: !0
              });
              var aU;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (aU = nF.__PosthogExtensions__) || void 0 === aU ? void 0 : aU.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", CW.info("persisted remote config is stale, requesting fresh config before starting"), void new ld(this._instance).load()
              }
              this._recordingStatus = qW, null === (FU = (tU = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === FU || FU.call(tU, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(UU)
            } else this._recordingStatus = bW
          }
          onRRwebEmit(UU) {
            var uU, FU;
            null === (uU = this._lazyLoadedSessionRecording) || void 0 === uU || null === (FU = uU.onRRwebEmit) || void 0 === FU || FU.call(uU, UU)
          }
          overrideLinkedFlag() {
            var UU, uU;
            this._lazyLoadedSessionRecording || null === (uU = this._persistence) || void 0 === uU || uU.register({
              $replay_override_linked_flag: !0
            }), null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || UU.overrideLinkedFlag()
          }
          overrideSampling() {
            var UU, uU;
            this._lazyLoadedSessionRecording || null === (uU = this._persistence) || void 0 === uU || uU.register({
              $replay_override_sampling: !0
            }), null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || UU.overrideSampling()
          }
          overrideTrigger(UU) {
            var uU, FU;
            this._lazyLoadedSessionRecording || null === (FU = this._persistence) || void 0 === FU || FU.register({
              ["url" === UU ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (uU = this._lazyLoadedSessionRecording) || void 0 === uU || uU.overrideTrigger(UU)
          }
          get sdkDebugProperties() {
            var UU;
            const uU = {};
            for (const tU of vW) {
              var FU;
              const UU = null === (FU = this._instance.sessionPersistence) || void 0 === FU ? void 0 : FU.get_property(tU);
              GF(UU) || (uU[tU] = UU)
            }
            return Ca(Ca({}, uU), (null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU ? void 0 : UU.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(UU, uU) {
            var FU;
            return !!(null === (FU = this._lazyLoadedSessionRecording) || void 0 === FU ? void 0 : FU.tryAddCustomEvent(UU, uU))
          }
          flushBeforeIdentityReset() {
            var UU, uU;
            null === (UU = this._lazyLoadedSessionRecording) || void 0 === UU || null === (uU = UU.flushBeforeIdentityReset) || void 0 === uU || uU.call(UU)
          }
        }
      },
      kK = {
        autocapture: class extends gW {
          constructor(UU) {
            super(new pW(UU)), this.instance = UU
          }
        },
        historyAutocapture: class {
          constructor(UU) {
            this._isFlushingPageview = !1, this._instance = UU, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const UU = this._getCaptureOptions();
            return !!(UU.path || UU.search || this._shouldCaptureHashChanges(UU))
          }
          startIfEnabled() {
            this.isEnabled && (kp.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, kp.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            wu && wu.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(UU) {
            var uU;
            if (!wu || (null === (uU = wu.history[UU]) || void 0 === uU ? void 0 : uU.__posthog_wrapped__)) return;
            const FU = this;
            AW(wu.history, UU, (uU => function(tU, aU, gU) {
              var pU;
              FU._isUrlChanging(gU) && FU._flushPendingPageview(), uU.call(this, tU, aU, gU), FU._capturePageview(UU, !FU._isFlushingPageview && "popstate" !== (null == wu || null === (pU = wu.event) || void 0 === pU ? void 0 : pU.type))
            }))
          }
          _getCurrentLocation() {
            const UU = null == wu ? void 0 : wu.location;
            if (null == UU ? void 0 : UU.pathname) return {
              pathname: UU.pathname,
              search: UU.search,
              hash: UU.hash
            }
          }
          _getCaptureOptions() {
            const UU = this._instance.config.capture_pageview;
            return "history_change" === UU ? {
              path: !0
            } : iF(UU) ? UU : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(UU) {
            const uU = this._getCaptureOptions(),
              FU = this._lastLocation;
            return !(!FU || !(uU.path && UU.pathname !== FU.pathname || uU.search && UU.search !== FU.search || this._shouldCaptureHashChanges(uU) && UU.hash !== FU.hash))
          }
          _capturePageview(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              uU || this._flushPendingPageview();
              const FU = this._getCurrentLocation();
              if (!FU) return;
              if (this._hasLocationChanged(FU)) {
                const FU = () => this._instance.capture(Ou, {
                  navigation_type: UU
                });
                uU ? (this._pendingPageview = FU, Promise.resolve().then((() => this._flushPendingPageview()))) : FU()
              }
              this._lastLocation = FU
            } catch (uU) {
              kp.error(`Error capturing ${UU} pageview`, uU)
            }
          }
          _isUrlChanging(UU) {
            var uU, FU;
            return !(yF(UU) || !wu) && (null === (uU = RN(String(UU))) || void 0 === uU ? void 0 : uU.href) !== (null === (FU = wu.location) || void 0 === FU ? void 0 : FU.href)
          }
          _flushPendingPageview() {
            const UU = this._pendingPageview;
            if (UU) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                UU()
              } catch (UU) {
                kp.error("Error capturing deferred pageview", UU)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const UU = () => {
              this._capturePageview("popstate")
            };
            wp(wu, "popstate", UU), this._popstateListener = () => {
              wu && wu.removeEventListener("popstate", UU)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const UU = () => {
              this._capturePageview("hashchange")
            };
            wp(wu, "hashchange", UU), this._hashchangeListener = () => {
              wu && wu.removeEventListener("hashchange", UU)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(UU) {
            var uU;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = UU, this._enabledServerSide = !!(null === (uU = this.instance.persistence) || void 0 === uU ? void 0 : uU.props[QU]), this.rageclicks = new UW(UU.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let UU = 5e3;
            return iF(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (UU = this._config.capture_heatmaps.flush_interval_milliseconds), UU
          }
          get isEnabled() {
            return yF(this._config.capture_heatmaps) ? yF(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              iW.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var UU;
              clearInterval(null !== (UU = this._flushInterval) && void 0 !== UU ? UU : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const uU = UU.config;
            if (!("heatmaps" in uU)) return;
            const FU = !!uU.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [QU]: FU
            }), this._enabledServerSide = FU, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const UU = this._buffer;
            return this._buffer = void 0, UU
          }
          _onDeadClick(UU) {
            sW(UU.originalEvent) && this._onClick(UU.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Du ? void 0 : Du.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            wu && Du && (this._flushHandler = this._flush.bind(this), wp(wu, lu, this._flushHandler), this._onClickHandler = UU => this._onClick(UU || (null == wu ? void 0 : wu.event)), wp(Du, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = UU => this._onMouseMove(UU || (null == wu ? void 0 : wu.event)), wp(Du, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new hN(this.instance, GN, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wp(Du, iU, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var UU;
            wu && Du && (this._flushHandler && wu.removeEventListener(lu, this._flushHandler), this._onClickHandler && Du.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Du.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Du.removeEventListener(iU, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (UU = this._deadClicksCapture) || void 0 === UU || UU.stop(), this._initialized = !1)
          }
          _getProperties(UU, uU) {
            const FU = this.instance.scrollManager.scrollY(),
              tU = this.instance.scrollManager.scrollX(),
              aU = this.instance.scrollManager.scrollElement(),
              gU = function(UU, uU, FU) {
                let tU = UU;
                for (; tU && Sn(tU) && !Zn(tU, "body");) {
                  if (tU === FU) return !1;
                  let nU;
                  try {
                    var aU, gU, pU;
                    nU = null === (aU = null !== (gU = null === (pU = tU.ownerDocument) || void 0 === pU ? void 0 : pU.defaultView) && void 0 !== gU ? gU : wu) || void 0 === aU ? void 0 : aU.getComputedStyle(tU).position
                  } catch (UU) {
                    return !1
                  }
                  if (WF(uU, nU)) return !0;
                  tU = Tn(tU)
                }
                return !1
              }(Xn(UU), ["fixed", "sticky"], aU);
            return {
              x: UU.clientX + (gU ? 0 : tU),
              y: UU.clientY + (gU ? 0 : FU),
              target_fixed: gU,
              type: uU
            }
          }
          _onClick(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var FU;
            if (Jn(UU.target) || !sW(UU)) return;
            const tU = this._getProperties(UU, uU);
            (null === (FU = this.rageclicks) || void 0 === FU ? void 0 : FU.isRageClick(UU.clientX, UU.clientY, (new Date).getTime())) && gN(Xn(UU), this.instance.config.rageclick) && this._capture(Ca(Ca({}, tU), {}, {
              type: "rageclick"
            })), this._capture(tU)
          }
          _onMouseMove(UU) {
            !Jn(UU.target) && sW(UU) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(UU, "mousemove"))
            }), 500))
          }
          _capture(UU) {
            if (!wu) return;
            const uU = this._config.disable_capture_url_hashes ? oa(wu.location.href) : wu.location.href,
              FU = this._config.custom_personal_data_properties,
              tU = this._config.mask_personal_data_properties ? [...TN, ...FU || []] : [],
              aU = lN(uU, tU, mN);
            this._buffer = this._buffer || {}, this._buffer[aU] || (this._buffer[aU] = []), this._buffer[aU].push(UU)
          }
          _flush() {
            this._buffer && !sF(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: hN,
        webVitalsAutocapture: class {
          constructor(UU) {
            var uU;
            this._instance = UU, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Ca({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((UU, uU) => Ca(Ca({}, UU), {}, {
                [`$web_vitals_${uU.name}_event`]: Ca({}, uU),
                [`$web_vitals_${uU.name}_value`]: uU.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = UU => {
              var uU;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, yF(null == UU ? void 0 : UU.name) || yF(null == UU ? void 0 : UU.value)) return void WW.error("Invalid metric received", UU);
              const FU = "string" == typeof UU.navigationURL ? UU.navigationURL : void 0,
                tU = this._maskedURL(FU);
              if (GF(tU)) return;
              const aU = cF(UU.navigationId) || "string" == typeof UU.navigationId ? `navigation:${UU.navigationId}` : `url:${tU}`;
              if (this._maxAllowedValue && UU.value >= this._maxAllowedValue) return void WW.error("Ignoring metric with value >= " + this._maxAllowedValue, UU);
              this._buffer.navigationKey !== aU && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), GF(this._buffer.navigationKey) && (this._buffer.navigationKey = aU, this._buffer.url = tU), this._buffer.firstMetricTimestamp = GF(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const gU = null === (uU = this._instance.sessionManager) || void 0 === uU ? void 0 : uU.checkAndGetSessionAndWindowId(!0),
                pU = Ca(Ca(Ca({}, UU), FU ? {
                  navigationURL: tU
                } : {}), {}, {
                  $current_url: tU,
                  timestamp: Date.now()
                });
              if (delete pU.entries, iF(UU.attribution) && this.attributionMetrics.indexOf(UU.name) > -1) {
                const uU = {};
                for (const FU of eW) {
                  const tU = "url" === FU && "string" == typeof UU.attribution[FU] ? this._maskedURL(UU.attribution[FU]) : UU.attribution[FU];
                  GF(tU) || (uU[FU] = tU)
                }
                pU.attribution = uU
              } else delete pU.attribution;
              GF(gU) || (pU.$session_id = gU.sessionId, pU.$window_id = gU.windowId), this._buffer.metrics.push(pU), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let UU, uU, FU, tU, aU = !1;
              const gU = nF.__PosthogExtensions__,
                pU = null == gU ? void 0 : gU.postHogWebVitalsCallbacksByFlavor,
                nU = (null == pU ? void 0 : pU[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && GF(pU) ? null == gU ? void 0 : gU.postHogWebVitalsCallbacks : void 0);
              if (!GF(nU)) {
                const gU = nU.withoutAttribution,
                  pU = this.attributionMetrics;
                aU = !GF(gU), UU = pU.indexOf("LCP") > -1 ? nU.onLCP : (null == gU ? void 0 : gU.onLCP) || nU.onLCP, uU = pU.indexOf("CLS") > -1 ? nU.onCLS : (null == gU ? void 0 : gU.onCLS) || nU.onCLS, FU = pU.indexOf("FCP") > -1 ? nU.onFCP : (null == gU ? void 0 : gU.onFCP) || nU.onFCP, tU = pU.indexOf("INP") > -1 ? nU.onINP : (null == gU ? void 0 : gU.onINP) || nU.onINP
              }
              if (!(UU && uU && FU && tU)) return void WW.error("web vitals callbacks not loaded - not starting");
              const NU = {
                  reportSoftNavs: this.useSoftNavs
                },
                dU = aU && this.attributionMetrics.indexOf("INP") > -1 ? Ca(Ca({}, NU), {}, {
                  includeProcessedEventEntries: !1
                }) : NU;
              this.allowedMetrics.indexOf("LCP") > -1 && UU(this._addToBuffer.bind(this), NU), this.allowedMetrics.indexOf("CLS") > -1 && uU(this._addToBuffer.bind(this), NU), this.allowedMetrics.indexOf("FCP") > -1 && FU(this._addToBuffer.bind(this), NU), this.allowedMetrics.indexOf("INP") > -1 && tU(this._addToBuffer.bind(this), dU), this._initialized = !0
            }, this._enabledServerSide = !!(null === (uU = this._instance.persistence) || void 0 === uU ? void 0 : uU.props[BU]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var UU, uU;
            const FU = iF(this._perfConfig) ? null === (UU = this._perfConfig) || void 0 === UU ? void 0 : UU.web_vitals_allowed_metrics : void 0;
            return yF(FU) ? (null === (uU = this._instance.persistence) || void 0 === uU ? void 0 : uU.props.$web_vitals_allowed_metrics) || xW : FU
          }
          get flushToCaptureTimeoutMs() {
            return (iF(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const UU = iF(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return JF(UU) ? UU ? xW : [] : CF(UU) ? UU : LW
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const UU = iF(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != UU && UU
          }
          get _maxAllowedValue() {
            const UU = iF(this._perfConfig) && cF(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : KW;
            return UU > 0 && 6e4 >= UU ? KW : UU
          }
          get isEnabled() {
            const UU = null == UF ? void 0 : UF.protocol;
            if ("http:" !== UU && "https:" !== UU) return WW.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const uU = iF(this._perfConfig) ? this._perfConfig.web_vitals : JF(this._perfConfig) ? this._perfConfig : void 0;
            return JF(uU) ? uU : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (WW.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const uU = UU.config;
            if (!("capturePerformance" in uU)) return;
            const FU = iF(uU.capturePerformance) && !!uU.capturePerformance.web_vitals,
              tU = iF(uU.capturePerformance) ? uU.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [BU]: FU
            }), this._instance.persistence.register({
              [fU]: tU
            })), this._enabledServerSide = FU, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(UU) {
            var uU;
            const FU = nF.__PosthogExtensions__,
              tU = this._callbackFlavor,
              aU = null == FU ? void 0 : FU.postHogWebVitalsCallbacksByFlavor;
            (null == aU ? void 0 : aU[tU]) || "web-vitals" === tU && GF(aU) && (null == FU ? void 0 : FU.postHogWebVitalsCallbacks) ? UU() : null == FU || null === (uU = FU.loadExternalDependency) || void 0 === uU || uU.call(FU, this._instance, tU, (uU => {
              uU ? WW.error("failed to load script", uU) : UU()
            }))
          }
          _maskedURL(UU) {
            const uU = UU || (null == wu ? void 0 : wu.location.href);
            if (!uU) return void WW.error("Could not determine current URL");
            const FU = this._instance.config.disable_capture_url_hashes ? oa(uU) : uU,
              tU = this._instance.config.custom_personal_data_properties,
              aU = this._instance.config.mask_personal_data_properties ? [...TN, ...tU || []] : [];
            return lN(FU, aU, mN)
          }
        }
      },
      BK = {
        exceptionObserver: class {
          constructor(UU) {
            var uU;
            this._startCapturing = () => {
              var UU;
              if (!wu || !this.isEnabled || !(null === (UU = nF.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.errorWrappingFunctions)) return;
              const uU = nF.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                FU = nF.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                tU = nF.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = uU(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = FU(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = tU(this.captureException.bind(this)))
              } catch (UU) {
                nW.error("failed to start", UU), this._stopCapturing()
              }
            }, this._instance = UU, this._remoteEnabled = !!(null === (uU = this._instance.persistence) || void 0 === uU ? void 0 : uU.props[rU]), this._rateLimiter = new mF(Ca(Ca({}, function() {
              let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var uU, FU, tU, aU;
              return {
                refillRate: null !== (uU = null !== (FU = UU.exceptionRateLimiterRefillRate) && void 0 !== FU ? FU : UU.__exceptionRateLimiterRefillRate) && void 0 !== uU ? uU : 1,
                bucketSize: null !== (tU = null !== (aU = UU.exceptionRateLimiterBucketSize) && void 0 !== aU ? aU : UU.__exceptionRateLimiterBucketSize) && void 0 !== tU ? tU : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: nW
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const UU = this._instance.config.capture_exceptions;
            let uU = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return iF(UU) ? uU = Ca(Ca({}, uU), UU) : (GF(UU) ? this._remoteEnabled : UU) && (uU = Ca(Ca({}, uU), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), uU
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (nW.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(UU) {
            var uU, FU, tU;
            (null === (uU = nF.__PosthogExtensions__) || void 0 === uU ? void 0 : uU.errorWrappingFunctions) ? UU(): null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (tU = FU.loadExternalDependency) || void 0 === tU || tU.call(FU, this._instance, "exception-autocapture", (uU => {
              if (uU) return nW.error("failed to load script", uU);
              UU()
            }))
          }
          _stopCapturing() {
            var UU, uU, FU;
            null === (UU = this._unwrapOnError) || void 0 === UU || UU.call(this), this._unwrapOnError = void 0, null === (uU = this._unwrapUnhandledRejection) || void 0 === uU || uU.call(this), this._unwrapUnhandledRejection = void 0, null === (FU = this._unwrapConsoleError) || void 0 === FU || FU.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const uU = UU.config;
            "autocaptureExceptions" in uU && (this._remoteEnabled = !!uU.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [rU]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(UU) {
            try {
              var uU, FU, tU;
              const aU = null !== (uU = null == UU || null === (FU = UU.$exception_list) || void 0 === FU || null === (FU = FU[0]) || void 0 === FU ? void 0 : FU.type) && void 0 !== uU ? uU : "Exception";
              if (this._rateLimiter.consumeRateLimit(aU)) return void nW.info("Skipping exception capture because of client rate limiting.", {
                exception: aU
              });
              null === (tU = this._instance.exceptions) || void 0 === tU || tU.sendExceptionEvent(UU)
            } catch (UU) {}
          }
        },
        exceptions: class {
          constructor(UU) {
            var uU, FU;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Ea([new ma, new gg, new Ya, new wa, new tg, new Fg, new Da, new ag], function(UU) {
              for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
              return function(uU) {
                let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const aU = [],
                  gU = uU.split("\n"),
                  pU = Math.min(gU.length, tU + 1e3),
                  nU = [];
                for (let AU = tU; pU > AU; AU++) {
                  const uU = gU[AU];
                  if (uU.length > 1024) continue;
                  const tU = Ma.test(uU) ? uU.replace(Ma, "$1") : uU;
                  if (!tU.match(/\S*Error: /)) {
                    for (const uU of FU) {
                      const FU = uU(tU, UU);
                      if (FU) {
                        aU.push(FU);
                        const UU = Ra(aU);
                        if (UU) {
                          for (let uU = nU.length - 1; uU >= 0; uU--) {
                            const FU = nU[uU];
                            if (UU.start >= FU.start + FU.length) break;
                            nU.pop()
                          }
                          nU.push(UU)
                        }
                        break
                      }
                    }
                    if (Ta(aU, nU) >= 50) break
                  }
                }
                const NU = [...nU].sort(((UU, uU) => uU.start - UU.start)),
                  dU = NU[NU.length - 1];
                if (dU) {
                  const UU = la(aU, dU);
                  aU.splice(dU.start - UU, UU);
                  for (const uU of NU) uU.start -= UU
                }
                for (const UU of NU) fa(aU, UU);
                return nU.some((UU => 0 === UU.start && aU.length === UU.length)) && function(UU) {
                    const uU = UU.map((UU => `${UU.function}|${UU.filename}|${UU.lineno}|${UU.colno}|${UU.module}`));
                    let FU = 0;
                    for (let tU = 1; uU.length > tU; tU++) Ha(uU, tU, FU) && (FU = tU);
                    UU.push(...UU.splice(0, FU))
                  }(aU),
                  function(UU) {
                    if (!UU.length) return [];
                    const uU = Array.from(UU);
                    return uU.reverse(), uU.slice(0, 50).map((UU => {
                      return Ca(Ca({}, UU), {}, {
                        filename: UU.filename || (FU = uU, FU[FU.length - 1] || {}).filename,
                        function: UU.function || "?"
                      });
                      var FU
                    }))
                  }(aU)
              }
            }("web:javascript", ra, Ba)), this._instance = UU, this._suppressionRules = null !== (uU = null === (FU = this._instance.persistence) || void 0 === FU ? void 0 : FU.get_property("$error_tracking_suppression_rules")) && void 0 !== uU ? uU : [], this._exceptionStepsConfig = Ag(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new og(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Ag(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(UU) {
            var uU, FU, tU;
            if (!UU.ok) return;
            const aU = UU.config;
            if (!("errorTracking" in aU)) return;
            const gU = null !== (uU = null === (FU = aU.errorTracking) || void 0 === FU ? void 0 : FU.suppressionRules) && void 0 !== uU ? uU : [],
              pU = null === (tU = aU.errorTracking) || void 0 === tU ? void 0 : tU.captureExtensionExceptions;
            this._suppressionRules = gU, this._instance.persistence && this._instance.persistence.register({
              [IU]: this._suppressionRules,
              [kU]: pU
            })
          }
          get _captureExtensionExceptions() {
            var UU;
            const uU = !!this._instance.get_property(kU),
              FU = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (UU = null != FU ? FU : uU) && void 0 !== UU && UU
          }
          buildProperties(UU, uU) {
            return this._errorPropertiesBuilder.buildFromUnknown(UU, {
              syntheticException: null == uU ? void 0 : uU.syntheticException,
              mechanism: {
                handled: null == uU ? void 0 : uU.handled
              }
            })
          }
          addExceptionStep(UU, uU) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!PF(UU) || 0 === UU.trim().length) return void uK.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: FU,
                droppedKeys: tU
              } = function(UU) {
                if (!UU) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const uU = [];
                return {
                  sanitizedProperties: Object.keys(UU).reduce(((FU, tU) => Ng.has(tU) ? (uU.push(tU), FU) : (FU[tU] = UU[tU], FU)), {}),
                  droppedKeys: uU
                }
              }(this._coerceExceptionStepProperties(uU));
              tU.length > 0 && uK.warn("Ignoring reserved exception step fields", {
                droppedKeys: tU
              }), this._exceptionStepsBuffer.add(Ca({
                [pg]: UU,
                [ng]: (new Date).toISOString()
              }, FU))
            } catch (UU) {
              uK.error("Failed to add exception step. Ignoring breadcrumb.", UU)
            }
          }
          sendExceptionEvent(UU) {
            try {
              const uU = UU.$exception_list;
              if (this._isExceptionList(uU)) {
                if (this._matchesSuppressionRule(uU)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void uK.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(uU)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void uK.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(uU)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void uK.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(uU)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void uK.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const FU = this._exceptionStepsConfig.enabled && yF(UU.$exception_steps) ? this._addBufferedExceptionSteps(UU) : UU,
                tU = function() {
                  if ("u" > typeof process) {
                    var UU;
                    const uU = null === (UU = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === UU ? void 0 : UU.trim();
                    if (uU) return uU
                  }
                  const uU = globalThis._posthogReleaseId;
                  return "string" == typeof uU && uU.length > 0 ? uU : void 0
                }();
              tU && (FU.$release_id = tU);
              try {
                const UU = this._instance.capture("$exception", FU, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return UU && this._exceptionStepsBuffer.clear(), UU
              } catch (UU) {
                return UK(UU) || uK.error("Failed to capture exception event. Dropping this exception.", UU), void this._exceptionStepsBuffer.clear()
              }
            } catch (UU) {
              return void(UK(UU) || uK.error("Failed to process exception event. Ignoring this exception.", UU))
            }
          }
          _addBufferedExceptionSteps(UU) {
            try {
              const uU = this._exceptionStepsBuffer.getAttachable();
              return 0 === uU.length ? UU : Ca(Ca({}, UU), {}, {
                $exception_steps: uU
              })
            } catch (aU) {
              return uK.error("Failed to read buffered exception steps. Capturing exception without steps.", aU), UU
            }
          }
          _addDroppedExceptionStep(UU) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [pg]: UU,
              [ng]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(UU) {
            return iF(UU) ? Ca({}, UU) : {}
          }
          _getExceptionStepsConfig() {
            var UU, uU;
            return null !== (UU = null === (uU = this._instance.config.error_tracking) || void 0 === uU ? void 0 : uU.exception_steps) && void 0 !== UU ? UU : {}
          }
          _matchesSuppressionRule(UU) {
            if (0 === UU.length) return !1;
            try {
              const uU = UU.reduce(((UU, uU) => {
                let {
                  type: FU,
                  value: tU
                } = uU;
                return PF(FU) && FU.length > 0 && UU.$exception_types.push(FU), PF(tU) && tU.length > 0 && UU.$exception_values.push(tU), UU
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((UU => {
                const FU = UU.values.map((UU => {
                  const FU = No[UU.operator],
                    tU = uU[UU.key];
                  if (!FU || !tU) return !1;
                  const aU = CF(UU.value) ? UU.value : [UU.value];
                  return aU.length > 0 && FU(aU, tU)
                }));
                return "OR" === UU.type ? FU.some(Boolean) : FU.every(Boolean)
              }))
            } catch (UU) {
              return uK.warn("Failed to evaluate suppression rules. Capturing the exception.", UU), !1
            }
          }
          _isExtensionException(UU) {
            const uU = UU.flatMap((UU => {
                var uU, FU;
                return null !== (uU = null === (FU = UU.stacktrace) || void 0 === FU ? void 0 : FU.frames) && void 0 !== uU ? uU : []
              })),
              FU = uU.filter((UU => {
                let {
                  filename: uU
                } = UU;
                return !!uU && aK.some((UU => uU.startsWith(UU)))
              }));
            return 0 !== FU.length && (!FU.every((UU => {
              let {
                filename: uU
              } = UU;
              return !!uU && uU.startsWith(FK)
            })) || UU.some((UU => {
              let {
                type: uU,
                value: FU
              } = UU;
              return "NoResponse" === uU || PF(FU) && tK.some((UU => {
                let {
                  value: uU,
                  exact: tU
                } = UU;
                return tU ? FU === uU : FU.includes(uU)
              }))
            })) && !uU.some((UU => {
              let {
                in_app: uU,
                filename: FU
              } = UU;
              return uU && !(null == FU ? void 0 : FU.startsWith(FK))
            })))
          }
          _isInjectedBrowserScriptException(UU) {
            return UU.some((UU => {
              let {
                value: uU
              } = UU;
              return PF(uU) && gK.some((UU => uU.includes(UU)))
            }))
          }
          _isPostHogException(UU) {
            if (UU.length > 0) {
              var uU, FU, tU, aU;
              const gU = null !== (uU = null === (FU = UU[0].stacktrace) || void 0 === FU ? void 0 : FU.frames) && void 0 !== uU ? uU : [],
                pU = gU[gU.length - 1];
              return null !== (tU = null == pU || null === (aU = pU.filename) || void 0 === aU ? void 0 : aU.includes("posthog.com/static")) && void 0 !== tU && tU
            }
            return !1
          }
          _isExceptionList(UU) {
            return !yF(UU) && CF(UU)
          }
        }
      },
      MK = Ca({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(UU) {
            this._productTourManager = null, this._cachedTours = null, this._instance = UU
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(UU) {
            if (!UU.ok) return;
            const uU = UU.config;
            if ("productTours" in uU) {
              var FU, tU;
              if (this._persistence && this._persistence.register({
                  [XU]: !!uU.productTours
                }), !PW(this._instance)) return !this._productTourManager && yF(null === (FU = this._persistence) || void 0 === FU ? void 0 : FU.props.ph_product_tours) || GW.info("product tours disabled; stopping and clearing cached tours"), null === (tU = this._productTourManager) || void 0 === tU || tU.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && PW(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(UU) {
            var uU, FU, tU;
            (null === (uU = nF.__PosthogExtensions__) || void 0 === uU ? void 0 : uU.generateProductTours) ? UU(): null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (tU = FU.loadExternalDependency) || void 0 === tU || tU.call(FU, this._instance, "product-tours", (uU => {
              uU ? GW.error("Could not load product tours script", uU) : UU()
            }))
          }
          _startProductTours() {
            var UU;
            !this._productTourManager && (null === (UU = nF.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.generateProductTours) && (this._productTourManager = nF.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (CF(this._cachedTours) && !uU) return void UU(this._cachedTours, {
              isLoaded: !0
            });
            const FU = this._persistence;
            if (FU) {
              const tU = FU.props[ou];
              if (CF(tU) && !uU) return this._cachedTours = tU, void UU(tU, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: uU => {
                if (!PW(this._instance)) return void UU([], {
                  isLoaded: !0
                });
                const tU = uU.statusCode;
                if (200 !== tU || !uU.json) {
                  const FU = `Product Tours API could not be loaded, status: ${tU}`;
                  return 0 === tU ? uU.error || GW.warn(FU) : GW.error(FU), void UU([], {
                    isLoaded: !1,
                    error: FU
                  })
                }
                const aU = CF(uU.json.product_tours) ? uU.json.product_tours : [];
                this._cachedTours = aU, FU && FU.register({
                  [ou]: aU
                }), UU(aU, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(UU) {
            yF(this._productTourManager) ? UU([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(UU)
          }
          showProductTour(UU) {
            var uU;
            null === (uU = this._productTourManager) || void 0 === uU || uU.showTourById(UU)
          }
          previewTour(UU) {
            this._productTourManager ? this._productTourManager.previewTour(UU) : this._loadScript((() => {
              var uU;
              this._startProductTours(), null === (uU = this._productTourManager) || void 0 === uU || uU.previewTour(UU)
            }))
          }
          dismissProductTour() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.nextStep()
          }
          previousStep() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.previousStep()
          }
          clearCache() {
            var UU;
            this._cachedTours = null, null === (UU = this._persistence) || void 0 === UU || UU.unregister("ph_product_tours")
          }
          resetTour(UU) {
            var uU;
            null === (uU = this._productTourManager) || void 0 === uU || uU.resetTour(UU)
          }
          resetAllTours() {
            var UU;
            null === (UU = this._productTourManager) || void 0 === UU || UU.resetAllTours()
          }
          cancelPendingTour(UU) {
            var uU;
            null === (uU = this._productTourManager) || void 0 === uU || uU.cancelPendingTour(UU)
          }
        }
      }, rK),
      XK = {
        siteApps: class {
          constructor(UU) {
            this._instance = UU, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(UU, uU) {
            if (!uU) return;
            const FU = this.globalsForEvent(uU);
            this._bufferedInvocations.push(FU), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var UU;
            return null === (UU = nF._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const UU = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                UU(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(UU) {
            var uU, FU, tU, aU, gU, pU, nU;
            if (!UU) throw new Error("Event payload is required");
            const NU = {},
              dU = this._instance.get_property("$groups") || [],
              AU = this._instance.get_property("$stored_group_properties") || {};
            for (const [KU, xU] of Object.entries(AU)) NU[KU] = {
              id: dU[KU],
              type: KU,
              properties: xU
            };
            const {
              $set_once: oU,
              $set: WU
            } = UU;
            return {
              event: Ca(Ca({}, Eg(UU, hW)), {}, {
                properties: Ca(Ca(Ca({}, UU.properties), WU ? {
                  $set: Ca(Ca({}, null !== (uU = null === (FU = UU.properties) || void 0 === FU ? void 0 : FU.$set) && void 0 !== uU ? uU : {}), WU)
                } : {}), oU ? {
                  $set_once: Ca(Ca({}, null !== (tU = null === (aU = UU.properties) || void 0 === aU ? void 0 : aU.$set_once) && void 0 !== tU ? tU : {}), oU)
                } : {}),
                elements_chain: null !== (gU = null === (pU = UU.properties) || void 0 === pU ? void 0 : pU.$elements_chain) && void 0 !== gU ? gU : "",
                distinct_id: null === (nU = UU.properties) || void 0 === nU ? void 0 : nU.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: NU
            }
          }
          _prepareElementForSiteApp(UU) {
            var uU;
            const FU = null === (uU = UU.tagName) || void 0 === uU ? void 0 : uU.toLowerCase();
            return "style" === FU && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(UU) || (EW.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === FU && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(UU) || (EW.error("prepare_external_dependency_script returned null"), null) : UU
          }
          _patchSiteAppElementInsertionMethods() {
            var UU, uU, FU, tU, aU, gU, pU, nU;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const NU = null == Du ? void 0 : Du.defaultView,
              dU = null == NU || null === (UU = NU.Node) || void 0 === UU ? void 0 : UU.prototype;
            if (!NU || !dU) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const AU = [],
              oU = this,
              WU = new WeakSet,
              KU = (UU, uU, FU) => {
                if (!(null == UU ? void 0 : UU[uU])) return;
                const tU = UU[uU];
                UU[uU] = FU(tU), AU.push((() => {
                  UU[uU] = tU
                }))
              },
              xU = UU => {
                if (WU.has(UU)) return UU;
                const uU = oU._prepareElementForSiteApp(UU);
                return uU && WU.add(uU), uU
              },
              LU = UU => UU.map((UU => "string" == typeof UU ? UU : xU(UU))).filter((UU => !EF(UU)));
            return KU(dU, "appendChild", (UU => function(uU) {
              const FU = xU(uU);
              return FU ? UU.call(this, FU) : uU
            })), KU(dU, "insertBefore", (UU => function(uU, FU) {
              const tU = xU(uU);
              return tU ? UU.call(this, tU, FU) : uU
            })), KU(dU, "replaceChild", (UU => function(uU, FU) {
              const tU = xU(uU);
              return tU ? UU.call(this, tU, FU) : FU
            })), [null === (uU = NU.Element) || void 0 === uU ? void 0 : uU.prototype, null === (FU = NU.Document) || void 0 === FU ? void 0 : FU.prototype, null === (tU = NU.DocumentFragment) || void 0 === tU ? void 0 : tU.prototype].forEach((UU => {
              KU(UU, "append", (UU => function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                return UU.apply(this, LU(FU))
              })), KU(UU, "prepend", (UU => function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                return UU.apply(this, LU(FU))
              }))
            })), [null === (aU = NU.Element) || void 0 === aU ? void 0 : aU.prototype, null === (gU = NU.CharacterData) || void 0 === gU ? void 0 : gU.prototype, null === (pU = NU.DocumentType) || void 0 === pU ? void 0 : pU.prototype].forEach((UU => {
              KU(UU, "before", (UU => function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                return UU.apply(this, LU(FU))
              })), KU(UU, "after", (UU => function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                return UU.apply(this, LU(FU))
              })), KU(UU, "replaceWith", (UU => function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                const aU = LU(FU);
                return FU.length && !aU.length ? void 0 : UU.apply(this, aU)
              }))
            })), KU(null === (nU = NU.Element) || void 0 === nU ? void 0 : nU.prototype, "insertAdjacentElement", (UU => function(uU, FU) {
              const tU = xU(FU);
              return tU ? UU.call(this, uU, tU) : null
            })), this._restoreSiteAppElementPatches = () => {
              AU.forEach((UU => UU())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let UU = !1;
            return () => {
              var uU;
              UU || (UU = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (uU = this._restoreSiteAppElementPatches) || void 0 === uU || uU.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(UU) {
            let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const FU = this._patchSiteAppElementInsertionMethods();
            try {
              const tU = UU(FU);
              return uU && FU(), tU
            } catch (UU) {
              throw FU(), UU
            }
          }
          setupSiteApp(UU) {
            const uU = this.apps[UU.id],
              FU = () => {
                var FU;
                !uU.errored && this._bufferedInvocations.length && (EW.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${UU.id}`), this._bufferedInvocations.forEach((UU => this._runWithPreparedSiteAppElements((() => {
                  var FU;
                  return null === (FU = uU.processEvent) || void 0 === FU ? void 0 : FU.call(uU, UU)
                })))), uU.processedBuffer = !0), Object.values(this.apps).every((UU => UU.processedBuffer || UU.errored)) && (null === (FU = this._stopBuffering) || void 0 === FU || FU.call(this))
              };
            let tU = !1;
            const aU = aU => {
              uU.errored = !aU, uU.loaded = !0, EW.info(`Site app with id ${UU.id} ${aU?"loaded":"errored"}`), tU && FU()
            };
            try {
              const {
                processEvent: FU
              } = this._runWithPreparedSiteAppElements((uU => UU.init({
                posthog: this._instance,
                callback(UU) {
                  uU(), aU(UU)
                }
              })), !1);
              FU && (uU.processEvent = FU), tU = !0
            } catch (uU) {
              EW.error(yW + UU.id, uU), aU(!1)
            }
            if (tU && uU.loaded) try {
              FU()
            } catch (FU) {
              EW.error(`Error while processing buffered events PostHog app with config id ${UU.id}`, FU), uU.errored = !0
            }
          }
          _setupSiteApps() {
            const UU = this.siteAppLoaders || [];
            for (const uU of UU) this.apps[uU.id] = {
              id: uU.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const uU of UU) this.setupSiteApp(uU)
          }
          _onCapturedEvent(UU) {
            if (0 === Object.keys(this.apps).length) return;
            const uU = this.globalsForEvent(UU);
            for (const FU of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var UU;
                return null === (UU = FU.processEvent) || void 0 === UU ? void 0 : UU.call(FU, uU)
              }))
            } catch (uU) {
              EW.error(`Error while processing event ${UU.event} for site app ${FU.id}`, uU)
            }
          }
          onRemoteConfig(UU) {
            var uU, FU, tU;
            if (null === (uU = this.siteAppLoaders) || void 0 === uU ? void 0 : uU.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (UU => this._onCapturedEvent(UU)))) : void EW.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (FU = this._stopBuffering) || void 0 === FU || FU.call(this), !UU.ok) return;
            const aU = UU.config;
            if (null === (tU = aU.siteApps) || void 0 === tU ? void 0 : tU.length)
              if (this.isEnabled)
                for (const {
                    id: nU,
                    url: NU
                  }
                  of aU.siteApps) {
                  var gU, pU;
                  nF[`__$$ph_site_app_${nU}`] = this._instance, null === (gU = nF.__PosthogExtensions__) || void 0 === gU || null === (pU = gU.loadSiteApp) || void 0 === pU || pU.call(gU, this._instance, NU, (UU => {
                    if (UU) return EW.error(yW + nU, UU)
                  }))
                } else EW.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      RK = {
        tracingHeaders: class {
          constructor(UU) {
            this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const UU = this._syncHostnamesForPatch();
              var uU, FU;
              UU ? (GF(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (uU = nF.__PosthogExtensions__) || void 0 === uU || null === (uU = uU.tracingHeadersPatchFns) || void 0 === uU ? void 0 : uU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), GF(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (FU = FU.tracingHeadersPatchFns) || void 0 === FU ? void 0 : FU._patchFetch(UU, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(UU) {
            var uU, FU, tU;
            (null === (uU = nF.__PosthogExtensions__) || void 0 === uU ? void 0 : uU.tracingHeadersPatchFns) ? UU(): null === (FU = nF.__PosthogExtensions__) || void 0 === FU || null === (tU = FU.loadExternalDependency) || void 0 === tU || tU.call(FU, this._instance, "tracing-headers", (uU => {
              if (uU) return oW.error("failed to load script", uU);
              UU()
            }))
          }
          _getConfiguredHostnames() {
            var UU, uU;
            return null !== (UU = null !== (uU = this._instance.config.tracing_headers) && void 0 !== uU ? uU : this._instance.config.addTracingHeaders) && void 0 !== UU ? UU : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const UU = this._getConfiguredHostnames();
            return CF(UU) ? (CF(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...UU) : this._hostnamesForPatch = [...UU], UU.length > 0 ? this._hostnamesForPatch : void 0) : (CF(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = UU || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var UU, uU;
            null === (UU = this._restoreXHRPatch) || void 0 === UU || UU.call(this), null === (uU = this._restoreFetchPatch) || void 0 === uU || uU.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      fK = Ca({
        surveys: class extends SW {
          constructor(UU) {
            var uU;
            super(new kW(UU), (uU = UU, {
              get projectToken() {
                return uU.config.token
              },
              kv: new IW(uU)
            })), this._instance = UU
          }
          _sendSurveysRequest(UU, uU) {
            const FU = uU.query ? zA(UU, uU.query) : UU;
            return new Promise((UU => {
              var tU;
              this._instance._send_request({
                method: uU.method,
                url: this._instance.requestRouter.endpointFor(null !== (tU = uU.target) && void 0 !== tU ? tU : "api", FU),
                data: uU.body,
                headers: uU.headers,
                timeout: uU.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: uU.transport,
                compression: uU.compression,
                timestampMode: uU.sentAt,
                callback: UU
              })
            }))
          }
        }
      }, rK),
      lK = {
        toolbar: class {
          constructor(UU) {
            this.instance = UU
          }
          _setToolbarState(UU) {
            nF.ph_toolbar_state = UU
          }
          _getToolbarState() {
            var UU;
            return null !== (UU = nF.ph_toolbar_state) && void 0 !== UU ? UU : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var tU, aU;
            if (Yp(this.instance.config)) return !1;
            if (!wu || !Du) return !1;
            UU = null !== (tU = UU) && void 0 !== tU ? tU : wu.location, FU = null !== (aU = FU) && void 0 !== aU ? aU : wu.history;
            try {
              if (!uU) {
                try {
                  wu.localStorage.setItem("test", "test"), wu.localStorage.removeItem("test")
                } catch (UU) {
                  return !1
                }
                uU = null == wu ? void 0 : wu.localStorage
              }
              const tU = BW || ON(UU.hash, "__posthog") || ON(UU.hash, "state");
              let aU;
              const gU = tU ? Wa((() => JSON.parse(atob(decodeURIComponent(tU))))) || Wa((() => JSON.parse(decodeURIComponent(tU)))) : null;
              return gU && "ph_authorize" === gU.action ? (aU = gU, aU.source = "url", aU && Object.keys(aU).length > 0 && (gU.desiredHash ? UU.hash = gU.desiredHash : FU ? FU.replaceState(FU.state, "", UU.pathname + UU.search) : UU.hash = "")) : (aU = JSON.parse(uU.getItem(MW) || "{}"), aU.source = "localstorage", delete aU.userIntent), !(!aU.token || this.instance.config.token !== aU.token || (this.loadToolbar(aU), 0))
            } catch (UU) {
              return !1
            }
          }
          _callLoadToolbar(UU) {
            const uU = nF.ph_load_toolbar || nF.ph_load_editor;
            !yF(uU) && vF(uU) ? uU(UU, this.instance) : XW.warn("No toolbar load function found")
          }
          loadToolbar(UU) {
            const uU = !!(null == Du ? void 0 : Du.getElementById("__POSTHOG_TOOLBAR__"));
            if (!wu || uU) return !1;
            const FU = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              tU = Ca(Ca({
                token: this.instance.config.token
              }, UU), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, FU ? {
                instrument: !1
              } : {});
            if (wu.localStorage.setItem(MW, JSON.stringify(Ca(Ca({}, tU), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(tU);
            else if (0 === this._getToolbarState()) {
              var aU, gU;
              this._setToolbarState(1), null === (aU = nF.__PosthogExtensions__) || void 0 === aU || null === (gU = aU.loadExternalDependency) || void 0 === gU || gU.call(aU, this.instance, "toolbar", (UU => {
                if (UU) return XW.error("[Toolbar] Failed to load", UU), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(tU)
              })), wp(wu, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(tU)
              }))
            }
            return !0
          }
          _loadEditor(UU) {
            return this.loadToolbar(UU)
          }
          maybeLoadEditor() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(UU, uU, FU)
          }
        }
      },
      OK = Ca({
        experiments: class UU {
          get _config() {
            return this._instance.config
          }
          constructor(uU) {
            var FU = this;
            this._instance = uU, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              FU.getWebExperiments((uU => {
                UU._logInfo("retrieved web experiments from the server"), FU._flagToExperiments = new Map, uU.forEach((uU => {
                  if (uU.feature_flag_key) {
                    var tU;
                    FU._flagToExperiments && (UU._logInfo("setting flag key ", uU.feature_flag_key, " to web experiment ", uU), null === (tU = FU._flagToExperiments) || void 0 === tU || tU.set(uU.feature_flag_key, uU));
                    const aU = FU._instance.getFeatureFlag(uU.feature_flag_key);
                    PF(aU) && uU.variants[aU] && FU._applyTransforms(uU.name, aU, uU.variants[aU].transforms)
                  } else if (uU.variants)
                    for (const aU in uU.variants) {
                      const tU = uU.variants[aU];
                      UU._matchesTestVariant(tU, FU._instance) && FU._applyTransforms(uU.name, aU, tU.transforms)
                    }
                }))
              }), uU)
            }, this._instance.onFeatureFlags((UU => {
              this.onFeatureFlags(UU)
            }))
          }
          initialize() {}
          onFeatureFlags(uU) {
            if (this._is_bot()) UU._logInfo(pK);
            else if (!this._config.disable_web_experiments) {
              if (yF(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              UU._logInfo("applying feature flags", uU), uU.forEach((UU => {
                var uU;
                if (this._flagToExperiments && (null === (uU = this._flagToExperiments) || void 0 === uU ? void 0 : uU.has(UU))) {
                  var FU;
                  const uU = this._instance.getFeatureFlag(UU),
                    tU = null === (FU = this._flagToExperiments) || void 0 === FU ? void 0 : FU.get(UU);
                  uU && (null == tU ? void 0 : tU.variants[uU]) && this._applyTransforms(tU.name, uU, tU.variants[uU].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const uU = UU.getWindowLocation();
            if (null == uU ? void 0 : uU.search) {
              const FU = fN(null == uU ? void 0 : uU.search, "__experiment_id"),
                tU = fN(null == uU ? void 0 : uU.search, "__experiment_variant");
              FU && tU && (UU._logInfo(`previewing web experiments ${FU} && ${tU}`), this.getWebExperiments((UU => {
                this._showPreviewWebExperiment(parseInt(FU), tU, UU)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(UU, uU, FU) {
            if (this._config.disable_web_experiments && !FU) return UU([]);
            const tU = this._instance.get_property("$web_experiments");
            if (tU && !uU) return UU(tU);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: uU => UU(200 === uU.statusCode && uU.json && uU.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(uU, FU, tU) {
            const aU = tU.filter((UU => UU.id === uU));
            aU && aU.length > 0 && (UU._logInfo(`Previewing web experiment [${aU[0].name}] with variant [${FU}]`), this._applyTransforms(aU[0].name, FU, aU[0].variants[FU].transforms))
          }
          static _matchesTestVariant(uU, FU) {
            return !yF(uU.conditions) && UU._matchUrlConditions(uU, FU) && UU._matchUTMConditions(uU)
          }
          static _matchUrlConditions(uU, FU) {
            var tU;
            if (yF(uU.conditions) || yF(null === (tU = uU.conditions) || void 0 === tU ? void 0 : tU.url)) return !0;
            const aU = UU.getWindowLocation();
            if (aU) {
              var gU, pU, nU;
              const UU = zn(FU, aU.href);
              return !(null === (gU = uU.conditions) || void 0 === gU ? void 0 : gU.url) || nK[null !== (pU = null === (nU = uU.conditions) || void 0 === nU ? void 0 : nU.urlMatchType) && void 0 !== pU ? pU : "icontains"](uU.conditions.url, UU)
            }
            return !1
          }
          static getWindowLocation() {
            return null == wu ? void 0 : wu.location
          }
          static _matchUTMConditions(UU) {
            var uU;
            if (yF(UU.conditions) || yF(null === (uU = UU.conditions) || void 0 === uU ? void 0 : uU.utm)) return !0;
            const FU = YN();
            if (FU.utm_source) {
              var tU, aU, gU, pU, nU, NU, dU, AU;
              const uU = !(null === (tU = UU.conditions) || void 0 === tU || null === (tU = tU.utm) || void 0 === tU ? void 0 : tU.utm_campaign) || (null === (aU = UU.conditions) || void 0 === aU || null === (aU = aU.utm) || void 0 === aU ? void 0 : aU.utm_campaign) == FU.utm_campaign,
                oU = !(null === (gU = UU.conditions) || void 0 === gU || null === (gU = gU.utm) || void 0 === gU ? void 0 : gU.utm_source) || (null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.utm) || void 0 === pU ? void 0 : pU.utm_source) == FU.utm_source,
                WU = !(null === (nU = UU.conditions) || void 0 === nU || null === (nU = nU.utm) || void 0 === nU ? void 0 : nU.utm_medium) || (null === (NU = UU.conditions) || void 0 === NU || null === (NU = NU.utm) || void 0 === NU ? void 0 : NU.utm_medium) == FU.utm_medium,
                KU = !(null === (dU = UU.conditions) || void 0 === dU || null === (dU = dU.utm) || void 0 === dU ? void 0 : dU.utm_term) || (null === (AU = UU.conditions) || void 0 === AU || null === (AU = AU.utm) || void 0 === AU ? void 0 : AU.utm_term) == FU.utm_term;
              return uU && WU && KU && oU
            }
            return !1
          }
          static _logInfo(UU) {
            for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
            kp.info(`[WebExperiments] ${UU}`, FU)
          }
          _applyTransforms(uU, FU, tU) {
            this._is_bot() ? UU._logInfo(pK) : "control" !== FU ? tU.forEach((tU => {
              if (tU.selector) {
                var aU;
                UU._logInfo(`applying transform of variant ${FU} for experiment ${uU} `, tU);
                const gU = null === (aU = document) || void 0 === aU ? void 0 : aU.querySelectorAll(tU.selector);
                null == gU || gU.forEach((UU => {
                  const uU = UU;
                  tU.html && (uU.innerHTML = tU.html), tU.css && uU.setAttribute("style", tU.css)
                }))
              }
            })) : UU._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Vu && this._instance ? Fo(Vu, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, rK),
      TK = {
        conversations: class {
          constructor(UU) {
            this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(UU) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = UU.ok, !UU.ok) return;
            const uU = UU.config.conversations;
            yF(uU) || (JF(uU) ? this._isConversationsEnabled = uU : (this._isConversationsEnabled = uU.enabled, this._remoteConfig = uU), this.loadIfEnabled())
          }
          reset() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Yp(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const UU = null == nF ? void 0 : nF.__PosthogExtensions__;
            if (UU && !GF(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const uU = UU.initConversations;
                  if (uU) return this._completeInitialization(uU), void(this._isInitializing = !1);
                  const FU = UU.loadExternalDependency;
                  if (!FU) return void this._handleLoadError(Mu);
                  FU(this._instance, "conversations", (uU => {
                    uU || !UU.initConversations ? this._handleLoadError("Could not load conversations script", uU) : this._completeInitialization(UU.initConversations), this._isInitializing = !1
                  }))
                } catch (UU) {
                  this._handleLoadError("Error initializing conversations", UU), this._isInitializing = !1
                }
              } else NK.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(UU) {
            if (this._remoteConfig) try {
              this._conversationsManager = UU(this._remoteConfig, this._instance), this._loadFailed = !1, NK.info("Conversations loaded successfully")
            } catch (UU) {
              this._handleLoadError("Error completing conversations initialization", UU)
            } else NK.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(UU, uU) {
            NK.error(UU, uU), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : NK.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !EF(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Yp(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : GF(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? yF(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == nF ? void 0 : nF.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var UU, uU;
            return null !== (UU = null === (uU = this._conversationsManager) || void 0 === uU ? void 0 : uU.isVisible()) && void 0 !== UU && UU
          }
          sendMessage(UU, uU, FU) {
            var tU = this;
            return fF((function*() {
              return tU._conversationsManager ? tU._conversationsManager.sendMessage(UU, uU, FU) : (NK.warn(dK), null)
            }))()
          }
          getMessages(UU, uU) {
            var FU = this;
            return fF((function*() {
              return FU._conversationsManager ? FU._conversationsManager.getMessages(UU, uU) : (NK.warn(dK), null)
            }))()
          }
          markAsRead(UU) {
            var uU = this;
            return fF((function*() {
              return uU._conversationsManager ? uU._conversationsManager.markAsRead(UU) : (NK.warn(dK), null)
            }))()
          }
          getTickets(UU) {
            var uU = this;
            return fF((function*() {
              return uU._conversationsManager ? uU._conversationsManager.getTickets(UU) : (NK.warn(dK), null)
            }))()
          }
          requestRestoreLink(UU) {
            var uU = this;
            return fF((function*() {
              return uU._conversationsManager ? uU._conversationsManager.requestRestoreLink(UU) : (NK.warn(dK), null)
            }))()
          }
          restoreFromToken(UU) {
            var uU = this;
            return fF((function*() {
              return uU._conversationsManager ? uU._conversationsManager.restoreFromToken(UU) : (NK.warn(dK), null)
            }))()
          }
          restoreFromUrlToken() {
            var UU = this;
            return fF((function*() {
              return UU._conversationsManager ? UU._conversationsManager.restoreFromUrlToken() : (NK.warn(dK), null)
            }))()
          }
          getCurrentTicketId() {
            var UU, uU;
            return null !== (UU = null === (uU = this._conversationsManager) || void 0 === uU ? void 0 : uU.getCurrentTicketId()) && void 0 !== UU ? UU : null
          }
          getWidgetSessionId() {
            var UU, uU;
            return null !== (UU = null === (uU = this._conversationsManager) || void 0 === uU ? void 0 : uU.getWidgetSessionId()) && void 0 !== UU ? UU : null
          }
          _onIdentityChanged() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.setIdentity()
          }
          _onIdentityCleared() {
            var UU;
            null === (UU = this._conversationsManager) || void 0 === UU || UU.clearIdentity()
          }
        }
      },
      HK = {
        logs: class extends bK {
          constructor(UU) {
            super({
              get() {
                var uU;
                return null == UU || null === (uU = UU.config) || void 0 === uU ? void 0 : uU.logs
              },
              captureHintKey: RU,
              get remoteConfigWillArrive() {
                var uU, FU;
                return !(null === (uU = UU._shouldDisableFlags) || void 0 === uU ? void 0 : uU.call(UU)) || !!(null === (FU = nF._POSTHOG_REMOTE_CONFIG) || void 0 === FU || null === (FU = FU[UU.config.token]) || void 0 === FU ? void 0 : FU.config)
              }
            }, (() => function(UU) {
              var uU;
              const FU = {};
              if (FU.distinctId = UU.get_distinct_id(), UU.sessionManager) {
                const {
                  sessionId: uU,
                  windowId: tU,
                  sessionStartTimestamp: aU,
                  lastActivityTimestamp: gU
                } = UU.sessionManager.checkAndGetSessionAndWindowId(!0);
                FU.sessionId = uU, FU.windowId = tU, yF(aU) || (FU.sessionStartTimestamp = aU), yF(gU) || (FU.lastActivityTimestamp = gU)
              }
              if ((null == nF || null === (uU = nF.location) || void 0 === uU ? void 0 : uU.href) && (FU.currentUrl = UU.config.disable_capture_url_hashes ? oa(nF.location.href) : nF.location.href), UU.featureFlags) {
                const uU = UU.featureFlags.getFlags();
                uU && uU.length > 0 && (FU.activeFeatureFlags = uU)
              }
              return FU
            }(UU))), this._instance = UU, this.name = Eo, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const UU = Bp("[logs]"),
              uU = null == nF ? void 0 : nF.__PosthogExtensions__;
            if (!uU) return void UU.error("PostHog Extensions not found.");
            const FU = uU.loadExternalDependency;
            if (FU) return UU => {
              FU(this._instance, "logs", (FU => {
                const tU = uU.logs;
                UU(FU, (null == tU ? void 0 : tU.initializeLogs) ? {
                  initialize: UU => tU.initializeLogs(UU),
                  replay(UU, uU) {
                    var FU;
                    return null === (FU = tU.replayConsoleBuffer) || void 0 === FU ? void 0 : FU.call(tU, UU, uU)
                  }
                } : void 0)
              }))
            };
            UU.error(Mu)
          }
        }
      },
      mK = {
        metrics: class {
          constructor(UU) {
            this._instance = UU, this._logger = Bp("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var UU;
            if (this._disposed) return;
            const uU = !!(null === (UU = this._instance.config.metrics) || void 0 === UU ? void 0 : UU.network);
            uU && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (UU => {
              let uU = !0;
              const FU = () => uU ? (UU => {
                  var uU;
                  const FU = null === (uU = UU.config.metrics) || void 0 === uU ? void 0 : uU.network;
                  return !0 === FU ? {} : FU || void 0
                })(UU) : void 0,
                tU = hK(UU, FU),
                aU = EK(UU, FU);
              return () => {
                uU = !1, tU(), aU()
              }
            })(this._instance) : !uU && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var UU;
            const uU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.config) || void 0 === UU ? void 0 : UU.metrics;
            var FU;
            return this._core && this._resolvedFrom === uU || (null === (FU = this._core) || void 0 === FU || FU.reset(), this._resolvedFrom = uU, this._core = new rp(this._createHost(), function(UU) {
              var uU, FU, tU, aU, gU;
              const pU = null == UU ? void 0 : UU.resourceAttributes;
              return {
                serviceName: null !== (uU = null == pU ? void 0 : pU["service.name"]) && void 0 !== uU ? uU : null == UU ? void 0 : UU.serviceName,
                serviceVersion: null !== (FU = null == pU ? void 0 : pU["service.version"]) && void 0 !== FU ? FU : null == UU ? void 0 : UU.serviceVersion,
                environment: null !== (tU = null == pU ? void 0 : pU["deployment.environment"]) && void 0 !== tU ? tU : null == UU ? void 0 : UU.environment,
                resourceAttributes: pU,
                beforeSend: null == UU ? void 0 : UU.beforeSend,
                flushIntervalMs: null !== (aU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== aU ? aU : 1e4,
                maxSeriesPerFlush: null !== (gU = null == UU ? void 0 : UU.maxSeriesPerFlush) && void 0 !== gU ? gU : 1e3
              }
            }(uU), this._logger)), this._core
          }
          count(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              FU = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(UU, uU, FU)
          }
          gauge(UU, uU, FU) {
            this._getCore().gauge(UU, uU, FU)
          }
          histogram(UU, uU, FU) {
            this._getCore().histogram(UU, uU, FU)
          }
          flush(UU) {
            if (!this._core) return Promise.resolve();
            if (UU) {
              const uU = this._core.drainWindow();
              return uU && this._sendMetricsBatch(uU, UU), Promise.resolve()
            }
            return this._core.flush().catch((UU => this._logger.error("PostHog metrics flush failed:", UU)))
          }
          reset() {
            var UU;
            null === (UU = this._core) || void 0 === UU || UU.reset()
          }
          dispose() {
            var UU, uU;
            this._disposed = !0, null === (UU = this._stopNetworkMetrics) || void 0 === UU || UU.call(this), this._stopNetworkMetrics = void 0, null === (uU = this._core) || void 0 === uU || uU.reset()
          }
          _createHost() {
            const UU = this._instance,
              uU = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !UU.is_capturing()
              },
              _sendMetricsBatch: UU => uU._sendMetricsBatch(UU),
              getLibraryId: () => gU.LIB_NAME,
              getLibraryVersion: () => gU.LIB_VERSION
            }
          }
          _sendMetricsBatch(UU, uU) {
            return new Promise((FU => {
              let tU = !1;
              const aU = UU => {
                  tU || (tU = !0, clearTimeout(gU), FU(UU))
                },
                gU = setTimeout((() => aU({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Ca(Ca({
                method: "POST",
                url: this._metricsUrl(),
                data: UU,
                compression: "best-available",
                batchKey: "metrics"
              }, uU && {
                transport: uU
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(UU) {
                  const uU = UU.statusCode;
                  if (uU >= 200 && 300 > uU) aU({
                    kind: "ok"
                  });
                  else if (413 === uU) aU({
                    kind: "too-large"
                  });
                  else if (0 !== uU && 408 !== uU && 429 !== uU && 500 > uU) aU({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${uU}`)
                  });
                  else {
                    var FU;
                    aU({
                      kind: "retry-later",
                      error: null !== (FU = UU.error) && void 0 !== FU ? FU : new Error(`metrics request failed with status ${uU}`)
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
      wK = {
        webMCP: class {
          constructor(UU) {
            this._instance = UU, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const UU = null == Du ? void 0 : Du.modelContext;
            if (!UU || !vF(UU.registerTool)) return;
            const uU = yK.get(UU);
            if (uU) return uU.instances.add(this._instance), void(this._isPatched = !0);
            const FU = {
                instances: new Set([this._instance])
              },
              tU = UU.registerTool,
              aU = this;
            AW(UU, "registerTool", (UU => {
              const uU = UU;
              return function(UU) {
                let tU = UU;
                for (var gU = arguments.length, pU = new Array(gU > 1 ? gU - 1 : 0), nU = 1; nU < gU; nU++) pU[nU - 1] = arguments[nU];
                try {
                  tU = aU._wrapTool(UU, FU)
                } catch (FU) {
                  return uU.call(this, UU, ...pU)
                }
                return uU.call(this, tU, ...pU)
              }
            })), UU.registerTool !== tU && (yK.set(UU, FU), this._isPatched = !0)
          }
          _wrapTool(UU, uU) {
            if (!UU || !vF(UU.execute)) return UU;
            const FU = UU.execute,
              tU = this,
              {
                tool: aU,
                injected: gU
              } = function(UU, uU) {
                const FU = {
                    intent: !1,
                    model: !1
                  },
                  tU = UU.inputSchema;
                if (! function(UU) {
                    return !!GF(UU) || iF(UU) && Object.keys(UU).every((UU => cK.has(UU) || UU.startsWith("x-"))) && !0 !== UU.additionalProperties && !iF(UU.additionalProperties) && (!UU.type || "object" === UU.type) && (!UU.properties || iF(UU.properties)) && (!UU.required || CF(UU.required))
                  }(tU)) return {
                  tool: ZK(UU),
                  injected: FU
                };
                const aU = (null == tU ? void 0 : tU.properties) || {},
                  gU = UU => SK(aU, UU) || CF(null == tU ? void 0 : tU.required) && tU.required.includes(UU);
                if (FU.intent = uU.intent && !gU("context"), FU.model = uU.model && !gU("llm_model"), !FU.intent && !FU.model) return {
                  tool: ZK(UU),
                  injected: FU
                };
                const pU = Ca({}, aU),
                  nU = CF(null == tU ? void 0 : tU.required) ? [...tU.required] : [];
                return FU.intent && (pU.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, nU.includes("context") || nU.push("context")), FU.model && (pU.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, nU.includes("llm_model") || nU.push("llm_model")), {
                  tool: ZK(UU, Ca(Ca({}, tU), {}, {
                    type: (null == tU ? void 0 : tU.type) || "object",
                    properties: pU,
                    required: nU
                  })),
                  injected: FU
                }
              }(UU, function(UU) {
                const uU = {
                  intent: !1,
                  model: !1
                };
                for (const FU of UU.instances) {
                  const UU = JK(FU.config.capture_webmcp);
                  uU.intent || (uU.intent = !0 === (null == UU ? void 0 : UU.intent)), uU.model || (uU.model = !0 === (null == UU ? void 0 : UU.model))
                }
                return uU
              }(uU));
            return Object.defineProperty(aU, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var pU = arguments.length, nU = new Array(pU), NU = 0; NU < pU; NU++) nU[NU] = arguments[NU];
                const dU = new Date,
                  AU = function(UU, uU) {
                    if (!iF(UU)) return {};
                    try {
                      const FU = uU.intent ? jK(UU.context, 2048, !0) : void 0,
                        tU = uU.model ? jK(UU.llm_model, 256) : void 0;
                      return Ca(Ca({}, FU && "{}" !== FU ? {
                        intent: FU
                      } : {}), tU && "unknown" !== tU.toLowerCase() ? {
                        model: tU
                      } : {})
                    } catch (UU) {
                      return {}
                    }
                  }(nU[0], gU),
                  oU = function(UU, uU) {
                    const FU = UU[0];
                    if (!iF(FU)) return UU;
                    try {
                      const tU = uU.intent && SK(FU, "context"),
                        aU = uU.model && SK(FU, "llm_model");
                      if (!tU && !aU) return UU;
                      const gU = Ca({}, FU);
                      return tU && delete gU.context, aU && delete gU.llm_model, [gU, ...UU.slice(1)]
                    } catch (uU) {
                      return UU
                    }
                  }(nU, gU);
                let WU;
                try {
                  WU = FU.apply(this === aU ? UU : this, oU)
                } catch (UU) {
                  throw tU._captureToolCall(uU, aU, dU, !0, AU), UU
                }
                return (KU = WU) && "function" == typeof KU.then ? Promise.resolve(WU).then((UU => (tU._captureToolCall(uU, aU, dU, QK(UU), AU), UU)), (UU => {
                  throw tU._captureToolCall(uU, aU, dU, !0, AU), UU
                })) : (tU._captureToolCall(uU, aU, dU, QK(WU), AU), WU);
                var KU
              }
            }), aU
          }
          _captureToolCall(UU, uU, FU, tU, aU) {
            const gU = Date.now() - FU.getTime();
            for (const pU of UU.instances) {
              const nU = JK(pU.config.capture_webmcp);
              if (nU) try {
                pU.capture("$mcp_tool_call", Ca(Ca({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: uU.name,
                  $mcp_resource_name: uU.name,
                  $mcp_tool_description: uU.description,
                  $mcp_server_name: null == UF ? void 0 : UF.hostname,
                  $mcp_duration_ms: gU,
                  $mcp_is_error: tU
                }, nU.intent && aU.intent ? {
                  $mcp_intent: aU.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), nU.model && aU.model ? {
                  $mcp_llm_model: aU.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: FU
                })
              } catch (UU) {
                continue
              }
            }
          }
        }
      };
    Do.__defaultExtensionClasses = Ca({}, Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca(Ca({}, rK), IK), kK), BK), MK), XK), fK), RK), lK), OK), TK), HK), mK), wK));
    const YK = function() {
      gU.SDK_DIST_CHANNEL = "npm";
      const UU = Jo[To] = new Do;
      return function() {
        function UU() {
          UU.done || (UU.done = !0, fA = !1, Xp(Jo, (function(UU) {
            UU._dom_loaded()
          })))
        }(null == Du ? void 0 : Du.addEventListener) ? "complete" === Du.readyState ? UU() : wp(Du, "DOMContentLoaded", UU, {
          capture: !1
        }): wu && kp.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), UU
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);