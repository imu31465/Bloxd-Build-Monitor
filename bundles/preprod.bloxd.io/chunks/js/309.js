export const id = 309;
export const ids = [309];
export const modules = {
  43001: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => Vo,
      g: () => wQ
    });
    const KF = "0.9.4",
      sF = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: KF
      };
    var AF = sF;
    const uF = "$early_access_features",
      iF = "$active_feature_flags",
      bF = "$feature_flag_details",
      oF = "$feature_flag_errors",
      rF = "$feature_flag_evaluated_at",
      GF = "$feature_flag_request_id",
      kF = "$minimal_flag_called_events",
      QF = "$enabled_feature_flags",
      YF = "$stored_group_properties",
      zF = "$stored_person_properties",
      BF = "$flag_call_reported",
      JF = "$flag_call_reported_session_id",
      SF = "$feature_flag_payloads",
      VF = "$override_feature_flags",
      tF = "$override_feature_flag_payloads",
      RF = "visibilitychange",
      pF = "$people_distinct_id",
      fF = "distinct_id",
      MF = "$device_id",
      eF = "$device_model",
      DF = "__alias",
      LF = "__cmpns",
      CF = "$fbc",
      xF = "$fbc_persistence",
      aF = "$fbp",
      qF = "$fbp_persistence",
      PF = "__timers",
      TF = "$autocapture_disabled_server_side",
      dF = "$heatmaps_enabled_server_side",
      XF = "$exception_capture_enabled_server_side",
      yF = "$error_tracking_suppression_rules",
      lF = "$error_tracking_capture_extension_exceptions",
      HF = "$web_vitals_enabled_server_side",
      OF = "$dead_clicks_enabled_server_side",
      UF = "$product_tours_enabled_server_side",
      hF = "$logs_capture_enabled_server_side",
      mF = "$web_vitals_allowed_metrics",
      nF = "$session_recording_remote_config",
      ZF = "$session_recording_enabled_server_side",
      jF = "$replay_sample_rate",
      NF = "$replay_override_sampling",
      wF = "$replay_override_linked_flag",
      EF = "$replay_override_url_trigger",
      gF = "$replay_override_event_trigger",
      WF = "$sesid",
      vF = "$session_is_sampled",
      Fc = "$session_past_minimum_duration",
      cc = "$session_recording_url_trigger_activated_session",
      Ic = "$session_recording_event_trigger_activated_session",
      Kc = "$debug_first_full_snapshot_timestamp",
      sc = "$sess_rec_flush_size",
      Ac = "$groups",
      uc = "$surveys",
      ic = "$surveys_loaded_at",
      bc = "$surveys_activated",
      oc = "$surveys_activated_session",
      rc = "$surveys_activated_timestamps",
      Gc = "ph_product_tours",
      kc = "$product_tours_activated",
      Qc = "$product_tours_activated_session",
      Yc = "$conversations_widget_session_id",
      zc = "$conversations_ticket_id",
      Bc = "$conversations_widget_state",
      Jc = "$conversations_user_traits",
      Sc = "$user_state",
      Vc = "$client_session_props",
      tc = "$capture_rate_limit",
      Rc = "$initial_campaign_params",
      pc = "$initial_referrer_info",
      fc = "$initial_person_info",
      Mc = "$epp",
      ec = "$posthog_cookieless",
      Dc = "$cookieless_mode",
      Lc = "$sdk_debug_extensions_init_method",
      Cc = "$sdk_debug_extensions_init_time_ms",
      xc = "$sdk_debug_recording_script_not_loaded",
      ac = "$sdk_debug_replay_stale_config",
      qc = "$sdk_debug_replay_event_trigger_status",
      Pc = "$sdk_debug_replay_linked_flag_trigger_status",
      Tc = "$sdk_debug_replay_matched_recording_trigger_groups",
      dc = "$sdk_debug_replay_pending_trigger_conditions",
      Xc = "$sdk_debug_replay_remote_trigger_matching_config",
      yc = "$sdk_debug_replay_trigger_groups_count",
      lc = "$sdk_debug_replay_url_trigger_status",
      Hc = "$session_recording_start_reason",
      Oc = "PostHog loadExternalDependency extension not found.",
      Uc = "anonymous",
      hc = "identified",
      mc = "identified_only",
      nc = "beforeunload",
      Zc = "$pageview",
      jc = "$pageleave",
      Nc = "$identify",
      wc = "$groupidentify",
      Ec = "u" > typeof window ? window : void 0,
      gc = "u" > typeof globalThis ? globalThis : Ec,
      Wc = null == gc ? void 0 : gc.navigator,
      vc = null == gc ? void 0 : gc.document,
      FI = null == gc ? void 0 : gc.location,
      cI = null == gc ? void 0 : gc.fetch,
      II = (null == gc ? void 0 : gc.XMLHttpRequest) && "withCredentials" in new gc.XMLHttpRequest ? gc.XMLHttpRequest : void 0,
      KI = null == gc ? void 0 : gc.AbortController,
      sI = null == gc ? void 0 : gc.CompressionStream,
      AI = null == Wc ? void 0 : Wc.userAgent,
      uI = "undefined" != typeof globalThis ? globalThis : Ec;
    uI && "undefined" == typeof self && (uI.self = uI), uI && "undefined" == typeof File && (uI.File = function() {});
    const iI = null != Ec ? Ec : {};
    var bI = function(FF) {
        return FF.AnonymousId = "anonymous_id", FF.DistinctId = "distinct_id", FF.Props = "props", FF.EnablePersonProcessing = "enable_person_processing", FF.PersonMode = "person_mode", FF.FeatureFlagDetails = "feature_flag_details", FF.FeatureFlags = "feature_flags", FF.FeatureFlagPayloads = "feature_flag_payloads", FF.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", FF.BootstrapFeatureFlags = "bootstrap_feature_flags", FF.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", FF.OverrideFeatureFlags = "override_feature_flags", FF.Queue = "queue", FF.AiQueue = "ai_queue", FF.AiCaptureQueue = "ai_capture_queue", FF.LogsQueue = "logs_queue", FF.OptedOut = "opted_out", FF.SessionId = "session_id", FF.SessionStartTimestamp = "session_start_timestamp", FF.SessionLastTimestamp = "session_timestamp", FF.PersonProperties = "person_properties", FF.GroupProperties = "group_properties", FF.InstalledAppBuild = "installed_app_build", FF.InstalledAppVersion = "installed_app_version", FF.SessionReplay = "session_replay", FF.PushRegistered = "push_registered", FF.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", FF.SurveyLastSeenDate = "survey_last_seen_date", FF.SurveysInProgress = "surveys_in_progress", FF.SurveysSeen = "surveys_seen", FF.Surveys = "surveys", FF.RemoteConfig = "remote_config", FF.FlagsEndpointWasHit = "flags_endpoint_was_hit", FF.DeviceId = "device_id", FF
      }({}),
      oI = function(FF) {
        return FF.GZipJS = "gzip-js", FF.Base64 = "base64", FF
      }({});
    const rI = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      GI = ["token"];

    function kI(FF, cF) {
      return -1 !== FF.indexOf(cF)
    }
    const QI = function(FF) {
        return FF.trim()
      },
      YI = function(FF) {
        return FF.replace(/^\$/, "")
      };

    function zI(FF) {
      var cF;
      const IF = [];
      return null !== (cF = JSON.stringify(FF, (function(FF, cF) {
        if ("bigint" == typeof cF) return cF.toString();
        if ("function" != typeof cF && "symbol" != typeof cF) {
          if (cF instanceof Error) return {
            name: cF.name,
            message: cF.message,
            stack: cF.stack
          };
          if (cF && "object" == typeof cF) {
            for (; IF.length > 0 && IF[IF.length - 1] !== this;) IF.pop();
            if (IF.includes(cF)) return "[Circular]";
            IF.push(cF)
          }
          return cF
        }
      }))) && void 0 !== cF ? cF : "null"
    }
    const BI = Object.prototype,
      JI = BI.hasOwnProperty,
      SI = BI.toString,
      VI = Array.isArray || function(FF) {
        return "[object Array]" === SI.call(FF)
      },
      tI = FF => "function" == typeof FF,
      RI = FF => FF === Object(FF) && !VI(FF),
      pI = FF => {
        if (RI(FF)) {
          for (const cF in FF)
            if (JI.call(FF, cF)) return !1;
          return !0
        }
        return !1
      },
      fI = FF => void 0 === FF,
      MI = FF => "[object String]" == SI.call(FF),
      eI = FF => MI(FF) && 0 === FF.trim().length,
      DI = FF => null === FF,
      LI = FF => fI(FF) || DI(FF),
      CI = FF => "[object Number]" == SI.call(FF) && FF == FF,
      xI = FF => CI(FF) && FF > 0,
      aI = FF => "[object Boolean]" === SI.call(FF),
      qI = FF => kI(rI, FF),
      PI = FF => kI(GI, FF);

    function TI(FF) {
      return null === FF || "object" != typeof FF
    }

    function dI(FF, cF) {
      return {}.toString.call(FF) === `[object ${cF}]`
    }

    function XI(FF) {
      switch ({}.toString.call(FF)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return lI(FF, Error)
      }
    }

    function yI(FF) {
      return "u" > typeof Event && lI(FF, Event)
    }

    function lI(FF, cF) {
      try {
        return FF instanceof cF
      } catch (FF) {
        return !1
      }
    }
    const HI = [!0, "true", 1, "1", "yes"],
      OI = FF => kI(HI, FF),
      UI = [!1, "false", 0, "0", "no"];

    function hI(FF, cF, IF, KF, sF, AF, uF) {
      try {
        var iF = FF[AF](uF),
          bF = iF.value
      } catch (FF) {
        return void IF(FF)
      }
      iF.done ? cF(bF) : Promise.resolve(bF).then(KF, sF)
    }

    function mI(FF) {
      return function() {
        var cF = this,
          IF = arguments;
        return new Promise((function(KF, sF) {
          var AF = FF.apply(cF, IF);

          function uF(FF) {
            hI(AF, KF, sF, uF, iF, "next", FF)
          }

          function iF(FF) {
            hI(AF, KF, sF, uF, iF, "throw", FF)
          }
          uF(void 0)
        }))
      }
    }
    const nI = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ZI = new Map,
      jI = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!FF) return !1;
        const IF = function(FF, cF) {
            let IF = "";
            for (let KF = 0; cF.length > KF; KF++) {
              const FF = cF[KF];
              IF += FF.length + ":" + FF
            }
            return FF.length + ":" + FF + "|" + cF.length + ":" + IF
          }(FF, cF),
          KF = ZI.get(IF);
        if (void 0 !== KF) return KF;
        const sF = FF.toLowerCase(),
          AF = nI.concat(cF).some((FF => -1 !== sF.indexOf(FF.toLowerCase())));
        return 256 > ZI.size || ZI.clear(), ZI.set(IF, AF), AF
      };

    function NI(FF, cF, IF, KF, sF) {
      return cF > IF && (KF.warn("min cannot be greater than max."), cF = IF), CI(FF) ? FF > IF ? (KF.warn(" cannot be  greater than max: " + IF + ". Using max value instead."), IF) : cF > FF ? (KF.warn(" cannot be less than min: " + cF + ". Using min value instead."), cF) : FF : (KF.warn(" must be a number. using max or fallback. max: " + IF + ", fallback: " + sF), NI(null != sF ? sF : IF, cF, IF, KF))
    }
    var wI = class {
      constructor(FF) {
        this._buckets = {}, this._onBucketRateLimited = FF._onBucketRateLimited, this._bucketSize = NI(FF.bucketSize, 0, 100, FF._logger), this._refillRate = NI(FF.refillRate, 0, this._bucketSize, FF._logger), this._refillInterval = NI(FF.refillInterval, 0, 864e5, FF._logger)
      }
      _applyRefill(FF, cF) {
        const IF = Math.floor((cF - FF.lastAccess) / this._refillInterval);
        IF > 0 && (FF.tokens = Math.min(FF.tokens + IF * this._refillRate, this._bucketSize), FF.lastAccess = FF.lastAccess + IF * this._refillInterval)
      }
      consumeRateLimit(FF) {
        var cF;
        const IF = Date.now(),
          KF = String(FF);
        let sF = this._buckets[KF];
        return sF ? this._applyRefill(sF, IF) : (sF = {
          tokens: this._bucketSize,
          lastAccess: IF
        }, this._buckets[KF] = sF), 0 === sF.tokens || (sF.tokens--, 0 === sF.tokens && (null === (cF = this._onBucketRateLimited) || void 0 === cF || cF.call(this, FF)), 0 === sF.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const EI = "Mobile",
      gI = "Android",
      WI = "Tablet",
      vI = "Android Tablet",
      FK = "iPad",
      cK = "Apple Watch",
      IK = "Safari",
      KK = "BlackBerry",
      sK = "Samsung Internet",
      AK = "Chrome",
      uK = "Chrome iOS",
      iK = "Internet Explorer",
      bK = "Internet Explorer Mobile",
      oK = "Opera",
      rK = "Microsoft Edge",
      GK = "Firefox",
      kK = "Firefox iOS",
      QK = "Nintendo",
      YK = "PlayStation",
      zK = "Xbox",
      BK = "Android Mobile",
      JK = "Mobile Safari",
      SK = "Windows",
      VK = "Windows Phone",
      tK = "Nokia",
      RK = "Ouya",
      pK = "Generic " + EI.toLowerCase(),
      fK = "Generic " + WI.toLowerCase(),
      MK = "Konqueror",
      eK = "Oculus Browser",
      DK = "Vivaldi",
      LK = "Yandex",
      CK = "Whale",
      xK = "DuckDuckGo",
      aK = "Pale Moon",
      qK = "Waterfox",
      PK = "Brave",
      TK = "Claude",
      dK = "Codex",
      XK = "ChatGPT",
      yK = "Google Search App",
      lK = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      HK = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      OK = new RegExp(zK, "i"),
      UK = new RegExp("PlayStation \\w+", "i"),
      hK = new RegExp("Nintendo \\w+", "i"),
      mK = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      nK = {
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
      ZK = function(FF, cF, IF, KF) {
        cF = cF || "";
        const sF = function(FF) {
          return (null == FF ? void 0 : FF.brave) ? PK : null
        }(IF);
        return sF || ((null == KF ? void 0 : KF.detectGoogleSearchApp) && kI(FF, "GSA/") ? yK : kI(FF, " OPR/") && kI(FF, "Mini") ? "Opera Mini" : kI(FF, " OPR/") ? oK : mK.test(FF) ? KK : kI(FF, "IEMobile") || kI(FF, "WPDesktop") ? bK : kI(FF, "OculusBrowser") ? eK : kI(FF, "SamsungBrowser") ? sK : kI(FF, "Edge") || kI(FF, "Edg/") ? rK : kI(FF, "Vivaldi/") ? DK : kI(FF, "YaBrowser/") ? LK : kI(FF, "Whale/") ? CK : kI(FF, "DuckDuckGo/") || kI(FF, "Ddg/") ? xK : kI(FF, "Claude/") ? TK : kI(FF, "Codex/") ? dK : kI(FF, "ChatGPT/") ? XK : kI(FF, "FBIOS") ? "Facebook Mobile" : kI(FF, "UCWEB") || kI(FF, "UCBrowser") ? "UC Browser" : kI(FF, "CriOS") ? uK : kI(FF, "CrMo") || kI(FF, AK) ? AK : kI(FF, gI) && kI(FF, IK) ? BK : kI(FF, "FxiOS") ? kK : kI(FF.toLowerCase(), MK.toLowerCase()) ? MK : kI(FF, "Brave/") ? PK : ((FF, cF) => cF && kI(cF, "Apple") || function(FF) {
          return kI(FF, IK) && !kI(FF, AK) && !kI(FF, gI)
        }(FF))(FF, cF) ? kI(FF, EI) ? JK : IK : kI(FF, "PaleMoon/") ? aK : kI(FF, "Waterfox/") ? qK : kI(FF, GK) ? GK : kI(FF, "MSIE") || kI(FF, "Trident/") ? iK : kI(FF, "Gecko") ? GK : "")
      },
      jK = {
        [bK]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [rK]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [AK]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [uK]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [IK]: [lK],
        [JK]: [lK],
        [oK]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [GK]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [kK]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [MK]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [KK]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), lK],
        [BK]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [sK]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [eK]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [DK]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [LK]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [CK]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [PK]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [TK]: [HK],
        [dK]: [HK],
        [XK]: [HK],
        [xK]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [aK]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [qK]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [yK]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [iK]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      NK = function(FF, cF, IF, KF) {
        const sF = ZK(FF, cF, IF, KF),
          AF = jK[sF];
        if (fI(AF)) return null;
        for (let uF = 0; AF.length > uF; uF++) {
          const cF = FF.match(AF[uF]);
          if (cF) return parseFloat(cF[cF.length - 2])
        }
        return null
      },
      wK = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), FF => [zK, FF && FF[1] || ""]],
        [new RegExp(QK, "i"), [QK, ""]],
        [new RegExp(YK, "i"), [YK, ""]],
        [mK, [KK, ""]],
        [new RegExp(SK, "i"), (FF, cF) => {
          if (/Phone/.test(cF) || /WPDesktop/.test(cF)) return [VK, ""];
          if (new RegExp(EI).test(cF) && !/IEMobile\b/.test(cF)) return ["Windows Mobile", ""];
          const IF = /Windows NT ([0-9.]+)/i.exec(cF);
          if (IF && IF[1]) {
            let FF = nK[IF[1]] || "";
            return /arm/i.test(cF) && (FF = "RT"), [SK, FF]
          }
          return [SK, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, FF => FF && FF[3] ? ["iOS", [FF[3], FF[4], FF[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, FF => {
          let cF = "";
          return FF && FF.length >= 3 && (cF = fI(FF[2]) ? FF[3] : FF[2]), ["watchOS", cF]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), FF => FF && FF[2] ? [gI, [FF[2], FF[3], FF[4] || "0"].join(".")] : [gI, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, FF => {
          const cF = ["Mac OS X", ""];
          return FF && FF[1] && (cF[1] = [FF[1], FF[2], FF[3] || "0"].join(".")), cF
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      EK = function(FF) {
        for (let cF = 0; wK.length > cF; cF++) {
          const [IF, KF] = wK[cF], sF = IF.exec(FF), AF = sF && (tI(KF) ? KF(sF, FF) : KF);
          if (AF) return AF
        }
        return ["", ""]
      },
      gK = function(FF) {
        return hK.test(FF) ? QK : UK.test(FF) ? YK : OK.test(FF) ? zK : new RegExp(RK, "i").test(FF) ? RK : new RegExp("(Windows Phone|WPDesktop)", "i").test(FF) ? VK : /iPad/.test(FF) ? FK : /iPod/.test(FF) ? "iPod Touch" : /iPhone/.test(FF) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(FF) ? cK : mK.test(FF) ? KK : /(kobo)\s(ereader|touch)/i.test(FF) ? "Kobo" : new RegExp(tK, "i").test(FF) ? tK : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(FF) || /(kf[a-z]+)( bui|\)).+silk\//i.test(FF) ? "Kindle Fire" : /(Android|ZTE)/i.test(FF) ? new RegExp(EI).test(FF) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(FF) || /pixel[\daxl ]{1,6}/i.test(FF) && !/pixel c/i.test(FF) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(FF) || /lmy47v/i.test(FF) && !/QTAQZ3/i.test(FF) ? gI : vI : new RegExp("(pda|Mobile)", "i").test(FF) ? pK : new RegExp(WI, "i").test(FF) && !new RegExp("Tablet pc", "i").test(FF) ? fK : ""
      },
      WK = function(FF, cF) {
        var IF;
        const KF = gK(FF);
        return KF === FK || KF === vI || "Kobo" === KF || "Kindle Fire" === KF || KF === fK ? WI : KF === QK || KF === zK || KF === YK || KF === RK ? "Console" : KF === cK ? "Wearable" : KF ? EI : "Android" === (null == cF ? void 0 : cF.userAgentDataPlatform) && (null !== (IF = null == cF ? void 0 : cF.maxTouchPoints) && void 0 !== IF ? IF : 0) > 0 ? 600 > Math.min(null !== (sF = null == cF ? void 0 : cF.screenWidth) && void 0 !== sF ? sF : 0, null !== (AF = null == cF ? void 0 : cF.screenHeight) && void 0 !== AF ? AF : 0) / (null !== (uF = null == cF ? void 0 : cF.devicePixelRatio) && void 0 !== uF ? uF : 1) ? EI : WI : "Desktop";
        var sF, AF, uF
      },
      vK = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Fs = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", vK],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", vK],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", vK],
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
      cs = "[Truncated]",
      Is = "[Unserializable]";

    function Ks(FF) {
      let cF = "";
      for (let IF = 0; FF.length > IF; IF++) {
        const KF = FF.charCodeAt(IF);
        if (55296 > KF || KF > 56319) cF += 56320 > KF || KF > 57343 ? FF[IF] : "\ufffd";
        else {
          const KF = FF.charCodeAt(IF + 1);
          56320 > KF || KF > 57343 ? cF += "\ufffd" : (cF += FF[IF] + FF[IF + 1], IF++)
        }
      }
      return cF
    }

    function ss(FF, cF) {
      if (!cF) return FF;
      let IF = [];
      try {
        IF = Object.keys(cF)
      } catch (FF) {
        IF = []
      }
      for (const KF of IF) {
        let IF;
        try {
          IF = cF[KF]
        } catch (FF) {
          IF = Is
        }
        Object.defineProperty(FF, KF, {
          value: IF,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return FF
    }
    Date, Date;
    const As = 3e5;
    var us = class {
      record(FF) {
        if ("too-large" === FF.kind) return;
        if ("retry-later" !== FF.kind) return void this.reset();
        if (!FF.retryAfterMs) return;
        const cF = this.isOpen(),
          IF = Date.now(),
          KF = Math.min(FF.retryAfterMs, As);
        if (!cF) return this._installedAt = IF, void(this._until = IF + KF);
        this._until = Math.max(this._until, Math.min(IF + KF, this._installedAt + As))
      }
      remainingMs() {
        const FF = Date.now();
        if (this._installedAt - 5e3 > FF) return this.reset(), 0;
        const cF = Math.min(As, Math.max(0, this._until - FF));
        return 0 === cF && this.reset(), cF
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
    const is = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function bs(FF, cF) {
      return "string" == typeof(IF = FF) && is.test(IF) ? FF : cF();
      var IF
    }

    function os(FF, cF) {
      const IF = new Error(cF);
      try {
        Object.defineProperty(IF, "name", {
          value: FF,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (FF) {}
      return IF
    }

    function rs(FF) {
      return FF ? FF.split("#")[0] : FF
    }

    function Gs(FF) {
      try {
        return FF()
      } catch (FF) {
        return
      }
    }

    function ks(FF, cF) {
      const IF = setTimeout(FF, cF);
      return null != IF && IF.unref && (null == IF || IF.unref()), IF
    }

    function Qs(FF, cF, IF) {
      return Ys.apply(this, arguments)
    }

    function Ys() {
      return (Ys = mI((function*(FF, cF, IF) {
        let KF;
        try {
          return yield Promise.race([FF, new Promise(((FF, sF) => {
            KF = ks((() => {
              try {
                null == IF || IF(), FF()
              } catch (FF) {
                sF(FF)
              }
            }), cF)
          }))])
        } finally {
          clearTimeout(KF)
        }
      }))).apply(this, arguments)
    }

    function zs(FF) {
      return zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, zs(FF)
    }

    function Bs(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF) {
          if ("object" != zs(FF) || !FF) return FF;
          var cF = FF[Symbol.toPrimitive];
          if (void 0 !== cF) {
            var IF = cF.call(FF, "string");
            if ("object" != zs(IF)) return IF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(FF)
        }(FF);
        return "symbol" == zs(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function Ss(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function Vs(FF) {
      for (var cF = 1; arguments.length > cF; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? Ss(Object(IF), !0).forEach((function(cF) {
          Bs(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Ss(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }
    let ts, Rs, ps, fs;

    function Ms(FF) {
      var cF;
      const IF = globalThis._posthogChunkIds,
        KF = globalThis._debugIds;
      if (!IF && !KF) return;
      const sF = IF ? Object.keys(IF) : [],
        AF = KF ? Object.keys(KF) : [];
      if (fs && es(IF, sF, Rs) && es(KF, AF, ps)) return fs;
      Rs = IF ? Vs({}, IF) : void 0, ps = KF ? Vs({}, KF) : void 0, fs = {}, null !== (cF = ts) && void 0 !== cF || (ts = {});
      const uF = (cF, IF) => {
        for (const sF of cF) {
          const cF = IF[sF];
          if (!cF) continue;
          const AF = null == ts ? void 0 : ts[sF];
          if (AF) {
            fs[AF] = cF;
            continue
          }
          const uF = FF(sF);
          for (let FF = uF.length - 1; FF >= 0; FF--) {
            var KF;
            const IF = null === (KF = uF[FF]) || void 0 === KF ? void 0 : KF.filename;
            if (IF) {
              fs[IF] = cF, ts[sF] = IF;
              break
            }
          }
        }
      };
      return KF && uF(AF, KF), IF && uF(sF, IF), fs
    }

    function es(FF, cF, IF) {
      return FF && IF ? cF.length === Object.keys(IF).length && cF.every((cF => FF[cF] === IF[cF])) : FF === IF
    }
    var Ds = class {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = FF, this.stackParser = cF, this.modifiers = IF
      }
      buildFromUnknown(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = cF && cF.mechanism || {
            handled: !0,
            type: "generic"
          },
          KF = this.buildCoercingContext(IF, cF, 0).apply(FF),
          sF = this.buildParsingContext(cF),
          AF = this.parseStacktrace(KF, sF);
        return {
          $exception_list: this.convertToExceptionList(AF, IF),
          $exception_level: "error"
        }
      }
      modifyFrames(FF) {
        var cF = this;
        return mI((function*() {
          for (const IF of FF) IF.stacktrace && IF.stacktrace.frames && VI(IF.stacktrace.frames) && (IF.stacktrace.frames = yield cF.applyModifiers(IF.stacktrace.frames));
          return FF
        }))()
      }
      coerceFallback(FF) {
        var cF;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (cF = FF.syntheticException) || void 0 === cF ? void 0 : cF.stack,
          synthetic: !0
        }
      }
      parseStacktrace(FF, cF) {
        var IF;
        let KF, sF;
        if (null != FF.cause && (KF = this.parseStacktrace(FF.cause, cF)), "" != FF.stack && null != FF.stack) try {
          sF = this.applyChunkIds(this.stackParser(FF.stack, FF.synthetic ? cF.skipFirstLines : 0), cF.chunkIdMap)
        } catch (FF) {}
        return Vs(Vs({}, FF), {}, {
          cause: KF,
          stack: sF,
          errors: null === (IF = FF.errors) || void 0 === IF ? void 0 : IF.map((FF => this.parseStacktrace(FF, cF)))
        })
      }
      applyChunkIds(FF, cF) {
        return FF.map((FF => (FF.filename && cF && (FF.chunk_id = cF[FF.filename]), FF)))
      }
      applyCoercers(FF, cF) {
        for (const IF of this.coercers)
          if (IF.match(FF)) return IF.coerce(FF, cF);
        return this.coerceFallback(cF)
      }
      applyModifiers(FF) {
        var cF = this;
        return mI((function*() {
          let IF = FF;
          for (const FF of cF.modifiers) IF = yield FF(IF);
          return IF
        }))()
      }
      convertToExceptionList(FF, cF) {
        const IF = [],
          KF = (FF, sF, AF) => {
            var uF;
            const iF = IF.length,
              bF = void 0 === sF ? Vs(Vs({
                type: "string" == typeof cF.type && cF.type.length > 0 ? cF.type : "generic"
              }, "boolean" == typeof cF.handled ? {
                handled: cF.handled
              } : void 0 === cF.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof cF.synthetic ? cF.synthetic : FF.synthetic,
                exception_id: iF
              }) : {
                type: "chained",
                source: AF,
                synthetic: FF.synthetic,
                exception_id: iF,
                parent_id: sF
              },
              oF = {
                type: FF.type,
                value: FF.value,
                mechanism: bF
              };
            FF.stack && (oF.stacktrace = {
              type: "raw",
              frames: FF.stack
            }), IF.push(oF), FF.cause && KF(FF.cause, iF, "cause");
            for (const cF of null !== (uF = FF.errors) && void 0 !== uF ? uF : []) KF(cF, iF, "member")
          };
        return KF(FF), IF
      }
      buildParsingContext(FF) {
        var cF;
        return {
          chunkIdMap: Ms(this.stackParser),
          skipFirstLines: null !== (cF = FF.skipFirstLines) && void 0 !== cF ? cF : 1
        }
      }
      getAggregateErrors(FF) {
        try {
          if (XI(FF)) {
            let IF = Object.getPrototypeOf(FF);
            for (let KF = 0; IF && 100 > KF; KF++) {
              var cF;
              const KF = null === (cF = Object.getOwnPropertyDescriptor(IF, "constructor")) || void 0 === cF ? void 0 : cF.value;
              if ("function" == typeof KF && "AggregateError" === KF.name) {
                const cF = FF.errors;
                return VI(cF) ? cF : void 0
              }
              IF = Object.getPrototypeOf(IF)
            }
          }
        } catch (FF) {}
      }
      buildCoercingContext(FF, cF) {
        var IF = this;
        let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sF = 0,
          AF = 0,
          uF = !1;
        const iF = new Set,
          bF = [],
          oF = {},
          rF = function(FF, cF) {
            let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const rF = GF(cF, KF),
              kF = rF.apply;
            if (rF.apply = cF => {
                bF.push(FF);
                try {
                  return kF(cF)
                } finally {
                  bF.pop()
                }
              }, KF > 4 || KF > 0 && -1 !== bF.indexOf(FF)) return IF.coerceFallback(rF);
            const QF = "object" == typeof FF && null !== FF || "function" == typeof FF;
            if (0 === KF && sF >= 50 || QF && iF.has(FF)) return;
            QF && iF.add(FF), 0 === KF && sF++;
            const YF = IF.getAggregateErrors(FF);
            let zF, BF;
            uF || (uF = !!YF);
            try {
              if (zF = IF.applyCoercers(FF, rF), !zF) throw oF
            } catch (FF) {
              if (FF === oF) return void(0 === KF && sF--);
              if (!uF) throw FF;
              zF = IF.coerceFallback(rF)
            }
            if (!YF || sF >= 50) return zF;
            try {
              BF = YF.length
            } catch (FF) {
              return zF
            }
            if (!Number.isInteger(BF) || 0 > BF || BF > 4294967295) return zF;
            const JF = [];
            for (let uF = 0; 50 > sF && 1e3 > AF && BF > uF; uF++) {
              let KF;
              AF++;
              try {
                KF = rF.next(YF[uF])
              } catch (FF) {
                sF++, KF = IF.coerceFallback(GF(cF + 1))
              }
              KF && JF.push(KF)
            }
            return Vs(Vs({}, zF), {}, {
              errors: JF
            })
          },
          GF = function(IF) {
            let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Vs(Vs({}, cF), {}, {
              syntheticException: 0 == IF ? cF.syntheticException : void 0,
              mechanism: 0 == IF ? FF : {},
              apply(FF) {
                const cF = rF(FF, IF, KF + 1);
                if (!cF) throw oF;
                return cF
              },
              next: FF => rF(FF, IF + 1)
            })
          },
          kF = GF(KF);
        return Vs(Vs({}, kF), {}, {
          apply: FF => {
            var cF;
            return null !== (cF = rF(FF, KF)) && void 0 !== cF ? cF : this.coerceFallback(kF)
          }
        })
      }
    };
    const Ls = /^([a-z][a-z0-9.+-]+):/i,
      Cs = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function xs(FF) {
      if (!FF || "<anonymous>" === FF) return !1;
      const cF = Ls.exec(FF);
      return !cF || Cs.includes(cF[1].toLowerCase())
    }

    function as(FF, cF, IF, KF, sF) {
      const AF = {
        platform: FF,
        filename: cF,
        function: "<anonymous>" === IF ? "?" : IF,
        in_app: xs(cF)
      };
      return fI(KF) || (AF.lineno = KF), fI(sF) || (AF.colno = sF), AF
    }
    const qs = (FF, cF) => {
        const IF = -1 !== FF.indexOf("safari-extension"),
          KF = -1 !== FF.indexOf("safari-web-extension");
        return IF || KF ? [-1 !== FF.indexOf("@") ? FF.split("@")[0] : "?", IF ? `safari-extension:${cF}` : `safari-web-extension:${cF}`] : [FF, cF]
      },
      Ps = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Ts = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      ds = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Xs = (FF, cF) => {
        const IF = Ps.exec(FF);
        if (IF) {
          const [, FF, KF, sF] = IF;
          return as(cF, FF, "?", +KF, +sF)
        }
        const KF = Ts.exec(FF);
        if (KF) {
          if (KF[2] && 0 === KF[2].indexOf("eval")) {
            const FF = ds.exec(KF[2]);
            FF && (KF[2] = FF[1], KF[3] = FF[2], KF[4] = FF[3])
          }
          const [FF, IF] = qs(KF[1] || "?", KF[2]);
          return as(cF, IF, FF, KF[3] ? +KF[3] : void 0, KF[4] ? +KF[4] : void 0)
        }
      },
      ys = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      ls = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Hs = (FF, cF) => {
        const IF = ys.exec(FF);
        if (IF) {
          if (IF[3] && IF[3].indexOf(" > eval") > -1) {
            const FF = ls.exec(IF[3]);
            FF && (IF[1] = IF[1] || "eval", IF[3] = FF[1], IF[4] = FF[2], IF[5] = "")
          }
          let FF = IF[3],
            KF = IF[1] || "?";
          return [KF, FF] = qs(KF, FF), as(cF, FF, KF, IF[4] ? +IF[4] : void 0, IF[5] ? +IF[5] : void 0)
        }
      },
      Os = /\(error: (.*)\)/;

    function Us(FF, cF) {
      return FF.filename === cF.filename && FF.function === cF.function && FF.module === cF.module && FF.lineno === cF.lineno && FF.colno === cF.colno
    }

    function hs(FF) {
      for (let cF = 1; 10 >= cF; cF++) {
        const IF = FF.length - 2 * cF;
        if (0 > IF) break;
        let KF = !0;
        for (let sF = 0; cF > sF; sF++)
          if (!Us(FF[IF + sF], FF[IF + cF + sF])) {
            KF = !1;
            break
          } if (KF) {
          for (let KF = 0; cF > KF; KF++) FF[IF + KF] = FF[IF + cF + KF];
          return FF.length = IF + cF, {
            start: IF,
            length: cF
          }
        }
      }
    }

    function ms(FF, cF) {
      const IF = cF.start + cF.length,
        KF = Zs(FF, cF);
      KF && FF.splice(IF + KF === FF.length ? IF : cF.start, KF)
    }

    function ns(FF, cF) {
      let IF = cF.start;
      for (; IF > 0 && Us(FF[IF - 1], FF[IF - 1 + cF.length]);) IF--;
      return cF.start - IF
    }

    function Zs(FF, cF) {
      const IF = cF.start + cF.length;
      let KF = IF;
      for (; FF.length > KF && Us(FF[KF], FF[KF - cF.length]);) KF++;
      return KF - IF
    }

    function Ns(FF, cF) {
      const IF = cF[0];
      let KF = FF.length - (IF ? ns(FF, IF) : 0);
      for (const sF of cF) KF -= Zs(FF, sF);
      return KF
    }

    function ws(FF, cF, IF) {
      for (let KF = 0; FF.length > KF; KF++) {
        const sF = FF[(cF + KF) % FF.length],
          AF = FF[(IF + KF) % FF.length];
        if (sF !== AF) return AF > sF
      }
      return !1
    }
    var Es = class {
        match(FF) {
          return this.isDOMException(FF) || this.isDOMError(FF)
        }
        coerce(FF, cF) {
          const IF = MI(FF.stack);
          return {
            type: this.getType(FF),
            value: this.getValue(FF),
            stack: IF ? FF.stack : void 0,
            cause: FF.cause ? cF.next(FF.cause) : void 0,
            synthetic: !1
          }
        }
        getType(FF) {
          return this.isDOMError(FF) ? "DOMError" : "DOMException"
        }
        getValue(FF) {
          const cF = FF.name || (this.isDOMError(FF) ? "DOMError" : "DOMException");
          return FF.message ? `${cF}: ${FF.message}` : cF
        }
        isDOMException(FF) {
          return dI(FF, "DOMException")
        }
        isDOMError(FF) {
          return dI(FF, "DOMError")
        }
      },
      gs = class {
        match(FF) {
          return XI(FF)
        }
        coerce(FF, cF) {
          var IF;
          const KF = this.getStack(FF),
            sF = void 0 === KF ? null === (IF = cF.syntheticException) || void 0 === IF ? void 0 : IF.stack : void 0,
            AF = !!sF;
          return {
            type: this.getType(FF),
            value: this.getMessage(FF, cF),
            stack: null != KF ? KF : sF,
            cause: FF.cause ? cF.next(FF.cause) : void 0,
            synthetic: AF
          }
        }
        getType(FF) {
          return FF.name || FF.constructor.name
        }
        getMessage(FF, cF) {
          const IF = FF.message;
          return String(IF.error && "string" == typeof IF.error.message ? IF.error.message : IF)
        }
        getStack(FF) {
          try {
            const cF = FF.stacktrace;
            if ("string" == typeof cF && cF.length > 0) return cF;
            const IF = FF.stack;
            return "string" == typeof IF && IF.length > 0 ? IF : void 0
          } catch (FF) {
            return
          }
        }
      },
      Ws = class {
        match(FF) {
          return !!dI(FF, "ErrorEvent") && (null != FF.error || this._hasUsableMessage(FF))
        }
        coerce(FF, cF) {
          var IF;
          if (null != FF.error) return cF.apply(FF.error);
          const KF = cF.apply(FF.message);
          return Vs(Vs({}, KF), {}, {
            stack: null !== (IF = this._buildLocationStack(FF)) && void 0 !== IF ? IF : KF.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(FF) {
          return MI(FF.message) && FF.message.length > 0
        }
        _buildLocationStack(FF) {
          var cF, IF;
          const KF = FF,
            sF = null !== (cF = KF.lineno) && void 0 !== cF ? cF : 0,
            AF = null !== (IF = KF.colno) && void 0 !== IF ? IF : 0;
          if (MI(KF.filename) && 0 !== KF.filename.length && 0 !== sF) return `Error\n    at ${KF.filename}:${sF}:${AF}`
        }
      };
    const vs = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var FA = class {
      match(FF) {
        return "string" == typeof FF
      }
      coerce(FF, cF) {
        var IF;
        const [KF, sF] = this.getInfos(FF);
        return {
          type: null != KF ? KF : "Error",
          value: null != sF ? sF : FF,
          stack: null === (IF = cF.syntheticException) || void 0 === IF ? void 0 : IF.stack,
          synthetic: !0
        }
      }
      getInfos(FF) {
        let cF = "Error",
          IF = FF;
        const KF = FF.match(vs);
        return KF && (cF = KF[1], IF = KF[2]), [cF, IF]
      }
    };
    const cA = ["fatal", "error", "warning", "log", "info", "debug"];

    function IA(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const IF = Object.keys(FF);
      if (IF.sort(), !IF.length) return "[object has no keys]";
      for (let KF = IF.length; KF > 0; KF--) {
        const FF = IF.slice(0, KF).join(", ");
        if (cF >= FF.length) return KF === IF.length ? FF : FF.length > cF ? `${FF.slice(0,cF)}...` : FF
      }
      return ""
    }
    var KA = class {
        match(FF) {
          return "object" == typeof FF && null !== FF
        }
        coerce(FF, cF) {
          var IF, KF;
          const sF = this.getErrorPropertyFromObject(FF);
          return sF ? cF.apply(sF) : {
            type: this.getType(FF),
            value: this.getValue(FF),
            stack: null !== (IF = this.getStack(FF)) && void 0 !== IF ? IF : null === (KF = cF.syntheticException) || void 0 === KF ? void 0 : KF.stack,
            level: this.isSeverityLevel(FF.level) ? FF.level : "error",
            synthetic: !0
          }
        }
        getType(FF) {
          if (yI(FF)) return FF.constructor.name;
          const cF = "name" in FF ? FF.name : void 0;
          return MI(cF) && !eI(cF) ? cF : "Error"
        }
        getValue(FF) {
          if ("name" in FF && "string" == typeof FF.name) {
            let cF = `'${FF.name}' captured as exception`;
            return "message" in FF && "string" == typeof FF.message && (cF += ` with message: '${FF.message}'`), cF
          }
          if ("message" in FF && "string" == typeof FF.message) return FF.message;
          const cF = this.getObjectClassName(FF);
          return `${cF&&"Object"!==cF?`'${cF}'`:"Object"} captured as exception with keys: ${IA(FF)}`
        }
        isSeverityLevel(FF) {
          return MI(FF) && !eI(FF) && cA.indexOf(FF) >= 0
        }
        getStack(FF) {
          try {
            return MI(FF.stacktrace) && FF.stacktrace.length > 0 ? FF.stacktrace : MI(FF.stack) && FF.stack.length > 0 ? FF.stack : void 0
          } catch (FF) {
            return
          }
        }
        getErrorPropertyFromObject(FF) {
          for (const cF in FF)
            if ({}.hasOwnProperty.call(FF, cF)) {
              const IF = FF[cF];
              if (XI(IF)) return IF
            }
        }
        getObjectClassName(FF) {
          try {
            const cF = Object.getPrototypeOf(FF);
            return cF ? cF.constructor.name : void 0
          } catch (FF) {
            return
          }
        }
      },
      sA = class {
        match(FF) {
          return yI(FF)
        }
        coerce(FF, cF) {
          var IF;
          const KF = FF.constructor.name;
          return {
            type: KF,
            value: `${KF} captured as exception with keys: ${IA(FF)}`,
            stack: null === (IF = cF.syntheticException) || void 0 === IF ? void 0 : IF.stack,
            synthetic: !0
          }
        }
      },
      AA = class {
        match(FF) {
          return TI(FF)
        }
        coerce(FF, cF) {
          var IF;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(FF)}`,
            stack: null === (IF = cF.syntheticException) || void 0 === IF ? void 0 : IF.stack,
            synthetic: !0
          }
        }
      },
      uA = class {
        match(FF) {
          return dI(FF, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(FF)
        }
        isCustomEventWrappingRejection(FF) {
          if (!yI(FF)) return !1;
          try {
            const cF = FF.detail;
            return null != cF && "object" == typeof cF && "reason" in cF
          } catch (FF) {
            return !1
          }
        }
        coerce(FF, cF) {
          var IF;
          const KF = this.getUnhandledRejectionReason(FF);
          return TI(KF) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(KF)}`,
            stack: null === (IF = cF.syntheticException) || void 0 === IF ? void 0 : IF.stack,
            synthetic: !0
          } : cF.apply(KF)
        }
        getUnhandledRejectionReason(FF) {
          try {
            if ("reason" in FF) return FF.reason;
            if ("detail" in FF && null != FF.detail && "object" == typeof FF.detail && "reason" in FF.detail) return FF.detail.reason
          } catch (FF) {}
          return FF
        }
      };
    const iA = "$message",
      bA = "$timestamp",
      oA = new Set([iA, bA]),
      rA = {
        enabled: !0,
        max_bytes: 32768
      };

    function GA(FF) {
      var cF;
      return FF ? {
        enabled: null !== (cF = FF.enabled) && void 0 !== cF ? cF : rA.enabled,
        max_bytes: QA(FF.max_bytes, rA.max_bytes)
      } : Vs({}, rA)
    }
    var kA = class {
      constructor(FF) {
        this._entries = [], this._totalBytes = 0, this._config = GA(FF)
      }
      setConfig(FF) {
        this._config = GA(FF), this._trimToMaxBytes()
      }
      add(FF) {
        const cF = function(FF) {
          let cF;
          try {
            cF = zI(FF)
          } catch (FF) {
            return
          }
          try {
            const FF = JSON.parse(cF);
            if (!RI(FF)) return;
            const IF = FF,
              KF = IF[iA],
              sF = IF[bA];
            if (!MI(KF) || 0 === KF.trim().length) return;
            if (!MI(sF) && !CI(sF)) return;
            return {
              step: IF,
              json: cF
            }
          } catch (FF) {
            return
          }
        }(FF);
        if (!cF) return;
        const IF = function(FF) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(FF).length;
          const cF = encodeURIComponent(FF);
          let IF = 0;
          for (let KF = 0; cF.length > KF; KF++) "%" === cF[KF] ? (IF += 1, KF += 2) : IF += 1;
          return IF
        }(cF.json);
        IF > this._config.max_bytes || (this._entries.push({
          step: cF.step,
          bytes: IF
        }), this._totalBytes += IF, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((FF => FF.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const FF = this._entries.shift();
          FF && (this._totalBytes -= FF.bytes)
        }
      }
    };

    function QA(FF, cF) {
      if (!CI(FF) || 1 / 0 === FF || -1 / 0 === FF) return cF;
      const IF = Math.floor(FF);
      return 0 > IF ? cF : IF
    }
    const YA = FF => {
      if ("string" != typeof FF) return FF;
      try {
        return JSON.parse(FF)
      } catch (sF) {
        return FF
      }
    };

    function zA(FF) {
      return "string" == typeof FF || FF
    }

    function BA(FF) {
      return "string" == typeof FF ? FF : void 0
    }
    const JA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      SA = "NativeGzipValidationError",
      VA = FF => FF.length >= 2 && 31 === FF[0] && 139 === FF[1],
      tA = (FF, cF) => FF === oI.GZipJS || cF === oI.GZipJS || "gzip" === cF,
      RA = FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : "");
    let pA;
    const fA = FF => {
        throw os(SA, `Native gzip produced invalid output: ${FF}`)
      },
      MA = (eA = mI((function*(FF, cF) {
        18 > FF.size && fA("too-short");
        const IF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
        VA(IF) && 8 === IF[2] || fA("invalid-header");
        const KF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
        KF.getUint32(0, !0) !== (FF => {
          const cF = (() => {
            if (pA) return pA;
            pA = [];
            for (let FF = 0; 256 > FF; FF++) {
              let cF = FF;
              for (let FF = 0; 8 > FF; FF++) cF = 1 & cF ? 3988292384 ^ cF >>> 1 : cF >>> 1;
              pA[FF] = cF >>> 0
            }
            return pA
          })();
          let IF = 4294967295;
          for (let KF = 0; FF.length > KF; KF++) IF = cF[255 & (IF ^ FF[KF])] ^ IF >>> 8;
          return (4294967295 ^ IF) >>> 0
        })(cF) && fA("invalid-crc");
        const sF = cF.length >>> 0;
        KF.getUint32(4, !0) !== sF && fA("invalid-size")
      })), function(FF, cF) {
        return eA.apply(this, arguments)
      });
    var eA;

    function DA() {
      return DA = mI((function*(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const cF = (new TextEncoder).encode(FF),
            IF = new globalThis.CompressionStream("gzip"),
            sF = IF.writable.getWriter(),
            AF = sF.write(cF).then((() => sF.close())).catch((KF = mI((function*(FF) {
              try {
                yield sF.abort(FF)
              } catch (FF) {}
              throw FF
            })), function(FF) {
              return KF.apply(this, arguments)
            })),
            uF = new Response(IF.readable).blob(),
            [iF] = yield Promise.all([uF, AF]);
          return yield MA(iF, cF), iF
        } catch (FF) {
          if (null == IF ? void 0 : IF.rethrow) throw FF;
          return cF && console.error("Failed to gzip compress data", FF), null
        }
        var KF
      })), DA.apply(this, arguments)
    }

    function LA(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if ({}.hasOwnProperty.call(FF, KF)) {
            if (cF.includes(KF)) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; AF.length > KF; KF++) cF.includes(IF = AF[KF]) || {}.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    const CA = "[redacted]",
      xA = /^[A-Za-z0-9+/\n\r]+=*$/,
      aA = /^[A-Za-z0-9_-]+={0,2}$/,
      qA = /[-_]/,
      PA = /^data:[^,\s]*;base64,/i,
      TA = /^[A-Za-z0-9+/_-]+={0,2}$/,
      dA = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      XA = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      yA = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      lA = /[\s<>"]/,
      HA = new RegExp(yA.source, "i"),
      OA = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      UA = new RegExp(`^${OA.source}`, "i"),
      hA = new RegExp(OA.source, "gi"),
      mA = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      nA = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      ZA = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      jA = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      NA = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      wA = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      EA = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      gA = /\b\d(?:[ ./-]?\d){12,}\b/g,
      WA = /\d+/g,
      vA = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Fu = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function cu(FF) {
      return function(FF) {
        return XA.test(FF)
      }(FF) || mA.test(FF) || nA.test(FF)
    }

    function Iu(FF) {
      return FF.split("&", 129).length > 128
    }

    function Ku(FF, cF, IF) {
      return cu(FF) || cF.includes(";") && function(FF) {
        return FF.split(";").some((FF => cu(FF.split("=", 1)[0])))
      }(cF) ? CA : HA.test(cF) ? IF ? ou(cF, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : CA : cF
    }

    function su(FF, cF) {
      const IF = new URLSearchParams;
      let KF = !1,
        sF = !1;
      for (const [AF, uF] of new URLSearchParams(FF)) {
        const FF = ru(AF),
          iF = ru(uF);
        KF || (KF = FF !== AF || iF !== uF);
        const bF = Ku(FF, iF, cF);
        KF || (KF = bF !== iF), sF = cu(FF) || bF !== iF, IF.append(FF, bF)
      }
      return {
        changed: KF,
        lastFieldSensitive: sF,
        serialized: IF.toString()
      }
    }

    function Au(FF, cF) {
      if (!FF.includes("=")) return {
        value: uu(FF, cF),
        lastFieldSensitive: !1
      };
      const IF = su(FF, cF);
      return {
        value: IF.changed ? IF.serialized : FF,
        lastFieldSensitive: IF.lastFieldSensitive
      }
    }

    function uu(FF, cF) {
      return cF ? ou(FF, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : HA.test(FF) ? CA : FF
    }

    function iu(FF, cF, IF) {
      return "#" === FF ? !cF.fragment && (cF.fragment = !0) : "?" === FF && (cF.fragment ? "=" !== IF && !cF.fragmentQuery && (cF.fragmentQuery = !0) : !cF.query && (cF.query = !0))
    }

    function bu(FF, cF) {
      var IF;
      if (FF.length > 8192 && UA.test(FF)) return CA;
      const {
        address: KF,
        suffix: sF
      } = cF.stripPunctuation ? function(FF) {
        let cF = FF.length;
        for (; cF > 0 && ".,;:!?)]}'".includes(FF[cF - 1]);) cF--;
        return {
          address: FF.slice(0, cF),
          suffix: FF.slice(cF)
        }
      }(FF) : {
        address: FF,
        suffix: ""
      };
      let AF;
      try {
        AF = new URL(KF)
      } catch (FF) {
        return CA + sF
      }
      const uF = AF.search.slice(1),
        iF = "" !== AF.hash,
        bF = function(FF) {
          const cF = FF.slice(1),
            IF = cF.indexOf("?");
          return 0 > IF ? {
            head: cF,
            tail: null
          } : {
            head: cF.slice(0, IF),
            tail: cF.slice(IF + 1)
          }
        }(AF.hash);
      if (Iu(uF) || Iu(bF.head) || Iu(null !== (IF = bF.tail) && void 0 !== IF ? IF : "")) return CA + sF;
      let oF = !1;
      (AF.username || AF.password) && (AF.username = CA, AF.password = "", oF = !0);
      const rF = su(uF, cF.allowNestedUrls);
      rF.changed && (AF.search = rF.serialized, oF = !0);
      const GF = Au(bF.head, cF.allowNestedUrls),
        kF = null === bF.tail ? null : (QF = bF.tail, GF.lastFieldSensitive ? {
          value: "" === QF ? "" : CA,
          lastFieldSensitive: !0
        } : Au(QF, cF.allowNestedUrls));
      var QF;
      const YF = null === kF ? GF.value : `${GF.value}?${kF.value}`;
      YF !== AF.hash.slice(1) && (AF.hash = YF, oF = !0);
      const zF = iF ? null != kF ? kF : GF : rF;
      return (oF ? ru(AF.toString()) : KF) + (zF.lastFieldSensitive ? "" : sF)
    }

    function ou(FF, cF) {
      return FF.replace(yA, (IF => function(FF, cF) {
        const IF = function(FF) {
          if (!FF.includes("://")) return [];
          const cF = [...FF.matchAll(hA)].map((FF => FF.index)),
            IF = [],
            KF = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let sF = 0,
            AF = !1,
            uF = "";
          for (let iF = 0; FF.length > iF && cF.length > sF; iF++) {
            cF[sF] === iF && (iF > 0 && "=" !== uF && IF.push(iF), sF++);
            const bF = FF[iF];
            iu(bF, KF, uF) ? (uF = bF, AF = !0) : AF && "=&".includes(bF) && (uF = bF)
          }
          return IF
        }(FF);
        if (0 === IF.length) return bu(FF, cF);
        let KF = "",
          sF = 0;
        for (const AF of IF) KF += bu(FF.slice(sF, AF), Vs(Vs({}, cF), {}, {
          stripPunctuation: !1
        })), sF = AF;
        return KF + bu(FF.slice(sF), cF)
      }(IF, Vs(Vs({}, cF), {}, {
        stripPunctuation: cF.stripPunctuation && IF.length !== FF.length
      }))))
    }

    function ru(FF) {
      return FF.replace(dA, CA)
    }

    function Gu(FF) {
      let cF = 0,
        IF = !1;
      for (let KF = FF.length - 1; KF >= 0; KF--) {
        let sF = FF.charCodeAt(KF) - 48;
        if (0 > sF || sF > 9) return !1;
        IF && (sF *= 2, sF > 9 && (sF -= 9)), cF += sF, IF = !IF
      }
      return cF % 10 == 0
    }

    function ku(FF) {
      const cF = [];
      for (let AF = WA.exec(FF); null !== AF; AF = WA.exec(FF)) cF.push({
        digits: AF[0],
        start: AF.index,
        end: AF.index + AF[0].length
      });
      let IF = "",
        KF = 0,
        sF = 0;
      for (; cF.length > sF;) {
        let AF = "",
          uF = -1;
        for (let FF = sF; cF.length > FF && (AF += cF[FF].digits, 19 >= AF.length); FF++) AF.length >= 13 && Gu(AF) && (uF = FF);
        0 > uF ? sF++ : (IF += FF.slice(KF, cF[sF].start) + CA, KF = cF[uF].end, sF = uF + 1)
      }
      return IF + FF.slice(KF)
    }
    const Qu = {}.propertyIsEnumerable;

    function Yu(FF, cF) {
      try {
        return Ju(FF, cF, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (FF) {
        return []
      }
    }

    function zu(FF, cF, IF, KF) {
      if (0 >= IF.remainingNodes) return {
        stringValue: cs
      };
      if (IF.remainingNodes--, aI(FF)) return {
        boolValue: FF
      };
      if ("bigint" == typeof FF) return function(FF, cF) {
        const IF = FF.toString(),
          KF = BigInt("9223372036854775808");
        return FF >= KF || -KF > FF ? (null == cF || cF.debug(`Attribute ${IF} is outside the int64 range; encoding it as a string`), {
          stringValue: IF
        }) : {
          intValue: IF
        }
      }(FF, cF);
      if ("number" == typeof FF) {
        if (!Number.isFinite(FF)) return {
          stringValue: String(FF)
        };
        if (Number.isInteger(FF)) {
          if (Number.isSafeInteger(FF)) return {
            intValue: String(FF)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(FF)
          };
          const IF = BigInt(FF).toString();
          return FF >= 0x8000000000000000 || -0x8000000000000000 > FF ? (null == cF || cF.debug(`Attribute ${IF} is outside the int64 range; encoding it as a string`), {
            stringValue: IF
          }) : {
            intValue: IF
          }
        }
        return {
          doubleValue: FF
        }
      }
      if ("string" == typeof FF) return {
        stringValue: Ks(FF)
      };
      if ("function" == typeof FF) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof FF) return {
        stringValue: String(FF)
      };
      if ("object" == typeof FF && null !== FF) {
        if (IF.ancestors.has(FF)) return {
          stringValue: "[Circular]"
        };
        if (KF >= 20) return {
          stringValue: cs
        };
        if (FF instanceof Date) {
          const cF = FF.getTime(),
            IF = Number.isFinite(cF) ? FF.toISOString() : String(FF);
          return {
            stringValue: "string" == typeof IF ? Ks(IF) : String(IF)
          }
        }
        IF.ancestors.add(FF);
        try {
          try {
            const sF = FF.toJSON;
            if ("function" == typeof sF) return zu(sF.call(FF), cF, IF, KF + 1)
          } catch (FF) {}
          return VI(FF) ? {
            arrayValue: {
              values: Bu(FF, cF, IF, KF + 1)
            }
          } : {
            kvlistValue: {
              values: Ju(FF, cF, IF, KF + 1)
            }
          }
        } finally {
          IF.ancestors.delete(FF)
        }
      }
      return {
        stringValue: Ks(String(FF))
      }
    }

    function Bu(FF, cF, IF, KF) {
      const sF = [],
        AF = Math.min(FF.length, 1e3);
      let uF = 0;
      for (; AF > uF && IF.remainingNodes > 0; uF++) try {
        const AF = uF in FF ? FF[uF] : void 0;
        if (LI(AF)) continue;
        sF.push(zu(AF, cF, IF, KF))
      } catch (FF) {
        sF.push({
          stringValue: Is
        })
      }
      return FF.length > uF && sF.push({
        stringValue: cs
      }), sF
    }

    function Ju(FF, cF, IF, KF) {
      const sF = [];
      for (const AF in FF)
        if (Qu.call(FF, AF)) {
          if (!AF) {
            null == cF || cF.debug("Dropping an attribute with an empty key");
            continue
          }
          if (sF.length >= 1e3 || 0 >= IF.remainingNodes) {
            null == cF || cF.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const uF = FF[AF];
            if (DI(uF) || fI(uF)) continue;
            sF.push({
              key: Ks(AF),
              value: zu(uF, cF, IF, KF)
            })
          } catch (FF) {
            sF.push({
              key: Ks(AF),
              value: {
                stringValue: Is
              }
            })
          }
        } return sF
    }

    function Su(FF, cF, IF) {
      return Vs(Vs(Vs(Vs({}, ss({}, FF.resourceAttributes)), {}, {
        "service.name": FF.serviceName || "unknown_service"
      }, FF.environment && {
        "deployment.environment": FF.environment
      }), FF.serviceVersion && {
        "service.version": FF.serviceVersion
      }), {}, {
        "telemetry.sdk.name": cF,
        "telemetry.sdk.version": IF
      })
    }
    const Vu = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function tu(FF, cF) {
      const IF = ss({}, FF),
        KF = {};
      for (const sF of Vu)({}).hasOwnProperty.call(IF, sF) && (KF[sF] = IF[sF], delete IF[sF]);
      return [...Yu(IF, cF), ...Yu(KF, cF)]
    }
    const Ru = {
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
      pu = {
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
      fu = pu.info;

    function Mu(FF) {
      try {
        return Ks(String(FF))
      } catch (FF) {
        return Is
      }
    }

    function eu(FF, cF, IF, KF) {
      const sF = FF.level || "info",
        {
          text: AF,
          number: uF
        } = pu[sF] || fu,
        iF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(FF) + "000000"
        }(CI(KF) ? KF : void 0),
        bF = {};
      cF.distinctId && (bF.posthogDistinctId = cF.distinctId), cF.sessionId && (bF.sessionId = cF.sessionId), cF.windowId && (bF["window.id"] = cF.windowId), LI(cF.sessionStartTimestamp) || (bF.sessionStartTimestamp = String(cF.sessionStartTimestamp)), LI(cF.lastActivityTimestamp) || (bF.lastActivityTimestamp = String(cF.lastActivityTimestamp)), cF.currentUrl && (bF["url.full"] = cF.currentUrl), cF.screenName && (bF["screen.name"] = cF.screenName), cF.appState && (bF["app.state"] = cF.appState), cF.activeFeatureFlags && cF.activeFeatureFlags.length > 0 && (bF.feature_flags = cF.activeFeatureFlags);
      const oF = Vs({}, bF),
        rF = FF.attributes;
      if (rF) {
        let FF = [];
        try {
          FF = Object.keys(rF)
        } catch (cF) {
          FF = []
        }
        for (const IF of FF) {
          let FF;
          try {
            FF = rF[IF]
          } catch (cF) {
            FF = Is
          }
          Object.defineProperty(oF, IF, {
            value: FF,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const GF = {
        timeUnixNano: iF,
        observedTimeUnixNano: iF,
        severityNumber: uF,
        severityText: AF,
        body: {
          stringValue: Mu(FF.body)
        },
        attributes: Yu(oF, IF)
      };
      return FF.trace_id && (GF.traceId = FF.trace_id), FF.span_id && (GF.spanId = FF.span_id), fI(FF.trace_flags) || (GF.flags = FF.trace_flags), GF
    }

    function Du(FF, cF, IF) {
      return Su(FF, cF, IF)
    }

    function Lu(FF, cF, IF, KF) {
      return {
        resourceLogs: [{
          resource: {
            attributes: tu(cF)
          },
          scopeLogs: [{
            scope: {
              name: IF,
              version: KF
            },
            logRecords: FF
          }]
        }]
      }
    }
    var Cu = class {
      constructor(FF) {
        this._onFire = FF, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(FF) {
        this.clear(), this._firesAt = Date.now() + FF, this._timer = ks((() => {
          this._timer = void 0, this._onFire()
        }), FF)
      }
      armNoEarlierThan(FF) {
        this._timer && Date.now() + FF <= this._firesAt || this.arm(FF)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function xu() {
      return .75 + .5 * Math.random()
    }

    function au(FF, cF, IF, KF) {
      const sF = Math.min(Math.max(0, cF - 1), 6),
        AF = FF * Math.pow(2, sF);
      return Math.round((void 0 === KF ? AF : Math.min(AF, Math.max(KF, FF))) * IF)
    }
    var qu = class {
      constructor(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          uF = arguments.length > 6 ? arguments[6] : void 0;
        var iF;
        this._instance = FF, this._config = cF, this._logger = IF, this._getContext = KF, this._onReady = sF, this._waitForStoragePersist = AF, this._scopeName = uF, this._flushTimer = new Cu((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new us, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = cF.maxBufferSize, this._maxQueueSize = Math.max(null !== (iF = cF.maxQueueSize) && void 0 !== iF ? iF : cF.maxBufferSize, cF.maxBufferSize), this._flushIntervalMs = cF.flushIntervalMs, this._maxBatchRecordsPerPost = cF.maxBatchRecordsPerPost, this._rateCapWindowMs = cF.rateCapWindowMs, this._maxLogsPerInterval = cF.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(bI.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(FF, cF) {
        var IF;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == FF ? void 0 : FF.body)) return;
        const KF = this._runBeforeSend(FF);
        if (null === KF) return;
        if (!KF.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const sF = {
          record: eu(KF, null !== (IF = null == cF ? void 0 : cF.context) && void 0 !== IF ? IF : this._getContext(), this._logger, null == cF ? void 0 : cF.occurredAtMs)
        };
        this._onReady((() => this._enqueue(sF)))
      }
      _runBeforeSend(FF) {
        const cF = this._config.beforeSend;
        if (!cF) return FF;
        const IF = VI(cF) ? cF : [cF];
        let KF = FF;
        for (const sF of IF) try {
          const FF = sF(KF);
          if (!FF) return this._logger.info("Log was rejected in beforeSend function"), null;
          KF = FF
        } catch (FF) {
          return this._logger.error("Error in beforeSend function for log:", FF), null
        }
        return KF
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const FF = Date.now(),
          cF = FF - this._intervalWindowStart;
        return this._rateCapWindowMs > cF && cF >= 0 || (this._intervalWindowStart = FF, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var FF = this;
        return mI((function*() {
          if (!FF._instance.isDisabled) return FF._flushPromise || (FF._flushPromise = FF._flushInner().finally((() => {
            FF._flushPromise = null
          }))), FF._flushPromise
        }))()
      }
      _flushInner() {
        var FF = this;
        return mI((function*() {
          var cF;
          FF._flushTimer.clear();
          let IF = null !== (cF = FF._instance.getPersistedProperty(bI.LogsQueue)) && void 0 !== cF ? cF : [];
          if (0 === IF.length) return;
          const KF = IF.length;
          let sF = 0;
          for (; IF.length > 0 && KF > sF;) {
            var AF, uF;
            const cF = FF._queueGeneration;
            FF._evictedSinceAdvance = 0;
            const KF = Math.min(IF.length, FF._maxBatchRecordsPerPost),
              iF = IF.slice(0, KF),
              bF = Lu(iF.map((FF => FF.record)), FF._buildResourceAttributes(), null !== (AF = FF._scopeName) && void 0 !== AF ? AF : FF._instance.getLibraryId(), FF._instance.getLibraryVersion()),
              oF = yield FF._instance._sendLogsBatch(bF);
            if (FF._queueGeneration !== cF) return;
            if ("too-large" === oF.kind && iF.length > 1) FF._maxBatchRecordsPerPost = Math.max(1, Math.floor(iF.length / 2)), FF._logger.warn(`Logs batch of size ${iF.length} was too large for the ingestion endpoint, reducing batch size to ${FF._maxBatchRecordsPerPost}`);
            else {
              if (FF._retryAfter.record(oF), FF._flushTimer.pending && FF._flushTimer.arm(Math.max(FF._flushIntervalMs, FF._retryAfter.remainingMs())), "retry-later" === oF.kind) throw oF.error;
              if ("too-large" === oF.kind ? FF._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === oF.kind && FF._config.maxBatchRecordsPerPost > FF._maxBatchRecordsPerPost && (FF._maxBatchRecordsPerPost = Math.min(FF._config.maxBatchRecordsPerPost, FF._maxBatchRecordsPerPost + 1)), yield FF._persistQueueAdvance(iF.length), IF = null !== (uF = FF._instance.getPersistedProperty(bI.LogsQueue)) && void 0 !== uF ? uF : [], sF += iF.length, "fatal" === oF.kind) throw oF.error
            }
          }
        }))()
      }
      _persistQueueAdvance(FF) {
        var cF = this;
        return mI((function*() {
          var IF;
          const KF = Math.max(0, FF - cF._evictedSinceAdvance),
            sF = null !== (IF = cF._instance.getPersistedProperty(bI.LogsQueue)) && void 0 !== IF ? IF : [];
          cF._instance.setPersistedProperty(bI.LogsQueue, sF.slice(KF)), yield cF._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Du(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(FF) {
        var cF;
        if (this._instance.optedOut) return;
        const IF = null !== (cF = this._instance.getPersistedProperty(bI.LogsQueue)) && void 0 !== cF ? cF : [];
        this._maxQueueSize > IF.length || (IF.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), IF.push(FF), this._instance.setPersistedProperty(bI.LogsQueue, IF), this._maxBufferSize > IF.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(au(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const FF = this._instance.getPersistedProperty(bI.LogsQueue);
        return !!FF && FF.length > 0
      }
      shutdown(FF) {
        var cF = this;
        return mI((function*() {
          cF._flushTimer.clear();
          const IF = cF.flush().catch((() => {}));
          void 0 !== FF ? yield Qs(IF, FF): yield IF
        }))()
      }
      flushWithTimeout(FF) {
        var cF = this;
        return mI((function*() {
          const IF = cF.flush();
          yield Qs(IF, FF, (() => {
            IF.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (FF => {
          this._consecutiveFlushFailures++, this._flushJitter = xu(), this._logger.error("PostHog logs flush failed:", FF)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Pu = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Tu(FF) {
      return String(FF) + "000000"
    }

    function du(FF, cF, IF, KF) {
      let sF = "";
      return KF && (sF = Object.keys(KF).sort().map((FF => `${JSON.stringify(FF)}:${JSON.stringify(KF[FF])}`)).join(",")), `${FF}\0${cF}\0${null!=IF?IF:""}\0${sF}`
    }
    var Xu = class {
      constructor(FF, cF, IF) {
        this._instance = FF, this._config = cF, this._logger = IF, this._series = new Map, this._flushTimer = new Cu((() => this.flush().catch((FF => {
          this._logger.error("Metrics flush failed:", FF)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new us, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: FF,
          type: "count",
          value: cF,
          unit: null == IF ? void 0 : IF.unit,
          attributes: null == IF ? void 0 : IF.attributes
        })
      }
      gauge(FF, cF, IF) {
        this._capture({
          name: FF,
          type: "gauge",
          value: cF,
          unit: null == IF ? void 0 : IF.unit,
          attributes: null == IF ? void 0 : IF.attributes
        })
      }
      histogram(FF, cF, IF) {
        this._capture({
          name: FF,
          type: "histogram",
          value: cF,
          unit: null == IF ? void 0 : IF.unit,
          attributes: null == IF ? void 0 : IF.attributes
        })
      }
      flush() {
        var FF = this;
        const cF = this._flushPromise,
          IF = function() {
            var IF = mI((function*() {
              cF && (yield cF.catch((() => {}))), yield FF._doFlush()
            }));
            return function() {
              return IF.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === IF && (this._flushPromise = null)
          }));
        return this._flushPromise = IF, IF
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const FF = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(FF)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(FF) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const cF = this._runBeforeSend(FF);
        if (null === cF) return;
        if (!cF.name || "string" != typeof cF.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof cF.value || !Number.isFinite(cF.value)) return void this._logger.warn(`Dropping metric '${cF.name}': value must be a finite number`);
        if ("count" === cF.type && 0 > cF.value) return void this._logger.warn(`Dropping count '${cF.name}': counters are monotonic, value must be >= 0`);
        let IF, KF;
        try {
          IF = cF.attributes ? Vs({}, cF.attributes) : void 0, KF = du(cF.type, cF.name, cF.unit, IF)
        } catch (FF) {
          return void this._logger.warn(`Dropping metric '${cF.name}': attributes could not be serialized`, FF)
        }
        let sF = this._series.get(KF);
        if (!sF) {
          if (!this._admitNewSeries()) return;
          sF = {
            name: cF.name,
            type: cF.type,
            unit: cF.unit,
            attributes: IF,
            windowStartMs: Date.now()
          }, this._series.set(KF, sF)
        }
        const AF = this._typeByName.get(cF.name);
        void 0 === AF ? this._typeByName.set(cF.name, cF.type) : AF === cF.type || this._typeCollisionWarned.has(cF.name) || (this._typeCollisionWarned.add(cF.name), this._logger.warn(`Metric name '${cF.name}' is already used as a ${AF}; recording it as a ${cF.type} too will blend both series in charts. Use a distinct name.`)), this._fold(sF, cF.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(FF, cF) {
        switch (FF.type) {
          case "count":
            var IF;
            FF.total = (null !== (IF = FF.total) && void 0 !== IF ? IF : 0) + cF;
            break;
          case "gauge":
            FF.last = cF;
            break;
          case "histogram": {
            FF.hist || (FF.hist = {
              count: 0,
              sum: 0,
              min: cF,
              max: cF,
              bucketCounts: new Array(Pu.length + 1).fill(0)
            });
            const IF = FF.hist;
            IF.count += 1, IF.sum += cF, IF.min = Math.min(IF.min, cF), IF.max = Math.max(IF.max, cF), IF.bucketCounts[function(FF, cF) {
              for (let IF = 0; cF.length > IF; IF++)
                if (cF[IF] >= FF) return IF;
              return cF.length
            }(cF, Pu)] += 1;
            break
          }
        }
      }
      _runBeforeSend(FF) {
        const cF = this._config.beforeSend;
        if (!cF) return FF;
        const IF = VI(cF) ? cF : [cF];
        let KF = FF;
        for (const sF of IF) try {
          const FF = sF(KF);
          if (!FF) return this._logger.info("Metric was rejected in beforeSend function"), null;
          KF = FF
        } catch (FF) {
          return this._logger.error("Error in beforeSend function for metric:", FF), null
        }
        return KF
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(au(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var FF = this;
        return mI((function*() {
          if (FF._flushTimer.clear(), 0 === FF._series.size) return;
          const cF = FF._series;
          FF._series = new Map, FF._seriesCapWarned = !1, FF._typeByName = new Map, FF._typeCollisionWarned = new Set;
          const IF = FF._generation,
            KF = yield FF._instance._sendMetricsBatch(FF._buildPayload(cF));
          if (IF === FF._generation) switch (FF._retryAfter.record(KF), "retry-later" === KF.kind ? (FF._consecutiveFlushFailures++, FF._flushJitter = xu()) : (FF._consecutiveFlushFailures = 0, FF._flushJitter = 1), FF._flushTimer.pending && FF._flushTimer.arm(FF._nextFlushDelay()), KF.kind) {
            case "ok":
              return;
            case "retry-later":
              return FF._mergeWindowBack(cF), void FF._flushTimer.armNoEarlierThan(FF._nextFlushDelay());
            case "too-large":
              return void FF._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void FF._logger.error("Failed to send metrics batch:", KF.error)
          }
        }))()
      }
      _buildPayload(FF) {
        return cF = this._buildMetrics(FF), IF = function(FF, cF, IF) {
          return Su(FF, cF, IF)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), KF = this._instance.getLibraryId(), sF = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: tu(IF)
            },
            scopeMetrics: [{
              scope: {
                name: KF,
                version: sF
              },
              metrics: cF
            }]
          }]
        };
        var cF, IF, KF, sF
      }
      _buildMetrics(FF) {
        const cF = Tu(Date.now()),
          IF = new Map;
        for (const uF of FF.values()) {
          var KF;
          const FF = du(uF.type, uF.name, uF.unit, void 0);
          let iF = IF.get(FF);
          iF || (iF = Vs({
            name: uF.name
          }, uF.unit && {
            unit: uF.unit
          }), "count" === uF.type ? iF.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === uF.type ? iF.gauge = {
            dataPoints: []
          } : iF.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, IF.set(FF, iF));
          const bF = Yu(null !== (KF = uF.attributes) && void 0 !== KF ? KF : {}, this._logger),
            oF = Tu(uF.windowStartMs);
          if ("count" === uF.type) {
            var sF;
            const FF = {
              attributes: bF,
              startTimeUnixNano: oF,
              timeUnixNano: cF,
              asDouble: null !== (sF = uF.total) && void 0 !== sF ? sF : 0
            };
            iF.sum.dataPoints.push(FF)
          } else if ("gauge" === uF.type) {
            var AF;
            const FF = {
              attributes: bF,
              timeUnixNano: cF,
              asDouble: null !== (AF = uF.last) && void 0 !== AF ? AF : 0
            };
            iF.gauge.dataPoints.push(FF)
          } else uF.hist && iF.histogram.dataPoints.push({
            attributes: bF,
            startTimeUnixNano: oF,
            timeUnixNano: cF,
            count: uF.hist.count,
            sum: uF.hist.sum,
            min: uF.hist.min,
            max: uF.hist.max,
            bucketCounts: uF.hist.bucketCounts,
            explicitBounds: Pu
          })
        }
        return Array.from(IF.values())
      }
      _mergeWindowBack(FF) {
        for (const [KF, sF] of FF) {
          const FF = this._series.get(KF);
          if (FF) switch (FF.windowStartMs = Math.min(FF.windowStartMs, sF.windowStartMs), FF.type) {
            case "count":
              var cF, IF;
              FF.total = (null !== (cF = FF.total) && void 0 !== cF ? cF : 0) + (null !== (IF = sF.total) && void 0 !== IF ? IF : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (sF.hist)
                if (FF.hist) {
                  FF.hist.count += sF.hist.count, FF.hist.sum += sF.hist.sum, FF.hist.min = Math.min(FF.hist.min, sF.hist.min), FF.hist.max = Math.max(FF.hist.max, sF.hist.max);
                  for (let cF = 0; FF.hist.bucketCounts.length > cF; cF++) FF.hist.bucketCounts[cF] += sF.hist.bucketCounts[cF]
                } else FF.hist = sF.hist
          } else this._admitNewSeries() && this._series.set(KF, sF)
        }
      }
    };
    const yu = function(FF) {
        let {
          debugEnabled: cF
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = {
          _log(IF) {
            let KF;
            try {
              KF = typeof window > "u" ? void 0 : window
            } catch (FF) {
              return
            }
            for (var AF = arguments.length, uF = new Array(AF > 1 ? AF - 1 : 0), iF = 1; iF < AF; iF++) uF[iF - 1] = arguments[iF];
            KF && (sF.DEBUG || KF.POSTHOG_DEBUG || cF) && !fI(KF.console) && KF.console && ("__rrweb_original__" in KF.console[IF] ? KF.console[IF].__rrweb_original__ : KF.console[IF])(FF, ...uF)
          },
          debug() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            IF._log("debug", ...cF)
          },
          info() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            IF._log("log", ...cF)
          },
          warn() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            IF._log("warn", ...cF)
          },
          error() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            IF._log("error", ...cF)
          },
          critical() {
            for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
            console.error(FF, ...IF)
          },
          uninitializedWarning(FF) {
            IF.error(`You must initialize PostHog before calling ${FF}`)
          },
          createLogger: (cF, IF) => yu(`${FF} ${cF}`, IF)
        };
        return IF
      },
      lu = yu("[PostHog.js]"),
      Hu = lu.createLogger;

    function Ou(FF, cF) {
      VI(FF) && FF.forEach(cF)
    }

    function Uu(FF, cF) {
      if (!LI(FF))
        if (VI(FF)) FF.forEach(cF);
        else if ((FF => FF instanceof FormData)(FF)) FF.forEach(((FF, IF) => cF(FF, IF)));
      else
        for (const IF in FF) JI.call(FF, IF) && cF(FF[IF], IF)
    }
    const hu = function(FF) {
      for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
      for (const sF of IF)
        for (const cF in sF) void 0 !== sF[cF] && (FF[cF] = sF[cF]);
      return FF
    };

    function mu(FF) {
      const cF = Object.keys(FF);
      let IF = cF.length;
      const KF = new Array(IF);
      for (; IF--;) KF[IF] = [cF[IF], FF[cF[IF]]];
      return KF
    }
    const nu = function(FF) {
        return function() {
          try {
            for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
            return FF.apply(this, IF)
          } catch (FF) {
            lu.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), lu.critical(FF)
          }
        }
      },
      Zu = function(FF) {
        const cF = {};
        return Uu(FF, (function(FF, IF) {
          (MI(FF) && FF.length > 0 || CI(FF)) && (cF[IF] = FF)
        })), cF
      };

    function ju(FF) {
      const cF = Vs({}, FF);
      for (const IF of ["name", "message", "stack", "cause", "errors"]) try {
        IF in FF && (cF[IF] = FF[IF])
      } catch (FF) {}
      return cF
    }
    const Nu = ["herokuapp.com", "vercel.app", "netlify.app"];

    function wu(FF) {
      const cF = null == FF ? void 0 : FF.hostname;
      if (!MI(cF)) return !1;
      const IF = cF.split(".").slice(-2).join(".");
      for (const KF of Nu)
        if (IF === KF) return !1;
      return !0
    }

    function Eu(FF, cF, IF, KF) {
      const {
        capture: sF = !1,
        passive: AF = !0
      } = null != KF ? KF : {};
      null == FF || FF.addEventListener(cF, IF, {
        capture: sF,
        passive: AF
      })
    }

    function gu(FF) {
      return "ph_toolbar_internal" === FF.name
    }
    const Wu = FF => {
      if (vc) {
        try {
          const cF = FF + "=",
            IF = vc.cookie.split(";").filter((FF => FF.length));
          for (let FF = 0; IF.length > FF; FF++) {
            let KF = IF[FF];
            for (;
              " " == KF.charAt(0);) KF = KF.substring(1, KF.length);
            if (0 === KF.indexOf(cF)) return decodeURIComponent(KF.substring(cF.length, KF.length))
          }
        } catch (FF) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(FF) {
      return 0 > FF ? Math.ceil(FF) : Math.floor(FF)
    }), Number.isInteger || (Number.isInteger = function(FF) {
      return CI(FF) && isFinite(FF) && Math.floor(FF) === FF
    });
    var vu = class FF {
        constructor(FF) {
          if (this.bytes = FF, 16 !== FF.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(cF, IF, KF, sF) {
          if (!Number.isInteger(cF) || !Number.isInteger(IF) || !Number.isInteger(KF) || !Number.isInteger(sF) || 0 > cF || 0 > IF || 0 > KF || 0 > sF || cF > 0xffffffffffff || IF > 4095 || KF > 1073741823 || sF > 4294967295) throw new RangeError("invalid field value");
          const AF = new Uint8Array(16);
          return AF[0] = cF / Math.pow(2, 40), AF[1] = cF / Math.pow(2, 32), AF[2] = cF / Math.pow(2, 24), AF[3] = cF / Math.pow(2, 16), AF[4] = cF / 256, AF[5] = cF, AF[6] = 112 | IF >>> 8, AF[7] = IF, AF[8] = 128 | KF >>> 24, AF[9] = KF >>> 16, AF[10] = KF >>> 8, AF[11] = KF, AF[12] = sF >>> 24, AF[13] = sF >>> 16, AF[14] = sF >>> 8, AF[15] = sF, new FF(AF)
        }
        toString() {
          let FF = "";
          for (let cF = 0; this.bytes.length > cF; cF++) FF = FF + (this.bytes[cF] >>> 4).toString(16) + (15 & this.bytes[cF]).toString(16), 3 !== cF && 5 !== cF && 7 !== cF && 9 !== cF || (FF += "-");
          if (36 !== FF.length) throw new Error("Invalid UUIDv7 was generated");
          return FF
        }
        clone() {
          return new FF(this.bytes.slice(0))
        }
        equals(FF) {
          return 0 === this.compareTo(FF)
        }
        compareTo(FF) {
          for (let cF = 0; 16 > cF; cF++) {
            const IF = this.bytes[cF] - FF.bytes[cF];
            if (0 !== IF) return Math.sign(IF)
          }
          return 0
        }
      },
      Fi = class {
        generate() {
          const FF = this.generateOrAbort();
          if (!fI(FF)) return FF;
          {
            this._timestamp = 0;
            const FF = this.generateOrAbort();
            if (fI(FF)) throw new Error("Could not generate UUID after timestamp reset");
            return FF
          }
        }
        generateOrAbort() {
          const FF = (() => {
            const FF = Date.now();
            return CI(FF) && isFinite(FF) ? Math.min(Math.max(Math.floor(FF), 0), 0xffffffffffff) : 0
          })();
          if (FF > this._timestamp) this._timestamp = FF, this._resetCounter();
          else {
            if (this._timestamp >= FF + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return vu.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Ii
        }
      };
    let ci = FF => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let cF = 0; FF.length > cF; cF++) FF[cF] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return FF
    };
    Ec && !fI(Ec.crypto) && crypto.getRandomValues && (ci = FF => crypto.getRandomValues(FF));
    var Ii = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (ci(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Ki;
    const si = () => Ai().toString(),
      Ai = () => (Ki || (Ki = new Fi)).generate();
    let ui = "";
    const ii = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let bi = null;
    const oi = {
      _is_supported() {
        if (!DI(bi)) return bi;
        if (bi = !1, vc) try {
          const FF = `__ph_cookie_support_${si()}`;
          oi._set(FF, "xyz"), bi = '"xyz"' === Wu(FF), oi._remove(FF)
        } catch (KF) {
          bi = !1
        }
        return bi
      },
      _error(FF) {
        lu.error("cookieStore error: " + FF)
      },
      _get: Wu,
      _parse(FF) {
        let cF;
        try {
          cF = JSON.parse(oi._get(FF)) || {}
        } catch (FF) {}
        return cF
      },
      _set(FF, cF, IF, KF, sF) {
        if (!vc) return !1;
        try {
          let AF = "",
            uF = "";
          const iF = function(FF, cF) {
            if (cF) {
              let cF = function(FF) {
                let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vc;
                if (ui) return ui;
                if (!cF) return "";
                if (["localhost", "127.0.0.1"].includes(FF)) return "";
                const IF = FF.split(".");
                let KF = Math.min(IF.length, 8);
                const sF = "dmn_chk_" + si();
                for (; !ui && KF--;) {
                  const FF = IF.slice(KF).join("."),
                    AF = sF + "=1;domain=." + FF + ";path=/";
                  cF.cookie = AF + ";max-age=3", cF.cookie.includes(sF) && (cF.cookie = AF + ";max-age=0", ui = FF)
                }
                return ui
              }(FF);
              if (!cF) {
                const IF = (FF => {
                  const cF = FF.match(ii);
                  return cF ? cF[0] : ""
                })(FF);
                IF !== cF && lu.info("Warning: cookie subdomain discovery mismatch", IF, cF), cF = IF
              }
              return cF ? "; domain=." + cF : ""
            }
            return ""
          }(vc.location.hostname, KF);
          if (IF) {
            const FF = new Date;
            FF.setTime(FF.getTime() + 864e5 * IF), AF = "; expires=" + FF.toUTCString()
          }
          sF && (uF = "; secure");
          const bF = FF + "=" + encodeURIComponent(JSON.stringify(cF)) + AF + "; SameSite=Lax; path=/" + iF + uF;
          return bF.length > 3686.4 && lu.warn("cookieStore warning: large cookie, len=" + bF.length), vc.cookie = bF, !0
        } catch (FF) {
          return !1
        }
      },
      _remove(FF, cF) {
        if ((null == vc ? void 0 : vc.cookie) && (!cF || !DI(Wu(FF)))) try {
          oi._set(FF, "", -1, cF)
        } catch (FF) {
          return
        }
      }
    };
    let ri = null;
    const Gi = {
        _is_supported() {
          if (!DI(ri)) return ri;
          let FF = !0;
          if (fI(Ec)) FF = !1;
          else try {
            const cF = "__mplssupport__";
            Gi._set(cF, "xyz"), '"xyz"' !== Gi._get(cF) && (FF = !1), Gi._remove(cF)
          } catch (sF) {
            FF = !1
          }
          return FF || lu.error("localStorage unsupported; falling back to cookie store"), ri = FF, FF
        },
        _error(FF) {
          lu.error("localStorage error: " + FF)
        },
        _get(FF) {
          try {
            return null == Ec ? void 0 : Ec.localStorage.getItem(FF)
          } catch (FF) {
            Gi._error(FF)
          }
          return null
        },
        _parse(FF) {
          try {
            return JSON.parse(Gi._get(FF)) || {}
          } catch (FF) {}
          return null
        },
        _set(FF, cF) {
          try {
            return null == Ec || Ec.localStorage.setItem(FF, JSON.stringify(cF)), !0
          } catch (FF) {
            Gi._error(FF)
          }
          return !1
        },
        _remove(FF) {
          try {
            null == Ec || Ec.localStorage.removeItem(FF)
          } catch (FF) {
            Gi._error(FF)
          }
        }
      },
      ki = [zF, iF, QF, bF, SF, GF, rF, oF, BF],
      Qi = [MF, fF, WF, vF, Mc, fc, xF, Sc],
      Yi = FF => FF + "_cpm",
      zi = ["__proto__", "constructor", "prototype"],
      Bi = FF => {
        if (!RI(FF)) return {};
        const cF = {};
        return Object.keys(FF).forEach((IF => {
          -1 === zi.indexOf(IF) && (cF[IF] = FF[IF])
        })), cF
      },
      Ji = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const IF = {};
        return [...Qi, ...cF].forEach((cF => {
          const KF = FF[cF];
          fI(KF) || DI(KF) || "" === KF || (IF[cF] = KF)
        })), IF
      },
      Si = FF => {
        let cF = 5381,
          IF = 2166136261;
        for (let KF = 0; FF.length > KF; KF++) {
          const sF = FF.charCodeAt(KF);
          cF = 33 * cF ^ sF, IF = Math.imul(IF ^ sF, 16777619)
        }
        return FF.length.toString(36) + "." + (cF >>> 0).toString(36) + "." + (IF >>> 0).toString(36)
      },
      Vi = (FF, cF) => ({
        p: cF,
        f: Si(JSON.stringify(FF))
      }),
      ti = (FF, cF) => {
        if (!cF) return {
          properties: [],
          isValid: !1
        };
        try {
          const IF = oi._parse(Yi(FF)),
            KF = (null == IF ? void 0 : IF.f) === Si(cF) && VI(IF.p);
          return {
            properties: KF ? IF.p : [],
            isValid: KF
          }
        } catch (FF) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Ri = (FF, cF) => cF + "|" + (oi._get(Yi(FF)) || ""),
      fi = {},
      Mi = {
        _is_supported: () => !0,
        _error(FF) {
          lu.error("memoryStorage error: " + FF)
        },
        _get: FF => FF in fi ? fi[FF] : null,
        _parse: FF => FF in fi ? fi[FF] : null,
        _set: (FF, cF) => (fi[FF] = cF, !0),
        _remove(FF) {
          delete fi[FF]
        }
      };
    let ei = null;
    const Di = {
      _is_supported() {
        if (!DI(ei)) return ei;
        if (ei = !0, fI(Ec)) ei = !1;
        else try {
          const FF = "__support__";
          Di._set(FF, "xyz"), '"xyz"' !== Di._get(FF) && (ei = !1), Di._remove(FF)
        } catch (KF) {
          ei = !1
        }
        return ei
      },
      _error(FF) {
        lu.error("sessionStorage error: ", FF)
      },
      _get(FF) {
        try {
          return null == Ec ? void 0 : Ec.sessionStorage.getItem(FF)
        } catch (FF) {
          Di._error(FF)
        }
        return null
      },
      _parse(FF) {
        try {
          return JSON.parse(Di._get(FF)) || null
        } catch (FF) {}
        return null
      },
      _set(FF, cF) {
        try {
          return null == Ec || Ec.sessionStorage.setItem(FF, JSON.stringify(cF)), !0
        } catch (FF) {
          Di._error(FF)
        }
        return !1
      },
      _remove(FF) {
        try {
          null == Ec || Ec.sessionStorage.removeItem(FF)
        } catch (FF) {
          Di._error(FF)
        }
      }
    };
    var Li = class {
      constructor(FF) {
        this._instance = FF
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
      optInOut(FF) {
        this.lz._set(this._storageKey, FF ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.lz._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: FF,
          opt_out_capturing_cookie_prefix: cF,
          consent_persistence_name: IF
        } = this._instance.config;
        return IF || (cF ? cF + FF : "__ph_opt_in_out_" + FF)
      }
      get _storedConsent() {
        const FF = this.lz._get(this._storageKey);
        return OI(FF) ? 1 : kI(UI, FF) ? 0 : -1
      }
      get lz() {
        const FF = this._config.opt_out_capturing_persistence_type,
          cF = "localStorage" === FF ? Gi : oi,
          IF = cF._is_supported() ? cF : Mi;
        if (!this._persistentStore || this._persistentStore !== IF) {
          this._persistentStore = IF;
          const cF = "localStorage" === FF ? oi : Gi;
          cF._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(OI(cF._get(this._storageKey))), cF._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Wc ? void 0 : Wc.doNotTrack, null == Wc ? void 0 : Wc.msDoNotTrack, iI.doNotTrack, null == Wc ? void 0 : Wc.globalPrivacyControl].some((FF => OI(FF)))
      }
    };

    function Ci(FF, cF) {
      var IF;
      const KF = null == FF || null === (IF = FF.config) || void 0 === IF ? void 0 : IF.get_current_url;
      if (!tI(KF)) return cF;
      try {
        const FF = KF(cF);
        return MI(FF) && FF ? FF : cF
      } catch (FF) {
        return lu.error("Error in get_current_url, falling back to window.location.href", FF), cF
      }
    }

    function xi(FF) {
      var cF;
      return FF instanceof Element && ("__POSTHOG_TOOLBAR__" === FF.id || !!(null === (cF = FF.closest) || void 0 === cF ? void 0 : cF.call(FF, ".toolbar-global-fade-container")))
    }

    function ai(FF) {
      return !!FF && 1 === FF.nodeType
    }

    function qi(FF, cF) {
      return !!FF && !!FF.tagName && FF.tagName.toLowerCase() === cF.toLowerCase()
    }

    function Pi(FF) {
      return !!FF && 3 === FF.nodeType
    }

    function Ti(FF) {
      return !!FF && 11 === FF.nodeType && ai(FF.host)
    }

    function di(FF) {
      return FF ? QI(FF).split(/\s+/) : []
    }

    function Xi(FF, cF) {
      const IF = function(FF) {
        var cF;
        const IF = null == Ec || null === (cF = Ec.location) || void 0 === cF ? void 0 : cF.href;
        return fI(IF) ? void 0 : Ci(FF, IF)
      }(cF);
      return !!(IF && FF && FF.some((FF => IF.match(FF))))
    }

    function yi(FF) {
      let cF = "";
      switch (typeof FF.className) {
        case "string":
          cF = FF.className;
          break;
        case "object":
          cF = (FF.className && "baseVal" in FF.className ? FF.className.baseVal : null) || FF.getAttribute("class") || "";
          break;
        default:
          cF = ""
      }
      return di(cF)
    }

    function li(FF) {
      return LI(FF) ? null : QI(FF).split(/(\s+)/).filter((FF => Bb(FF))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Hi(FF) {
      let cF = "";
      return ib(FF) && !bb(FF) && FF.childNodes && FF.childNodes.length && Uu(FF.childNodes, (function(FF) {
        var IF;
        Pi(FF) && FF.textContent && (cF += null !== (IF = li(FF.textContent)) && void 0 !== IF ? IF : "")
      })), QI(cF)
    }

    function Oi(FF) {
      var cF;
      return fI(FF.target) ? FF.srcElement || null : (null === (cF = FF.target) || void 0 === cF ? void 0 : cF.shadowRoot) ? FF.composedPath()[0] || null : FF.target || null
    }
    const Ui = ["a", "button", "form", "input", "select", "textarea", "label"];

    function mi(FF, cF) {
      const IF = FF.matches || FF.matchesSelector || FF.msMatchesSelector || FF.mozMatchesSelector || FF.webkitMatchesSelector || FF.oMatchesSelector;
      try {
        return !!IF && IF.call(FF, cF)
      } catch (FF) {
        return !1
      }
    }

    function ni(FF, cF) {
      if (fI(cF)) return !0;
      for (const IF of FF)
        if (cF.some((FF => mi(IF, FF)))) return !0;
      return !1
    }

    function Zi(FF) {
      const cF = FF.parentNode;
      return !(!cF || !ai(cF)) && cF
    }
    const ji = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Ni = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      wi = [...Ni, "+", "-", "\u2212", "\u2013"],
      Ei = wi.length + 10,
      gi = ["button", "a", "input", "select", "textarea", "label"],
      Wi = ["button", "link", "tab", "menuitem", "option"],
      vi = (FF, cF) => /[a-z0-9]/i.test(cF) ? kI(wi, cF) ? new RegExp(`\\b${cF}\\b`).test(FF) : FF.includes(cF) : FF === cF,
      Fb = FF => kI(gi, FF.tagName.toLowerCase()) || kI(Wi, (FF.getAttribute("role") || "").toLowerCase());

    function cb(FF) {
      let cF = "",
        IF = "";
      const KF = FF => {
        ai(FF) && ib(FF) && !bb(FF) && (cF += ` ${Hi(FF)}`, IF = IF || FF.getAttribute("aria-label") || "", Uu(FF.childNodes, KF))
      };
      KF(FF), cF = QI(cF.replace(/\s+/g, " "));
      const sF = (Bb(cF) ? cF : "").toLowerCase(),
        AF = FF.getAttribute("aria-label") || (sF ? "" : IF);
      return {
        safeText: sF,
        ariaLabel: QI(AF).toLowerCase()
      }
    }
    const Ib = [".ph-no-rageclick", ".ph-no-capture"],
      Kb = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function sb(FF, cF) {
      if (!Ec || Ab(FF)) return !1;
      let IF, KF, sF;
      var AF, uF;
      if (aI(cF) ? (IF = !!cF && Ib, KF = void 0, sF = !1) : (IF = null !== (AF = null == cF ? void 0 : cF.css_selector_ignorelist) && void 0 !== AF ? AF : Ib, KF = null == cF ? void 0 : cF.content_ignorelist, sF = null !== (uF = null == cF ? void 0 : cF.ignore_text_selection) && void 0 !== uF && uF), !1 === IF) return !1;
      if (sF && function(FF) {
          return !(!FF || !ai(FF)) && (!!qi(FF, "textarea") || (qi(FF, "input") ? kI(Kb, (FF.getAttribute("type") || "").toLowerCase()) : function(FF) {
            var cF;
            if (FF.isContentEditable) return !0;
            const IF = null === (cF = FF.getAttribute) || void 0 === cF ? void 0 : cF.call(FF, "contenteditable");
            return "true" === IF || "" === IF
          }(FF)))
        }(FF)) return !1;
      const {
        targetElementList: iF
      } = ub(FF, !1);
      return !(KF && function(FF, cF) {
        let IF, {
          safeText: KF,
          ariaLabel: sF
        } = cF;
        if (!0 === FF) IF = Ni;
        else {
          if (!VI(FF)) return !1;
          if (FF.length > Ei) return lu.error(`[PostHog] content_ignorelist array cannot exceed ${Ei} items. Use css_selector_ignorelist for more complex matching.`), !1;
          IF = FF.map((FF => FF.toLowerCase()))
        }
        return IF.some((FF => vi(KF, FF) || vi(sF, FF)))
      }(KF, function(FF, cF) {
        for (const IF of cF)
          if (Fb(IF)) return cb(IF);
        for (const IF of cF) {
          try {
            if ("pointer" !== (null == Ec ? void 0 : Ec.getComputedStyle(IF).getPropertyValue("cursor"))) break
          } catch (FF) {
            break
          }
          const cF = cb(IF);
          if (cF.safeText || cF.ariaLabel) return cF
        }
        return cb(FF)
      }(FF, iF)) || ni(iF, IF))
    }
    const Ab = FF => !FF || qi(FF, "html") || !ai(FF),
      ub = (FF, cF) => {
        if (!Ec || Ab(FF)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let IF = !1;
        const KF = [FF];
        let sF = FF;
        for (; sF.parentNode && !qi(sF, "body");) {
          if (Ti(sF.parentNode)) {
            KF.push(sF.parentNode.host), sF = sF.parentNode.host;
            continue
          }
          const AF = Zi(sF);
          if (!AF) break;
          if (cF || Ui.indexOf(AF.tagName.toLowerCase()) > -1) IF = !0;
          else try {
            const FF = Ec.getComputedStyle(AF);
            FF && "pointer" === FF.getPropertyValue("cursor") && (IF = !0)
          } catch (FF) {}
          KF.push(AF), sF = AF
        }
        return {
          parentIsUsefulElement: IF,
          targetElementList: KF
        }
      };

    function ib(FF) {
      const cF = new Set;
      let IF = 0;
      for (let AF = FF; AF.parentNode && !qi(AF, "body"); AF = AF.parentNode) {
        if (IF++ >= 1e3 || cF.has(AF)) return !1;
        cF.add(AF);
        const FF = yi(AF);
        if (kI(FF, "ph-sensitive") || kI(FF, "ph-no-capture")) return !1
      }
      if (kI(yi(FF), "ph-include")) return !0;
      const KF = FF.type || "";
      if (MI(KF)) switch (KF.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const sF = FF.name || FF.id || "";
      return !MI(sF) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(sF.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function bb(FF) {
      return !!(qi(FF, "input") && !["button", "checkbox", "submit", "reset"].includes(FF.type) || qi(FF, "select") || qi(FF, "textarea") || "true" === FF.getAttribute("contenteditable"))
    }
    const ob = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      rb = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Gb = [16, 15, 14, 13],
      kb = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Qb = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Yb = /[0-9A-Za-z_]/;

    function zb(FF) {
      let cF = 0,
        IF = !1;
      for (let KF = FF.length - 1; KF >= 0; KF--) {
        let sF = FF.charCodeAt(KF) - 48;
        IF && (sF *= 2, sF > 9 && (sF -= 9)), cF += sF, IF = !IF
      }
      return cF % 10 == 0
    }

    function Bb(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (LI(FF)) return !1;
      if (MI(FF)) {
        if (FF = QI(FF), cF ? ob.test((FF || "").replace(/[- ]/g, "")) : function(FF) {
            let cF;
            for (rb.lastIndex = 0; cF = rb.exec(FF);) {
              const FF = cF[2];
              if (!FF) continue;
              const IF = FF.replace(/[- ]/g, "");
              for (let cF = 0; IF.length > cF; cF++)
                for (const FF of Gb) {
                  const KF = cF + FF;
                  if (IF.length >= KF) {
                    const FF = IF.slice(cF, KF);
                    if (ob.test(FF) && zb(FF)) return !0
                  }
                }
            }
            return !1
          }(FF)) return !1;
        if (cF ? kb.test(FF) : function(FF) {
            let cF;
            for (Qb.lastIndex = 0; cF = Qb.exec(FF);) {
              const FF = cF[1],
                IF = cF[3];
              if (!(FF && IF && Yb.test(FF) && Yb.test(IF))) return !0
            }
            return !1
          }(FF)) return !1
      }
      return !0
    }

    function Jb(FF) {
      let cF = Hi(FF);
      return cF = `${cF} ${Sb(FF)}`.trim(), Bb(cF) ? cF : ""
    }

    function Sb(FF) {
      let cF = "";
      return FF && FF.childNodes && FF.childNodes.length && Uu(FF.childNodes, (function(FF) {
        var IF;
        if (FF && "span" === (null === (IF = FF.tagName) || void 0 === IF ? void 0 : IF.toLowerCase())) try {
          const IF = Hi(FF);
          cF = `${cF} ${IF}`.trim(), FF.childNodes && FF.childNodes.length && (cF = `${cF} ${Sb(FF)}`.trim())
        } catch (FF) {
          lu.error("[AutoCapture]", FF)
        }
      })), cF
    }

    function Vb(FF) {
      return FF.replace(/"|\\"/g, '\\"')
    }

    function tb(FF) {
      const cF = FF.attr__class;
      if (cF) return VI(cF) ? cF : di(cF)
    }
    const Rb = Hu("[Dead Clicks]"),
      pb = () => !0,
      fb = FF => {
        var cF;
        const IF = !!(null === (cF = FF.instance.persistence) || void 0 === cF ? void 0 : cF.get_property(OF)),
          KF = FF.instance.config.capture_dead_clicks;
        return aI(KF) ? KF : !!RI(KF) || IF
      };
    var Mb = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(FF, cF, IF) {
        this.instance = FF, this.isEnabled = cF, this.onCapture = IF, this.startIfEnabledOrStop()
      }
      onRemoteConfig(FF) {
        if (!FF.ok) return;
        const cF = FF.config;
        "captureDeadClicks" in cF && (this.instance.persistence && this.instance.persistence.register({
          [OF]: cF.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(FF) {
        var cF, IF, KF;
        (null === (cF = iI.__PosthogExtensions__) || void 0 === cF ? void 0 : cF.initDeadClicksAutocapture) ? FF(): null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (KF = IF.loadExternalDependency) || void 0 === KF || KF.call(IF, this.instance, "dead-clicks-autocapture", (cF => {
          cF ? Rb.error("failed to load script", cF) : FF()
        }))
      }
      _start() {
        var FF;
        if (vc) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (FF = iI.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.initDeadClicksAutocapture)) {
            const FF = RI(this.instance.config.capture_dead_clicks) ? Vs({}, this.instance.config.capture_dead_clicks) : {};
            FF.__onCapture = this.onCapture, this.onCapture && (FF.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = iI.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, FF), this._lazyLoadedDeadClicksAutocapture.start(vc), Rb.info("starting...")
          }
        } else Rb.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Rb.info("stopping..."))
      }
    };
    const eb = Hu("[SegmentIntegration]");

    function Db(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const KF = FF.config.segment;
      if (!KF) return cF();
      const {
        analytics: sF,
        filterProperties: AF
      } = (FF => tI(FF.register))(uF = KF) ? {
        analytics: uF
      } : uF;
      var uF;
      ! function(FF, cF, IF, KF) {
        const sF = cF => {
            const sF = () => cF.anonymousId() || si();
            FF.config.get_device_id = sF, KF && cF.id() && (FF.register({
              distinct_id: cF.id(),
              $device_id: sF()
            }), FF.persistence.set_property(Sc, hc)), IF(KF ? void 0 : cF.anonymousId() || void 0)
          },
          AF = cF.user();
        "then" in AF && tI(AF.then) ? AF.then(sF) : sF(AF)
      }(FF, sF, (IF => {
        sF.register(function(FF, cF) {
          let {
            filterProperties: IF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || eb.warn("This browser does not have Promise support, and can not use the segment integration");
          const KF = (KF, sF) => {
            if (!sF) return KF;
            const AF = !!cF && KF.event.anonymousId === cF && !KF.event.userId;
            AF || KF.event.userId || KF.event.anonymousId === FF.get_distinct_id() || (eb.info("No userId set, resetting PostHog"), FF.reset()), AF || (cF = void 0), KF.event.userId && KF.event.userId !== FF.get_distinct_id() && (eb.info("UserId set, identifying with PostHog"), FF.identify(KF.event.userId));
            let uF = FF.calculateEventProperties(sF, KF.event.properties);
            if (!LI(IF)) {
              const FF = KF.event.properties || {},
                cF = {};
              for (const IF of Object.keys(uF)) JI.call(FF, IF) || (cF[IF] = uF[IF]);
              const sF = ((FF, cF) => {
                const IF = VI(FF) ? FF : [FF];
                let KF = Vs({}, cF);
                for (const sF of IF) try {
                  if (KF = sF(KF), LI(KF)) return null
                } catch (FF) {
                  return eb.error("Error in Segment filterProperties:", FF), null
                }
                return KF
              })(IF, cF);
              if (LI(sF)) return KF;
              uF = sF
            }
            return KF.event.properties = Object.assign({}, uF, KF.event.properties), KF
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: FF => KF(FF, FF.event.event),
            page: FF => KF(FF, Zc),
            identify: FF => KF(FF, Nc),
            screen: FF => KF(FF, "$screen")
          }
        }(FF, IF, {
          filterProperties: AF
        })).then((() => {
          cF()
        }), (FF => {
          eb.error("Failed to register the Segment integration", FF), cF()
        }))
      }), IF)
    }
    const Lb = "posthog-js";

    function Cb(FF) {
      let {
        organization: cF,
        projectId: IF,
        prefix: KF,
        severityAllowList: sF = ["error"],
        sendExceptionsToPostHog: AF = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return uF => {
        var iF, bF, oF, rF, GF;
        if ("*" !== sF && !sF.includes(uF.level) || !FF.__loaded) return uF;
        uF.tags || (uF.tags = {});
        const kF = FF.requestRouter.endpointFor("ui", `/project/${FF.config.token}/person/${FF.get_distinct_id()}`);
        uF.tags["PostHog Person URL"] = kF, FF.sessionRecordingStarted() && (uF.tags["PostHog Recording URL"] = FF.get_session_replay_url({
          withTimestamp: !0
        }));
        const QF = (null === (iF = uF.exception) || void 0 === iF ? void 0 : iF.values) || [],
          YF = QF.map((FF => Vs(Vs({}, FF), {}, {
            stacktrace: FF.stacktrace ? Vs(Vs({}, FF.stacktrace), {}, {
              type: "raw",
              frames: (FF.stacktrace.frames || []).map((FF => Vs(Vs({}, FF), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          zF = {
            $exception_message: (null === (bF = QF[0]) || void 0 === bF ? void 0 : bF.value) || uF.message,
            $exception_type: null === (oF = QF[0]) || void 0 === oF ? void 0 : oF.type,
            $exception_level: uF.level,
            $exception_list: YF,
            $sentry_event_id: uF.event_id,
            $sentry_exception: uF.exception,
            $sentry_exception_message: (null === (rF = QF[0]) || void 0 === rF ? void 0 : rF.value) || uF.message,
            $sentry_exception_type: null === (GF = QF[0]) || void 0 === GF ? void 0 : GF.type,
            $sentry_tags: uF.tags
          };
        var BF;
        return cF && IF && (zF.$sentry_url = (KF || "https://sentry.io/organizations/") + cF + "/issues/?project=" + IF + "&query=" + uF.event_id), AF && (null === (BF = FF.exceptions) || void 0 === BF || BF.sendExceptionEvent(zF)), uF
      }
    }
    var xb = class {
        constructor(FF, cF, IF, KF, sF, AF) {
          this.name = Lb, this.setupOnce = function(uF) {
            uF(Cb(FF, {
              organization: cF,
              projectId: IF,
              prefix: KF,
              severityAllowList: sF,
              sendExceptionsToPostHog: null == AF || AF
            }))
          }
        }
      },
      ab = class {
        constructor(FF) {
          this._onSessionIdChange = (FF, cF, IF) => {
            IF && (IF.noSessionId || IF.activityTimeout || IF.sessionPastMaximumLength || IF.crossTabAdoption) && (lu.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: FF,
              changeReason: IF
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = FF, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var FF;
          this._unsubscribeSessionId = null === (FF = this._instance.sessionManager) || void 0 === FF ? void 0 : FF.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var FF;
          null === (FF = this._unsubscribeSessionId) || void 0 === FF || FF.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(FF, cF) {
          var IF;
          const KF = this._previousPageViewProperties(FF, cF);
          return this._currentPageview = {
            pathname: null !== (IF = null == Ec ? void 0 : Ec.location.pathname) && void 0 !== IF ? IF : "",
            pageViewId: cF,
            timestamp: FF
          }, this._instance.scrollManager.resetContext(), KF
        }
        doPageLeave(FF) {
          var cF;
          return this._previousPageViewProperties(FF, null === (cF = this._currentPageview) || void 0 === cF ? void 0 : cF.pageViewId)
        }
        doEvent() {
          var FF;
          return {
            $pageview_id: null === (FF = this._currentPageview) || void 0 === FF ? void 0 : FF.pageViewId
          }
        }
        _previousPageViewProperties(FF, cF) {
          const IF = this._currentPageview;
          if (!IF) return {
            $pageview_id: cF
          };
          let KF = {
            $pageview_id: cF,
            $prev_pageview_id: IF.pageViewId
          };
          const sF = this._instance.scrollManager.getContext();
          if (sF && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: FF,
              lastScrollY: cF,
              maxScrollY: IF,
              maxContentHeight: AF,
              lastContentY: uF,
              maxContentY: iF
            } = sF;
            if (!(fI(FF) || fI(cF) || fI(IF) || fI(AF) || fI(uF) || fI(iF))) {
              FF = Math.ceil(FF), cF = Math.ceil(cF), IF = Math.ceil(IF), AF = Math.ceil(AF), uF = Math.ceil(uF), iF = Math.ceil(iF);
              const sF = FF > 1 ? NI(cF / FF, 0, 1, lu) : 1,
                bF = FF > 1 ? NI(IF / FF, 0, 1, lu) : 1,
                oF = AF > 1 ? NI(uF / AF, 0, 1, lu) : 1,
                rF = AF > 1 ? NI(iF / AF, 0, 1, lu) : 1;
              KF = hu(KF, {
                $prev_pageview_last_scroll: cF,
                $prev_pageview_last_scroll_percentage: sF,
                $prev_pageview_max_scroll: IF,
                $prev_pageview_max_scroll_percentage: bF,
                $prev_pageview_last_content: uF,
                $prev_pageview_last_content_percentage: oF,
                $prev_pageview_max_content: iF,
                $prev_pageview_max_content_percentage: rF
              })
            }
          }
          return IF.pathname && (KF.$prev_pageview_pathname = IF.pathname), IF.timestamp && (KF.$prev_pageview_duration = (FF.getTime() - IF.timestamp.getTime()) / 1e3), KF
        }
      };
    const qb = ["flags", "surveys"],
      Pb = {
        [pF]: {
          exposure: "hidden"
        },
        [DF]: {
          exposure: "hidden"
        },
        [LF]: {
          exposure: "hidden"
        },
        [PF]: {
          exposure: "hidden"
        },
        [xF]: {
          exposure: "hidden"
        },
        [qF]: {
          exposure: "hidden"
        },
        [TF]: {
          exposure: "event"
        },
        [dF]: {
          exposure: "hidden"
        },
        [hF]: {
          exposure: "hidden"
        },
        [XF]: {
          exposure: "event"
        },
        [yF]: {
          exposure: "hidden"
        },
        [lF]: {
          exposure: "event"
        },
        [HF]: {
          exposure: "event"
        },
        [OF]: {
          exposure: "event"
        },
        [UF]: {
          exposure: "hidden"
        },
        [mF]: {
          exposure: "event"
        },
        [nF]: {
          exposure: "hidden"
        },
        [ZF]: {
          exposure: "hidden"
        },
        [WF]: {
          exposure: "hidden"
        },
        [vF]: {
          exposure: "event"
        },
        [jF]: {
          exposure: "event",
          shouldSkipFromEventProperties: FF => DI(FF)
        },
        [Fc]: {
          exposure: "event"
        },
        [cc]: {
          exposure: "event"
        },
        [Ic]: {
          exposure: "event"
        },
        [Kc]: {
          exposure: "event"
        },
        [sc]: {
          exposure: "hidden"
        },
        [QF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [iF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [uF]: {
          exposure: "hidden"
        },
        [bF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [SF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [GF]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [kF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [VF]: {
          exposure: "hidden"
        },
        [tF]: {
          exposure: "hidden"
        },
        [zF]: {
          exposure: "hidden"
        },
        [YF]: {
          exposure: "hidden"
        },
        [uc]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [ic]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [bc]: {
          exposure: "event"
        },
        [oc]: {
          exposure: "hidden"
        },
        [rc]: {
          exposure: "hidden"
        },
        [Gc]: {
          exposure: "hidden"
        },
        [kc]: {
          exposure: "hidden"
        },
        [Qc]: {
          exposure: "hidden"
        },
        [Yc]: {
          exposure: "event"
        },
        [zc]: {
          exposure: "event"
        },
        [Bc]: {
          exposure: "event"
        },
        [Jc]: {
          exposure: "event"
        },
        [BF]: {
          exposure: "hidden"
        },
        [JF]: {
          exposure: "hidden"
        },
        [Ac]: {
          exposure: "event"
        },
        [oF]: {
          exposure: "hidden"
        },
        [rF]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Sc]: {
          exposure: "hidden"
        },
        [Vc]: {
          exposure: "hidden"
        },
        [tc]: {
          exposure: "hidden"
        },
        [Rc]: {
          exposure: "hidden"
        },
        [pc]: {
          exposure: "hidden"
        },
        [fc]: {
          exposure: "hidden"
        },
        [Mc]: {
          exposure: "hidden"
        },
        [NF]: {
          exposure: "event"
        },
        [wF]: {
          exposure: "event"
        },
        [EF]: {
          exposure: "event"
        },
        [gF]: {
          exposure: "event"
        },
        [Lc]: {
          exposure: "event"
        },
        [Cc]: {
          exposure: "event"
        },
        [xc]: {
          exposure: "hidden"
        },
        [ac]: {
          exposure: "hidden"
        },
        [qc]: {
          exposure: "hidden"
        },
        [Pc]: {
          exposure: "hidden"
        },
        [Tc]: {
          exposure: "hidden"
        },
        [dc]: {
          exposure: "hidden"
        },
        [Xc]: {
          exposure: "hidden"
        },
        [yc]: {
          exposure: "hidden"
        },
        [lc]: {
          exposure: "hidden"
        },
        [Hc]: {
          exposure: "event"
        }
      },
      Tb = [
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
      db = FF => {
        const cF = Pb[FF];
        if (cF) return cF;
        for (const [IF, KF] of Tb)
          if (0 === FF.indexOf(IF)) return KF
      };

    function Xb() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (KF) {
        return
      }
    }
    const yb = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (KF) {
          return !1
        }
      },
      lb = (FF, cF) => FF >= cF && yb(),
      Hb = (FF, cF, IF, KF) => {
        if (0 === FF) {
          if (yb()) {
            const FF = cF + 1;
            return FF === IF && KF(), FF
          }
          return cF
        }
        return 0
      },
      Ob = (FF, cF) => {
        try {
          let IF;
          return JSON.stringify(FF, ((FF, cF) => {
            var KF;
            return XI(cF) ? (null !== (KF = IF) && void 0 !== KF || (IF = new WeakMap), IF.has(cF) || IF.set(cF, ju(cF)), IF.get(cF)) : "bigint" == typeof cF ? cF.toString() : cF
          }), cF)
        } catch (cF) {
          return zI(FF)
        }
      },
      Ub = FF => {
        const cF = null == vc ? void 0 : vc.createElement("a");
        return fI(cF) ? null : (cF.href = FF, cF)
      },
      hb = function(FF, cF) {
        const IF = ((FF.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let KF;
        for (let sF = 0; IF.length > sF; sF++) {
          const FF = IF[sF].split("=");
          if (FF[0] === cF) {
            KF = FF;
            break
          }
        }
        if (!VI(KF) || 2 > KF.length) return "";
        {
          let FF = KF[1];
          try {
            FF = decodeURIComponent(FF)
          } catch (cF) {
            lu.error("Skipping decoding for malformed query param: " + FF)
          }
          return FF.replace(/\+/g, " ")
        }
      },
      mb = function(FF, cF, IF) {
        if (!FF || !cF || !cF.length) return FF;
        const KF = FF.split("#"),
          sF = KF[1],
          AF = (KF[0] || "").split("?"),
          uF = AF[1],
          iF = AF[0],
          bF = (uF || "").split("&"),
          oF = [];
        for (let GF = 0; bF.length > GF; GF++) {
          const FF = bF[GF].split("=");
          VI(FF) && (cF.includes(FF[0]) ? oF.push(FF[0] + "=" + IF) : oF.push(bF[GF]))
        }
        let rF = iF;
        return null != uF && (rF += "?" + oF.join("&")), null != sF && (rF += "#" + sF), rF
      },
      nb = function(FF, cF) {
        const IF = FF.match(new RegExp(cF + "=([^&]*)"));
        return IF ? IF[1] : null
      },
      Zb = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      jb = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Zb],
      Nb = "<masked>",
      wb = ["li_fat_id"];

    function Eb(FF, cF, IF) {
      if (!vc) return {};
      const KF = cF ? [...Zb, ...IF || []] : [],
        sF = gb(mb(vc.URL, KF, Nb), FF),
        AF = function() {
          const FF = {};
          return Uu(wb, (function(cF) {
            const IF = Wu(cF);
            FF[cF] = IF || null
          })), FF
        }();
      return hu(AF, sF)
    }

    function gb(FF, cF) {
      const IF = jb.concat(cF || []),
        KF = {};
      return Uu(IF, (function(cF) {
        const IF = hb(FF, cF);
        KF[cF] = IF || null
      })), KF
    }

    function Wb(FF) {
      const cF = function(FF) {
          return FF ? 0 === FF.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === FF.search("https?://(.*)bing.com") ? "bing" : 0 === FF.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === FF.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(FF),
        IF = "yahoo" != cF ? "q" : "p",
        KF = {};
      if (!DI(cF)) {
        KF.$search_engine = cF;
        const FF = vc ? hb(vc.referrer, IF) : "";
        FF.length && (KF.ph_keyword = FF)
      }
      return KF
    }

    function vb() {
      return navigator.language || navigator.userLanguage
    }

    function Fo() {
      const FF = vb();
      return "string" == typeof FF ? FF.split("-")[0] : void 0
    }
    const co = "$direct";

    function Io() {
      return (null == vc ? void 0 : vc.referrer) || co
    }

    function Ko(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const KF = FF ? [...Zb, ...cF || []] : [],
        sF = IF ? rs(null == FI ? void 0 : FI.href) : null == FI ? void 0 : FI.href,
        AF = null == sF ? void 0 : sF.substring(0, 1e3);
      return {
        r: Io().substring(0, 1e3),
        u: AF ? mb(AF, KF, Nb) : void 0
      }
    }

    function so(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var IF;
      const {
        r: KF,
        u: sF
      } = FF, AF = cF ? rs(sF) : sF, uF = {
        $referrer: KF,
        $referring_domain: null == KF ? void 0 : KF == co ? co : null === (IF = Ub(KF)) || void 0 === IF ? void 0 : IF.host
      };
      if (AF) {
        uF.$current_url = AF;
        const FF = Ub(AF);
        uF.$host = null == FF ? void 0 : FF.host, uF.$pathname = null == FF ? void 0 : FF.pathname;
        const cF = gb(AF);
        hu(uF, cF)
      }
      if (KF) {
        const FF = Wb(KF);
        hu(uF, FF)
      }
      return uF
    }

    function Ao() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (KF) {
        return
      }
    }
    const uo = {
        flags: rF,
        surveys: ic
      },
      io = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      bo = FF => `${FF}_cookie_identity_change_pending`,
      oo = FF => {
        let cF = "",
          IF = 0;
        for (const KF of FF) {
          const FF = encodeURIComponent(JSON.stringify(KF).slice(1, -1)).length;
          if (IF + FF > 1e3) break;
          cF += KF, IF += FF
        }
        return cF
      },
      ro = "main",
      Go = [QF, iF, bF, SF, GF, rF, kF, zF],
      ko = FF => -1 !== Go.indexOf(FF),
      Qo = [xF, qF],
      Yo = FF => -1 !== Qo.indexOf(FF),
      zo = (FF, cF) => {
        try {
          return JSON.stringify(FF) === JSON.stringify(cF)
        } catch (AF) {
          return FF === cF
        }
      },
      Bo = FF => {
        if (!FF) return {};
        const cF = JSON.parse(FF);
        return RI(cF) ? cF : {}
      },
      Jo = (FF, cF) => {
        Uu(FF, ((IF, KF) => {
          const sF = db(KF);
          sF && "event" !== sF.exposure || {}.hasOwnProperty.call(cF, KF) || delete FF[KF]
        }))
      };
    var So = class {
      constructor(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !FF.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = FF, this._ownsSplitStorage = IF, this.props = {}, this._campaign_params_url = void 0, this._name = (FF => {
            let cF = "";
            return FF.token && (cF = FF.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), FF.persistence_name ? "ph_" + FF.persistence_name : "ph_" + cF + "_posthog"
          })(FF), this._disabled = FF.disable_persistence || !!cF, this.lz = this._buildStorage(FF), this._splitStorage = this._resolveSplitStorage(FF), this.load(KF), this._markLoadedCrossTabFeatureFlagChangesPending(), FF.debug && lu.info("Persistence loaded", FF.persistence, Vs({}, this.props)), this.update_config(FF, FF, cF), this.save(), Ec) {
          const FF = () => this.flush();
          Eu(Ec, "beforeunload", FF, {
            capture: !1
          }), Eu(Ec, "pagehide", FF, {
            capture: !1
          }), this._onStorage = FF => {
            if (this._splitStorageEligible && (!FF.storageArea || FF.storageArea === (null == Ec ? void 0 : Ec.localStorage)) && FF.key)
              if (FF.key !== this._name) {
                if (this._splitStorage) {
                  const cF = qb.find((cF => FF.key === this._groupEntryName(cF)));
                  cF && this._syncCrossTabFeatureFlagProperties(FF.key, cF)
                }
              } else this._syncCrossTabFeatureFlagProperties(FF.key, ro)
          }, Eu(Ec, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(FF) {
        Object.entries(FF).forEach((FF => {
          let [cF, IF] = FF;
          const KF = this._pendingCrossTabFeatureFlagChanges.get(cF);
          if (!ko(cF) || !0 === KF) return;
          if (!0 === IF) return void this._setCrossTabFeatureFlagChangesPending(cF, !0);
          const sF = new Set(KF || []);
          IF.forEach((FF => sF.add(FF))), sF.size && this._setCrossTabFeatureFlagChangesPending(cF, sF)
        }))
      }
      onCrossTabFeatureFlagChange(FF) {
        return this._crossTabFeatureFlagHandlers.add(FF), () => this._crossTabFeatureFlagHandlers.delete(FF)
      }
      destroy() {
        this._onStorage && Ec && (Ec.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(FF, cF) {
        let IF, KF, sF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (KF = Gi._get(FF), DI(KF)) {
            const FF = this._slotWriteState(cF);
            return FF.storageValue = null, cF !== ro && (FF.persisted = !1), !1
          }
          IF = Bo(KF)
        } catch (FF) {
          return !1
        }
        const AF = cF === ro ? IF : Gi._parse(this._name);
        if (AF && this._hasCrossTabFeatureFlagIdentityMismatch(AF)) return !1;
        const uF = this._mergeCrossTabFeatureFlagProperties(IF, cF, sF);
        return cF === ro && this._splitStorage && !zo(this._partitionProps().main, IF) || this._rememberCrossTabStorageFingerprint(IF, cF, !0, KF), uF
      }
      _hasCrossTabFeatureFlagIdentityMismatch(FF) {
        const cF = this.props[fF],
          IF = FF[fF];
        return !fI(cF) && !fI(IF) && cF !== IF
      }
      _rememberCrossTabStorageFingerprint(FF, cF, IF, KF) {
        const sF = this._slotWriteState(cF);
        sF.storageValue = KF, cF !== ro && (sF.persisted = IF);
        try {
          sF.fingerprint = this._entryFingerprint(FF, cF)
        } catch (FF) {
          sF.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(FF, cF, IF) {
        let KF = !1;
        return Go.forEach((IF => {
          var sF;
          const AF = null === (sF = db(IF)) || void 0 === sF ? void 0 : sF.storageGroup;
          if (cF === ro && this._splitStorage && AF || cF !== ro && AF !== cF) return;
          const uF = IF in FF,
            iF = this._mergePendingCrossTabFeatureFlagChanges(IF, uF ? FF[IF] : void 0),
            bF = this._pendingCrossTabFeatureFlagChanges.has(IF) ? IF in this.props : uF;
          bF === IF in this.props && zo(iF, this.props[IF]) || (bF ? this._setProp(IF, iF, !1) : this._deleteProp(IF, !1), KF = !0)
        })), KF && IF && this._crossTabFeatureFlagHandlers.forEach((FF => FF())), KF
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const FF = Gi._get(this._name),
            cF = this._slotWriteState(ro);
          let IF, KF = !1,
            sF = !1;
          if (FF !== cF.storageValue)
            if (DI(FF)) cF.storageValue = null;
            else {
              if (IF = Bo(FF), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(IF), this._crossTabFeatureFlagIdentityMismatch) return !1;
              sF = this._mergeCrossTabFeatureFlagProperties(IF, ro, !1), !this._splitStorage || zo(this._partitionProps().main, IF) ? this._rememberCrossTabStorageFingerprint(IF, ro, !0, FF) : cF.storageValue = FF, KF = !0
            } return this._splitStorage && qb.forEach((FF => {
            const cF = Gi._get(this._groupEntryName(FF)),
              AF = this._slotWriteState(FF),
              uF = IF || {},
              iF = KF && Go.some((cF => {
                var IF;
                return (null === (IF = db(cF)) || void 0 === IF ? void 0 : IF.storageGroup) === FF && cF in uF
              }));
            if (cF === AF.storageValue && !iF) return;
            if (DI(cF)) return AF.storageValue = null, AF.persisted = !1, void(iF && (sF = this._mergeCrossTabFeatureFlagProperties(uF, FF, !1) || sF));
            const bF = Bo(cF);
            sF = this._mergeCrossTabFeatureFlagProperties(bF, FF, !1) || sF, this._rememberCrossTabStorageFingerprint(bF, FF, !0, cF)
          })), sF
        } catch (KF) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(FF, cF) {
        this._pendingCrossTabFeatureFlagChanges.set(FF, cF);
        const IF = db(FF);
        (null == IF ? void 0 : IF.volatile) || (this._slotWriteState((this._splitStorage ? null == IF ? void 0 : IF.storageGroup : void 0) || ro).fingerprint = void 0, this._markGroupDirty(FF))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        Go.forEach((FF => this._pendingCrossTabFeatureFlagChanges.set(FF, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const FF = Gi._get(this._name),
            cF = Bo(FF);
          this._slotWriteState(ro).storageValue = FF, Go.forEach((FF => {
            var IF;
            const KF = this._splitStorage ? null === (IF = db(FF)) || void 0 === IF ? void 0 : IF.storageGroup : void 0,
              sF = KF ? Gi._get(this._groupEntryName(KF)) : null;
            if (KF) {
              const FF = this._slotWriteState(KF);
              FF.storageValue = sF, FF.persisted = !DI(sF)
            }
            const AF = KF && !DI(sF) ? Bo(sF) : cF;
            FF in this.props ? this._markPendingCrossTabFeatureFlagChanges(FF, AF[FF], this.props[FF]) : FF in AF && this._setCrossTabFeatureFlagChangesPending(FF, !0)
          }))
        } catch (KF) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(FF, cF) {
        const IF = this._pendingCrossTabFeatureFlagChanges.get(FF);
        if (!IF) return cF;
        if (!0 === IF) return this.props[FF];
        if ("$active_feature_flags" === FF) {
          const KF = new Set(VI(cF) ? cF : []),
            sF = new Set(VI(this.props[FF]) ? this.props[FF] : []);
          return IF.forEach((FF => sF.has(FF) ? KF.add(FF) : KF.delete(FF))), Array.from(KF)
        }
        const KF = RI(cF) ? Vs({}, cF) : {},
          sF = RI(this.props[FF]) ? this.props[FF] : {};
        return IF.forEach((FF => {
          FF in sF ? KF[FF] = sF[FF] : delete KF[FF]
        })), KF
      }
      _markPendingCrossTabFeatureFlagChanges(FF, cF, IF) {
        if (!ko(FF)) return;
        const KF = this._pendingCrossTabFeatureFlagChanges.get(FF);
        if (!0 === KF) return;
        let sF = cF;
        if (this._splitStorageEligible) try {
          var AF;
          const cF = this._splitStorage ? null === (AF = db(FF)) || void 0 === AF ? void 0 : AF.storageGroup : void 0,
            IF = cF ? this._groupEntryName(cF) : this._name;
          sF = Bo(Gi._get(IF))[FF]
        } catch (FF) {}
        const uF = new Set(KF || []);
        if ("$active_feature_flags" === FF) {
          if (!fI(cF) && !VI(cF) || !fI(sF) && !VI(sF) || !VI(IF)) return void this._setCrossTabFeatureFlagChangesPending(FF, !0);
          const KF = new Set(cF || []),
            AF = new Set(sF || []),
            iF = new Set(IF);
          new Set([...KF, ...iF]).forEach((FF => {
            KF.has(FF) !== iF.has(FF) && uF.add(FF)
          })), uF.forEach((FF => {
            AF.has(FF) === iF.has(FF) && uF.delete(FF)
          }))
        } else {
          if (!RI(IF)) return void(zo(sF, IF) ? this._pendingCrossTabFeatureFlagChanges.delete(FF) : this._setCrossTabFeatureFlagChangesPending(FF, !0));
          {
            if (!fI(cF) && !RI(cF) || fI(cF) && pI(IF) && fI(sF)) return void this._setCrossTabFeatureFlagChangesPending(FF, !0);
            const KF = RI(cF) ? cF : {},
              AF = RI(sF) ? sF : {};
            new Set([...Object.keys(KF), ...Object.keys(IF)]).forEach((FF => {
              FF in KF == FF in IF && zo(KF[FF], IF[FF]) || uF.add(FF)
            })), uF.forEach((FF => {
              FF in AF == FF in IF && zo(AF[FF], IF[FF]) && uF.delete(FF)
            }))
          }
        }
        uF.size ? this._setCrossTabFeatureFlagChangesPending(FF, uF) : this._pendingCrossTabFeatureFlagChanges.delete(FF)
      }
      _saveDebounceMs() {
        var FF;
        const cF = null === (FF = this._config) || void 0 === FF ? void 0 : FF.persistence_save_debounce_ms;
        return CI(cF) && cF > 0 ? cF : 0
      }
      _rememberCurrentCookieProperties(FF) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (FF) try {
            const cF = Ji(FF, this._config.cookie_persisted_properties || []),
              IF = Vi(cF, this._config.cookie_persisted_properties || []),
              KF = JSON.stringify(cF) + "|" + JSON.stringify(IF),
              sF = oi._get(this._name) || void 0;
            sF && Ri(this._name, sF) === KF && (this._lastSeenCookiePropertiesFingerprint = KF, this._lastSeenMainCookieValue = sF)
          } catch (FF) {} else try {
            const FF = oi._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = FF ? Ri(this._name, FF) : void 0, this._lastSeenMainCookieValue = FF
          } catch (FF) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(FF) {
        let cF, IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !IF || this._cookieSyncSuppressed || !FF.cookieWinsOnConflict || "localstorage+cookie" !== FF.persistence.toLowerCase()) return !1;
        try {
          cF = oi._get(this._name) || void 0
        } catch (FF) {}
        if (!cF || cF === this._lastSeenMainCookieValue) return !1;
        const KF = Ri(this._name, cF);
        let sF;
        try {
          sF = Bi(JSON.parse(cF))
        } catch (FF) {
          return !1
        }
        if ((oi._get(this._name) || void 0) !== cF) return !1;
        this._lastSeenCookiePropertiesFingerprint = KF, this._lastSeenMainCookieValue = cF;
        const AF = ti(this._name, cF),
          uF = [...Qi, ...AF.properties],
          kF = {};
        if (Object.keys(sF).forEach((FF => {
            const cF = sF[FF];
            (fI(cF) || DI(cF) || "" === cF || "$user_state" === FF && "anonymous" !== cF && "identified" !== cF) && (kF[FF] = !0, delete sF[FF])
          })), pI(sF)) return !1;
        const JF = "distinct_id" in sF || "anonymous" === sF.$user_state || "identified" === sF.$user_state,
          VF = this.props,
          tF = VF[fF],
          RF = VF[Sc],
          pF = hu({}, VF);
        [...Qi, ...FF.cookie_persisted_properties || []].forEach((FF => {
          if (-1 !== uF.indexOf(FF) && !(FF in sF) && !kF[FF] && (JF || "distinct_id" !== FF && "$user_state" !== FF)) {
            const cF = pF[FF];
            (AF.isValid || -1 === Qi.indexOf(FF) || !1 !== cF && 0 !== cF) && delete pF[FF]
          }
        })), this.props = hu(pF, sF), Go.forEach((FF => {
          const cF = FF in this.props;
          FF in VF === cF && zo(VF[FF], this.props[FF]) || (cF ? this._markPendingCrossTabFeatureFlagChanges(FF, VF[FF], this.props[FF]) : this._setCrossTabFeatureFlagChangesPending(FF, !0))
        })), !JF || "$user_state" in sF || "$user_state" in this.props || this._setProp(Sc, Uc);
        const MF = this.props[fF],
          eF = this.props[Sc];
        return !JF || MF === tF && eF === RF || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Di._set(bo(this._name), !0), this._deleteProp(zF), this._deleteProp(iF), this._deleteProp(QF), this._deleteProp(bF), this._deleteProp(SF), this._deleteProp(GF), this._deleteProp(rF), this._deleteProp(oF), this._deleteProp(BF), "anonymous" !== eF || "identified" !== RF && "anonymous" !== sF.$user_state && (fI(tF) || MF === tF) || (Jo(this.props, sF), this._deleteProp(YF)), "identified" === eF ? this.props.$user_id = MF : delete this.props.$user_id, this._deleteProp(DF)), !0
      }
      consumeCookieIdentityChange() {
        const FF = bo(this._name),
          cF = this._cookieIdentityChangePending || !!Di._get(FF);
        return this._cookieIdentityChangePending = !1, cF && Di._remove(FF), cF
      }
      _beginCookieSyncSuppression() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !FF || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (fI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[ro], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          FF ? this._publishSuppressedCookieSnapshot() : fI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(FF) {
        -1 === io.indexOf(FF.persistence.toLowerCase()) && (lu.critical("Unknown persistence type " + FF.persistence + "; falling back to localStorage+cookie"), FF.persistence = "localStorage+cookie");
        const cF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const KF = [...Qi, ...FF];
          return Vs(Vs({}, Gi), {}, {
            _parse(FF) {
              try {
                let AF, uF = {};
                try {
                  AF = oi._get(FF) || void 0, uF = AF ? Bi(JSON.parse(AF)) : {}
                } catch (FF) {}
                const iF = JSON.parse(Gi._get(FF) || "{}");
                let bF;
                if (cF) {
                  const cF = ti(FF, AF),
                    IF = [...Qi, ...cF.properties],
                    oF = {};
                  Object.keys(uF).forEach((FF => {
                    const cF = uF[FF];
                    DI(cF) || "" === cF || "$user_state" === FF && "anonymous" !== cF && "identified" !== cF || (oF[FF] = cF)
                  }));
                  const rF = "distinct_id" in oF || "anonymous" === oF.$user_state || "identified" === oF.$user_state;
                  if (Object.keys(oF).length > 0) {
                    var sF;
                    const FF = iF[fF],
                      AF = null !== (sF = iF.$user_state) && void 0 !== sF ? sF : Uc;
                    KF.forEach((FF => {
                      if (-1 !== IF.indexOf(FF) && !(FF in uF) && (rF || "distinct_id" !== FF && "$user_state" !== FF)) {
                        const IF = iF[FF];
                        (cF.isValid || -1 === Qi.indexOf(FF) || !1 !== IF && 0 !== IF) && delete iF[FF]
                      }
                    })), !rF || "$user_state" in uF || "$user_state" in iF || (iF[Sc] = Uc), !rF || ("distinct_id" in oF ? oF[fF] : iF[fF]) === FF && ("$user_state" in oF ? oF[Sc] : iF[Sc]) === AF || (ki.forEach((FF => delete iF[FF])), "identified" === oF.$user_state && "distinct_id" in oF ? iF.$user_id = oF[fF] : delete iF.$user_id, "identified" !== oF.$user_state && (delete iF[Ac], delete iF[YF]), delete iF.__alias)
                  }
                  bF = hu(iF, oF)
                } else bF = hu(uF, iF);
                return IF() || Gi._set(FF, bF), bF
              } catch (FF) {}
              return null
            },
            _set(IF, KF, sF, AF, uF, iF) {
              const bF = Gi._set(IF, KF, void 0, void 0, iF);
              try {
                const oF = Ji(KF, FF);
                if (Object.keys(oF).length) {
                  if (cF) {
                    const cF = Yi(IF),
                      rF = Vi(oF, FF);
                    if (oi._set(cF, rF, sF, AF, uF, iF), oi._get(cF) !== JSON.stringify(rF)) {
                      oi._remove(cF, AF);
                      const FF = Ji(KF);
                      return oi._set(IF, FF, sF, AF, uF, iF), bF
                    }
                  }
                  oi._set(IF, oF, sF, AF, uF, iF)
                }
              } catch (FF) {
                Gi._error(FF)
              }
              return bF
            },
            _remove(FF, cF) {
              try {
                null == Ec || Ec.localStorage.removeItem(FF), oi._remove(FF, cF), oi._remove(Yi(FF), cF)
              } catch (FF) {
                Gi._error(FF)
              }
            }
          })
        }(FF.cookie_persisted_properties || [], FF.cookieWinsOnConflict, (() => !!this._disabled));
        let IF, KF = !1,
          sF = !1;
        const AF = FF.persistence.toLowerCase();
        return "localstorage" === AF && Gi._is_supported() ? (IF = Gi, sF = !0) : "localstorage+cookie" === AF && cF._is_supported() ? (IF = cF, sF = !0, KF = !0) : "sessionstorage" === AF && Di._is_supported() ? IF = Di : "memory" === AF ? IF = Mi : "cookie" === AF && oi._is_supported() ? (IF = oi, KF = !0) : cF._is_supported() ? (IF = cF, sF = !0, KF = !0) : oi._is_supported() ? (IF = oi, KF = !0) : IF = Mi, this._splitStorageEligible = sF, this._storesIdentityInCookie = KF, IF
      }
      _groupEntryName(FF) {
        return `${this._name}__${FF}`
      }
      _resolveSplitStorage(FF) {
        return this._splitStorageEligible && !!FF.split_storage
      }
      properties() {
        const FF = {};
        return Uu(this.props, ((cF, IF) => {
          const KF = db(IF);
          if (!KF || "event" === KF.exposure) {
            var sF;
            if (null == KF || null === (sF = KF.shouldSkipFromEventProperties) || void 0 === sF ? void 0 : sF.call(KF, cF)) return;
            FF[IF] = cF
          }
        })), FF
      }
      load() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !FF) return;
        const cF = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          IF = cF ? Gi._parse(this._name) : null;
        let KF = {};
        if (cF) try {
          KF = Bi(oi._parse(this._name)), Uu(KF, ((FF, cF) => {
            (fI(FF) || DI(FF) || "" === FF) && delete KF[cF]
          }))
        } catch (FF) {}
        const sF = this.lz._parse(this._name);
        if (sF && (this.props = hu({}, sF)), this._splitStorage && this._loadGroupEntries(), cF && sF) {
          var AF, uF;
          const FF = null == IF ? void 0 : IF[fF],
            cF = null !== (AF = null == IF ? void 0 : IF.$user_state) && void 0 !== AF ? AF : Uc,
            iF = sF[fF],
            bF = null !== (uF = sF.$user_state) && void 0 !== uF ? uF : Uc;
          if (iF !== FF || bF !== cF) {
            this._cookieIdentityChangePending = !0, this._disabled || Di._set(bo(this._name), !0);
            const IF = hu({}, this.props);
            ki.forEach((FF => delete IF[FF])), "anonymous" !== bF || "identified" !== cF && "anonymous" !== KF.$user_state && (fI(FF) || iF === FF) || (Jo(IF, KF), delete IF[YF]), this.props = IF;
            const sF = new Set;
            ki.forEach((FF => {
              var cF;
              const IF = null === (cF = db(FF)) || void 0 === cF ? void 0 : cF.storageGroup;
              IF && sF.add(IF)
            })), sF.forEach((FF => {
              if (this._disabled) return;
              const cF = {};
              Uu(this.props, ((IF, KF) => {
                var sF;
                (null === (sF = db(KF)) || void 0 === sF ? void 0 : sF.storageGroup) === FF && (cF[KF] = IF)
              })), pI(cF) ? (Gi._remove(this._groupEntryName(FF)), this._slotState[FF] = {}) : Gi._set(this._groupEntryName(FF), cF) && (this._slotState[FF] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(cF, FF)
              })
            }))
          }
        }
        Di._get(bo(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const FF of qb) {
          const cF = Gi._parse(this._groupEntryName(FF));
          if (cF && !pI(cF)) {
            const IF = this._slotWriteState(FF);
            IF.persisted = !0, this._mainCarriesGroupKey(FF) || (IF.fingerprint = this._entryFingerprint(cF, FF)), this._groupEntryIsStale(FF, cF) || hu(this.props, cF)
          }
        }
      }
      _mainCarriesGroupKey(FF) {
        return Object.keys(this.props).some((cF => {
          var IF;
          return (null === (IF = db(cF)) || void 0 === IF ? void 0 : IF.storageGroup) === FF
        }))
      }
      _groupEntryIsStale(FF, cF) {
        const IF = uo[FF];
        if (!IF) return !1;
        const KF = cF[IF],
          sF = this.props[IF];
        return CI(KF) && CI(sF) && sF > KF
      }
      refreshKey(FF) {
        var cF;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(FF)) return;
        const IF = this._splitStorage ? null === (cF = db(FF)) || void 0 === cF ? void 0 : cF.storageGroup : void 0,
          KF = IF ? Gi._parse(this._groupEntryName(IF)) : this.lz._parse(this._name);
        if (KF && FF in KF) this._setProp(FF, KF[FF], !1);
        else {
          if (IF) {
            const cF = this.lz._parse(this._name);
            if (cF && FF in cF) return void this._setProp(FF, cF[FF], !1)
          }
          this._deleteProp(FF, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const FF = this._saveDebounceMs();
        FF > 0 ? fI(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), FF)) : this._writeNow()
      }
      flush() {
        fI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !FF) return;
        FF || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Qo.forEach((FF => this.refreshKey(FF))));
        const cF = !FF && !this._storageMigrationInProgress;
        cF || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const IF = !!cF && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lu.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(IF && this._crossTabFeatureFlagHandlers.forEach((FF => FF())));
        const KF = this._writeEntry(this.lz, this._name, this.props, ro);
        "written" === KF && this._rememberCurrentCookieProperties(this.props), "failed" !== KF && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), IF && this._crossTabFeatureFlagHandlers.forEach((FF => FF()))
      }
      _writeNowSplit() {
        const {
          main: FF,
          groups: cF
        } = this._partitionProps(), IF = this._writeEntry(this.lz, this._name, FF, ro);
        "written" === IF && this._rememberCurrentCookieProperties(FF), "failed" !== IF && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), Go.forEach((FF => {
          var cF;
          (null === (cF = db(FF)) || void 0 === cF ? void 0 : cF.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(FF)
        })));
        for (const sF of qb) {
          var KF;
          const FF = cF[sF];
          if (pI(FF) && !(null === (KF = this._slotState[sF]) || void 0 === KF ? void 0 : KF.persisted)) {
            Go.forEach((FF => {
              var cF;
              (null === (cF = db(FF)) || void 0 === cF ? void 0 : cF.storageGroup) === sF && this._pendingCrossTabFeatureFlagChanges.delete(FF)
            }));
            continue
          }
          const IF = this._writeEntry(Gi, this._groupEntryName(sF), FF, sF);
          "failed" !== IF && Go.forEach((FF => {
            const cF = db(FF);
            (null == cF ? void 0 : cF.storageGroup) !== sF || "written" !== IF && cF.volatile || this._pendingCrossTabFeatureFlagChanges.delete(FF)
          }))
        }
      }
      _partitionProps() {
        const FF = {},
          cF = {
            flags: {},
            surveys: {}
          };
        return Uu(this.props, ((IF, KF) => {
          var sF;
          const AF = null === (sF = db(KF)) || void 0 === sF ? void 0 : sF.storageGroup;
          AF ? cF[AF][KF] = IF : FF[KF] = IF
        })), {
          main: FF,
          groups: cF
        }
      }
      _entryFingerprint(FF, cF) {
        if (cF === ro) return JSON.stringify(FF) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const IF = {};
        return Uu(FF, ((FF, cF) => {
          var KF;
          IF[cF] = (null === (KF = db(cF)) || void 0 === KF ? void 0 : KF.volatile) ? "__volatile__" : FF
        })), JSON.stringify(IF)
      }
      _writeEntry(FF, cF, IF, KF) {
        const sF = this._slotWriteState(KF);
        if (KF !== ro && !sF.Az && !fI(sF.fingerprint)) return "skipped";
        let AF;
        try {
          if (AF = this._entryFingerprint(IF, KF), AF === sF.fingerprint) return sF.Az = !1, "skipped"
        } catch (FF) {
          AF = void 0
        }
        return FF._set(cF, IF, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (sF.Az = !1, KF !== ro && (sF.persisted = !0), fI(AF) || (sF.fingerprint = AF), this._splitStorageEligible && (sF.storageValue = Gi._get(cF)), "written") : (this._config.debug && lu.warn(`failed to persist storage entry "${cF}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: FF = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), fI(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.lz._remove(this._name, !1), this.lz._remove(this._name, !0), !FF && this._ownsSplitStorage)
          for (const cF of qb) Gi._remove(this._groupEntryName(cF));
        FF ? delete this._slotState[ro] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(FF, cF, IF) {
        if (RI(FF)) {
          this.syncCookieProperties(), fI(cF) && (cF = "None"), this._expire_days = fI(IF) ? this._default_expiry : IF;
          let KF = !1;
          if (Uu(FF, ((FF, IF) => {
              this.props.hasOwnProperty(IF) && this.props[IF] !== cF || (this._setProp(IF, FF), KF = !0)
            })), KF) return this.save(), !0
        }
        return !1
      }
      register(FF, cF) {
        if (RI(FF)) {
          this.syncCookieProperties(), this._expire_days = fI(cF) ? this._default_expiry : cF;
          let IF = !1;
          if (Uu(FF, ((cF, KF) => {
              FF.hasOwnProperty(KF) && (this.props[KF] !== cF || RI(cF) || VI(cF)) && (this._setProp(KF, cF), IF = !0)
            })), IF) return this.save(), !0
        }
        return !1
      }
      unregister(FF) {
        this.syncCookieProperties();
        const cF = "string" == typeof FF ? [FF] : FF;
        let IF = !1;
        for (const KF of cF) KF in this.props && (this._deleteProp(KF), IF = !0);
        IF && this.save()
      }
      update_campaign_params() {
        const FF = null == vc ? void 0 : vc.URL;
        if (FF === this._campaign_params_url) return;
        const cF = Eb(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          IF = !pI(Zu(cF));
        return IF && this.register(cF), this._campaign_params_url = FF, IF ? cF : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const FF = null == vc ? void 0 : vc.referrer;
          return FF ? Wb(FF) : {}
        }())
      }
      update_referrer_info() {
        var FF;
        this.register_once({
          $referrer: Io(),
          $referring_domain: (null == vc ? void 0 : vc.referrer) && (null === (FF = Ub(vc.referrer)) || void 0 === FF ? void 0 : FF.host) || co
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const FF = Ko(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [fc]: this._storesIdentityInCookie ? {
            r: oo(FF.r),
            u: FF.u ? oo(FF.u) : void 0
          } : FF
        }, void 0)
      }
      get_initial_props() {
        const FF = {};
        Uu([pc, Rc], (cF => {
          const IF = this.props[cF];
          IF && Uu(IF, (function(cF, IF) {
            FF["$initial_" + YI(IF)] = cF
          }))
        }));
        const cF = this.props[fc];
        if (cF) {
          const IF = function(FF) {
            const cF = so(FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              IF = {};
            return Uu(cF, (function(FF, cF) {
              IF[`$initial_${YI(cF)}`] = FF
            })), IF
          }(cF, this._config.disable_capture_url_hashes);
          hu(FF, IF)
        }
        return FF
      }
      safe_merge(FF) {
        return Uu(this.props, (function(cF, IF) {
          IF in FF || (FF[IF] = cF)
        })), FF
      }
      update_config(FF, cF, IF) {
        const KF = FF.persistence !== cF.persistence,
          sF = !((FF, cF) => {
            if (FF.length !== cF.length) return !1;
            const IF = [...FF].sort(),
              KF = [...cF].sort();
            return IF.every(((FF, cF) => FF === KF[cF]))
          })(FF.cookie_persisted_properties || [], cF.cookie_persisted_properties || []),
          AF = KF || sF,
          uF = FF.cookieWinsOnConflict !== cF.cookieWinsOnConflict,
          iF = FF.disable_persistence || !!IF,
          bF = !!this._disabled && !iF;
        iF || this._syncCookieProperties(cF, bF), this._config = FF, !iF && (KF || sF || uF) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Vs(Vs({}, FF), {}, {
          cookie_persisted_properties: cF.cookie_persisted_properties
        }), bF));
        const oF = AF || uF ? this._buildStorage(FF) : this.lz;
        this._truncateExistingPersonInfoForCookie();
        const rF = this._resolveSplitStorage(FF),
          GF = AF || rF !== this._splitStorage,
          kF = !iF && (GF || FF.cross_subdomain_cookie !== this._cross_subdomain || FF.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(bF);
        this._storageMigrationInProgress = GF;
        try {
          if (this._default_expiry = this._expire_days = FF.cookie_expiration, this.set_disabled(iF), this.set_cross_subdomain(FF.cross_subdomain_cookie), this.set_secure(FF.secure_cookie), GF) {
            const FF = this.props;
            this.clear(), this.lz = oF, this._splitStorage = rF, this.props = FF, this.save()
          } else uF && (this.lz = oF, iF || (delete this._slotState[ro], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, kF && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const FF = this.props[fc];
        if (!this._storesIdentityInCookie || !RI(FF) || "string" != typeof FF.r) return;
        const cF = oo(FF.r),
          IF = "string" == typeof FF.u ? oo(FF.u) : FF.u;
        cF === FF.r && IF === FF.u || this._setProp(fc, Vs(Vs({}, FF), {}, {
          r: cF,
          u: IF
        }))
      }
      set_disabled(FF) {
        this._disabled = FF, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(FF) {
        FF !== this._cross_subdomain && (this._cross_subdomain = FF, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(FF) {
        FF !== this._secure && (this._secure = FF, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(FF, cF) {
        const IF = this.props.__timers || {};
        IF[FF] = cF, this._setProp(PF, IF), this.save()
      }
      remove_event_timer(FF) {
        const cF = this.props.__timers || {},
          IF = cF[FF];
        return fI(IF) || (delete cF[FF], this._setProp(PF, cF), this.save()), IF
      }
      get_property(FF) {
        return this.props[FF]
      }
      set_property(FF, cF) {
        this._setProp(FF, cF), this.save()
      }
      _setProp(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var KF;
        const sF = this.props[FF];
        this.props[FF] = cF, IF && ("distinct_id" !== FF && "$user_state" !== FF || sF === cF || (this._localIdentityChangePending = !0), Yo(FF) && !zo(sF, cF) && this._metaIdentifierChangePending.add(FF), this._markPendingCrossTabFeatureFlagChanges(FF, sF, cF), (null === (KF = db(FF)) || void 0 === KF ? void 0 : KF.volatile) || this._markGroupDirty(FF))
      }
      _deleteProp(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[FF], cF && (ko(FF) && this._setCrossTabFeatureFlagChangesPending(FF, !0), Yo(FF) && this._metaIdentifierChangePending.add(FF), this._markGroupDirty(FF))
      }
      _markGroupDirty(FF) {
        var cF;
        const IF = null === (cF = db(FF)) || void 0 === cF ? void 0 : cF.storageGroup;
        IF && (this._slotWriteState(IF).Az = !0)
      }
      _slotWriteState(FF) {
        return this._slotState[FF] || (this._slotState[FF] = {})
      }
    };
    const Vo = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      to = "events",
      Ro = "cancelEvents",
      po = "popover",
      fo = "api",
      Mo = "widget",
      eo = "survey shown",
      Do = "survey dismissed",
      Lo = "survey sent",
      Co = "$survey_id",
      xo = "$survey_iteration",
      ao = "$survey_last_seen_date",
      qo = "popover",
      Po = "inline";

    function To(FF) {
      let cF = !0;
      return {
        dispose() {
          if (cF) {
            cF = !1;
            const IF = FF();
            IF && tI(IF.then) && IF.then(void 0, (() => {}))
          }
        }
      }
    }
    const Xo = "product tour shown",
      yo = "$product_tour_last_seen_date",
      Ho = "$product_tour_type",
      Oo = Hu("[RateLimiter]");
    var Uo = class {
      constructor(FF) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = FF => {
          const cF = FF.text;
          if (cF && cF.length) try {
            (JSON.parse(cF).quota_limited || []).forEach((FF => {
              Oo.info(`${FF||"events"} is quota limited.`), this.serverLimits[FF] = (new Date).getTime() + 6e4
            }))
          } catch (FF) {
            return void Oo.warn(`could not rate limit - continuing. Error: "${null==FF?void 0:FF.message}"`, {
              text: cF
            })
          }
        }, this.instance = FF, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var FF;
        return (null === (FF = this.instance.config.rate_limiting) || void 0 === FF ? void 0 : FF.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var FF;
        return Math.max((null === (FF = this.instance.config.rate_limiting) || void 0 === FF ? void 0 : FF.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var cF, IF, KF;
        const {
          captureEventsBurstLimit: sF,
          captureEventsPerSecond: AF
        } = this, uF = (new Date).getTime(), iF = null !== (cF = null === (IF = this.instance.persistence) || void 0 === IF ? void 0 : IF.get_property("$capture_rate_limit")) && void 0 !== cF ? cF : {
          tokens: sF,
          last: uF
        };
        iF.tokens += (uF - iF.last) / 1e3 * AF, iF.last = uF, iF.tokens > sF && (iF.tokens = sF);
        const bF = 1 > iF.tokens;
        if (bF || FF || (iF.tokens = Math.max(0, iF.tokens - 1)), bF && !FF) {
          const FF = (CI(iF.dropped) ? iF.dropped : 0) + 1;
          iF.dropped = FF, !this.lastEventRateLimited && this._captureWarning(FF) && (iF.dropped = 0)
        }
        return this.lastEventRateLimited = bF, null === (KF = this.instance.persistence) || void 0 === KF || KF.set_property("$capture_rate_limit", iF), {
          isRateLimited: bF,
          remainingTokens: iF.tokens
        }
      }
      _isPropertyAllowed(FF) {
        const cF = this.instance.config.property_denylist;
        return !VI(cF) || !cF.includes(FF)
      }
      _triggeringPage() {
        var FF;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == FI ? void 0 : FI.pathname)) return `${null!==(FF=FI.origin)&&void 0!==FF?FF:""}${FI.pathname}`
      }
      _captureWarning(FF) {
        var cF, IF;
        const {
          captureEventsBurstLimit: KF,
          captureEventsPerSecond: sF
        } = this, AF = this._triggeringPage(), uF = this._isPropertyAllowed("$session_id") ? null === (cF = (IF = this.instance).get_session_id) || void 0 === cF ? void 0 : cF.call(IF) : void 0, iF = [`${FF} event(s) dropped since the last warning`, AF ? `triggered on ${AF}` : void 0, uF ? `session ${uF}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${iF}. Config is set to ${sF} events per second and ${KF} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(FF) {
        const cF = this.serverLimits[FF || "events"] || !1;
        return !1 !== cF && (new Date).getTime() < cF
      }
    };
    const ho = Hu("[RemoteConfig]");
    var mo = class {
      constructor(FF) {
        this._instance = FF
      }
      get remoteConfig() {
        var FF;
        return null === (FF = iI._POSTHOG_REMOTE_CONFIG) || void 0 === FF || null === (FF = FF[this._instance.config.token]) || void 0 === FF ? void 0 : FF.config
      }
      _loadRemoteConfigJs(FF) {
        var cF, IF, KF;
        (null === (cF = iI.__PosthogExtensions__) || void 0 === cF ? void 0 : cF.loadExternalDependency) ? null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (KF = IF.loadExternalDependency) || void 0 === KF || KF.call(IF, this._instance, "remote-config", (() => FF(this.remoteConfig))): FF()
      }
      _loadRemoteConfigJSON(FF) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: FF
        })
      }
      load() {
        try {
          if (this.remoteConfig) return ho.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void ho.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((FF => {
            if (!FF) return ho.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((FF => {
              this._onRemoteConfig(FF.json, FF)
            }));
            this._onRemoteConfig(FF)
          }))
        } catch (KF) {
          ho.error("Error loading remote config", KF), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(FF, cF) {
        !FF && cF && (0 === cF.statusCode ? cF.error || ho.warn("Failed to fetch remote config from PostHog.") : ho.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(FF ? {
            ok: !0,
            config: FF
          } : {
            ok: !1
          })
        } catch (FF) {
          ho.error("Error applying remote config", FF)
        }
        if (!1 !== (null == FF ? void 0 : FF.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var IF;
          null === (IF = this._instance.featureFlags) || void 0 === IF || IF.ensureFlagsLoaded()
        } catch (FF) {
          ho.error("Error loading feature flags", FF)
        }
      }
    };
    var no = Uint8Array,
      Zo = Uint16Array,
      jo = Uint32Array,
      No = new no([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      wo = new no([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Eo = new no([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      go = function(FF, cF) {
        for (var IF = new Zo(31), KF = 0; 31 > KF; ++KF) IF[KF] = cF += 1 << FF[KF - 1];
        var sF = new jo(IF[30]);
        for (KF = 1; 30 > KF; ++KF)
          for (var AF = IF[KF]; IF[KF + 1] > AF; ++AF) sF[AF] = AF - IF[KF] << 5 | KF;
        return [IF, sF]
      },
      Wo = go(No, 2),
      vo = Wo[1];
    Wo[0][28] = 258, vo[258] = 28;
    for (var Fr = go(wo, 0)[1], cr = new Zo(32768), Ir = 0; 32768 > Ir; ++Ir) {
      var Kr = (43690 & Ir) >>> 1 | (21845 & Ir) << 1;
      cr[Ir] = ((65280 & (Kr = (61680 & (Kr = (52428 & Kr) >>> 2 | (13107 & Kr) << 2)) >>> 4 | (3855 & Kr) << 4)) >>> 8 | (255 & Kr) << 8) >>> 1
    }
    var sr = function(FF, cF, IF) {
        for (var KF = FF.length, sF = 0, AF = new Zo(cF); KF > sF; ++sF) ++AF[FF[sF] - 1];
        var uF, iF = new Zo(cF);
        for (sF = 0; cF > sF; ++sF) iF[sF] = iF[sF - 1] + AF[sF - 1] << 1;
        if (IF) {
          uF = new Zo(1 << cF);
          var bF = 15 - cF;
          for (sF = 0; KF > sF; ++sF)
            if (FF[sF])
              for (var oF = sF << 4 | FF[sF], rF = cF - FF[sF], GF = iF[FF[sF] - 1]++ << rF, kF = GF | (1 << rF) - 1; kF >= GF; ++GF) uF[cr[GF] >>> bF] = oF
        } else
          for (uF = new Zo(KF), sF = 0; KF > sF; ++sF) uF[sF] = cr[iF[FF[sF] - 1]++] >>> 15 - FF[sF];
        return uF
      },
      Ar = new no(288);
    for (Ir = 0; 144 > Ir; ++Ir) Ar[Ir] = 8;
    for (Ir = 144; 256 > Ir; ++Ir) Ar[Ir] = 9;
    for (Ir = 256; 280 > Ir; ++Ir) Ar[Ir] = 7;
    for (Ir = 280; 288 > Ir; ++Ir) Ar[Ir] = 8;
    var ur = new no(32);
    for (Ir = 0; 32 > Ir; ++Ir) ur[Ir] = 5;
    var ir = sr(Ar, 9, 0),
      br = sr(ur, 5, 0),
      or = function(FF) {
        return (FF / 8 | 0) + (7 & FF && 1)
      },
      rr = function(FF, cF, IF) {
        (null == cF || 0 > cF) && (cF = 0), (null == IF || IF > FF.length) && (IF = FF.length);
        var KF = new(FF instanceof Zo ? Zo : FF instanceof jo ? jo : no)(IF - cF);
        return KF.set(FF.subarray(cF, IF)), KF
      },
      Gr = function(FF, cF, IF) {
        var KF = cF / 8 | 0;
        FF[KF] |= IF <<= 7 & cF, FF[KF + 1] |= IF >>> 8
      },
      kr = function(FF, cF, IF) {
        var KF = cF / 8 | 0;
        FF[KF] |= IF <<= 7 & cF, FF[KF + 1] |= IF >>> 8, FF[KF + 2] |= IF >>> 16
      },
      Qr = function(FF, cF) {
        for (var IF = [], KF = 0; FF.length > KF; ++KF) FF[KF] && IF.push({
          s: KF,
          f: FF[KF]
        });
        var sF = IF.length,
          AF = IF.slice();
        if (!sF) return [new no(0), 0];
        if (1 == sF) {
          var uF = new no(IF[0].s + 1);
          return uF[IF[0].s] = 1, [uF, 1]
        }
        IF.sort((function(FF, cF) {
          return FF.f - cF.f
        })), IF.push({
          s: -1,
          f: 25001
        });
        var iF = IF[0],
          bF = IF[1],
          oF = 0,
          rF = 1,
          GF = 2;
        for (IF[0] = {
            s: -1,
            f: iF.f + bF.f,
            l: iF,
            r: bF
          }; rF != sF - 1;) iF = IF[IF[GF].f > IF[oF].f ? oF++ : GF++], bF = IF[oF != rF && IF[GF].f > IF[oF].f ? oF++ : GF++], IF[rF++] = {
          s: -1,
          f: iF.f + bF.f,
          l: iF,
          r: bF
        };
        var kF = AF[0].s;
        for (KF = 1; sF > KF; ++KF) AF[KF].s > kF && (kF = AF[KF].s);
        var QF = new Zo(kF + 1),
          YF = Yr(IF[rF - 1], QF, 0);
        if (YF > cF) {
          KF = 0;
          var zF = 0,
            BF = YF - cF,
            JF = 1 << BF;
          for (AF.sort((function(FF, cF) {
              return QF[cF.s] - QF[FF.s] || FF.f - cF.f
            })); sF > KF; ++KF) {
            var SF = AF[KF].s;
            if (cF >= QF[SF]) break;
            zF += JF - (1 << YF - QF[SF]), QF[SF] = cF
          }
          for (zF >>>= BF; zF > 0;) {
            var VF = AF[KF].s;
            cF > QF[VF] ? zF -= 1 << cF - QF[VF]++ - 1 : ++KF
          }
          for (; KF >= 0 && zF; --KF) {
            var tF = AF[KF].s;
            QF[tF] == cF && (--QF[tF], ++zF)
          }
          YF = cF
        }
        return [new no(QF), YF]
      },
      Yr = function(FF, cF, IF) {
        return -1 == FF.s ? Math.max(Yr(FF.l, cF, IF + 1), Yr(FF.r, cF, IF + 1)) : cF[FF.s] = IF
      },
      zr = function(FF) {
        for (var cF = FF.length; cF && !FF[--cF];);
        for (var IF = new Zo(++cF), KF = 0, sF = FF[0], AF = 1, uF = function(FF) {
            IF[KF++] = FF
          }, iF = 1; cF >= iF; ++iF)
          if (FF[iF] == sF && iF != cF) ++AF;
          else {
            if (!sF && AF > 2) {
              for (; AF > 138; AF -= 138) uF(32754);
              AF > 2 && (uF(AF > 10 ? AF - 11 << 5 | 28690 : AF - 3 << 5 | 12305), AF = 0)
            } else if (AF > 3) {
              for (uF(sF), --AF; AF > 6; AF -= 6) uF(8304);
              AF > 2 && (uF(AF - 3 << 5 | 8208), AF = 0)
            }
            for (; AF--;) uF(sF);
            AF = 1, sF = FF[iF]
          } return [IF.subarray(0, KF), cF]
      },
      Br = function(FF, cF) {
        for (var IF = 0, KF = 0; cF.length > KF; ++KF) IF += FF[KF] * cF[KF];
        return IF
      },
      Jr = function(FF, cF, IF) {
        var KF = IF.length,
          sF = or(cF + 2);
        FF[sF] = 255 & KF, FF[sF + 1] = KF >>> 8, FF[sF + 2] = 255 ^ FF[sF], FF[sF + 3] = 255 ^ FF[sF + 1];
        for (var AF = 0; KF > AF; ++AF) FF[sF + AF + 4] = IF[AF];
        return 8 * (sF + 4 + KF)
      },
      Sr = function(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        Gr(cF, rF++, IF), ++sF[256];
        for (var GF = Qr(sF, 15), kF = GF[0], QF = GF[1], YF = Qr(AF, 15), zF = YF[0], BF = YF[1], JF = zr(kF), SF = JF[0], VF = JF[1], tF = zr(zF), RF = tF[0], pF = tF[1], fF = new Zo(19), MF = 0; SF.length > MF; ++MF) fF[31 & SF[MF]]++;
        for (MF = 0; RF.length > MF; ++MF) fF[31 & RF[MF]]++;
        for (var eF = Qr(fF, 7), DF = eF[0], LF = eF[1], CF = 19; CF > 4 && !DF[Eo[CF - 1]]; --CF);
        var xF, aF, qF, PF, TF = oF + 5 << 3,
          dF = Br(sF, Ar) + Br(AF, ur) + uF,
          XF = Br(sF, kF) + Br(AF, zF) + uF + 14 + 3 * CF + Br(fF, DF) + (2 * fF[16] + 3 * fF[17] + 7 * fF[18]);
        if (dF >= TF && XF >= TF) return Jr(cF, rF, FF.subarray(bF, bF + oF));
        if (Gr(cF, rF, 1 + (dF > XF)), rF += 2, dF > XF) {
          xF = sr(kF, QF, 0), aF = kF, qF = sr(zF, BF, 0), PF = zF;
          var yF = sr(DF, LF, 0);
          for (Gr(cF, rF, VF - 257), Gr(cF, rF + 5, pF - 1), Gr(cF, rF + 10, CF - 4), rF += 14, MF = 0; CF > MF; ++MF) Gr(cF, rF + 3 * MF, DF[Eo[MF]]);
          rF += 3 * CF;
          for (var lF = [SF, RF], HF = 0; 2 > HF; ++HF) {
            var OF = lF[HF];
            for (MF = 0; OF.length > MF; ++MF) Gr(cF, rF, yF[UF = 31 & OF[MF]]), rF += DF[UF], UF > 15 && (Gr(cF, rF, OF[MF] >>> 5 & 127), rF += OF[MF] >>> 12)
          }
        } else xF = ir, aF = Ar, qF = br, PF = ur;
        for (MF = 0; iF > MF; ++MF)
          if (KF[MF] > 255) {
            var UF;
            kr(cF, rF, xF[257 + (UF = KF[MF] >>> 18 & 31)]), rF += aF[UF + 257], UF > 7 && (Gr(cF, rF, KF[MF] >>> 23 & 31), rF += No[UF]);
            var hF = 31 & KF[MF];
            kr(cF, rF, qF[hF]), rF += PF[hF], hF > 3 && (kr(cF, rF, KF[MF] >>> 5 & 8191), rF += wo[hF])
          } else kr(cF, rF, xF[KF[MF]]), rF += aF[KF[MF]];
        return kr(cF, rF, xF[256]), rF + aF[256]
      },
      Vr = new jo([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      tr = (new no(0), function() {
        for (var FF = new jo(256), cF = 0; 256 > cF; ++cF) {
          for (var IF = cF, KF = 9; --KF;) IF = (1 & IF && 3988292384) ^ IF >>> 1;
          FF[cF] = IF
        }
        return FF
      }()),
      Rr = function(FF, cF, IF) {
        for (; IF; ++cF) FF[cF] = IF, IF >>>= 8
      };
    const pr = !!II || !!cI,
      fr = new WeakMap,
      Mr = "text/plain";
    let er = 0,
      Dr = !1;
    const Lr = (FF, cF) => {
        const [IF, KF] = FF.split("#"), [sF, AF] = IF.split("?");
        if (!AF) return FF;
        const uF = AF.split("&").filter((FF => FF.split("=")[0] !== cF)).join("&");
        return `${sF}${uF?`?${uF}`:""}${KF?`#${KF}`:""}`
      },
      Cr = function(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var KF;
        const [sF, AF] = FF.split("?"), uF = Vs({}, cF), iF = null !== (KF = null == AF ? void 0 : AF.split("&").map((FF => {
          var cF;
          const [KF, sF] = FF.split("="), AF = IF && null !== (cF = uF[KF]) && void 0 !== cF ? cF : sF;
          return delete uF[KF], `${KF}=${AF}`
        }))) && void 0 !== KF ? KF : [], bF = function(FF) {
          let cF, IF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sF = [];
          return Uu(FF, (function(FF, KF) {
            fI(FF) || fI(KF) || "undefined" === KF || (cF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), IF = encodeURIComponent(KF), sF[sF.length] = IF + "=" + cF)
          })), sF.join(KF)
        }(uF);
        return bF && iF.push(bF), iF.length > 0 ? `${sF}?${iF.join("&")}` : sF
      },
      xr = FF => {
        if (FF._encodedBody) return FF._encodedBody;
        const {
          data: cF,
          compression: IF
        } = FF;
        if (!cF) return;
        if (IF === Vo.GZipJS) {
          const FF = function(FF, cF) {
            void 0 === cF && (cF = {});
            var IF = function() {
                var FF = 4294967295;
                return {
                  p(cF) {
                    for (var IF = FF, KF = 0; cF.length > KF; ++KF) IF = tr[255 & IF ^ cF[KF]] ^ IF >>> 8;
                    FF = IF
                  },
                  d: () => 4294967295 ^ FF
                }
              }(),
              KF = FF.length;
            IF.p(FF);
            var sF, AF, uF, iF, bF = (iF = 10 + ((sF = cF).filename && sF.filename.length + 1 || 0), function(FF, cF, IF, KF, sF, AF) {
                var uF = FF.length,
                  iF = new no(KF + uF + 5 * (1 + Math.floor(uF / 7e3)) + 8),
                  bF = iF.subarray(KF, iF.length - 8),
                  oF = 0;
                if (!cF || 8 > uF)
                  for (var rF = 0; uF >= rF; rF += 65535) {
                    var GF = rF + 65535;
                    uF > GF ? oF = Jr(bF, oF, FF.subarray(rF, GF)) : (bF[rF] = AF, oF = Jr(bF, oF, FF.subarray(rF, uF)))
                  } else {
                    for (var kF = Vr[cF - 1], QF = kF >>> 13, YF = 8191 & kF, zF = (1 << IF) - 1, BF = new Zo(32768), JF = new Zo(zF + 1), SF = Math.ceil(IF / 3), VF = 2 * SF, tF = function(cF) {
                        return (FF[cF] ^ FF[cF + 1] << SF ^ FF[cF + 2] << VF) & zF
                      }, RF = new jo(25e3), pF = new Zo(288), fF = new Zo(32), MF = 0, eF = 0, DF = (rF = 0, 0), LF = 0, CF = 0; uF > rF; ++rF) {
                      var xF = tF(rF),
                        aF = 32767 & rF,
                        qF = JF[xF];
                      if (BF[aF] = qF, JF[xF] = aF, rF >= LF) {
                        var PF = uF - rF;
                        if ((MF > 7e3 || DF > 24576) && PF > 423) {
                          oF = Sr(FF, bF, 0, RF, pF, fF, eF, DF, CF, rF - CF, oF), DF = MF = eF = 0, CF = rF;
                          for (var TF = 0; 286 > TF; ++TF) pF[TF] = 0;
                          for (TF = 0; 30 > TF; ++TF) fF[TF] = 0
                        }
                        var dF = 2,
                          XF = 0,
                          yF = YF,
                          lF = aF - qF & 32767;
                        if (PF > 2 && xF == tF(rF - lF))
                          for (var HF = Math.min(QF, PF) - 1, OF = Math.min(32767, rF), UF = Math.min(258, PF); OF >= lF && --yF && aF != qF;) {
                            if (FF[rF + dF] == FF[rF + dF - lF]) {
                              for (var hF = 0; UF > hF && FF[rF + hF] == FF[rF + hF - lF]; ++hF);
                              if (hF > dF) {
                                if (dF = hF, XF = lF, hF > HF) break;
                                var mF = Math.min(lF, hF - 2),
                                  nF = 0;
                                for (TF = 0; mF > TF; ++TF) {
                                  var ZF = rF - lF + TF + 32768 & 32767,
                                    jF = ZF - BF[ZF] + 32768 & 32767;
                                  jF > nF && (nF = jF, qF = ZF)
                                }
                              }
                            }
                            lF += (aF = qF) - (qF = BF[aF]) + 32768 & 32767
                          }
                        if (XF) {
                          RF[DF++] = 268435456 | vo[dF] << 18 | Fr[XF];
                          var NF = 31 & vo[dF],
                            wF = 31 & Fr[XF];
                          eF += No[NF] + wo[wF], ++pF[257 + NF], ++fF[wF], LF = rF + dF, ++MF
                        } else RF[DF++] = FF[rF], ++pF[FF[rF]]
                      }
                    }
                    oF = Sr(FF, bF, AF, RF, pF, fF, eF, DF, CF, rF - CF, oF)
                  }
                return rr(iF, 0, KF + or(oF) + 8)
              }(AF = FF, null == (uF = cF).level ? 6 : uF.level, null == uF.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(AF.length)))) : 12 + uF.mem, iF, 0, !0)),
              oF = bF.length;
            return function(FF, cF) {
              var IF = cF.filename;
              if (FF[0] = 31, FF[1] = 139, FF[2] = 8, FF[8] = 2 > cF.level ? 4 : 9 == cF.level ? 2 : 0, FF[9] = 3, 0 != cF.mtime && Rr(FF, 4, Math.floor(new Date(cF.mtime || Date.now()) / 1e3)), IF) {
                FF[3] = 8;
                for (var KF = 0; IF.length >= KF; ++KF) FF[KF + 10] = IF.charCodeAt(KF)
              }
            }(bF, cF), Rr(bF, oF - 8, IF.d()), Rr(bF, oF - 4, KF), bF
          }(function(FF) {
            var cF = FF.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(FF);
            for (var IF = new no(FF.length + (FF.length >>> 1)), KF = 0, sF = function(FF) {
                IF[KF++] = FF
              }, AF = 0; cF > AF; ++AF) {
              if (KF + 5 > IF.length) {
                var uF = new no(KF + 8 + (cF - AF << 1));
                uF.set(IF), IF = uF
              }
              var iF = FF.charCodeAt(AF);
              128 > iF ? sF(iF) : 2048 > iF ? (sF(192 | iF >>> 6), sF(128 | 63 & iF)) : iF > 55295 && 57344 > iF ? (sF(240 | (iF = 65536 + (1047552 & iF) | 1023 & FF.charCodeAt(++AF)) >>> 18), sF(128 | iF >>> 12 & 63), sF(128 | iF >>> 6 & 63), sF(128 | 63 & iF)) : (sF(224 | iF >>> 12), sF(128 | iF >>> 6 & 63), sF(128 | 63 & iF))
            }
            return rr(IF, 0, KF)
          }(Ob(cF)), {
            mtime: 0
          });
          return {
            contentType: Mr,
            body: FF.buffer.slice(FF.byteOffset, FF.byteOffset + FF.byteLength),
            estimatedSize: FF.byteLength
          }
        }
        if (IF === Vo.Base64) {
          const FF = function(FF) {
              return FF ? btoa(encodeURIComponent(FF).replace(/%([0-9A-F]{2})/g, ((FF, cF) => String.fromCharCode(parseInt(cF, 16))))) : FF
            }(Ob(cF)),
            IF = (FF => "data=" + encodeURIComponent("string" == typeof FF ? FF : Ob(FF)))(FF);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: IF,
            estimatedSize: new Blob([IF]).size
          }
        }
        const KF = Ob(cF);
        return {
          contentType: "application/json",
          body: KF,
          estimatedSize: new Blob([KF]).size
        }
      },
      ar = FF => {
        const cF = () => "sendBeacon" === FF.transport ? {
          url: Cr(FF.url, {
            compression: Vo.Base64
          }),
          encodedBody: xr(Vs(Vs({}, FF), {}, {
            compression: Vo.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Lr(FF.url, "compression"),
          encodedBody: xr(Vs(Vs({}, FF), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let IF;
        try {
          IF = xr(FF)
        } catch (IF) {
          if (tA(FF.compression, hb(FF.url, "compression"))) return lu.error("Failed to gzip request body, sending uncompressed payload", IF), cF();
          throw IF
        }
        return IF && tA(FF.compression, hb(FF.url, "compression")) && !((KF = IF.body) instanceof ArrayBuffer ? VA(new Uint8Array(KF)) : ArrayBuffer.isView(KF) && VA(new Uint8Array(KF.buffer, KF.byteOffset, KF.byteLength))) ? (Dr = !0, cF()) : {
          url: FF.url,
          encodedBody: IF
        };
        var KF
      },
      qr = FF => {
        try {
          return ar(FF)
        } catch (AF) {
          var cF;
          return lu.error(AF), void(null === (cF = FF.callback) || void 0 === cF || cF.call(FF, {
            statusCode: 0,
            error: AF
          }))
        }
      },
      Pr = function() {
        var FF = mI((function*(FF) {
          const cF = yield function(FF) {
            return DA.apply(this, arguments)
          }(Ob(FF.data), AF.DEBUG, {
            rethrow: !0
          });
          if (!cF) return FF;
          const IF = yield cF.arrayBuffer();
          return Vs(Vs({}, FF), {}, {
            _encodedBody: {
              contentType: Mr,
              body: IF,
              estimatedSize: IF.byteLength
            }
          })
        }));
        return function(cF) {
          return FF.apply(this, arguments)
        }
      }(),
      Tr = /Failed to fetch|NetworkError|Load failed/i,
      dr = FF => "TypeError" === (null == FF ? void 0 : FF.name) && Tr.test((null == FF ? void 0 : FF.message) || ""),
      Xr = FF => {
        try {
          const cF = function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof FF || !FF) return;
            const IF = FF.trim(),
              KF = /^\d+\s*,/.test(IF) ? IF.slice(0, IF.indexOf(",")).trim() : IF;
            if (/^\d+$/.test(KF)) {
              const FF = 1e3 * Math.min(Number(KF), 300);
              return FF > 0 ? FF : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(KF)) return;
            const sF = /^\w{3} \w{3} /.test(KF) ? KF + " GMT" : KF,
              AF = Date.parse(sF) - cF;
            return Number.isFinite(AF) && AF > 0 ? Math.min(AF, As) : void 0
          }(FF());
          return fI(cF) ? void 0 : Math.min(cF, 3e4)
        } catch (FF) {
          return
        }
      },
      yr = FF => {
        const cF = qr(FF);
        if (!cF) return;
        const IF = new II;
        fr.set(IF, !0);
        const {
          url: KF,
          encodedBody: sF
        } = cF;
        IF.open(FF.method || "GET", KF, !0);
        const {
          contentType: AF,
          body: uF
        } = null != sF ? sF : {};
        Uu(FF.headers, (function(FF, cF) {
          IF.setRequestHeader(cF, FF)
        })), AF && IF.setRequestHeader("Content-Type", AF), FF.timeout && (IF.timeout = FF.timeout), IF.onreadystatechange = () => {
          if (4 === IF.readyState) {
            var cF;
            const KF = {
              statusCode: IF.status,
              text: IF.responseText
            };
            if (200 === IF.status) try {
              KF.json = JSON.parse(IF.responseText)
            } catch (FF) {}
            null === (cF = FF.callback) || void 0 === cF || cF.call(FF, KF, Xr((() => IF.getResponseHeader("Retry-After"))))
          }
        }, IF.send(uF)
      },
      lr = FF => {
        const cF = qr(FF);
        if (!cF) return;
        const {
          url: IF,
          encodedBody: KF
        } = cF, {
          contentType: sF,
          body: AF,
          estimatedSize: uF
        } = null != KF ? KF : {}, iF = new Headers;
        Uu(FF.headers, (function(FF, cF) {
          iF.append(cF, FF)
        })), sF && iF.append("Content-Type", sF);
        let bF = null,
          oF = !1;
        if (KI) {
          const cF = new KI;
          bF = {
            signal: cF.signal,
            timeout: setTimeout((() => {
              oF = !0;
              try {
                cF.abort(os("AbortError", "PostHog request timed out" + ((IF = FF.timeout) ? ` after ${IF}ms` : "")))
              } catch (FF) {
                GF(FF)
              }
              var IF
            }), FF.timeout)
          }
        }
        let rF = !1;
        const GF = cF => {
          var IF;
          rF || (rF = !0, oF && "AbortError" === (null == cF ? void 0 : cF.name) || dr(cF) ? lu.warn(cF) : lu.error(cF), null === (IF = FF.callback) || void 0 === IF || IF.call(FF, {
            statusCode: 0,
            error: cF
          }))
        };
        let kF = 0;
        const QF = () => {
          er -= kF, kF = 0, bF && clearTimeout(bF.timeout)
        };
        try {
          const cF = Vs({
              method: (null == FF ? void 0 : FF.method) || "GET",
              headers: iF,
              referrerPolicy: "strict-origin",
              body: AF,
              signal: null == bF ? void 0 : bF.signal
            }, FF.fetchOptions),
            KF = null != uF ? uF : fI(AF) ? 0 : void 0;
          cF.keepalive = "POST" === cF.method && !FF._keepaliveDisabled && !1 !== cF.keepalive && cF.body === AF && !fI(KF) && KF >= 0 && 52428.8 > er + KF, cF.keepalive && (kF = KF, er += kF), cI(IF, cF).then((cF => cF.text().then((IF => {
            var KF;
            if (rF) return;
            const sF = {
              statusCode: cF.status,
              text: IF
            };
            if (200 === cF.status) try {
              sF.json = JSON.parse(IF)
            } catch (FF) {
              lu.error(FF)
            }
            rF = !0, QF(), null === (KF = FF.callback) || void 0 === KF || KF.call(FF, sF, Xr((() => cF.headers.get("Retry-After"))))
          })))).catch((FF => {
            QF(), GF(FF)
          })).finally(QF)
        } catch (FF) {
          QF(), GF(FF)
        }
      },
      Hr = FF => {
        try {
          var cF;
          const {
            url: IF,
            encodedBody: KF
          } = ar(FF), {
            contentType: sF,
            body: AF,
            estimatedSize: uF
          } = null != KF ? KF : {};
          if (!AF) return;
          const iF = AF instanceof Blob ? AF : new Blob([AF], {
            type: sF
          });
          if (Wc.sendBeacon(IF, iF)) return;
          const bF = VI(FF.data) ? FF.data : null === (cF = FF.data) || void 0 === cF ? void 0 : cF.batch;
          if (VI(bF) && bF.length > 1 && (null != uF ? uF : 0) > 16384) {
            const cF = Math.ceil(bF.length / 2),
              IF = cF => VI(FF.data) ? cF : Vs(Vs({}, FF.data), {}, {
                batch: cF
              });
            return Hr(Vs(Vs({}, FF), {}, {
              data: IF(bF.slice(0, cF))
            })), void Hr(Vs(Vs({}, FF), {}, {
              data: IF(bF.slice(cF))
            }))
          }
          lu.warn(`Beacon of ~${null!=uF?uF:0} bytes was rejected by the browser, falling back to ${cI?"fetch":"XHR"}`), cI ? lr(Vs(Vs({}, FF), {}, {
            _keepaliveDisabled: !0
          })) : yr(FF)
        } catch (FF) {
          lu.warn("Beacon send failed", FF)
        }
      },
      Or = (FF, cF, IF, KF) => {
        const sF = "query" === KF ? "POST" === cF ? "sent_at" : "_" : void 0;
        return Cr(IF === Vo.GZipJS ? Lr(FF, "compression") : FF, Vs(Vs({}, sF ? {
          [sF]: Date.now().toString()
        } : {}), IF === Vo.GZipJS ? {} : {
          compression: IF
        }))
      },
      Ur = (() => {
        const FF = [];
        return cI && FF.push({
          transport: "fetch",
          method: lr
        }), II && FF.push({
          transport: "XHR",
          method: yr
        }), (null == Wc ? void 0 : Wc.sendBeacon) && FF.push({
          transport: "sendBeacon",
          method: Hr
        }), FF
      })();
    let hr = !pr && -1 === (null == AI ? void 0 : AI.indexOf("MSIE")) && -1 === (null == AI ? void 0 : AI.indexOf("Mozilla"));

    function mr(FF, cF, IF) {
      var KF, sF, AF;
      IF && (cF = Vs(Vs({}, cF), {}, {
        callback: FF => IF(FF)
      })), FF.__loaded ? hr ? FF.__request_queue.push(cF) : FF.rateLimiter.isServerRateLimited(cF.batchKey) ? cF.fireCallbackOnDrop && (null === (sF = cF.callback) || void 0 === sF || sF.call(cF, {
        statusCode: 429
      })) : (cF.transport = cF.transport || FF.config.api_transport, cF.headers = Vs(Vs({}, FF.config.request_headers), cF.headers), cF.compression = "best-available" === cF.compression ? null !== (KF = FF.compression) && void 0 !== KF ? KF : cF.compressionFallback : cF.compression, (fI(FF.config.disable_beacon) ? FF.config.__preview_disable_beacon : FF.config.disable_beacon) && (cF.disableTransport = ["sendBeacon"]), cF.fetchOptions = cF.fetchOptions || FF.config.fetch_options, ((FF, cF) => {
        var IF, KF, sF;
        const AF = Vs(Vs({}, FF), {}, {
          callback: null != cF ? cF : cF => {
            var IF;
            return null === (IF = FF.callback) || void 0 === IF ? void 0 : IF.call(FF, cF)
          }
        });
        AF.timeout = AF.timeout || 6e4;
        const uF = null !== (IF = AF.transport) && void 0 !== IF ? IF : "fetch";
        "sendBeacon" === uF && fI(AF.compression) && AF.data && (AF.compression = Vo.Base64), "POST" === AF.method && AF.data && ("capture-body" === AF.timestampMode ? AF.data = (FF => {
          var cF, IF;
          const KF = (VI(FF) ? FF : [FF]).map((FF => Vs(Vs({}, FF), FF.timestamp instanceof Date && !isNaN(FF.timestamp.getTime()) ? {
              timestamp: FF.timestamp.toISOString()
            } : {}))),
            sF = KF[0];
          return {
            api_key: null !== (cF = null == sF || null === (IF = sF.properties) || void 0 === IF ? void 0 : IF.token) && void 0 !== cF ? cF : null == sF ? void 0 : sF.token,
            batch: KF,
            sent_at: (new Date).toISOString()
          }
        })(AF.data) : "body" === AF.timestampMode && (AF.data = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return VI(FF) ? FF.map((FF => Vs(Vs({}, FF), {}, {
            sent_at: cF
          }))) : Vs(Vs({}, FF), {}, {
            sent_at: cF
          })
        }(AF.data))), AF.url = Or(AF.url, AF.method, AF.compression, AF.timestampMode);
        const iF = Ur.filter((FF => !AF.disableTransport || !FF.transport || !AF.disableTransport.includes(FF.transport))),
          bF = null !== (KF = null === (sF = function(FF, cF) {
            for (let IF = 0; FF.length > IF; IF++)
              if (cF(FF[IF])) return FF[IF]
          }(iF, (FF => FF.transport === uF))) || void 0 === sF ? void 0 : sF.method) && void 0 !== KF ? KF : iF[0].method;
        if (!bF) throw new Error("No available transport method");
        const oF = FF => {
          try {
            bF(FF)
          } catch (FF) {
            var cF;
            dr(FF) ? lu.warn(FF) : lu.error(FF), null === (cF = AF.callback) || void 0 === cF || cF.call(AF, {
              statusCode: 0,
              error: FF
            })
          }
        };
        "sendBeacon" !== uF && !AF.preferSyncCompression && AF.data && AF.compression === Vo.GZipJS && sI && "undefined" != typeof Promise && !Dr ? Pr(AF).then((FF => {
          oF(FF)
        })).catch((cF => {
          if (RA(cF)) return Dr = !0, void oF(Vs(Vs({}, AF), {}, {
            compression: void 0,
            url: Or(FF.url, FF.method, void 0, FF.timestampMode)
          }));
          (FF => {
            if (!FF || "object" != typeof FF) return !1;
            const cF = "name" in FF ? String(FF.name) : "";
            return RA(FF) || cF === SA
          })(cF) && (Dr = !0), oF(AF)
        })) : oF(AF)
      })(cF, ((KF, sF) => {
        var AF, uF, iF;
        FF.rateLimiter.checkForLimiting(KF), 400 > KF.statusCode || null === (AF = (uF = FF.config).on_request_error) || void 0 === AF || AF.call(uF, KF), IF ? IF(KF, sF) : null === (iF = cF.callback) || void 0 === iF || iF.call(cF, KF)
      }))) : cF.fireCallbackOnDrop && (null === (AF = cF.callback) || void 0 === AF || AF.call(cF, {
        statusCode: 0
      }))
    }
    var nr = class {
      constructor(FF, cF) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = NI((null == cF ? void 0 : cF.flush_interval_ms) || 3e3, 250, 5e3, lu.createLogger("flush interval"), 3e3), this._sendRequest = FF
      }
      enqueue(FF) {
        this._queue.push(FF), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const FF = this._queue.length > 0 ? this._formatQueue() : {},
          cF = Object.values(FF);
        [...cF.filter((FF => 0 === FF.url.indexOf("/e"))), ...cF.filter((FF => 0 !== FF.url.indexOf("/e")))].map((FF => {
          this._sendRequestSafely(Vs(Vs({}, FF), {}, {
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
          const FF = this._formatQueue();
          for (const cF in FF) this._sendRequestSafely(FF[cF])
        }
      }
      _sendRequestSafely(FF, cF) {
        try {
          this._sendRequest(FF, cF)
        } catch (FF) {
          lu.error(FF)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const FF = {},
          cF = {};
        Uu(this._queue, (IF => {
          var KF;
          const sF = IF,
            AF = ((sF ? sF.batchKey : null) || sF.url) + (sF.batchGroup ? `:${sF.batchGroup}` : "");
          fI(FF[AF]) && (FF[AF] = Vs(Vs({}, sF), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), cF[AF] = []), null === (KF = FF[AF].data) || void 0 === KF || KF.push(sF.data), sF.callback && cF[AF].push(sF.callback)
        }));
        for (const IF in cF) {
          const KF = cF[IF];
          KF.length && (FF[IF].callback = FF => {
            for (const cF of KF) cF(FF)
          })
        }
        return this._queue = [], FF
      }
    };
    const Zr = ["retriesPerformedSoFar"];
    var jr = class {
        constructor(FF) {
          this._instance = FF, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!fI(Ec) && "onLine" in Ec.navigator) {
            if (this._areWeOnline = Ec.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Eu(Ec, "online", this._onlineListener), Eu(Ec, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(FF, cF) {
          let {
            retriesPerformedSoFar: IF
          } = FF, KF = LA(FF, Zr);
          xI(IF) && (KF.url = Cr(KF.url, {
            retry_count: IF
          })), mr(this._instance, cF ? Vs(Vs({}, KF), {}, {
            transport: cF
          }) : KF, ((FF, cF) => {
            var sF;
            if (200 !== FF.statusCode && (400 > FF.statusCode || FF.statusCode >= 500)) {
              if ((0 === FF.statusCode ? 3 : 10) > (null != IF ? IF : 0)) return void this._enqueue(Vs({
                retriesPerformedSoFar: IF
              }, KF), cF);
              0 === FF.statusCode && lu.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=IF?IF:0} retries.`)
            }
            null === (sF = KF.callback) || void 0 === sF || sF.call(KF, FF)
          }))
        }
        _enqueue(FF, cF) {
          const IF = FF.retriesPerformedSoFar || 0;
          FF.retriesPerformedSoFar = IF + 1;
          const KF = Math.max(function(FF) {
              const cF = 3e3 * Math.pow(2, FF),
                IF = cF / 2,
                KF = Math.min(18e5, cF),
                sF = (Math.random() - .5) * (KF - IF);
              return Math.ceil(KF + sF)
            }(IF), null != cF ? cF : 0),
            sF = Date.now() + KF;
          this._queue.push({
            retryAt: sF,
            requestOptions: FF
          });
          let AF = `Enqueued failed request for retry in ${KF}`;
          navigator.onLine || (AF += " (Browser is offline)"), lu.warn(AF), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const FF = Date.now(),
            cF = [],
            IF = this._queue.filter((IF => FF > IF.retryAt || (cF.push(IF), !1)));
          if (this._queue = cF, IF.length > 0)
            for (const {
                requestOptions: KF
              }
              of IF) this.retriableRequest(KF)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, fI(Ec) || (this._onlineListener && (Ec.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Ec.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: FF
            }
            of this._queue) try {
            this._instance._send_request(Vs(Vs({}, FF), {}, {
              callback: VI(FF.data) ? void 0 : FF.callback,
              transport: "sendBeacon"
            }))
          } catch (KF) {
            lu.error(KF)
          }
          this._queue = []
        }
      },
      Nr = class {
        constructor(FF) {
          this._instance = FF, this._updateScrollData = () => {
            var FF, cF, IF, KF;
            this._context || (this._context = {});
            const sF = this.scrollElement(),
              AF = this.scrollY(),
              uF = sF ? Math.max(0, sF.scrollHeight - sF.clientHeight) : 0,
              iF = AF + ((null == sF ? void 0 : sF.clientHeight) || 0),
              bF = (null == sF ? void 0 : sF.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(AF), this._context.maxScrollY = Math.max(AF, null !== (FF = this._context.maxScrollY) && void 0 !== FF ? FF : 0), this._context.maxScrollHeight = Math.max(uF, null !== (cF = this._context.maxScrollHeight) && void 0 !== cF ? cF : 0), this._context.lastContentY = iF, this._context.maxContentY = Math.max(iF, null !== (IF = this._context.maxContentY) && void 0 !== IF ? IF : 0), this._context.maxContentHeight = Math.max(bF, null !== (KF = this._context.maxContentHeight) && void 0 !== KF ? KF : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const FF = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), FF
        }
        startMeasuringScrollPosition() {
          Eu(Ec, "scroll", this._updateScrollData, {
            capture: !0
          }), Eu(Ec, "scrollend", this._updateScrollData, {
            capture: !0
          }), Eu(Ec, "resize", this._updateScrollData)
        }
        scrollElement() {
          var FF;
          if (!this._scrollRoot) return null == Ec || null === (FF = Ec.document) || void 0 === FF ? void 0 : FF.documentElement;
          {
            const FF = VI(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const IF of FF) {
              var cF;
              const FF = null == Ec || null === (cF = Ec.document) || void 0 === cF ? void 0 : cF.querySelector(IF);
              if (FF) return FF
            }
          }
        }
        _scrollPosition(FF) {
          var cF, IF;
          const KF = "y" === FF ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const FF = this.scrollElement();
            return FF && FF[KF] || 0
          }
          return Ec ? "y" === FF ? Ec.scrollY || Ec.pageYOffset || (null === (cF = Ec.document) || void 0 === cF || null === (cF = cF.documentElement) || void 0 === cF ? void 0 : cF.scrollTop) || 0 : Ec.scrollX || Ec.pageXOffset || (null === (IF = Ec.document) || void 0 === IF || null === (IF = IF.documentElement) || void 0 === IF ? void 0 : IF.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const wr = FF => Ko(null == FF ? void 0 : FF.config.mask_personal_data_properties, null == FF ? void 0 : FF.config.custom_personal_data_properties, null == FF ? void 0 : FF.config.disable_capture_url_hashes);
    var Er = class {
        constructor(FF, cF, IF, KF) {
          this._onSessionIdCallback = FF => {
            const cF = this._getStored();
            if (cF && cF.sessionId === FF) return;
            const IF = {
              sessionId: FF,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Vc]: IF
            })
          }, this._instance = FF, this._sessionIdManager = cF, this._persistence = IF, this._sessionSourceParamGenerator = KF || wr, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Vc]
        }
        getSetOnceProps() {
          var FF;
          const cF = null === (FF = this._getStored()) || void 0 === FF ? void 0 : FF.props;
          return cF ? "r" in cF ? so(cF, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: cF.referringDomain,
            $pathname: cF.initialPathName,
            utm_source: cF.utm_source,
            utm_campaign: cF.utm_campaign,
            utm_medium: cF.utm_medium,
            utm_content: cF.utm_content,
            utm_term: cF.utm_term
          } : {}
        }
        getSessionProps() {
          const FF = {};
          return Uu(Zu(this.getSetOnceProps()), ((cF, IF) => {
            "$current_url" === IF && (IF = "url"), FF[`$session_entry_${YI(IF)}`] = cF
          })), FF
        }
      },
      gr = class {
        on(FF, cF) {
          return this._events[FF] || (this._events[FF] = []), this._events[FF].push(cF), () => {
            this._events[FF] = this._events[FF].filter((FF => FF !== cF))
          }
        }
        emit(FF, cF) {
          for (const IF of this._events[FF] || []) IF(cF);
          for (const IF of this._events["*"] || []) IF(FF, cF)
        }
        constructor() {
          this._events = {}
        }
      };
    const Wr = Hu("[SessionId]"),
      vr = 864e5;
    var FG = class {
      on(FF, cF) {
        return this._eventEmitter.on(FF, cF)
      }
      constructor(FF, cF, IF) {
        var KF;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new gr, this._sessionHasBeenIdleTooLong = (FF, cF) => !(!xI(FF) || !xI(cF)) && Math.abs(FF - cF) > this.sessionTimeoutMs, !FF.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === FF.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = FF.config, this._persistence = FF.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = cF || si, this._windowIdGenerator = IF || si;
        const sF = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * NI(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Wr.createLogger("session_idle_timeout_seconds"), 1800), FF.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + sF + "_window_id", this._primary_window_exists_storage_key = "ph_" + sF + "_primary_window_exists", this._canUseSessionStorage()) {
          const FF = Di._parse(this._window_id_storage_key),
            cF = Di._parse(this._primary_window_exists_storage_key);
          FF && !cF ? this._windowId = FF : Di._remove(this._window_id_storage_key), Di._set(this._primary_window_exists_storage_key, !0)
        }(null === (KF = this._config.bootstrap) || void 0 === KF ? void 0 : KF.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(FF) {
        return fI(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(FF), this._sessionId && FF(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((cF => cF !== FF))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Di._is_supported()
      }
      _setWindowId(FF) {
        FF !== this._windowId && (this._windowId = FF, this._canUseSessionStorage() && Di._set(this._window_id_storage_key, FF))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Di._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(FF) {
        const cF = this._lastPersistedActivityTimestamp;
        return !DI(cF) && !DI(FF) && 5e3 > Math.abs(FF - cF)
      }
      _setSessionId(FF, cF, IF) {
        const KF = cF !== this._sessionActivityTimestamp,
          sF = !(FF !== this._sessionId || IF !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = IF, this._sessionActivityTimestamp = cF, this._sessionId = FF, sF && !KF || sF && this._isActivityChangeBelowGranularity(cF) || (this._lastPersistedActivityTimestamp = cF, this._persistence.register({
          [WF]: [cF, FF, IF]
        }))
      }
      _useCrossTabRefreshHardening() {
        var FF;
        const cF = null === (FF = this._config) || void 0 === FF ? void 0 : FF.persistence_save_debounce_ms;
        return xI(cF) && cF > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(WF) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var FF;
        if (DI(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, cF, IF] = this._getSessionId();
        cF === this._sessionId && IF === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [WF]: [this._sessionActivityTimestamp, null !== (FF = this._sessionId) && void 0 !== FF ? FF : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [FF] = this._getSessionId(), cF = xI(FF) ? FF : 0, IF = xI(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(cF, IF)
      }
      _isSessionIdleAfterCrossTabRefresh(FF) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(FF, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const FF = this._persistence.props[WF];
        return VI(FF) && 2 === FF.length && FF.push(FF[0]), FF || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const IF = (FF => {
              const cF = FF.replace(/-/g, "");
              if (32 !== cF.length) throw new Error("Not a valid UUID");
              if ("7" !== cF[12]) throw new Error("Not a UUIDv7");
              return parseInt(cF.substring(0, 12), 16)
            })(FF);
            return IF > cF + 6e4 ? void Wr.error("Bootstrap sessionID cannot be in the future") : IF
          } catch (FF) {
            return void Wr.error("Invalid sessionID in bootstrap", FF)
          }
        }(FF);
        return !fI(IF) && (cF ? this._pendingBootstrapSession = {
          sessionId: FF,
          sessionStartTimestamp: IF
        } : this._setSessionId(FF, (new Date).getTime(), IF), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Ec && (Ec.removeEventListener(nc, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Di._remove(this._primary_window_exists_storage_key)
        }, Eu(Ec, nc, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const KF = cF || (new Date).getTime(),
          sF = this._sessionId;
        if (IF) this._lastCookieSyncTimestamp = KF;
        else if (DI(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > KF || KF - this._lastCookieSyncTimestamp >= 1e3) {
          var AF, uF;
          null === (AF = (uF = this._persistence).syncCookieProperties) || void 0 === AF || AF.call(uF), this._lastCookieSyncTimestamp = KF
        }
        let [, iF, bF] = this._getSessionId();
        const oF = !fI(sF) && iF !== sF,
          rF = this._freshestActivityTimestamp();
        let GF = this._getWindowId();
        const kF = this._pendingBootstrapSession,
          QF = !!kF && (kF.sessionStartTimestamp > KF + 6e4 || KF - kF.sessionStartTimestamp > vr),
          YF = kF ? QF : xI(bF) && Math.abs(KF - bF) > vr;
        let zF = !1,
          BF = oF,
          JF = !iF || !!kF;
        const SF = iF;
        let VF = !JF && !FF && this._sessionHasBeenIdleTooLong(KF, rF);
        if (VF && (VF = this._isSessionIdleAfterCrossTabRefresh(KF), VF || Wr.info("cross-tab refresh kept the session alive", {
            sessionId: iF
          }), [, iF, bF] = this._getSessionId(), VF || (JF = !iF || !!kF)), JF || VF || YF) {
          BF = !1;
          const FF = kF && !QF;
          iF = FF ? kF.sessionId : this._sessionIdGenerator(), GF = this._windowIdGenerator(), Wr.info("new session ID assigned", {
            sessionId: iF,
            windowId: GF,
            bootstrapped: !!FF,
            changeReason: {
              noSessionId: JF,
              activityTimeout: VF,
              sessionPastMaximumLength: YF
            }
          }), bF = FF ? kF.sessionStartTimestamp : KF, this._pendingBootstrapSession = void 0, zF = !0
        } else GF || (GF = this._windowIdGenerator(), zF = !0), BF = BF || iF !== SF, BF && (Wr.info("adopted cross-tab session id", {
          sessionId: iF,
          windowId: GF
        }), zF = !0);
        const tF = xI(rF) && FF && !YF ? rF : KF,
          RF = xI(bF) ? bF : (new Date).getTime();
        this._setWindowId(GF), this._setSessionId(iF, tF, RF), FF || this._resetIdleTimer();
        const pF = {
          noSessionId: JF,
          activityTimeout: VF,
          sessionPastMaximumLength: YF,
          crossTabAdoption: BF
        };
        return zF && this._sessionIdChangedHandlers.forEach((FF => FF(iF, GF, pF))), {
          sessionId: iF,
          windowId: GF,
          sessionStartTimestamp: RF,
          changeReason: zF ? pF : void 0,
          lastActivityTimestamp: rF
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const FF = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: FF
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const cG = function(FF, cF) {
      if (!FF) return !1;
      const IF = FF.userAgent;
      if (IF && jI(IF, cF)) return !0;
      try {
        const IF = null == FF ? void 0 : FF.userAgentData;
        if ((null == IF ? void 0 : IF.brands) && IF.brands.some((FF => jI(null == FF ? void 0 : FF.brand, cF)))) return !0
      } catch (FF) {}
      return !!FF.webdriver
    };

    function IG() {
      return (IG = mI((function*() {
        const FF = null == Wc ? void 0 : Wc.userAgentData;
        if (null == FF ? void 0 : FF.getHighEntropyValues) try {
          const cF = yield FF.getHighEntropyValues(["model"]), IF = null == cF ? void 0 : cF.model;
          return MI(IF) && IF.length > 0 ? IF : void 0
        } catch (FF) {
          return void lu.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", FF)
        }
      }))).apply(this, arguments)
    }

    function KG(FF, cF) {
      let IF = `$survey_${cF}/${FF.id}`;
      return FF.current_iteration && FF.current_iteration > 0 && (IF = `$survey_${cF}/${FF.id}/${FF.current_iteration}`), IF
    }

    function sG(FF) {
      var cF;
      return !!(null === (cF = FF.conditions) || void 0 === cF || null === (cF = cF.events) || void 0 === cF || null === (cF = cF.values) || void 0 === cF ? void 0 : cF.length)
    }
    const AG = (FF, cF) => {
        if (!(FF => {
            try {
              new RegExp(FF)
            } catch (FF) {
              return !1
            }
            return !0
          })(cF)) return !1;
        try {
          return new RegExp(cF).test(FF)
        } catch (FF) {
          return !1
        }
      },
      uG = FF => FF.toLowerCase(),
      iG = {
        exact: (FF, cF) => cF.some((cF => FF.some((FF => cF === FF)))),
        is_not: (FF, cF) => cF.every((cF => FF.every((FF => cF !== FF)))),
        regex: (FF, cF) => cF.some((cF => FF.some((FF => AG(cF, FF))))),
        not_regex: (FF, cF) => cF.every((cF => FF.every((FF => !AG(cF, FF))))),
        icontains: (FF, cF) => cF.map(uG).some((cF => FF.map(uG).some((FF => cF.includes(FF))))),
        not_icontains: (FF, cF) => cF.map(uG).every((cF => FF.map(uG).every((FF => !cF.includes(FF))))),
        gt: (FF, cF) => cF.some((cF => {
          const IF = parseFloat(cF);
          return !isNaN(IF) && FF.some((FF => IF > parseFloat(FF)))
        })),
        lt: (FF, cF) => cF.some((cF => {
          const IF = parseFloat(cF);
          return !isNaN(IF) && FF.some((FF => IF < parseFloat(FF)))
        }))
      };

    function bG(FF, cF) {
      return !FF || Object.entries(FF).every((FF => {
        let [IF, KF] = FF;
        const sF = null == cF ? void 0 : cF[IF];
        if (null == sF) return !1;
        const AF = iG[KF.operator];
        return !!AF && AF(KF.values.map(String), [String(sF)])
      }))
    }

    function oG(FF, cF, IF) {
      return Ob({
        distinct_id: FF,
        userPropertiesToSet: cF,
        userPropertiesToSetOnce: IF
      })
    }
    const rG = "custom",
      GG = "i.posthog.com",
      kG = /^\/static\//,
      QG = ["/s/", "/e/", "/i/"];
    var YG = class {
      constructor(FF) {
        this._regionCache = {}, this.instance = FF
      }
      get apiHost() {
        const FF = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === FF ? "https://us.i.posthog.com" : FF
      }
      get flagsApiHost() {
        const FF = this.instance.config.flags_api_host;
        return FF ? FF.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var FF;
        let cF = null === (FF = this.instance.config.ui_host) || void 0 === FF ? void 0 : FF.replace(/\/$/, "");
        return cF || (cF = this.apiHost.replace(`.${GG}`, ".posthog.com")), "https://app.posthog.com" === cF ? "https://us.posthog.com" : cF
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : rG), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(FF) {
        if (!kG.test(FF)) return;
        const cF = this.instance.config.asset_host;
        return "string" == typeof cF && cF.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(FF) {
        const cF = Ub(FF);
        return cF ? cF.protocol + "//" + cF.host + cF.pathname : void 0
      }
      _prepareEndpoint(FF, cF, IF) {
        if ("ui" === FF) return IF;
        let KF = IF;
        const sF = this.instance.config.rewriteRequestPath;
        if (sF) {
          var AF;
          const FF = (null === (AF = Ub(IF)) || void 0 === AF ? void 0 : AF.href) || IF;
          KF = sF(new URL(FF)).toString()
        }
        if (sF && "api" === FF && QG.some((FF => 0 === cF.indexOf(FF)))) {
          const FF = this._urlKey(KF);
          if (FF) {
            const cF = this.apiHost;
            let IF = this._ingestionEndpoints;
            (null == IF ? void 0 : IF.apiHost) === cF && IF.rewriteRequestPath === sF || (IF = {
              apiHost: cF,
              rewriteRequestPath: sF,
              urls: new Set
            }, this._ingestionEndpoints = IF), IF.urls.add(FF)
          }
        }
        return KF
      }
      isIngestionEndpoint(FF) {
        const cF = this._ingestionEndpoints,
          IF = this._urlKey(FF);
        return (null == cF ? void 0 : cF.apiHost) === this.apiHost && cF.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!IF && cF.urls.has(IF)
      }
      endpointFor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (cF && (cF = "/" === cF[0] ? cF : `/${cF}`), "ui" === FF) return this._prepareEndpoint(FF, cF, this.uiHost + cF);
        if ("flags" === FF) return this._prepareEndpoint(FF, cF, this.flagsApiHost + cF);
        if ("assets" === FF) {
          const IF = this._staticAssetHostOverride(cF);
          if (IF) return this._prepareEndpoint(FF, cF, `${IF}${cF}`)
        }
        if (this.region === rG) return this._prepareEndpoint(FF, cF, this.apiHost + cF);
        const IF = GG + cF;
        switch (FF) {
          case "assets":
            return this._prepareEndpoint(FF, cF, `https://${this.region}-assets.${IF}`);
          case "api":
            return this._prepareEndpoint(FF, cF, `https://${this.region}.${IF}`)
        }
      }
    };
    const zG = Hu("[Surveys]"),
      BG = FF => {
        try {
          const cF = (FF => ((FF, cF) => `seenSurvey_${function(FF){return FF.current_iteration&&FF.current_iteration>0?`${FF.id}_${FF.current_iteration}`:FF.id}(cF)}`)(0, FF))(FF);
          if (localStorage.getItem(cF)) return;
          localStorage.setItem(cF, "true")
        } catch (FF) {
          zG.error("Failed to persist survey seen state", FF)
        }
      },
      JG = [po, Mo, fo],
      SG = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: qo
      },
      VG = Hu("[PostHog ExternalIntegrations]"),
      tG = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var RG = class {
      constructor(FF) {
        this._instance = FF
      }
      _loadScript(FF, cF) {
        var IF, KF;
        null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (KF = IF.loadExternalDependency) || void 0 === KF || KF.call(IF, this._instance, FF, (FF => {
          if (FF) return VG.error("failed to load script", FF);
          cF()
        }))
      }
      startIfEnabledOrStop() {
        var FF;
        for (const [sF, AF] of Object.entries(null !== (FF = this._instance.config.integrations) && void 0 !== FF ? FF : {})) {
          var cF, IF, KF;
          AF && !(null === (cF = iI.__PosthogExtensions__) || void 0 === cF || null === (cF = cF.integrations) || void 0 === cF ? void 0 : cF[sF]) && this._loadScript(tG[sF], (() => {
            var FF;
            null === (FF = iI.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.integrations) || void 0 === FF || null === (FF = FF[sF]) || void 0 === FF || FF.start(this._instance)
          })), !AF && (null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (IF = IF.integrations) || void 0 === IF ? void 0 : IF[sF]) && (null === (KF = iI.__PosthogExtensions__) || void 0 === KF || null === (KF = KF.integrations) || void 0 === KF || null === (KF = KF[sF]) || void 0 === KF || KF.stop())
        }
      }
    };
    const pG = "autocapture",
      fG = "featureFlags",
      MG = "logs",
      eG = "surveys";
    var DG = class {
        constructor(FF) {
          this._instance = FF
        }
        initialize() {}
        get(FF) {
          const cF = this._instance.persistence;
          if ("string" == typeof FF) return null == cF ? void 0 : cF.get_property(FF);
          const IF = {};
          for (const KF of FF) {
            const FF = null == cF ? void 0 : cF.get_property(KF);
            fI(FF) || (IF[KF] = FF)
          }
          return IF
        }
        set(FF, cF) {
          var IF;
          null === (IF = this._instance.persistence) || void 0 === IF || IF.register("string" == typeof FF ? {
            [FF]: cF
          } : FF)
        }
        remove(FF) {
          var cF;
          null === (cF = this._instance.persistence) || void 0 === cF || cF.unregister(FF)
        }
      },
      LG = class {
        constructor(FF) {
          this.instance = FF, this._logger = lu, this.kv = new DG(FF), this.onEvent = FF => To(this.instance._addCaptureHook(((cF, IF) => {
            if (IF) try {
              FF({
                event: cF,
                properties: IF.properties
              })
            } catch (FF) {
              this._logger.error("Browser extension event listener failed", FF)
            }
          }))), this.onRemoteConfig = FF => {
            const cF = cF => {
                try {
                  FF(cF)
                } catch (FF) {
                  this._logger.error("Browser extension remote config listener failed", FF)
                }
              },
              IF = this.instance._internalEventEmitter.on("extensionsRemoteConfig", cF);
            return this.instance._lastRemoteConfig && cF(this.instance._lastRemoteConfig), To(IF)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var FF;
          return null !== (FF = this.instance.get_property("$device_id")) && void 0 !== FF ? FF : this.distinctId
        }
        get deviceId() {
          const FF = this.instance.get_property(MF);
          return "string" == typeof FF ? FF : void 0
        }
        get library() {
          return {
            name: AF.LIB_NAME,
            version: AF.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var FF, cF;
          return null !== (FF = null === (cF = this.instance.persistence) || void 0 === cF ? void 0 : cF.get_initial_props()) && void 0 !== FF ? FF : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var FF, cF, IF, KF, sF;
            const AF = null === (FF = this.instance.sessionManager) || void 0 === FF ? void 0 : FF.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (cF = null == AF ? void 0 : AF.sessionId) && void 0 !== cF ? cF : "",
              windowId: null !== (IF = null == AF ? void 0 : AF.windowId) && void 0 !== IF ? IF : "",
              sessionStartTimestamp: null !== (KF = null == AF ? void 0 : AF.sessionStartTimestamp) && void 0 !== KF ? KF : 0,
              lastActivityTimestamp: null !== (sF = null == AF ? void 0 : AF.lastActivityTimestamp) && void 0 !== sF ? sF : 0
            }
          } catch (FF) {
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
          return tI(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(FF) {
          let cF;
          switch (FF) {
            case fG:
            case "featureFlagsCommon":
              cF = this.instance.featureFlags;
              break;
            case MG:
              cF = this.instance.logs;
              break;
            case eG:
              cF = this.instance.surveys;
              break;
            case pG:
              cF = this.instance.autocapture
          }
          return cF
        }
        capture(FF, cF, IF) {
          IF ? this.instance.capture(FF, cF, {
            timestamp: IF.timestamp,
            uuid: IF.uuid,
            $set: IF.set,
            $set_once: IF.setOnce
          }) : this.instance.capture(FF, cF)
        }
        registerDynamicEventProperties(FF) {
          return To(this.instance._registerExtensionEventProperties(FF))
        }
        sendRequest(FF) {
          var cF = this;
          return mI((function*(FF) {
            let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var KF;
            const sF = null !== (KF = IF.target) && void 0 !== KF ? KF : "api",
              AF = cF.instance.requestRouter.endpointFor(sF, FF),
              uF = "api" === sF && "/i/v1/logs" === FF,
              iF = {
                method: IF.method,
                url: IF.query ? Cr(AF, IF.query) : AF,
                data: IF.body,
                headers: IF.headers,
                timeout: IF.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: IF.transport,
                compression: IF.compression,
                compressionFallback: "flags" === IF.target && "best-available" === IF.compression ? oI.Base64 : void 0,
                timestampMode: IF.sentAt
              };
            return uF && (iF.batchKey = "logs"), "sendBeacon" === IF.transport ? (cF.instance._send_request(iF), {
              statusCode: 202
            }) : new Promise((FF => {
              iF.callback = FF, cF.instance._send_request(iF)
            }))
          })).apply(this, arguments)
        }
      };
    const CG = {};
    let xG = 0;
    const aG = () => {},
      qG = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      PG = "Surveys module not available",
      TG = "sanitize_properties is deprecated. Use before_send instead",
      dG = "Invalid value for property_denylist config: ",
      XG = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      yG = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      lG = FF => "$" === FF.charAt(0) && !kI(yG, FF),
      HG = /^[A-Za-z0-9_-]{1,400}$/,
      OG = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      UG = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      hG = ["token", "distinct_id", Dc],
      mG = "posthog",
      nG = FF => {
        const cF = {};
        return FF && "unset" !== FF ? ("2025-11-30" > FF || (cF.strictMinimumDuration = !0), "2026-05-30" > FF || (cF.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > FF || (cF.streamNetworkBody = !0), "2026-08-30" > FF || (cF.captureJsonLd = !0), cF) : cF
      },
      ZG = FF => {
        var cF;
        return Vs({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: wu(null == vc ? void 0 : vc.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: aG,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != FF ? FF : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: FI && MI(null == FI ? void 0 : FI.search) && -1 !== FI.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Ec || null === (cF = Ec.location) || void 0 === cF ? void 0 : cF.protocol),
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
          on_request_error(FF) {
            lu.error("Bad HTTP status: " + FF.statusCode + " " + FF.text)
          },
          get_device_id: FF => FF,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: mc,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: aG
        }, (FF => ({
          rageclick: FF && FF >= "2026-05-30" ? {
            content_ignorelist: wi,
            ignore_text_selection: !0
          } : !FF || "2025-11-30" > FF || {
            content_ignorelist: !0
          },
          capture_pageview: !FF || "2025-05-24" > FF || "history_change",
          session_recording: nG(FF),
          external_scripts_inject_target: FF && FF >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: FF && FF >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: FF && FF >= "2026-05-30" ? 250 : 0,
          split_storage: !(!FF || "2026-05-30" > FF),
          detect_google_search_app: !(!FF || "2026-05-30" > FF),
          disable_capture_url_hashes: !(!FF || "2026-06-25" > FF),
          cookieWinsOnConflict: !(!FF || "unset" === FF || "2026-08-29" > FF)
        }))(FF))
      },
      jG = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      NG = FF => {
        const cF = {};
        for (const [sF, AF] of jG) fI(FF[sF]) || (cF[AF] = FF[sF]);
        const IF = hu({}, cF, FF),
          KF = FF.__preview_external_dependency_versioned_paths;
        return fI(KF) || (fI(FF.strict_script_versioning) && (IF.strict_script_versioning = !!KF), MI(KF) && fI(FF.asset_host) && (IF.asset_host = KF)), VI(FF.property_blacklist) && (fI(FF.property_denylist) ? IF.property_denylist = FF.property_blacklist : VI(FF.property_denylist) ? IF.property_denylist = [...FF.property_blacklist, ...FF.property_denylist] : lu.error(dG + FF.property_denylist)), IF
      };
    var wG = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(FF) {
          lu.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = FF
        }
      },
      EG = class FF {
        _removeExtension(FF) {
          if (!FF) return;
          const cF = this._extensions.indexOf(FF); - 1 !== cF && this._extensions.splice(cF, 1)
        }
        _replaceExtension(FF, cF) {
          var IF;
          return this._removeExtension(FF), this._extensions.push(cF), null === (IF = cF.initialize) || void 0 === IF || IF.call(cF), cF
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const FF = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!FF && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let cF, IF, KF;
          FF ? (cF = `persistence is set to '${this.config.persistence}'`, IF = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", KF = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (cF = "persistence is disabled (disable_persistence is true)", IF = "on every page load", KF = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${cF} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${IF}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${KF}`)
        }
        _syncCookielessIdentity() {
          const FF = this.persistence;
          if (!FF || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || FF.load(!0);
          const cF = this.get_distinct_id();
          if (!cF || "$posthog_cookieless" === cF) {
            const cF = this.config.get_device_id(si());
            this.register({
              distinct_id: cF,
              $device_id: cF
            }), FF.set_property(Sc, Uc)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var FF, cF;
          return null !== (FF = null === (cF = this.featureFlags) || void 0 === cF ? void 0 : cF.hasLoadedFlags) && void 0 !== FF && FF
        }
        get flagsEndpointWasHit() {
          var FF, cF;
          return null !== (FF = null === (cF = this.featureFlags) || void 0 === cF ? void 0 : cF.hasLoadedFlags) && void 0 !== FF && FF
        }
        constructor() {
          var cF;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new wG, this._personProcessingSetOncePropertiesSent = !1, this.version = AF.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new gr, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ZG(), this.SentryIntegration = xb, this.sentryIntegration = FF => function(FF, cF) {
            const IF = Cb(FF, cF);
            return {
              name: Lb,
              processEvent: FF => IF(FF)
            }
          }(this, FF), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Nr(this), this.pageViewManager = new ab(this), this.rateLimiter = new Uo(this), this.requestRouter = new YG(this), this.consent = new Li(this), this.externalIntegrations = new RG(this);
          const IF = null !== (cF = FF.__defaultExtensionClasses) && void 0 !== cF ? cF : {};
          this.featureFlags = IF.featureFlags && new IF.featureFlags(this), this.toolbar = IF.toolbar && new IF.toolbar(this), this.surveys = IF.surveys && new IF.surveys(this), this.conversations = IF.conversations && new IF.conversations(this), this.logs = IF.logs && new IF.logs(this), this.metrics = IF.metrics && new IF.metrics(this), this.experiments = IF.experiments && new IF.experiments(this), this.exceptions = IF.exceptions && new IF.exceptions(this), this.people = {
            set: (FF, cF, IF) => {
              const KF = MI(FF) ? {
                [FF]: cF
              } : FF;
              this.setPersonProperties(KF), null == IF || IF({})
            },
            set_once: (FF, cF, IF) => {
              const KF = MI(FF) ? {
                [FF]: cF
              } : FF;
              this.setPersonProperties(void 0, KF), null == IF || IF({})
            }
          }, this.on("eventCaptured", (FF => lu.info(`send "${null==FF?void 0:FF.event}"`, FF)))
        }
        init(cF, IF, KF) {
          if (KF && KF !== mG) {
            var sF;
            const AF = null !== (sF = CG[KF]) && void 0 !== sF ? sF : new FF;
            return AF._init(cF, IF, KF), CG[KF] = AF, CG[mG][KF] = AF, AF
          }
          return this._init(cF, IF, KF)
        }
        _init(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            IF = arguments.length > 2 ? arguments[2] : void 0;
          var KF, sF, uF;
          const iF = MI(FF) ? FF.trim() : "";
          if (!iF) return lu.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var bF;
          if (this.__loaded) return iF !== (null === (bF = this.config) || void 0 === bF ? void 0 : bF.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${iF}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = ZG(cF.defaults), cF.debug = this._checkLocalStorageForDebug(cF.debug), this._originalUserConfig = cF, this._triggered_notifs = [], cF.person_profiles ? this._initialPersonProfilesConfig = cF.person_profiles : cF.process_person && (this._initialPersonProfilesConfig = cF.process_person);
          const oF = ZG(cF.defaults),
            rF = NG(cF),
            GF = hu({}, oF, rF, {
              name: IF,
              token: iF
            });
          RI(oF.rageclick) && RI(rF.rageclick) && (GF.rageclick = hu({}, oF.rageclick, rF.rageclick)), RI(oF.session_recording) && RI(rF.session_recording) && (GF.session_recording = hu({}, oF.session_recording, rF.session_recording)), this.set_config(GF), this.config.on_xhr_error && lu.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = cF.disable_compression ? void 0 : Vo.GZipJS;
          const kF = this._is_persistence_disabled(),
            QF = !this._inCookielessMode();
          if (this.persistence = new So(this.config, kF, !0, QF), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new So(Vs(Vs({}, this.config), {}, {
              persistence: "sessionStorage"
            }), kF, !1, QF), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !kF && Di._is_supported()) {
            const FF = Di._parse(this._sessionRegisteredPropertiesStorageKey);
            VI(FF) && FF.forEach((FF => {
              MI(FF) && this._sessionRegisteredPropKeys.add(FF)
            }))
          } else Di._remove(this._sessionRegisteredPropertiesStorageKey);
          const YF = Vs({}, this.persistence.props),
            zF = Vs({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new nr(((FF, cF) => this._send_retriable_request(FF, cF)), this.config.request_queue_config), this._retryQueue = new jr(this), this.__request_queue = [];
          const BF = this._inCookielessMode();
          BF || (this.sessionManager = new FG(this), this.sessionPropsManager = new Er(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((FF, cF, IF) => {
            ((null == IF ? void 0 : IF.activityTimeout) || (null == IF ? void 0 : IF.sessionPastMaximumLength) || (null == IF ? void 0 : IF.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (lu.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(BF)
          }), 0)) : (lu.info("Initializing extensions synchronously"), this._initExtensions(BF)), AF.DEBUG = AF.DEBUG || this.config.debug, AF.DEBUG && lu.info("Starting in debug mode", {
            this: this,
            config: cF,
            thisC: Vs({}, this.config),
            p: YF,
            s: zF
          }), this.config.identity_distinct_id && !(null === (KF = cF.bootstrap) || void 0 === KF ? void 0 : KF.distinctID) && (cF.bootstrap = Vs(Vs({}, cF.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const JF = null === (sF = cF.bootstrap) || void 0 === sF ? void 0 : sF.distinctID;
          if (this._hasStableInitialDistinctId = !!JF && !eI(JF), null === (uF = cF.bootstrap) || void 0 === uF ? void 0 : uF.distinctID) {
            const FF = cF.bootstrap.distinctID,
              IF = this.get_distinct_id(),
              KF = this.persistence.get_property(Sc);
            if (cF.bootstrap.isIdentifiedID && null != IF && IF !== FF && "anonymous" === KF) this.identify(FF);
            else if (cF.bootstrap.isIdentifiedID && null != IF && IF !== FF && "identified" === KF) lu.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const IF = this.config.get_device_id(si()),
                KF = cF.bootstrap.isIdentifiedID ? IF : FF;
              this.persistence.set_property(Sc, cF.bootstrap.isIdentifiedID ? hc : Uc), this.register({
                distinct_id: FF,
                $device_id: KF
              })
            }
          }
          if (BF) this.register_once({
            distinct_id: ec,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const FF = this.config.get_device_id(si());
            this.register_once({
              distinct_id: FF,
              $device_id: FF
            }, ""), this.persistence.set_property(Sc, Uc)
          }
          return Eu(Ec, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Eu(Ec, "pageshow", (() => {
            var FF;
            this._isPageUnloading = !1, this._isShutdown || null === (FF = this._retryQueue) || void 0 === FF || FF.resume()
          })), cF.segment ? Db(this, (() => this._loaded())) : this._loaded(), tI(this.config._onCapture) && this.config._onCapture !== aG && (lu.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (FF => this.config._onCapture(FF.event, FF)))), this.config.ip && lu.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return IG.apply(this, arguments)
          }().then((FF => {
            FF && this.register({
              [eF]: FF
            })
          })).catch(aG), this
        }
        _isSharedExtension(FF) {
          const cF = FF;
          return MI(cF.name) && tI(cF.setup)
        }
        _enrollExtension(FF, cF) {
          var IF = this;
          this._isSharedExtension(FF) ? cF.push(mI((function*() {
            try {
              yield FF.setup(IF._getBrowserClientAdapter())
            } catch (IF) {
              lu.error(`Failed to set up extension "${FF.name}"`, IF);
              try {
                var cF;
                yield null === (cF = FF.dispose) || void 0 === cF ? void 0 : cF.call(FF)
              } catch (cF) {
                lu.error(`Failed to dispose extension "${FF.name}"`, cF)
              }
            }
          }))) : this._extensions.push(FF)
        }
        _enrollFeatureFlags() {
          var cF, IF, KF, sF = this;
          const AF = null !== (cF = null === (IF = this.config.__extensionClasses) || void 0 === IF ? void 0 : IF.featureFlags) && void 0 !== cF ? cF : null === (KF = FF.__defaultExtensionClasses) || void 0 === KF ? void 0 : KF.featureFlags;
          var uF, iF, bF;
          if (AF)
            if (this.featureFlags && this.featureFlags instanceof AF || (null === (uF = this._featureFlagsReloadingUnsubscribe) || void 0 === uF || uF.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new AF(this)), tI(this.featureFlags.onReloading) && tI(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const FF = this.featureFlags;
                mI((function*() {
                  try {
                    yield FF.setup(sF._getBrowserClientAdapter())
                  } catch (cF) {
                    lu.error("Failed to set up feature flags", cF);
                    const KF = sF._featureFlagsReloadingUnsubscribe;
                    sF._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == KF || KF()
                    } catch (FF) {
                      lu.error("Failed to unsubscribe feature flag reloading", FF)
                    }
                    try {
                      yield FF.dispose()
                    } catch (FF) {
                      lu.error("Failed to dispose feature flags", FF)
                    }
                  }
                }))()
              }
            } else null === (iF = (bF = this.featureFlags).initialize) || void 0 === iF || iF.call(bF)
        }
        _initExtensions(cF) {
          const IF = performance.now(),
            KF = Vs(Vs({}, FF.__defaultExtensionClasses), this.config.__extensionClasses),
            sF = [];
          var AF, uF, iF, bF, oF, rF, GF, kF;
          KF.exceptions && this._extensions.push(this.exceptions = null !== (AF = this.exceptions) && void 0 !== AF ? AF : new KF.exceptions(this)), KF.historyAutocapture && this._extensions.push(this.historyAutocapture = new KF.historyAutocapture(this)), KF.tracingHeaders && this._extensions.push(this.tracingHeaders = new KF.tracingHeaders(this)), KF.siteApps && this._extensions.push(this.siteApps = new KF.siteApps(this)), KF.sessionRecording && !cF && this._extensions.push(this.sessionRecording = new KF.sessionRecording(this)), this.config.disable_scroll_properties || sF.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), KF.autocapture && this._enrollExtension(this.autocapture = new KF.autocapture(this), sF), KF.surveys && this._enrollExtension(this.surveys = null !== (uF = this.surveys) && void 0 !== uF ? uF : new KF.surveys(this), sF), KF.logs && this._enrollExtension(this.logs = null !== (iF = this.logs) && void 0 !== iF ? iF : new KF.logs(this), sF), KF.metrics && this._extensions.push(this.metrics = null !== (bF = this.metrics) && void 0 !== bF ? bF : new KF.metrics(this)), KF.conversations && this._extensions.push(this.conversations = null !== (oF = this.conversations) && void 0 !== oF ? oF : new KF.conversations(this)), KF.productTours && this._extensions.push(this.productTours = new KF.productTours(this)), KF.heatmaps && this._extensions.push(this.heatmaps = new KF.heatmaps(this)), KF.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new KF.webVitalsAutocapture(this)), KF.exceptionObserver && this._extensions.push(this.exceptionObserver = new KF.exceptionObserver(this)), KF.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new KF.deadClicksAutocapture(this, fb)), KF.toolbar && this._extensions.push(this.toolbar = null !== (rF = this.toolbar) && void 0 !== rF ? rF : new KF.toolbar(this)), KF.experiments && this._extensions.push(this.experiments = null !== (GF = this.experiments) && void 0 !== GF ? GF : new KF.experiments(this)), KF.webMCP && this._extensions.push(this.webMCP = null !== (kF = this.webMCP) && void 0 !== kF ? kF : new KF.webMCP(this)), this._extensions.forEach((FF => {
            FF.initialize && sF.push((() => {
              var cF;
              null === (cF = FF.initialize) || void 0 === cF || cF.call(FF)
            }))
          })), sF.push((() => {
            if (this._pendingRemoteConfig) {
              const FF = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((cF => {
                var IF;
                return null === (IF = cF.onRemoteConfig) || void 0 === IF ? void 0 : IF.call(cF, FF)
              }))
            }
          })), this._processInitTaskQueue(sF, IF)
        }
        _processInitTaskQueue(FF, cF) {
          for (; FF.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - cF >= 30 && FF.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(FF, cF)
            }), 0));
            const IF = FF.shift();
            if (IF) try {
              IF()
            } catch (FF) {
              lu.error("Error initializing extension:", FF)
            }
          }
          const IF = Math.round(performance.now() - cF);
          this.register_for_session({
            [Lc]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Cc]: IF
          }), this.config.__preview_deferred_init_extensions && lu.info(`PostHog extensions initialized (${IF}ms)`)
        }
        _onRemoteConfig(FF) {
          if (!vc || !vc.body) return lu.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(FF)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = FF), this._lastRemoteConfig = FF, this.compression = void 0, FF.ok) {
            var cF;
            const IF = FF.config;
            IF.supportedCompression && !this.config.disable_compression && (this.compression = kI(IF.supportedCompression, Vo.GZipJS) ? Vo.GZipJS : kI(IF.supportedCompression, Vo.Base64) ? Vo.Base64 : void 0), (null === (cF = IF.analytics) || void 0 === cF ? void 0 : cF.endpoint) && (this.analyticsDefaultEndpoint = IF.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : mc
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", FF), this._extensions.forEach((cF => {
            var IF;
            return null === (IF = cF.onRemoteConfig) || void 0 === IF ? void 0 : IF.call(cF, FF)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (FF) {
            lu.critical("`loaded` function failed", FF)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == FI ? void 0 : FI.hostname)) {
            const FF = FI.hostname,
              cF = this.config.internal_or_test_user_hostname;
            ("string" == typeof cF ? FF === cF : cF.test(FF)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new mo(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var FF;
          this.is_capturing() && this.config.request_batching && (null === (FF = this._requestQueue) || void 0 === FF || FF.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Ou(this.__request_queue, (FF => this._send_retriable_request(FF))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var FF, cF, IF, KF, sF, AF;
          this._isPageUnloading = !0, null === (FF = this.surveys) || void 0 === FF || null === (cF = FF.handlePageUnload) || void 0 === cF || cF.call(FF), null === (IF = this.metrics) || void 0 === IF || IF.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(jc), null === (KF = this.logs) || void 0 === KF || KF.flushLogs("sendBeacon"), null === (sF = this._requestQueue) || void 0 === sF || sF.unload(), null === (AF = this._retryQueue) || void 0 === AF || AF.unload()) : this._shouldCapturePageleave() && this.capture(jc, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(FF) {
          mr(this, FF)
        }
        _send_retriable_request(FF, cF) {
          this._retryQueue ? this._retryQueue.retriableRequest(FF, cF) : this._send_request(cF ? Vs(Vs({}, FF), {}, {
            transport: cF
          }) : FF)
        }
        _execute_array(FF) {
          xG++;
          try {
            let cF;
            const IF = [],
              KF = [],
              sF = [];
            Ou(FF, (FF => {
              if (FF)
                if (cF = FF[0], VI(cF)) sF.push(FF);
                else if (tI(FF)) try {
                FF.call(this)
              } catch (cF) {
                lu.error("Error executing queued PostHog call", FF, cF)
              } else VI(FF) && "alias" === cF ? IF.push(FF) : VI(FF) && -1 !== cF.indexOf("capture") && tI(this[cF]) ? sF.push(FF) : KF.push(FF)
            }));
            const AF = function(FF, cF) {
              Ou(FF, (function(FF) {
                try {
                  if (VI(FF[0])) {
                    let IF = cF;
                    Uu(FF, (function(FF) {
                      IF = IF[FF[0]].apply(IF, FF.slice(1))
                    }))
                  } else cF[FF[0]].apply(cF, FF.slice(1))
                } catch (cF) {
                  lu.error("Error executing queued PostHog call", FF, cF)
                }
              }))
            };
            AF(IF, this), AF(KF, this), AF(sF, this)
          } finally {
            xG--
          }
        }
        push(cF) {
          if (xG > 0 && VI(cF) && MI(cF[0])) {
            const IF = FF.prototype[cF[0]];
            tI(IF) && IF.apply(this, cF.slice(1))
          } else this._execute_array([cF])
        }
        get _facebookClickIdChannel() {
          return {
            property: CF,
            persistenceKey: xF,
            cookieName: "_fbc",
            pattern: OG,
            register: (FF, cF) => {
              var IF;
              return null === (IF = this.persistence) || void 0 === IF ? void 0 : IF.register({
                [xF]: {
                  value: FF,
                  delivered: cF
                }
              })
            },
            unregister: () => {
              var FF;
              return null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.unregister(xF)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: aF,
            persistenceKey: qF,
            cookieName: "_fbp",
            pattern: UG,
            register: (FF, cF) => {
              var IF;
              return null === (IF = this.persistence) || void 0 === IF ? void 0 : IF.register({
                [qF]: {
                  value: FF,
                  delivered: cF
                }
              })
            },
            unregister: () => {
              var FF;
              return null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.unregister(qF)
            }
          }
        }
        _getPersistedMetaIdentifier(FF) {
          var cF;
          const IF = null === (cF = this.persistence) || void 0 === cF ? void 0 : cF.get_property(FF.persistenceKey);
          return MI(IF) && FF.pattern.test(IF) ? {
            value: IF,
            delivered: !1
          } : RI(IF) && MI(IF.value) && FF.pattern.test(IF.value) ? {
            value: IF.value,
            delivered: !0 === IF.delivered
          } : void 0
        }
        _storeMetaIdentifier(FF, cF, IF) {
          return cF === (null == IF ? void 0 : IF.value) ? {
            value: cF,
            pending: !IF.delivered
          } : (FF.register(cF, !1), {
            value: cF,
            pending: !0
          })
        }
        _readMetaCookie(FF) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const cF = Wu(FF.cookieName);
          return MI(cF) && FF.pattern.test(cF) ? cF : void 0
        }
        _updateFacebookClickId(FF, cF, IF, KF) {
          if (!this.persistence) return;
          const sF = this._facebookClickIdChannel;
          this.persistence.refreshKey(sF.persistenceKey);
          const AF = this._getPersistedMetaIdentifier(sF);
          if (KF) return void sF.unregister();
          if (IF) return MI(cF) && OG.test(cF) ? this._storeMetaIdentifier(sF, cF, AF) : void sF.unregister();
          const uF = MI(FF) && HG.test(FF) ? FF : void 0,
            iF = this._readMetaCookie(sF);
          return iF && ((FF, cF, IF) => {
            const KF = FF.split(".");
            if (cF) return KF[3] === cF;
            if (!IF) return !0;
            const sF = IF.value.split(".");
            return KF[3] === sF[3] || Number(KF[2]) > Number(sF[2])
          })(iF, uF, AF) ? this._storeMetaIdentifier(sF, iF, AF) : uF ? (null == AF ? void 0 : AF.value.split(".")[3]) === uF ? {
            value: AF.value,
            pending: !AF.delivered
          } : this._storeMetaIdentifier(sF, `fb.1.${Date.now()}.${uF}`, AF) : AF ? {
            value: AF.value,
            pending: !AF.delivered
          } : void 0
        }
        _updateFacebookBrowserId(FF, cF, IF) {
          if (!this.persistence) return;
          const KF = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(KF.persistenceKey);
          const sF = this._getPersistedMetaIdentifier(KF);
          if (IF) return void KF.unregister();
          if (cF) return MI(FF) && UG.test(FF) ? this._storeMetaIdentifier(KF, FF, sF) : void KF.unregister();
          const AF = this._readMetaCookie(KF);
          return AF ? this._storeMetaIdentifier(KF, AF, sF) : sF ? {
            value: sF.value,
            pending: !sF.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(FF, cF) {
          if (!this.persistence) return;
          this.persistence.refreshKey(FF.persistenceKey);
          const IF = this._getPersistedMetaIdentifier(FF);
          (null == IF ? void 0 : IF.value) !== cF || IF.delivered || FF.register(cF, !0)
        }
        capture(FF, cF, IF) {
          var KF, sF;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void lu.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (fI(FF) || !MI(FF)) return void lu.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === FF && this._inCookielessMode()) return;
          const AF = !this.config.opt_out_useragent_filter && this._is_bot();
          if (AF && !this.config.__preview_capture_bot_pageviews) return;
          const uF = (null == IF ? void 0 : IF.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == uF ? void 0 : uF.isRateLimited) return void lu.critical("This capture call is ignored due to client rate limiting.");
          let iF;
          (null == cF ? void 0 : cF.$current_url) && !MI(null == cF ? void 0 : cF.$current_url) && (lu.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == cF || delete cF.$current_url), "$exception" !== FF || (null == IF ? void 0 : IF._originatedFromCaptureException) || lu.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (iF = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const bF = new Date,
            oF = (null == IF ? void 0 : IF.timestamp) || bF,
            rF = bs(null == IF ? void 0 : IF.uuid, si);
          let GF = {
            uuid: rF,
            event: FF,
            properties: this.calculateEventProperties(FF, cF || {}, oF, rF)
          };
          "$pageview" === FF && this.config.__preview_capture_bot_pageviews && AF && (GF.event = "$bot_pageview", GF.properties.$browser_type = "bot"), uF && (GF.properties.$lib_rate_limit_remaining_tokens = uF.remainingTokens);
          const kF = "$feature_flag_called" === FF && !1 === GF.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == IF ? void 0 : IF.$set) && !kF && (GF.$set = null == IF ? void 0 : IF.$set);
          const QF = RI(null == cF ? void 0 : cF.$set) ? cF.$set : void 0,
            YF = VI(null == cF ? void 0 : cF.$unset) ? cF.$unset : [],
            zF = (null == IF ? void 0 : IF.$unset) || [],
            BF = FF => {
              var cF;
              const KF = !!(null == IF ? void 0 : IF.$set) && FF in IF.$set;
              return {
                hasProvided: KF || !!QF && FF in QF,
                provided: KF ? null == IF || null === (cF = IF.$set) || void 0 === cF ? void 0 : cF[FF] : null == QF ? void 0 : QF[FF],
                unset: -1 !== YF.indexOf(FF) || -1 !== zF.indexOf(FF)
              }
            },
            JF = BF(CF),
            SF = BF(aF),
            VF = [{
              channel: this._facebookClickIdChannel,
              hasProvided: JF.hasProvided,
              update: this._updateFacebookClickId(null == iF ? void 0 : iF.fbclid, JF.provided, JF.hasProvided, JF.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: SF.hasProvided,
              update: this._updateFacebookBrowserId(SF.provided, SF.hasProvided, SF.unset)
            }];
          for (const {
              channel: CF,
              hasProvided: aF,
              update: qF
            }
            of VF) qF && !0 === GF.properties.$process_person_profile && qF.pending && !aF && !kF && (GF.$set = Vs({
            [CF.property]: qF.value
          }, GF.$set));
          const tF = null == IF ? void 0 : IF.$unset;
          tF && (GF.$unset = tF);
          const RF = kF ? void 0 : this._calculate_set_once_properties(null == IF ? void 0 : IF.$set_once, FF !== wc, FF === Nc);
          if (RF && (GF.$set_once = RF), (null == IF ? void 0 : IF._noTruncate) || (pF = this.config.properties_string_max_length, GF = function(FF, cF) {
              const IF = new Set;
              return function FF(KF, sF) {
                if (KF !== Object(KF)) return cF ? cF(KF) : KF;
                if (IF.has(KF)) return;
                let AF;
                if (IF.add(KF), VI(KF)) AF = [], Ou(KF, (cF => {
                  AF.push(FF(cF))
                }));
                else {
                  const cF = {};
                  Uu(XI(KF) ? ju(KF) : KF, ((KF, sF) => {
                    IF.has(KF) || (cF[sF] = FF(KF, sF))
                  })), AF = cF
                }
                return AF
              }(FF)
            }(GF, (FF => MI(FF) ? FF.slice(0, pF) : FF))), GF.timestamp = oF, fI(null == IF ? void 0 : IF.timestamp) || (GF.properties.$event_time_override_provided = !0, GF.properties.$event_time_override_system_time = bF), kF && (GF.properties = function(FF) {
              let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const IF = {},
                KF = cF => {
                  void 0 !== FF[cF] && (IF[cF] = FF[cF])
                };
              return JA.forEach(KF), cF.forEach(KF), IF
            }(GF.properties, hG)), FF === Do || FF === Lo) {
            const IF = null == cF ? void 0 : cF[Co],
              KF = null == cF ? void 0 : cF[xo];
            BG({
              id: IF,
              current_iteration: KF
            }), GF.$set = Vs(Vs({}, GF.$set), {}, {
              [KG({
                id: IF,
                current_iteration: KF
              }, FF === Lo ? "responded" : "dismissed")]: !0
            })
          } else FF === eo && (GF.$set = Vs(Vs({}, GF.$set), {}, {
            [ao]: (new Date).toISOString()
          }));
          var pF;
          if (FF === Xo) {
            const FF = null == cF ? void 0 : cF[Ho];
            FF && (GF.$set = Vs(Vs({}, GF.$set), {}, {
              [`${yo}/${FF}`]: (new Date).toISOString()
            }))
          }
          const fF = Vs(Vs({}, GF.properties.$set), GF.$set);
          if (pI(fF) || this.setPersonPropertiesForFlags(fF), !LI(this.config.before_send)) {
            const FF = this._runBeforeSend(GF);
            if (!FF) return;
            GF = FF, GF.uuid = bs(GF.uuid, si)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && lG(FF) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const MF = VF.filter((FF => {
            let {
              channel: cF,
              update: IF
            } = FF;
            var KF, sF, AF;
            const uF = null !== (KF = null === (sF = GF.$set) || void 0 === sF ? void 0 : sF[cF.property]) && void 0 !== KF ? KF : RI(null === (AF = GF.properties) || void 0 === AF ? void 0 : AF.$set) ? GF.properties.$set[cF.property] : void 0;
            return (null == IF ? void 0 : IF.pending) && uF === IF.value
          }));
          this._internalEventEmitter.emit("eventCaptured", GF);
          const eF = null !== (KF = null == IF ? void 0 : IF._url) && void 0 !== KF ? KF : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            DF = "recordings" === (null == IF ? void 0 : IF._batchKey) || /\/s\/(?:\?|$)/.test(eF),
            LF = Vs(Vs(Vs({
              method: "POST",
              url: eF,
              data: GF,
              compression: "best-available",
              preferSyncCompression: null == IF ? void 0 : IF.send_instantly,
              timestampMode: DF ? "body" : "capture-body",
              batchKey: null == IF ? void 0 : IF._batchKey
            }, DF && (null === (sF = GF.properties) || void 0 === sF ? void 0 : sF.$session_id) ? {
              batchGroup: GF.properties.$session_id + (GF.properties.$window_id ? `-${GF.properties.$window_id}` : "")
            } : {}), (null == IF ? void 0 : IF.transport) ? {
              transport: IF.transport
            } : {}), MF.length ? {
              fireCallbackOnDrop: !0,
              callback: FF => {
                if (FF.statusCode >= 200 && 300 > FF.statusCode)
                  for (const {
                      channel: cF,
                      update: IF
                    }
                    of MF) this._markMetaIdentifierDelivered(cF, IF.value)
              }
            } : {});
          if (!this.config.request_batching || IF && !(null == IF ? void 0 : IF._batchKey) || (null == IF ? void 0 : IF.send_instantly)) {
            var xF;
            let FF;
            !LF.transport && !LF.callback && pI(null !== (xF = this.config.request_headers) && void 0 !== xF ? xF : {}) && this._isPageUnloading && (FF = "sendBeacon"), this._send_retriable_request(LF, FF)
          } else this._requestQueue.enqueue(LF);
          return GF
        }
        _addCaptureHook(FF) {
          return this.on("eventCaptured", (cF => FF(cF.event, cF)))
        }
        getExtension(FF) {
          var cF;
          return null === (cF = this._browserClientAdapter) || void 0 === cF ? void 0 : cF.getExtension(FF)
        }
        _getBrowserClientAdapter() {
          var FF;
          return null !== (FF = this._browserClientAdapter) && void 0 !== FF ? FF : this._browserClientAdapter = new LG(this)
        }
        _registerExtensionEventProperties(FF) {
          this._extensionEventPropertyProducers.push(FF);
          let cF = !0;
          return () => {
            if (!cF) return;
            cF = !1;
            const IF = this._extensionEventPropertyProducers.indexOf(FF); - 1 !== IF && this._extensionEventPropertyProducers.splice(IF, 1)
          }
        }
        _processCookieIdentityChange() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var cF, IF, KF;
          return !!(null === (cF = this.persistence) || void 0 === cF ? void 0 : cF.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (KF = this.sessionPersistence) || void 0 === KF || KF.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (IF = this.featureFlags) || void 0 === IF || IF.reset(), FF && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(FF, cF, IF, KF, AF) {
          if (IF = IF || new Date, !this.persistence || !this.sessionPersistence) return cF;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const uF = AF ? void 0 : this.persistence.remove_event_timer(FF);
          let iF = Vs({}, cF);
          if (iF.token = this.config.token, iF.$config_defaults = this.config.defaults, this._inCookielessMode() && (iF[Dc] = !0), "$snapshot" === FF) {
            const FF = Vs(Vs({}, this.persistence.properties()), this.sessionPersistence.properties());
            return iF.distinct_id = FF.distinct_id, (!MI(iF.distinct_id) && !CI(iF.distinct_id) || eI(iF.distinct_id)) && lu.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), iF
          }
          const bF = function(FF, cF, IF) {
            let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var AF, uF, iF, bF;
            if (!AI) return {};
            const oF = FF ? [...Zb, ...cF || []] : [],
              [rF, GF] = EK(AI),
              [kF, QF] = function(FF) {
                for (let cF = 0; Fs.length > cF; cF++) {
                  const [IF, KF, sF] = Fs[cF], AF = FF.match(IF);
                  if (AF) {
                    const cF = sF && FF.match(sF) || AF;
                    return [KF, (null == cF ? void 0 : cF[1]) || ""]
                  }
                }
                return ["", ""]
              }(AI),
              YF = function() {
                const FF = "u" > typeof navigator ? navigator : void 0;
                return (null == FF ? void 0 : FF.brave) ? {
                  brave: !0
                } : {}
              }(),
              zF = {};
            fI(IF) || (zF.detectGoogleSearchApp = IF);
            const BF = {},
              JF = null === (AF = navigator) || void 0 === AF || null === (AF = AF.userAgentData) || void 0 === AF ? void 0 : AF.platform,
              SF = null === (uF = navigator) || void 0 === uF ? void 0 : uF.maxTouchPoints,
              VF = null == Ec || null === (iF = Ec.screen) || void 0 === iF ? void 0 : iF.width,
              tF = null == Ec || null === (bF = Ec.screen) || void 0 === bF ? void 0 : bF.height,
              RF = null == Ec ? void 0 : Ec.devicePixelRatio;
            fI(JF) || (BF.userAgentDataPlatform = JF), fI(SF) || (BF.maxTouchPoints = SF), fI(VF) || (BF.screenWidth = VF), fI(tF) || (BF.screenHeight = tF), fI(RF) || (BF.devicePixelRatio = RF);
            const pF = hu(Zu({
              $os: rF,
              $os_version: GF,
              $browser: ZK(AI, navigator.vendor, YF, zF),
              $webview_app: kF,
              $webview_app_version: QF,
              $device: gK(AI),
              $device_type: WK(AI, BF),
              $timezone: Xb(),
              $timezone_offset: Ao()
            }), {
              $current_url: mb(KF ? rs(null == FI ? void 0 : FI.href) : null == FI ? void 0 : FI.href, oF, Nb),
              $host: null == FI ? void 0 : FI.host,
              $pathname: null == FI ? void 0 : FI.pathname,
              $raw_user_agent: AI.length > 1e3 ? AI.substring(0, 997) + "..." : AI,
              $browser_version: NK(AI, navigator.vendor, YF, zF),
              $browser_language: vb(),
              $browser_language_prefix: Fo(),
              $screen_height: null == Ec ? void 0 : Ec.screen.height,
              $screen_width: null == Ec ? void 0 : Ec.screen.width,
              $viewport_height: null == Ec ? void 0 : Ec.innerHeight,
              $viewport_width: null == Ec ? void 0 : Ec.innerWidth,
              $lib: sF.LIB_NAME,
              $lib_version: sF.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return sF.SDK_DIST_CHANNEL && (pF.$sdk_dist_channel = sF.SDK_DIST_CHANNEL), pF
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: FF,
              windowId: cF
            } = this.sessionManager.checkAndGetSessionAndWindowId(AF, IF.getTime(), !0);
            iF.$session_id = FF, iF.$window_id = cF
          }
          this.sessionPropsManager && hu(iF, this.sessionPropsManager.getSessionProps());
          try {
            var oF;
            if (this.sessionRecording) {
              const cF = this.sessionRecording.sdkDebugProperties,
                IF = !this._replayDebugPropertiesPaused && lG(FF);
              for (const FF in cF)(IF || kI(XG, FF)) && (iF[FF] = cF[FF])
            }
            iF.$sdk_debug_retry_queue_size = null === (oF = this._retryQueue) || void 0 === oF ? void 0 : oF.length
          } catch (FF) {
            iF.$sdk_debug_error_capturing_properties = String(FF)
          }
          let rF;
          if (this.requestRouter.region === rG && (iF.$lib_custom_api_host = this.config.api_host), rF = "$pageview" !== FF || AF ? "$pageleave" !== FF || AF ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(IF) : this.pageViewManager.doPageView(IF, KF), iF = hu(iF, rF), "$pageview" === FF && vc && (iF.title = vc.title), !fI(uF)) {
            const FF = IF.getTime() - uF;
            iF.$duration = parseFloat((FF / 1e3).toFixed(3))
          }
          AI && this.config.opt_out_useragent_filter && (iF.$browser_type = this._is_bot() ? "bot" : "browser");
          const GF = this.persistence.properties(),
            kF = this.sessionPersistence.properties(),
            QF = iF.$groups,
            YF = GF.$groups;
          RI(QF) && !pI(QF) && (iF.$groups = Vs(Vs({}, RI(YF) ? YF : {}), QF)), Uu(["$referrer", "$referring_domain"], (FF => {
            FF in GF && delete kF[FF]
          }));
          const zF = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const sF of this._extensionEventPropertyProducers.slice()) try {
              hu(zF, sF())
            } catch (FF) {
              lu.error("Failed to produce browser extension event properties", FF)
            }
          iF = hu({}, bF, GF, kF, Vs(Vs({}, zF), iF)), iF.$is_identified = this._isIdentified(), VI(this.config.property_denylist) ? Uu(this.config.property_denylist, (function(FF) {
            delete iF[FF]
          })) : lu.error(dG + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const BF = this.config.sanitize_properties;
          BF && (lu.error(TG), iF = BF(iF, FF));
          const JF = this._hasPersonProcessing();
          return iF.$process_person_profile = JF, JF && !AF && this._requirePersonProcessing("_calculate_event_properties"), iF
        }
        _calculate_set_once_properties(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var KF;
          if (!this.persistence || !this._hasPersonProcessing()) return FF;
          if (this._personProcessingSetOncePropertiesSent && !IF) return FF;
          const sF = this.persistence.get_initial_props(),
            AF = null === (KF = this.sessionPropsManager) || void 0 === KF ? void 0 : KF.getSetOnceProps();
          let uF = hu({}, sF, AF || {}, FF || {});
          const iF = this.config.sanitize_properties;
          return iF && (lu.error(TG), uF = iF(uF, "$set_once")), cF && (this._personProcessingSetOncePropertiesSent = !0), pI(uF) ? void 0 : uF
        }
        register(FF, cF) {
          var IF;
          null === (IF = this.persistence) || void 0 === IF || IF.register(FF, cF)
        }
        register_once(FF, cF, IF) {
          var KF;
          null === (KF = this.persistence) || void 0 === KF || KF.register_once(FF, cF, IF)
        }
        register_for_session(FF) {
          var cF, IF;
          null === (cF = this.persistence) || void 0 === cF || cF.syncCookieProperties(), this._processCookieIdentityChange(), null === (IF = this.sessionPersistence) || void 0 === IF || IF.register(FF), Object.keys(FF).forEach((FF => this._sessionRegisteredPropKeys.add(FF))), this._persistSessionRegisteredPropKeys()
        }
        unregister(FF) {
          var cF;
          null === (cF = this.persistence) || void 0 === cF || cF.unregister(FF)
        }
        unregister_for_session(FF) {
          var cF;
          null === (cF = this.sessionPersistence) || void 0 === cF || cF.unregister(FF), this._sessionRegisteredPropKeys.delete(FF), this._persistSessionRegisteredPropKeys()
        }
        _register_single(FF, cF) {
          this.register({
            [FF]: cF
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((FF => {
            var cF;
            null === (cF = this.sessionPersistence) || void 0 === cF || cF.unregister(FF)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var FF;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (FF = this.sessionPersistence) || void 0 === FF ? void 0 : FF._disabled) || !Di._is_supported()) return void Di._remove(this._sessionRegisteredPropertiesStorageKey);
          const cF = [];
          this._sessionRegisteredPropKeys.forEach((FF => cF.push(FF))), cF.length > 0 ? Di._set(this._sessionRegisteredPropertiesStorageKey, cF) : Di._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(FF, cF) {
          var IF;
          return null === (IF = this.featureFlags) || void 0 === IF ? void 0 : IF.getFeatureFlag(FF, cF)
        }
        getFeatureFlagPayload(FF) {
          var cF;
          return null === (cF = this.featureFlags) || void 0 === cF ? void 0 : cF.getFeatureFlagPayload(FF)
        }
        getFeatureFlagResult(FF, cF) {
          var IF;
          return null === (IF = this.featureFlags) || void 0 === IF ? void 0 : IF.getFeatureFlagResult(FF, cF)
        }
        getAllFeatureFlags() {
          var FF, cF;
          return null !== (FF = null === (cF = this.featureFlags) || void 0 === cF ? void 0 : cF.getAllFeatureFlags()) && void 0 !== FF ? FF : []
        }
        isFeatureEnabled(FF, cF) {
          var IF, KF;
          return null !== (IF = null === (KF = this.featureFlags) || void 0 === KF ? void 0 : KF.isFeatureEnabled(FF, cF)) && void 0 !== IF ? IF : null == cF ? void 0 : cF.defaultValue
        }
        reloadFeatureFlags() {
          var FF;
          null === (FF = this.featureFlags) || void 0 === FF || FF.reloadFeatureFlags()
        }
        updateFlags(FF, cF, IF) {
          var KF;
          null === (KF = this.featureFlags) || void 0 === KF || KF.updateFlags(FF, cF, IF)
        }
        updateEarlyAccessFeatureEnrollment(FF, cF, IF) {
          var KF;
          null === (KF = this.featureFlags) || void 0 === KF || KF.updateEarlyAccessFeatureEnrollment(FF, cF, IF)
        }
        getEarlyAccessFeatures(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 ? arguments[2] : void 0;
          var KF;
          return null === (KF = this.featureFlags) || void 0 === KF ? void 0 : KF.getEarlyAccessFeatures(FF, cF, IF)
        }
        on(FF, cF) {
          return this._internalEventEmitter.on(FF, cF)
        }
        onFeatureFlags(FF) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(FF) : (FF([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(FF) {
          return this.surveys ? this.surveys.onSurveysLoaded(FF) : (FF([], {
            isLoaded: !1,
            error: PG
          }), () => {})
        }
        onSessionId(FF) {
          var cF, IF;
          return null !== (cF = null === (IF = this.sessionManager) || void 0 === IF ? void 0 : IF.onSessionId(FF)) && void 0 !== cF ? cF : () => {}
        }
        getSurveys(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(FF, cF) : FF([], {
            isLoaded: !1,
            error: PG
          })
        }
        getActiveMatchingSurveys(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(FF, cF) : FF([], {
            isLoaded: !1,
            error: PG
          })
        }
        onActiveMatchingSurveysChanged(FF) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(FF) : (FF([], {
            isLoaded: !1,
            error: PG
          }), () => {})
        }
        renderSurvey(FF, cF) {
          var IF;
          null === (IF = this.surveys) || void 0 === IF || IF.renderSurvey(FF, cF)
        }
        displaySurvey(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SG;
          var IF;
          null === (IF = this.surveys) || void 0 === IF || IF.displaySurvey(FF, cF)
        }
        cancelPendingSurvey(FF) {
          var cF;
          null === (cF = this.surveys) || void 0 === cF || cF.cancelPendingSurvey(FF)
        }
        canRenderSurvey(FF) {
          var cF, IF;
          return null !== (cF = null === (IF = this.surveys) || void 0 === IF ? void 0 : IF.canRenderSurvey(FF)) && void 0 !== cF ? cF : {
            visible: !1,
            disabledReason: PG
          }
        }
        canRenderSurveyAsync(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var IF, KF;
          return null !== (IF = null === (KF = this.surveys) || void 0 === KF ? void 0 : KF.canRenderSurveyAsync(FF, cF)) && void 0 !== IF ? IF : Promise.resolve({
            visible: !1,
            disabledReason: PG
          })
        }
        _validateIdentifyId(FF) {
          return !FF || eI(FF) ? (lu.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === FF ? (lu.critical(`The string "${FF}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(FF.toLowerCase()) && !["undefined", "null"].includes(FF.toLowerCase()) || (lu.critical(`The string "${FF}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(FF, cF, IF) {
          if (!this.__loaded || !this.persistence) return lu.uninitializedWarning("posthog.identify");
          if (CI(FF) && (FF = FF.toString(), lu.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(FF)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const KF = this.get_distinct_id(),
            sF = this.persistence.syncCookieProperties() && this.get_distinct_id() !== KF,
            AF = this._processCookieIdentityChange(!1),
            uF = this.persistence._beginCookieSyncSuppression();
          let iF = !1;
          try {
            const KF = this.get_distinct_id();
            this.register({
              $user_id: FF
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: KF
            }, ""), FF !== KF && FF !== this.get_property("__alias") && (this.unregister(DF), this.register({
              distinct_id: FF
            }));
            const uF = (this.persistence.get_property("$user_state") || "anonymous") === Uc,
              oF = FF !== KF,
              rF = !oF && uF;
            if (oF && uF) {
              var bF;
              const sF = this.config.reuseAnonymousId ? {
                distinct_id: FF
              } : {
                distinct_id: FF,
                $anon_distinct_id: KF
              };
              this.persistence.set_property(Sc, hc), this.setPersonPropertiesForFlags({
                $set: cF || {},
                $set_once: IF || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", sF, {
                $set: cF || {},
                $set_once: IF || {}
              }) && (this._cachedPersonProperties = oG(FF, cF, IF)), null === (bF = this.featureFlags) || void 0 === bF || bF.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : KF)
            } else if (rF) {
              this.persistence.set_property(Sc, hc);
              const KF = cF || {},
                sF = IF || {};
              this.setPersonPropertiesForFlags({
                $set: KF,
                $set_once: sF
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: KF,
                $set_once: sF
              }) && (this._cachedPersonProperties = oG(FF, cF, IF))
            } else(cF || IF) && this.setPersonProperties(cF, IF);
            oF || sF || AF ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(BF)) : rF && (cF || IF) && this.reloadFeatureFlags(), iF = !0
          } finally {
            uF && this.persistence._endCookieSyncSuppression(iF)
          }
        }
        setPersonProperties(FF, cF) {
          if (!FF && !cF) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const IF = oG(this.get_distinct_id(), FF, cF);
          this._cachedPersonProperties !== IF ? (this.setPersonPropertiesForFlags({
            $set: FF || {},
            $set_once: cF || {}
          }, !0), this.capture("$set", {
            $set: FF || {},
            $set_once: cF || {}
          }) && (this._cachedPersonProperties = IF)) : lu.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(FF) {
          var cF;
          const IF = (VI(FF) ? FF : [FF]).filter((FF => MI(FF) && FF.length > 0));
          0 !== IF.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (cF = this.featureFlags) || void 0 === cF || cF.unsetPersonPropertiesForFlags(IF, !0), this.capture("$set", {
            $unset: IF
          }), this._cachedPersonProperties = null)
        }
        group(FF, cF, IF) {
          var KF;
          if (!FF || !cF) return void lu.error("posthog.group requires a group type and group key");
          null === (KF = this.persistence) || void 0 === KF || KF.syncCookieProperties(), this._processCookieIdentityChange();
          const sF = this.getGroups(),
            AF = sF[FF] !== cF;
          if (AF && this.resetGroupPropertiesForFlags(FF), this.register({
              $groups: Vs(Vs({}, sF), {}, {
                [FF]: cF
              })
            }), (AF || IF) && this._hasPersonProcessing()) {
            const KF = {
              $group_type: FF,
              $group_key: cF
            };
            IF && (KF.$group_set = IF), this.capture(wc, KF)
          }
          IF && this.setGroupPropertiesForFlags({
            [FF]: IF
          }), AF && !IF && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var IF;
          null === (IF = this.featureFlags) || void 0 === IF || IF.setPersonPropertiesForFlags(FF, cF)
        }
        resetPersonPropertiesForFlags() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var cF;
          null === (cF = this.featureFlags) || void 0 === cF || cF.resetPersonPropertiesForFlags(FF)
        }
        setGroupPropertiesForFlags(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var IF;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (IF = this.featureFlags) || void 0 === IF || IF.setGroupPropertiesForFlags(FF, cF))
        }
        resetGroupPropertiesForFlags(FF) {
          var cF;
          null === (cF = this.featureFlags) || void 0 === cF || cF.resetGroupPropertiesForFlags(FF)
        }
        reset(FF) {
          const cF = aI(FF) ? FF : null == FF ? void 0 : FF.resetDeviceID,
            IF = aI(FF) || null == FF ? void 0 : FF.bootstrap;
          this._reset(cF, !1, IF)
        }
        _reset(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 ? arguments[2] : void 0;
          var KF, sF, AF, uF, iF, bF;
          if (lu.info("reset"), !this.__loaded) return lu.uninitializedWarning("posthog.reset");
          const oF = null == IF ? void 0 : IF.sessionID;
          this.config.bootstrap = IF || (null === (KF = this._originalUserConfig) || void 0 === KF ? void 0 : KF.bootstrap) || {}, null === (sF = this.featureFlags) || void 0 === sF || null === (AF = sF.updateConfig) || void 0 === AF || AF.call(sF, this.config, this._shouldDisableFlags());
          const rF = this.get_property(MF),
            GF = this.get_property(eF),
            kF = this.get_property(nF);
          null === (uF = this.sessionRecording) || void 0 === uF || uF.flushBeforeIdentityReset();
          const QF = this.is_capturing();
          cF || this.consent.reset(), cF || !QF || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const YF = null === (iF = this.persistence) || void 0 === iF || null === (bF = iF._beginCookieSyncSuppression) || void 0 === bF ? void 0 : bF.call(iF),
            zF = this._isConsentTransition;
          this._isConsentTransition = zF || cF;
          let BF = !1;
          try {
            var JF, SF, VF, tF, RF, pF, fF, DF, LF, CF, xF, aF, qF;
            if (null === (JF = this.persistence) || void 0 === JF || JF.clear(), null === (SF = this.sessionPersistence) || void 0 === SF || SF.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), fI(kF) || null === (CF = this.persistence) || void 0 === CF || CF.register({
                $session_recording_remote_config: kF
              }), null === (VF = this.surveys) || void 0 === VF || VF.reset(), null === (tF = this.featureFlags) || void 0 === tF || tF.reset(), null === (RF = this.conversations) || void 0 === RF || RF.reset(), null === (pF = this.logs) || void 0 === pF || pF.reset(), null === (fF = this.metrics) || void 0 === fF || fF.reset(), null === (DF = this.persistence) || void 0 === DF || DF.set_property("$user_state", "anonymous"), null === (LF = this.sessionManager) || void 0 === LF || LF.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: ec,
              $device_id: null
            }, "");
            else {
              const cF = this.config.get_device_id(si());
              this.register_once({
                distinct_id: cF,
                $device_id: FF ? cF : rF
              }, ""), FF || fI(GF) || this.register({
                [eF]: GF
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), IF && (IF.distinctID && !this._inCookielessMode() && (null === (qF = this.persistence) || void 0 === qF || qF.set_property("$user_state", IF.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: IF.distinctID
              })), null === (xF = this.featureFlags) || void 0 === xF || xF.initialize(), !LI(oF) && !(null === (aF = this.sessionManager) || void 0 === aF ? void 0 : aF.setBootstrapSessionId(oF, !0)))) {
              const FF = Vs({}, IF);
              delete FF.sessionID, this.config.bootstrap = FF
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, BF = !0
          } finally {
            var PF, TF;
            this._isConsentTransition = zF, YF && (null === (PF = this.persistence) || void 0 === PF || null === (TF = PF._endCookieSyncSuppression) || void 0 === TF || TF.call(PF, BF))
          }
          this.reloadFeatureFlags()
        }
        shutdown(FF) {
          var cF = this;
          return mI((function*() {
            if (!cF.__loaded) return void lu.uninitializedWarning("posthog.shutdown");
            cF._isShutdown = !0, clearTimeout(cF._extensionInitTimeout), cF._extensionInitTimeout = void 0;
            const FF = cF._featureFlagsReloadingUnsubscribe;
            cF._featureFlagsReloadingUnsubscribe = void 0;
            for (const IF of [() => {
                var FF;
                return null === (FF = cF.sessionRecording) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = cF.logs) || void 0 === FF ? void 0 : FF.flushLogs("sendBeacon")
              }, () => {
                var FF;
                return null === (FF = cF.metrics) || void 0 === FF ? void 0 : FF.flush("sendBeacon")
              }, () => {
                var FF;
                return null === (FF = cF.metrics) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = cF.logs) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = cF.surveys) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = cF.autocapture) || void 0 === FF ? void 0 : FF.dispose()
              }, () => null == FF ? void 0 : FF(), () => {
                var FF;
                return null === (FF = cF._requestQueue) || void 0 === FF ? void 0 : FF.unload()
              }, () => {
                var FF;
                return null === (FF = cF._retryQueue) || void 0 === FF ? void 0 : FF.unload()
              }, () => {
                var FF;
                return null === (FF = cF.featureFlags) || void 0 === FF ? void 0 : FF.destroy()
              }, () => {
                var FF;
                return null === (FF = cF.persistence) || void 0 === FF ? void 0 : FF.destroy()
              }, () => {
                var FF;
                return null === (FF = cF.sessionPersistence) || void 0 === FF ? void 0 : FF.destroy()
              }]) try {
              const FF = IF();
              FF && tI(FF.then) && FF.then(void 0, (FF => {
                lu.error("Error during shutdown", FF)
              }))
            } catch (FF) {
              lu.error("Error during shutdown", FF)
            }
          }))()
        }
        setIdentity(FF, cF) {
          var IF;
          delete this.config.identity_claims, this.config.identity_distinct_id = FF, this.config.identity_hash = cF, this.alias(FF), null === (IF = this.conversations) || void 0 === IF || IF._onIdentityChanged()
        }
        clearIdentity() {
          var FF;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (FF = this.conversations) || void 0 === FF || FF._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var FF, cF;
          return null !== (FF = null === (cF = this.sessionManager) || void 0 === cF ? void 0 : cF.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== FF ? FF : ""
        }
        get_session_replay_url(FF) {
          if (!this.sessionManager) return "";
          const {
            sessionId: cF,
            sessionStartTimestamp: IF
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let KF = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${cF}`);
          if ((null == FF ? void 0 : FF.withTimestamp) && IF) {
            var sF;
            const cF = null !== (sF = FF.timestampLookBack) && void 0 !== sF ? sF : 10;
            if (!IF) return KF;
            KF += `?t=${Math.max(Math.floor(((new Date).getTime()-IF)/1e3)-cF,0)}`
          }
          return KF
        }
        alias(FF, cF) {
          return FF === this.get_property("$people_distinct_id") ? (lu.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (fI(cF) && (cF = this.get_distinct_id()), FF !== cF ? (this._register_single(DF, FF), this.capture("$create_alias", {
            alias: FF,
            distinct_id: cF
          })) : (lu.warn("alias matches current distinct_id - skipping api call."), this.identify(FF), -1)) : void 0
        }
        set_config(FF) {
          const cF = Vs({}, this.config);
          if (RI(FF)) {
            var IF, KF, sF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF;
            hu(this.config, NG(FF));
            const RF = this._is_persistence_disabled();
            if (this.persistence) {
              const FF = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var JF, SF;
              if (FF && this.sessionPersistence !== this.persistence && (null === (JF = this.sessionPersistence) || void 0 === JF || JF.remove(), null === (SF = this.sessionPersistence) || void 0 === SF || SF.destroy()), this.persistence.update_config(this.config, cF, RF), FF) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new So(Vs(Vs({}, this.config), {}, {
                persistence: "sessionStorage"
              }), RF, !1);
              else {
                var VF;
                null === (VF = this.sessionPersistence) || void 0 === VF || VF.update_config(Vs(Vs({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Vs(Vs({}, cF), {}, {
                  persistence: "sessionStorage"
                }), RF)
              }
            }
            const pF = this._checkLocalStorageForDebug(this.config.debug);
            var tF;
            aI(pF) && (this.config.debug = pF), aI(this.config.debug) && (this.config.debug ? (AF.DEBUG = !0, Gi._is_supported() && Gi._set("ph_debug", !0), lu.info("set_config", {
              config: FF,
              oldConfig: cF,
              newConfig: Vs({}, this.config)
            })) : (AF.DEBUG = !1, Gi._is_supported() && Gi._remove("ph_debug"))), null === (IF = this.featureFlags) || void 0 === IF || null === (KF = IF.updateConfig) || void 0 === KF || KF.call(IF, this.config, this._shouldDisableFlags()), null === (sF = this.exceptionObserver) || void 0 === sF || sF.onConfigChange(), null === (uF = this.exceptions) || void 0 === uF || uF.onConfigChange(), null === (iF = this.metrics) || void 0 === iF || iF.onConfigChange(), null === (bF = this.webMCP) || void 0 === bF || bF.startIfEnabled(), null === (oF = this.sessionRecording) || void 0 === oF || oF.startIfEnabledOrStop(), null === (rF = this.tracingHeaders) || void 0 === rF || rF.startIfEnabledOrStop(), null === (GF = this.autocapture) || void 0 === GF || GF.startIfEnabled(), null === (kF = this.heatmaps) || void 0 === kF || kF.startIfEnabled(), ("capture_pageview" in FF || "disable_capture_url_hashes" in FF) && (null === (tF = this.historyAutocapture) || void 0 === tF || tF.startIfEnabledOrStop()), null === (QF = this.exceptionObserver) || void 0 === QF || QF.startIfEnabledOrStop(), null === (YF = this.deadClicksAutocapture) || void 0 === YF || YF.startIfEnabledOrStop(), null === (zF = this.surveys) || void 0 === zF || zF.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (BF = this.externalIntegrations) || void 0 === BF || BF.startIfEnabledOrStop(), !cF.segment && this.config.segment && this.persistence && Db(this, aG, !1)
          }
        }
        _overrideSDKInfo(FF, cF) {
          AF.LIB_NAME = FF, AF.LIB_VERSION = cF
        }
        startSessionRecording(FF) {
          const cF = !0 === FF,
            IF = {
              sampling: cF || !!(null == FF ? void 0 : FF.sampling),
              linked_flag: cF || !!(null == FF ? void 0 : FF.linked_flag),
              url_trigger: cF || !!(null == FF ? void 0 : FF.url_trigger),
              event_trigger: cF || !!(null == FF ? void 0 : FF.event_trigger)
            };
          var KF, sF, AF, uF, iF;
          Object.values(IF).some(Boolean) && (null === (KF = this.sessionManager) || void 0 === KF || KF.checkAndGetSessionAndWindowId(), IF.sampling && (null === (sF = this.sessionRecording) || void 0 === sF || sF.overrideSampling()), IF.linked_flag && (null === (AF = this.sessionRecording) || void 0 === AF || AF.overrideLinkedFlag()), IF.url_trigger && (null === (uF = this.sessionRecording) || void 0 === uF || uF.overrideTrigger("url")), IF.event_trigger && (null === (iF = this.sessionRecording) || void 0 === iF || iF.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var FF;
          return !!(null === (FF = this.sessionRecording) || void 0 === FF ? void 0 : FF.started)
        }
        captureException(FF, cF) {
          try {
            if (!this.exceptions) return;
            const IF = this.exceptions.buildProperties(FF, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Vs(Vs({}, IF), cF))
          } catch (FF) {
            return
          }
        }
        addExceptionStep(FF, cF) {
          var IF;
          null === (IF = this.exceptions) || void 0 === IF || IF.addExceptionStep(FF, cF)
        }
        captureLog(FF) {
          var cF;
          null === (cF = this.logs) || void 0 === cF || cF.captureLog(FF)
        }
        get logger() {
          var cF, IF;
          return null !== (cF = null === (IF = this.logs) || void 0 === IF ? void 0 : IF.logger) && void 0 !== cF ? cF : FF._noopLogger
        }
        startExceptionAutocapture(FF) {
          this.set_config({
            capture_exceptions: null == FF || FF
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(FF) {
          var cF, IF;
          return null !== (cF = null === (IF = this.toolbar) || void 0 === IF ? void 0 : IF.loadToolbar(FF)) && void 0 !== cF && cF
        }
        get_property(FF) {
          var cF;
          return null === (cF = this.persistence) || void 0 === cF ? void 0 : cF.props[FF]
        }
        getSessionProperty(FF) {
          var cF;
          return null === (cF = this.sessionPersistence) || void 0 === cF ? void 0 : cF.props[FF]
        }
        toString() {
          var FF;
          let cF = null !== (FF = this.config.name) && void 0 !== FF ? FF : mG;
          return cF !== mG && (cF = "posthog." + cF), cF
        }
        _isIdentified() {
          var FF, cF;
          return "identified" === (null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.get_property("$user_state")) || "identified" === (null === (cF = this.sessionPersistence) || void 0 === cF ? void 0 : cF.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var FF, cF;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && pI(this.getGroups()) && !(null === (FF = this.persistence) || void 0 === FF || null === (FF = FF.props) || void 0 === FF ? void 0 : FF.__alias) && !(null === (cF = this.persistence) || void 0 === cF || null === (cF = cF.props) || void 0 === cF ? void 0 : cF.$epp))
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
        _requirePersonProcessing(FF) {
          return "never" === this.config.person_profiles ? (lu.error(FF + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Mc, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const FF = this.consent.isOptedOut();
          return this.config.disable_persistence || FF && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var FF, cF;
          const IF = this._is_persistence_disabled();
          var KF, sF, AF;
          return this.is_capturing() || null === (KF = this.logs) || void 0 === KF || KF._onOptOut(), (null === (FF = this.persistence) || void 0 === FF ? void 0 : FF._disabled) !== IF && (null === (sF = this.persistence) || void 0 === sF || sF.set_disabled(IF)), (null === (cF = this.sessionPersistence) || void 0 === cF ? void 0 : cF._disabled) !== IF && (null === (AF = this.sessionPersistence) || void 0 === AF || AF.set_disabled(IF)), this._persistSessionRegisteredPropKeys(), IF
        }
        opt_in_capturing(cF) {
          var IF;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var KF, sF, AF, uF, iF, bF;
              null === (KF = this.sessionRecording) || void 0 === KF || KF.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (sF = this.sessionManager) || void 0 === sF || sF.destroy(), null === (AF = this.pageViewManager) || void 0 === AF || AF.destroy(), this.sessionManager = new FG(this), this.pageViewManager = new ab(this), this.persistence && (this.sessionPropsManager = new Er(this, this.sessionManager, this.persistence));
              const cF = null !== (uF = null === (iF = this.config.__extensionClasses) || void 0 === iF ? void 0 : iF.sessionRecording) && void 0 !== uF ? uF : null === (bF = FF.__defaultExtensionClasses) || void 0 === bF ? void 0 : bF.sessionRecording;
              var oF, rF;
              cF && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new cF(this)), this._lastRemoteConfig && (null === (oF = this.sessionRecording) || void 0 === oF || null === (rF = oF.onRemoteConfig) || void 0 === rF || rF.call(oF, this._lastRemoteConfig)))
            }
            var GF, kF;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (IF = this.sessionRecording) || void 0 === IF || IF.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (GF = this.surveys) || void 0 === GF || GF.loadIfEnabled()), (fI(null == cF ? void 0 : cF.captureEventName) || (null == cF ? void 0 : cF.captureEventName)) && this.capture(null !== (kF = null == cF ? void 0 : cF.captureEventName) && void 0 !== kF ? kF : "$opt_in", null == cF ? void 0 : cF.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else lu.warn(qG)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : lu.warn(qG)
        }
        _enterCookielessMode() {
          var FF, cF;
          const IF = this.sessionRecording;
          null == IF || IF.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: ec,
            $device_id: null
          }), this._removeExtension(IF), this.sessionRecording = void 0, null === (FF = this.sessionManager) || void 0 === FF || FF.destroy(), null === (cF = this.pageViewManager) || void 0 === cF || cF.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const FF = this.consent.consent;
          return 1 === FF ? "granted" : 0 === FF ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Wc ? cG(Wc, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          vc && ("visible" === vc.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Zc, {
            title: vc.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (vc.removeEventListener(RF, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Eu(vc, RF, this._visibilityStateListener)))
        }
        debug(FF) {
          !1 === FF ? (null == Ec || Ec.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Ec || Ec.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const FF = this._originalUserConfig || {};
          return "advanced_disable_flags" in FF ? !!FF.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (lu.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(FF, cF, IF, KF, sF) {
            const AF = cF in FF && !LI(FF[cF]),
              uF = IF in FF && !LI(FF[IF]);
            return AF ? FF[cF] : !!uF && (sF && sF.warn(`Config field '${IF}' is deprecated. Please use '${cF}' instead. The old field will be removed in a future major version.`), FF[IF])
          }(FF, "advanced_disable_flags", "advanced_disable_decide", 0, lu)
        }
        _runBeforeSend(FF) {
          var cF;
          if (LI(this.config.before_send)) return FF;
          const IF = Object.keys(null !== (cF = FF.properties) && void 0 !== cF ? cF : {}).filter(PI),
            KF = VI(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let sF = FF;
          for (const AF of KF) try {
            if (sF = AF(sF), LI(sF)) {
              const cF = `Event '${FF.event}' was rejected in beforeSend function`;
              return qI(FF.event) ? lu.warn(`${cF}. This can cause unexpected behavior.`) : lu.info(cF), null
            }
            sF.properties && !pI(sF.properties) || lu.warn(`Event '${FF.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (cF) {
            return lu.error(`Error in beforeSend function for event '${FF.event}':`, cF), null
          }
          for (const AF of IF)
            if (sF.properties && LI(sF.properties[AF])) return lu.warn(`Event '${FF.event}' had its '${AF}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return sF
        }
        getPageViewId() {
          var FF;
          return null === (FF = this.pageViewManager._currentPageview) || void 0 === FF ? void 0 : FF.pageViewId
        }
        captureTraceFeedback(FF, cF) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(FF),
            $ai_feedback_text: cF
          })
        }
        captureTraceMetric(FF, cF, IF) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(FF),
            $ai_metric_name: cF,
            $ai_metric_value: String(IF)
          })
        }
        _checkLocalStorageForDebug(FF) {
          const cF = aI(FF) && !FF,
            IF = Gi._is_supported() && "true" === Gi._get("ph_debug");
          return !cF && (!!IF || FF)
        }
      };
    EG.__defaultExtensionClasses = {}, EG._noopLogger = (() => {
        const FF = () => {};
        return {
          trace: FF,
          debug: FF,
          info: FF,
          warn: FF,
          error: FF,
          fatal: FF
        }
      })(),
      function(FF, cF) {
        for (let IF = 0; cF.length > IF; IF++) FF.prototype[cF[IF]] = nu(FF.prototype[cF[IF]])
      }(EG, ["identify"]);
    var gG = class {
      constructor(FF) {
        this.disabled = !1 === FF;
        const cF = RI(FF) ? FF : {};
        this.thresholdPx = cF.threshold_px || 30, this.timeoutMs = cF.timeout_ms || 1e3, this.clickCount = cF.click_count || 3, this.clicks = []
      }
      isRageClick(FF, cF, IF) {
        if (this.disabled) return !1;
        const KF = this.clicks[this.clicks.length - 1];
        if (KF && Math.abs(FF - KF.x) + Math.abs(cF - KF.y) < this.thresholdPx && this.timeoutMs > IF - KF.timestamp) {
          if (this.clicks.push({
              x: FF,
              y: cF,
              timestamp: IF
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: FF,
          y: cF,
          timestamp: IF
        }];
        return !1
      }
    };
    const WG = "$copy_autocapture",
      vG = Hu("[AutoCapture]");

    function Fk(FF, cF) {
      return cF.length > FF ? cF.slice(0, FF) + "..." : cF
    }

    function ck(FF) {
      if (FF.previousElementSibling) return FF.previousElementSibling;
      let cF = FF;
      do {
        cF = cF.previousSibling
      } while (cF && !ai(cF));
      return cF
    }
    var Ik = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(FF) {
          var cF;
          if (!ib(FF)) return !0;
          const IF = null !== (cF = this._refreshConfig().css_selector_ignorelist) && void 0 !== cF ? cF : ji,
            KF = new Set;
          let sF = FF;
          for (; sF;) {
            if (KF.size >= 1e3 || KF.has(sF)) return !0;
            KF.add(sF);
            const FF = sF,
              cF = yi(FF);
            if (kI(cF, "ph-no-capture") || kI(cF, "ph-sensitive") || bb(FF) || IF.some((cF => mi(FF, cF)))) return !0;
            const AF = sF.parentNode;
            sF = Ti(AF) ? AF.host : AF && ai(AF) ? AF : null
          }
          return !1
        }
        _trackPointer(FF) {
          if (!this.isEnabled || "pointercancel" === FF.type) return void this._clearPointer();
          if ("pointerdown" === FF.type) {
            this._clearPointer();
            const IF = Oi(FF);
            var cF;
            return void(FF.isPrimary && 0 === FF.button && !FF.ctrlKey && IF && ai(IF) && (this._pointerDown = {
              target: IF,
              excluded: this._isExcludedPointerTarget(IF),
              id: FF.pointerId,
              x: FF.clientX,
              y: FF.clientY,
              released: !1,
              distinctId: null === (cF = this._client) || void 0 === cF ? void 0 : cF.distinctId
            }))
          }
          const IF = this._pointerDown;
          IF && (FF.pointerId !== IF.id || Math.abs(FF.clientX - IF.x) > 5 || Math.abs(FF.clientY - IF.y) > 5 ? this._clearPointer() : "pointerup" === FF.type && (IF.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(FF) {
          var cF;
          const IF = this._pointerDown;
          this._clearPointer();
          const KF = Oi(FF);
          if ((null == IF ? void 0 : IF.released) && IF.target.isConnected && IF.distinctId === (null === (cF = this._client) || void 0 === cF ? void 0 : cF.distinctId) && FF.pointerId === IF.id && (FF.detail > 0 || "touch" === FF.pointerType || "pen" === FF.pointerType) && 0 === FF.button && 5 >= Math.abs(FF.clientX - IF.x) && 5 >= Math.abs(FF.clientY - IF.y) && KF && (qi(KF, "html") || qi(KF, "body"))) {
            var sF;
            if (IF.excluded) return null;
            const FF = null !== (sF = this._refreshConfig().css_selector_ignorelist) && void 0 !== sF ? sF : ji;
            return [KF, null == vc ? void 0 : vc.documentElement, null == vc ? void 0 : vc.body].some((cF => {
              if (!cF) return !1;
              const IF = yi(cF);
              return kI(IF, "ph-no-capture") || kI(IF, "ph-sensitive") || !ib(cF) || bb(cF) || FF.some((FF => mi(cF, FF)))
            })) ? null : IF.target
          }
        }
        constructor(FF) {
          this._configSource = FF, this.name = pG, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new gG(this._config.rageclick), this._elementSelectors = null
        }
        setup(FF) {
          this._compileUrlPatterns(), this._client = FF;
          const cF = FF.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? cF.dispose() : (this._remoteConfigSubscription = cF, this.startIfEnabled())
        }
        dispose() {
          var FF;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var FF, cF;
          return this._refreshConfig(), this._config.url_allowlist = null === (FF = this._config.url_allowlist) || void 0 === FF ? void 0 : FF.map((FF => new RegExp(FF))), this._config.url_ignorelist = null === (cF = this._config.url_ignorelist) || void 0 === cF ? void 0 : cF.map((FF => new RegExp(FF))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void vG.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Ec || !vc) return;
          const FF = this._domEventHandler = FF => {
            FF = FF || (null == Ec ? void 0 : Ec.event);
            try {
              if ("blur" === FF.type) return void this._clearPointer();
              if (0 === FF.type.indexOf("pointer")) return void this._trackPointer(FF);
              const cF = "click" === FF.type ? this._recoverClickTarget(FF) : void 0;
              if (DI(cF)) return;
              this._captureEvent(FF, "$autocapture", cF)
            } catch (FF) {
              vG.error("Failed to capture event", FF)
            }
          };
          if (Eu(Ec, "blur", FF), Eu(vc, "submit", FF, {
              capture: !0
            }), Eu(vc, "change", FF, {
              capture: !0
            }), Eu(vc, "click", FF, {
              capture: !0
            }), Uu(["pointerdown", "pointermove", "pointerup", "pointercancel"], (cF => {
              Eu(vc, cF, FF, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const FF = this._copiedTextHandler = FF => {
              FF = FF || (null == Ec ? void 0 : Ec.event);
              try {
                this._captureEvent(FF, WG)
              } catch (FF) {
                vG.error("Failed to capture clipboard event", FF)
              }
            };
            Eu(vc, "copy", FF, {
              capture: !0
            }), Eu(vc, "cut", FF, {
              capture: !0
            }), Eu(vc, "paste", FF, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Ec || Ec.removeEventListener("blur", this._domEventHandler), Uu(["pointerdown", "pointermove", "pointerup", "pointercancel"], (FF => {
            null == vc || vc.removeEventListener(FF, this._domEventHandler, !0)
          })), null == vc || vc.removeEventListener("submit", this._domEventHandler, !0), null == vc || vc.removeEventListener("change", this._domEventHandler, !0), null == vc || vc.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == vc || vc.removeEventListener("copy", this._copiedTextHandler, !0), null == vc || vc.removeEventListener("cut", this._copiedTextHandler, !0), null == vc || vc.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(FF) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !FF.ok) return void this.startIfEnabled();
          const cF = FF.config;
          cF.elementsChainAsString && (this._elementsChainAsString = cF.elementsChainAsString);
          const IF = cF.autocapture_opt_out;
          var KF;
          aI(IF) && (null === (KF = this._client) || void 0 === KF || KF.kv.set("$autocapture_disabled_server_side", IF), this._isDisabledServerSide = IF), this.startIfEnabled()
        }
        setElementSelectors(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          FF.size ? this._elementSelectorsByOwner.set(cF, new Set(FF)) : this._elementSelectorsByOwner.delete(cF);
          const IF = new Set;
          this._elementSelectorsByOwner.forEach((FF => {
            FF.forEach((FF => IF.add(FF)))
          })), this._elementSelectors = IF
        }
        getElementSelectors(FF, cF) {
          var IF;
          const KF = [];
          return null === (IF = this._elementSelectors) || void 0 === IF || IF.forEach((IF => {
            const sF = null == vc ? void 0 : vc.querySelectorAll(IF);
            null == sF || sF.forEach((sF => {
              FF !== sF && cF !== sF || kI(KF, IF) || KF.push(IF)
            }))
          })), KF
        }
        get isEnabled() {
          var FF, cF;
          if (this._disposed) return !1;
          const IF = null === (FF = this._client) || void 0 === FF ? void 0 : FF.kv.get(TF),
            KF = this._isDisabledServerSide,
            sF = this._refreshConfig();
          if (!sF.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const AF = sF.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (DI(KF) && !aI(IF) && !AF) return !1;
          const uF = null !== (cF = this._isDisabledServerSide) && void 0 !== cF ? cF : !!IF;
          return !!sF.enabled && !uF
        }
        _captureEvent(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            IF = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let KF = IF || Oi(FF);
          Pi(KF) && (KF = KF.parentNode || null);
          const sF = this._compileUrlPatterns();
          var AF;
          "$autocapture" === cF && "click" === FF.type && FF instanceof MouseEvent && sF.rageclick && (null === (AF = this.rageclicks) || void 0 === AF ? void 0 : AF.isRageClick(FF.clientX, FF.clientY, FF.timeStamp || (new Date).getTime())) && sb(KF, sF.rageclick) && this._captureEvent(FF, "$rageclick", IF);
          const uF = cF === WG,
            iF = uF ? Vs(Vs({}, sF), {}, {
              dom_event_allowlist: void 0
            }) : sF;
          if (KF && function(FF, cF, IF, KF, sF, AF) {
              var uF;
              if (!Ec || Ab(FF)) return !1;
              if ((null == IF ? void 0 : IF.url_allowlist) && !Xi(IF.url_allowlist, AF)) return !1;
              if ((null == IF ? void 0 : IF.url_ignorelist) && Xi(IF.url_ignorelist, AF)) return !1;
              if (null == IF ? void 0 : IF.dom_event_allowlist) {
                const FF = IF.dom_event_allowlist;
                if (FF && !FF.some((FF => cF.type === FF))) return !1
              }
              const {
                parentIsUsefulElement: iF,
                targetElementList: bF
              } = ub(FF, KF);
              if (! function(FF, cF) {
                  const IF = null == cF ? void 0 : cF.element_allowlist;
                  if (fI(IF)) return !0;
                  for (const KF of FF)
                    if (IF.some((FF => KF.tagName.toLowerCase() === FF))) return !0;
                  return !1
                }(bF, IF)) return !1;
              if (!ni(bF, null == IF ? void 0 : IF.css_selector_allowlist)) return !1;
              if (ni(bF, null !== (uF = null == IF ? void 0 : IF.css_selector_ignorelist) && void 0 !== uF ? uF : ji)) return !1;
              try {
                const IF = Ec.getComputedStyle(FF);
                if (IF && "pointer" === IF.getPropertyValue("cursor") && "click" === cF.type) return !0
              } catch (FF) {}
              const oF = FF.tagName.toLowerCase();
              switch (oF) {
                case "html":
                  return !1;
                case "form":
                  return (sF || ["submit"]).indexOf(cF.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (sF || ["change", "click"]).indexOf(cF.type) >= 0;
                default:
                  return iF ? (sF || ["click"]).indexOf(cF.type) >= 0 : (sF || ["click"]).indexOf(cF.type) >= 0 && (Ui.indexOf(oF) > -1 || "true" === FF.getAttribute("contenteditable"))
              }
            }(KF, FF, iF, uF, uF ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: sF.getCurrentUrl
              }
            })) {
            var bF;
            const {
              props: IF,
              explicitNoCapture: AF,
              target: uF
            } = function(FF, cF) {
              let {
                e: IF,
                maskAllElementAttributes: KF,
                maskAllText: sF,
                elementAttributeIgnoreList: AF,
                elementsChainAsString: uF,
                disableCaptureUrlHashes: iF
              } = cF;
              var bF, oF;
              if (!ai(FF)) return {
                props: {}
              };
              const rF = [FF],
                GF = new Set([FF]);
              let kF = FF;
              for (; kF.parentNode && !qi(kF, "body") && 1e3 > rF.length;)
                if (Ti(kF.parentNode)) {
                  const FF = kF.parentNode.host;
                  if (GF.has(FF)) break;
                  GF.add(FF), rF.push(FF), kF = FF
                } else {
                  if (!ai(kF.parentNode)) break;
                  if (GF.has(kF.parentNode)) break;
                  GF.add(kF.parentNode), rF.push(kF.parentNode), kF = kF.parentNode
                } const QF = "click" === IF.type && "http://www.w3.org/2000/svg" === FF.namespaceURI ? rF.findIndex((FF => qi(FF, "button") || qi(FF, "a"))) : -1;
              QF > 0 && (sF = sF || rF.slice(0, QF + 1).some((FF => !ib(FF) || bb(FF))));
              const YF = [],
                zF = {};
              let BF, JF = !1,
                SF = !1;
              if (Uu(rF, (FF => {
                  const cF = ib(FF);
                  if (qi(FF, "a") && !KF && !(null == AF ? void 0 : AF.includes("href"))) {
                    const IF = FF.getAttribute("href");
                    JF = !!(cF && IF && Bb(IF)) && (iF ? rs(IF) : IF)
                  }
                  kI(yi(FF), "ph-no-capture") && (SF = !0), YF.push(function(FF, cF, IF, KF) {
                    let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const AF = FF.tagName.toLowerCase(),
                      uF = {
                        tag_name: AF
                      };
                    Ui.indexOf(AF) > -1 && !IF && (uF.$el_text = "a" === AF.toLowerCase() || "button" === AF.toLowerCase() ? Fk(1024, Jb(FF)) : Fk(1024, Hi(FF)));
                    const iF = yi(FF);
                    cF || (null == KF ? void 0 : KF.includes("class")) || 0 >= iF.length || (uF.classes = iF.filter((function(FF) {
                      return "" !== FF
                    }))), Uu(FF.attributes, (function(IF) {
                      var AF;
                      if ((!bb(FF) || -1 !== ["name", "id", "class", "aria-label"].indexOf(IF.name)) && !(null == KF ? void 0 : KF.includes(IF.name)) && !cF && Bb(IF.value) && (!MI(AF = IF.name) || "_ngcontent" !== AF.substring(0, 10) && "_nghost" !== AF.substring(0, 7))) {
                        let FF = IF.value;
                        "class" === IF.name && (FF = di(FF).join(" ")), uF["attr__" + IF.name] = Fk(1024, "href" === IF.name && sF ? rs(FF) : FF)
                      }
                    }));
                    let bF = 1,
                      oF = 1,
                      rF = FF;
                    for (; rF = ck(rF);) bF++, rF.tagName === FF.tagName && oF++;
                    return uF.nth_child = bF, uF.nth_of_type = oF, uF
                  }(FF, KF, sF, AF, iF)), Uu(function(FF) {
                    if (!ib(FF)) return {};
                    const cF = {};
                    return Uu(FF.attributes, (function(FF) {
                      if (FF.name && 0 === FF.name.indexOf("data-ph-capture-attribute")) {
                        const IF = FF.name.replace("data-ph-capture-attribute-", ""),
                          KF = FF.value;
                        IF && KF && Bb(KF) && (cF[IF] = KF)
                      }
                    })), cF
                  }(FF), ((FF, cF) => {
                    ({}).hasOwnProperty.call(zF, cF) || (zF[cF] = FF)
                  }))
                })), SF) return {
                props: {},
                explicitNoCapture: SF
              };
              if (QF > 0 && (FF = rF[QF], YF.splice(0, QF)), sF || (YF[0].$el_text = qi(FF, "a") || qi(FF, "button") ? Jb(FF) : Hi(FF)), JF) {
                var VF, tF;
                YF[0].attr__href = JF;
                const FF = null === (VF = Ub(JF)) || void 0 === VF ? void 0 : VF.host,
                  cF = null == Ec || null === (tF = Ec.location) || void 0 === tF ? void 0 : tF.host;
                FF && cF && FF !== cF && (BF = JF)
              }
              return {
                props: hu((pF = IF.type, {
                  $event_type: pF,
                  $ce_version: 1
                }), uF ? {} : {
                  $elements: YF
                }, {
                  $elements_chain: (RF = YF, VI(RF) ? function(FF) {
                    return FF.map((FF => {
                      var cF, IF;
                      let KF = "";
                      if (FF.tag_name && (KF += FF.tag_name), FF.attr_class) {
                        FF.attr_class.sort();
                        for (const cF of FF.attr_class) KF += `.${cF.replace(/"/g,"")}`
                      }
                      const sF = Vs(Vs(Vs(Vs({}, FF.text ? {
                          text: FF.text
                        } : {}), {}, {
                          "nth-child": null !== (cF = FF.nth_child) && void 0 !== cF ? cF : 0,
                          "nth-of-type": null !== (IF = FF.nth_of_type) && void 0 !== IF ? IF : 0
                        }, FF.href ? {
                          href: FF.href
                        } : {}), FF.attr_id ? {
                          attr_id: FF.attr_id
                        } : {}), FF.attributes),
                        AF = {};
                      return mu(sF).sort(((FF, cF) => {
                        let [IF] = FF, [KF] = cF;
                        return function(FF, cF) {
                          return cF > FF ? -1 : FF > cF ? 1 : 0
                        }(IF, KF)
                      })).forEach((FF => {
                        let [cF, IF] = FF;
                        return AF[Vb(cF.toString())] = Vb(IF.toString())
                      })), KF += ":", KF += mu(AF).map((FF => {
                        let [cF, IF] = FF;
                        return `${cF}="${IF}"`
                      })).join(""), KF
                    })).join(";")
                  }(function(FF) {
                    return FF.map((FF => {
                      var cF, IF;
                      const KF = {
                        text: null === (cF = FF.$el_text) || void 0 === cF ? void 0 : cF.slice(0, 400),
                        tag_name: FF.tag_name,
                        href: null === (IF = FF.attr__href) || void 0 === IF ? void 0 : IF.slice(0, 2048),
                        attr_class: tb(FF),
                        attr_id: FF.attr__id,
                        nth_child: FF.nth_child,
                        nth_of_type: FF.nth_of_type,
                        attributes: {}
                      };
                      return mu(FF).filter((FF => {
                        let [cF] = FF;
                        return 0 === cF.indexOf("attr__")
                      })).forEach((FF => {
                        let [cF, IF] = FF;
                        return KF.attributes[cF] = IF
                      })), KF
                    }))
                  }(RF)) : "")
                }, (null === (bF = YF[0]) || void 0 === bF ? void 0 : bF.$el_text) ? {
                  $el_text: null === (oF = YF[0]) || void 0 === oF ? void 0 : oF.$el_text
                } : {}, BF && "click" === IF.type ? {
                  $external_click_url: BF
                } : {}, zF),
                target: FF
              };
              var RF, pF
            }(KF, {
              e: FF,
              maskAllElementAttributes: sF.maskAllElementAttributes,
              maskAllText: sF.maskAllText,
              elementAttributeIgnoreList: sF.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: sF.disableCaptureUrlHashes
            });
            if (AF) return !1;
            const iF = this.getElementSelectors(KF, uF);
            if (iF && iF.length > 0 && (IF.$element_selectors = iF), cF === WG) {
              const cF = FF.type || "clipboard";
              if ("paste" !== cF) {
                var oF, rF;
                const FF = null == Ec || null === (oF = Ec.getSelection()) || void 0 === oF ? void 0 : oF.toString(),
                  cF = li(FF);
                if (!cF) return !1;
                IF.$selected_content = cF, IF.$clipboard_text_length = null !== (rF = null == FF ? void 0 : FF.length) && void 0 !== rF ? rF : 0
              }
              IF.$copy_type = cF
            }
            return null === (bF = this._client) || void 0 === bF || bF.capture(cF, IF), !0
          }
        }
        isBrowserSupported() {
          return tI(null == vc ? void 0 : vc.querySelectorAll)
        }
      },
      Kk = class {
        constructor(FF) {
          this._instance = FF
        }
        refresh(FF) {
          const cF = this._instance.config,
            IF = RI(cF.autocapture) ? cF.autocapture : void 0;
          FF.enabled = !!cF.autocapture, FF.rageclick = cF.rageclick, FF.maskAllElementAttributes = cF.mask_all_element_attributes, FF.maskAllText = cF.mask_all_text, FF.disableCaptureUrlHashes = cF.disable_capture_url_hashes, FF.getCurrentUrl = cF.get_current_url, FF.remoteRequestsDisabled = this._instance._shouldDisableFlags(), FF.url_allowlist = null == IF ? void 0 : IF.url_allowlist, FF.url_ignorelist = null == IF ? void 0 : IF.url_ignorelist, FF.dom_event_allowlist = null == IF ? void 0 : IF.dom_event_allowlist, FF.element_allowlist = null == IF ? void 0 : IF.element_allowlist, FF.css_selector_allowlist = null == IF ? void 0 : IF.css_selector_allowlist, FF.css_selector_ignorelist = null == IF ? void 0 : IF.css_selector_ignorelist, FF.element_attribute_ignorelist = null == IF ? void 0 : IF.element_attribute_ignorelist, FF.capture_copied_text = null == IF ? void 0 : IF.capture_copied_text
        }
      };
    const sk = Hu("[ExceptionAutocapture]"),
      Ak = () => {},
      uk = FF => {
        var cF;
        if (tI(FF)) return null !== (cF = FF.__posthog_layer__) && void 0 !== cF ? cF : FF.__rrweb_layer__
      };

    function ik(FF, cF, IF) {
      try {
        if (!(cF in FF)) return Ak;
        const KF = {
            next: FF[cF]
          },
          sF = IF((function() {
            for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
            return KF.next.apply(this, cF)
          }));
        return tI(sF) && (sF.prototype = sF.prototype || {}, Object.defineProperties(sF, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: KF
          }
        })), FF[cF] = sF, () => {
          if (FF[cF] === sF) return void(FF[cF] = KF.next);
          let IF = FF[cF],
            AF = uk(IF);
          for (; AF;) {
            if (AF.next === sF) return void(AF.next = KF.next);
            IF = AF.next, AF = uk(IF)
          }
        }
      } catch (FF) {
        return Ak
      }
    }
    const bk = Hu("[TracingHeaders]"),
      rk = Hu("[Web Vitals]"),
      Gk = 9e5,
      kk = ["CLS", "FCP", "INP", "LCP"],
      Qk = ["INP", "LCP"],
      Yk = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      zk = "disabled",
      Bk = "lazy_loading",
      Jk = Hu("[SessionRecording]"),
      Sk = [xc, ac, qc, Pc, Tc, dc, Xc, yc, lc],
      Vk = Hu("[Heatmaps]");

    function tk(FF) {
      return RI(FF) && "clientX" in FF && "clientY" in FF && CI(FF.clientX) && CI(FF.clientY)
    }
    const Rk = Hu("[Product Tours]"),
      pk = FF => {
        var cF;
        return !FF.config.disable_product_tours && !!(null === (cF = FF.persistence) || void 0 === cF ? void 0 : cF.get_property(UF))
      },
      fk = ["$set_once", "$set"],
      Mk = Hu("[SiteApps]"),
      ek = "Error while initializing PostHog app with config id ",
      Dk = (FF, cF) => (null == FF ? void 0 : FF.then) ? FF.then(cF) : cF(FF),
      Lk = "SDK is not enabled or survey functionality is not yet loaded",
      Ck = "Disabled. Not loading surveys.";
    var xk = class {
      constructor(FF, cF) {
        this._configSource = FF, this._initialClientState = cF, this.name = eG, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = FF => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!FF.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), zG.warn("Remote config unavailable. Not loading surveys.");
          const cF = FF.config.surveys;
          if (LI(cF)) return zG.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = aI(cF) ? cF : cF.length > 0, zG.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = FF => {
          this._activeMatchingSurveyCallbacks.slice().forEach((cF => this._notifyActiveMatchingSurveyCallback(cF, FF)))
        }
      }
      setup(FF) {
        if (!this._disposed) return this._initializingClient = FF, Dk(FF.kv.initialize(), (() => {
          if (this._initializingClient !== FF || this._disposed) return;
          this._initializingClient = void 0, this._client = FF;
          const cF = FF.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? cF.dispose() : (this._remoteConfigSubscription = cF, this.loadIfEnabled())
        }))
      }
      dispose() {
        var FF, cF, IF, KF, sF;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, null === (cF = this._surveyEventReceiver) || void 0 === cF || cF.dispose(), this._surveyEventReceiver = null, null === (IF = this._surveyManager) || void 0 === IF || null === (KF = IF.dispose) || void 0 === KF || KF.call(IF), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((FF => {
          FF.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (sF = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === sF || sF.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((FF => clearTimeout(FF))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var FF, cF;
        null === (FF = this._surveyManager) || void 0 === FF || null === (cF = FF.clearInMemoryInProgressSurveyState) || void 0 === cF || cF.call(FF);
        try {
          var IF;
          null === (IF = this._surveyEventReceiver) || void 0 === IF || IF.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const FF = [];
          for (let cF = 0; cF < localStorage.length; cF++) {
            const IF = localStorage.key(cF);
            ((null == IF ? void 0 : IF.startsWith("seenSurvey_")) || (null == IF ? void 0 : IF.startsWith("inProgressSurvey_"))) && FF.push(IF)
          }
          FF.forEach((FF => localStorage.removeItem(FF)))
        } catch (FF) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const FF = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void zG.info("Already initializing surveys, skipping...");
        if (FF.disableSurveys) return void zG.info(Ck);
        if (FF.cookielessMode && this._configSource.isOptedOut()) return void zG.info("Not loading surveys in cookieless mode without consent.");
        const cF = this._configSource.getExtensions();
        if (!cF) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (fI(this._isSurveysEnabled) && !FF.advancedEnableSurveys) return;
        const IF = this._isSurveysEnabled || FF.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const FF = cF.generateSurveys;
          if (FF) return this._completeSurveyInitialization(FF, IF), void(this._isInitializingSurveys = !1);
          const KF = cF.loadExternalDependency;
          if (!KF) return this._handleSurveyLoadError(Oc), void(this._isInitializingSurveys = !1);
          KF((FF => {
            try {
              if (this._disposed) return;
              const cF = this._configSource.getExtensions();
              FF || !(null == cF ? void 0 : cF.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", FF) : this._completeSurveyInitialization(cF.generateSurveys, IF)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (FF) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", FF), FF
        }
      }
      _completeSurveyInitialization(FF, cF) {
        var IF, KF;
        if (this._disposed) return;
        this._surveyManager = FF(cF), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const sF = null === (IF = null !== (KF = this._client) && void 0 !== KF ? KF : this._initialClientState) || void 0 === IF ? void 0 : IF.kv.get(uc);
        sF && this._registerEventOrActionBasedSurveys(sF), zG.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(FF, cF) {
        this._surveyInitializationFailed = !0, zG.error(FF, cF), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: FF
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: FF
        })
      }
      onSurveysLoaded(FF) {
        return this._surveyCallbacks.push(FF), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((cF => cF !== FF))
        }
      }
      getSurveys(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var IF;
        const KF = null !== (IF = this._client) && void 0 !== IF ? IF : this._initialClientState;
        if (!KF || this._disposed) return;
        if (this._config.disableSurveys) return zG.info(Ck), FF([]);
        const sF = KF.kv.get(uc);
        if (sF && !cF) return FF(sF, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((cF => {
          let {
            surveys: IF,
            context: KF
          } = cF;
          this._disposed || FF(IF, KF)
        })).catch((FF => zG.error("Error in survey callback", FF)));
        const AF = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: KF.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((FF => {
          try {
            return this._handleSurveyResponse(KF, FF)
          } catch (FF) {
            return zG.error("Error processing surveys response", FF), this._handleSurveyResponse(KF, {
              statusCode: 0,
              error: FF
            })
          }
        }), (FF => this._handleSurveyResponse(KF, {
          statusCode: 0,
          error: FF
        })));
        this._getSurveysInFlightPromise = AF;
        const uF = () => {
          this._getSurveysInFlightPromise === AF && (this._getSurveysInFlightPromise = null)
        };
        AF.then((cF => {
          uF(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(cF.context), FF(cF.surveys, cF.context))
        }), uF).catch((FF => zG.error("Error in survey callback", FF)))
      }
      _sendSurveysRequest(FF, cF) {
        const IF = this._client;
        return IF ? IF.sendRequest(FF, cF) : new Promise((FF => FF({
          statusCode: 0,
          error: new Error(Lk)
        })))
      }
      _handleSurveyResponse(FF, cF) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Lk
          }
        };
        const IF = cF.statusCode;
        if (200 !== IF || !cF.json) {
          const FF = `Surveys API could not be loaded, status: ${IF}`;
          return 0 !== IF ? zG.error(FF) : cF.error || zG.warn(FF), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: FF
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const KF = cF.json.surveys || [];
        return FF.kv.set({
          [uc]: KF,
          [ic]: Date.now()
        }), this._registerEventOrActionBasedSurveys(KF), {
          surveys: KF,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(FF) {
        var cF;
        const IF = FF.filter((FF => function(FF) {
          return !(!FF.start_date || FF.end_date)
        }(FF) && (sG(FF) || function(FF) {
          var cF;
          return !!(null === (cF = FF.conditions) || void 0 === cF || null === (cF = cF.actions) || void 0 === cF || null === (cF = cF.values) || void 0 === cF ? void 0 : cF.length)
        }(FF))));
        null === (cF = this._surveyEventReceiver) || void 0 === cF || cF.replace(IF)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var FF, cF;
        const IF = null === (FF = null !== (cF = this._client) && void 0 !== cF ? cF : this._initialClientState) || void 0 === FF ? void 0 : FF.kv.get(ic);
        return CI(IF) && Date.now() - IF > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return CI(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(FF, cF) {
        var IF;
        const KF = {
          id: FF,
          current_iteration: null !== (IF = null == cF ? void 0 : cF.iteration) && void 0 !== IF ? IF : null
        };
        BG(KF);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (FF) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(FF) {
        for (const cF of this._surveyCallbacks) try {
          if (!FF.isLoaded) return cF([], FF);
          this.getSurveys(cF)
        } catch (FF) {
          zG.error("Error in survey callback", FF)
        }
      }
      getActiveMatchingSurveys(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!LI(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(FF, cF);
        zG.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(FF) {
        var cF, IF;
        if (this._disposed) return () => {};
        const KF = {
          callback: FF,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(KF), this._startActiveMatchingSurveyConditions();
        const sF = null === (cF = null !== (IF = this._client) && void 0 !== IF ? IF : this._initialClientState) || void 0 === cF ? void 0 : cF.kv.get(uc);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !sF && !LI(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(KF, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(KF), () => {
          var FF;
          KF.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((FF => FF !== KF)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (FF = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === FF || FF.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var FF, cF, IF;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (FF = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== FF || (this._activeMatchingSurveyConditionsUnsubscribe = null === (cF = (IF = this._configSource).onMatchingConditionsChanged) || void 0 === cF ? void 0 : cF.call(IF, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(FF, cF) {
        if (this._disposed || !FF.active) return;
        const IF = ++FF.revision,
          KF = KF => {
            if (!this._disposed && FF.active && IF === FF.revision) try {
              const IF = null != cF ? cF : {
                  isLoaded: !0
                },
                sF = JSON.stringify([KF, IF]);
              if (sF === FF.lastResult) return;
              FF.lastResult = sF, FF.callback(KF, IF)
            } catch (FF) {
              zG.error("Error in active matching surveys callback", FF)
            }
          };
        try {
          cF && !cF.isLoaded ? KF([]) : this.getActiveMatchingSurveys(KF)
        } catch (FF) {
          zG.error("Error in active matching surveys callback", FF)
        }
      }
      _getSurveyById(FF) {
        let cF = null;
        return this.getSurveys((IF => {
          var KF;
          cF = null !== (KF = IF.find((cF => cF.id === FF))) && void 0 !== KF ? KF : null
        })), cF
      }
      _checkSurveyEligibility(FF) {
        if (LI(this._surveyManager)) return {
          eligible: !1,
          reason: Lk
        };
        const cF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        return cF ? this._surveyManager.checkSurveyEligibility(cF) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(FF) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (LI(this._surveyManager)) return {
          eligible: !1,
          reason: Lk
        };
        const cF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        return cF ? this._surveyManager.checkSurveyRenderability(cF) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(FF) {
        if (LI(this._surveyManager)) return zG.warn("init was not called"), {
          visible: !1,
          disabledReason: Lk
        };
        const cF = this._checkSurveyRenderability(FF);
        return {
          visible: cF.eligible,
          disabledReason: cF.reason
        }
      }
      canRenderSurveyAsync(FF, cF) {
        return LI(this._surveyManager) ? (zG.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Lk
        })) : new Promise((IF => {
          this.getSurveys((cF => {
            var KF;
            const sF = null !== (KF = cF.find((cF => cF.id === FF))) && void 0 !== KF ? KF : null;
            if (sF) {
              const FF = this._checkSurveyRenderability(sF);
              IF({
                visible: FF.eligible,
                disabledReason: FF.reason
              })
            } else IF({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), cF)
        }))
      }
      renderSurvey(FF, cF, IF) {
        var KF;
        if (!this._configSource.isCapturing()) return;
        if (LI(this._surveyManager)) return void zG.warn("init was not called");
        const sF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        if (!(null == sF ? void 0 : sF.id)) return void zG.warn("Survey not found");
        if (!JG.includes(sF.type)) return void zG.warn(`Surveys of type ${sF.type} cannot be rendered in the app`);
        const AF = null == vc ? void 0 : vc.querySelector(cF);
        if (AF) {
          if (null === (KF = sF.appearance) || void 0 === KF ? void 0 : KF.surveyPopupDelaySeconds) {
            zG.info(`Rendering survey ${sF.id} with delay of ${sF.appearance.surveyPopupDelaySeconds} seconds`);
            const FF = setTimeout((() => {
              var cF, KF;
              this._renderTimeouts.delete(FF), !this._disposed && this._configSource.isCapturing() && (zG.info(`Rendering survey ${sF.id} with delay of ${null===(cF=sF.appearance)||void 0===cF?void 0:cF.surveyPopupDelaySeconds} seconds`), null === (KF = this._surveyManager) || void 0 === KF || KF.renderSurvey(sF, AF, IF), zG.info(`Survey ${sF.id} rendered`))
            }), 1e3 * sF.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(FF)
          }
          this._surveyManager.renderSurvey(sF, AF, IF)
        } else zG.warn("Survey element not found")
      }
      displaySurvey(FF, cF) {
        var IF;
        if (!this._configSource.isCapturing()) return;
        if (LI(this._surveyManager)) return void zG.warn("init was not called");
        const KF = this._getSurveyById(FF);
        if (!KF) return void zG.warn("Survey not found");
        let sF = KF;
        if ((null === (IF = KF.appearance) || void 0 === IF ? void 0 : IF.surveyPopupDelaySeconds) && cF.ignoreDelay && (sF = Vs(Vs({}, KF), {}, {
            appearance: Vs(Vs({}, KF.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), cF.displayType !== qo && cF.initialResponses && zG.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === cF.ignoreConditions) {
          const FF = this._checkSurveyEligibility(KF);
          if (!FF.eligible) return void zG.warn("Survey is not eligible to be displayed: ", FF.reason)
        }
        cF.displayType !== Po ? this._surveyManager.handlePopoverSurvey(sF, cF) : this.renderSurvey(sF, cF.selector, cF.properties)
      }
      cancelPendingSurvey(FF) {
        LI(this._surveyManager) ? zG.warn("init was not called") : this._surveyManager.cancelSurvey(FF)
      }
      handlePageUnload() {
        var FF, cF;
        null === (FF = this._surveyManager) || void 0 === FF || null === (cF = FF.handlePageUnload) || void 0 === cF || cF.call(FF)
      }
    };

    function ak(FF, cF, IF) {
      if (LI(FF)) return !1;
      switch (IF) {
        case "exact":
          return FF === cF;
        case "contains": {
          const IF = cF.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(IF, "i").test(FF)
        }
        case "regex":
          try {
            return new RegExp(cF).test(FF)
          } catch (FF) {
            return !1
          }
        default:
          return !1
      }
    }
    var qk = class {
        constructor(FF) {
          this._instance = FF, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new gr, this._checkStep = (FF, cF) => this._checkStepEvent(FF, cF) && this._checkStepUrl(FF, cF) && this._checkStepElement(FF, cF) && this._checkStepProperties(FF, cF), this._checkStepEvent = (FF, cF) => !(null == cF ? void 0 : cF.event) || (null == FF ? void 0 : FF.event) === (null == cF ? void 0 : cF.event)
        }
        init() {
          var FF, cF;
          fI(null === (FF = this._instance) || void 0 === FF ? void 0 : FF._addCaptureHook) || (this._captureHookUnsubscribe = null === (cF = this._instance) || void 0 === cF ? void 0 : cF._addCaptureHook(((FF, cF) => {
            this.on(FF, cF)
          })))
        }
        dispose() {
          var FF, cF;
          null === (FF = this._captureHookUnsubscribe) || void 0 === FF || FF.call(this), this._captureHookUnsubscribe = void 0, null === (cF = this._instance) || void 0 === cF || null === (cF = cF.autocapture) || void 0 === cF || cF.setElementSelectors(new Set, this), this._debugEventEmitter = new gr
        }
        register(FF) {
          var cF, IF;
          if (!fI(null === (cF = this._instance) || void 0 === cF ? void 0 : cF._addCaptureHook) && (FF.forEach((FF => {
              var cF;
              this._actionRegistry.add(FF), null === (cF = FF.steps) || void 0 === cF || cF.forEach((FF => {
                this._actionEvents.add((null == FF ? void 0 : FF.event) || "")
              }))
            })), null === (IF = this._instance) || void 0 === IF ? void 0 : IF.autocapture)) {
            const FF = new Set;
            this._actionRegistry.forEach((cF => {
              var IF;
              null === (IF = cF.steps) || void 0 === IF || IF.forEach((cF => {
                (null == cF ? void 0 : cF.selector) && FF.add(cF.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(FF, this)
          }
        }
        replace(FF) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(FF)
        }
        on(FF, cF) {
          null != cF && 0 != FF.length && (this._actionEvents.has(FF) || this._actionEvents.has(cF.event)) && this._actionRegistry.forEach((FF => {
            this._checkAction(cF, FF) && this._debugEventEmitter.emit("actionCaptured", FF.name)
          }))
        }
        _addActionHook(FF) {
          this.onAction("actionCaptured", (cF => FF(cF)))
        }
        _checkAction(FF, cF) {
          if (null == (null == cF ? void 0 : cF.steps)) return !1;
          for (const IF of cF.steps)
            if (this._checkStep(FF, IF)) return !0;
          return !1
        }
        onAction(FF, cF) {
          return this._debugEventEmitter.on(FF, cF)
        }
        _checkStepUrl(FF, cF) {
          if (null == cF ? void 0 : cF.url) {
            var IF;
            const KF = null == FF || null === (IF = FF.properties) || void 0 === IF ? void 0 : IF.$current_url;
            if (!KF || "string" != typeof KF) return !1;
            if (!ak(KF, cF.url, cF.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(FF, cF) {
          return !!this._checkStepHref(FF, cF) && !!this._checkStepText(FF, cF) && !!this._checkStepSelector(FF, cF)
        }
        _checkStepHref(FF, cF) {
          var IF;
          if (!(null == cF ? void 0 : cF.href)) return !0;
          const KF = this._getElementsList(FF);
          if (KF.length > 0) return KF.some((FF => ak(FF.href, cF.href, cF.href_matching || "exact")));
          const sF = (null == FF || null === (IF = FF.properties) || void 0 === IF ? void 0 : IF.$elements_chain) || "";
          return !!sF && ak(function(FF) {
            const cF = FF.match(/(?::|")href="(.*?)"/);
            return cF ? cF[1] : ""
          }(sF), cF.href, cF.href_matching || "exact")
        }
        _checkStepText(FF, cF) {
          var IF;
          if (!(null == cF ? void 0 : cF.text)) return !0;
          const KF = this._getElementsList(FF);
          if (KF.length > 0) return KF.some((FF => ak(FF.text, cF.text, cF.text_matching || "exact") || ak(FF.$el_text, cF.text, cF.text_matching || "exact")));
          const sF = (null == FF || null === (IF = FF.properties) || void 0 === IF ? void 0 : IF.$elements_chain) || "";
          return !!sF && (AF = function(FF) {
            const cF = [],
              IF = /(?::|")text="(.*?)"/g;
            let KF;
            for (; !LI(KF = IF.exec(FF));) cF.includes(KF[1]) || cF.push(KF[1]);
            return cF
          }(sF), uF = cF.text, iF = cF.text_matching || "exact", AF.some((FF => ak(FF, uF, iF))));
          var AF, uF, iF
        }
        _checkStepSelector(FF, cF) {
          var IF, KF;
          if (!(null == cF ? void 0 : cF.selector)) return !0;
          const sF = null == FF || null === (IF = FF.properties) || void 0 === IF ? void 0 : IF.$element_selectors;
          if (null == sF ? void 0 : sF.includes(cF.selector)) return !0;
          const AF = (null == FF || null === (KF = FF.properties) || void 0 === KF ? void 0 : KF.$elements_chain) || "";
          if (cF.selector_regex && AF) try {
            return new RegExp(cF.selector_regex).test(AF)
          } catch (FF) {
            return !1
          }
          return !1
        }
        _getElementsList(FF) {
          var cF;
          return null == (null == FF || null === (cF = FF.properties) || void 0 === cF ? void 0 : cF.$elements) ? [] : null == FF ? void 0 : FF.properties.$elements
        }
        _checkStepProperties(FF, cF) {
          return !(null == cF ? void 0 : cF.properties) || 0 === cF.properties.length || bG(cF.properties.reduce(((FF, cF) => {
            const IF = VI(cF.value) ? cF.value.map(String) : null != cF.value ? [String(cF.value)] : [];
            return FF[cF.key] = {
              values: IF,
              operator: cF.operator || "exact"
            }, FF
          }), {}), null == FF ? void 0 : FF.properties)
        }
      },
      Pk = class {
        constructor(FF, cF) {
          var IF, KF;
          this._pendingActivatedItems = [], this._instance = FF, this._onActivationChanged = cF, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (IF = this._instance) || void 0 === IF || null === (KF = IF.onSessionId) || void 0 === KF ? void 0 : KF.call(IF, (FF => this._onSessionIdChanged(FF)))
        }
        _shouldPersistArmedActivation(FF) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(FF) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(FF, cF) {
          return !!FF && bG(FF.propertyFilters, null == cF ? void 0 : cF.properties)
        }
        _buildEventToItemMap(FF, cF) {
          const IF = new Map;
          return FF.forEach((FF => {
            var KF;
            null === (KF = FF.conditions) || void 0 === KF || null === (KF = KF[cF]) || void 0 === KF || null === (KF = KF.values) || void 0 === KF || KF.forEach((cF => {
              if (null == cF ? void 0 : cF.name) {
                const KF = IF.get(cF.name) || [];
                KF.push(FF.id), IF.set(cF.name, KF)
              }
            }))
          })), IF
        }
        _getMatchingItems(FF, cF, IF) {
          const KF = (IF === to ? this._eventToItems : this._cancelEventToItems).get(FF);
          let sF = [];
          return this._getItems((FF => {
            sF = FF.filter((FF => null == KF ? void 0 : KF.includes(FF.id)))
          })), sF.filter((KF => {
            var sF;
            const AF = null === (sF = KF.conditions) || void 0 === sF || null === (sF = sF[IF]) || void 0 === sF || null === (sF = sF.values) || void 0 === sF ? void 0 : sF.find((cF => cF.name === FF));
            return this._doesEventMatchFilter(AF, cF)
          }))
        }
        register(FF) {
          this._register(FF, !1)
        }
        replace(FF) {
          this._register(FF, !0)
        }
        _register(FF, cF) {
          var IF;
          fI(null === (IF = this._instance) || void 0 === IF ? void 0 : IF._addCaptureHook) || (this._setupEventBasedItems(FF, cF), this._setupActionBasedItems(FF, cF))
        }
        _setupActionBasedItems(FF, cF) {
          const IF = FF.filter((FF => {
            var cF;
            return null === (cF = FF.conditions) || void 0 === cF || null === (cF = cF.actions) || void 0 === cF || null === (cF = cF.values) || void 0 === cF ? void 0 : cF.length
          }));
          var KF;
          if (cF && this._actionToItems.clear(), 0 === IF.length) return void(cF && (null === (KF = this._actionMatcher) || void 0 === KF || KF.replace([])));
          this._actionMatcher || (this._actionMatcher = new qk(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((FF => this.onAction(FF))));
          const sF = [];
          IF.forEach((FF => {
            var cF;
            null === (cF = FF.conditions) || void 0 === cF || null === (cF = cF.actions) || void 0 === cF || cF.values.forEach((cF => {
              if (sF.push(cF), cF.name) {
                var IF;
                const KF = null !== (IF = this._actionToItems.get(cF.name)) && void 0 !== IF ? IF : [];
                KF.includes(FF.id) || KF.push(FF.id), this._actionToItems.set(cF.name, KF)
              }
            }))
          })), cF ? this._actionMatcher.replace(sF) : this._actionMatcher.register(sF)
        }
        _mergeItemMaps(FF, cF) {
          cF.forEach(((cF, IF) => {
            var KF;
            const sF = null !== (KF = FF.get(IF)) && void 0 !== KF ? KF : [];
            cF.forEach((FF => {
              sF.includes(FF) || sF.push(FF)
            })), FF.set(IF, sF)
          }))
        }
        _setupEventBasedItems(FF, cF) {
          var IF, KF;
          const sF = FF.filter((FF => {
              var cF, IF;
              return (null === (cF = FF.conditions) || void 0 === cF ? void 0 : cF.events) && (null === (IF = FF.conditions) || void 0 === IF || null === (IF = IF.events) || void 0 === IF || null === (IF = IF.values) || void 0 === IF ? void 0 : IF.length) > 0
            })),
            AF = FF.filter((FF => {
              var cF, IF;
              return (null === (cF = FF.conditions) || void 0 === cF ? void 0 : cF.cancelEvents) && (null === (IF = FF.conditions) || void 0 === IF || null === (IF = IF.cancelEvents) || void 0 === IF || null === (IF = IF.values) || void 0 === IF ? void 0 : IF.length) > 0
            })),
            uF = this._buildEventToItemMap(FF, to),
            iF = this._buildEventToItemMap(FF, Ro);
          cF ? (this._eventToItems = uF, this._cancelEventToItems = iF) : (this._mergeItemMaps(this._eventToItems, uF), this._mergeItemMaps(this._cancelEventToItems, iF)), (0 !== sF.length || 0 !== AF.length || FF.some((FF => {
            var cF;
            return null === (cF = FF.conditions) || void 0 === cF || null === (cF = cF.actions) || void 0 === cF || null === (cF = cF.values) || void 0 === cF ? void 0 : cF.length
          }))) && (null !== (IF = this._captureHookUnsubscribe) && void 0 !== IF || (this._captureHookUnsubscribe = null === (KF = this._instance) || void 0 === KF ? void 0 : KF._addCaptureHook(((FF, cF) => {
            this.onEvent(FF, cF)
          }))))
        }
        onEvent(FF, cF) {
          var IF, KF;
          const sF = this._getLogger(),
            AF = (null == cF || null === (IF = cF.properties) || void 0 === IF ? void 0 : IF.$survey_id) || (null == cF || null === (KF = cF.properties) || void 0 === KF ? void 0 : KF.$product_tour_id);
          if (AF && this.getActivatedIds().includes(AF)) {
            const IF = this._activationOutcome(FF, AF, cF);
            if ("consume" === IF) return sF.info("event consumed activated item, removing it", {
              event: FF,
              itemId: AF
            }), void this._deactivateItems([AF]);
            if ("persist" === IF) return sF.info("shown item promoted to persisted activation", {
              event: FF,
              itemId: AF
            }), this._persistActivation(AF), void this._clearActivationTimestamps([AF])
          }
          if (this._cancelEventToItems.has(FF)) {
            const IF = this._getMatchingItems(FF, cF, Ro);
            IF.length > 0 && (sF.info("cancel event matched, cancelling items", {
              event: FF,
              itemsToCancel: IF.map((FF => FF.id))
            }), this._deactivateItems(IF.map((FF => FF.id))), IF.forEach((FF => this._cancelPendingItem(FF.id))))
          }
          if (!this._eventToItems.has(FF)) return;
          sF.info("event name matched", {
            event: FF,
            eventPayload: cF,
            items: this._eventToItems.get(FF)
          });
          const uF = this._getMatchingItems(FF, cF, to);
          this._activateItems(uF.map((FF => FF.id)))
        }
        onAction(FF) {
          this._actionToItems.has(FF) && this._activateItems(this._actionToItems.get(FF) || [])
        }
        _activateItems(FF) {
          var cF, IF;
          if (0 === FF.length) return;
          const KF = !!(null === (cF = this._instance) || void 0 === cF || null === (IF = cF.get_session_id) || void 0 === IF ? void 0 : IF.call(cF)),
            sF = [];
          for (const AF of FF) KF && this._shouldPersistArmedActivation(AF) ? this._persistActivation(AF) && this._recordActivationTimestamp(AF) : sF.push(AF);
          sF.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...sF])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(FF) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((cF => cF !== FF));
          const cF = this._getPersistedActivatedIds();
          return !cF.includes(FF) && (this._setActivatedItems([...cF, FF]), this._stampActivationSession(), !0)
        }
        _deactivateItems(FF) {
          const cF = new Set(FF);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((FF => !cF.has(FF)));
          const IF = this._getRawPersistedActivatedIds(),
            KF = IF.filter((FF => !cF.has(FF)));
          KF.length !== IF.length && (this._setActivatedItems(KF), 0 === KF.length && this._clearActivationSession()), this._clearActivationTimestamps(FF), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var FF;
            null === (FF = this._onActivationChanged) || void 0 === FF || FF.call(this)
          } catch (FF) {
            this._getLogger().error("Error while handling activated items change", FF)
          }
        }
        _getRawActivationTimestamps() {
          var FF;
          const cF = this._getActivationTimestampsKey();
          if (!cF) return {};
          const IF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[cF];
          return IF && "object" == typeof IF ? IF : {}
        }
        _recordActivationTimestamp(FF) {
          if (!this._getActivationTimestampsKey()) return;
          const cF = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Vs(Vs({}, cF), {}, {
            [FF]: Date.now()
          }))
        }
        _clearActivationTimestamps(FF) {
          if (!this._getActivationTimestampsKey()) return;
          const cF = this._getRawActivationTimestamps(),
            IF = {};
          let KF = !1;
          for (const [sF, AF] of Object.entries(cF)) FF.includes(sF) ? KF = !0 : IF[sF] = AF;
          KF && (pI(IF) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(IF))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(FF) {
          if (!this._getPersistedActivatedIds().includes(FF)) return;
          const cF = this._getRawActivationTimestamps()[FF];
          return CI(cF) ? cF : void 0
        }
        _getRawPersistedActivatedIds() {
          var FF;
          const cF = this._getActivatedKey();
          return (null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[cF]) || []
        }
        _getPersistedActivatedIds() {
          var FF, cF, IF;
          const KF = this._getRawPersistedActivatedIds();
          if (0 === KF.length) return [];
          const sF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[this._getActivatedSessionKey()],
            AF = null === (cF = this._instance) || void 0 === cF || null === (IF = cF.get_session_id) || void 0 === IF ? void 0 : IF.call(cF);
          return AF && sF === AF ? KF : []
        }
        _stampActivationSession() {
          var FF, cF;
          const IF = null === (FF = this._instance) || void 0 === FF || null === (cF = FF.get_session_id) || void 0 === cF ? void 0 : cF.call(FF);
          IF && this._setActivatedSession(IF)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(FF) {
          var cF;
          const IF = null === (cF = this._instance) || void 0 === cF || null === (cF = cF.persistence) || void 0 === cF ? void 0 : cF.props[this._getActivatedSessionKey()];
          if (IF && IF !== FF) {
            const FF = this._getRawPersistedActivatedIds(),
              cF = this._getRawActivationTimestamps();
            FF.length > 0 && (this._setActivatedItems([]), FF.filter((FF => CI(cF[FF]))).forEach((FF => this._cancelPendingItem(FF)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), FF.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((FF => !this._isItemPermanentlyIneligible(FF)))
        }
        dispose() {
          var FF, cF, IF;
          null === (FF = this._sessionIdUnsubscribe) || void 0 === FF || FF.call(this), this._sessionIdUnsubscribe = void 0, null === (cF = this._captureHookUnsubscribe) || void 0 === cF || cF.call(this), this._captureHookUnsubscribe = void 0, null === (IF = this._actionMatcher) || void 0 === IF || IF.dispose(), this._actionMatcher = void 0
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
      Tk = class extends Pk {
        constructor(FF, cF) {
          super(FF, cF)
        }
        _getActivatedKey() {
          return bc
        }
        _getActivatedSessionKey() {
          return oc
        }
        _getActivationTimestampsKey() {
          return rc
        }
        _writeActivationTimestamps(FF) {
          var cF;
          null === (cF = this._instance) || void 0 === cF || null === (cF = cF.persistence) || void 0 === cF || cF.register({
            $surveys_activated_timestamps: FF
          })
        }
        _clearActivationTimestampsStore() {
          var FF;
          null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF || FF.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(FF) {
          var cF;
          let IF;
          this._getItems((cF => {
            IF = cF.find((cF => cF.id === FF))
          }));
          const KF = null == IF || null === (cF = IF.appearance) || void 0 === cF ? void 0 : cF.surveyPopupDelaySeconds;
          return CI(KF) && KF > 0
        }
        _getShownEventName() {
          return eo
        }
        _getItems(FF) {
          var cF;
          null === (cF = this._instance) || void 0 === cF || cF.getSurveys(FF)
        }
        _cancelPendingItem(FF) {
          var cF;
          null === (cF = this._instance) || void 0 === cF || cF.cancelPendingSurvey(FF)
        }
        _getLogger() {
          return zG
        }
        _setActivatedItems(FF) {
          var cF;
          null === (cF = this._instance) || void 0 === cF || null === (cF = cF.persistence) || void 0 === cF || cF.register({
            $surveys_activated: FF
          })
        }
        _setActivatedSession(FF) {
          var cF;
          null === (cF = this._instance) || void 0 === cF || null === (cF = cF.persistence) || void 0 === cF || cF.register({
            $surveys_activated_session: FF
          })
        }
        _clearActivatedSession() {
          var FF;
          null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF || FF.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(FF, cF, IF) {
          var KF;
          if (FF === Lo && !1 === (null == IF || null === (KF = IF.properties) || void 0 === KF ? void 0 : KF.$survey_completed)) return "ignore";
          let sF;
          return this._getItems((FF => {
            sF = FF.find((FF => FF.id === cF))
          })), !sF || function(FF) {
            var cF;
            return sG(FF) && !!(null === (cF = FF.conditions) || void 0 === cF || null === (cF = cF.events) || void 0 === cF ? void 0 : cF.repeatedActivation) || "always" === FF.schedule
          }(sF) ? FF === eo ? "consume" : "ignore" : FF === eo ? "persist" : FF === Do || FF === Lo ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      dk = class {
        constructor(FF) {
          this._instance = FF
        }
        initialize() {}
        get(FF) {
          if ("string" == typeof FF) return this._instance.get_property(FF);
          const cF = {};
          for (const IF of FF) {
            const FF = this._instance.get_property(IF);
            fI(FF) || (cF[IF] = FF)
          }
          return cF
        }
        set(FF, cF) {
          this._instance.register("string" == typeof FF ? {
            [FF]: cF
          } : FF)
        }
        remove(FF) {
          "string" != typeof FF ? FF.forEach((FF => this._instance.unregister(FF))) : this._instance.unregister(FF)
        }
      },
      Xk = class {
        constructor(FF) {
          this._instance = FF
        }
        get() {
          const FF = this._instance.config;
          return {
            disableSurveys: FF.disable_surveys,
            cookielessMode: !!FF.cookieless_mode,
            advancedEnableSurveys: FF.advanced_enable_surveys,
            requestTimeoutMs: FF.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const FF = null == iI ? void 0 : iI.__PosthogExtensions__;
          if (!FF) return;
          const {
            generateSurveys: cF,
            loadExternalDependency: IF
          } = FF;
          return {
            generateSurveys: cF ? FF => cF(this._instance, FF) : void 0,
            loadExternalDependency: IF ? FF => IF(this._instance, "surveys", FF) : void 0
          }
        }
        createEventReceiver(FF) {
          return new Tk(this._instance, FF)
        }
        onMatchingConditionsChanged(FF) {
          const cF = this._instance._addCaptureHook((cF => {
              "$pageview" !== cF && cF !== eo && cF !== Do && cF !== Lo || FF()
            })),
            IF = () => FF();
          Eu(Ec, "PHSurveyShown", IF);
          let KF = !1;
          const sF = this._instance.onFeatureFlags((() => {
            KF && FF()
          }));
          return KF = !0, () => {
            KF = !1, cF(), sF(), null == Ec || Ec.removeEventListener("PHSurveyShown", IF)
          }
        }
      };
    const yk = (null == Ec ? void 0 : Ec.location) ? nb(Ec.location.hash, "__posthog") || nb(location.hash, "state") : null,
      lk = "_postHogToolbarParams",
      Hk = Hu("[Toolbar]"),
      Ok = Hu("[FeatureFlags]"),
      Uk = Hu("[FeatureFlags]", {
        debugEnabled: !0
      }),
      hk = "\" failed. Feature flags didn't load in time.",
      mk = [502, 504],
      nk = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Zk = "connection_error",
      jk = FF => {
        const cF = {};
        for (let IF = 0; FF.length > IF; IF++) cF[FF[IF]] = !0;
        return cF
      },
      Nk = FF => {
        const cF = {};
        for (const [IF, KF] of mu(FF || {})) KF && (cF[IF] = KF);
        return cF
      };
    var wk = class {
      constructor(FF) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Ok, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const FF = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, FF && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var FF, cF;
          const IF = this._refreshIntervalMs,
            KF = null !== (FF = this._dueRefreshIntervalMs) && void 0 !== FF ? FF : IF;
          fI(IF) || fI(KF) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (cF = this._lastRefreshAt) && void 0 !== cF ? cF : 0) < KF || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? IF : Math.min(2 * KF, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var FF;
          "visible" === (null === (FF = this._document) || void 0 === FF ? void 0 : FF.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = FF
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(FF) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (FF) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = FF, this._logger = FF.logger.createLogger("[FeatureFlags]"), Dk(FF.kv.initialize(), (() => {
          this._initializingClient === FF && (this._initializingClient = void 0, this._client = FF, this._finishSetup(FF))
        }))
      }
      _finishSetup(FF) {
        var cF;
        if (this._client === FF) return this._window && Eu(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = FF.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (cF = this._crossTabPersistence) || void 0 === cF ? void 0 : cF.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var FF;
        const cF = this._config.refreshIntervalMs,
          IF = !this._config.remoteRequestsDisabled && this._document && !fI(cF) && cF > 0 ? cF : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = IF), IF !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), fI(IF) || (this._refreshIntervalMs = IF, this._dueRefreshIntervalMs = IF, this._scheduleNextRefresh(), (null === (FF = this._document) || void 0 === FF ? void 0 : FF.addEventListener) && (Eu(this._document, RF, this._onVisibilityChange), Ou(nk, (FF => {
          Eu(this._document, FF, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        fI(this._refreshIntervalMs) || (fI(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var FF, cF;
        fI(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (FF = this._document) || void 0 === FF || null === (cF = FF.removeEventListener) || void 0 === cF || cF.call(FF, "visibilitychange", this._onVisibilityChange), Ou(nk, (FF => {
          var cF, IF;
          null === (cF = this._document) || void 0 === cF || null === (IF = cF.removeEventListener) || void 0 === IF || IF.call(cF, FF, this._onUserInteraction, {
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
        var FF, cF, IF;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "NF"), this._settleReloads(this._activeReloads, "NF"), this._client && (this._clearDebouncer(), null === (FF = this._dynamicProperties) || void 0 === FF || FF.dispose(), this._dynamicProperties = void 0, null === (cF = this._crossTabPersistenceUnsubscribe) || void 0 === cF || cF.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (IF = this._window) || void 0 === IF || IF.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(FF) {
        var cF;
        return this._bootstrapState && FF in this._bootstrapState ? this._bootstrapState[FF] : null === (cF = this._client) || void 0 === cF ? void 0 : cF.kv.get(FF)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var FF;
        return !fI(null === (FF = this._client) || void 0 === FF ? void 0 : FF.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(FF) {
        this._persist((() => {
          var cF;
          return null === (cF = this._client) || void 0 === cF ? void 0 : cF.kv.set(FF)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(FF, cF, IF) {
        if (!this._crossTabPersistence || !FF.$enabled_feature_flags) return;
        const KF = this._prop("$enabled_feature_flags") || {},
          sF = FF.$enabled_feature_flags || {},
          AF = cF.flags || cF.featureFlags,
          uF = cF.flags ? Object.entries(cF.flags).filter((FF => {
            let [, cF] = FF;
            return !(null == cF ? void 0 : cF.failed)
          })).map((FF => {
            let [cF] = FF;
            return cF
          })) : [],
          oF = !!cF.errorsWhileComputingFlags && !!cF.flags,
          YF = oF ? uF : IF && !VI(AF) ? Object.keys(AF || {}) : Array.from(new Set([...Object.keys(KF), ...Object.keys(sF)])),
          zF = this._prop("$feature_flag_payloads") || {},
          BF = FF.$feature_flag_payloads || {},
          JF = oF || IF ? YF : Array.from(new Set([...Object.keys(zF), ...Object.keys(BF)])),
          VF = !oF && !IF,
          tF = !!VF || YF,
          RF = !!VF || JF,
          pF = {
            [iF]: tF,
            [QF]: tF,
            [SF]: RF
          };
        FF.$feature_flag_details && (pF[bF] = tF);
        for (const iF of [GF, rF, kF]) fI(FF[iF]) || (pF[iF] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(pF)
      }
      _remove(FF) {
        this._persist((() => {
          var cF;
          return null === (cF = this._client) || void 0 === cF ? void 0 : cF.kv.remove(FF)
        }))
      }
      _persist(FF) {
        try {
          FF()
        } catch (FF) {
          this._logger.error("Failed to update feature flag persistence", FF)
        }
      }
      _rebuildEventProperties() {
        const FF = {};
        for (const KF of [iF, SF, GF, VF]) {
          const cF = this._prop(KF);
          fI(cF) || (FF[KF] = cF)
        }
        this._baseEventProperties = FF;
        const cF = Vs({}, FF),
          IF = this._prop(QF);
        if (IF)
          for (const [KF, sF] of Object.entries(IF)) cF[`$feature/${KF}`] = sF;
        this._eventPropertiesWithFlagValues = cF
      }
      _isCacheStale() {
        const FF = this._config.cacheTtlMs;
        if (!FF || 0 >= FF) return !1;
        const cF = this._prop(rF);
        return "number" != typeof cF || Date.now() - cF > FF
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const FF = this._config.evaluationContexts;
        return (null == FF ? void 0 : FF.length) ? FF.filter((FF => {
          const cF = FF && "string" == typeof FF && FF.trim().length > 0;
          return cF || this._logger.error("Invalid evaluation context found:", FF, "Expected non-empty string"), cF
        })) : []
      }
      _getValidFlagKeys() {
        const FF = this._config.flagKeys;
        if (!fI(FF)) return FF.filter((FF => {
          const cF = FF && "string" == typeof FF && FF.trim().length > 0;
          return cF || this._logger.error("Invalid flag key found:", FF, "Expected non-empty string"), cF
        }))
      }
      initialize() {
        var FF, cF;
        const IF = this._config,
          KF = null !== (FF = null === (cF = IF.bootstrap) || void 0 === cF ? void 0 : cF.featureFlags) && void 0 !== FF ? FF : {};
        if (Object.keys(KF).length) {
          var sF, AF;
          const FF = null !== (sF = null === (AF = IF.bootstrap) || void 0 === AF ? void 0 : AF.featureFlagPayloads) && void 0 !== sF ? sF : {},
            cF = Object.keys(KF).filter((FF => !fI(KF[FF]))).reduce(((FF, cF) => (FF[cF] = KF[cF], FF)), {}),
            uF = Object.keys(FF).filter((FF => cF[FF])).reduce(((cF, IF) => (cF[IF] = FF[IF], cF)), {});
          return this._receivedFeatureFlags({
            featureFlags: cF,
            featureFlagPayloads: uF
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(FF, cF, IF) {
        var KF, sF;
        const AF = (null == IF ? void 0 : IF.merge) && null !== (KF = this._prop("$enabled_feature_flags")) && void 0 !== KF ? KF : {},
          uF = (null == IF ? void 0 : IF.merge) && null !== (sF = this._prop("$feature_flag_payloads")) && void 0 !== sF ? sF : {},
          iF = Vs(Vs({}, AF), FF),
          bF = Vs(Vs({}, uF), cF),
          oF = {};
        for (const [rF, GF] of Object.entries(iF)) oF[rF] = {
          key: rF,
          enabled: zA(GF),
          variant: BA(GF),
          reason: void 0,
          metadata: fI(null == bF ? void 0 : bF[rF]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: bF[rF]
          }
        };
        this._receivedFeatureFlags({
          flags: oF
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const FF = this._prop(bF),
          cF = this._prop(VF),
          IF = this._prop(tF);
        if (!IF && !cF) return FF || {};
        const KF = hu({}, FF || {}),
          sF = [...new Set([...Object.keys(IF || {}), ...Object.keys(cF || {})])];
        for (const iF of sF) {
          var AF, uF;
          const FF = KF[iF],
            sF = null == cF ? void 0 : cF[iF],
            bF = fI(sF) ? null !== (AF = null == FF ? void 0 : FF.enabled) && void 0 !== AF && AF : !!sF,
            oF = fI(sF) ? null == FF ? void 0 : FF.variant : "string" == typeof sF ? sF : void 0,
            rF = null == IF ? void 0 : IF[iF],
            GF = Vs(Vs({}, FF), {}, {
              enabled: bF,
              variant: bF ? null != oF ? oF : null == FF ? void 0 : FF.variant : void 0
            });
          bF !== (null == FF ? void 0 : FF.enabled) && (GF.original_enabled = null == FF ? void 0 : FF.enabled), oF !== (null == FF ? void 0 : FF.variant) && (GF.original_variant = null == FF ? void 0 : FF.variant), rF && (GF.metadata = Vs(Vs({}, null == FF ? void 0 : FF.metadata), {}, {
            payload: rF,
            original_payload: null == FF || null === (uF = FF.metadata) || void 0 === uF ? void 0 : uF.payload
          })), KF[iF] = GF
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: FF,
          overriddenPayloads: IF,
          finalDetails: KF
        }), this._override_warning = !0), KF
      }
      getAllFeatureFlags() {
        const FF = this.getFlagVariants(),
          cF = this.getFlagPayloads();
        return Object.keys(FF).map((IF => {
          const KF = FF[IF];
          return {
            key: IF,
            enabled: zA(KF),
            variant: BA(KF),
            payload: YA(cF[IF])
          }
        }))
      }
      getFlagVariants() {
        const FF = this._prop(QF),
          cF = this._prop(VF);
        if (!cF) return FF || {};
        const IF = hu({}, FF || {}),
          KF = Object.keys(cF);
        for (let sF = 0; KF.length > sF; sF++) IF[KF[sF]] = cF[KF[sF]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: FF,
          overriddenFlags: cF,
          finalFlags: IF
        }), this._override_warning = !0), IF
      }
      getFlagPayloads() {
        const FF = this._prop(SF),
          cF = this._prop(tF);
        if (!cF) return FF || {};
        const IF = hu({}, FF || {}),
          KF = Object.keys(cF);
        for (let sF = 0; KF.length > sF; sF++) IF[KF[sF]] = cF[KF[sF]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: FF,
          overriddenPayloads: cF,
          finalPayloads: IF
        }), this._override_warning = !0), IF
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((FF => {
          try {
            FF()
          } catch (FF) {
            this._logger.error("Error while running feature flags reloading callback", FF)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((FF => {
          this._pendingReloads.add(FF), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(FF, cF) {
        FF.forEach((FF => FF({
          status: cF
        }))), FF.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(FF) {
        return this._reloadingHandlers.push(FF), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((cF => cF !== FF))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(FF) {
        this.$anon_distinct_id = FF
      }
      setReloadingPaused(FF) {
        this._reloadingDisabled = FF
      }
      resetFlagCallReported() {
        this._remove(BF)
      }
      _callFlagsEndpoint(FF) {
        var cF;
        this._clearDebouncer();
        const IF = this._client;
        if (!IF || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const KF = {
          token: IF.projectToken,
          distinct_id: IF.distinctId,
          groups: IF.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Vs(Vs(Vs({}, IF.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: IF.library.name,
            $lib_version: IF.library.version
          }),
          group_properties: this._prop(YF),
          timezone: Xb()
        };
        fI(IF.deviceId) || (KF.$device_id = IF.deviceId), ((null == FF ? void 0 : FF.disableFlags) || this._config.featureFlagsDisabled) && (KF.disable_flags = !0);
        const sF = this._getValidEvaluationEnvironments();
        sF.length && (KF.evaluation_contexts = sF);
        const AF = this._getValidFlagKeys();
        fI(AF) || (KF.flag_keys = AF);
        const uF = this._config.onlyEvaluateSurveyFeatureFlags,
          iF = "/flags/?v=2" + (uF ? "&only_evaluate_survey_feature_flags=true" : ""),
          bF = this._requestGeneration,
          rF = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = rF, this._requestInFlight = !0;
        const GF = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          kF = FF => {
            var cF, IF;
            const sF = null !== (cF = FF.json) && void 0 !== cF ? cF : {},
              AF = 200 !== FF.statusCode;
            if (this._requestInFlight = !1, bF !== this._requestGeneration) return void GF();
            if (this._trackStatusZeroReachability(FF.statusCode), AF || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), KF.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(rF, "skipped");
            this._flagsLoadedFromRemote = !AF;
            const iF = [];
            FF.error ? iF.push(FF.error instanceof Error && "AbortError" === FF.error.name ? "timeout" : FF.error instanceof Error ? Zk : "unknown_error") : 200 !== FF.statusCode && iF.push(`api_error_${FF.statusCode}`), sF.errorsWhileComputingFlags && iF.push("errors_while_computing_flags");
            const kF = !!(null === (IF = sF.quotaLimited) || void 0 === IF ? void 0 : IF.includes("feature_flags"));
            kF && iF.push("quota_limited"), this._set({
              [oF]: iF
            }), kF ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : KF.disable_flags || this._receivedFeatureFlags(sF, AF, {
              partialResponse: uF
            }), this._settleReloads(rF, KF.disable_flags ? "skipped" : iF.length || !sF.flags && !sF.featureFlags ? "error" : "loaded"), GF()
          },
          QF = FF => {
            this._requestInFlight = !1, bF === this._requestGeneration ? (this._set({
              [oF]: [Zk]
            }), this._logger.error("Feature flag request failed", FF), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(rF, "error"), GF()) : GF()
          };
        let zF = null !== (cF = this._config.requestMaxRetries) && void 0 !== cF ? cF : 1;
        const BF = () => zF > 0 && bF === this._requestGeneration,
          JF = () => {
            if (bF !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(rF, "skipped"), void GF();
            try {
              IF.sendRequest(iF, {
                target: "flags",
                method: "POST",
                body: KF,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((FF => {
                if ((FF => mk.includes(FF.statusCode) || (FF => 0 === FF.statusCode && FF.error instanceof Error && "AbortError" === FF.error.name)(FF))(FF) && BF()) return zF--, void setTimeout(JF, 500);
                kF(FF)
              })).catch(QF)
            } catch (FF) {
              QF(FF)
            }
          };
        JF()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return lb(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(FF) {
        this._consecutiveStatusZeroFailures = Hb(FF, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var IF;
        if (cF.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + FF + hk);
        if (this._checkAndTriggerStaleRefresh()) return;
        const KF = this.getFeatureFlagResult(FF, cF);
        return null !== (IF = null == KF ? void 0 : KF.variant) && void 0 !== IF ? IF : null == KF ? void 0 : KF.enabled
      }
      getFeatureFlagDetails(FF) {
        return this.getFlagsWithDetails()[FF]
      }
      getFeatureFlagPayload(FF) {
        const cF = this.getFeatureFlagResult(FF, {
          send_event: !1
        });
        return null == cF ? void 0 : cF.payload
      }
      getFeatureFlagResult(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (cF.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + FF + hk);
        if (this._checkAndTriggerStaleRefresh()) return;
        const IF = this.getFlagVariants(),
          KF = FF in IF,
          sF = IF[FF],
          AF = this.getFlagPayloads()[FF],
          uF = String(sF),
          iF = this._prop("$feature_flag_request_id") || void 0,
          bF = this._prop("$feature_flag_evaluated_at") || void 0;
        let oF, rF = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var GF;
          const FF = null === (GF = this._client) || void 0 === GF || null === (GF = GF.session) || void 0 === GF ? void 0 : GF.sessionId,
            cF = this._prop(JF);
          FF && FF !== cF && (rF = {}, oF = FF)
        }
        if (!cF.send_event && "send_event" in cF) oF && this._set({
          [BF]: rF,
          [JF]: oF
        });
        else if (FF in rF && rF[FF].includes(uF)) oF && this._set({
          [BF]: rF,
          [JF]: oF
        });
        else {
          var kF, QF, YF, zF, SF, VF, tF, RF, pF, fF, MF, eF, DF;
          VI(rF[FF]) ? rF[FF].push(uF) : rF[FF] = [uF], this._set(Vs({
            [BF]: rF
          }, oF ? {
            [JF]: oF
          } : {}));
          const cF = this.getFeatureFlagDetails(FF),
            IF = [...null !== (kF = this._prop("$feature_flag_errors")) && void 0 !== kF ? kF : []];
          fI(sF) && IF.push("flag_missing");
          const KF = {
            $feature_flag: FF,
            $feature_flag_response: sF,
            $feature_flag_payload: null != AF ? AF : null,
            $feature_flag_request_id: iF,
            $feature_flag_evaluated_at: bF,
            $feature_flag_bootstrapped_response: null !== (QF = null === (YF = this._config.bootstrap) || void 0 === YF || null === (YF = YF.featureFlags) || void 0 === YF ? void 0 : YF[FF]) && void 0 !== QF ? QF : null,
            $feature_flag_bootstrapped_payload: null !== (zF = null === (SF = this._config.bootstrap) || void 0 === SF || null === (SF = SF.featureFlagPayloads) || void 0 === SF ? void 0 : SF[FF]) && void 0 !== zF ? zF : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          fI(null == cF || null === (VF = cF.metadata) || void 0 === VF ? void 0 : VF.has_experiment) || (KF.$feature_flag_has_experiment = cF.metadata.has_experiment), fI(null == cF || null === (tF = cF.metadata) || void 0 === tF ? void 0 : tF.version) || (KF.$feature_flag_version = cF.metadata.version);
          const GF = null !== (RF = null == cF || null === (pF = cF.reason) || void 0 === pF ? void 0 : pF.description) && void 0 !== RF ? RF : null == cF || null === (fF = cF.reason) || void 0 === fF ? void 0 : fF.code;
          GF && (KF.$feature_flag_reason = GF), (null == cF || null === (MF = cF.metadata) || void 0 === MF ? void 0 : MF.id) && (KF.$feature_flag_id = cF.metadata.id), fI(null == cF ? void 0 : cF.original_variant) && fI(null == cF ? void 0 : cF.original_enabled) || (KF.$feature_flag_original_response = fI(cF.original_variant) ? cF.original_enabled : cF.original_variant), (null == cF || null === (eF = cF.metadata) || void 0 === eF ? void 0 : eF.original_payload) && (KF.$feature_flag_original_payload = null == cF || null === (DF = cF.metadata) || void 0 === DF ? void 0 : DF.original_payload), IF.length && (KF.$feature_flag_error = IF.join(",")), this._captureFeatureFlagCalled(KF)
        }
        return KF ? {
          key: FF,
          enabled: !!sF,
          variant: "string" == typeof sF ? sF : void 0,
          payload: YA(AF)
        } : void 0
      }
      _captureFeatureFlagCalled(FF) {
        try {
          var cF;
          null === (cF = this._client) || void 0 === cF || cF.capture("$feature_flag_called", FF)
        } catch (FF) {
          this._logger.error("Failed to capture feature flag call", FF)
        }
      }
      getRemoteConfigPayload(FF, cF) {
        this._getRemoteConfigPayload(FF, cF)
      }
      _getRemoteConfigPayload(FF, cF) {
        var IF = this;
        return mI((function*() {
          const KF = IF._client;
          if (!KF) return;
          const sF = {
              distinct_id: KF.distinctId,
              token: KF.projectToken,
              person_properties: {
                $lib: KF.library.name,
                $lib_version: KF.library.version
              }
            },
            AF = IF._getValidEvaluationEnvironments();
          AF.length && (sF.evaluation_contexts = AF);
          const uF = IF._getValidFlagKeys();
          let iF;
          fI(uF) || (sF.flag_keys = uF);
          try {
            var bF;
            const cF = null === (bF = (yield KF.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: sF,
              compression: IF._config.compression,
              sentAt: "body",
              timeoutMs: IF._config.requestTimeoutMs
            })).json) || void 0 === bF ? void 0 : bF.featureFlagPayloads;
            iF = (null == cF ? void 0 : cF[FF]) || void 0
          } catch (FF) {
            return void IF._logger.error("Remote config feature flag request failed", FF)
          }
          try {
            cF(iF)
          } catch (FF) {
            IF._logger.error("Remote config feature flag callback failed", FF)
          }
        }))()
      }
      isFeatureEnabled(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (cF.fresh && !this._flagsLoadedFromRemote) return cF.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + FF + hk), cF.defaultValue;
        const IF = this.getFeatureFlag(FF, cF);
        return fI(IF) ? cF.defaultValue : !!IF
      }
      addFeatureFlagsHandler(FF) {
        this.featureFlagEventHandlers.push(FF)
      }
      removeFeatureFlagsHandler(FF) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((cF => cF !== FF))
      }
      receivedFeatureFlags(FF, cF, IF) {
        this._receivedFeatureFlags(FF, cF, IF)
      }
      _receivedFeatureFlags(FF, cF, IF) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const KF = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            sF = arguments.length > 4 ? arguments[4] : void 0,
            AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ok;
          const uF = ((FF, cF) => {
              const IF = FF.flags;
              if (IF) {
                const cF = Object.fromEntries(Object.keys(IF).map((FF => {
                    var cF;
                    return [FF, null !== (cF = IF[FF].variant) && void 0 !== cF ? cF : IF[FF].enabled]
                  }))),
                  KF = Object.fromEntries(Object.keys(IF).filter((FF => IF[FF].enabled)).filter((FF => {
                    var cF;
                    return !fI(null === (cF = IF[FF].metadata) || void 0 === cF ? void 0 : cF.payload)
                  })).map((FF => {
                    var cF;
                    return [FF, null === (cF = IF[FF].metadata) || void 0 === cF ? void 0 : cF.payload]
                  })));
                return Vs(Vs({}, FF), {}, {
                  featureFlags: cF,
                  featureFlagPayloads: KF
                })
              }
              return FF.featureFlags && cF.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), FF
            })(FF, AF),
            oF = uF.flags,
            YF = uF.featureFlags,
            zF = uF.featureFlagPayloads;
          if (!YF) return;
          const BF = FF.requestId,
            JF = FF.evaluatedAt;
          if (VI(YF)) {
            AF.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const FF = {};
            if (YF)
              for (let cF = 0; YF.length > cF; cF++) FF[YF[cF]] = !0;
            return {
              [iF]: YF,
              [QF]: FF,
              [kF]: !1
            }
          }
          let VF = YF,
            tF = zF,
            RF = oF;
          if (null == sF ? void 0 : sF.partialResponse) {
            const FF = Object.keys(VF),
              sF = tF || {};
            VF = Vs(Vs({}, cF), VF), tF = Vs(Vs({}, IF), sF), FF.forEach((FF => {
              FF in sF || null == tF || delete tF[FF]
            })), RF = Vs(Vs({}, KF), RF)
          } else if (FF.errorsWhileComputingFlags)
            if (oF) {
              const FF = new Set(Object.keys(oF).filter((FF => {
                var cF;
                return !(null === (cF = oF[FF]) || void 0 === cF ? void 0 : cF.failed)
              })));
              VF = Vs(Vs({}, cF), Object.fromEntries(Object.entries(VF).filter((cF => {
                let [IF] = cF;
                return FF.has(IF)
              }))));
              const sF = Object.fromEntries(Object.entries(tF || {}).filter((cF => {
                let [IF] = cF;
                return FF.has(IF)
              })));
              tF = Vs(Vs({}, IF), sF), FF.forEach((FF => {
                FF in sF || null == tF || delete tF[FF]
              })), RF = Vs(Vs({}, KF), Object.fromEntries(Object.entries(RF || {}).filter((cF => {
                let [IF] = cF;
                return FF.has(IF)
              }))))
            } else VF = Vs(Vs({}, cF), VF), tF = Vs(Vs({}, IF), tF), RF = Vs(Vs({}, KF), RF);
          return Vs(Vs({
            [iF]: Object.keys(Nk(VF)),
            [QF]: VF || {},
            [SF]: tF || {},
            [bF]: RF || {},
            [kF]: !0 === FF.minimalFlagCalledEvents
          }, BF ? {
            [GF]: BF
          } : {}), JF ? {
            [rF]: JF
          } : {})
        }(FF, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), IF, this._logger);
        if (KF)
          if (!1 === (null == IF ? void 0 : IF.persist)) {
            const FF = !fI(this._client.kv.get(QF));
            this._bootstrapState = KF, FF || this._set(KF)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(KF, FF, !!(null == IF ? void 0 : IF.partialResponse)), this._set(KF);
        else cF && this._fallBackToPersistedFlags();
        cF || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(cF)
      }
      override(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: FF,
          suppressWarning: cF
        })
      }
      overrideFeatureFlags(FF) {
        this._overrideFeatureFlags(FF)
      }
      _overrideFeatureFlags(FF) {
        if (this._client) {
          if (!1 === FF) return this._remove([VF, tF]), this._fireFeatureFlagsCallbacks(), void Uk.info("All overrides cleared");
          if (VI(FF)) return this._set({
            [VF]: jk(FF)
          }), this._fireFeatureFlagsCallbacks(), void Uk.info("Flag overrides set", {
            flags: FF
          });
          if (FF && "object" == typeof FF && ("flags" in FF || "payloads" in FF)) {
            var cF;
            const IF = FF;
            this._override_warning = Boolean(null !== (cF = IF.suppressWarning) && void 0 !== cF && cF);
            const KF = {},
              sF = IF.flags,
              AF = IF.payloads;
            return sF && (KF[VF] = VI(sF) ? jk(sF) : sF), AF && (KF[tF] = AF), Object.keys(KF).length && this._set(KF), !1 === sF && !1 === AF ? this._remove([VF, tF]) : !1 === sF ? this._remove(VF) : !1 === AF && this._remove(tF), this._fireFeatureFlagsCallbacks(), !1 === sF ? Uk.info("Flag overrides cleared") : sF && Uk.info("Flag overrides set", {
              flags: sF
            }), void(!1 === AF ? Uk.info("Payload overrides cleared") : AF && Uk.info("Payload overrides set", {
              payloads: AF
            }))
          }
          if (FF && "object" == typeof FF) return this._set({
            [VF]: FF
          }), this._fireFeatureFlagsCallbacks(), void Uk.info("Flag overrides set", {
            flags: FF
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: FF
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(FF) {
        if (this.addFeatureFlagsHandler(FF), this._hasLoadedFlags) {
          const {
            flags: cF,
            flagVariants: IF
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            FF(cF, IF)
          } catch (FF) {
            this._logger.error("Error while running feature flags callback", FF)
          }
        }
        return () => this.removeFeatureFlagsHandler(FF)
      }
      updateEarlyAccessFeatureEnrollment(FF, cF, IF) {
        var KF;
        const sF = (this._prop("$early_access_features") || []).find((cF => cF.flagKey === FF)),
          AF = {
            [`$feature_enrollment/${FF}`]: cF
          },
          uF = {
            $feature_flag: FF,
            $feature_enrollment: cF,
            $set: AF
          };
        sF && (uF.$early_access_feature_name = sF.name), IF && (uF.$feature_enrollment_stage = IF);
        const bF = Vs(Vs({}, this.getFlagVariants()), {}, {
          [FF]: cF
        });
        null === (KF = this._crossTabPersistence) || void 0 === KF || KF.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [FF],
          $enabled_feature_flags: [FF],
          $stored_person_properties: Object.keys(AF)
        }), this._set({
          [iF]: Object.keys(Nk(bF)),
          [QF]: bF,
          [zF]: Vs(Vs({}, this._prop("$stored_person_properties") || {}), AF)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var oF;
          null === (oF = this._client) || void 0 === oF || oF.capture("$feature_enrollment_update", uF)
        } catch (FF) {
          this._logger.error("Failed to capture early access feature enrollment", FF)
        }
      }
      getEarlyAccessFeatures(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = this._prop(uF);
        !KF || cF ? this._getEarlyAccessFeatures(FF, IF) : FF(KF)
      }
      _getEarlyAccessFeatures(FF, cF) {
        var IF = this;
        return mI((function*() {
          const KF = IF._client;
          if (!KF) return;
          const sF = cF ? `&${cF.map((FF=>`stage=${FF}`)).join("&")}` : "";
          let AF;
          try {
            const FF = yield KF.sendRequest(`/api/early_access_features/?token=${KF.projectToken}${sF}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!FF.json) return;
            AF = FF.json.earlyAccessFeatures, IF._set({
              [uF]: AF
            })
          } catch (FF) {
            return void IF._logger.error("Early access feature request failed", FF)
          }
          try {
            FF(AF)
          } catch (FF) {
            IF._logger.error("Early access feature callback failed", FF)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const FF = this.getFlags(),
          cF = this.getFlagVariants();
        return {
          flags: FF.filter((FF => cF[FF])),
          flagVariants: Object.keys(cF).filter((FF => cF[FF])).reduce(((FF, IF) => (FF[IF] = cF[IF], FF)), {})
        }
      }
      _fireFeatureFlagsCallbacks(FF) {
        this._rebuildEventProperties();
        const {
          flags: cF,
          flagVariants: IF
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((KF => {
          try {
            KF(cF, IF, {
              errorsLoading: FF
            })
          } catch (FF) {
            this._logger.error("Error while running feature flags callback", FF)
          }
        }))
      }
      setPersonPropertiesForFlags(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(FF, cF)
      }
      _setPersonPropertiesForFlags(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = this._prop("$stored_person_properties") || {},
          KF = (null == FF ? void 0 : FF.$set) || ((null == FF ? void 0 : FF.$set_once) ? {} : FF),
          sF = null == FF ? void 0 : FF.$set_once,
          AF = {};
        if (sF)
          for (const uF in sF)({}).hasOwnProperty.call(sF, uF) && (uF in IF || (AF[uF] = sF[uF]));
        this._set({
          [zF]: Vs(Vs(Vs({}, IF), AF), KF)
        }), cF && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = Vs({}, this._prop("$stored_person_properties") || {});
        FF.forEach((FF => {
          delete IF[FF]
        })), this._set({
          [zF]: IF
        }), cF && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(zF), FF && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = this._prop("$stored_group_properties") || {},
          KF = Vs({}, IF);
        for (const sF of Object.keys(FF)) KF[sF] = Vs(Vs({}, IF[sF]), FF[sF]);
        this._set({
          [YF]: KF
        }), cF && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(FF) {
        if (FF) {
          const cF = this._prop("$stored_group_properties") || {};
          this._set({
            [YF]: Vs(Vs({}, cF), {}, {
              [FF]: {}
            })
          })
        } else this._remove(YF)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "NF"), this._settleReloads(this._activeReloads, "NF"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Ek = Hu("[FeatureFlags]");
    var gk = class {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(FF, cF)
      }
      update(FF, cF) {
        this._snapshot = ((FF, cF) => {
          var IF, KF, sF, AF, uF, iF, bF, oF;
          return {
            bootstrap: {
              featureFlags: null !== (IF = null === (KF = FF.bootstrap) || void 0 === KF ? void 0 : KF.featureFlags) && void 0 !== IF ? IF : void 0,
              featureFlagPayloads: null !== (sF = null === (AF = FF.bootstrap) || void 0 === AF ? void 0 : AF.featureFlagPayloads) && void 0 !== sF ? sF : void 0
            },
            remoteRequestsDisabled: cF,
            featureFlagsDisabled: !!FF.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!FF.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!FF.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: FF.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (uF = FF.remote_config_refresh_interval_ms) && void 0 !== uF ? uF : 3e5,
            idleRefreshBackoff: fI(FF.remote_config_refresh_interval_ms),
            requestTimeoutMs: FF.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (iF = FF.feature_flag_request_max_retries) && void 0 !== iF ? iF : 1),
            compression: FF.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (bF = null !== (oF = FF.evaluation_contexts) && void 0 !== oF ? oF : FF.evaluation_environments) && void 0 !== bF ? bF : [],
            flagKeys: VI(FF.flag_keys) ? FF.flag_keys : void 0
          }
        })(FF, cF), !FF.evaluation_environments || FF.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Ek.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), fI(FF.flag_keys) || VI(FF.flag_keys) || Ek.error("Invalid flag_keys found:", FF.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Wk = FF => XI(FF) && ("RangeError" === FF.name && 0 === FF.message.indexOf("Maximum call stack size exceeded") || "InternalError" === FF.name && "too much recursion" === FF.message),
      vk = Hu("[Error tracking]"),
      FQ = "webkit-masked-url:",
      cQ = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      IQ = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", FQ],
      KQ = ["__firefox__", "__gCrWeb"],
      sQ = "Refusing to render web experiment since the viewer is a likely bot",
      AQ = {
        icontains: (FF, cF) => cF.toLowerCase().indexOf(FF.toLowerCase()) > -1,
        not_icontains: (FF, cF) => -1 === cF.toLowerCase().indexOf(FF.toLowerCase()),
        regex: (FF, cF) => AG(cF, FF),
        not_regex: (FF, cF) => !AG(cF, FF),
        exact: (FF, cF) => cF === FF,
        is_not: (FF, cF) => cF !== FF
      },
      uQ = Hu("[Conversations]"),
      iQ = "Conversations not available yet.";

    function bQ(FF, cF) {
      var IF, KF, sF, AF, uF, iF, bF;
      const oF = null !== (IF = null == FF ? void 0 : FF.flushIntervalMs) && void 0 !== IF ? IF : 3e3,
        rF = null !== (KF = null == FF ? void 0 : FF.maxBufferSize) && void 0 !== KF ? KF : 100,
        GF = (null == cF ? void 0 : cF.consoleCapture) ? void 0 : null !== (sF = null == FF ? void 0 : FF.maxLogsPerInterval) && void 0 !== sF ? sF : 1e3,
        kF = fI(GF) ? Math.max(rF, 2048) : Math.max(rF, GF),
        QF = Vs(Vs({}, function() {
          let FF = "",
            cF = "";
          try {
            var IF;
            const KF = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              sF = null == KF || null === (IF = KF.navigator) || void 0 === IF ? void 0 : IF.userAgent;
            sF && ([FF, cF] = EK(sF))
          } catch (FF) {}
          return function(FF, cF) {
            const IF = function(FF) {
              if (FF) return {}.hasOwnProperty.call(Ru, FF) ? Ru[FF] : FF
            }(FF);
            return Vs(Vs({}, IF ? {
              "os.name": IF
            } : {}), cF ? {
              "os.version": cF
            } : {})
          }(FF, cF)
        }()), null == FF ? void 0 : FF.resourceAttributes);
      return {
        serviceName: null !== (AF = null !== (uF = null == QF ? void 0 : QF["service.name"]) && void 0 !== uF ? uF : null == FF ? void 0 : FF.serviceName) && void 0 !== AF ? AF : null == cF ? void 0 : cF.serviceNameDefault,
        serviceVersion: null !== (iF = null == QF ? void 0 : QF["service.version"]) && void 0 !== iF ? iF : null == FF ? void 0 : FF.serviceVersion,
        environment: null !== (bF = null == QF ? void 0 : QF["deployment.environment"]) && void 0 !== bF ? bF : null == FF ? void 0 : FF.environment,
        resourceAttributes: QF,
        beforeSend: null == FF ? void 0 : FF.beforeSend,
        flushIntervalMs: oF,
        maxBufferSize: rF,
        maxQueueSize: kF,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: oF,
        maxLogsPerInterval: GF,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const oQ = ["debug", "log", "warn", "error", "info"],
      rQ = FF => {
        for (; null == FF ? void 0 : FF.__rrweb_original__;) FF = FF.__rrweb_original__;
        return FF
      },
      GQ = "console",
      kQ = "__posthogHandledLogsRequestError",
      QQ = (FF, cF) => {
        const IF = FF instanceof Error ? FF : new Error(cF);
        return IF[kQ] = !0, IF
      },
      YQ = FF => !!FF && "object" == typeof FF && !0 === FF[kQ];
    var zQ = class {
      get _coreLogger() {
        var FF = this;
        return Vs(Vs({}, this._logger), {}, {
          error: function() {
            for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
            IF.some(YQ) || FF._logger.error(...IF)
          }
        })
      }
      constructor(FF, cF) {
        var IF;
        this._configSource = FF, this._getSdkContext = cF, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Hu("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var FF, cF;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (FF = this._core) || void 0 === FF || FF.onReconnect(), null === (cF = this._consoleCore) || void 0 === cF || cF.onReconnect())
        }, this._isLogsEnabled = !!(null === (IF = FF.get()) || void 0 === IF ? void 0 : IF.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (KF) {
            this._window = void 0
          }
          this._window && (Eu(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(FF, cF, IF, KF) {
        this._listenForReconnect();
        const sF = bQ(this._configSource.get(), IF);
        return [new qu(this._createHost(FF, cF), sF, this._coreLogger, (() => this._getSdkContext()), (FF => FF()), void 0, KF), sF]
      }
      _getCore() {
        const FF = this._configSource.get();
        var cF;
        return this._core && this._resolvedFrom === FF || (null === (cF = this._core) || void 0 === cF || cF.reset(), this._resolvedFrom = FF, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (FF => {
          this._queue = FF
        }))), this._core
      }
      _getConsoleCore() {
        const FF = this._configSource.get();
        var cF;
        return this._consoleCore && this._consoleResolvedFrom === FF || (null === (cF = this._consoleCore) || void 0 === cF || cF.reset(), this._consoleResolvedFrom = FF, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (FF => {
          this._consoleQueue = FF
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, GQ)), this._consoleCore
      }
      setup(FF) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = FF, this._logger = FF.logger.createLogger("[logs]"), Dk(FF.kv.initialize(), (() => {
          this._disposed || this._finishSetup(FF)
        }))
      }
      _finishSetup(FF) {
        var cF;
        this._listenForReconnect(), (null === (cF = this._configSource.get()) || void 0 === cF ? void 0 : cF.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && FF.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let IF = !1;
        const KF = FF.onRemoteConfig((FF => {
          var cF;
          IF = FF.ok && !0 === (null === (cF = FF.config.logs) || void 0 === cF ? void 0 : cF.captureConsoleLogs), this.onRemoteConfig(FF)
        }));
        this._disposed ? KF.dispose() : (this._remoteConfigSubscription = KF, IF || this.loadIfEnabled())
      }
      dispose() {
        var FF, cF, IF, KF, sF, AF, uF;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (cF = this._window) || void 0 === cF || cF.removeEventListener("online", this._onReconnect), null === (IF = this._consoleLogsDispose) || void 0 === IF || IF.call(this), this._consoleLogsDispose = void 0, null === (KF = this._core) || void 0 === KF || KF.clearQueue(), null === (sF = this._consoleCore) || void 0 === sF || sF.clearQueue(), null === (AF = this._core) || void 0 === AF || AF.reset(), null === (uF = this._consoleCore) || void 0 === uF || uF.reset())
      }
      onRemoteConfig(FF) {
        var cF, IF;
        if (this._disposed) return;
        const KF = FF.ok ? null === (cF = FF.config.logs) || void 0 === cF ? void 0 : cF.captureConsoleLogs : void 0;
        LI(KF) ? this._stopRecorderStartedByPersistedHint() : (null === (IF = this._client) || void 0 === IF || IF.kv.set(this._configSource.captureHintKey, !!KF), KF ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var FF, cF, IF, KF;
        this._stopConsoleRecorder(), null === (FF = this._core) || void 0 === FF || FF.clearQueue(), this._queue = [], null === (cF = this._core) || void 0 === cF || cF.reset(), null === (IF = this._consoleCore) || void 0 === IF || IF.clearQueue(), this._consoleQueue = [], null === (KF = this._consoleCore) || void 0 === KF || KF.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(FF) {
        !this._disposed && this._client && this._getCore().captureLog(FF)
      }
      captureConsoleLog(FF) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(FF)
      }
      captureBufferedConsoleLog(FF, cF, IF) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(FF, {
          context: cF,
          occurredAtMs: IF
        })
      }
      _onOptOut() {
        var FF;
        this._stopConsoleRecorder(), null === (FF = this._consoleCore) || void 0 === FF || FF.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var FF, cF = this;
        if (this._isRecordingConsole || !(null === (FF = this._window) || void 0 === FF ? void 0 : FF.console)) return;
        const IF = bQ(this._configSource.get()).maxBufferSize;
        let KF = !0;
        this._consoleRecorderUnpatchers.push((() => {
          KF = !1
        }));
        for (const sF of oQ) {
          let AF;
          try {
            AF = rQ(this._window.console[sF])
          } catch (FF) {
            continue
          }
          AF && this._consoleRecorderUnpatchers.push(ik(this._window.console, sF, (FF => {
            const uF = function() {
              for (var AF = arguments.length, uF = new Array(AF), iF = 0; iF < AF; iF++) uF[iF] = arguments[iF];
              try {
                KF && cF._recordConsoleEntry(sF, uF, IF)
              } catch (sF) {}
              return FF.apply(cF._window.console, uF)
            };
            return uF.__rrweb_original__ = AF, uF
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(FF, cF, IF) {
        var KF;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== cF.length)
          if (null === (KF = this._client) || void 0 === KF ? void 0 : KF.canCapture) {
            if (IF > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: FF,
                  args: cF,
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
          for (const FF of this._consoleRecorderUnpatchers) FF();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const FF = this._consoleBuffer;
        return this._stopConsoleRecorder(), FF
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (FF, cF) => this.captureLog({
            body: FF,
            level: "trace",
            attributes: cF
          }),
          debug: (FF, cF) => this.captureLog({
            body: FF,
            level: "debug",
            attributes: cF
          }),
          info: (FF, cF) => this.captureLog({
            body: FF,
            level: "info",
            attributes: cF
          }),
          warn: (FF, cF) => this.captureLog({
            body: FF,
            level: "warn",
            attributes: cF
          }),
          error: (FF, cF) => this.captureLog({
            body: FF,
            level: "error",
            attributes: cF
          }),
          fatal: (FF, cF) => this.captureLog({
            body: FF,
            level: "fatal",
            attributes: cF
          })
        }), this._capture_logger
      }
      flushLogs(FF) {
        this._client && (FF ? this._flushViaTransport(FF) : (this._core && this._core.flush().catch((FF => this._logFlushError(FF))), this._consoleCore && this._consoleCore.flush().catch((FF => this._logFlushError(FF)))))
      }
      flush() {
        var FF = this;
        return mI((function*() {
          var cF, IF;
          const KF = null === (cF = FF._core) || void 0 === cF ? void 0 : cF.flush().catch((cF => FF._logFlushError(cF))),
            sF = null === (IF = FF._consoleCore) || void 0 === IF ? void 0 : IF.flush().catch((cF => FF._logFlushError(cF)));
          yield KF, yield sF
        }))()
      }
      _logFlushError(FF) {
        YQ(FF) || this._logger.error("PostHog logs flush failed:", FF)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const FF = this._getConsoleLoader();
        if (FF) {
          this._isLoading = !0;
          try {
            FF(((FF, cF) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (FF || !cF) this._logger.error("Could not load logs script", FF), this._stopConsoleRecorder();
                else {
                  const FF = this._takeConsoleBuffer();
                  this._consoleLogsDispose = cF.initialize(this._client), this._isLoaded = !0, FF.length > 0 && cF.replay(this._client, FF)
                }
            }))
          } catch (FF) {
            throw this._isLoading = !1, FF
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(FF, cF) {
        const IF = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !IF.canCapture
          },
          getPersistedProperty: cF => cF === bI.LogsQueue ? FF() : void 0,
          setPersistedProperty(FF, IF) {
            FF === bI.LogsQueue && cF(null != IF ? IF : [])
          },
          _sendLogsBatch: FF => this._sendLogsBatch(FF),
          getLibraryId: () => IF.library.name,
          getLibraryVersion: () => IF.library.version
        }
      }
      _sendLogsBatch(FF) {
        return new Promise((cF => {
          if (lb(this._consecutiveStatusZeroFailures, 3)) return void cF({
            kind: "fatal",
            error: QQ(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let IF = !1;
          const KF = FF => {
              IF || (IF = !0, clearTimeout(sF), cF(FF))
            },
            sF = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), KF({
                kind: "retry-later",
                error: QQ(void 0, "logs request timed out")
              })
            }), 9e4),
            AF = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: FF,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((FF => {
            var cF;
            const IF = FF.statusCode;
            this._trackEndpointReachability(IF, AF), IF >= 200 && 300 > IF ? KF({
              kind: "ok"
            }) : 413 === IF ? KF({
              kind: "too-large"
            }) : 0 !== IF && 408 !== IF && 429 !== IF && 500 > IF ? KF({
              kind: "fatal",
              error: new Error(`logs request failed with status ${IF}`)
            }) : 0 === IF ? (FF.error || this._logger.warn("Logs request failed before receiving an HTTP response"), KF({
              kind: "retry-later",
              error: QQ(FF.error, "logs request failed before receiving an HTTP response")
            })) : KF({
              kind: "retry-later",
              error: null !== (cF = FF.error) && void 0 !== cF ? cF : new Error(`logs request failed with status ${IF}`)
            })
          }), (FF => {
            KF({
              kind: "retry-later",
              error: FF
            })
          }))
        }))
      }
      _trackEndpointReachability(FF, cF) {
        (0 !== FF || cF) && (this._consecutiveStatusZeroFailures = Hb(FF, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(FF) {
        this._queue.length > 0 && this._drainQueueViaTransport(FF, this._queue, this._resolvedConfig, this._client.library.name, (FF => {
          this._queue = FF
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(FF, this._consoleQueue, this._consoleResolvedConfig, GQ, (FF => {
          this._consoleQueue = FF
        }))
      }
      _drainQueueViaTransport(FF, cF, IF, KF, sF) {
        if (0 === cF.length) return;
        const AF = cF.map((FF => FF.record));
        sF([]);
        const uF = Lu(AF, Du(IF, this._client.library.name, this._client.library.version), KF, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: uF,
          compression: "best-available",
          transport: FF,
          timeoutMs: 6e4
        }).catch((FF => this._logFlushError(FF)))
      }
    };
    const BQ = Hu("[NetworkMetrics]"),
      JQ = () => {
        var FF;
        return (null == Ec || null === (FF = Ec.performance) || void 0 === FF ? void 0 : FF.now) ? Ec.performance.now() : Date.now()
      },
      SQ = {
        "http:": 80,
        "https:": 443
      },
      VQ = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      tQ = (FF, cF) => {
        var IF;
        const KF = String(cF);
        return {
          method: String(FF).toUpperCase(),
          url: (null === (IF = Ub(KF)) || void 0 === IF ? void 0 : IF.href) || KF
        }
      },
      RQ = function(FF, cF, IF, KF, sF, AF) {
        let uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var iF, bF;
          const oF = sF();
          if (!oF) return;
          const rF = IF || void 0,
            GF = JQ() - KF,
            kF = Ub(cF.url);
          if (kF && "http:" !== kF.protocol && "https:" !== kF.protocol) return;
          const QF = {
              url: (null == kF ? void 0 : kF.href) || cF.url,
              method: cF.method
            },
            YF = tI(oF.name) ? oF.name(QF) : MI(oF.name) ? oF.name : "http.client.request.duration";
          if (!YF) return;
          const zF = uF && !rF ? void 0 : ((FF, cF) => FF ? 400 > FF ? void 0 : String(FF) : (null == cF ? void 0 : cF.name) || "_OTHER")(rF, AF),
            BF = Vs(Vs(Vs(Vs(Vs({}, (FF => {
              const cF = VQ.has(FF) ? FF : "_OTHER";
              return Vs({
                "http.request.method": cF
              }, "_OTHER" === cF && FF !== cF ? {
                "http.request.method_original": FF
              } : {})
            })(QF.method)), kF ? (FF => {
              return {
                "server.address": FF.hostname.startsWith("[") && FF.hostname.endsWith("]") ? FF.hostname.slice(1, -1) : FF.hostname,
                "server.port": Number(FF.port) || SQ[FF.protocol],
                "url.scheme": FF.protocol.slice(0, -1),
                "url.template": (cF = FF.pathname, cF.split("/").map((FF => (FF => /^\d+$/.test(FF) || FF.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(FF))(FF) ? ":id" : FF)).join("/"))
              };
              var cF
            })(kF) : {}), rF ? {
              "http.response.status_code": rF
            } : {}), zF ? {
              "error.type": zF
            } : {}), null === (iF = oF.attributes) || void 0 === iF ? void 0 : iF.call(oF, QF, {
              status: rF,
              durationMs: GF
            }));
          null === (bF = FF.metrics) || void 0 === bF || bF.histogram(YF, GF, {
            unit: "ms",
            attributes: BF
          })
        } catch (FF) {
          BQ.error("Failed to record network metric", FF)
        }
      },
      pQ = () => {},
      fQ = (FF, cF) => tI(null == Ec ? void 0 : Ec.fetch) ? ik(Ec, "fetch", (IF => function() {
        for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
        const uF = JQ(),
          iF = IF.apply(this, sF);
        if (!cF()) return iF;
        try {
          var bF, oF, rF;
          const [IF, KF] = sF, AF = tQ(null !== (bF = null !== (oF = null == KF ? void 0 : KF.method) && void 0 !== oF ? oF : null == IF ? void 0 : IF.method) && void 0 !== bF ? bF : "GET", null !== (rF = null == IF ? void 0 : IF.url) && void 0 !== rF ? rF : IF);
          return iF.then((IF => (RQ(FF, AF, null == IF ? void 0 : IF.status, uF, cF, void 0, !0), IF)), (IF => {
            throw RQ(FF, AF, void 0, uF, cF, IF), IF
          }))
        } catch (FF) {
          return BQ.error("Failed to observe fetch", FF), iF
        }
      })) : pQ,
      MQ = (FF, cF) => {
        var IF;
        const KF = null == Ec || null === (IF = Ec.XMLHttpRequest) || void 0 === IF ? void 0 : IF.prototype;
        if (!KF) return pQ;
        const sF = new WeakMap,
          AF = ik(KF, "open", (FF => function() {
            for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
            try {
              (() => fr.has(this))() || sF.set(this, tQ(IF[0], IF[1]))
            } catch (FF) {
              BQ.error("Failed to observe XHR open", FF)
            }
            return FF.apply(this, IF)
          })),
          uF = ik(KF, "send", (IF => function() {
            let KF;
            try {
              const IF = sF.get(this);
              if (IF && cF()) {
                const sF = JQ();
                KF = () => {
                  this.removeEventListener("loadend", KF), RQ(FF, IF, this.status, sF, cF)
                }, Eu(this, "loadend", KF)
              }
            } catch (FF) {
              BQ.error("Failed to observe XHR send", FF)
            }
            try {
              for (var AF = arguments.length, uF = new Array(AF), iF = 0; iF < AF; iF++) uF[iF] = arguments[iF];
              return IF.apply(this, uF)
            } catch (FF) {
              throw KF && this.removeEventListener("loadend", KF), FF
            }
          }));
        return () => {
          AF(), uF()
        }
      },
      eQ = new WeakMap,
      DQ = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      LQ = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function CQ(FF) {
      if (FF) return !0 === FF ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== FF.intent,
        model: !1 !== FF.model
      }
    }

    function xQ(FF, cF) {
      return {}.hasOwnProperty.call(FF, cF)
    }

    function aQ(FF, cF) {
      const IF = Object.create(FF);
      return cF && Object.defineProperty(IF, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: cF
      }), IF
    }

    function qQ(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!MI(FF)) return;
      const KF = FF.trim();
      return KF ? (IF ? function(FF, cF) {
        return function(FF) {
          return FF.length >= 10240 && (xA.test(FF) || function(FF) {
            const cF = PA.exec(FF);
            if (!cF) return !1;
            let IF;
            try {
              IF = decodeURIComponent(FF.slice(cF[0].length))
            } catch (FF) {
              return !1
            }
            return TA.test(IF.replace(/[\r\n]/g, ""))
          }(FF) || qA.test(FF) && aA.test(FF))
        }(FF) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(FF, cF, IF) {
          const KF = 4 * IF.maxStringLength;
          if (FF.length > KF) {
            const sF = cF(FF.slice(0, function(FF, cF) {
              let IF = cF;
              for (; IF > 0 && !lA.test(FF[IF - 1]);) IF--;
              return IF
            }(FF, KF)));
            if (sF.length >= 2 * IF.maxStringLength) return sF + IF.truncationSuffix
          }
          return cF(FF)
        }(FF, (FF => function(FF) {
          return ou(FF, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(FF) {
          let cF = FF.replace(ZA, " ");
          return cF = cF.replace(jA, CA), cF = cF.replace(NA, CA), cF = cF.replace(wA, `$1${CA}`), cF = cF.replace(gA, ku), cF = cF.replace(EA, CA), cF = cF.replace(vA, `$1${CA}`), cF = cF.replace(Fu, `$1${CA}`), cF
        }(ru(FF)))), cF)
      }(KF, LQ) : KF).slice(0, cF) : void 0
    }

    function PQ(FF) {
      try {
        return RI(FF) && !0 === FF.isError
      } catch (FF) {
        return !1
      }
    }
    const TQ = {
        featureFlags: class extends wk {
          constructor(FF) {
            const cF = new gk(FF.config, FF._shouldDisableFlags());
            super(cF), this.name = fG, this._instance = FF, this._mutableConfigSource = cF
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(FF, cF) {
            this._mutableConfigSource.update(FF, cF), this._onConfigUpdated()
          }
        }
      },
      dQ = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var FF;
            return !!(null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF ? void 0 : FF.isStarted)
          }
          get status() {
            var FF, cF;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (FF = null === (cF = this._lazyLoadedSessionRecording) || void 0 === cF ? void 0 : cF.status) && void 0 !== FF ? FF : this._recordingStatus
          }
          constructor(FF) {
            if (this._instance = FF, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = zk, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var FF, cF;
                if (!(null == vc ? void 0 : vc.visibilityState) || "visible" === vc.visibilityState) return !0;
                const IF = null == Ec || null === (FF = Ec.performance) || void 0 === FF || null === (cF = FF.getEntriesByType) || void 0 === cF ? void 0 : cF.call(FF, "visibility-state");
                return !(null == IF ? void 0 : IF.length) || IF.some((FF => "visible" === FF.name))
              })(), this._onVisibilityChange = () => {
                var FF, cF;
                "visible" === (null == vc ? void 0 : vc.visibilityState) && (this._documentWasEverVisible = !0, null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || null === (cF = FF.setDocumentWasEverVisible) || void 0 === cF || cF.call(FF, !0))
              }, !this._instance.sessionManager) throw Jk.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == vc ? void 0 : vc.addEventListener) && Eu(vc, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: FF = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var cF;
            this._sessionRecordingDisposed = !0, null == vc || null === (cF = vc.removeEventListener) || void 0 === cF || cF.call(vc, "visibilitychange", this._onVisibilityChange), FF ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var FF;
            const cF = !!(null === (FF = this._instance.get_property("$session_recording_remote_config")) || void 0 === FF ? void 0 : FF.enabled),
              IF = !this._config.disable_session_recording,
              KF = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Ec && cF && IF && !KF
          }
          startIfEnabledOrStop(FF) {
            var cF;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (cF = this._lazyLoadedSessionRecording) || void 0 === cF ? void 0 : cF.isStarted)) return;
            const IF = !fI(Object.assign) && !fI(Array.from);
            this._isRecordingEnabled && IF ? (this._lazyLoadAndStart(FF), Jk.info("starting")) : (this._recordingStatus = zk, this.stopRecording())
          }
          _lazyLoadAndStart(FF) {
            var cF, IF;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Bk), (null == iI || null === (cF = iI.__PosthogExtensions__) || void 0 === cF || null === (cF = cF.rrweb) || void 0 === cF ? void 0 : cF.record) && (null === (IF = iI.__PosthogExtensions__) || void 0 === IF ? void 0 : IF.initSessionRecording)) this._onScriptLoaded(FF);
              else {
                var KF, sF;
                const cF = this._instance.sessionManager;
                null === (KF = iI.__PosthogExtensions__) || void 0 === KF || null === (sF = KF.loadExternalDependency) || void 0 === sF || sF.call(KF, this._instance, this._scriptName, (IF => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === cF) return IF ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Jk.error("could not load recorder", IF)) : void this._onScriptLoaded(FF);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var FF, cF;
            null === (FF = this._persistFlagsOnSessionListener) || void 0 === FF || FF.call(this), this._persistFlagsOnSessionListener = void 0, null === (cF = this._lazyLoadedSessionRecording) || void 0 === cF || cF.stop()
          }
          _discardRecording() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var cF, IF;
            null === (cF = this._persistFlagsOnSessionListener) || void 0 === cF || cF.call(this), this._persistFlagsOnSessionListener = void 0, null === (IF = this._lazyLoadedSessionRecording) || void 0 === IF || IF.discard({
              discardProducerEvents: FF
            })
          }
          _resetSampling() {
            var FF, cF;
            null === (FF = this._persistence) || void 0 === FF || FF.unregister("$session_is_sampled"), null === (cF = this._persistence) || void 0 === cF || cF.unregister("$replay_sample_rate")
          }
          _validateSampleRate(FF, cF) {
            if (LI(FF)) return null;
            const IF = CI(FF) ? FF : parseFloat(FF);
            return "number" != typeof(KF = IF) || !Number.isFinite(KF) || 0 > KF || KF > 1 ? (Jk.warn(`${cF} must be between 0 and 1. Ignoring invalid value:`, FF), null) : IF;
            var KF
          }
          _persistRemoteConfig(FF) {
            if (this._persistence) {
              var cF, IF;
              const KF = this._persistence,
                sF = () => {
                  var cF;
                  const IF = !1 === FF.sessionRecording ? void 0 : FF.sessionRecording,
                    sF = this._validateSampleRate(null === (cF = this._config.session_recording) || void 0 === cF ? void 0 : cF.sampleRate, "session_recording.sampleRate"),
                    AF = this._validateSampleRate(null == IF ? void 0 : IF.sampleRate, "remote config sampleRate"),
                    uF = null != sF ? sF : AF;
                  LI(uF) && this._resetSampling();
                  const iF = null == IF ? void 0 : IF.minimumDurationMilliseconds;
                  KF.register({
                    [nF]: Vs(Vs({
                      cache_timestamp: Date.now(),
                      enabled: !!IF
                    }, IF), {}, {
                      networkPayloadCapture: Vs({
                        capturePerformance: FF.capturePerformance
                      }, null == IF ? void 0 : IF.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == IF ? void 0 : IF.recordCanvas,
                        fps: null == IF ? void 0 : IF.canvasFps,
                        quality: null == IF ? void 0 : IF.canvasQuality
                      },
                      sampleRate: uF,
                      minimumDurationMilliseconds: fI(iF) ? null : iF,
                      endpoint: null == IF ? void 0 : IF.endpoint,
                      triggerMatchType: null == IF ? void 0 : IF.triggerMatchType,
                      masking: null == IF ? void 0 : IF.masking,
                      urlTriggers: null == IF ? void 0 : IF.urlTriggers,
                      version: null == IF ? void 0 : IF.version,
                      triggerGroups: null == IF ? void 0 : IF.triggerGroups
                    })
                  })
                };
              sF(), null === (cF = this._persistFlagsOnSessionListener) || void 0 === cF || cF.call(this), this._persistFlagsOnSessionListener = null === (IF = this._instance.sessionManager) || void 0 === IF ? void 0 : IF.onSessionId(sF)
            }
          }
          onRemoteConfig(FF) {
            const cF = FF.ok ? FF.config : void 0;
            return cF && "sessionRecording" in cF ? !1 === cF.sessionRecording ? (this._persistRemoteConfig(cF), void this._discardRecording()) : (this._persistRemoteConfig(cF), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [ac]: !0
            }), Jk.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var IF;
            (null === (IF = this._lazyLoadedSessionRecording) || void 0 === IF ? void 0 : IF.log) ? this._lazyLoadedSessionRecording.log(FF, cF): Jk.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var FF, cF;
            const IF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.get_property(nF);
            return (null == IF || null === (cF = IF.scriptConfig) || void 0 === cF ? void 0 : cF.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const FF = this._instance.get_property(nF);
            if (!FF) return !1;
            let cF;
            try {
              cF = "object" == typeof FF ? FF : JSON.parse(FF)
            } catch (FF) {
              return Jk.warn("persisted remote config for session recording is invalid and will be ignored", FF), !1
            }
            return !LI(cF.cache_timestamp) && 36e5 >= Date.now() - cF.cache_timestamp
          }
          _onScriptLoaded(FF) {
            var cF, IF, KF;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (cF = iI.__PosthogExtensions__) || void 0 === cF ? void 0 : cF.initSessionRecording)) return Jk.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [xc]: !0
              });
              var sF;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (sF = iI.__PosthogExtensions__) || void 0 === sF ? void 0 : sF.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Jk.info("persisted remote config is stale, requesting fresh config before starting"), void new mo(this._instance).load()
              }
              this._recordingStatus = Bk, null === (IF = (KF = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === IF || IF.call(KF, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(FF)
            } else this._recordingStatus = zk
          }
          onRRwebEmit(FF) {
            var cF, IF;
            null === (cF = this._lazyLoadedSessionRecording) || void 0 === cF || null === (IF = cF.onRRwebEmit) || void 0 === IF || IF.call(cF, FF)
          }
          overrideLinkedFlag() {
            var FF, cF;
            this._lazyLoadedSessionRecording || null === (cF = this._persistence) || void 0 === cF || cF.register({
              $replay_override_linked_flag: !0
            }), null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || FF.overrideLinkedFlag()
          }
          overrideSampling() {
            var FF, cF;
            this._lazyLoadedSessionRecording || null === (cF = this._persistence) || void 0 === cF || cF.register({
              $replay_override_sampling: !0
            }), null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || FF.overrideSampling()
          }
          overrideTrigger(FF) {
            var cF, IF;
            this._lazyLoadedSessionRecording || null === (IF = this._persistence) || void 0 === IF || IF.register({
              ["url" === FF ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (cF = this._lazyLoadedSessionRecording) || void 0 === cF || cF.overrideTrigger(FF)
          }
          get sdkDebugProperties() {
            var FF;
            const cF = {};
            for (const KF of Sk) {
              var IF;
              const FF = null === (IF = this._instance.sessionPersistence) || void 0 === IF ? void 0 : IF.get_property(KF);
              fI(FF) || (cF[KF] = FF)
            }
            return Vs(Vs({}, cF), (null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF ? void 0 : FF.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(FF, cF) {
            var IF;
            return !!(null === (IF = this._lazyLoadedSessionRecording) || void 0 === IF ? void 0 : IF.tryAddCustomEvent(FF, cF))
          }
          flushBeforeIdentityReset() {
            var FF, cF;
            null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || null === (cF = FF.flushBeforeIdentityReset) || void 0 === cF || cF.call(FF)
          }
        }
      },
      XQ = {
        autocapture: class extends Ik {
          constructor(FF) {
            super(new Kk(FF)), this.instance = FF
          }
        },
        historyAutocapture: class {
          constructor(FF) {
            this._isFlushingPageview = !1, this._instance = FF, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const FF = this._getCaptureOptions();
            return !!(FF.path || FF.search || this._shouldCaptureHashChanges(FF))
          }
          startIfEnabled() {
            this.isEnabled && (lu.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, lu.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Ec && Ec.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(FF) {
            var cF;
            if (!Ec || (null === (cF = Ec.history[FF]) || void 0 === cF ? void 0 : cF.__posthog_wrapped__)) return;
            const IF = this;
            ik(Ec.history, FF, (cF => function(KF, sF, AF) {
              var uF;
              IF._isUrlChanging(AF) && IF._flushPendingPageview(), cF.call(this, KF, sF, AF), IF._capturePageview(FF, !IF._isFlushingPageview && "popstate" !== (null == Ec || null === (uF = Ec.event) || void 0 === uF ? void 0 : uF.type))
            }))
          }
          _getCurrentLocation() {
            const FF = null == Ec ? void 0 : Ec.location;
            if (null == FF ? void 0 : FF.pathname) return {
              pathname: FF.pathname,
              search: FF.search,
              hash: FF.hash
            }
          }
          _getCaptureOptions() {
            const FF = this._instance.config.capture_pageview;
            return "history_change" === FF ? {
              path: !0
            } : RI(FF) ? FF : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(FF) {
            const cF = this._getCaptureOptions(),
              IF = this._lastLocation;
            return !(!IF || !(cF.path && FF.pathname !== IF.pathname || cF.search && FF.search !== IF.search || this._shouldCaptureHashChanges(cF) && FF.hash !== IF.hash))
          }
          _capturePageview(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              cF || this._flushPendingPageview();
              const IF = this._getCurrentLocation();
              if (!IF) return;
              if (this._hasLocationChanged(IF)) {
                const IF = () => this._instance.capture(Zc, {
                  navigation_type: FF
                });
                cF ? (this._pendingPageview = IF, Promise.resolve().then((() => this._flushPendingPageview()))) : IF()
              }
              this._lastLocation = IF
            } catch (cF) {
              lu.error(`Error capturing ${FF} pageview`, cF)
            }
          }
          _isUrlChanging(FF) {
            var cF, IF;
            return !(LI(FF) || !Ec) && (null === (cF = Ub(String(FF))) || void 0 === cF ? void 0 : cF.href) !== (null === (IF = Ec.location) || void 0 === IF ? void 0 : IF.href)
          }
          _flushPendingPageview() {
            const FF = this._pendingPageview;
            if (FF) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                FF()
              } catch (FF) {
                lu.error("Error capturing deferred pageview", FF)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const FF = () => {
              this._capturePageview("popstate")
            };
            Eu(Ec, "popstate", FF), this._popstateListener = () => {
              Ec && Ec.removeEventListener("popstate", FF)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const FF = () => {
              this._capturePageview("hashchange")
            };
            Eu(Ec, "hashchange", FF), this._hashchangeListener = () => {
              Ec && Ec.removeEventListener("hashchange", FF)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(FF) {
            var cF;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = FF, this._enabledServerSide = !!(null === (cF = this.instance.persistence) || void 0 === cF ? void 0 : cF.props[dF]), this.rageclicks = new gG(FF.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let FF = 5e3;
            return RI(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (FF = this._config.capture_heatmaps.flush_interval_milliseconds), FF
          }
          get isEnabled() {
            return LI(this._config.capture_heatmaps) ? LI(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Vk.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var FF;
              clearInterval(null !== (FF = this._flushInterval) && void 0 !== FF ? FF : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const cF = FF.config;
            if (!("heatmaps" in cF)) return;
            const IF = !!cF.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [dF]: IF
            }), this._enabledServerSide = IF, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const FF = this._buffer;
            return this._buffer = void 0, FF
          }
          _onDeadClick(FF) {
            tk(FF.originalEvent) && this._onClick(FF.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == vc ? void 0 : vc.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Ec && vc && (this._flushHandler = this._flush.bind(this), Eu(Ec, nc, this._flushHandler), this._onClickHandler = FF => this._onClick(FF || (null == Ec ? void 0 : Ec.event)), Eu(vc, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = FF => this._onMouseMove(FF || (null == Ec ? void 0 : Ec.event)), Eu(vc, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Mb(this.instance, pb, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Eu(vc, RF, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var FF;
            Ec && vc && (this._flushHandler && Ec.removeEventListener(nc, this._flushHandler), this._onClickHandler && vc.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && vc.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && vc.removeEventListener(RF, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (FF = this._deadClicksCapture) || void 0 === FF || FF.stop(), this._initialized = !1)
          }
          _getProperties(FF, cF) {
            const IF = this.instance.scrollManager.scrollY(),
              KF = this.instance.scrollManager.scrollX(),
              sF = this.instance.scrollManager.scrollElement(),
              AF = function(FF, cF, IF) {
                let KF = FF;
                for (; KF && ai(KF) && !qi(KF, "body");) {
                  if (KF === IF) return !1;
                  let iF;
                  try {
                    var sF, AF, uF;
                    iF = null === (sF = null !== (AF = null === (uF = KF.ownerDocument) || void 0 === uF ? void 0 : uF.defaultView) && void 0 !== AF ? AF : Ec) || void 0 === sF ? void 0 : sF.getComputedStyle(KF).position
                  } catch (FF) {
                    return !1
                  }
                  if (kI(cF, iF)) return !0;
                  KF = Zi(KF)
                }
                return !1
              }(Oi(FF), ["fixed", "sticky"], sF);
            return {
              x: FF.clientX + (AF ? 0 : KF),
              y: FF.clientY + (AF ? 0 : IF),
              target_fixed: AF,
              type: cF
            }
          }
          _onClick(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var IF;
            if (xi(FF.target) || !tk(FF)) return;
            const KF = this._getProperties(FF, cF);
            (null === (IF = this.rageclicks) || void 0 === IF ? void 0 : IF.isRageClick(FF.clientX, FF.clientY, (new Date).getTime())) && sb(Oi(FF), this.instance.config.rageclick) && this._capture(Vs(Vs({}, KF), {}, {
              type: "rageclick"
            })), this._capture(KF)
          }
          _onMouseMove(FF) {
            !xi(FF.target) && tk(FF) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(FF, "mousemove"))
            }), 500))
          }
          _capture(FF) {
            if (!Ec) return;
            const cF = this._config.disable_capture_url_hashes ? rs(Ec.location.href) : Ec.location.href,
              IF = this._config.custom_personal_data_properties,
              KF = this._config.mask_personal_data_properties ? [...Zb, ...IF || []] : [],
              sF = mb(cF, KF, Nb);
            this._buffer = this._buffer || {}, this._buffer[sF] || (this._buffer[sF] = []), this._buffer[sF].push(FF)
          }
          _flush() {
            this._buffer && !pI(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Mb,
        webVitalsAutocapture: class {
          constructor(FF) {
            var cF;
            this._instance = FF, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Vs({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((FF, cF) => Vs(Vs({}, FF), {}, {
                [`$web_vitals_${cF.name}_event`]: Vs({}, cF),
                [`$web_vitals_${cF.name}_value`]: cF.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = FF => {
              var cF;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, LI(null == FF ? void 0 : FF.name) || LI(null == FF ? void 0 : FF.value)) return void rk.error("Invalid metric received", FF);
              const IF = "string" == typeof FF.navigationURL ? FF.navigationURL : void 0,
                KF = this._maskedURL(IF);
              if (fI(KF)) return;
              const sF = CI(FF.navigationId) || "string" == typeof FF.navigationId ? `navigation:${FF.navigationId}` : `url:${KF}`;
              if (this._maxAllowedValue && FF.value >= this._maxAllowedValue) return void rk.error("Ignoring metric with value >= " + this._maxAllowedValue, FF);
              this._buffer.navigationKey !== sF && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), fI(this._buffer.navigationKey) && (this._buffer.navigationKey = sF, this._buffer.url = KF), this._buffer.firstMetricTimestamp = fI(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const AF = null === (cF = this._instance.sessionManager) || void 0 === cF ? void 0 : cF.checkAndGetSessionAndWindowId(!0),
                uF = Vs(Vs(Vs({}, FF), IF ? {
                  navigationURL: KF
                } : {}), {}, {
                  $current_url: KF,
                  timestamp: Date.now()
                });
              if (delete uF.entries, RI(FF.attribution) && this.attributionMetrics.indexOf(FF.name) > -1) {
                const cF = {};
                for (const IF of Yk) {
                  const KF = "url" === IF && "string" == typeof FF.attribution[IF] ? this._maskedURL(FF.attribution[IF]) : FF.attribution[IF];
                  fI(KF) || (cF[IF] = KF)
                }
                uF.attribution = cF
              } else delete uF.attribution;
              fI(AF) || (uF.$session_id = AF.sessionId, uF.$window_id = AF.windowId), this._buffer.metrics.push(uF), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let FF, cF, IF, KF, sF = !1;
              const AF = iI.__PosthogExtensions__,
                uF = null == AF ? void 0 : AF.postHogWebVitalsCallbacksByFlavor,
                iF = (null == uF ? void 0 : uF[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && fI(uF) ? null == AF ? void 0 : AF.postHogWebVitalsCallbacks : void 0);
              if (!fI(iF)) {
                const AF = iF.withoutAttribution,
                  uF = this.attributionMetrics;
                sF = !fI(AF), FF = uF.indexOf("LCP") > -1 ? iF.onLCP : (null == AF ? void 0 : AF.onLCP) || iF.onLCP, cF = uF.indexOf("CLS") > -1 ? iF.onCLS : (null == AF ? void 0 : AF.onCLS) || iF.onCLS, IF = uF.indexOf("FCP") > -1 ? iF.onFCP : (null == AF ? void 0 : AF.onFCP) || iF.onFCP, KF = uF.indexOf("INP") > -1 ? iF.onINP : (null == AF ? void 0 : AF.onINP) || iF.onINP
              }
              if (!(FF && cF && IF && KF)) return void rk.error("web vitals callbacks not loaded - not starting");
              const bF = {
                  reportSoftNavs: this.useSoftNavs
                },
                oF = sF && this.attributionMetrics.indexOf("INP") > -1 ? Vs(Vs({}, bF), {}, {
                  includeProcessedEventEntries: !1
                }) : bF;
              this.allowedMetrics.indexOf("LCP") > -1 && FF(this._addToBuffer.bind(this), bF), this.allowedMetrics.indexOf("CLS") > -1 && cF(this._addToBuffer.bind(this), bF), this.allowedMetrics.indexOf("FCP") > -1 && IF(this._addToBuffer.bind(this), bF), this.allowedMetrics.indexOf("INP") > -1 && KF(this._addToBuffer.bind(this), oF), this._initialized = !0
            }, this._enabledServerSide = !!(null === (cF = this._instance.persistence) || void 0 === cF ? void 0 : cF.props[HF]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var FF, cF;
            const IF = RI(this._perfConfig) ? null === (FF = this._perfConfig) || void 0 === FF ? void 0 : FF.web_vitals_allowed_metrics : void 0;
            return LI(IF) ? (null === (cF = this._instance.persistence) || void 0 === cF ? void 0 : cF.props.$web_vitals_allowed_metrics) || kk : IF
          }
          get flushToCaptureTimeoutMs() {
            return (RI(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const FF = RI(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return aI(FF) ? FF ? kk : [] : VI(FF) ? FF : Qk
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const FF = RI(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != FF && FF
          }
          get _maxAllowedValue() {
            const FF = RI(this._perfConfig) && CI(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Gk;
            return FF > 0 && 6e4 >= FF ? Gk : FF
          }
          get isEnabled() {
            const FF = null == FI ? void 0 : FI.protocol;
            if ("http:" !== FF && "https:" !== FF) return rk.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const cF = RI(this._perfConfig) ? this._perfConfig.web_vitals : aI(this._perfConfig) ? this._perfConfig : void 0;
            return aI(cF) ? cF : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (rk.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const cF = FF.config;
            if (!("capturePerformance" in cF)) return;
            const IF = RI(cF.capturePerformance) && !!cF.capturePerformance.web_vitals,
              KF = RI(cF.capturePerformance) ? cF.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [HF]: IF
            }), this._instance.persistence.register({
              [mF]: KF
            })), this._enabledServerSide = IF, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(FF) {
            var cF;
            const IF = iI.__PosthogExtensions__,
              KF = this._callbackFlavor,
              sF = null == IF ? void 0 : IF.postHogWebVitalsCallbacksByFlavor;
            (null == sF ? void 0 : sF[KF]) || "web-vitals" === KF && fI(sF) && (null == IF ? void 0 : IF.postHogWebVitalsCallbacks) ? FF() : null == IF || null === (cF = IF.loadExternalDependency) || void 0 === cF || cF.call(IF, this._instance, KF, (cF => {
              cF ? rk.error("failed to load script", cF) : FF()
            }))
          }
          _maskedURL(FF) {
            const cF = FF || (null == Ec ? void 0 : Ec.location.href);
            if (!cF) return void rk.error("Could not determine current URL");
            const IF = this._instance.config.disable_capture_url_hashes ? rs(cF) : cF,
              KF = this._instance.config.custom_personal_data_properties,
              sF = this._instance.config.mask_personal_data_properties ? [...Zb, ...KF || []] : [];
            return mb(IF, sF, Nb)
          }
        }
      },
      yQ = {
        exceptionObserver: class {
          constructor(FF) {
            var cF;
            this._startCapturing = () => {
              var FF;
              if (!Ec || !this.isEnabled || !(null === (FF = iI.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.errorWrappingFunctions)) return;
              const cF = iI.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                IF = iI.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                KF = iI.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = cF(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = IF(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = KF(this.captureException.bind(this)))
              } catch (FF) {
                sk.error("failed to start", FF), this._stopCapturing()
              }
            }, this._instance = FF, this._remoteEnabled = !!(null === (cF = this._instance.persistence) || void 0 === cF ? void 0 : cF.props[XF]), this._rateLimiter = new wI(Vs(Vs({}, function() {
              let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var cF, IF, KF, sF;
              return {
                refillRate: null !== (cF = null !== (IF = FF.exceptionRateLimiterRefillRate) && void 0 !== IF ? IF : FF.__exceptionRateLimiterRefillRate) && void 0 !== cF ? cF : 1,
                bucketSize: null !== (KF = null !== (sF = FF.exceptionRateLimiterBucketSize) && void 0 !== sF ? sF : FF.__exceptionRateLimiterBucketSize) && void 0 !== KF ? KF : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: sk
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const FF = this._instance.config.capture_exceptions;
            let cF = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return RI(FF) ? cF = Vs(Vs({}, cF), FF) : (fI(FF) ? this._remoteEnabled : FF) && (cF = Vs(Vs({}, cF), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), cF
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (sk.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(FF) {
            var cF, IF, KF;
            (null === (cF = iI.__PosthogExtensions__) || void 0 === cF ? void 0 : cF.errorWrappingFunctions) ? FF(): null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (KF = IF.loadExternalDependency) || void 0 === KF || KF.call(IF, this._instance, "exception-autocapture", (cF => {
              if (cF) return sk.error("failed to load script", cF);
              FF()
            }))
          }
          _stopCapturing() {
            var FF, cF, IF;
            null === (FF = this._unwrapOnError) || void 0 === FF || FF.call(this), this._unwrapOnError = void 0, null === (cF = this._unwrapUnhandledRejection) || void 0 === cF || cF.call(this), this._unwrapUnhandledRejection = void 0, null === (IF = this._unwrapConsoleError) || void 0 === IF || IF.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const cF = FF.config;
            "autocaptureExceptions" in cF && (this._remoteEnabled = !!cF.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [XF]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(FF) {
            try {
              var cF, IF, KF;
              const sF = null !== (cF = null == FF || null === (IF = FF.$exception_list) || void 0 === IF || null === (IF = IF[0]) || void 0 === IF ? void 0 : IF.type) && void 0 !== cF ? cF : "Exception";
              if (this._rateLimiter.consumeRateLimit(sF)) return void sk.info("Skipping exception capture because of client rate limiting.", {
                exception: sF
              });
              null === (KF = this._instance.exceptions) || void 0 === KF || KF.sendExceptionEvent(FF)
            } catch (FF) {}
          }
        },
        exceptions: class {
          constructor(FF) {
            var cF, IF;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Ds([new Es, new uA, new Ws, new gs, new sA, new KA, new FA, new AA], function(FF) {
              for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
              return function(cF) {
                let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const sF = [],
                  AF = cF.split("\n"),
                  uF = Math.min(AF.length, KF + 1e3),
                  iF = [];
                for (let rF = KF; uF > rF; rF++) {
                  const cF = AF[rF];
                  if (cF.length > 1024) continue;
                  const KF = Os.test(cF) ? cF.replace(Os, "$1") : cF;
                  if (!KF.match(/\S*Error: /)) {
                    for (const cF of IF) {
                      const IF = cF(KF, FF);
                      if (IF) {
                        sF.push(IF);
                        const FF = hs(sF);
                        if (FF) {
                          for (let cF = iF.length - 1; cF >= 0; cF--) {
                            const IF = iF[cF];
                            if (FF.start >= IF.start + IF.length) break;
                            iF.pop()
                          }
                          iF.push(FF)
                        }
                        break
                      }
                    }
                    if (Ns(sF, iF) >= 50) break
                  }
                }
                const bF = [...iF].sort(((FF, cF) => cF.start - FF.start)),
                  oF = bF[bF.length - 1];
                if (oF) {
                  const FF = ns(sF, oF);
                  sF.splice(oF.start - FF, FF);
                  for (const cF of bF) cF.start -= FF
                }
                for (const FF of bF) ms(sF, FF);
                return iF.some((FF => 0 === FF.start && sF.length === FF.length)) && function(FF) {
                    const cF = FF.map((FF => `${FF.function}|${FF.filename}|${FF.lineno}|${FF.colno}|${FF.module}`));
                    let IF = 0;
                    for (let KF = 1; cF.length > KF; KF++) ws(cF, KF, IF) && (IF = KF);
                    FF.push(...FF.splice(0, IF))
                  }(sF),
                  function(FF) {
                    if (!FF.length) return [];
                    const cF = Array.from(FF);
                    return cF.reverse(), cF.slice(0, 50).map((FF => {
                      return Vs(Vs({}, FF), {}, {
                        filename: FF.filename || (IF = cF, IF[IF.length - 1] || {}).filename,
                        function: FF.function || "?"
                      });
                      var IF
                    }))
                  }(sF)
              }
            }("web:javascript", Xs, Hs)), this._instance = FF, this._suppressionRules = null !== (cF = null === (IF = this._instance.persistence) || void 0 === IF ? void 0 : IF.get_property("$error_tracking_suppression_rules")) && void 0 !== cF ? cF : [], this._exceptionStepsConfig = GA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new kA(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = GA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(FF) {
            var cF, IF, KF;
            if (!FF.ok) return;
            const sF = FF.config;
            if (!("errorTracking" in sF)) return;
            const AF = null !== (cF = null === (IF = sF.errorTracking) || void 0 === IF ? void 0 : IF.suppressionRules) && void 0 !== cF ? cF : [],
              uF = null === (KF = sF.errorTracking) || void 0 === KF ? void 0 : KF.captureExtensionExceptions;
            this._suppressionRules = AF, this._instance.persistence && this._instance.persistence.register({
              [yF]: this._suppressionRules,
              [lF]: uF
            })
          }
          get _captureExtensionExceptions() {
            var FF;
            const cF = !!this._instance.get_property(lF),
              IF = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (FF = null != IF ? IF : cF) && void 0 !== FF && FF
          }
          buildProperties(FF, cF) {
            return this._errorPropertiesBuilder.buildFromUnknown(FF, {
              syntheticException: null == cF ? void 0 : cF.syntheticException,
              mechanism: {
                handled: null == cF ? void 0 : cF.handled
              }
            })
          }
          addExceptionStep(FF, cF) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!MI(FF) || 0 === FF.trim().length) return void vk.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: IF,
                droppedKeys: KF
              } = function(FF) {
                if (!FF) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const cF = [];
                return {
                  sanitizedProperties: Object.keys(FF).reduce(((IF, KF) => oA.has(KF) ? (cF.push(KF), IF) : (IF[KF] = FF[KF], IF)), {}),
                  droppedKeys: cF
                }
              }(this._coerceExceptionStepProperties(cF));
              KF.length > 0 && vk.warn("Ignoring reserved exception step fields", {
                droppedKeys: KF
              }), this._exceptionStepsBuffer.add(Vs({
                [iA]: FF,
                [bA]: (new Date).toISOString()
              }, IF))
            } catch (FF) {
              vk.error("Failed to add exception step. Ignoring breadcrumb.", FF)
            }
          }
          sendExceptionEvent(FF) {
            try {
              const cF = FF.$exception_list;
              if (this._isExceptionList(cF)) {
                if (this._matchesSuppressionRule(cF)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void vk.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(cF)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void vk.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(cF)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void vk.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(cF)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void vk.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const IF = this._exceptionStepsConfig.enabled && LI(FF.$exception_steps) ? this._addBufferedExceptionSteps(FF) : FF,
                KF = function() {
                  if ("u" > typeof process) {
                    var FF;
                    const cF = null === (FF = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === FF ? void 0 : FF.trim();
                    if (cF) return cF
                  }
                  const cF = globalThis._posthogReleaseId;
                  return "string" == typeof cF && cF.length > 0 ? cF : void 0
                }();
              KF && (IF.$release_id = KF);
              try {
                const FF = this._instance.capture("$exception", IF, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return FF && this._exceptionStepsBuffer.clear(), FF
              } catch (FF) {
                return Wk(FF) || vk.error("Failed to capture exception event. Dropping this exception.", FF), void this._exceptionStepsBuffer.clear()
              }
            } catch (FF) {
              return void(Wk(FF) || vk.error("Failed to process exception event. Ignoring this exception.", FF))
            }
          }
          _addBufferedExceptionSteps(FF) {
            try {
              const cF = this._exceptionStepsBuffer.getAttachable();
              return 0 === cF.length ? FF : Vs(Vs({}, FF), {}, {
                $exception_steps: cF
              })
            } catch (sF) {
              return vk.error("Failed to read buffered exception steps. Capturing exception without steps.", sF), FF
            }
          }
          _addDroppedExceptionStep(FF) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [iA]: FF,
              [bA]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(FF) {
            return RI(FF) ? Vs({}, FF) : {}
          }
          _getExceptionStepsConfig() {
            var FF, cF;
            return null !== (FF = null === (cF = this._instance.config.error_tracking) || void 0 === cF ? void 0 : cF.exception_steps) && void 0 !== FF ? FF : {}
          }
          _matchesSuppressionRule(FF) {
            if (0 === FF.length) return !1;
            try {
              const cF = FF.reduce(((FF, cF) => {
                let {
                  type: IF,
                  value: KF
                } = cF;
                return MI(IF) && IF.length > 0 && FF.$exception_types.push(IF), MI(KF) && KF.length > 0 && FF.$exception_values.push(KF), FF
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((FF => {
                const IF = FF.values.map((FF => {
                  const IF = iG[FF.operator],
                    KF = cF[FF.key];
                  if (!IF || !KF) return !1;
                  const sF = VI(FF.value) ? FF.value : [FF.value];
                  return sF.length > 0 && IF(sF, KF)
                }));
                return "OR" === FF.type ? IF.some(Boolean) : IF.every(Boolean)
              }))
            } catch (FF) {
              return vk.warn("Failed to evaluate suppression rules. Capturing the exception.", FF), !1
            }
          }
          _isExtensionException(FF) {
            const cF = FF.flatMap((FF => {
                var cF, IF;
                return null !== (cF = null === (IF = FF.stacktrace) || void 0 === IF ? void 0 : IF.frames) && void 0 !== cF ? cF : []
              })),
              IF = cF.filter((FF => {
                let {
                  filename: cF
                } = FF;
                return !!cF && IQ.some((FF => cF.startsWith(FF)))
              }));
            return 0 !== IF.length && (!IF.every((FF => {
              let {
                filename: cF
              } = FF;
              return !!cF && cF.startsWith(FQ)
            })) || FF.some((FF => {
              let {
                type: cF,
                value: IF
              } = FF;
              return "NoResponse" === cF || MI(IF) && cQ.some((FF => {
                let {
                  value: cF,
                  exact: KF
                } = FF;
                return KF ? IF === cF : IF.includes(cF)
              }))
            })) && !cF.some((FF => {
              let {
                in_app: cF,
                filename: IF
              } = FF;
              return cF && !(null == IF ? void 0 : IF.startsWith(FQ))
            })))
          }
          _isInjectedBrowserScriptException(FF) {
            return FF.some((FF => {
              let {
                value: cF
              } = FF;
              return MI(cF) && KQ.some((FF => cF.includes(FF)))
            }))
          }
          _isPostHogException(FF) {
            if (FF.length > 0) {
              var cF, IF, KF, sF;
              const AF = null !== (cF = null === (IF = FF[0].stacktrace) || void 0 === IF ? void 0 : IF.frames) && void 0 !== cF ? cF : [],
                uF = AF[AF.length - 1];
              return null !== (KF = null == uF || null === (sF = uF.filename) || void 0 === sF ? void 0 : sF.includes("posthog.com/static")) && void 0 !== KF && KF
            }
            return !1
          }
          _isExceptionList(FF) {
            return !LI(FF) && VI(FF)
          }
        }
      },
      lQ = Vs({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(FF) {
            this._productTourManager = null, this._cachedTours = null, this._instance = FF
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const cF = FF.config;
            if ("productTours" in cF) {
              var IF, KF;
              if (this._persistence && this._persistence.register({
                  [UF]: !!cF.productTours
                }), !pk(this._instance)) return !this._productTourManager && LI(null === (IF = this._persistence) || void 0 === IF ? void 0 : IF.props.ph_product_tours) || Rk.info("product tours disabled; stopping and clearing cached tours"), null === (KF = this._productTourManager) || void 0 === KF || KF.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && pk(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(FF) {
            var cF, IF, KF;
            (null === (cF = iI.__PosthogExtensions__) || void 0 === cF ? void 0 : cF.generateProductTours) ? FF(): null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (KF = IF.loadExternalDependency) || void 0 === KF || KF.call(IF, this._instance, "product-tours", (cF => {
              cF ? Rk.error("Could not load product tours script", cF) : FF()
            }))
          }
          _startProductTours() {
            var FF;
            !this._productTourManager && (null === (FF = iI.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.generateProductTours) && (this._productTourManager = iI.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (VI(this._cachedTours) && !cF) return void FF(this._cachedTours, {
              isLoaded: !0
            });
            const IF = this._persistence;
            if (IF) {
              const KF = IF.props[Gc];
              if (VI(KF) && !cF) return this._cachedTours = KF, void FF(KF, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: cF => {
                if (!pk(this._instance)) return void FF([], {
                  isLoaded: !0
                });
                const KF = cF.statusCode;
                if (200 !== KF || !cF.json) {
                  const IF = `Product Tours API could not be loaded, status: ${KF}`;
                  return 0 === KF ? cF.error || Rk.warn(IF) : Rk.error(IF), void FF([], {
                    isLoaded: !1,
                    error: IF
                  })
                }
                const sF = VI(cF.json.product_tours) ? cF.json.product_tours : [];
                this._cachedTours = sF, IF && IF.register({
                  [Gc]: sF
                }), FF(sF, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(FF) {
            LI(this._productTourManager) ? FF([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(FF)
          }
          showProductTour(FF) {
            var cF;
            null === (cF = this._productTourManager) || void 0 === cF || cF.showTourById(FF)
          }
          previewTour(FF) {
            this._productTourManager ? this._productTourManager.previewTour(FF) : this._loadScript((() => {
              var cF;
              this._startProductTours(), null === (cF = this._productTourManager) || void 0 === cF || cF.previewTour(FF)
            }))
          }
          dismissProductTour() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.nextStep()
          }
          previousStep() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.previousStep()
          }
          clearCache() {
            var FF;
            this._cachedTours = null, null === (FF = this._persistence) || void 0 === FF || FF.unregister("ph_product_tours")
          }
          resetTour(FF) {
            var cF;
            null === (cF = this._productTourManager) || void 0 === cF || cF.resetTour(FF)
          }
          resetAllTours() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.resetAllTours()
          }
          cancelPendingTour(FF) {
            var cF;
            null === (cF = this._productTourManager) || void 0 === cF || cF.cancelPendingTour(FF)
          }
        }
      }, TQ),
      HQ = {
        siteApps: class {
          constructor(FF) {
            this._instance = FF, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(FF, cF) {
            if (!cF) return;
            const IF = this.globalsForEvent(cF);
            this._bufferedInvocations.push(IF), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var FF;
            return null === (FF = iI._POSTHOG_REMOTE_CONFIG) || void 0 === FF || null === (FF = FF[this._instance.config.token]) || void 0 === FF ? void 0 : FF.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const FF = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                FF(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(FF) {
            var cF, IF, KF, sF, AF, uF, iF;
            if (!FF) throw new Error("Event payload is required");
            const bF = {},
              oF = this._instance.get_property("$groups") || [],
              rF = this._instance.get_property("$stored_group_properties") || {};
            for (const [QF, YF] of Object.entries(rF)) bF[QF] = {
              id: oF[QF],
              type: QF,
              properties: YF
            };
            const {
              $set_once: GF,
              $set: kF
            } = FF;
            return {
              event: Vs(Vs({}, LA(FF, fk)), {}, {
                properties: Vs(Vs(Vs({}, FF.properties), kF ? {
                  $set: Vs(Vs({}, null !== (cF = null === (IF = FF.properties) || void 0 === IF ? void 0 : IF.$set) && void 0 !== cF ? cF : {}), kF)
                } : {}), GF ? {
                  $set_once: Vs(Vs({}, null !== (KF = null === (sF = FF.properties) || void 0 === sF ? void 0 : sF.$set_once) && void 0 !== KF ? KF : {}), GF)
                } : {}),
                elements_chain: null !== (AF = null === (uF = FF.properties) || void 0 === uF ? void 0 : uF.$elements_chain) && void 0 !== AF ? AF : "",
                distinct_id: null === (iF = FF.properties) || void 0 === iF ? void 0 : iF.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: bF
            }
          }
          _prepareElementForSiteApp(FF) {
            var cF;
            const IF = null === (cF = FF.tagName) || void 0 === cF ? void 0 : cF.toLowerCase();
            return "style" === IF && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(FF) || (Mk.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === IF && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(FF) || (Mk.error("prepare_external_dependency_script returned null"), null) : FF
          }
          _patchSiteAppElementInsertionMethods() {
            var FF, cF, IF, KF, sF, AF, uF, iF;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const bF = null == vc ? void 0 : vc.defaultView,
              oF = null == bF || null === (FF = bF.Node) || void 0 === FF ? void 0 : FF.prototype;
            if (!bF || !oF) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const rF = [],
              GF = this,
              kF = new WeakSet,
              QF = (FF, cF, IF) => {
                if (!(null == FF ? void 0 : FF[cF])) return;
                const KF = FF[cF];
                FF[cF] = IF(KF), rF.push((() => {
                  FF[cF] = KF
                }))
              },
              YF = FF => {
                if (kF.has(FF)) return FF;
                const cF = GF._prepareElementForSiteApp(FF);
                return cF && kF.add(cF), cF
              },
              zF = FF => FF.map((FF => "string" == typeof FF ? FF : YF(FF))).filter((FF => !DI(FF)));
            return QF(oF, "appendChild", (FF => function(cF) {
              const IF = YF(cF);
              return IF ? FF.call(this, IF) : cF
            })), QF(oF, "insertBefore", (FF => function(cF, IF) {
              const KF = YF(cF);
              return KF ? FF.call(this, KF, IF) : cF
            })), QF(oF, "replaceChild", (FF => function(cF, IF) {
              const KF = YF(cF);
              return KF ? FF.call(this, KF, IF) : IF
            })), [null === (cF = bF.Element) || void 0 === cF ? void 0 : cF.prototype, null === (IF = bF.Document) || void 0 === IF ? void 0 : IF.prototype, null === (KF = bF.DocumentFragment) || void 0 === KF ? void 0 : KF.prototype].forEach((FF => {
              QF(FF, "append", (FF => function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                return FF.apply(this, zF(IF))
              })), QF(FF, "prepend", (FF => function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                return FF.apply(this, zF(IF))
              }))
            })), [null === (sF = bF.Element) || void 0 === sF ? void 0 : sF.prototype, null === (AF = bF.CharacterData) || void 0 === AF ? void 0 : AF.prototype, null === (uF = bF.DocumentType) || void 0 === uF ? void 0 : uF.prototype].forEach((FF => {
              QF(FF, "before", (FF => function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                return FF.apply(this, zF(IF))
              })), QF(FF, "after", (FF => function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                return FF.apply(this, zF(IF))
              })), QF(FF, "replaceWith", (FF => function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                const sF = zF(IF);
                return IF.length && !sF.length ? void 0 : FF.apply(this, sF)
              }))
            })), QF(null === (iF = bF.Element) || void 0 === iF ? void 0 : iF.prototype, "insertAdjacentElement", (FF => function(cF, IF) {
              const KF = YF(IF);
              return KF ? FF.call(this, cF, KF) : null
            })), this._restoreSiteAppElementPatches = () => {
              rF.forEach((FF => FF())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let FF = !1;
            return () => {
              var cF;
              FF || (FF = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (cF = this._restoreSiteAppElementPatches) || void 0 === cF || cF.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(FF) {
            let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const IF = this._patchSiteAppElementInsertionMethods();
            try {
              const KF = FF(IF);
              return cF && IF(), KF
            } catch (FF) {
              throw IF(), FF
            }
          }
          setupSiteApp(FF) {
            const cF = this.apps[FF.id],
              IF = () => {
                var IF;
                !cF.errored && this._bufferedInvocations.length && (Mk.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${FF.id}`), this._bufferedInvocations.forEach((FF => this._runWithPreparedSiteAppElements((() => {
                  var IF;
                  return null === (IF = cF.processEvent) || void 0 === IF ? void 0 : IF.call(cF, FF)
                })))), cF.processedBuffer = !0), Object.values(this.apps).every((FF => FF.processedBuffer || FF.errored)) && (null === (IF = this._stopBuffering) || void 0 === IF || IF.call(this))
              };
            let KF = !1;
            const sF = sF => {
              cF.errored = !sF, cF.loaded = !0, Mk.info(`Site app with id ${FF.id} ${sF?"loaded":"errored"}`), KF && IF()
            };
            try {
              const {
                processEvent: IF
              } = this._runWithPreparedSiteAppElements((cF => FF.init({
                posthog: this._instance,
                callback(FF) {
                  cF(), sF(FF)
                }
              })), !1);
              IF && (cF.processEvent = IF), KF = !0
            } catch (cF) {
              Mk.error(ek + FF.id, cF), sF(!1)
            }
            if (KF && cF.loaded) try {
              IF()
            } catch (IF) {
              Mk.error(`Error while processing buffered events PostHog app with config id ${FF.id}`, IF), cF.errored = !0
            }
          }
          _setupSiteApps() {
            const FF = this.siteAppLoaders || [];
            for (const cF of FF) this.apps[cF.id] = {
              id: cF.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const cF of FF) this.setupSiteApp(cF)
          }
          _onCapturedEvent(FF) {
            if (0 === Object.keys(this.apps).length) return;
            const cF = this.globalsForEvent(FF);
            for (const IF of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var FF;
                return null === (FF = IF.processEvent) || void 0 === FF ? void 0 : FF.call(IF, cF)
              }))
            } catch (cF) {
              Mk.error(`Error while processing event ${FF.event} for site app ${IF.id}`, cF)
            }
          }
          onRemoteConfig(FF) {
            var cF, IF, KF;
            if (null === (cF = this.siteAppLoaders) || void 0 === cF ? void 0 : cF.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (FF => this._onCapturedEvent(FF)))) : void Mk.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (IF = this._stopBuffering) || void 0 === IF || IF.call(this), !FF.ok) return;
            const sF = FF.config;
            if (null === (KF = sF.siteApps) || void 0 === KF ? void 0 : KF.length)
              if (this.isEnabled)
                for (const {
                    id: iF,
                    url: bF
                  }
                  of sF.siteApps) {
                  var AF, uF;
                  iI[`__$$ph_site_app_${iF}`] = this._instance, null === (AF = iI.__PosthogExtensions__) || void 0 === AF || null === (uF = AF.loadSiteApp) || void 0 === uF || uF.call(AF, this._instance, bF, (FF => {
                    if (FF) return Mk.error(ek + iF, FF)
                  }))
                } else Mk.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      OQ = {
        tracingHeaders: class {
          constructor(FF) {
            this._instance = FF, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const FF = this._syncHostnamesForPatch();
              var cF, IF;
              FF ? (fI(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (cF = iI.__PosthogExtensions__) || void 0 === cF || null === (cF = cF.tracingHeadersPatchFns) || void 0 === cF ? void 0 : cF._patchXHR(FF, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), fI(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (IF = IF.tracingHeadersPatchFns) || void 0 === IF ? void 0 : IF._patchFetch(FF, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(FF) {
            var cF, IF, KF;
            (null === (cF = iI.__PosthogExtensions__) || void 0 === cF ? void 0 : cF.tracingHeadersPatchFns) ? FF(): null === (IF = iI.__PosthogExtensions__) || void 0 === IF || null === (KF = IF.loadExternalDependency) || void 0 === KF || KF.call(IF, this._instance, "tracing-headers", (cF => {
              if (cF) return bk.error("failed to load script", cF);
              FF()
            }))
          }
          _getConfiguredHostnames() {
            var FF, cF;
            return null !== (FF = null !== (cF = this._instance.config.tracing_headers) && void 0 !== cF ? cF : this._instance.config.addTracingHeaders) && void 0 !== FF ? FF : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const FF = this._getConfiguredHostnames();
            return VI(FF) ? (VI(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...FF) : this._hostnamesForPatch = [...FF], FF.length > 0 ? this._hostnamesForPatch : void 0) : (VI(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = FF || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var FF, cF;
            null === (FF = this._restoreXHRPatch) || void 0 === FF || FF.call(this), null === (cF = this._restoreFetchPatch) || void 0 === cF || cF.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      UQ = Vs({
        surveys: class extends xk {
          constructor(FF) {
            var cF;
            super(new Xk(FF), (cF = FF, {
              get projectToken() {
                return cF.config.token
              },
              kv: new dk(cF)
            })), this._instance = FF
          }
          _sendSurveysRequest(FF, cF) {
            const IF = cF.query ? Cr(FF, cF.query) : FF;
            return new Promise((FF => {
              var KF;
              this._instance._send_request({
                method: cF.method,
                url: this._instance.requestRouter.endpointFor(null !== (KF = cF.target) && void 0 !== KF ? KF : "api", IF),
                data: cF.body,
                headers: cF.headers,
                timeout: cF.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: cF.transport,
                compression: cF.compression,
                timestampMode: cF.sentAt,
                callback: FF
              })
            }))
          }
        }
      }, TQ),
      hQ = {
        toolbar: class {
          constructor(FF) {
            this.instance = FF
          }
          _setToolbarState(FF) {
            iI.ph_toolbar_state = FF
          }
          _getToolbarState() {
            var FF;
            return null !== (FF = iI.ph_toolbar_state) && void 0 !== FF ? FF : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var KF, sF;
            if (gu(this.instance.config)) return !1;
            if (!Ec || !vc) return !1;
            FF = null !== (KF = FF) && void 0 !== KF ? KF : Ec.location, IF = null !== (sF = IF) && void 0 !== sF ? sF : Ec.history;
            try {
              if (!cF) {
                try {
                  Ec.localStorage.setItem("test", "test"), Ec.localStorage.removeItem("test")
                } catch (FF) {
                  return !1
                }
                cF = null == Ec ? void 0 : Ec.localStorage
              }
              const KF = yk || nb(FF.hash, "__posthog") || nb(FF.hash, "state");
              let sF;
              const AF = KF ? Gs((() => JSON.parse(atob(decodeURIComponent(KF))))) || Gs((() => JSON.parse(decodeURIComponent(KF)))) : null;
              return AF && "ph_authorize" === AF.action ? (sF = AF, sF.source = "url", sF && Object.keys(sF).length > 0 && (AF.desiredHash ? FF.hash = AF.desiredHash : IF ? IF.replaceState(IF.state, "", FF.pathname + FF.search) : FF.hash = "")) : (sF = JSON.parse(cF.getItem(lk) || "{}"), sF.source = "localstorage", delete sF.userIntent), !(!sF.token || this.instance.config.token !== sF.token || (this.loadToolbar(sF), 0))
            } catch (FF) {
              return !1
            }
          }
          _callLoadToolbar(FF) {
            const cF = iI.ph_load_toolbar || iI.ph_load_editor;
            !LI(cF) && tI(cF) ? cF(FF, this.instance) : Hk.warn("No toolbar load function found")
          }
          loadToolbar(FF) {
            const cF = !!(null == vc ? void 0 : vc.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Ec || cF) return !1;
            const IF = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              KF = Vs(Vs({
                token: this.instance.config.token
              }, FF), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, IF ? {
                instrument: !1
              } : {});
            if (Ec.localStorage.setItem(lk, JSON.stringify(Vs(Vs({}, KF), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(KF);
            else if (0 === this._getToolbarState()) {
              var sF, AF;
              this._setToolbarState(1), null === (sF = iI.__PosthogExtensions__) || void 0 === sF || null === (AF = sF.loadExternalDependency) || void 0 === AF || AF.call(sF, this.instance, "toolbar", (FF => {
                if (FF) return Hk.error("[Toolbar] Failed to load", FF), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(KF)
              })), Eu(Ec, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(KF)
              }))
            }
            return !0
          }
          _loadEditor(FF) {
            return this.loadToolbar(FF)
          }
          maybeLoadEditor() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(FF, cF, IF)
          }
        }
      },
      mQ = Vs({
        experiments: class FF {
          get _config() {
            return this._instance.config
          }
          constructor(cF) {
            var IF = this;
            this._instance = cF, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              IF.getWebExperiments((cF => {
                FF._logInfo("retrieved web experiments from the server"), IF._flagToExperiments = new Map, cF.forEach((cF => {
                  if (cF.feature_flag_key) {
                    var KF;
                    IF._flagToExperiments && (FF._logInfo("setting flag key ", cF.feature_flag_key, " to web experiment ", cF), null === (KF = IF._flagToExperiments) || void 0 === KF || KF.set(cF.feature_flag_key, cF));
                    const sF = IF._instance.getFeatureFlag(cF.feature_flag_key);
                    MI(sF) && cF.variants[sF] && IF._applyTransforms(cF.name, sF, cF.variants[sF].transforms)
                  } else if (cF.variants)
                    for (const sF in cF.variants) {
                      const KF = cF.variants[sF];
                      FF._matchesTestVariant(KF, IF._instance) && IF._applyTransforms(cF.name, sF, KF.transforms)
                    }
                }))
              }), cF)
            }, this._instance.onFeatureFlags((FF => {
              this.onFeatureFlags(FF)
            }))
          }
          initialize() {}
          onFeatureFlags(cF) {
            if (this._is_bot()) FF._logInfo(sQ);
            else if (!this._config.disable_web_experiments) {
              if (LI(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              FF._logInfo("applying feature flags", cF), cF.forEach((FF => {
                var cF;
                if (this._flagToExperiments && (null === (cF = this._flagToExperiments) || void 0 === cF ? void 0 : cF.has(FF))) {
                  var IF;
                  const cF = this._instance.getFeatureFlag(FF),
                    KF = null === (IF = this._flagToExperiments) || void 0 === IF ? void 0 : IF.get(FF);
                  cF && (null == KF ? void 0 : KF.variants[cF]) && this._applyTransforms(KF.name, cF, KF.variants[cF].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const cF = FF.getWindowLocation();
            if (null == cF ? void 0 : cF.search) {
              const IF = hb(null == cF ? void 0 : cF.search, "__experiment_id"),
                KF = hb(null == cF ? void 0 : cF.search, "__experiment_variant");
              IF && KF && (FF._logInfo(`previewing web experiments ${IF} && ${KF}`), this.getWebExperiments((FF => {
                this._showPreviewWebExperiment(parseInt(IF), KF, FF)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(FF, cF, IF) {
            if (this._config.disable_web_experiments && !IF) return FF([]);
            const KF = this._instance.get_property("$web_experiments");
            if (KF && !cF) return FF(KF);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: cF => FF(200 === cF.statusCode && cF.json && cF.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(cF, IF, KF) {
            const sF = KF.filter((FF => FF.id === cF));
            sF && sF.length > 0 && (FF._logInfo(`Previewing web experiment [${sF[0].name}] with variant [${IF}]`), this._applyTransforms(sF[0].name, IF, sF[0].variants[IF].transforms))
          }
          static _matchesTestVariant(cF, IF) {
            return !LI(cF.conditions) && FF._matchUrlConditions(cF, IF) && FF._matchUTMConditions(cF)
          }
          static _matchUrlConditions(cF, IF) {
            var KF;
            if (LI(cF.conditions) || LI(null === (KF = cF.conditions) || void 0 === KF ? void 0 : KF.url)) return !0;
            const sF = FF.getWindowLocation();
            if (sF) {
              var AF, uF, iF;
              const FF = Ci(IF, sF.href);
              return !(null === (AF = cF.conditions) || void 0 === AF ? void 0 : AF.url) || AQ[null !== (uF = null === (iF = cF.conditions) || void 0 === iF ? void 0 : iF.urlMatchType) && void 0 !== uF ? uF : "icontains"](cF.conditions.url, FF)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Ec ? void 0 : Ec.location
          }
          static _matchUTMConditions(FF) {
            var cF;
            if (LI(FF.conditions) || LI(null === (cF = FF.conditions) || void 0 === cF ? void 0 : cF.utm)) return !0;
            const IF = Eb();
            if (IF.utm_source) {
              var KF, sF, AF, uF, iF, bF, oF, rF;
              const cF = !(null === (KF = FF.conditions) || void 0 === KF || null === (KF = KF.utm) || void 0 === KF ? void 0 : KF.utm_campaign) || (null === (sF = FF.conditions) || void 0 === sF || null === (sF = sF.utm) || void 0 === sF ? void 0 : sF.utm_campaign) == IF.utm_campaign,
                GF = !(null === (AF = FF.conditions) || void 0 === AF || null === (AF = AF.utm) || void 0 === AF ? void 0 : AF.utm_source) || (null === (uF = FF.conditions) || void 0 === uF || null === (uF = uF.utm) || void 0 === uF ? void 0 : uF.utm_source) == IF.utm_source,
                kF = !(null === (iF = FF.conditions) || void 0 === iF || null === (iF = iF.utm) || void 0 === iF ? void 0 : iF.utm_medium) || (null === (bF = FF.conditions) || void 0 === bF || null === (bF = bF.utm) || void 0 === bF ? void 0 : bF.utm_medium) == IF.utm_medium,
                QF = !(null === (oF = FF.conditions) || void 0 === oF || null === (oF = oF.utm) || void 0 === oF ? void 0 : oF.utm_term) || (null === (rF = FF.conditions) || void 0 === rF || null === (rF = rF.utm) || void 0 === rF ? void 0 : rF.utm_term) == IF.utm_term;
              return cF && kF && QF && GF
            }
            return !1
          }
          static _logInfo(FF) {
            for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
            lu.info(`[WebExperiments] ${FF}`, IF)
          }
          _applyTransforms(cF, IF, KF) {
            this._is_bot() ? FF._logInfo(sQ) : "control" !== IF ? KF.forEach((KF => {
              if (KF.selector) {
                var sF;
                FF._logInfo(`applying transform of variant ${IF} for experiment ${cF} `, KF);
                const AF = null === (sF = document) || void 0 === sF ? void 0 : sF.querySelectorAll(KF.selector);
                null == AF || AF.forEach((FF => {
                  const cF = FF;
                  KF.html && (cF.innerHTML = KF.html), KF.css && cF.setAttribute("style", KF.css)
                }))
              }
            })) : FF._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Wc && this._instance ? cG(Wc, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, TQ),
      nQ = {
        conversations: class {
          constructor(FF) {
            this._instance = FF, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(FF) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = FF.ok, !FF.ok) return;
            const cF = FF.config.conversations;
            LI(cF) || (aI(cF) ? this._isConversationsEnabled = cF : (this._isConversationsEnabled = cF.enabled, this._remoteConfig = cF), this.loadIfEnabled())
          }
          reset() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (gu(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const FF = null == iI ? void 0 : iI.__PosthogExtensions__;
            if (FF && !fI(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const cF = FF.initConversations;
                  if (cF) return this._completeInitialization(cF), void(this._isInitializing = !1);
                  const IF = FF.loadExternalDependency;
                  if (!IF) return void this._handleLoadError(Oc);
                  IF(this._instance, "conversations", (cF => {
                    cF || !FF.initConversations ? this._handleLoadError("Could not load conversations script", cF) : this._completeInitialization(FF.initConversations), this._isInitializing = !1
                  }))
                } catch (FF) {
                  this._handleLoadError("Error initializing conversations", FF), this._isInitializing = !1
                }
              } else uQ.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(FF) {
            if (this._remoteConfig) try {
              this._conversationsManager = FF(this._remoteConfig, this._instance), this._loadFailed = !1, uQ.info("Conversations loaded successfully")
            } catch (FF) {
              this._handleLoadError("Error completing conversations initialization", FF)
            } else uQ.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(FF, cF) {
            uQ.error(FF, cF), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : uQ.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !DI(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : gu(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : fI(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? LI(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == iI ? void 0 : iI.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var FF, cF;
            return null !== (FF = null === (cF = this._conversationsManager) || void 0 === cF ? void 0 : cF.isVisible()) && void 0 !== FF && FF
          }
          sendMessage(FF, cF, IF) {
            var KF = this;
            return mI((function*() {
              return KF._conversationsManager ? KF._conversationsManager.sendMessage(FF, cF, IF) : (uQ.warn(iQ), null)
            }))()
          }
          getMessages(FF, cF) {
            var IF = this;
            return mI((function*() {
              return IF._conversationsManager ? IF._conversationsManager.getMessages(FF, cF) : (uQ.warn(iQ), null)
            }))()
          }
          markAsRead(FF) {
            var cF = this;
            return mI((function*() {
              return cF._conversationsManager ? cF._conversationsManager.markAsRead(FF) : (uQ.warn(iQ), null)
            }))()
          }
          getTickets(FF) {
            var cF = this;
            return mI((function*() {
              return cF._conversationsManager ? cF._conversationsManager.getTickets(FF) : (uQ.warn(iQ), null)
            }))()
          }
          requestRestoreLink(FF) {
            var cF = this;
            return mI((function*() {
              return cF._conversationsManager ? cF._conversationsManager.requestRestoreLink(FF) : (uQ.warn(iQ), null)
            }))()
          }
          restoreFromToken(FF) {
            var cF = this;
            return mI((function*() {
              return cF._conversationsManager ? cF._conversationsManager.restoreFromToken(FF) : (uQ.warn(iQ), null)
            }))()
          }
          restoreFromUrlToken() {
            var FF = this;
            return mI((function*() {
              return FF._conversationsManager ? FF._conversationsManager.restoreFromUrlToken() : (uQ.warn(iQ), null)
            }))()
          }
          getCurrentTicketId() {
            var FF, cF;
            return null !== (FF = null === (cF = this._conversationsManager) || void 0 === cF ? void 0 : cF.getCurrentTicketId()) && void 0 !== FF ? FF : null
          }
          getWidgetSessionId() {
            var FF, cF;
            return null !== (FF = null === (cF = this._conversationsManager) || void 0 === cF ? void 0 : cF.getWidgetSessionId()) && void 0 !== FF ? FF : null
          }
          _onIdentityChanged() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.setIdentity()
          }
          _onIdentityCleared() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.clearIdentity()
          }
        }
      },
      ZQ = {
        logs: class extends zQ {
          constructor(FF) {
            super({
              get() {
                var cF;
                return null == FF || null === (cF = FF.config) || void 0 === cF ? void 0 : cF.logs
              },
              captureHintKey: hF,
              get remoteConfigWillArrive() {
                var cF, IF;
                return !(null === (cF = FF._shouldDisableFlags) || void 0 === cF ? void 0 : cF.call(FF)) || !!(null === (IF = iI._POSTHOG_REMOTE_CONFIG) || void 0 === IF || null === (IF = IF[FF.config.token]) || void 0 === IF ? void 0 : IF.config)
              }
            }, (() => function(FF) {
              var cF;
              const IF = {};
              if (IF.distinctId = FF.get_distinct_id(), FF.sessionManager) {
                const {
                  sessionId: cF,
                  windowId: KF,
                  sessionStartTimestamp: sF,
                  lastActivityTimestamp: AF
                } = FF.sessionManager.checkAndGetSessionAndWindowId(!0);
                IF.sessionId = cF, IF.windowId = KF, LI(sF) || (IF.sessionStartTimestamp = sF), LI(AF) || (IF.lastActivityTimestamp = AF)
              }
              if ((null == iI || null === (cF = iI.location) || void 0 === cF ? void 0 : cF.href) && (IF.currentUrl = FF.config.disable_capture_url_hashes ? rs(iI.location.href) : iI.location.href), FF.featureFlags) {
                const cF = FF.featureFlags.getFlags();
                cF && cF.length > 0 && (IF.activeFeatureFlags = cF)
              }
              return IF
            }(FF))), this._instance = FF, this.name = MG, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const FF = Hu("[logs]"),
              cF = null == iI ? void 0 : iI.__PosthogExtensions__;
            if (!cF) return void FF.error("PostHog Extensions not found.");
            const IF = cF.loadExternalDependency;
            if (IF) return FF => {
              IF(this._instance, "logs", (IF => {
                const KF = cF.logs;
                FF(IF, (null == KF ? void 0 : KF.initializeLogs) ? {
                  initialize: FF => KF.initializeLogs(FF),
                  replay(FF, cF) {
                    var IF;
                    return null === (IF = KF.replayConsoleBuffer) || void 0 === IF ? void 0 : IF.call(KF, FF, cF)
                  }
                } : void 0)
              }))
            };
            FF.error(Oc)
          }
        }
      },
      jQ = {
        metrics: class {
          constructor(FF) {
            this._instance = FF, this._logger = Hu("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var FF;
            if (this._disposed) return;
            const cF = !!(null === (FF = this._instance.config.metrics) || void 0 === FF ? void 0 : FF.network);
            cF && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (FF => {
              let cF = !0;
              const IF = () => cF ? (FF => {
                  var cF;
                  const IF = null === (cF = FF.config.metrics) || void 0 === cF ? void 0 : cF.network;
                  return !0 === IF ? {} : IF || void 0
                })(FF) : void 0,
                KF = fQ(FF, IF),
                sF = MQ(FF, IF);
              return () => {
                cF = !1, KF(), sF()
              }
            })(this._instance) : !cF && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var FF;
            const cF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.config) || void 0 === FF ? void 0 : FF.metrics;
            var IF;
            return this._core && this._resolvedFrom === cF || (null === (IF = this._core) || void 0 === IF || IF.reset(), this._resolvedFrom = cF, this._core = new Xu(this._createHost(), function(FF) {
              var cF, IF, KF, sF, AF;
              const uF = null == FF ? void 0 : FF.resourceAttributes;
              return {
                serviceName: null !== (cF = null == uF ? void 0 : uF["service.name"]) && void 0 !== cF ? cF : null == FF ? void 0 : FF.serviceName,
                serviceVersion: null !== (IF = null == uF ? void 0 : uF["service.version"]) && void 0 !== IF ? IF : null == FF ? void 0 : FF.serviceVersion,
                environment: null !== (KF = null == uF ? void 0 : uF["deployment.environment"]) && void 0 !== KF ? KF : null == FF ? void 0 : FF.environment,
                resourceAttributes: uF,
                beforeSend: null == FF ? void 0 : FF.beforeSend,
                flushIntervalMs: null !== (sF = null == FF ? void 0 : FF.flushIntervalMs) && void 0 !== sF ? sF : 1e4,
                maxSeriesPerFlush: null !== (AF = null == FF ? void 0 : FF.maxSeriesPerFlush) && void 0 !== AF ? AF : 1e3
              }
            }(cF), this._logger)), this._core
          }
          count(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              IF = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(FF, cF, IF)
          }
          gauge(FF, cF, IF) {
            this._getCore().gauge(FF, cF, IF)
          }
          histogram(FF, cF, IF) {
            this._getCore().histogram(FF, cF, IF)
          }
          flush(FF) {
            if (!this._core) return Promise.resolve();
            if (FF) {
              const cF = this._core.drainWindow();
              return cF && this._sendMetricsBatch(cF, FF), Promise.resolve()
            }
            return this._core.flush().catch((FF => this._logger.error("PostHog metrics flush failed:", FF)))
          }
          reset() {
            var FF;
            null === (FF = this._core) || void 0 === FF || FF.reset()
          }
          dispose() {
            var FF, cF;
            this._disposed = !0, null === (FF = this._stopNetworkMetrics) || void 0 === FF || FF.call(this), this._stopNetworkMetrics = void 0, null === (cF = this._core) || void 0 === cF || cF.reset()
          }
          _createHost() {
            const FF = this._instance,
              cF = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !FF.is_capturing()
              },
              _sendMetricsBatch: FF => cF._sendMetricsBatch(FF),
              getLibraryId: () => AF.LIB_NAME,
              getLibraryVersion: () => AF.LIB_VERSION
            }
          }
          _sendMetricsBatch(FF, cF) {
            return new Promise((IF => {
              let KF = !1;
              const sF = FF => {
                  KF || (KF = !0, clearTimeout(AF), IF(FF))
                },
                AF = setTimeout((() => sF({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Vs(Vs({
                method: "POST",
                url: this._metricsUrl(),
                data: FF,
                compression: "best-available",
                batchKey: "metrics"
              }, cF && {
                transport: cF
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(FF) {
                  const cF = FF.statusCode;
                  if (cF >= 200 && 300 > cF) sF({
                    kind: "ok"
                  });
                  else if (413 === cF) sF({
                    kind: "too-large"
                  });
                  else if (0 !== cF && 408 !== cF && 429 !== cF && 500 > cF) sF({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${cF}`)
                  });
                  else {
                    var IF;
                    sF({
                      kind: "retry-later",
                      error: null !== (IF = FF.error) && void 0 !== IF ? IF : new Error(`metrics request failed with status ${cF}`)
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
      NQ = {
        webMCP: class {
          constructor(FF) {
            this._instance = FF, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const FF = null == vc ? void 0 : vc.modelContext;
            if (!FF || !tI(FF.registerTool)) return;
            const cF = eQ.get(FF);
            if (cF) return cF.instances.add(this._instance), void(this._isPatched = !0);
            const IF = {
                instances: new Set([this._instance])
              },
              KF = FF.registerTool,
              sF = this;
            ik(FF, "registerTool", (FF => {
              const cF = FF;
              return function(FF) {
                let KF = FF;
                for (var AF = arguments.length, uF = new Array(AF > 1 ? AF - 1 : 0), iF = 1; iF < AF; iF++) uF[iF - 1] = arguments[iF];
                try {
                  KF = sF._wrapTool(FF, IF)
                } catch (IF) {
                  return cF.call(this, FF, ...uF)
                }
                return cF.call(this, KF, ...uF)
              }
            })), FF.registerTool !== KF && (eQ.set(FF, IF), this._isPatched = !0)
          }
          _wrapTool(FF, cF) {
            if (!FF || !tI(FF.execute)) return FF;
            const IF = FF.execute,
              KF = this,
              {
                tool: sF,
                injected: AF
              } = function(FF, cF) {
                const IF = {
                    intent: !1,
                    model: !1
                  },
                  KF = FF.inputSchema;
                if (! function(FF) {
                    return !!fI(FF) || RI(FF) && Object.keys(FF).every((FF => DQ.has(FF) || FF.startsWith("x-"))) && !0 !== FF.additionalProperties && !RI(FF.additionalProperties) && (!FF.type || "object" === FF.type) && (!FF.properties || RI(FF.properties)) && (!FF.required || VI(FF.required))
                  }(KF)) return {
                  tool: aQ(FF),
                  injected: IF
                };
                const sF = (null == KF ? void 0 : KF.properties) || {},
                  AF = FF => xQ(sF, FF) || VI(null == KF ? void 0 : KF.required) && KF.required.includes(FF);
                if (IF.intent = cF.intent && !AF("context"), IF.model = cF.model && !AF("llm_model"), !IF.intent && !IF.model) return {
                  tool: aQ(FF),
                  injected: IF
                };
                const uF = Vs({}, sF),
                  iF = VI(null == KF ? void 0 : KF.required) ? [...KF.required] : [];
                return IF.intent && (uF.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, iF.includes("context") || iF.push("context")), IF.model && (uF.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, iF.includes("llm_model") || iF.push("llm_model")), {
                  tool: aQ(FF, Vs(Vs({}, KF), {}, {
                    type: (null == KF ? void 0 : KF.type) || "object",
                    properties: uF,
                    required: iF
                  })),
                  injected: IF
                }
              }(FF, function(FF) {
                const cF = {
                  intent: !1,
                  model: !1
                };
                for (const IF of FF.instances) {
                  const FF = CQ(IF.config.capture_webmcp);
                  cF.intent || (cF.intent = !0 === (null == FF ? void 0 : FF.intent)), cF.model || (cF.model = !0 === (null == FF ? void 0 : FF.model))
                }
                return cF
              }(cF));
            return Object.defineProperty(sF, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var uF = arguments.length, iF = new Array(uF), bF = 0; bF < uF; bF++) iF[bF] = arguments[bF];
                const oF = new Date,
                  rF = function(FF, cF) {
                    if (!RI(FF)) return {};
                    try {
                      const IF = cF.intent ? qQ(FF.context, 2048, !0) : void 0,
                        KF = cF.model ? qQ(FF.llm_model, 256) : void 0;
                      return Vs(Vs({}, IF && "{}" !== IF ? {
                        intent: IF
                      } : {}), KF && "unknown" !== KF.toLowerCase() ? {
                        model: KF
                      } : {})
                    } catch (FF) {
                      return {}
                    }
                  }(iF[0], AF),
                  GF = function(FF, cF) {
                    const IF = FF[0];
                    if (!RI(IF)) return FF;
                    try {
                      const KF = cF.intent && xQ(IF, "context"),
                        sF = cF.model && xQ(IF, "llm_model");
                      if (!KF && !sF) return FF;
                      const AF = Vs({}, IF);
                      return KF && delete AF.context, sF && delete AF.llm_model, [AF, ...FF.slice(1)]
                    } catch (cF) {
                      return FF
                    }
                  }(iF, AF);
                let kF;
                try {
                  kF = IF.apply(this === sF ? FF : this, GF)
                } catch (FF) {
                  throw KF._captureToolCall(cF, sF, oF, !0, rF), FF
                }
                return (QF = kF) && "function" == typeof QF.then ? Promise.resolve(kF).then((FF => (KF._captureToolCall(cF, sF, oF, PQ(FF), rF), FF)), (FF => {
                  throw KF._captureToolCall(cF, sF, oF, !0, rF), FF
                })) : (KF._captureToolCall(cF, sF, oF, PQ(kF), rF), kF);
                var QF
              }
            }), sF
          }
          _captureToolCall(FF, cF, IF, KF, sF) {
            const AF = Date.now() - IF.getTime();
            for (const uF of FF.instances) {
              const iF = CQ(uF.config.capture_webmcp);
              if (iF) try {
                uF.capture("$mcp_tool_call", Vs(Vs({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: cF.name,
                  $mcp_resource_name: cF.name,
                  $mcp_tool_description: cF.description,
                  $mcp_server_name: null == FI ? void 0 : FI.hostname,
                  $mcp_duration_ms: AF,
                  $mcp_is_error: KF
                }, iF.intent && sF.intent ? {
                  $mcp_intent: sF.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), iF.model && sF.model ? {
                  $mcp_llm_model: sF.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: IF
                })
              } catch (FF) {
                continue
              }
            }
          }
        }
      };
    EG.__defaultExtensionClasses = Vs({}, Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs(Vs({}, TQ), dQ), XQ), yQ), lQ), HQ), UQ), OQ), hQ), mQ), nQ), ZQ), jQ), NQ));
    const wQ = function() {
      AF.SDK_DIST_CHANNEL = "npm";
      const FF = CG[mG] = new EG;
      return function() {
        function FF() {
          FF.done || (FF.done = !0, hr = !1, Uu(CG, (function(FF) {
            FF._dom_loaded()
          })))
        }(null == vc ? void 0 : vc.addEventListener) ? "complete" === vc.readyState ? FF() : Eu(vc, "DOMContentLoaded", FF, {
          capture: !1
        }): Ec && lu.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), FF
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);