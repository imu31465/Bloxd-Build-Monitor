export const id = 330;
export const ids = [330];
export const modules = {
  42615: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => fp,
      e: () => Qe
    });
    const kD = "0.9.4",
      sD = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: kD
      };
    var UD = sD;
    const xD = "$early_access_features",
      dD = "$active_feature_flags",
      uD = "$feature_flag_details",
      pD = "$feature_flag_errors",
      zD = "$feature_flag_evaluated_at",
      jD = "$feature_flag_request_id",
      tD = "$minimal_flag_called_events",
      eD = "$enabled_feature_flags",
      yD = "$stored_group_properties",
      hD = "$stored_person_properties",
      rD = "$flag_call_reported",
      GD = "$flag_call_reported_session_id",
      BD = "$feature_flag_payloads",
      LD = "$override_feature_flags",
      SD = "$override_feature_flag_payloads",
      fD = "visibilitychange",
      nD = "$people_distinct_id",
      qD = "distinct_id",
      ID = "$device_id",
      cD = "$device_model",
      CD = "__alias",
      ZD = "__cmpns",
      VD = "$fbc",
      bD = "$fbc_persistence",
      TD = "$fbp",
      iD = "$fbp_persistence",
      mD = "__timers",
      KD = "$autocapture_disabled_server_side",
      ED = "$heatmaps_enabled_server_side",
      YD = "$exception_capture_enabled_server_side",
      MD = "$error_tracking_suppression_rules",
      ND = "$error_tracking_capture_extension_exceptions",
      aD = "$web_vitals_enabled_server_side",
      RD = "$dead_clicks_enabled_server_side",
      HD = "$product_tours_enabled_server_side",
      oD = "$logs_capture_enabled_server_side",
      gD = "$web_vitals_allowed_metrics",
      vD = "$session_recording_remote_config",
      PD = "$session_recording_enabled_server_side",
      lD = "$replay_sample_rate",
      OD = "$replay_override_sampling",
      QD = "$replay_override_linked_flag",
      XD = "$replay_override_url_trigger",
      wD = "$replay_override_event_trigger",
      WD = "$sesid",
      AD = "$session_is_sampled",
      DJ = "$session_past_minimum_duration",
      JJ = "$session_recording_url_trigger_activated_session",
      FJ = "$session_recording_event_trigger_activated_session",
      kJ = "$debug_first_full_snapshot_timestamp",
      sJ = "$sess_rec_flush_size",
      UJ = "$groups",
      xJ = "$surveys",
      dJ = "$surveys_loaded_at",
      uJ = "$surveys_activated",
      pJ = "$surveys_activated_session",
      zJ = "$surveys_activated_timestamps",
      jJ = "ph_product_tours",
      tJ = "$product_tours_activated",
      eJ = "$product_tours_activated_session",
      yJ = "$conversations_widget_session_id",
      hJ = "$conversations_ticket_id",
      rJ = "$conversations_widget_state",
      GJ = "$conversations_user_traits",
      BJ = "$user_state",
      LJ = "$client_session_props",
      SJ = "$capture_rate_limit",
      fJ = "$initial_campaign_params",
      nJ = "$initial_referrer_info",
      qJ = "$initial_person_info",
      IJ = "$epp",
      cJ = "$posthog_cookieless",
      CJ = "$cookieless_mode",
      ZJ = "$sdk_debug_extensions_init_method",
      VJ = "$sdk_debug_extensions_init_time_ms",
      bJ = "$sdk_debug_recording_script_not_loaded",
      TJ = "$sdk_debug_replay_stale_config",
      iJ = "$sdk_debug_replay_event_trigger_status",
      mJ = "$sdk_debug_replay_linked_flag_trigger_status",
      KJ = "$sdk_debug_replay_matched_recording_trigger_groups",
      EJ = "$sdk_debug_replay_pending_trigger_conditions",
      YJ = "$sdk_debug_replay_remote_trigger_matching_config",
      MJ = "$sdk_debug_replay_trigger_groups_count",
      NJ = "$sdk_debug_replay_url_trigger_status",
      aJ = "$session_recording_start_reason",
      RJ = "PostHog loadExternalDependency extension not found.",
      HJ = "anonymous",
      oJ = "identified",
      gJ = "identified_only",
      vJ = "beforeunload",
      PJ = "$pageview",
      lJ = "$pageleave",
      OJ = "$identify",
      QJ = "$groupidentify",
      XJ = "u" > typeof window ? window : void 0,
      wJ = "u" > typeof globalThis ? globalThis : XJ,
      WJ = null == wJ ? void 0 : wJ.navigator,
      AJ = null == wJ ? void 0 : wJ.document,
      DF = null == wJ ? void 0 : wJ.location,
      JF = null == wJ ? void 0 : wJ.fetch,
      FF = (null == wJ ? void 0 : wJ.XMLHttpRequest) && "withCredentials" in new wJ.XMLHttpRequest ? wJ.XMLHttpRequest : void 0,
      kF = null == wJ ? void 0 : wJ.AbortController,
      sF = null == wJ ? void 0 : wJ.CompressionStream,
      UF = null == WJ ? void 0 : WJ.userAgent,
      xF = "undefined" != typeof globalThis ? globalThis : XJ;
    xF && "undefined" == typeof self && (xF.self = xF), xF && "undefined" == typeof File && (xF.File = function() {});
    const dF = null != XJ ? XJ : {};
    var uF = function(DD) {
        return DD.AnonymousId = "anonymous_id", DD.DistinctId = "distinct_id", DD.Props = "props", DD.EnablePersonProcessing = "enable_person_processing", DD.PersonMode = "person_mode", DD.FeatureFlagDetails = "feature_flag_details", DD.FeatureFlags = "feature_flags", DD.FeatureFlagPayloads = "feature_flag_payloads", DD.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", DD.BootstrapFeatureFlags = "bootstrap_feature_flags", DD.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", DD.OverrideFeatureFlags = "override_feature_flags", DD.Queue = "queue", DD.AiQueue = "ai_queue", DD.AiCaptureQueue = "ai_capture_queue", DD.LogsQueue = "logs_queue", DD.OptedOut = "opted_out", DD.SessionId = "session_id", DD.SessionStartTimestamp = "session_start_timestamp", DD.SessionLastTimestamp = "session_timestamp", DD.PersonProperties = "person_properties", DD.GroupProperties = "group_properties", DD.InstalledAppBuild = "installed_app_build", DD.InstalledAppVersion = "installed_app_version", DD.SessionReplay = "session_replay", DD.PushRegistered = "push_registered", DD.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", DD.SurveyLastSeenDate = "survey_last_seen_date", DD.SurveysInProgress = "surveys_in_progress", DD.SurveysSeen = "surveys_seen", DD.Surveys = "surveys", DD.RemoteConfig = "remote_config", DD.FlagsEndpointWasHit = "flags_endpoint_was_hit", DD.DeviceId = "device_id", DD
      }({}),
      pF = function(DD) {
        return DD.GZipJS = "gzip-js", DD.Base64 = "base64", DD
      }({});
    const zF = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      jF = ["token"];

    function tF(DD, JD) {
      return -1 !== DD.indexOf(JD)
    }
    const eF = function(DD) {
        return DD.trim()
      },
      yF = function(DD) {
        return DD.replace(/^\$/, "")
      };

    function hF(DD) {
      var JD;
      const FD = [];
      return null !== (JD = JSON.stringify(DD, (function(DD, JD) {
        if ("bigint" == typeof JD) return JD.toString();
        if ("function" != typeof JD && "symbol" != typeof JD) {
          if (JD instanceof Error) return {
            name: JD.name,
            message: JD.message,
            stack: JD.stack
          };
          if (JD && "object" == typeof JD) {
            for (; FD.length > 0 && FD[FD.length - 1] !== this;) FD.pop();
            if (FD.includes(JD)) return "[Circular]";
            FD.push(JD)
          }
          return JD
        }
      }))) && void 0 !== JD ? JD : "null"
    }
    const rF = Object.prototype,
      GF = rF.hasOwnProperty,
      BF = rF.toString,
      LF = Array.isArray || function(DD) {
        return "[object Array]" === BF.call(DD)
      },
      SF = DD => "function" == typeof DD,
      fF = DD => DD === Object(DD) && !LF(DD),
      nF = DD => {
        if (fF(DD)) {
          for (const JD in DD)
            if (GF.call(DD, JD)) return !1;
          return !0
        }
        return !1
      },
      qF = DD => void 0 === DD,
      IF = DD => "[object String]" == BF.call(DD),
      cF = DD => IF(DD) && 0 === DD.trim().length,
      CF = DD => null === DD,
      ZF = DD => qF(DD) || CF(DD),
      VF = DD => "[object Number]" == BF.call(DD) && DD == DD,
      bF = DD => VF(DD) && DD > 0,
      TF = DD => "[object Boolean]" === BF.call(DD),
      iF = DD => tF(zF, DD),
      mF = DD => tF(jF, DD);

    function KF(DD) {
      return null === DD || "object" != typeof DD
    }

    function EF(DD, JD) {
      return {}.toString.call(DD) === `[object ${JD}]`
    }

    function YF(DD) {
      switch ({}.toString.call(DD)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return NF(DD, Error)
      }
    }

    function MF(DD) {
      return "u" > typeof Event && NF(DD, Event)
    }

    function NF(DD, JD) {
      try {
        return DD instanceof JD
      } catch (DD) {
        return !1
      }
    }
    const aF = [!0, "true", 1, "1", "yes"],
      RF = DD => tF(aF, DD),
      HF = [!1, "false", 0, "0", "no"];

    function oF(DD, JD, FD, kD, sD, UD, xD) {
      try {
        var dD = DD[UD](xD),
          uD = dD.value
      } catch (DD) {
        return void FD(DD)
      }
      dD.done ? JD(uD) : Promise.resolve(uD).then(kD, sD)
    }

    function gF(DD) {
      return function() {
        var JD = this,
          FD = arguments;
        return new Promise((function(kD, sD) {
          var UD = DD.apply(JD, FD);

          function xD(DD) {
            oF(UD, kD, sD, xD, dD, "next", DD)
          }

          function dD(DD) {
            oF(UD, kD, sD, xD, dD, "throw", DD)
          }
          xD(void 0)
        }))
      }
    }
    const vF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      PF = new Map,
      lF = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!DD) return !1;
        const FD = function(DD, JD) {
            let FD = "";
            for (let kD = 0; JD.length > kD; kD++) {
              const DD = JD[kD];
              FD += DD.length + ":" + DD
            }
            return DD.length + ":" + DD + "|" + JD.length + ":" + FD
          }(DD, JD),
          kD = PF.get(FD);
        if (void 0 !== kD) return kD;
        const sD = DD.toLowerCase(),
          UD = vF.concat(JD).some((DD => -1 !== sD.indexOf(DD.toLowerCase())));
        return 256 > PF.size || PF.clear(), PF.set(FD, UD), UD
      };

    function OF(DD, JD, FD, kD, sD) {
      return JD > FD && (kD.warn("min cannot be greater than max."), JD = FD), VF(DD) ? DD > FD ? (kD.warn(" cannot be  greater than max: " + FD + ". Using max value instead."), FD) : JD > DD ? (kD.warn(" cannot be less than min: " + JD + ". Using min value instead."), JD) : DD : (kD.warn(" must be a number. using max or fallback. max: " + FD + ", fallback: " + sD), OF(null != sD ? sD : FD, JD, FD, kD))
    }
    var QF = class {
      constructor(DD) {
        this._buckets = {}, this._onBucketRateLimited = DD._onBucketRateLimited, this._bucketSize = OF(DD.bucketSize, 0, 100, DD._logger), this._refillRate = OF(DD.refillRate, 0, this._bucketSize, DD._logger), this._refillInterval = OF(DD.refillInterval, 0, 864e5, DD._logger)
      }
      _applyRefill(DD, JD) {
        const FD = Math.floor((JD - DD.lastAccess) / this._refillInterval);
        FD > 0 && (DD.tokens = Math.min(DD.tokens + FD * this._refillRate, this._bucketSize), DD.lastAccess = DD.lastAccess + FD * this._refillInterval)
      }
      consumeRateLimit(DD) {
        var JD;
        const FD = Date.now(),
          kD = String(DD);
        let sD = this._buckets[kD];
        return sD ? this._applyRefill(sD, FD) : (sD = {
          tokens: this._bucketSize,
          lastAccess: FD
        }, this._buckets[kD] = sD), 0 === sD.tokens || (sD.tokens--, 0 === sD.tokens && (null === (JD = this._onBucketRateLimited) || void 0 === JD || JD.call(this, DD)), 0 === sD.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const XF = "Mobile",
      wF = "Android",
      WF = "Tablet",
      AF = "Android Tablet",
      Dk = "iPad",
      Jk = "Apple Watch",
      Fk = "Safari",
      kk = "BlackBerry",
      sk = "Samsung Internet",
      Uk = "Chrome",
      xk = "Chrome iOS",
      dk = "Internet Explorer",
      uk = "Internet Explorer Mobile",
      pk = "Opera",
      zk = "Microsoft Edge",
      jk = "Firefox",
      tk = "Firefox iOS",
      ek = "Nintendo",
      yk = "PlayStation",
      hk = "Xbox",
      rk = "Android Mobile",
      Gk = "Mobile Safari",
      Bk = "Windows",
      Lk = "Windows Phone",
      Sk = "Nokia",
      fk = "Ouya",
      nk = "Generic " + XF.toLowerCase(),
      qk = "Generic " + WF.toLowerCase(),
      Ik = "Konqueror",
      ck = "Oculus Browser",
      Ck = "Vivaldi",
      Zk = "Yandex",
      Vk = "Whale",
      bk = "DuckDuckGo",
      Tk = "Pale Moon",
      ik = "Waterfox",
      mk = "Brave",
      Kk = "Claude",
      Ek = "Codex",
      Yk = "ChatGPT",
      Mk = "Google Search App",
      Nk = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      ak = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Rk = new RegExp(hk, "i"),
      Hk = new RegExp("PlayStation \\w+", "i"),
      gk = new RegExp("Nintendo \\w+", "i"),
      vk = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Pk = {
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
      lk = function(DD, JD, FD, kD) {
        JD = JD || "";
        const sD = function(DD) {
          return (null == DD ? void 0 : DD.brave) ? mk : null
        }(FD);
        return sD || ((null == kD ? void 0 : kD.detectGoogleSearchApp) && tF(DD, "GSA/") ? Mk : tF(DD, " OPR/") && tF(DD, "Mini") ? "Opera Mini" : tF(DD, " OPR/") ? pk : vk.test(DD) ? kk : tF(DD, "IEMobile") || tF(DD, "WPDesktop") ? uk : tF(DD, "OculusBrowser") ? ck : tF(DD, "SamsungBrowser") ? sk : tF(DD, "Edge") || tF(DD, "Edg/") ? zk : tF(DD, "Vivaldi/") ? Ck : tF(DD, "YaBrowser/") ? Zk : tF(DD, "Whale/") ? Vk : tF(DD, "DuckDuckGo/") || tF(DD, "Ddg/") ? bk : tF(DD, "Claude/") ? Kk : tF(DD, "Codex/") ? Ek : tF(DD, "ChatGPT/") ? Yk : tF(DD, "FBIOS") ? "Facebook Mobile" : tF(DD, "UCWEB") || tF(DD, "UCBrowser") ? "UC Browser" : tF(DD, "CriOS") ? xk : tF(DD, "CrMo") || tF(DD, Uk) ? Uk : tF(DD, wF) && tF(DD, Fk) ? rk : tF(DD, "FxiOS") ? tk : tF(DD.toLowerCase(), Ik.toLowerCase()) ? Ik : tF(DD, "Brave/") ? mk : ((DD, JD) => JD && tF(JD, "Apple") || function(DD) {
          return tF(DD, Fk) && !tF(DD, Uk) && !tF(DD, wF)
        }(DD))(DD, JD) ? tF(DD, XF) ? Gk : Fk : tF(DD, "PaleMoon/") ? Tk : tF(DD, "Waterfox/") ? ik : tF(DD, jk) ? jk : tF(DD, "MSIE") || tF(DD, "Trident/") ? dk : tF(DD, "Gecko") ? jk : "")
      },
      Ok = {
        [uk]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [zk]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Uk]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [xk]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Fk]: [Nk],
        [Gk]: [Nk],
        [pk]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [jk]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [tk]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Ik]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [kk]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Nk],
        [rk]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [sk]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [ck]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ck]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Zk]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Vk]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [mk]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Kk]: [ak],
        [Ek]: [ak],
        [Yk]: [ak],
        [bk]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Tk]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [ik]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Mk]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [dk]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Qk = function(DD, JD, FD, kD) {
        const sD = lk(DD, JD, FD, kD),
          UD = Ok[sD];
        if (qF(UD)) return null;
        for (let xD = 0; UD.length > xD; xD++) {
          const JD = DD.match(UD[xD]);
          if (JD) return parseFloat(JD[JD.length - 2])
        }
        return null
      },
      Xk = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), DD => [hk, DD && DD[1] || ""]],
        [new RegExp(ek, "i"), [ek, ""]],
        [new RegExp(yk, "i"), [yk, ""]],
        [vk, [kk, ""]],
        [new RegExp(Bk, "i"), (DD, JD) => {
          if (/Phone/.test(JD) || /WPDesktop/.test(JD)) return [Lk, ""];
          if (new RegExp(XF).test(JD) && !/IEMobile\b/.test(JD)) return ["Windows Mobile", ""];
          const FD = /Windows NT ([0-9.]+)/i.exec(JD);
          if (FD && FD[1]) {
            let DD = Pk[FD[1]] || "";
            return /arm/i.test(JD) && (DD = "RT"), [Bk, DD]
          }
          return [Bk, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, DD => DD && DD[3] ? ["iOS", [DD[3], DD[4], DD[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, DD => {
          let JD = "";
          return DD && DD.length >= 3 && (JD = qF(DD[2]) ? DD[3] : DD[2]), ["watchOS", JD]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), DD => DD && DD[2] ? [wF, [DD[2], DD[3], DD[4] || "0"].join(".")] : [wF, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, DD => {
          const JD = ["Mac OS X", ""];
          return DD && DD[1] && (JD[1] = [DD[1], DD[2], DD[3] || "0"].join(".")), JD
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      wk = function(DD) {
        for (let JD = 0; Xk.length > JD; JD++) {
          const [FD, kD] = Xk[JD], sD = FD.exec(DD), UD = sD && (SF(kD) ? kD(sD, DD) : kD);
          if (UD) return UD
        }
        return ["", ""]
      },
      Wk = function(DD) {
        return gk.test(DD) ? ek : Hk.test(DD) ? yk : Rk.test(DD) ? hk : new RegExp(fk, "i").test(DD) ? fk : new RegExp("(Windows Phone|WPDesktop)", "i").test(DD) ? Lk : /iPad/.test(DD) ? Dk : /iPod/.test(DD) ? "iPod Touch" : /iPhone/.test(DD) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(DD) ? Jk : vk.test(DD) ? kk : /(kobo)\s(ereader|touch)/i.test(DD) ? "Kobo" : new RegExp(Sk, "i").test(DD) ? Sk : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(DD) || /(kf[a-z]+)( bui|\)).+silk\//i.test(DD) ? "Kindle Fire" : /(Android|ZTE)/i.test(DD) ? new RegExp(XF).test(DD) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(DD) || /pixel[\daxl ]{1,6}/i.test(DD) && !/pixel c/i.test(DD) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(DD) || /lmy47v/i.test(DD) && !/QTAQZ3/i.test(DD) ? wF : AF : new RegExp("(pda|Mobile)", "i").test(DD) ? nk : new RegExp(WF, "i").test(DD) && !new RegExp("Tablet pc", "i").test(DD) ? qk : ""
      },
      Ak = function(DD, JD) {
        var FD;
        const kD = Wk(DD);
        return kD === Dk || kD === AF || "Kobo" === kD || "Kindle Fire" === kD || kD === qk ? WF : kD === ek || kD === hk || kD === yk || kD === fk ? "Console" : kD === Jk ? "Wearable" : kD ? XF : "Android" === (null == JD ? void 0 : JD.userAgentDataPlatform) && (null !== (FD = null == JD ? void 0 : JD.maxTouchPoints) && void 0 !== FD ? FD : 0) > 0 ? 600 > Math.min(null !== (sD = null == JD ? void 0 : JD.screenWidth) && void 0 !== sD ? sD : 0, null !== (UD = null == JD ? void 0 : JD.screenHeight) && void 0 !== UD ? UD : 0) / (null !== (xD = null == JD ? void 0 : JD.devicePixelRatio) && void 0 !== xD ? xD : 1) ? XF : WF : "Desktop";
        var sD, UD, xD
      },
      Ds = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Fs = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ds],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ds],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ds],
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
      ks = "[Truncated]",
      ss = "[Unserializable]";

    function Us(DD) {
      let JD = "";
      for (let FD = 0; DD.length > FD; FD++) {
        const kD = DD.charCodeAt(FD);
        if (55296 > kD || kD > 56319) JD += 56320 > kD || kD > 57343 ? DD[FD] : "\ufffd";
        else {
          const kD = DD.charCodeAt(FD + 1);
          56320 > kD || kD > 57343 ? JD += "\ufffd" : (JD += DD[FD] + DD[FD + 1], FD++)
        }
      }
      return JD
    }

    function xs(DD, JD) {
      if (!JD) return DD;
      let FD = [];
      try {
        FD = Object.keys(JD)
      } catch (DD) {
        FD = []
      }
      for (const kD of FD) {
        let FD;
        try {
          FD = JD[kD]
        } catch (DD) {
          FD = ss
        }
        Object.defineProperty(DD, kD, {
          value: FD,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return DD
    }
    Date, Date;
    const ds = 3e5;
    var us = class {
      record(DD) {
        if ("too-large" === DD.kind) return;
        if ("retry-later" !== DD.kind) return void this.reset();
        if (!DD.retryAfterMs) return;
        const JD = this.isOpen(),
          FD = Date.now(),
          kD = Math.min(DD.retryAfterMs, ds);
        if (!JD) return this._installedAt = FD, void(this._until = FD + kD);
        this._until = Math.max(this._until, Math.min(FD + kD, this._installedAt + ds))
      }
      remainingMs() {
        const DD = Date.now();
        if (this._installedAt - 5e3 > DD) return this.reset(), 0;
        const JD = Math.min(ds, Math.max(0, this._until - DD));
        return 0 === JD && this.reset(), JD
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
    const ps = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function zs(DD, JD) {
      return "string" == typeof(FD = DD) && ps.test(FD) ? DD : JD();
      var FD
    }

    function ts(DD, JD) {
      const FD = new Error(JD);
      try {
        Object.defineProperty(FD, "name", {
          value: DD,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (DD) {}
      return FD
    }

    function es(DD) {
      return DD ? DD.split("#")[0] : DD
    }

    function ys(DD) {
      try {
        return DD()
      } catch (DD) {
        return
      }
    }

    function hs(DD, JD) {
      const FD = setTimeout(DD, JD);
      return null != FD && FD.unref && (null == FD || FD.unref()), FD
    }

    function rs(DD, JD, FD) {
      return Gs.apply(this, arguments)
    }

    function Gs() {
      return (Gs = gF((function*(DD, JD, FD) {
        let kD;
        try {
          return yield Promise.race([DD, new Promise(((DD, sD) => {
            kD = hs((() => {
              try {
                null == FD || FD(), DD()
              } catch (DD) {
                sD(DD)
              }
            }), JD)
          }))])
        } finally {
          clearTimeout(kD)
        }
      }))).apply(this, arguments)
    }

    function Bs(DD) {
      return Bs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, Bs(DD)
    }

    function Ls(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD) {
          if ("object" != Bs(DD) || !DD) return DD;
          var JD = DD[Symbol.toPrimitive];
          if (void 0 !== JD) {
            var FD = JD.call(DD, "string");
            if ("object" != Bs(FD)) return FD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(DD)
        }(DD);
        return "symbol" == Bs(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function Ss(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function fs(DD) {
      for (var JD = 1; arguments.length > JD; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? Ss(Object(FD), !0).forEach((function(JD) {
          Ls(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : Ss(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }
    let ns, qs, Is, cs;

    function Cs(DD) {
      var JD;
      const FD = globalThis._posthogChunkIds,
        kD = globalThis._debugIds;
      if (!FD && !kD) return;
      const sD = FD ? Object.keys(FD) : [],
        UD = kD ? Object.keys(kD) : [];
      if (cs && Zs(FD, sD, qs) && Zs(kD, UD, Is)) return cs;
      qs = FD ? fs({}, FD) : void 0, Is = kD ? fs({}, kD) : void 0, cs = {}, null !== (JD = ns) && void 0 !== JD || (ns = {});
      const xD = (JD, FD) => {
        for (const sD of JD) {
          const JD = FD[sD];
          if (!JD) continue;
          const UD = null == ns ? void 0 : ns[sD];
          if (UD) {
            cs[UD] = JD;
            continue
          }
          const xD = DD(sD);
          for (let DD = xD.length - 1; DD >= 0; DD--) {
            var kD;
            const FD = null === (kD = xD[DD]) || void 0 === kD ? void 0 : kD.filename;
            if (FD) {
              cs[FD] = JD, ns[sD] = FD;
              break
            }
          }
        }
      };
      return kD && xD(UD, kD), FD && xD(sD, FD), cs
    }

    function Zs(DD, JD, FD) {
      return DD && FD ? JD.length === Object.keys(FD).length && JD.every((JD => DD[JD] === FD[JD])) : DD === FD
    }
    var Vs = class {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = DD, this.stackParser = JD, this.modifiers = FD
      }
      buildFromUnknown(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FD = JD && JD.mechanism || {
            handled: !0,
            type: "generic"
          },
          kD = this.buildCoercingContext(FD, JD, 0).apply(DD),
          sD = this.buildParsingContext(JD),
          UD = this.parseStacktrace(kD, sD);
        return {
          $exception_list: this.convertToExceptionList(UD, FD),
          $exception_level: "error"
        }
      }
      modifyFrames(DD) {
        var JD = this;
        return gF((function*() {
          for (const FD of DD) FD.stacktrace && FD.stacktrace.frames && LF(FD.stacktrace.frames) && (FD.stacktrace.frames = yield JD.applyModifiers(FD.stacktrace.frames));
          return DD
        }))()
      }
      coerceFallback(DD) {
        var JD;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (JD = DD.syntheticException) || void 0 === JD ? void 0 : JD.stack,
          synthetic: !0
        }
      }
      parseStacktrace(DD, JD) {
        var FD;
        let kD, sD;
        if (null != DD.cause && (kD = this.parseStacktrace(DD.cause, JD)), "" != DD.stack && null != DD.stack) try {
          sD = this.applyChunkIds(this.stackParser(DD.stack, DD.synthetic ? JD.skipFirstLines : 0), JD.chunkIdMap)
        } catch (DD) {}
        return fs(fs({}, DD), {}, {
          cause: kD,
          stack: sD,
          errors: null === (FD = DD.errors) || void 0 === FD ? void 0 : FD.map((DD => this.parseStacktrace(DD, JD)))
        })
      }
      applyChunkIds(DD, JD) {
        return DD.map((DD => (DD.filename && JD && (DD.chunk_id = JD[DD.filename]), DD)))
      }
      applyCoercers(DD, JD) {
        for (const FD of this.coercers)
          if (FD.match(DD)) return FD.coerce(DD, JD);
        return this.coerceFallback(JD)
      }
      applyModifiers(DD) {
        var JD = this;
        return gF((function*() {
          let FD = DD;
          for (const DD of JD.modifiers) FD = yield DD(FD);
          return FD
        }))()
      }
      convertToExceptionList(DD, JD) {
        const FD = [],
          kD = (DD, sD, UD) => {
            var xD;
            const dD = FD.length,
              uD = void 0 === sD ? fs(fs({
                type: "string" == typeof JD.type && JD.type.length > 0 ? JD.type : "generic"
              }, "boolean" == typeof JD.handled ? {
                handled: JD.handled
              } : void 0 === JD.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof JD.synthetic ? JD.synthetic : DD.synthetic,
                exception_id: dD
              }) : {
                type: "chained",
                source: UD,
                synthetic: DD.synthetic,
                exception_id: dD,
                parent_id: sD
              },
              pD = {
                type: DD.type,
                value: DD.value,
                mechanism: uD
              };
            DD.stack && (pD.stacktrace = {
              type: "raw",
              frames: DD.stack
            }), FD.push(pD), DD.cause && kD(DD.cause, dD, "cause");
            for (const JD of null !== (xD = DD.errors) && void 0 !== xD ? xD : []) kD(JD, dD, "member")
          };
        return kD(DD), FD
      }
      buildParsingContext(DD) {
        var JD;
        return {
          chunkIdMap: Cs(this.stackParser),
          skipFirstLines: null !== (JD = DD.skipFirstLines) && void 0 !== JD ? JD : 1
        }
      }
      getAggregateErrors(DD) {
        try {
          if (YF(DD)) {
            let FD = Object.getPrototypeOf(DD);
            for (let kD = 0; FD && 100 > kD; kD++) {
              var JD;
              const kD = null === (JD = Object.getOwnPropertyDescriptor(FD, "constructor")) || void 0 === JD ? void 0 : JD.value;
              if ("function" == typeof kD && "AggregateError" === kD.name) {
                const JD = DD.errors;
                return LF(JD) ? JD : void 0
              }
              FD = Object.getPrototypeOf(FD)
            }
          }
        } catch (DD) {}
      }
      buildCoercingContext(DD, JD) {
        var FD = this;
        let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sD = 0,
          UD = 0,
          xD = !1;
        const dD = new Set,
          uD = [],
          pD = {},
          zD = function(DD, JD) {
            let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const zD = jD(JD, kD),
              tD = zD.apply;
            if (zD.apply = JD => {
                uD.push(DD);
                try {
                  return tD(JD)
                } finally {
                  uD.pop()
                }
              }, kD > 4 || kD > 0 && -1 !== uD.indexOf(DD)) return FD.coerceFallback(zD);
            const eD = "object" == typeof DD && null !== DD || "function" == typeof DD;
            if (0 === kD && sD >= 50 || eD && dD.has(DD)) return;
            eD && dD.add(DD), 0 === kD && sD++;
            const yD = FD.getAggregateErrors(DD);
            let hD, rD;
            xD || (xD = !!yD);
            try {
              if (hD = FD.applyCoercers(DD, zD), !hD) throw pD
            } catch (DD) {
              if (DD === pD) return void(0 === kD && sD--);
              if (!xD) throw DD;
              hD = FD.coerceFallback(zD)
            }
            if (!yD || sD >= 50) return hD;
            try {
              rD = yD.length
            } catch (DD) {
              return hD
            }
            if (!Number.isInteger(rD) || 0 > rD || rD > 4294967295) return hD;
            const GD = [];
            for (let xD = 0; 50 > sD && 1e3 > UD && rD > xD; xD++) {
              let kD;
              UD++;
              try {
                kD = zD.next(yD[xD])
              } catch (DD) {
                sD++, kD = FD.coerceFallback(jD(JD + 1))
              }
              kD && GD.push(kD)
            }
            return fs(fs({}, hD), {}, {
              errors: GD
            })
          },
          jD = function(FD) {
            let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return fs(fs({}, JD), {}, {
              syntheticException: 0 == FD ? JD.syntheticException : void 0,
              mechanism: 0 == FD ? DD : {},
              apply(DD) {
                const JD = zD(DD, FD, kD + 1);
                if (!JD) throw pD;
                return JD
              },
              next: DD => zD(DD, FD + 1)
            })
          },
          tD = jD(kD);
        return fs(fs({}, tD), {}, {
          apply: DD => {
            var JD;
            return null !== (JD = zD(DD, kD)) && void 0 !== JD ? JD : this.coerceFallback(tD)
          }
        })
      }
    };
    const bs = /^([a-z][a-z0-9.+-]+):/i,
      Ts = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function is(DD) {
      if (!DD || "<anonymous>" === DD) return !1;
      const JD = bs.exec(DD);
      return !JD || Ts.includes(JD[1].toLowerCase())
    }

    function ms(DD, JD, FD, kD, sD) {
      const UD = {
        platform: DD,
        filename: JD,
        function: "<anonymous>" === FD ? "?" : FD,
        in_app: is(JD)
      };
      return qF(kD) || (UD.lineno = kD), qF(sD) || (UD.colno = sD), UD
    }
    const Ks = (DD, JD) => {
        const FD = -1 !== DD.indexOf("safari-extension"),
          kD = -1 !== DD.indexOf("safari-web-extension");
        return FD || kD ? [-1 !== DD.indexOf("@") ? DD.split("@")[0] : "?", FD ? `safari-extension:${JD}` : `safari-web-extension:${JD}`] : [DD, JD]
      },
      Es = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Ys = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ms = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ns = (DD, JD) => {
        const FD = Es.exec(DD);
        if (FD) {
          const [, DD, kD, sD] = FD;
          return ms(JD, DD, "?", +kD, +sD)
        }
        const kD = Ys.exec(DD);
        if (kD) {
          if (kD[2] && 0 === kD[2].indexOf("eval")) {
            const DD = Ms.exec(kD[2]);
            DD && (kD[2] = DD[1], kD[3] = DD[2], kD[4] = DD[3])
          }
          const [DD, FD] = Ks(kD[1] || "?", kD[2]);
          return ms(JD, FD, DD, kD[3] ? +kD[3] : void 0, kD[4] ? +kD[4] : void 0)
        }
      },
      as = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Rs = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Hs = (DD, JD) => {
        const FD = as.exec(DD);
        if (FD) {
          if (FD[3] && FD[3].indexOf(" > eval") > -1) {
            const DD = Rs.exec(FD[3]);
            DD && (FD[1] = FD[1] || "eval", FD[3] = DD[1], FD[4] = DD[2], FD[5] = "")
          }
          let DD = FD[3],
            kD = FD[1] || "?";
          return [kD, DD] = Ks(kD, DD), ms(JD, DD, kD, FD[4] ? +FD[4] : void 0, FD[5] ? +FD[5] : void 0)
        }
      },
      os = /\(error: (.*)\)/;

    function gs(DD, JD) {
      return DD.filename === JD.filename && DD.function === JD.function && DD.module === JD.module && DD.lineno === JD.lineno && DD.colno === JD.colno
    }

    function vs(DD) {
      for (let JD = 1; 10 >= JD; JD++) {
        const FD = DD.length - 2 * JD;
        if (0 > FD) break;
        let kD = !0;
        for (let sD = 0; JD > sD; sD++)
          if (!gs(DD[FD + sD], DD[FD + JD + sD])) {
            kD = !1;
            break
          } if (kD) {
          for (let kD = 0; JD > kD; kD++) DD[FD + kD] = DD[FD + JD + kD];
          return DD.length = FD + JD, {
            start: FD,
            length: JD
          }
        }
      }
    }

    function Ps(DD, JD) {
      const FD = JD.start + JD.length,
        kD = Os(DD, JD);
      kD && DD.splice(FD + kD === DD.length ? FD : JD.start, kD)
    }

    function ls(DD, JD) {
      let FD = JD.start;
      for (; FD > 0 && gs(DD[FD - 1], DD[FD - 1 + JD.length]);) FD--;
      return JD.start - FD
    }

    function Os(DD, JD) {
      const FD = JD.start + JD.length;
      let kD = FD;
      for (; DD.length > kD && gs(DD[kD], DD[kD - JD.length]);) kD++;
      return kD - FD
    }

    function Qs(DD, JD) {
      const FD = JD[0];
      let kD = DD.length - (FD ? ls(DD, FD) : 0);
      for (const sD of JD) kD -= Os(DD, sD);
      return kD
    }

    function Xs(DD, JD, FD) {
      for (let kD = 0; DD.length > kD; kD++) {
        const sD = DD[(JD + kD) % DD.length],
          UD = DD[(FD + kD) % DD.length];
        if (sD !== UD) return UD > sD
      }
      return !1
    }
    var ws = class {
        match(DD) {
          return this.isDOMException(DD) || this.isDOMError(DD)
        }
        coerce(DD, JD) {
          const FD = IF(DD.stack);
          return {
            type: this.getType(DD),
            value: this.getValue(DD),
            stack: FD ? DD.stack : void 0,
            cause: DD.cause ? JD.next(DD.cause) : void 0,
            synthetic: !1
          }
        }
        getType(DD) {
          return this.isDOMError(DD) ? "DOMError" : "DOMException"
        }
        getValue(DD) {
          const JD = DD.name || (this.isDOMError(DD) ? "DOMError" : "DOMException");
          return DD.message ? `${JD}: ${DD.message}` : JD
        }
        isDOMException(DD) {
          return EF(DD, "DOMException")
        }
        isDOMError(DD) {
          return EF(DD, "DOMError")
        }
      },
      Ws = class {
        match(DD) {
          return YF(DD)
        }
        coerce(DD, JD) {
          var FD;
          const kD = this.getStack(DD),
            sD = void 0 === kD ? null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack : void 0,
            UD = !!sD;
          return {
            type: this.getType(DD),
            value: this.getMessage(DD, JD),
            stack: null != kD ? kD : sD,
            cause: DD.cause ? JD.next(DD.cause) : void 0,
            synthetic: UD
          }
        }
        getType(DD) {
          return DD.name || DD.constructor.name
        }
        getMessage(DD, JD) {
          const FD = DD.message;
          return String(FD.error && "string" == typeof FD.error.message ? FD.error.message : FD)
        }
        getStack(DD) {
          try {
            const JD = DD.stacktrace;
            if ("string" == typeof JD && JD.length > 0) return JD;
            const FD = DD.stack;
            return "string" == typeof FD && FD.length > 0 ? FD : void 0
          } catch (DD) {
            return
          }
        }
      },
      As = class {
        match(DD) {
          return !!EF(DD, "ErrorEvent") && (null != DD.error || this._hasUsableMessage(DD))
        }
        coerce(DD, JD) {
          var FD;
          if (null != DD.error) return JD.apply(DD.error);
          const kD = JD.apply(DD.message);
          return fs(fs({}, kD), {}, {
            stack: null !== (FD = this._buildLocationStack(DD)) && void 0 !== FD ? FD : kD.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(DD) {
          return IF(DD.message) && DD.message.length > 0
        }
        _buildLocationStack(DD) {
          var JD, FD;
          const kD = DD,
            sD = null !== (JD = kD.lineno) && void 0 !== JD ? JD : 0,
            UD = null !== (FD = kD.colno) && void 0 !== FD ? FD : 0;
          if (IF(kD.filename) && 0 !== kD.filename.length && 0 !== sD) return `Error\n    at ${kD.filename}:${sD}:${UD}`
        }
      };
    const DU = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var JU = class {
      match(DD) {
        return "string" == typeof DD
      }
      coerce(DD, JD) {
        var FD;
        const [kD, sD] = this.getInfos(DD);
        return {
          type: null != kD ? kD : "Error",
          value: null != sD ? sD : DD,
          stack: null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack,
          synthetic: !0
        }
      }
      getInfos(DD) {
        let JD = "Error",
          FD = DD;
        const kD = DD.match(DU);
        return kD && (JD = kD[1], FD = kD[2]), [JD, FD]
      }
    };
    const FU = ["fatal", "error", "warning", "log", "info", "debug"];

    function kU(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const FD = Object.keys(DD);
      if (FD.sort(), !FD.length) return "[object has no keys]";
      for (let kD = FD.length; kD > 0; kD--) {
        const DD = FD.slice(0, kD).join(", ");
        if (JD >= DD.length) return kD === FD.length ? DD : DD.length > JD ? `${DD.slice(0,JD)}...` : DD
      }
      return ""
    }
    var sU = class {
        match(DD) {
          return "object" == typeof DD && null !== DD
        }
        coerce(DD, JD) {
          var FD, kD;
          const sD = this.getErrorPropertyFromObject(DD);
          return sD ? JD.apply(sD) : {
            type: this.getType(DD),
            value: this.getValue(DD),
            stack: null !== (FD = this.getStack(DD)) && void 0 !== FD ? FD : null === (kD = JD.syntheticException) || void 0 === kD ? void 0 : kD.stack,
            level: this.isSeverityLevel(DD.level) ? DD.level : "error",
            synthetic: !0
          }
        }
        getType(DD) {
          if (MF(DD)) return DD.constructor.name;
          const JD = "name" in DD ? DD.name : void 0;
          return IF(JD) && !cF(JD) ? JD : "Error"
        }
        getValue(DD) {
          if ("name" in DD && "string" == typeof DD.name) {
            let JD = `'${DD.name}' captured as exception`;
            return "message" in DD && "string" == typeof DD.message && (JD += ` with message: '${DD.message}'`), JD
          }
          if ("message" in DD && "string" == typeof DD.message) return DD.message;
          const JD = this.getObjectClassName(DD);
          return `${JD&&"Object"!==JD?`'${JD}'`:"Object"} captured as exception with keys: ${kU(DD)}`
        }
        isSeverityLevel(DD) {
          return IF(DD) && !cF(DD) && FU.indexOf(DD) >= 0
        }
        getStack(DD) {
          try {
            return IF(DD.stacktrace) && DD.stacktrace.length > 0 ? DD.stacktrace : IF(DD.stack) && DD.stack.length > 0 ? DD.stack : void 0
          } catch (DD) {
            return
          }
        }
        getErrorPropertyFromObject(DD) {
          for (const JD in DD)
            if ({}.hasOwnProperty.call(DD, JD)) {
              const FD = DD[JD];
              if (YF(FD)) return FD
            }
        }
        getObjectClassName(DD) {
          try {
            const JD = Object.getPrototypeOf(DD);
            return JD ? JD.constructor.name : void 0
          } catch (DD) {
            return
          }
        }
      },
      UU = class {
        match(DD) {
          return MF(DD)
        }
        coerce(DD, JD) {
          var FD;
          const kD = DD.constructor.name;
          return {
            type: kD,
            value: `${kD} captured as exception with keys: ${kU(DD)}`,
            stack: null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack,
            synthetic: !0
          }
        }
      },
      xU = class {
        match(DD) {
          return KF(DD)
        }
        coerce(DD, JD) {
          var FD;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(DD)}`,
            stack: null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack,
            synthetic: !0
          }
        }
      },
      dU = class {
        match(DD) {
          return EF(DD, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(DD)
        }
        isCustomEventWrappingRejection(DD) {
          if (!MF(DD)) return !1;
          try {
            const JD = DD.detail;
            return null != JD && "object" == typeof JD && "reason" in JD
          } catch (DD) {
            return !1
          }
        }
        coerce(DD, JD) {
          var FD;
          const kD = this.getUnhandledRejectionReason(DD);
          return KF(kD) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(kD)}`,
            stack: null === (FD = JD.syntheticException) || void 0 === FD ? void 0 : FD.stack,
            synthetic: !0
          } : JD.apply(kD)
        }
        getUnhandledRejectionReason(DD) {
          try {
            if ("reason" in DD) return DD.reason;
            if ("detail" in DD && null != DD.detail && "object" == typeof DD.detail && "reason" in DD.detail) return DD.detail.reason
          } catch (DD) {}
          return DD
        }
      };
    const uU = "$message",
      pU = "$timestamp",
      zU = new Set([uU, pU]),
      jU = {
        enabled: !0,
        max_bytes: 32768
      };

    function tU(DD) {
      var JD;
      return DD ? {
        enabled: null !== (JD = DD.enabled) && void 0 !== JD ? JD : jU.enabled,
        max_bytes: yU(DD.max_bytes, jU.max_bytes)
      } : fs({}, jU)
    }
    var eU = class {
      constructor(DD) {
        this._entries = [], this._totalBytes = 0, this._config = tU(DD)
      }
      setConfig(DD) {
        this._config = tU(DD), this._trimToMaxBytes()
      }
      add(DD) {
        const JD = function(DD) {
          let JD;
          try {
            JD = hF(DD)
          } catch (DD) {
            return
          }
          try {
            const DD = JSON.parse(JD);
            if (!fF(DD)) return;
            const FD = DD,
              kD = FD[uU],
              sD = FD[pU];
            if (!IF(kD) || 0 === kD.trim().length) return;
            if (!IF(sD) && !VF(sD)) return;
            return {
              step: FD,
              json: JD
            }
          } catch (DD) {
            return
          }
        }(DD);
        if (!JD) return;
        const FD = function(DD) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(DD).length;
          const JD = encodeURIComponent(DD);
          let FD = 0;
          for (let kD = 0; JD.length > kD; kD++) "%" === JD[kD] ? (FD += 1, kD += 2) : FD += 1;
          return FD
        }(JD.json);
        FD > this._config.max_bytes || (this._entries.push({
          step: JD.step,
          bytes: FD
        }), this._totalBytes += FD, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((DD => DD.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const DD = this._entries.shift();
          DD && (this._totalBytes -= DD.bytes)
        }
      }
    };

    function yU(DD, JD) {
      if (!VF(DD) || 1 / 0 === DD || -1 / 0 === DD) return JD;
      const FD = Math.floor(DD);
      return 0 > FD ? JD : FD
    }
    const hU = DD => {
      if ("string" != typeof DD) return DD;
      try {
        return JSON.parse(DD)
      } catch (sD) {
        return DD
      }
    };

    function rU(DD) {
      return "string" == typeof DD || DD
    }

    function GU(DD) {
      return "string" == typeof DD ? DD : void 0
    }
    const BU = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      LU = "NativeGzipValidationError",
      SU = DD => DD.length >= 2 && 31 === DD[0] && 139 === DD[1],
      fU = (DD, JD) => DD === pF.GZipJS || JD === pF.GZipJS || "gzip" === JD,
      nU = DD => !(!DD || "object" != typeof DD) && "NotReadableError" === ("name" in DD ? String(DD.name) : "");
    let qU;
    const IU = DD => {
        throw ts(LU, `Native gzip produced invalid output: ${DD}`)
      },
      cU = (CU = gF((function*(DD, JD) {
        18 > DD.size && IU("too-short");
        const FD = new Uint8Array(yield DD.slice(0, 10).arrayBuffer());
        SU(FD) && 8 === FD[2] || IU("invalid-header");
        const kD = new DataView(yield DD.slice(DD.size - 8).arrayBuffer());
        kD.getUint32(0, !0) !== (DD => {
          const JD = (() => {
            if (qU) return qU;
            qU = [];
            for (let DD = 0; 256 > DD; DD++) {
              let JD = DD;
              for (let DD = 0; 8 > DD; DD++) JD = 1 & JD ? 3988292384 ^ JD >>> 1 : JD >>> 1;
              qU[DD] = JD >>> 0
            }
            return qU
          })();
          let FD = 4294967295;
          for (let kD = 0; DD.length > kD; kD++) FD = JD[255 & (FD ^ DD[kD])] ^ FD >>> 8;
          return (4294967295 ^ FD) >>> 0
        })(JD) && IU("invalid-crc");
        const sD = JD.length >>> 0;
        kD.getUint32(4, !0) !== sD && IU("invalid-size")
      })), function(DD, JD) {
        return CU.apply(this, arguments)
      });
    var CU;

    function ZU() {
      return ZU = gF((function*(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FD = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const JD = (new TextEncoder).encode(DD),
            FD = new globalThis.CompressionStream("gzip"),
            sD = FD.writable.getWriter(),
            UD = sD.write(JD).then((() => sD.close())).catch((kD = gF((function*(DD) {
              try {
                yield sD.abort(DD)
              } catch (DD) {}
              throw DD
            })), function(DD) {
              return kD.apply(this, arguments)
            })),
            xD = new Response(FD.readable).blob(),
            [dD] = yield Promise.all([xD, UD]);
          return yield cU(dD, JD), dD
        } catch (DD) {
          if (null == FD ? void 0 : FD.rethrow) throw DD;
          return JD && console.error("Failed to gzip compress data", DD), null
        }
        var kD
      })), ZU.apply(this, arguments)
    }

    function VU(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if ({}.hasOwnProperty.call(DD, kD)) {
            if (JD.includes(kD)) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; UD.length > kD; kD++) JD.includes(FD = UD[kD]) || {}.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    const bU = "[redacted]",
      TU = /^[A-Za-z0-9+/\n\r]+=*$/,
      iU = /^[A-Za-z0-9_-]+={0,2}$/,
      mU = /[-_]/,
      KU = /^data:[^,\s]*;base64,/i,
      EU = /^[A-Za-z0-9+/_-]+={0,2}$/,
      YU = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      MU = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      NU = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      aU = /[\s<>"]/,
      RU = new RegExp(NU.source, "i"),
      HU = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      oU = new RegExp(`^${HU.source}`, "i"),
      gU = new RegExp(HU.source, "gi"),
      vU = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      PU = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      lU = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      OU = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      QU = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      XU = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      wU = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      WU = /\b\d(?:[ ./-]?\d){12,}\b/g,
      AU = /\d+/g,
      Dx = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Jx = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Fx(DD) {
      return function(DD) {
        return MU.test(DD)
      }(DD) || vU.test(DD) || PU.test(DD)
    }

    function kx(DD) {
      return DD.split("&", 129).length > 128
    }

    function sx(DD, JD, FD) {
      return Fx(DD) || JD.includes(";") && function(DD) {
        return DD.split(";").some((DD => Fx(DD.split("=", 1)[0])))
      }(JD) ? bU : RU.test(JD) ? FD ? zx(JD, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : bU : JD
    }

    function Ux(DD, JD) {
      const FD = new URLSearchParams;
      let kD = !1,
        sD = !1;
      for (const [UD, xD] of new URLSearchParams(DD)) {
        const DD = jx(UD),
          dD = jx(xD);
        kD || (kD = DD !== UD || dD !== xD);
        const uD = sx(DD, dD, JD);
        kD || (kD = uD !== dD), sD = Fx(DD) || uD !== dD, FD.append(DD, uD)
      }
      return {
        changed: kD,
        lastFieldSensitive: sD,
        serialized: FD.toString()
      }
    }

    function xx(DD, JD) {
      if (!DD.includes("=")) return {
        value: dx(DD, JD),
        lastFieldSensitive: !1
      };
      const FD = Ux(DD, JD);
      return {
        value: FD.changed ? FD.serialized : DD,
        lastFieldSensitive: FD.lastFieldSensitive
      }
    }

    function dx(DD, JD) {
      return JD ? zx(DD, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : RU.test(DD) ? bU : DD
    }

    function ux(DD, JD, FD) {
      return "#" === DD ? !JD.fragment && (JD.fragment = !0) : "?" === DD && (JD.fragment ? "=" !== FD && !JD.fragmentQuery && (JD.fragmentQuery = !0) : !JD.query && (JD.query = !0))
    }

    function px(DD, JD) {
      var FD;
      if (DD.length > 8192 && oU.test(DD)) return bU;
      const {
        address: kD,
        suffix: sD
      } = JD.stripPunctuation ? function(DD) {
        let JD = DD.length;
        for (; JD > 0 && ".,;:!?)]}'".includes(DD[JD - 1]);) JD--;
        return {
          address: DD.slice(0, JD),
          suffix: DD.slice(JD)
        }
      }(DD) : {
        address: DD,
        suffix: ""
      };
      let UD;
      try {
        UD = new URL(kD)
      } catch (DD) {
        return bU + sD
      }
      const xD = UD.search.slice(1),
        dD = "" !== UD.hash,
        uD = function(DD) {
          const JD = DD.slice(1),
            FD = JD.indexOf("?");
          return 0 > FD ? {
            head: JD,
            tail: null
          } : {
            head: JD.slice(0, FD),
            tail: JD.slice(FD + 1)
          }
        }(UD.hash);
      if (kx(xD) || kx(uD.head) || kx(null !== (FD = uD.tail) && void 0 !== FD ? FD : "")) return bU + sD;
      let pD = !1;
      (UD.username || UD.password) && (UD.username = bU, UD.password = "", pD = !0);
      const zD = Ux(xD, JD.allowNestedUrls);
      zD.changed && (UD.search = zD.serialized, pD = !0);
      const jD = xx(uD.head, JD.allowNestedUrls),
        tD = null === uD.tail ? null : (eD = uD.tail, jD.lastFieldSensitive ? {
          value: "" === eD ? "" : bU,
          lastFieldSensitive: !0
        } : xx(eD, JD.allowNestedUrls));
      var eD;
      const yD = null === tD ? jD.value : `${jD.value}?${tD.value}`;
      yD !== UD.hash.slice(1) && (UD.hash = yD, pD = !0);
      const hD = dD ? null != tD ? tD : jD : zD;
      return (pD ? jx(UD.toString()) : kD) + (hD.lastFieldSensitive ? "" : sD)
    }

    function zx(DD, JD) {
      return DD.replace(NU, (FD => function(DD, JD) {
        const FD = function(DD) {
          if (!DD.includes("://")) return [];
          const JD = [...DD.matchAll(gU)].map((DD => DD.index)),
            FD = [],
            kD = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let sD = 0,
            UD = !1,
            xD = "";
          for (let dD = 0; DD.length > dD && JD.length > sD; dD++) {
            JD[sD] === dD && (dD > 0 && "=" !== xD && FD.push(dD), sD++);
            const uD = DD[dD];
            ux(uD, kD, xD) ? (xD = uD, UD = !0) : UD && "=&".includes(uD) && (xD = uD)
          }
          return FD
        }(DD);
        if (0 === FD.length) return px(DD, JD);
        let kD = "",
          sD = 0;
        for (const UD of FD) kD += px(DD.slice(sD, UD), fs(fs({}, JD), {}, {
          stripPunctuation: !1
        })), sD = UD;
        return kD + px(DD.slice(sD), JD)
      }(FD, fs(fs({}, JD), {}, {
        stripPunctuation: JD.stripPunctuation && FD.length !== DD.length
      }))))
    }

    function jx(DD) {
      return DD.replace(YU, bU)
    }

    function tx(DD) {
      let JD = 0,
        FD = !1;
      for (let kD = DD.length - 1; kD >= 0; kD--) {
        let sD = DD.charCodeAt(kD) - 48;
        if (0 > sD || sD > 9) return !1;
        FD && (sD *= 2, sD > 9 && (sD -= 9)), JD += sD, FD = !FD
      }
      return JD % 10 == 0
    }

    function ex(DD) {
      const JD = [];
      for (let UD = AU.exec(DD); null !== UD; UD = AU.exec(DD)) JD.push({
        digits: UD[0],
        start: UD.index,
        end: UD.index + UD[0].length
      });
      let FD = "",
        kD = 0,
        sD = 0;
      for (; JD.length > sD;) {
        let UD = "",
          xD = -1;
        for (let DD = sD; JD.length > DD && (UD += JD[DD].digits, 19 >= UD.length); DD++) UD.length >= 13 && tx(UD) && (xD = DD);
        0 > xD ? sD++ : (FD += DD.slice(kD, JD[sD].start) + bU, kD = JD[xD].end, sD = xD + 1)
      }
      return FD + DD.slice(kD)
    }
    const yx = {}.propertyIsEnumerable;

    function hx(DD, JD) {
      try {
        return Bx(DD, JD, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (DD) {
        return []
      }
    }

    function rx(DD, JD, FD, kD) {
      if (0 >= FD.remainingNodes) return {
        stringValue: ks
      };
      if (FD.remainingNodes--, TF(DD)) return {
        boolValue: DD
      };
      if ("bigint" == typeof DD) return function(DD, JD) {
        const FD = DD.toString(),
          kD = BigInt("9223372036854775808");
        return DD >= kD || -kD > DD ? (null == JD || JD.debug(`Attribute ${FD} is outside the int64 range; encoding it as a string`), {
          stringValue: FD
        }) : {
          intValue: FD
        }
      }(DD, JD);
      if ("number" == typeof DD) {
        if (!Number.isFinite(DD)) return {
          stringValue: String(DD)
        };
        if (Number.isInteger(DD)) {
          if (Number.isSafeInteger(DD)) return {
            intValue: String(DD)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(DD)
          };
          const FD = BigInt(DD).toString();
          return DD >= 0x8000000000000000 || -0x8000000000000000 > DD ? (null == JD || JD.debug(`Attribute ${FD} is outside the int64 range; encoding it as a string`), {
            stringValue: FD
          }) : {
            intValue: FD
          }
        }
        return {
          doubleValue: DD
        }
      }
      if ("string" == typeof DD) return {
        stringValue: Us(DD)
      };
      if ("function" == typeof DD) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof DD) return {
        stringValue: String(DD)
      };
      if ("object" == typeof DD && null !== DD) {
        if (FD.ancestors.has(DD)) return {
          stringValue: "[Circular]"
        };
        if (kD >= 20) return {
          stringValue: ks
        };
        if (DD instanceof Date) {
          const JD = DD.getTime(),
            FD = Number.isFinite(JD) ? DD.toISOString() : String(DD);
          return {
            stringValue: "string" == typeof FD ? Us(FD) : String(FD)
          }
        }
        FD.ancestors.add(DD);
        try {
          try {
            const sD = DD.toJSON;
            if ("function" == typeof sD) return rx(sD.call(DD), JD, FD, kD + 1)
          } catch (DD) {}
          return LF(DD) ? {
            arrayValue: {
              values: Gx(DD, JD, FD, kD + 1)
            }
          } : {
            kvlistValue: {
              values: Bx(DD, JD, FD, kD + 1)
            }
          }
        } finally {
          FD.ancestors.delete(DD)
        }
      }
      return {
        stringValue: Us(String(DD))
      }
    }

    function Gx(DD, JD, FD, kD) {
      const sD = [],
        UD = Math.min(DD.length, 1e3);
      let xD = 0;
      for (; UD > xD && FD.remainingNodes > 0; xD++) try {
        const UD = xD in DD ? DD[xD] : void 0;
        if (ZF(UD)) continue;
        sD.push(rx(UD, JD, FD, kD))
      } catch (DD) {
        sD.push({
          stringValue: ss
        })
      }
      return DD.length > xD && sD.push({
        stringValue: ks
      }), sD
    }

    function Bx(DD, JD, FD, kD) {
      const sD = [];
      for (const UD in DD)
        if (yx.call(DD, UD)) {
          if (!UD) {
            null == JD || JD.debug("Dropping an attribute with an empty key");
            continue
          }
          if (sD.length >= 1e3 || 0 >= FD.remainingNodes) {
            null == JD || JD.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const xD = DD[UD];
            if (CF(xD) || qF(xD)) continue;
            sD.push({
              key: Us(UD),
              value: rx(xD, JD, FD, kD)
            })
          } catch (DD) {
            sD.push({
              key: Us(UD),
              value: {
                stringValue: ss
              }
            })
          }
        } return sD
    }

    function Lx(DD, JD, FD) {
      return fs(fs(fs(fs({}, xs({}, DD.resourceAttributes)), {}, {
        "service.name": DD.serviceName || "unknown_service"
      }, DD.environment && {
        "deployment.environment": DD.environment
      }), DD.serviceVersion && {
        "service.version": DD.serviceVersion
      }), {}, {
        "telemetry.sdk.name": JD,
        "telemetry.sdk.version": FD
      })
    }
    const Sx = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function fx(DD, JD) {
      const FD = xs({}, DD),
        kD = {};
      for (const sD of Sx)({}).hasOwnProperty.call(FD, sD) && (kD[sD] = FD[sD], delete FD[sD]);
      return [...hx(FD, JD), ...hx(kD, JD)]
    }
    const nx = {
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
      qx = {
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
      Ix = qx.info;

    function cx(DD) {
      try {
        return Us(String(DD))
      } catch (DD) {
        return ss
      }
    }

    function Cx(DD, JD, FD, kD) {
      const sD = DD.level || "info",
        {
          text: UD,
          number: xD
        } = qx[sD] || Ix,
        dD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(DD) + "000000"
        }(VF(kD) ? kD : void 0),
        uD = {};
      JD.distinctId && (uD.posthogDistinctId = JD.distinctId), JD.sessionId && (uD.sessionId = JD.sessionId), JD.windowId && (uD["window.id"] = JD.windowId), ZF(JD.sessionStartTimestamp) || (uD.sessionStartTimestamp = String(JD.sessionStartTimestamp)), ZF(JD.lastActivityTimestamp) || (uD.lastActivityTimestamp = String(JD.lastActivityTimestamp)), JD.currentUrl && (uD["url.full"] = JD.currentUrl), JD.screenName && (uD["screen.name"] = JD.screenName), JD.appState && (uD["app.state"] = JD.appState), JD.activeFeatureFlags && JD.activeFeatureFlags.length > 0 && (uD.feature_flags = JD.activeFeatureFlags);
      const pD = fs({}, uD),
        zD = DD.attributes;
      if (zD) {
        let DD = [];
        try {
          DD = Object.keys(zD)
        } catch (JD) {
          DD = []
        }
        for (const FD of DD) {
          let DD;
          try {
            DD = zD[FD]
          } catch (JD) {
            DD = ss
          }
          Object.defineProperty(pD, FD, {
            value: DD,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const jD = {
        timeUnixNano: dD,
        observedTimeUnixNano: dD,
        severityNumber: xD,
        severityText: UD,
        body: {
          stringValue: cx(DD.body)
        },
        attributes: hx(pD, FD)
      };
      return DD.trace_id && (jD.traceId = DD.trace_id), DD.span_id && (jD.spanId = DD.span_id), qF(DD.trace_flags) || (jD.flags = DD.trace_flags), jD
    }

    function Zx(DD, JD, FD) {
      return Lx(DD, JD, FD)
    }

    function Vx(DD, JD, FD, kD) {
      return {
        resourceLogs: [{
          resource: {
            attributes: fx(JD)
          },
          scopeLogs: [{
            scope: {
              name: FD,
              version: kD
            },
            logRecords: DD
          }]
        }]
      }
    }
    var bx = class {
      constructor(DD) {
        this._onFire = DD, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(DD) {
        this.clear(), this._firesAt = Date.now() + DD, this._timer = hs((() => {
          this._timer = void 0, this._onFire()
        }), DD)
      }
      armNoEarlierThan(DD) {
        this._timer && Date.now() + DD <= this._firesAt || this.arm(DD)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Tx() {
      return .75 + .5 * Math.random()
    }

    function ix(DD, JD, FD, kD) {
      const sD = Math.min(Math.max(0, JD - 1), 6),
        UD = DD * Math.pow(2, sD);
      return Math.round((void 0 === kD ? UD : Math.min(UD, Math.max(kD, DD))) * FD)
    }
    var mx = class {
      constructor(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          xD = arguments.length > 6 ? arguments[6] : void 0;
        var dD;
        this._instance = DD, this._config = JD, this._logger = FD, this._getContext = kD, this._onReady = sD, this._waitForStoragePersist = UD, this._scopeName = xD, this._flushTimer = new bx((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new us, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = JD.maxBufferSize, this._maxQueueSize = Math.max(null !== (dD = JD.maxQueueSize) && void 0 !== dD ? dD : JD.maxBufferSize, JD.maxBufferSize), this._flushIntervalMs = JD.flushIntervalMs, this._maxBatchRecordsPerPost = JD.maxBatchRecordsPerPost, this._rateCapWindowMs = JD.rateCapWindowMs, this._maxLogsPerInterval = JD.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(uF.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(DD, JD) {
        var FD;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == DD ? void 0 : DD.body)) return;
        const kD = this._runBeforeSend(DD);
        if (null === kD) return;
        if (!kD.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const sD = {
          record: Cx(kD, null !== (FD = null == JD ? void 0 : JD.context) && void 0 !== FD ? FD : this._getContext(), this._logger, null == JD ? void 0 : JD.occurredAtMs)
        };
        this._onReady((() => this._enqueue(sD)))
      }
      _runBeforeSend(DD) {
        const JD = this._config.beforeSend;
        if (!JD) return DD;
        const FD = LF(JD) ? JD : [JD];
        let kD = DD;
        for (const sD of FD) try {
          const DD = sD(kD);
          if (!DD) return this._logger.info("Log was rejected in beforeSend function"), null;
          kD = DD
        } catch (DD) {
          return this._logger.error("Error in beforeSend function for log:", DD), null
        }
        return kD
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const DD = Date.now(),
          JD = DD - this._intervalWindowStart;
        return this._rateCapWindowMs > JD && JD >= 0 || (this._intervalWindowStart = DD, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var DD = this;
        return gF((function*() {
          if (!DD._instance.isDisabled) return DD._flushPromise || (DD._flushPromise = DD._flushInner().finally((() => {
            DD._flushPromise = null
          }))), DD._flushPromise
        }))()
      }
      _flushInner() {
        var DD = this;
        return gF((function*() {
          var JD;
          DD._flushTimer.clear();
          let FD = null !== (JD = DD._instance.getPersistedProperty(uF.LogsQueue)) && void 0 !== JD ? JD : [];
          if (0 === FD.length) return;
          const kD = FD.length;
          let sD = 0;
          for (; FD.length > 0 && kD > sD;) {
            var UD, xD;
            const JD = DD._queueGeneration;
            DD._evictedSinceAdvance = 0;
            const kD = Math.min(FD.length, DD._maxBatchRecordsPerPost),
              dD = FD.slice(0, kD),
              uD = Vx(dD.map((DD => DD.record)), DD._buildResourceAttributes(), null !== (UD = DD._scopeName) && void 0 !== UD ? UD : DD._instance.getLibraryId(), DD._instance.getLibraryVersion()),
              pD = yield DD._instance._sendLogsBatch(uD);
            if (DD._queueGeneration !== JD) return;
            if ("too-large" === pD.kind && dD.length > 1) DD._maxBatchRecordsPerPost = Math.max(1, Math.floor(dD.length / 2)), DD._logger.warn(`Logs batch of size ${dD.length} was too large for the ingestion endpoint, reducing batch size to ${DD._maxBatchRecordsPerPost}`);
            else {
              if (DD._retryAfter.record(pD), DD._flushTimer.pending && DD._flushTimer.arm(Math.max(DD._flushIntervalMs, DD._retryAfter.remainingMs())), "retry-later" === pD.kind) throw pD.error;
              if ("too-large" === pD.kind ? DD._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === pD.kind && DD._config.maxBatchRecordsPerPost > DD._maxBatchRecordsPerPost && (DD._maxBatchRecordsPerPost = Math.min(DD._config.maxBatchRecordsPerPost, DD._maxBatchRecordsPerPost + 1)), yield DD._persistQueueAdvance(dD.length), FD = null !== (xD = DD._instance.getPersistedProperty(uF.LogsQueue)) && void 0 !== xD ? xD : [], sD += dD.length, "fatal" === pD.kind) throw pD.error
            }
          }
        }))()
      }
      _persistQueueAdvance(DD) {
        var JD = this;
        return gF((function*() {
          var FD;
          const kD = Math.max(0, DD - JD._evictedSinceAdvance),
            sD = null !== (FD = JD._instance.getPersistedProperty(uF.LogsQueue)) && void 0 !== FD ? FD : [];
          JD._instance.setPersistedProperty(uF.LogsQueue, sD.slice(kD)), yield JD._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Zx(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(DD) {
        var JD;
        if (this._instance.optedOut) return;
        const FD = null !== (JD = this._instance.getPersistedProperty(uF.LogsQueue)) && void 0 !== JD ? JD : [];
        this._maxQueueSize > FD.length || (FD.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), FD.push(DD), this._instance.setPersistedProperty(uF.LogsQueue, FD), this._maxBufferSize > FD.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(ix(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const DD = this._instance.getPersistedProperty(uF.LogsQueue);
        return !!DD && DD.length > 0
      }
      shutdown(DD) {
        var JD = this;
        return gF((function*() {
          JD._flushTimer.clear();
          const FD = JD.flush().catch((() => {}));
          void 0 !== DD ? yield rs(FD, DD): yield FD
        }))()
      }
      flushWithTimeout(DD) {
        var JD = this;
        return gF((function*() {
          const FD = JD.flush();
          yield rs(FD, DD, (() => {
            FD.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (DD => {
          this._consecutiveFlushFailures++, this._flushJitter = Tx(), this._logger.error("PostHog logs flush failed:", DD)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Kx = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Ex(DD) {
      return String(DD) + "000000"
    }

    function Yx(DD, JD, FD, kD) {
      let sD = "";
      return kD && (sD = Object.keys(kD).sort().map((DD => `${JSON.stringify(DD)}:${JSON.stringify(kD[DD])}`)).join(",")), `${DD}\0${JD}\0${null!=FD?FD:""}\0${sD}`
    }
    var Mx = class {
      constructor(DD, JD, FD) {
        this._instance = DD, this._config = JD, this._logger = FD, this._series = new Map, this._flushTimer = new bx((() => this.flush().catch((DD => {
          this._logger.error("Metrics flush failed:", DD)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new us, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: DD,
          type: "count",
          value: JD,
          unit: null == FD ? void 0 : FD.unit,
          attributes: null == FD ? void 0 : FD.attributes
        })
      }
      gauge(DD, JD, FD) {
        this._capture({
          name: DD,
          type: "gauge",
          value: JD,
          unit: null == FD ? void 0 : FD.unit,
          attributes: null == FD ? void 0 : FD.attributes
        })
      }
      histogram(DD, JD, FD) {
        this._capture({
          name: DD,
          type: "histogram",
          value: JD,
          unit: null == FD ? void 0 : FD.unit,
          attributes: null == FD ? void 0 : FD.attributes
        })
      }
      flush() {
        var DD = this;
        const JD = this._flushPromise,
          FD = function() {
            var FD = gF((function*() {
              JD && (yield JD.catch((() => {}))), yield DD._doFlush()
            }));
            return function() {
              return FD.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === FD && (this._flushPromise = null)
          }));
        return this._flushPromise = FD, FD
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const DD = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(DD)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(DD) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const JD = this._runBeforeSend(DD);
        if (null === JD) return;
        if (!JD.name || "string" != typeof JD.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof JD.value || !Number.isFinite(JD.value)) return void this._logger.warn(`Dropping metric '${JD.name}': value must be a finite number`);
        if ("count" === JD.type && 0 > JD.value) return void this._logger.warn(`Dropping count '${JD.name}': counters are monotonic, value must be >= 0`);
        let FD, kD;
        try {
          FD = JD.attributes ? fs({}, JD.attributes) : void 0, kD = Yx(JD.type, JD.name, JD.unit, FD)
        } catch (DD) {
          return void this._logger.warn(`Dropping metric '${JD.name}': attributes could not be serialized`, DD)
        }
        let sD = this._series.get(kD);
        if (!sD) {
          if (!this._admitNewSeries()) return;
          sD = {
            name: JD.name,
            type: JD.type,
            unit: JD.unit,
            attributes: FD,
            windowStartMs: Date.now()
          }, this._series.set(kD, sD)
        }
        const UD = this._typeByName.get(JD.name);
        void 0 === UD ? this._typeByName.set(JD.name, JD.type) : UD === JD.type || this._typeCollisionWarned.has(JD.name) || (this._typeCollisionWarned.add(JD.name), this._logger.warn(`Metric name '${JD.name}' is already used as a ${UD}; recording it as a ${JD.type} too will blend both series in charts. Use a distinct name.`)), this._fold(sD, JD.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(DD, JD) {
        switch (DD.type) {
          case "count":
            var FD;
            DD.total = (null !== (FD = DD.total) && void 0 !== FD ? FD : 0) + JD;
            break;
          case "gauge":
            DD.last = JD;
            break;
          case "histogram": {
            DD.hist || (DD.hist = {
              count: 0,
              sum: 0,
              min: JD,
              max: JD,
              bucketCounts: new Array(Kx.length + 1).fill(0)
            });
            const FD = DD.hist;
            FD.count += 1, FD.sum += JD, FD.min = Math.min(FD.min, JD), FD.max = Math.max(FD.max, JD), FD.bucketCounts[function(DD, JD) {
              for (let FD = 0; JD.length > FD; FD++)
                if (JD[FD] >= DD) return FD;
              return JD.length
            }(JD, Kx)] += 1;
            break
          }
        }
      }
      _runBeforeSend(DD) {
        const JD = this._config.beforeSend;
        if (!JD) return DD;
        const FD = LF(JD) ? JD : [JD];
        let kD = DD;
        for (const sD of FD) try {
          const DD = sD(kD);
          if (!DD) return this._logger.info("Metric was rejected in beforeSend function"), null;
          kD = DD
        } catch (DD) {
          return this._logger.error("Error in beforeSend function for metric:", DD), null
        }
        return kD
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(ix(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var DD = this;
        return gF((function*() {
          if (DD._flushTimer.clear(), 0 === DD._series.size) return;
          const JD = DD._series;
          DD._series = new Map, DD._seriesCapWarned = !1, DD._typeByName = new Map, DD._typeCollisionWarned = new Set;
          const FD = DD._generation,
            kD = yield DD._instance._sendMetricsBatch(DD._buildPayload(JD));
          if (FD === DD._generation) switch (DD._retryAfter.record(kD), "retry-later" === kD.kind ? (DD._consecutiveFlushFailures++, DD._flushJitter = Tx()) : (DD._consecutiveFlushFailures = 0, DD._flushJitter = 1), DD._flushTimer.pending && DD._flushTimer.arm(DD._nextFlushDelay()), kD.kind) {
            case "ok":
              return;
            case "retry-later":
              return DD._mergeWindowBack(JD), void DD._flushTimer.armNoEarlierThan(DD._nextFlushDelay());
            case "too-large":
              return void DD._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void DD._logger.error("Failed to send metrics batch:", kD.error)
          }
        }))()
      }
      _buildPayload(DD) {
        return JD = this._buildMetrics(DD), FD = function(DD, JD, FD) {
          return Lx(DD, JD, FD)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), kD = this._instance.getLibraryId(), sD = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: fx(FD)
            },
            scopeMetrics: [{
              scope: {
                name: kD,
                version: sD
              },
              metrics: JD
            }]
          }]
        };
        var JD, FD, kD, sD
      }
      _buildMetrics(DD) {
        const JD = Ex(Date.now()),
          FD = new Map;
        for (const xD of DD.values()) {
          var kD;
          const DD = Yx(xD.type, xD.name, xD.unit, void 0);
          let dD = FD.get(DD);
          dD || (dD = fs({
            name: xD.name
          }, xD.unit && {
            unit: xD.unit
          }), "count" === xD.type ? dD.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === xD.type ? dD.gauge = {
            dataPoints: []
          } : dD.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, FD.set(DD, dD));
          const uD = hx(null !== (kD = xD.attributes) && void 0 !== kD ? kD : {}, this._logger),
            pD = Ex(xD.windowStartMs);
          if ("count" === xD.type) {
            var sD;
            const DD = {
              attributes: uD,
              startTimeUnixNano: pD,
              timeUnixNano: JD,
              asDouble: null !== (sD = xD.total) && void 0 !== sD ? sD : 0
            };
            dD.sum.dataPoints.push(DD)
          } else if ("gauge" === xD.type) {
            var UD;
            const DD = {
              attributes: uD,
              timeUnixNano: JD,
              asDouble: null !== (UD = xD.last) && void 0 !== UD ? UD : 0
            };
            dD.gauge.dataPoints.push(DD)
          } else xD.hist && dD.histogram.dataPoints.push({
            attributes: uD,
            startTimeUnixNano: pD,
            timeUnixNano: JD,
            count: xD.hist.count,
            sum: xD.hist.sum,
            min: xD.hist.min,
            max: xD.hist.max,
            bucketCounts: xD.hist.bucketCounts,
            explicitBounds: Kx
          })
        }
        return Array.from(FD.values())
      }
      _mergeWindowBack(DD) {
        for (const [kD, sD] of DD) {
          const DD = this._series.get(kD);
          if (DD) switch (DD.windowStartMs = Math.min(DD.windowStartMs, sD.windowStartMs), DD.type) {
            case "count":
              var JD, FD;
              DD.total = (null !== (JD = DD.total) && void 0 !== JD ? JD : 0) + (null !== (FD = sD.total) && void 0 !== FD ? FD : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (sD.hist)
                if (DD.hist) {
                  DD.hist.count += sD.hist.count, DD.hist.sum += sD.hist.sum, DD.hist.min = Math.min(DD.hist.min, sD.hist.min), DD.hist.max = Math.max(DD.hist.max, sD.hist.max);
                  for (let JD = 0; DD.hist.bucketCounts.length > JD; JD++) DD.hist.bucketCounts[JD] += sD.hist.bucketCounts[JD]
                } else DD.hist = sD.hist
          } else this._admitNewSeries() && this._series.set(kD, sD)
        }
      }
    };
    const Nx = function(DD) {
        let {
          debugEnabled: JD
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FD = {
          _log(FD) {
            let kD;
            try {
              kD = typeof window > "u" ? void 0 : window
            } catch (DD) {
              return
            }
            for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
            kD && (sD.DEBUG || kD.POSTHOG_DEBUG || JD) && !qF(kD.console) && kD.console && ("__rrweb_original__" in kD.console[FD] ? kD.console[FD].__rrweb_original__ : kD.console[FD])(DD, ...xD)
          },
          debug() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            FD._log("debug", ...JD)
          },
          info() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            FD._log("log", ...JD)
          },
          warn() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            FD._log("warn", ...JD)
          },
          error() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            FD._log("error", ...JD)
          },
          critical() {
            for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
            console.error(DD, ...FD)
          },
          uninitializedWarning(DD) {
            FD.error(`You must initialize PostHog before calling ${DD}`)
          },
          createLogger: (JD, FD) => Nx(`${DD} ${JD}`, FD)
        };
        return FD
      },
      ax = Nx("[PostHog.js]"),
      Rx = ax.createLogger;

    function Hx(DD, JD) {
      LF(DD) && DD.forEach(JD)
    }

    function ox(DD, JD) {
      if (!ZF(DD))
        if (LF(DD)) DD.forEach(JD);
        else if ((DD => DD instanceof FormData)(DD)) DD.forEach(((DD, FD) => JD(DD, FD)));
      else
        for (const FD in DD) GF.call(DD, FD) && JD(DD[FD], FD)
    }
    const gx = function(DD) {
      for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
      for (const sD of FD)
        for (const JD in sD) void 0 !== sD[JD] && (DD[JD] = sD[JD]);
      return DD
    };

    function vx(DD) {
      const JD = Object.keys(DD);
      let FD = JD.length;
      const kD = new Array(FD);
      for (; FD--;) kD[FD] = [JD[FD], DD[JD[FD]]];
      return kD
    }
    const Px = function(DD) {
        return function() {
          try {
            for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
            return DD.apply(this, FD)
          } catch (DD) {
            ax.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), ax.critical(DD)
          }
        }
      },
      lx = function(DD) {
        const JD = {};
        return ox(DD, (function(DD, FD) {
          (IF(DD) && DD.length > 0 || VF(DD)) && (JD[FD] = DD)
        })), JD
      };

    function Ox(DD) {
      const JD = fs({}, DD);
      for (const FD of ["name", "message", "stack", "cause", "errors"]) try {
        FD in DD && (JD[FD] = DD[FD])
      } catch (DD) {}
      return JD
    }
    const Qx = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Xx(DD) {
      const JD = null == DD ? void 0 : DD.hostname;
      if (!IF(JD)) return !1;
      const FD = JD.split(".").slice(-2).join(".");
      for (const kD of Qx)
        if (FD === kD) return !1;
      return !0
    }

    function wx(DD, JD, FD, kD) {
      const {
        capture: sD = !1,
        passive: UD = !0
      } = null != kD ? kD : {};
      null == DD || DD.addEventListener(JD, FD, {
        capture: sD,
        passive: UD
      })
    }

    function Wx(DD) {
      return "ph_toolbar_internal" === DD.name
    }
    const Ax = DD => {
      if (AJ) {
        try {
          const JD = DD + "=",
            FD = AJ.cookie.split(";").filter((DD => DD.length));
          for (let DD = 0; FD.length > DD; DD++) {
            let kD = FD[DD];
            for (;
              " " == kD.charAt(0);) kD = kD.substring(1, kD.length);
            if (0 === kD.indexOf(JD)) return decodeURIComponent(kD.substring(JD.length, kD.length))
          }
        } catch (DD) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(DD) {
      return 0 > DD ? Math.ceil(DD) : Math.floor(DD)
    }), Number.isInteger || (Number.isInteger = function(DD) {
      return VF(DD) && isFinite(DD) && Math.floor(DD) === DD
    });
    var Dd = class DD {
        constructor(DD) {
          if (this.bytes = DD, 16 !== DD.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(JD, FD, kD, sD) {
          if (!Number.isInteger(JD) || !Number.isInteger(FD) || !Number.isInteger(kD) || !Number.isInteger(sD) || 0 > JD || 0 > FD || 0 > kD || 0 > sD || JD > 0xffffffffffff || FD > 4095 || kD > 1073741823 || sD > 4294967295) throw new RangeError("invalid field value");
          const UD = new Uint8Array(16);
          return UD[0] = JD / Math.pow(2, 40), UD[1] = JD / Math.pow(2, 32), UD[2] = JD / Math.pow(2, 24), UD[3] = JD / Math.pow(2, 16), UD[4] = JD / 256, UD[5] = JD, UD[6] = 112 | FD >>> 8, UD[7] = FD, UD[8] = 128 | kD >>> 24, UD[9] = kD >>> 16, UD[10] = kD >>> 8, UD[11] = kD, UD[12] = sD >>> 24, UD[13] = sD >>> 16, UD[14] = sD >>> 8, UD[15] = sD, new DD(UD)
        }
        toString() {
          let DD = "";
          for (let JD = 0; this.bytes.length > JD; JD++) DD = DD + (this.bytes[JD] >>> 4).toString(16) + (15 & this.bytes[JD]).toString(16), 3 !== JD && 5 !== JD && 7 !== JD && 9 !== JD || (DD += "-");
          if (36 !== DD.length) throw new Error("Invalid UUIDv7 was generated");
          return DD
        }
        clone() {
          return new DD(this.bytes.slice(0))
        }
        equals(DD) {
          return 0 === this.compareTo(DD)
        }
        compareTo(DD) {
          for (let JD = 0; 16 > JD; JD++) {
            const FD = this.bytes[JD] - DD.bytes[JD];
            if (0 !== FD) return Math.sign(FD)
          }
          return 0
        }
      },
      Jd = class {
        generate() {
          const DD = this.generateOrAbort();
          if (!qF(DD)) return DD;
          {
            this._timestamp = 0;
            const DD = this.generateOrAbort();
            if (qF(DD)) throw new Error("Could not generate UUID after timestamp reset");
            return DD
          }
        }
        generateOrAbort() {
          const DD = (() => {
            const DD = Date.now();
            return VF(DD) && isFinite(DD) ? Math.min(Math.max(Math.floor(DD), 0), 0xffffffffffff) : 0
          })();
          if (DD > this._timestamp) this._timestamp = DD, this._resetCounter();
          else {
            if (this._timestamp >= DD + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Dd.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new kd
        }
      };
    let Fd = DD => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let JD = 0; DD.length > JD; JD++) DD[JD] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return DD
    };
    XJ && !qF(XJ.crypto) && crypto.getRandomValues && (Fd = DD => crypto.getRandomValues(DD));
    var kd = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Fd(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let sd;
    const Ud = () => xd().toString(),
      xd = () => (sd || (sd = new Jd)).generate();
    let dd = "";
    const ud = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let pd = null;
    const zd = {
      _is_supported() {
        if (!CF(pd)) return pd;
        if (pd = !1, AJ) try {
          const DD = `__ph_cookie_support_${Ud()}`;
          zd._set(DD, "xyz"), pd = '"xyz"' === Ax(DD), zd._remove(DD)
        } catch (kD) {
          pd = !1
        }
        return pd
      },
      _error(DD) {
        ax.error("cookieStore error: " + DD)
      },
      _get: Ax,
      _parse(DD) {
        let JD;
        try {
          JD = JSON.parse(zd._get(DD)) || {}
        } catch (DD) {}
        return JD
      },
      _set(DD, JD, FD, kD, sD) {
        if (!AJ) return !1;
        try {
          let UD = "",
            xD = "";
          const dD = function(DD, JD) {
            if (JD) {
              let JD = function(DD) {
                let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AJ;
                if (dd) return dd;
                if (!JD) return "";
                if (["localhost", "127.0.0.1"].includes(DD)) return "";
                const FD = DD.split(".");
                let kD = Math.min(FD.length, 8);
                const sD = "dmn_chk_" + Ud();
                for (; !dd && kD--;) {
                  const DD = FD.slice(kD).join("."),
                    UD = sD + "=1;domain=." + DD + ";path=/";
                  JD.cookie = UD + ";max-age=3", JD.cookie.includes(sD) && (JD.cookie = UD + ";max-age=0", dd = DD)
                }
                return dd
              }(DD);
              if (!JD) {
                const FD = (DD => {
                  const JD = DD.match(ud);
                  return JD ? JD[0] : ""
                })(DD);
                FD !== JD && ax.info("Warning: cookie subdomain discovery mismatch", FD, JD), JD = FD
              }
              return JD ? "; domain=." + JD : ""
            }
            return ""
          }(AJ.location.hostname, kD);
          if (FD) {
            const DD = new Date;
            DD.setTime(DD.getTime() + 864e5 * FD), UD = "; expires=" + DD.toUTCString()
          }
          sD && (xD = "; secure");
          const uD = DD + "=" + encodeURIComponent(JSON.stringify(JD)) + UD + "; SameSite=Lax; path=/" + dD + xD;
          return uD.length > 3686.4 && ax.warn("cookieStore warning: large cookie, len=" + uD.length), AJ.cookie = uD, !0
        } catch (DD) {
          return !1
        }
      },
      _remove(DD, JD) {
        if ((null == AJ ? void 0 : AJ.cookie) && (!JD || !CF(Ax(DD)))) try {
          zd._set(DD, "", -1, JD)
        } catch (DD) {
          return
        }
      }
    };
    let jd = null;
    const td = {
        _is_supported() {
          if (!CF(jd)) return jd;
          let DD = !0;
          if (qF(XJ)) DD = !1;
          else try {
            const JD = "__mplssupport__";
            td._set(JD, "xyz"), '"xyz"' !== td._get(JD) && (DD = !1), td._remove(JD)
          } catch (sD) {
            DD = !1
          }
          return DD || ax.error("localStorage unsupported; falling back to cookie store"), jd = DD, DD
        },
        _error(DD) {
          ax.error("localStorage error: " + DD)
        },
        _get(DD) {
          try {
            return null == XJ ? void 0 : XJ.localStorage.getItem(DD)
          } catch (DD) {
            td._error(DD)
          }
          return null
        },
        _parse(DD) {
          try {
            return JSON.parse(td._get(DD)) || {}
          } catch (DD) {}
          return null
        },
        _set(DD, JD) {
          try {
            return null == XJ || XJ.localStorage.setItem(DD, JSON.stringify(JD)), !0
          } catch (DD) {
            td._error(DD)
          }
          return !1
        },
        _remove(DD) {
          try {
            null == XJ || XJ.localStorage.removeItem(DD)
          } catch (DD) {
            td._error(DD)
          }
        }
      },
      ed = [hD, dD, eD, uD, BD, jD, zD, pD, rD],
      yd = [ID, qD, WD, AD, IJ, qJ, bD, BJ],
      hd = DD => DD + "_cpm",
      rd = ["__proto__", "constructor", "prototype"],
      Gd = DD => {
        if (!fF(DD)) return {};
        const JD = {};
        return Object.keys(DD).forEach((FD => {
          -1 === rd.indexOf(FD) && (JD[FD] = DD[FD])
        })), JD
      },
      Bd = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const FD = {};
        return [...yd, ...JD].forEach((JD => {
          const kD = DD[JD];
          qF(kD) || CF(kD) || "" === kD || (FD[JD] = kD)
        })), FD
      },
      Ld = DD => {
        let JD = 5381,
          FD = 2166136261;
        for (let kD = 0; DD.length > kD; kD++) {
          const sD = DD.charCodeAt(kD);
          JD = 33 * JD ^ sD, FD = Math.imul(FD ^ sD, 16777619)
        }
        return DD.length.toString(36) + "." + (JD >>> 0).toString(36) + "." + (FD >>> 0).toString(36)
      },
      Sd = (DD, JD) => ({
        p: JD,
        f: Ld(JSON.stringify(DD))
      }),
      fd = (DD, JD) => {
        if (!JD) return {
          properties: [],
          isValid: !1
        };
        try {
          const FD = zd._parse(hd(DD)),
            kD = (null == FD ? void 0 : FD.f) === Ld(JD) && LF(FD.p);
          return {
            properties: kD ? FD.p : [],
            isValid: kD
          }
        } catch (DD) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      nd = (DD, JD) => JD + "|" + (zd._get(hd(DD)) || ""),
      qd = {},
      Id = {
        _is_supported: () => !0,
        _error(DD) {
          ax.error("memoryStorage error: " + DD)
        },
        _get: DD => DD in qd ? qd[DD] : null,
        _parse: DD => DD in qd ? qd[DD] : null,
        _set: (DD, JD) => (qd[DD] = JD, !0),
        _remove(DD) {
          delete qd[DD]
        }
      };
    let cd = null;
    const Cd = {
      _is_supported() {
        if (!CF(cd)) return cd;
        if (cd = !0, qF(XJ)) cd = !1;
        else try {
          const DD = "__support__";
          Cd._set(DD, "xyz"), '"xyz"' !== Cd._get(DD) && (cd = !1), Cd._remove(DD)
        } catch (kD) {
          cd = !1
        }
        return cd
      },
      _error(DD) {
        ax.error("sessionStorage error: ", DD)
      },
      _get(DD) {
        try {
          return null == XJ ? void 0 : XJ.sessionStorage.getItem(DD)
        } catch (DD) {
          Cd._error(DD)
        }
        return null
      },
      _parse(DD) {
        try {
          return JSON.parse(Cd._get(DD)) || null
        } catch (DD) {}
        return null
      },
      _set(DD, JD) {
        try {
          return null == XJ || XJ.sessionStorage.setItem(DD, JSON.stringify(JD)), !0
        } catch (DD) {
          Cd._error(DD)
        }
        return !1
      },
      _remove(DD) {
        try {
          null == XJ || XJ.sessionStorage.removeItem(DD)
        } catch (DD) {
          Cd._error(DD)
        }
      }
    };
    var Zd = class {
      constructor(DD) {
        this._instance = DD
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
      optInOut(DD) {
        this.dsD._set(this._storageKey, DD ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.dsD._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: DD,
          opt_out_capturing_cookie_prefix: JD,
          consent_persistence_name: FD
        } = this._instance.config;
        return FD || (JD ? JD + DD : "__ph_opt_in_out_" + DD)
      }
      get _storedConsent() {
        const DD = this.dsD._get(this._storageKey);
        return RF(DD) ? 1 : tF(HF, DD) ? 0 : -1
      }
      get dsD() {
        const DD = this._config.opt_out_capturing_persistence_type,
          JD = "localStorage" === DD ? td : zd,
          FD = JD._is_supported() ? JD : Id;
        if (!this._persistentStore || this._persistentStore !== FD) {
          this._persistentStore = FD;
          const JD = "localStorage" === DD ? zd : td;
          JD._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(RF(JD._get(this._storageKey))), JD._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == WJ ? void 0 : WJ.doNotTrack, null == WJ ? void 0 : WJ.msDoNotTrack, dF.doNotTrack, null == WJ ? void 0 : WJ.globalPrivacyControl].some((DD => RF(DD)))
      }
    };

    function Vd(DD, JD) {
      var FD;
      const kD = null == DD || null === (FD = DD.config) || void 0 === FD ? void 0 : FD.get_current_url;
      if (!SF(kD)) return JD;
      try {
        const DD = kD(JD);
        return IF(DD) && DD ? DD : JD
      } catch (DD) {
        return ax.error("Error in get_current_url, falling back to window.location.href", DD), JD
      }
    }

    function bd(DD) {
      var JD;
      return DD instanceof Element && ("__POSTHOG_TOOLBAR__" === DD.id || !!(null === (JD = DD.closest) || void 0 === JD ? void 0 : JD.call(DD, ".toolbar-global-fade-container")))
    }

    function Td(DD) {
      return !!DD && 1 === DD.nodeType
    }

    function md(DD, JD) {
      return !!DD && !!DD.tagName && DD.tagName.toLowerCase() === JD.toLowerCase()
    }

    function Kd(DD) {
      return !!DD && 3 === DD.nodeType
    }

    function Ed(DD) {
      return !!DD && 11 === DD.nodeType && Td(DD.host)
    }

    function Yd(DD) {
      return DD ? eF(DD).split(/\s+/) : []
    }

    function Md(DD, JD) {
      const FD = function(DD) {
        var JD;
        const FD = null == XJ || null === (JD = XJ.location) || void 0 === JD ? void 0 : JD.href;
        return qF(FD) ? void 0 : Vd(DD, FD)
      }(JD);
      return !!(FD && DD && DD.some((DD => FD.match(DD))))
    }

    function Nd(DD) {
      let JD = "";
      switch (typeof DD.className) {
        case "string":
          JD = DD.className;
          break;
        case "object":
          JD = (DD.className && "baseVal" in DD.className ? DD.className.baseVal : null) || DD.getAttribute("class") || "";
          break;
        default:
          JD = ""
      }
      return Yd(JD)
    }

    function Rd(DD) {
      return ZF(DD) ? null : eF(DD).split(/(\s+)/).filter((DD => Gu(DD))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Hd(DD) {
      let JD = "";
      return uu(DD) && !pu(DD) && DD.childNodes && DD.childNodes.length && ox(DD.childNodes, (function(DD) {
        var FD;
        Kd(DD) && DD.textContent && (JD += null !== (FD = Rd(DD.textContent)) && void 0 !== FD ? FD : "")
      })), eF(JD)
    }

    function od(DD) {
      var JD;
      return qF(DD.target) ? DD.srcElement || null : (null === (JD = DD.target) || void 0 === JD ? void 0 : JD.shadowRoot) ? DD.composedPath()[0] || null : DD.target || null
    }
    const gd = ["a", "button", "form", "input", "select", "textarea", "label"];

    function vd(DD, JD) {
      const FD = DD.matches || DD.matchesSelector || DD.msMatchesSelector || DD.mozMatchesSelector || DD.webkitMatchesSelector || DD.oMatchesSelector;
      try {
        return !!FD && FD.call(DD, JD)
      } catch (DD) {
        return !1
      }
    }

    function Pd(DD, JD) {
      if (qF(JD)) return !0;
      for (const FD of DD)
        if (JD.some((DD => vd(FD, DD)))) return !0;
      return !1
    }

    function ld(DD) {
      const JD = DD.parentNode;
      return !(!JD || !Td(JD)) && JD
    }
    const Od = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Qd = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Xd = [...Qd, "+", "-", "\u2212", "\u2013"],
      wd = Xd.length + 10,
      Wd = ["button", "a", "input", "select", "textarea", "label"],
      Ad = ["button", "link", "tab", "menuitem", "option"],
      Du = (DD, JD) => /[a-z0-9]/i.test(JD) ? tF(Xd, JD) ? new RegExp(`\\b${JD}\\b`).test(DD) : DD.includes(JD) : DD === JD,
      Ju = DD => tF(Wd, DD.tagName.toLowerCase()) || tF(Ad, (DD.getAttribute("role") || "").toLowerCase());

    function Fu(DD) {
      let JD = "",
        FD = "";
      const kD = DD => {
        Td(DD) && uu(DD) && !pu(DD) && (JD += ` ${Hd(DD)}`, FD = FD || DD.getAttribute("aria-label") || "", ox(DD.childNodes, kD))
      };
      kD(DD), JD = eF(JD.replace(/\s+/g, " "));
      const sD = (Gu(JD) ? JD : "").toLowerCase(),
        UD = DD.getAttribute("aria-label") || (sD ? "" : FD);
      return {
        safeText: sD,
        ariaLabel: eF(UD).toLowerCase()
      }
    }
    const ku = [".ph-no-rageclick", ".ph-no-capture"],
      su = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Uu(DD, JD) {
      if (!XJ || xu(DD)) return !1;
      let FD, kD, sD;
      var UD, xD;
      if (TF(JD) ? (FD = !!JD && ku, kD = void 0, sD = !1) : (FD = null !== (UD = null == JD ? void 0 : JD.css_selector_ignorelist) && void 0 !== UD ? UD : ku, kD = null == JD ? void 0 : JD.content_ignorelist, sD = null !== (xD = null == JD ? void 0 : JD.ignore_text_selection) && void 0 !== xD && xD), !1 === FD) return !1;
      if (sD && function(DD) {
          return !(!DD || !Td(DD)) && (!!md(DD, "textarea") || (md(DD, "input") ? tF(su, (DD.getAttribute("type") || "").toLowerCase()) : function(DD) {
            var JD;
            if (DD.isContentEditable) return !0;
            const FD = null === (JD = DD.getAttribute) || void 0 === JD ? void 0 : JD.call(DD, "contenteditable");
            return "true" === FD || "" === FD
          }(DD)))
        }(DD)) return !1;
      const {
        targetElementList: dD
      } = du(DD, !1);
      return !(kD && function(DD, JD) {
        let FD, {
          safeText: kD,
          ariaLabel: sD
        } = JD;
        if (!0 === DD) FD = Qd;
        else {
          if (!LF(DD)) return !1;
          if (DD.length > wd) return ax.error(`[PostHog] content_ignorelist array cannot exceed ${wd} items. Use css_selector_ignorelist for more complex matching.`), !1;
          FD = DD.map((DD => DD.toLowerCase()))
        }
        return FD.some((DD => Du(kD, DD) || Du(sD, DD)))
      }(kD, function(DD, JD) {
        for (const FD of JD)
          if (Ju(FD)) return Fu(FD);
        for (const FD of JD) {
          try {
            if ("pointer" !== (null == XJ ? void 0 : XJ.getComputedStyle(FD).getPropertyValue("cursor"))) break
          } catch (DD) {
            break
          }
          const JD = Fu(FD);
          if (JD.safeText || JD.ariaLabel) return JD
        }
        return Fu(DD)
      }(DD, dD)) || Pd(dD, FD))
    }
    const xu = DD => !DD || md(DD, "html") || !Td(DD),
      du = (DD, JD) => {
        if (!XJ || xu(DD)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let FD = !1;
        const kD = [DD];
        let sD = DD;
        for (; sD.parentNode && !md(sD, "body");) {
          if (Ed(sD.parentNode)) {
            kD.push(sD.parentNode.host), sD = sD.parentNode.host;
            continue
          }
          const UD = ld(sD);
          if (!UD) break;
          if (JD || gd.indexOf(UD.tagName.toLowerCase()) > -1) FD = !0;
          else try {
            const DD = XJ.getComputedStyle(UD);
            DD && "pointer" === DD.getPropertyValue("cursor") && (FD = !0)
          } catch (DD) {}
          kD.push(UD), sD = UD
        }
        return {
          parentIsUsefulElement: FD,
          targetElementList: kD
        }
      };

    function uu(DD) {
      const JD = new Set;
      let FD = 0;
      for (let UD = DD; UD.parentNode && !md(UD, "body"); UD = UD.parentNode) {
        if (FD++ >= 1e3 || JD.has(UD)) return !1;
        JD.add(UD);
        const DD = Nd(UD);
        if (tF(DD, "ph-sensitive") || tF(DD, "ph-no-capture")) return !1
      }
      if (tF(Nd(DD), "ph-include")) return !0;
      const kD = DD.type || "";
      if (IF(kD)) switch (kD.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const sD = DD.name || DD.id || "";
      return !IF(sD) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(sD.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function pu(DD) {
      return !!(md(DD, "input") && !["button", "checkbox", "submit", "reset"].includes(DD.type) || md(DD, "select") || md(DD, "textarea") || "true" === DD.getAttribute("contenteditable"))
    }
    const zu = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      ju = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      tu = [16, 15, 14, 13],
      eu = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      yu = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      hu = /[0-9A-Za-z_]/;

    function ru(DD) {
      let JD = 0,
        FD = !1;
      for (let kD = DD.length - 1; kD >= 0; kD--) {
        let sD = DD.charCodeAt(kD) - 48;
        FD && (sD *= 2, sD > 9 && (sD -= 9)), JD += sD, FD = !FD
      }
      return JD % 10 == 0
    }

    function Gu(DD) {
      let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ZF(DD)) return !1;
      if (IF(DD)) {
        if (DD = eF(DD), JD ? zu.test((DD || "").replace(/[- ]/g, "")) : function(DD) {
            let JD;
            for (ju.lastIndex = 0; JD = ju.exec(DD);) {
              const DD = JD[2];
              if (!DD) continue;
              const FD = DD.replace(/[- ]/g, "");
              for (let JD = 0; FD.length > JD; JD++)
                for (const DD of tu) {
                  const kD = JD + DD;
                  if (FD.length >= kD) {
                    const DD = FD.slice(JD, kD);
                    if (zu.test(DD) && ru(DD)) return !0
                  }
                }
            }
            return !1
          }(DD)) return !1;
        if (JD ? eu.test(DD) : function(DD) {
            let JD;
            for (yu.lastIndex = 0; JD = yu.exec(DD);) {
              const DD = JD[1],
                FD = JD[3];
              if (!(DD && FD && hu.test(DD) && hu.test(FD))) return !0
            }
            return !1
          }(DD)) return !1
      }
      return !0
    }

    function Bu(DD) {
      let JD = Hd(DD);
      return JD = `${JD} ${Lu(DD)}`.trim(), Gu(JD) ? JD : ""
    }

    function Lu(DD) {
      let JD = "";
      return DD && DD.childNodes && DD.childNodes.length && ox(DD.childNodes, (function(DD) {
        var FD;
        if (DD && "span" === (null === (FD = DD.tagName) || void 0 === FD ? void 0 : FD.toLowerCase())) try {
          const FD = Hd(DD);
          JD = `${JD} ${FD}`.trim(), DD.childNodes && DD.childNodes.length && (JD = `${JD} ${Lu(DD)}`.trim())
        } catch (DD) {
          ax.error("[AutoCapture]", DD)
        }
      })), JD
    }

    function Su(DD) {
      return DD.replace(/"|\\"/g, '\\"')
    }

    function fu(DD) {
      const JD = DD.attr__class;
      if (JD) return LF(JD) ? JD : Yd(JD)
    }
    const nu = Rx("[Dead Clicks]"),
      qu = () => !0,
      Iu = DD => {
        var JD;
        const FD = !!(null === (JD = DD.instance.persistence) || void 0 === JD ? void 0 : JD.get_property(RD)),
          kD = DD.instance.config.capture_dead_clicks;
        return TF(kD) ? kD : !!fF(kD) || FD
      };
    var cu = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(DD, JD, FD) {
        this.instance = DD, this.isEnabled = JD, this.onCapture = FD, this.startIfEnabledOrStop()
      }
      onRemoteConfig(DD) {
        if (!DD.ok) return;
        const JD = DD.config;
        "captureDeadClicks" in JD && (this.instance.persistence && this.instance.persistence.register({
          [RD]: JD.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(DD) {
        var JD, FD, kD;
        (null === (JD = dF.__PosthogExtensions__) || void 0 === JD ? void 0 : JD.initDeadClicksAutocapture) ? DD(): null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (kD = FD.loadExternalDependency) || void 0 === kD || kD.call(FD, this.instance, "dead-clicks-autocapture", (JD => {
          JD ? nu.error("failed to load script", JD) : DD()
        }))
      }
      _start() {
        var DD;
        if (AJ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (DD = dF.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.initDeadClicksAutocapture)) {
            const DD = fF(this.instance.config.capture_dead_clicks) ? fs({}, this.instance.config.capture_dead_clicks) : {};
            DD.__onCapture = this.onCapture, this.onCapture && (DD.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = dF.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, DD), this._lazyLoadedDeadClicksAutocapture.start(AJ), nu.info("starting...")
          }
        } else nu.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, nu.info("stopping..."))
      }
    };
    const Cu = Rx("[SegmentIntegration]");

    function Zu(DD, JD) {
      let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const kD = DD.config.segment;
      if (!kD) return JD();
      const {
        analytics: sD,
        filterProperties: UD
      } = (DD => SF(DD.register))(xD = kD) ? {
        analytics: xD
      } : xD;
      var xD;
      ! function(DD, JD, FD, kD) {
        const sD = JD => {
            const sD = () => JD.anonymousId() || Ud();
            DD.config.get_device_id = sD, kD && JD.id() && (DD.register({
              distinct_id: JD.id(),
              $device_id: sD()
            }), DD.persistence.set_property(BJ, oJ)), FD(kD ? void 0 : JD.anonymousId() || void 0)
          },
          UD = JD.user();
        "then" in UD && SF(UD.then) ? UD.then(sD) : sD(UD)
      }(DD, sD, (FD => {
        sD.register(function(DD, JD) {
          let {
            filterProperties: FD
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Cu.warn("This browser does not have Promise support, and can not use the segment integration");
          const kD = (kD, sD) => {
            if (!sD) return kD;
            const UD = !!JD && kD.event.anonymousId === JD && !kD.event.userId;
            UD || kD.event.userId || kD.event.anonymousId === DD.get_distinct_id() || (Cu.info("No userId set, resetting PostHog"), DD.reset()), UD || (JD = void 0), kD.event.userId && kD.event.userId !== DD.get_distinct_id() && (Cu.info("UserId set, identifying with PostHog"), DD.identify(kD.event.userId));
            let xD = DD.calculateEventProperties(sD, kD.event.properties);
            if (!ZF(FD)) {
              const DD = kD.event.properties || {},
                JD = {};
              for (const FD of Object.keys(xD)) GF.call(DD, FD) || (JD[FD] = xD[FD]);
              const sD = ((DD, JD) => {
                const FD = LF(DD) ? DD : [DD];
                let kD = fs({}, JD);
                for (const sD of FD) try {
                  if (kD = sD(kD), ZF(kD)) return null
                } catch (DD) {
                  return Cu.error("Error in Segment filterProperties:", DD), null
                }
                return kD
              })(FD, JD);
              if (ZF(sD)) return kD;
              xD = sD
            }
            return kD.event.properties = Object.assign({}, xD, kD.event.properties), kD
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: DD => kD(DD, DD.event.event),
            page: DD => kD(DD, PJ),
            identify: DD => kD(DD, OJ),
            screen: DD => kD(DD, "$screen")
          }
        }(DD, FD, {
          filterProperties: UD
        })).then((() => {
          JD()
        }), (DD => {
          Cu.error("Failed to register the Segment integration", DD), JD()
        }))
      }), FD)
    }
    const Vu = "posthog-js";

    function bu(DD) {
      let {
        organization: JD,
        projectId: FD,
        prefix: kD,
        severityAllowList: sD = ["error"],
        sendExceptionsToPostHog: UD = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return xD => {
        var dD, uD, pD, zD, jD;
        if ("*" !== sD && !sD.includes(xD.level) || !DD.__loaded) return xD;
        xD.tags || (xD.tags = {});
        const tD = DD.requestRouter.endpointFor("ui", `/project/${DD.config.token}/person/${DD.get_distinct_id()}`);
        xD.tags["PostHog Person URL"] = tD, DD.sessionRecordingStarted() && (xD.tags["PostHog Recording URL"] = DD.get_session_replay_url({
          withTimestamp: !0
        }));
        const eD = (null === (dD = xD.exception) || void 0 === dD ? void 0 : dD.values) || [],
          yD = eD.map((DD => fs(fs({}, DD), {}, {
            stacktrace: DD.stacktrace ? fs(fs({}, DD.stacktrace), {}, {
              type: "raw",
              frames: (DD.stacktrace.frames || []).map((DD => fs(fs({}, DD), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          hD = {
            $exception_message: (null === (uD = eD[0]) || void 0 === uD ? void 0 : uD.value) || xD.message,
            $exception_type: null === (pD = eD[0]) || void 0 === pD ? void 0 : pD.type,
            $exception_level: xD.level,
            $exception_list: yD,
            $sentry_event_id: xD.event_id,
            $sentry_exception: xD.exception,
            $sentry_exception_message: (null === (zD = eD[0]) || void 0 === zD ? void 0 : zD.value) || xD.message,
            $sentry_exception_type: null === (jD = eD[0]) || void 0 === jD ? void 0 : jD.type,
            $sentry_tags: xD.tags
          };
        var rD;
        return JD && FD && (hD.$sentry_url = (kD || "https://sentry.io/organizations/") + JD + "/issues/?project=" + FD + "&query=" + xD.event_id), UD && (null === (rD = DD.exceptions) || void 0 === rD || rD.sendExceptionEvent(hD)), xD
      }
    }
    var Tu = class {
        constructor(DD, JD, FD, kD, sD, UD) {
          this.name = Vu, this.setupOnce = function(xD) {
            xD(bu(DD, {
              organization: JD,
              projectId: FD,
              prefix: kD,
              severityAllowList: sD,
              sendExceptionsToPostHog: null == UD || UD
            }))
          }
        }
      },
      iu = class {
        constructor(DD) {
          this._onSessionIdChange = (DD, JD, FD) => {
            FD && (FD.noSessionId || FD.activityTimeout || FD.sessionPastMaximumLength || FD.crossTabAdoption) && (ax.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: DD,
              changeReason: FD
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = DD, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var DD;
          this._unsubscribeSessionId = null === (DD = this._instance.sessionManager) || void 0 === DD ? void 0 : DD.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var DD;
          null === (DD = this._unsubscribeSessionId) || void 0 === DD || DD.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(DD, JD) {
          var FD;
          const kD = this._previousPageViewProperties(DD, JD);
          return this._currentPageview = {
            pathname: null !== (FD = null == XJ ? void 0 : XJ.location.pathname) && void 0 !== FD ? FD : "",
            pageViewId: JD,
            timestamp: DD
          }, this._instance.scrollManager.resetContext(), kD
        }
        doPageLeave(DD) {
          var JD;
          return this._previousPageViewProperties(DD, null === (JD = this._currentPageview) || void 0 === JD ? void 0 : JD.pageViewId)
        }
        doEvent() {
          var DD;
          return {
            $pageview_id: null === (DD = this._currentPageview) || void 0 === DD ? void 0 : DD.pageViewId
          }
        }
        _previousPageViewProperties(DD, JD) {
          const FD = this._currentPageview;
          if (!FD) return {
            $pageview_id: JD
          };
          let kD = {
            $pageview_id: JD,
            $prev_pageview_id: FD.pageViewId
          };
          const sD = this._instance.scrollManager.getContext();
          if (sD && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: DD,
              lastScrollY: JD,
              maxScrollY: FD,
              maxContentHeight: UD,
              lastContentY: xD,
              maxContentY: dD
            } = sD;
            if (!(qF(DD) || qF(JD) || qF(FD) || qF(UD) || qF(xD) || qF(dD))) {
              DD = Math.ceil(DD), JD = Math.ceil(JD), FD = Math.ceil(FD), UD = Math.ceil(UD), xD = Math.ceil(xD), dD = Math.ceil(dD);
              const sD = DD > 1 ? OF(JD / DD, 0, 1, ax) : 1,
                uD = DD > 1 ? OF(FD / DD, 0, 1, ax) : 1,
                pD = UD > 1 ? OF(xD / UD, 0, 1, ax) : 1,
                zD = UD > 1 ? OF(dD / UD, 0, 1, ax) : 1;
              kD = gx(kD, {
                $prev_pageview_last_scroll: JD,
                $prev_pageview_last_scroll_percentage: sD,
                $prev_pageview_max_scroll: FD,
                $prev_pageview_max_scroll_percentage: uD,
                $prev_pageview_last_content: xD,
                $prev_pageview_last_content_percentage: pD,
                $prev_pageview_max_content: dD,
                $prev_pageview_max_content_percentage: zD
              })
            }
          }
          return FD.pathname && (kD.$prev_pageview_pathname = FD.pathname), FD.timestamp && (kD.$prev_pageview_duration = (DD.getTime() - FD.timestamp.getTime()) / 1e3), kD
        }
      };
    const mu = ["flags", "surveys"],
      Ku = {
        [nD]: {
          exposure: "hidden"
        },
        [CD]: {
          exposure: "hidden"
        },
        [ZD]: {
          exposure: "hidden"
        },
        [mD]: {
          exposure: "hidden"
        },
        [bD]: {
          exposure: "hidden"
        },
        [iD]: {
          exposure: "hidden"
        },
        [KD]: {
          exposure: "event"
        },
        [ED]: {
          exposure: "hidden"
        },
        [oD]: {
          exposure: "hidden"
        },
        [YD]: {
          exposure: "event"
        },
        [MD]: {
          exposure: "hidden"
        },
        [ND]: {
          exposure: "event"
        },
        [aD]: {
          exposure: "event"
        },
        [RD]: {
          exposure: "event"
        },
        [HD]: {
          exposure: "hidden"
        },
        [gD]: {
          exposure: "event"
        },
        [vD]: {
          exposure: "hidden"
        },
        [PD]: {
          exposure: "hidden"
        },
        [WD]: {
          exposure: "hidden"
        },
        [AD]: {
          exposure: "event"
        },
        [lD]: {
          exposure: "event",
          shouldSkipFromEventProperties: DD => CF(DD)
        },
        [DJ]: {
          exposure: "event"
        },
        [JJ]: {
          exposure: "event"
        },
        [FJ]: {
          exposure: "event"
        },
        [kJ]: {
          exposure: "event"
        },
        [sJ]: {
          exposure: "hidden"
        },
        [eD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xD]: {
          exposure: "hidden"
        },
        [uD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [BD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [jD]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [tD]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [LD]: {
          exposure: "hidden"
        },
        [SD]: {
          exposure: "hidden"
        },
        [hD]: {
          exposure: "hidden"
        },
        [yD]: {
          exposure: "hidden"
        },
        [xJ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [dJ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [uJ]: {
          exposure: "event"
        },
        [pJ]: {
          exposure: "hidden"
        },
        [zJ]: {
          exposure: "hidden"
        },
        [jJ]: {
          exposure: "hidden"
        },
        [tJ]: {
          exposure: "hidden"
        },
        [eJ]: {
          exposure: "hidden"
        },
        [yJ]: {
          exposure: "event"
        },
        [hJ]: {
          exposure: "event"
        },
        [rJ]: {
          exposure: "event"
        },
        [GJ]: {
          exposure: "event"
        },
        [rD]: {
          exposure: "hidden"
        },
        [GD]: {
          exposure: "hidden"
        },
        [UJ]: {
          exposure: "event"
        },
        [pD]: {
          exposure: "hidden"
        },
        [zD]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [BJ]: {
          exposure: "hidden"
        },
        [LJ]: {
          exposure: "hidden"
        },
        [SJ]: {
          exposure: "hidden"
        },
        [fJ]: {
          exposure: "hidden"
        },
        [nJ]: {
          exposure: "hidden"
        },
        [qJ]: {
          exposure: "hidden"
        },
        [IJ]: {
          exposure: "hidden"
        },
        [OD]: {
          exposure: "event"
        },
        [QD]: {
          exposure: "event"
        },
        [XD]: {
          exposure: "event"
        },
        [wD]: {
          exposure: "event"
        },
        [ZJ]: {
          exposure: "event"
        },
        [VJ]: {
          exposure: "event"
        },
        [bJ]: {
          exposure: "hidden"
        },
        [TJ]: {
          exposure: "hidden"
        },
        [iJ]: {
          exposure: "hidden"
        },
        [mJ]: {
          exposure: "hidden"
        },
        [KJ]: {
          exposure: "hidden"
        },
        [EJ]: {
          exposure: "hidden"
        },
        [YJ]: {
          exposure: "hidden"
        },
        [MJ]: {
          exposure: "hidden"
        },
        [NJ]: {
          exposure: "hidden"
        },
        [aJ]: {
          exposure: "event"
        }
      },
      Eu = [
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
      Yu = DD => {
        const JD = Ku[DD];
        if (JD) return JD;
        for (const [FD, kD] of Eu)
          if (0 === DD.indexOf(FD)) return kD
      };

    function Mu() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (kD) {
        return
      }
    }
    const Nu = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (kD) {
          return !1
        }
      },
      au = (DD, JD) => DD >= JD && Nu(),
      Ru = (DD, JD, FD, kD) => {
        if (0 === DD) {
          if (Nu()) {
            const DD = JD + 1;
            return DD === FD && kD(), DD
          }
          return JD
        }
        return 0
      },
      Hu = (DD, JD) => {
        try {
          let FD;
          return JSON.stringify(DD, ((DD, JD) => {
            var kD;
            return YF(JD) ? (null !== (kD = FD) && void 0 !== kD || (FD = new WeakMap), FD.has(JD) || FD.set(JD, Ox(JD)), FD.get(JD)) : "bigint" == typeof JD ? JD.toString() : JD
          }), JD)
        } catch (JD) {
          return hF(DD)
        }
      },
      ou = DD => {
        const JD = null == AJ ? void 0 : AJ.createElement("a");
        return qF(JD) ? null : (JD.href = DD, JD)
      },
      gu = function(DD, JD) {
        const FD = ((DD.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let kD;
        for (let sD = 0; FD.length > sD; sD++) {
          const DD = FD[sD].split("=");
          if (DD[0] === JD) {
            kD = DD;
            break
          }
        }
        if (!LF(kD) || 2 > kD.length) return "";
        {
          let DD = kD[1];
          try {
            DD = decodeURIComponent(DD)
          } catch (JD) {
            ax.error("Skipping decoding for malformed query param: " + DD)
          }
          return DD.replace(/\+/g, " ")
        }
      },
      vu = function(DD, JD, FD) {
        if (!DD || !JD || !JD.length) return DD;
        const kD = DD.split("#"),
          sD = kD[1],
          UD = (kD[0] || "").split("?"),
          xD = UD[1],
          dD = UD[0],
          uD = (xD || "").split("&"),
          pD = [];
        for (let jD = 0; uD.length > jD; jD++) {
          const DD = uD[jD].split("=");
          LF(DD) && (JD.includes(DD[0]) ? pD.push(DD[0] + "=" + FD) : pD.push(uD[jD]))
        }
        let zD = dD;
        return null != xD && (zD += "?" + pD.join("&")), null != sD && (zD += "#" + sD), zD
      },
      Pu = function(DD, JD) {
        const FD = DD.match(new RegExp(JD + "=([^&]*)"));
        return FD ? FD[1] : null
      },
      lu = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Ou = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...lu],
      Qu = "<masked>",
      Xu = ["li_fat_id"];

    function wu(DD, JD, FD) {
      if (!AJ) return {};
      const kD = JD ? [...lu, ...FD || []] : [],
        sD = Wu(vu(AJ.URL, kD, Qu), DD),
        UD = function() {
          const DD = {};
          return ox(Xu, (function(JD) {
            const FD = Ax(JD);
            DD[JD] = FD || null
          })), DD
        }();
      return gx(UD, sD)
    }

    function Wu(DD, JD) {
      const FD = Ou.concat(JD || []),
        kD = {};
      return ox(FD, (function(JD) {
        const FD = gu(DD, JD);
        kD[JD] = FD || null
      })), kD
    }

    function Au(DD) {
      const JD = function(DD) {
          return DD ? 0 === DD.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === DD.search("https?://(.*)bing.com") ? "bing" : 0 === DD.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === DD.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(DD),
        FD = "yahoo" != JD ? "q" : "p",
        kD = {};
      if (!CF(JD)) {
        kD.$search_engine = JD;
        const DD = AJ ? gu(AJ.referrer, FD) : "";
        DD.length && (kD.ph_keyword = DD)
      }
      return kD
    }

    function Dp() {
      return navigator.language || navigator.userLanguage
    }

    function Jp() {
      const DD = Dp();
      return "string" == typeof DD ? DD.split("-")[0] : void 0
    }
    const Fp = "$direct";

    function kp() {
      return (null == AJ ? void 0 : AJ.referrer) || Fp
    }

    function sp(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const kD = DD ? [...lu, ...JD || []] : [],
        sD = FD ? es(null == DF ? void 0 : DF.href) : null == DF ? void 0 : DF.href,
        UD = null == sD ? void 0 : sD.substring(0, 1e3);
      return {
        r: kp().substring(0, 1e3),
        u: UD ? vu(UD, kD, Qu) : void 0
      }
    }

    function Up(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var FD;
      const {
        r: kD,
        u: sD
      } = DD, UD = JD ? es(sD) : sD, xD = {
        $referrer: kD,
        $referring_domain: null == kD ? void 0 : kD == Fp ? Fp : null === (FD = ou(kD)) || void 0 === FD ? void 0 : FD.host
      };
      if (UD) {
        xD.$current_url = UD;
        const DD = ou(UD);
        xD.$host = null == DD ? void 0 : DD.host, xD.$pathname = null == DD ? void 0 : DD.pathname;
        const JD = Wu(UD);
        gx(xD, JD)
      }
      if (kD) {
        const DD = Au(kD);
        gx(xD, DD)
      }
      return xD
    }

    function xp() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (kD) {
        return
      }
    }
    const dp = {
        flags: zD,
        surveys: dJ
      },
      pp = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      zp = DD => `${DD}_cookie_identity_change_pending`,
      jp = DD => {
        let JD = "",
          FD = 0;
        for (const kD of DD) {
          const DD = encodeURIComponent(JSON.stringify(kD).slice(1, -1)).length;
          if (FD + DD > 1e3) break;
          JD += kD, FD += DD
        }
        return JD
      },
      tp = "main",
      ep = [eD, dD, uD, BD, jD, zD, tD, hD],
      yp = DD => -1 !== ep.indexOf(DD),
      hp = [bD, iD],
      rp = DD => -1 !== hp.indexOf(DD),
      Gp = (DD, JD) => {
        try {
          return JSON.stringify(DD) === JSON.stringify(JD)
        } catch (UD) {
          return DD === JD
        }
      },
      Bp = DD => {
        if (!DD) return {};
        const JD = JSON.parse(DD);
        return fF(JD) ? JD : {}
      },
      Lp = (DD, JD) => {
        ox(DD, ((FD, kD) => {
          const sD = Yu(kD);
          sD && "event" !== sD.exposure || {}.hasOwnProperty.call(JD, kD) || delete DD[kD]
        }))
      };
    var Sp = class {
      constructor(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !DD.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = DD, this._ownsSplitStorage = FD, this.props = {}, this._campaign_params_url = void 0, this._name = (DD => {
            let JD = "";
            return DD.token && (JD = DD.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), DD.persistence_name ? "ph_" + DD.persistence_name : "ph_" + JD + "_posthog"
          })(DD), this._disabled = DD.disable_persistence || !!JD, this.dsD = this._buildStorage(DD), this._splitStorage = this._resolveSplitStorage(DD), this.load(kD), this._markLoadedCrossTabFeatureFlagChangesPending(), DD.debug && ax.info("Persistence loaded", DD.persistence, fs({}, this.props)), this.update_config(DD, DD, JD), this.save(), XJ) {
          const DD = () => this.flush();
          wx(XJ, "beforeunload", DD, {
            capture: !1
          }), wx(XJ, "pagehide", DD, {
            capture: !1
          }), this._onStorage = DD => {
            if (this._splitStorageEligible && (!DD.storageArea || DD.storageArea === (null == XJ ? void 0 : XJ.localStorage)) && DD.key)
              if (DD.key !== this._name) {
                if (this._splitStorage) {
                  const JD = mu.find((JD => DD.key === this._groupEntryName(JD)));
                  JD && this._syncCrossTabFeatureFlagProperties(DD.key, JD)
                }
              } else this._syncCrossTabFeatureFlagProperties(DD.key, tp)
          }, wx(XJ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(DD) {
        Object.entries(DD).forEach((DD => {
          let [JD, FD] = DD;
          const kD = this._pendingCrossTabFeatureFlagChanges.get(JD);
          if (!yp(JD) || !0 === kD) return;
          if (!0 === FD) return void this._setCrossTabFeatureFlagChangesPending(JD, !0);
          const sD = new Set(kD || []);
          FD.forEach((DD => sD.add(DD))), sD.size && this._setCrossTabFeatureFlagChangesPending(JD, sD)
        }))
      }
      onCrossTabFeatureFlagChange(DD) {
        return this._crossTabFeatureFlagHandlers.add(DD), () => this._crossTabFeatureFlagHandlers.delete(DD)
      }
      destroy() {
        this._onStorage && XJ && (XJ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(DD, JD) {
        let FD, kD, sD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (kD = td._get(DD), CF(kD)) {
            const DD = this._slotWriteState(JD);
            return DD.storageValue = null, JD !== tp && (DD.persisted = !1), !1
          }
          FD = Bp(kD)
        } catch (DD) {
          return !1
        }
        const UD = JD === tp ? FD : td._parse(this._name);
        if (UD && this._hasCrossTabFeatureFlagIdentityMismatch(UD)) return !1;
        const xD = this._mergeCrossTabFeatureFlagProperties(FD, JD, sD);
        return JD === tp && this._splitStorage && !Gp(this._partitionProps().main, FD) || this._rememberCrossTabStorageFingerprint(FD, JD, !0, kD), xD
      }
      _hasCrossTabFeatureFlagIdentityMismatch(DD) {
        const JD = this.props[qD],
          FD = DD[qD];
        return !qF(JD) && !qF(FD) && JD !== FD
      }
      _rememberCrossTabStorageFingerprint(DD, JD, FD, kD) {
        const sD = this._slotWriteState(JD);
        sD.storageValue = kD, JD !== tp && (sD.persisted = FD);
        try {
          sD.fingerprint = this._entryFingerprint(DD, JD)
        } catch (DD) {
          sD.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(DD, JD, FD) {
        let kD = !1;
        return ep.forEach((FD => {
          var sD;
          const UD = null === (sD = Yu(FD)) || void 0 === sD ? void 0 : sD.storageGroup;
          if (JD === tp && this._splitStorage && UD || JD !== tp && UD !== JD) return;
          const xD = FD in DD,
            dD = this._mergePendingCrossTabFeatureFlagChanges(FD, xD ? DD[FD] : void 0),
            uD = this._pendingCrossTabFeatureFlagChanges.has(FD) ? FD in this.props : xD;
          uD === FD in this.props && Gp(dD, this.props[FD]) || (uD ? this._setProp(FD, dD, !1) : this._deleteProp(FD, !1), kD = !0)
        })), kD && FD && this._crossTabFeatureFlagHandlers.forEach((DD => DD())), kD
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const DD = td._get(this._name),
            JD = this._slotWriteState(tp);
          let FD, kD = !1,
            sD = !1;
          if (DD !== JD.storageValue)
            if (CF(DD)) JD.storageValue = null;
            else {
              if (FD = Bp(DD), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(FD), this._crossTabFeatureFlagIdentityMismatch) return !1;
              sD = this._mergeCrossTabFeatureFlagProperties(FD, tp, !1), !this._splitStorage || Gp(this._partitionProps().main, FD) ? this._rememberCrossTabStorageFingerprint(FD, tp, !0, DD) : JD.storageValue = DD, kD = !0
            } return this._splitStorage && mu.forEach((DD => {
            const JD = td._get(this._groupEntryName(DD)),
              UD = this._slotWriteState(DD),
              xD = FD || {},
              dD = kD && ep.some((JD => {
                var FD;
                return (null === (FD = Yu(JD)) || void 0 === FD ? void 0 : FD.storageGroup) === DD && JD in xD
              }));
            if (JD === UD.storageValue && !dD) return;
            if (CF(JD)) return UD.storageValue = null, UD.persisted = !1, void(dD && (sD = this._mergeCrossTabFeatureFlagProperties(xD, DD, !1) || sD));
            const uD = Bp(JD);
            sD = this._mergeCrossTabFeatureFlagProperties(uD, DD, !1) || sD, this._rememberCrossTabStorageFingerprint(uD, DD, !0, JD)
          })), sD
        } catch (kD) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(DD, JD) {
        this._pendingCrossTabFeatureFlagChanges.set(DD, JD);
        const FD = Yu(DD);
        (null == FD ? void 0 : FD.volatile) || (this._slotWriteState((this._splitStorage ? null == FD ? void 0 : FD.storageGroup : void 0) || tp).fingerprint = void 0, this._markGroupDirty(DD))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ep.forEach((DD => this._pendingCrossTabFeatureFlagChanges.set(DD, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const DD = td._get(this._name),
            JD = Bp(DD);
          this._slotWriteState(tp).storageValue = DD, ep.forEach((DD => {
            var FD;
            const kD = this._splitStorage ? null === (FD = Yu(DD)) || void 0 === FD ? void 0 : FD.storageGroup : void 0,
              sD = kD ? td._get(this._groupEntryName(kD)) : null;
            if (kD) {
              const DD = this._slotWriteState(kD);
              DD.storageValue = sD, DD.persisted = !CF(sD)
            }
            const UD = kD && !CF(sD) ? Bp(sD) : JD;
            DD in this.props ? this._markPendingCrossTabFeatureFlagChanges(DD, UD[DD], this.props[DD]) : DD in UD && this._setCrossTabFeatureFlagChangesPending(DD, !0)
          }))
        } catch (kD) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(DD, JD) {
        const FD = this._pendingCrossTabFeatureFlagChanges.get(DD);
        if (!FD) return JD;
        if (!0 === FD) return this.props[DD];
        if ("$active_feature_flags" === DD) {
          const kD = new Set(LF(JD) ? JD : []),
            sD = new Set(LF(this.props[DD]) ? this.props[DD] : []);
          return FD.forEach((DD => sD.has(DD) ? kD.add(DD) : kD.delete(DD))), Array.from(kD)
        }
        const kD = fF(JD) ? fs({}, JD) : {},
          sD = fF(this.props[DD]) ? this.props[DD] : {};
        return FD.forEach((DD => {
          DD in sD ? kD[DD] = sD[DD] : delete kD[DD]
        })), kD
      }
      _markPendingCrossTabFeatureFlagChanges(DD, JD, FD) {
        if (!yp(DD)) return;
        const kD = this._pendingCrossTabFeatureFlagChanges.get(DD);
        if (!0 === kD) return;
        let sD = JD;
        if (this._splitStorageEligible) try {
          var UD;
          const JD = this._splitStorage ? null === (UD = Yu(DD)) || void 0 === UD ? void 0 : UD.storageGroup : void 0,
            FD = JD ? this._groupEntryName(JD) : this._name;
          sD = Bp(td._get(FD))[DD]
        } catch (DD) {}
        const xD = new Set(kD || []);
        if ("$active_feature_flags" === DD) {
          if (!qF(JD) && !LF(JD) || !qF(sD) && !LF(sD) || !LF(FD)) return void this._setCrossTabFeatureFlagChangesPending(DD, !0);
          const kD = new Set(JD || []),
            UD = new Set(sD || []),
            dD = new Set(FD);
          new Set([...kD, ...dD]).forEach((DD => {
            kD.has(DD) !== dD.has(DD) && xD.add(DD)
          })), xD.forEach((DD => {
            UD.has(DD) === dD.has(DD) && xD.delete(DD)
          }))
        } else {
          if (!fF(FD)) return void(Gp(sD, FD) ? this._pendingCrossTabFeatureFlagChanges.delete(DD) : this._setCrossTabFeatureFlagChangesPending(DD, !0));
          {
            if (!qF(JD) && !fF(JD) || qF(JD) && nF(FD) && qF(sD)) return void this._setCrossTabFeatureFlagChangesPending(DD, !0);
            const kD = fF(JD) ? JD : {},
              UD = fF(sD) ? sD : {};
            new Set([...Object.keys(kD), ...Object.keys(FD)]).forEach((DD => {
              DD in kD == DD in FD && Gp(kD[DD], FD[DD]) || xD.add(DD)
            })), xD.forEach((DD => {
              DD in UD == DD in FD && Gp(UD[DD], FD[DD]) && xD.delete(DD)
            }))
          }
        }
        xD.size ? this._setCrossTabFeatureFlagChangesPending(DD, xD) : this._pendingCrossTabFeatureFlagChanges.delete(DD)
      }
      _saveDebounceMs() {
        var DD;
        const JD = null === (DD = this._config) || void 0 === DD ? void 0 : DD.persistence_save_debounce_ms;
        return VF(JD) && JD > 0 ? JD : 0
      }
      _rememberCurrentCookieProperties(DD) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (DD) try {
            const JD = Bd(DD, this._config.cookie_persisted_properties || []),
              FD = Sd(JD, this._config.cookie_persisted_properties || []),
              kD = JSON.stringify(JD) + "|" + JSON.stringify(FD),
              sD = zd._get(this._name) || void 0;
            sD && nd(this._name, sD) === kD && (this._lastSeenCookiePropertiesFingerprint = kD, this._lastSeenMainCookieValue = sD)
          } catch (DD) {} else try {
            const DD = zd._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = DD ? nd(this._name, DD) : void 0, this._lastSeenMainCookieValue = DD
          } catch (DD) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(DD) {
        let JD, FD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !FD || this._cookieSyncSuppressed || !DD.cookieWinsOnConflict || "localstorage+cookie" !== DD.persistence.toLowerCase()) return !1;
        try {
          JD = zd._get(this._name) || void 0
        } catch (DD) {}
        if (!JD || JD === this._lastSeenMainCookieValue) return !1;
        const kD = nd(this._name, JD);
        let sD;
        try {
          sD = Gd(JSON.parse(JD))
        } catch (DD) {
          return !1
        }
        if ((zd._get(this._name) || void 0) !== JD) return !1;
        this._lastSeenCookiePropertiesFingerprint = kD, this._lastSeenMainCookieValue = JD;
        const UD = fd(this._name, JD),
          xD = [...yd, ...UD.properties],
          tD = {};
        if (Object.keys(sD).forEach((DD => {
            const JD = sD[DD];
            (qF(JD) || CF(JD) || "" === JD || "$user_state" === DD && "anonymous" !== JD && "identified" !== JD) && (tD[DD] = !0, delete sD[DD])
          })), nF(sD)) return !1;
        const GD = "distinct_id" in sD || "anonymous" === sD.$user_state || "identified" === sD.$user_state,
          LD = this.props,
          SD = LD[qD],
          fD = LD[BJ],
          nD = gx({}, LD);
        [...yd, ...DD.cookie_persisted_properties || []].forEach((DD => {
          if (-1 !== xD.indexOf(DD) && !(DD in sD) && !tD[DD] && (GD || "distinct_id" !== DD && "$user_state" !== DD)) {
            const JD = nD[DD];
            (UD.isValid || -1 === yd.indexOf(DD) || !1 !== JD && 0 !== JD) && delete nD[DD]
          }
        })), this.props = gx(nD, sD), ep.forEach((DD => {
          const JD = DD in this.props;
          DD in LD === JD && Gp(LD[DD], this.props[DD]) || (JD ? this._markPendingCrossTabFeatureFlagChanges(DD, LD[DD], this.props[DD]) : this._setCrossTabFeatureFlagChangesPending(DD, !0))
        })), !GD || "$user_state" in sD || "$user_state" in this.props || this._setProp(BJ, HJ);
        const ID = this.props[qD],
          cD = this.props[BJ];
        return !GD || ID === SD && cD === fD || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Cd._set(zp(this._name), !0), this._deleteProp(hD), this._deleteProp(dD), this._deleteProp(eD), this._deleteProp(uD), this._deleteProp(BD), this._deleteProp(jD), this._deleteProp(zD), this._deleteProp(pD), this._deleteProp(rD), "anonymous" !== cD || "identified" !== fD && "anonymous" !== sD.$user_state && (qF(SD) || ID === SD) || (Lp(this.props, sD), this._deleteProp(yD)), "identified" === cD ? this.props.$user_id = ID : delete this.props.$user_id, this._deleteProp(CD)), !0
      }
      consumeCookieIdentityChange() {
        const DD = zp(this._name),
          JD = this._cookieIdentityChangePending || !!Cd._get(DD);
        return this._cookieIdentityChangePending = !1, JD && Cd._remove(DD), JD
      }
      _beginCookieSyncSuppression() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !DD || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[tp], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          DD ? this._publishSuppressedCookieSnapshot() : qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(DD) {
        -1 === pp.indexOf(DD.persistence.toLowerCase()) && (ax.critical("Unknown persistence type " + DD.persistence + "; falling back to localStorage+cookie"), DD.persistence = "localStorage+cookie");
        const JD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const kD = [...yd, ...DD];
          return fs(fs({}, td), {}, {
            _parse(DD) {
              try {
                let UD, xD = {};
                try {
                  UD = zd._get(DD) || void 0, xD = UD ? Gd(JSON.parse(UD)) : {}
                } catch (DD) {}
                const dD = JSON.parse(td._get(DD) || "{}");
                let uD;
                if (JD) {
                  const JD = fd(DD, UD),
                    FD = [...yd, ...JD.properties],
                    pD = {};
                  Object.keys(xD).forEach((DD => {
                    const JD = xD[DD];
                    CF(JD) || "" === JD || "$user_state" === DD && "anonymous" !== JD && "identified" !== JD || (pD[DD] = JD)
                  }));
                  const zD = "distinct_id" in pD || "anonymous" === pD.$user_state || "identified" === pD.$user_state;
                  if (Object.keys(pD).length > 0) {
                    var sD;
                    const DD = dD[qD],
                      UD = null !== (sD = dD.$user_state) && void 0 !== sD ? sD : HJ;
                    kD.forEach((DD => {
                      if (-1 !== FD.indexOf(DD) && !(DD in xD) && (zD || "distinct_id" !== DD && "$user_state" !== DD)) {
                        const FD = dD[DD];
                        (JD.isValid || -1 === yd.indexOf(DD) || !1 !== FD && 0 !== FD) && delete dD[DD]
                      }
                    })), !zD || "$user_state" in xD || "$user_state" in dD || (dD[BJ] = HJ), !zD || ("distinct_id" in pD ? pD[qD] : dD[qD]) === DD && ("$user_state" in pD ? pD[BJ] : dD[BJ]) === UD || (ed.forEach((DD => delete dD[DD])), "identified" === pD.$user_state && "distinct_id" in pD ? dD.$user_id = pD[qD] : delete dD.$user_id, "identified" !== pD.$user_state && (delete dD[UJ], delete dD[yD]), delete dD.__alias)
                  }
                  uD = gx(dD, pD)
                } else uD = gx(xD, dD);
                return FD() || td._set(DD, uD), uD
              } catch (DD) {}
              return null
            },
            _set(FD, kD, sD, UD, xD, dD) {
              const uD = td._set(FD, kD, void 0, void 0, dD);
              try {
                const pD = Bd(kD, DD);
                if (Object.keys(pD).length) {
                  if (JD) {
                    const JD = hd(FD),
                      zD = Sd(pD, DD);
                    if (zd._set(JD, zD, sD, UD, xD, dD), zd._get(JD) !== JSON.stringify(zD)) {
                      zd._remove(JD, UD);
                      const DD = Bd(kD);
                      return zd._set(FD, DD, sD, UD, xD, dD), uD
                    }
                  }
                  zd._set(FD, pD, sD, UD, xD, dD)
                }
              } catch (DD) {
                td._error(DD)
              }
              return uD
            },
            _remove(DD, JD) {
              try {
                null == XJ || XJ.localStorage.removeItem(DD), zd._remove(DD, JD), zd._remove(hd(DD), JD)
              } catch (DD) {
                td._error(DD)
              }
            }
          })
        }(DD.cookie_persisted_properties || [], DD.cookieWinsOnConflict, (() => !!this._disabled));
        let FD, kD = !1,
          sD = !1;
        const UD = DD.persistence.toLowerCase();
        return "localstorage" === UD && td._is_supported() ? (FD = td, sD = !0) : "localstorage+cookie" === UD && JD._is_supported() ? (FD = JD, sD = !0, kD = !0) : "sessionstorage" === UD && Cd._is_supported() ? FD = Cd : "memory" === UD ? FD = Id : "cookie" === UD && zd._is_supported() ? (FD = zd, kD = !0) : JD._is_supported() ? (FD = JD, sD = !0, kD = !0) : zd._is_supported() ? (FD = zd, kD = !0) : FD = Id, this._splitStorageEligible = sD, this._storesIdentityInCookie = kD, FD
      }
      _groupEntryName(DD) {
        return `${this._name}__${DD}`
      }
      _resolveSplitStorage(DD) {
        return this._splitStorageEligible && !!DD.split_storage
      }
      properties() {
        const DD = {};
        return ox(this.props, ((JD, FD) => {
          const kD = Yu(FD);
          if (!kD || "event" === kD.exposure) {
            var sD;
            if (null == kD || null === (sD = kD.shouldSkipFromEventProperties) || void 0 === sD ? void 0 : sD.call(kD, JD)) return;
            DD[FD] = JD
          }
        })), DD
      }
      load() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !DD) return;
        const JD = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          FD = JD ? td._parse(this._name) : null;
        let kD = {};
        if (JD) try {
          kD = Gd(zd._parse(this._name)), ox(kD, ((DD, JD) => {
            (qF(DD) || CF(DD) || "" === DD) && delete kD[JD]
          }))
        } catch (DD) {}
        const sD = this.dsD._parse(this._name);
        if (sD && (this.props = gx({}, sD)), this._splitStorage && this._loadGroupEntries(), JD && sD) {
          var UD, xD;
          const DD = null == FD ? void 0 : FD[qD],
            JD = null !== (UD = null == FD ? void 0 : FD.$user_state) && void 0 !== UD ? UD : HJ,
            dD = sD[qD],
            uD = null !== (xD = sD.$user_state) && void 0 !== xD ? xD : HJ;
          if (dD !== DD || uD !== JD) {
            this._cookieIdentityChangePending = !0, this._disabled || Cd._set(zp(this._name), !0);
            const FD = gx({}, this.props);
            ed.forEach((DD => delete FD[DD])), "anonymous" !== uD || "identified" !== JD && "anonymous" !== kD.$user_state && (qF(DD) || dD === DD) || (Lp(FD, kD), delete FD[yD]), this.props = FD;
            const sD = new Set;
            ed.forEach((DD => {
              var JD;
              const FD = null === (JD = Yu(DD)) || void 0 === JD ? void 0 : JD.storageGroup;
              FD && sD.add(FD)
            })), sD.forEach((DD => {
              if (this._disabled) return;
              const JD = {};
              ox(this.props, ((FD, kD) => {
                var sD;
                (null === (sD = Yu(kD)) || void 0 === sD ? void 0 : sD.storageGroup) === DD && (JD[kD] = FD)
              })), nF(JD) ? (td._remove(this._groupEntryName(DD)), this._slotState[DD] = {}) : td._set(this._groupEntryName(DD), JD) && (this._slotState[DD] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(JD, DD)
              })
            }))
          }
        }
        Cd._get(zp(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const DD of mu) {
          const JD = td._parse(this._groupEntryName(DD));
          if (JD && !nF(JD)) {
            const FD = this._slotWriteState(DD);
            FD.persisted = !0, this._mainCarriesGroupKey(DD) || (FD.fingerprint = this._entryFingerprint(JD, DD)), this._groupEntryIsStale(DD, JD) || gx(this.props, JD)
          }
        }
      }
      _mainCarriesGroupKey(DD) {
        return Object.keys(this.props).some((JD => {
          var FD;
          return (null === (FD = Yu(JD)) || void 0 === FD ? void 0 : FD.storageGroup) === DD
        }))
      }
      _groupEntryIsStale(DD, JD) {
        const FD = dp[DD];
        if (!FD) return !1;
        const kD = JD[FD],
          sD = this.props[FD];
        return VF(kD) && VF(sD) && sD > kD
      }
      refreshKey(DD) {
        var JD;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(DD)) return;
        const FD = this._splitStorage ? null === (JD = Yu(DD)) || void 0 === JD ? void 0 : JD.storageGroup : void 0,
          kD = FD ? td._parse(this._groupEntryName(FD)) : this.dsD._parse(this._name);
        if (kD && DD in kD) this._setProp(DD, kD[DD], !1);
        else {
          if (FD) {
            const JD = this.dsD._parse(this._name);
            if (JD && DD in JD) return void this._setProp(DD, JD[DD], !1)
          }
          this._deleteProp(DD, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const DD = this._saveDebounceMs();
        DD > 0 ? qF(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), DD)) : this._writeNow()
      }
      flush() {
        qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !DD) return;
        DD || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || hp.forEach((DD => this.refreshKey(DD))));
        const JD = !DD && !this._storageMigrationInProgress;
        JD || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const FD = !!JD && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && ax.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(FD && this._crossTabFeatureFlagHandlers.forEach((DD => DD())));
        const kD = this._writeEntry(this.dsD, this._name, this.props, tp);
        "written" === kD && this._rememberCurrentCookieProperties(this.props), "failed" !== kD && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), FD && this._crossTabFeatureFlagHandlers.forEach((DD => DD()))
      }
      _writeNowSplit() {
        const {
          main: DD,
          groups: JD
        } = this._partitionProps(), FD = this._writeEntry(this.dsD, this._name, DD, tp);
        "written" === FD && this._rememberCurrentCookieProperties(DD), "failed" !== FD && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ep.forEach((DD => {
          var JD;
          (null === (JD = Yu(DD)) || void 0 === JD ? void 0 : JD.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(DD)
        })));
        for (const sD of mu) {
          var kD;
          const DD = JD[sD];
          if (nF(DD) && !(null === (kD = this._slotState[sD]) || void 0 === kD ? void 0 : kD.persisted)) {
            ep.forEach((DD => {
              var JD;
              (null === (JD = Yu(DD)) || void 0 === JD ? void 0 : JD.storageGroup) === sD && this._pendingCrossTabFeatureFlagChanges.delete(DD)
            }));
            continue
          }
          const FD = this._writeEntry(td, this._groupEntryName(sD), DD, sD);
          "failed" !== FD && ep.forEach((DD => {
            const JD = Yu(DD);
            (null == JD ? void 0 : JD.storageGroup) !== sD || "written" !== FD && JD.volatile || this._pendingCrossTabFeatureFlagChanges.delete(DD)
          }))
        }
      }
      _partitionProps() {
        const DD = {},
          JD = {
            flags: {},
            surveys: {}
          };
        return ox(this.props, ((FD, kD) => {
          var sD;
          const UD = null === (sD = Yu(kD)) || void 0 === sD ? void 0 : sD.storageGroup;
          UD ? JD[UD][kD] = FD : DD[kD] = FD
        })), {
          main: DD,
          groups: JD
        }
      }
      _entryFingerprint(DD, JD) {
        if (JD === tp) return JSON.stringify(DD) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const FD = {};
        return ox(DD, ((DD, JD) => {
          var kD;
          FD[JD] = (null === (kD = Yu(JD)) || void 0 === kD ? void 0 : kD.volatile) ? "__volatile__" : DD
        })), JSON.stringify(FD)
      }
      _writeEntry(DD, JD, FD, kD) {
        const sD = this._slotWriteState(kD);
        if (kD !== tp && !sD.rK && !qF(sD.fingerprint)) return "skipped";
        let UD;
        try {
          if (UD = this._entryFingerprint(FD, kD), UD === sD.fingerprint) return sD.rK = !1, "skipped"
        } catch (DD) {
          UD = void 0
        }
        return DD._set(JD, FD, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (sD.rK = !1, kD !== tp && (sD.persisted = !0), qF(UD) || (sD.fingerprint = UD), this._splitStorageEligible && (sD.storageValue = td._get(JD)), "written") : (this._config.debug && ax.warn(`failed to persist storage entry "${JD}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: DD = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), qF(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.dsD._remove(this._name, !1), this.dsD._remove(this._name, !0), !DD && this._ownsSplitStorage)
          for (const JD of mu) td._remove(this._groupEntryName(JD));
        DD ? delete this._slotState[tp] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(DD, JD, FD) {
        if (fF(DD)) {
          this.syncCookieProperties(), qF(JD) && (JD = "None"), this._expire_days = qF(FD) ? this._default_expiry : FD;
          let kD = !1;
          if (ox(DD, ((DD, FD) => {
              this.props.hasOwnProperty(FD) && this.props[FD] !== JD || (this._setProp(FD, DD), kD = !0)
            })), kD) return this.save(), !0
        }
        return !1
      }
      register(DD, JD) {
        if (fF(DD)) {
          this.syncCookieProperties(), this._expire_days = qF(JD) ? this._default_expiry : JD;
          let FD = !1;
          if (ox(DD, ((JD, kD) => {
              DD.hasOwnProperty(kD) && (this.props[kD] !== JD || fF(JD) || LF(JD)) && (this._setProp(kD, JD), FD = !0)
            })), FD) return this.save(), !0
        }
        return !1
      }
      unregister(DD) {
        this.syncCookieProperties();
        const JD = "string" == typeof DD ? [DD] : DD;
        let FD = !1;
        for (const kD of JD) kD in this.props && (this._deleteProp(kD), FD = !0);
        FD && this.save()
      }
      update_campaign_params() {
        const DD = null == AJ ? void 0 : AJ.URL;
        if (DD === this._campaign_params_url) return;
        const JD = wu(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          FD = !nF(lx(JD));
        return FD && this.register(JD), this._campaign_params_url = DD, FD ? JD : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const DD = null == AJ ? void 0 : AJ.referrer;
          return DD ? Au(DD) : {}
        }())
      }
      update_referrer_info() {
        var DD;
        this.register_once({
          $referrer: kp(),
          $referring_domain: (null == AJ ? void 0 : AJ.referrer) && (null === (DD = ou(AJ.referrer)) || void 0 === DD ? void 0 : DD.host) || Fp
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const DD = sp(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [qJ]: this._storesIdentityInCookie ? {
            r: jp(DD.r),
            u: DD.u ? jp(DD.u) : void 0
          } : DD
        }, void 0)
      }
      get_initial_props() {
        const DD = {};
        ox([nJ, fJ], (JD => {
          const FD = this.props[JD];
          FD && ox(FD, (function(JD, FD) {
            DD["$initial_" + yF(FD)] = JD
          }))
        }));
        const JD = this.props[qJ];
        if (JD) {
          const FD = function(DD) {
            const JD = Up(DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              FD = {};
            return ox(JD, (function(DD, JD) {
              FD[`$initial_${yF(JD)}`] = DD
            })), FD
          }(JD, this._config.disable_capture_url_hashes);
          gx(DD, FD)
        }
        return DD
      }
      safe_merge(DD) {
        return ox(this.props, (function(JD, FD) {
          FD in DD || (DD[FD] = JD)
        })), DD
      }
      update_config(DD, JD, FD) {
        const kD = DD.persistence !== JD.persistence,
          sD = !((DD, JD) => {
            if (DD.length !== JD.length) return !1;
            const FD = [...DD].sort(),
              kD = [...JD].sort();
            return FD.every(((DD, JD) => DD === kD[JD]))
          })(DD.cookie_persisted_properties || [], JD.cookie_persisted_properties || []),
          UD = kD || sD,
          xD = DD.cookieWinsOnConflict !== JD.cookieWinsOnConflict,
          dD = DD.disable_persistence || !!FD,
          uD = !!this._disabled && !dD;
        dD || this._syncCookieProperties(JD, uD), this._config = DD, !dD && (kD || sD || xD) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(fs(fs({}, DD), {}, {
          cookie_persisted_properties: JD.cookie_persisted_properties
        }), uD));
        const pD = UD || xD ? this._buildStorage(DD) : this.dsD;
        this._truncateExistingPersonInfoForCookie();
        const zD = this._resolveSplitStorage(DD),
          jD = UD || zD !== this._splitStorage,
          tD = !dD && (jD || DD.cross_subdomain_cookie !== this._cross_subdomain || DD.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(uD);
        this._storageMigrationInProgress = jD;
        try {
          if (this._default_expiry = this._expire_days = DD.cookie_expiration, this.set_disabled(dD), this.set_cross_subdomain(DD.cross_subdomain_cookie), this.set_secure(DD.secure_cookie), jD) {
            const DD = this.props;
            this.clear(), this.dsD = pD, this._splitStorage = zD, this.props = DD, this.save()
          } else xD && (this.dsD = pD, dD || (delete this._slotState[tp], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, tD && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const DD = this.props[qJ];
        if (!this._storesIdentityInCookie || !fF(DD) || "string" != typeof DD.r) return;
        const JD = jp(DD.r),
          FD = "string" == typeof DD.u ? jp(DD.u) : DD.u;
        JD === DD.r && FD === DD.u || this._setProp(qJ, fs(fs({}, DD), {}, {
          r: JD,
          u: FD
        }))
      }
      set_disabled(DD) {
        this._disabled = DD, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(DD) {
        DD !== this._cross_subdomain && (this._cross_subdomain = DD, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(DD) {
        DD !== this._secure && (this._secure = DD, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(DD, JD) {
        const FD = this.props.__timers || {};
        FD[DD] = JD, this._setProp(mD, FD), this.save()
      }
      remove_event_timer(DD) {
        const JD = this.props.__timers || {},
          FD = JD[DD];
        return qF(FD) || (delete JD[DD], this._setProp(mD, JD), this.save()), FD
      }
      get_property(DD) {
        return this.props[DD]
      }
      set_property(DD, JD) {
        this._setProp(DD, JD), this.save()
      }
      _setProp(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kD;
        const sD = this.props[DD];
        this.props[DD] = JD, FD && ("distinct_id" !== DD && "$user_state" !== DD || sD === JD || (this._localIdentityChangePending = !0), rp(DD) && !Gp(sD, JD) && this._metaIdentifierChangePending.add(DD), this._markPendingCrossTabFeatureFlagChanges(DD, sD, JD), (null === (kD = Yu(DD)) || void 0 === kD ? void 0 : kD.volatile) || this._markGroupDirty(DD))
      }
      _deleteProp(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[DD], JD && (yp(DD) && this._setCrossTabFeatureFlagChangesPending(DD, !0), rp(DD) && this._metaIdentifierChangePending.add(DD), this._markGroupDirty(DD))
      }
      _markGroupDirty(DD) {
        var JD;
        const FD = null === (JD = Yu(DD)) || void 0 === JD ? void 0 : JD.storageGroup;
        FD && (this._slotWriteState(FD).rK = !0)
      }
      _slotWriteState(DD) {
        return this._slotState[DD] || (this._slotState[DD] = {})
      }
    };
    const fp = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      np = "events",
      qp = "cancelEvents",
      Ip = "popover",
      cp = "api",
      Cp = "widget",
      Zp = "survey shown",
      Vp = "survey dismissed",
      bp = "survey sent",
      Tp = "$survey_id",
      ip = "$survey_iteration",
      mp = "$survey_last_seen_date",
      Kp = "popover",
      Ep = "inline";

    function Yp(DD) {
      let JD = !0;
      return {
        dispose() {
          if (JD) {
            JD = !1;
            const FD = DD();
            FD && SF(FD.then) && FD.then(void 0, (() => {}))
          }
        }
      }
    }
    const Mp = "product tour shown",
      Np = "$product_tour_last_seen_date",
      ap = "$product_tour_type",
      Rp = Rx("[RateLimiter]");
    var Hp = class {
      constructor(DD) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = DD => {
          const JD = DD.text;
          if (JD && JD.length) try {
            (JSON.parse(JD).quota_limited || []).forEach((DD => {
              Rp.info(`${DD||"events"} is quota limited.`), this.serverLimits[DD] = (new Date).getTime() + 6e4
            }))
          } catch (DD) {
            return void Rp.warn(`could not rate limit - continuing. Error: "${null==DD?void 0:DD.message}"`, {
              text: JD
            })
          }
        }, this.instance = DD, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var DD;
        return (null === (DD = this.instance.config.rate_limiting) || void 0 === DD ? void 0 : DD.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var DD;
        return Math.max((null === (DD = this.instance.config.rate_limiting) || void 0 === DD ? void 0 : DD.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var JD, FD, kD;
        const {
          captureEventsBurstLimit: sD,
          captureEventsPerSecond: UD
        } = this, xD = (new Date).getTime(), dD = null !== (JD = null === (FD = this.instance.persistence) || void 0 === FD ? void 0 : FD.get_property("$capture_rate_limit")) && void 0 !== JD ? JD : {
          tokens: sD,
          last: xD
        };
        dD.tokens += (xD - dD.last) / 1e3 * UD, dD.last = xD, dD.tokens > sD && (dD.tokens = sD);
        const uD = 1 > dD.tokens;
        if (uD || DD || (dD.tokens = Math.max(0, dD.tokens - 1)), uD && !DD) {
          const DD = (VF(dD.dropped) ? dD.dropped : 0) + 1;
          dD.dropped = DD, !this.lastEventRateLimited && this._captureWarning(DD) && (dD.dropped = 0)
        }
        return this.lastEventRateLimited = uD, null === (kD = this.instance.persistence) || void 0 === kD || kD.set_property("$capture_rate_limit", dD), {
          isRateLimited: uD,
          remainingTokens: dD.tokens
        }
      }
      _isPropertyAllowed(DD) {
        const JD = this.instance.config.property_denylist;
        return !LF(JD) || !JD.includes(DD)
      }
      _triggeringPage() {
        var DD;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == DF ? void 0 : DF.pathname)) return `${null!==(DD=DF.origin)&&void 0!==DD?DD:""}${DF.pathname}`
      }
      _captureWarning(DD) {
        var JD, FD;
        const {
          captureEventsBurstLimit: kD,
          captureEventsPerSecond: sD
        } = this, UD = this._triggeringPage(), xD = this._isPropertyAllowed("$session_id") ? null === (JD = (FD = this.instance).get_session_id) || void 0 === JD ? void 0 : JD.call(FD) : void 0, dD = [`${DD} event(s) dropped since the last warning`, UD ? `triggered on ${UD}` : void 0, xD ? `session ${xD}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${dD}. Config is set to ${sD} events per second and ${kD} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(DD) {
        const JD = this.serverLimits[DD || "events"] || !1;
        return !1 !== JD && (new Date).getTime() < JD
      }
    };
    const op = Rx("[RemoteConfig]");
    var gp = class {
      constructor(DD) {
        this._instance = DD
      }
      get remoteConfig() {
        var DD;
        return null === (DD = dF._POSTHOG_REMOTE_CONFIG) || void 0 === DD || null === (DD = DD[this._instance.config.token]) || void 0 === DD ? void 0 : DD.config
      }
      _loadRemoteConfigJs(DD) {
        var JD, FD, kD;
        (null === (JD = dF.__PosthogExtensions__) || void 0 === JD ? void 0 : JD.loadExternalDependency) ? null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (kD = FD.loadExternalDependency) || void 0 === kD || kD.call(FD, this._instance, "remote-config", (() => DD(this.remoteConfig))): DD()
      }
      _loadRemoteConfigJSON(DD) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: DD
        })
      }
      load() {
        try {
          if (this.remoteConfig) return op.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void op.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((DD => {
            if (!DD) return op.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((DD => {
              this._onRemoteConfig(DD.json, DD)
            }));
            this._onRemoteConfig(DD)
          }))
        } catch (kD) {
          op.error("Error loading remote config", kD), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(DD, JD) {
        !DD && JD && (0 === JD.statusCode ? JD.error || op.warn("Failed to fetch remote config from PostHog.") : op.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(DD ? {
            ok: !0,
            config: DD
          } : {
            ok: !1
          })
        } catch (DD) {
          op.error("Error applying remote config", DD)
        }
        if (!1 !== (null == DD ? void 0 : DD.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var FD;
          null === (FD = this._instance.featureFlags) || void 0 === FD || FD.ensureFlagsLoaded()
        } catch (DD) {
          op.error("Error loading feature flags", DD)
        }
      }
    };
    var vp = Uint8Array,
      Pp = Uint16Array,
      lp = Uint32Array,
      Op = new vp([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Qp = new vp([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Xp = new vp([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      wp = function(DD, JD) {
        for (var FD = new Pp(31), kD = 0; 31 > kD; ++kD) FD[kD] = JD += 1 << DD[kD - 1];
        var sD = new lp(FD[30]);
        for (kD = 1; 30 > kD; ++kD)
          for (var UD = FD[kD]; FD[kD + 1] > UD; ++UD) sD[UD] = UD - FD[kD] << 5 | kD;
        return [FD, sD]
      },
      Wp = wp(Op, 2),
      Ap = Wp[1];
    Wp[0][28] = 258, Ap[258] = 28;
    for (var Dz = wp(Qp, 0)[1], Jz = new Pp(32768), Fz = 0; 32768 > Fz; ++Fz) {
      var kz = (43690 & Fz) >>> 1 | (21845 & Fz) << 1;
      Jz[Fz] = ((65280 & (kz = (61680 & (kz = (52428 & kz) >>> 2 | (13107 & kz) << 2)) >>> 4 | (3855 & kz) << 4)) >>> 8 | (255 & kz) << 8) >>> 1
    }
    var sz = function(DD, JD, FD) {
        for (var kD = DD.length, sD = 0, UD = new Pp(JD); kD > sD; ++sD) ++UD[DD[sD] - 1];
        var xD, dD = new Pp(JD);
        for (sD = 0; JD > sD; ++sD) dD[sD] = dD[sD - 1] + UD[sD - 1] << 1;
        if (FD) {
          xD = new Pp(1 << JD);
          var uD = 15 - JD;
          for (sD = 0; kD > sD; ++sD)
            if (DD[sD])
              for (var pD = sD << 4 | DD[sD], zD = JD - DD[sD], jD = dD[DD[sD] - 1]++ << zD, tD = jD | (1 << zD) - 1; tD >= jD; ++jD) xD[Jz[jD] >>> uD] = pD
        } else
          for (xD = new Pp(kD), sD = 0; kD > sD; ++sD) xD[sD] = Jz[dD[DD[sD] - 1]++] >>> 15 - DD[sD];
        return xD
      },
      Uz = new vp(288);
    for (Fz = 0; 144 > Fz; ++Fz) Uz[Fz] = 8;
    for (Fz = 144; 256 > Fz; ++Fz) Uz[Fz] = 9;
    for (Fz = 256; 280 > Fz; ++Fz) Uz[Fz] = 7;
    for (Fz = 280; 288 > Fz; ++Fz) Uz[Fz] = 8;
    var xz = new vp(32);
    for (Fz = 0; 32 > Fz; ++Fz) xz[Fz] = 5;
    var dz = sz(Uz, 9, 0),
      uz = sz(xz, 5, 0),
      pz = function(DD) {
        return (DD / 8 | 0) + (7 & DD && 1)
      },
      zz = function(DD, JD, FD) {
        (null == JD || 0 > JD) && (JD = 0), (null == FD || FD > DD.length) && (FD = DD.length);
        var kD = new(DD instanceof Pp ? Pp : DD instanceof lp ? lp : vp)(FD - JD);
        return kD.set(DD.subarray(JD, FD)), kD
      },
      jz = function(DD, JD, FD) {
        var kD = JD / 8 | 0;
        DD[kD] |= FD <<= 7 & JD, DD[kD + 1] |= FD >>> 8
      },
      tz = function(DD, JD, FD) {
        var kD = JD / 8 | 0;
        DD[kD] |= FD <<= 7 & JD, DD[kD + 1] |= FD >>> 8, DD[kD + 2] |= FD >>> 16
      },
      ez = function(DD, JD) {
        for (var FD = [], kD = 0; DD.length > kD; ++kD) DD[kD] && FD.push({
          s: kD,
          f: DD[kD]
        });
        var sD = FD.length,
          UD = FD.slice();
        if (!sD) return [new vp(0), 0];
        if (1 == sD) {
          var xD = new vp(FD[0].s + 1);
          return xD[FD[0].s] = 1, [xD, 1]
        }
        FD.sort((function(DD, JD) {
          return DD.f - JD.f
        })), FD.push({
          s: -1,
          f: 25001
        });
        var dD = FD[0],
          uD = FD[1],
          pD = 0,
          zD = 1,
          jD = 2;
        for (FD[0] = {
            s: -1,
            f: dD.f + uD.f,
            l: dD,
            r: uD
          }; zD != sD - 1;) dD = FD[FD[jD].f > FD[pD].f ? pD++ : jD++], uD = FD[pD != zD && FD[jD].f > FD[pD].f ? pD++ : jD++], FD[zD++] = {
          s: -1,
          f: dD.f + uD.f,
          l: dD,
          r: uD
        };
        var tD = UD[0].s;
        for (kD = 1; sD > kD; ++kD) UD[kD].s > tD && (tD = UD[kD].s);
        var eD = new Pp(tD + 1),
          yD = yz(FD[zD - 1], eD, 0);
        if (yD > JD) {
          kD = 0;
          var hD = 0,
            rD = yD - JD,
            GD = 1 << rD;
          for (UD.sort((function(DD, JD) {
              return eD[JD.s] - eD[DD.s] || DD.f - JD.f
            })); sD > kD; ++kD) {
            var BD = UD[kD].s;
            if (JD >= eD[BD]) break;
            hD += GD - (1 << yD - eD[BD]), eD[BD] = JD
          }
          for (hD >>>= rD; hD > 0;) {
            var LD = UD[kD].s;
            JD > eD[LD] ? hD -= 1 << JD - eD[LD]++ - 1 : ++kD
          }
          for (; kD >= 0 && hD; --kD) {
            var SD = UD[kD].s;
            eD[SD] == JD && (--eD[SD], ++hD)
          }
          yD = JD
        }
        return [new vp(eD), yD]
      },
      yz = function(DD, JD, FD) {
        return -1 == DD.s ? Math.max(yz(DD.l, JD, FD + 1), yz(DD.r, JD, FD + 1)) : JD[DD.s] = FD
      },
      hz = function(DD) {
        for (var JD = DD.length; JD && !DD[--JD];);
        for (var FD = new Pp(++JD), kD = 0, sD = DD[0], UD = 1, xD = function(DD) {
            FD[kD++] = DD
          }, dD = 1; JD >= dD; ++dD)
          if (DD[dD] == sD && dD != JD) ++UD;
          else {
            if (!sD && UD > 2) {
              for (; UD > 138; UD -= 138) xD(32754);
              UD > 2 && (xD(UD > 10 ? UD - 11 << 5 | 28690 : UD - 3 << 5 | 12305), UD = 0)
            } else if (UD > 3) {
              for (xD(sD), --UD; UD > 6; UD -= 6) xD(8304);
              UD > 2 && (xD(UD - 3 << 5 | 8208), UD = 0)
            }
            for (; UD--;) xD(sD);
            UD = 1, sD = DD[dD]
          } return [FD.subarray(0, kD), JD]
      },
      rz = function(DD, JD) {
        for (var FD = 0, kD = 0; JD.length > kD; ++kD) FD += DD[kD] * JD[kD];
        return FD
      },
      Gz = function(DD, JD, FD) {
        var kD = FD.length,
          sD = pz(JD + 2);
        DD[sD] = 255 & kD, DD[sD + 1] = kD >>> 8, DD[sD + 2] = 255 ^ DD[sD], DD[sD + 3] = 255 ^ DD[sD + 1];
        for (var UD = 0; kD > UD; ++UD) DD[sD + UD + 4] = FD[UD];
        return 8 * (sD + 4 + kD)
      },
      Bz = function(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
        jz(JD, zD++, FD), ++sD[256];
        for (var jD = ez(sD, 15), tD = jD[0], eD = jD[1], yD = ez(UD, 15), hD = yD[0], rD = yD[1], GD = hz(tD), BD = GD[0], LD = GD[1], SD = hz(hD), fD = SD[0], nD = SD[1], qD = new Pp(19), ID = 0; BD.length > ID; ++ID) qD[31 & BD[ID]]++;
        for (ID = 0; fD.length > ID; ++ID) qD[31 & fD[ID]]++;
        for (var cD = ez(qD, 7), CD = cD[0], ZD = cD[1], VD = 19; VD > 4 && !CD[Xp[VD - 1]]; --VD);
        var bD, TD, iD, mD, KD = pD + 5 << 3,
          ED = rz(sD, Uz) + rz(UD, xz) + xD,
          YD = rz(sD, tD) + rz(UD, hD) + xD + 14 + 3 * VD + rz(qD, CD) + (2 * qD[16] + 3 * qD[17] + 7 * qD[18]);
        if (ED >= KD && YD >= KD) return Gz(JD, zD, DD.subarray(uD, uD + pD));
        if (jz(JD, zD, 1 + (ED > YD)), zD += 2, ED > YD) {
          bD = sz(tD, eD, 0), TD = tD, iD = sz(hD, rD, 0), mD = hD;
          var MD = sz(CD, ZD, 0);
          for (jz(JD, zD, LD - 257), jz(JD, zD + 5, nD - 1), jz(JD, zD + 10, VD - 4), zD += 14, ID = 0; VD > ID; ++ID) jz(JD, zD + 3 * ID, CD[Xp[ID]]);
          zD += 3 * VD;
          for (var ND = [BD, fD], aD = 0; 2 > aD; ++aD) {
            var RD = ND[aD];
            for (ID = 0; RD.length > ID; ++ID) jz(JD, zD, MD[HD = 31 & RD[ID]]), zD += CD[HD], HD > 15 && (jz(JD, zD, RD[ID] >>> 5 & 127), zD += RD[ID] >>> 12)
          }
        } else bD = dz, TD = Uz, iD = uz, mD = xz;
        for (ID = 0; dD > ID; ++ID)
          if (kD[ID] > 255) {
            var HD;
            tz(JD, zD, bD[257 + (HD = kD[ID] >>> 18 & 31)]), zD += TD[HD + 257], HD > 7 && (jz(JD, zD, kD[ID] >>> 23 & 31), zD += Op[HD]);
            var oD = 31 & kD[ID];
            tz(JD, zD, iD[oD]), zD += mD[oD], oD > 3 && (tz(JD, zD, kD[ID] >>> 5 & 8191), zD += Qp[oD])
          } else tz(JD, zD, bD[kD[ID]]), zD += TD[kD[ID]];
        return tz(JD, zD, bD[256]), zD + TD[256]
      },
      Lz = new lp([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Sz = (new vp(0), function() {
        for (var DD = new lp(256), JD = 0; 256 > JD; ++JD) {
          for (var FD = JD, kD = 9; --kD;) FD = (1 & FD && 3988292384) ^ FD >>> 1;
          DD[JD] = FD
        }
        return DD
      }()),
      fz = function(DD, JD, FD) {
        for (; FD; ++JD) DD[JD] = FD, FD >>>= 8
      };
    const nz = !!FF || !!JF,
      qz = new WeakMap,
      Iz = "text/plain";
    let cz = 0,
      Cz = !1;
    const Zz = (DD, JD) => {
        const [FD, kD] = DD.split("#"), [sD, UD] = FD.split("?");
        if (!UD) return DD;
        const xD = UD.split("&").filter((DD => DD.split("=")[0] !== JD)).join("&");
        return `${sD}${xD?`?${xD}`:""}${kD?`#${kD}`:""}`
      },
      Vz = function(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var kD;
        const [sD, UD] = DD.split("?"), xD = fs({}, JD), dD = null !== (kD = null == UD ? void 0 : UD.split("&").map((DD => {
          var JD;
          const [kD, sD] = DD.split("="), UD = FD && null !== (JD = xD[kD]) && void 0 !== JD ? JD : sD;
          return delete xD[kD], `${kD}=${UD}`
        }))) && void 0 !== kD ? kD : [], uD = function(DD) {
          let JD, FD, kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sD = [];
          return ox(DD, (function(DD, kD) {
            qF(DD) || qF(kD) || "undefined" === kD || (JD = encodeURIComponent((DD => DD instanceof File)(DD) ? DD.name : DD.toString()), FD = encodeURIComponent(kD), sD[sD.length] = FD + "=" + JD)
          })), sD.join(kD)
        }(xD);
        return uD && dD.push(uD), dD.length > 0 ? `${sD}?${dD.join("&")}` : sD
      },
      bz = DD => {
        if (DD._encodedBody) return DD._encodedBody;
        const {
          data: JD,
          compression: FD
        } = DD;
        if (!JD) return;
        if (FD === fp.GZipJS) {
          const DD = function(DD, JD) {
            void 0 === JD && (JD = {});
            var FD = function() {
                var DD = 4294967295;
                return {
                  p(JD) {
                    for (var FD = DD, kD = 0; JD.length > kD; ++kD) FD = Sz[255 & FD ^ JD[kD]] ^ FD >>> 8;
                    DD = FD
                  },
                  d: () => 4294967295 ^ DD
                }
              }(),
              kD = DD.length;
            FD.p(DD);
            var sD, UD, xD, dD, uD = (dD = 10 + ((sD = JD).filename && sD.filename.length + 1 || 0), function(DD, JD, FD, kD, sD, UD) {
                var xD = DD.length,
                  dD = new vp(kD + xD + 5 * (1 + Math.floor(xD / 7e3)) + 8),
                  uD = dD.subarray(kD, dD.length - 8),
                  pD = 0;
                if (!JD || 8 > xD)
                  for (var zD = 0; xD >= zD; zD += 65535) {
                    var jD = zD + 65535;
                    xD > jD ? pD = Gz(uD, pD, DD.subarray(zD, jD)) : (uD[zD] = UD, pD = Gz(uD, pD, DD.subarray(zD, xD)))
                  } else {
                    for (var tD = Lz[JD - 1], eD = tD >>> 13, yD = 8191 & tD, hD = (1 << FD) - 1, rD = new Pp(32768), GD = new Pp(hD + 1), BD = Math.ceil(FD / 3), LD = 2 * BD, SD = function(JD) {
                        return (DD[JD] ^ DD[JD + 1] << BD ^ DD[JD + 2] << LD) & hD
                      }, fD = new lp(25e3), nD = new Pp(288), qD = new Pp(32), ID = 0, cD = 0, CD = (zD = 0, 0), ZD = 0, VD = 0; xD > zD; ++zD) {
                      var bD = SD(zD),
                        TD = 32767 & zD,
                        iD = GD[bD];
                      if (rD[TD] = iD, GD[bD] = TD, zD >= ZD) {
                        var mD = xD - zD;
                        if ((ID > 7e3 || CD > 24576) && mD > 423) {
                          pD = Bz(DD, uD, 0, fD, nD, qD, cD, CD, VD, zD - VD, pD), CD = ID = cD = 0, VD = zD;
                          for (var KD = 0; 286 > KD; ++KD) nD[KD] = 0;
                          for (KD = 0; 30 > KD; ++KD) qD[KD] = 0
                        }
                        var ED = 2,
                          YD = 0,
                          MD = yD,
                          ND = TD - iD & 32767;
                        if (mD > 2 && bD == SD(zD - ND))
                          for (var aD = Math.min(eD, mD) - 1, RD = Math.min(32767, zD), HD = Math.min(258, mD); RD >= ND && --MD && TD != iD;) {
                            if (DD[zD + ED] == DD[zD + ED - ND]) {
                              for (var oD = 0; HD > oD && DD[zD + oD] == DD[zD + oD - ND]; ++oD);
                              if (oD > ED) {
                                if (ED = oD, YD = ND, oD > aD) break;
                                var gD = Math.min(ND, oD - 2),
                                  vD = 0;
                                for (KD = 0; gD > KD; ++KD) {
                                  var PD = zD - ND + KD + 32768 & 32767,
                                    lD = PD - rD[PD] + 32768 & 32767;
                                  lD > vD && (vD = lD, iD = PD)
                                }
                              }
                            }
                            ND += (TD = iD) - (iD = rD[TD]) + 32768 & 32767
                          }
                        if (YD) {
                          fD[CD++] = 268435456 | Ap[ED] << 18 | Dz[YD];
                          var OD = 31 & Ap[ED],
                            QD = 31 & Dz[YD];
                          cD += Op[OD] + Qp[QD], ++nD[257 + OD], ++qD[QD], ZD = zD + ED, ++ID
                        } else fD[CD++] = DD[zD], ++nD[DD[zD]]
                      }
                    }
                    pD = Bz(DD, uD, UD, fD, nD, qD, cD, CD, VD, zD - VD, pD)
                  }
                return zz(dD, 0, kD + pz(pD) + 8)
              }(UD = DD, null == (xD = JD).level ? 6 : xD.level, null == xD.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(UD.length)))) : 12 + xD.mem, dD, 0, !0)),
              pD = uD.length;
            return function(DD, JD) {
              var FD = JD.filename;
              if (DD[0] = 31, DD[1] = 139, DD[2] = 8, DD[8] = 2 > JD.level ? 4 : 9 == JD.level ? 2 : 0, DD[9] = 3, 0 != JD.mtime && fz(DD, 4, Math.floor(new Date(JD.mtime || Date.now()) / 1e3)), FD) {
                DD[3] = 8;
                for (var kD = 0; FD.length >= kD; ++kD) DD[kD + 10] = FD.charCodeAt(kD)
              }
            }(uD, JD), fz(uD, pD - 8, FD.d()), fz(uD, pD - 4, kD), uD
          }(function(DD) {
            var JD = DD.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(DD);
            for (var FD = new vp(DD.length + (DD.length >>> 1)), kD = 0, sD = function(DD) {
                FD[kD++] = DD
              }, UD = 0; JD > UD; ++UD) {
              if (kD + 5 > FD.length) {
                var xD = new vp(kD + 8 + (JD - UD << 1));
                xD.set(FD), FD = xD
              }
              var dD = DD.charCodeAt(UD);
              128 > dD ? sD(dD) : 2048 > dD ? (sD(192 | dD >>> 6), sD(128 | 63 & dD)) : dD > 55295 && 57344 > dD ? (sD(240 | (dD = 65536 + (1047552 & dD) | 1023 & DD.charCodeAt(++UD)) >>> 18), sD(128 | dD >>> 12 & 63), sD(128 | dD >>> 6 & 63), sD(128 | 63 & dD)) : (sD(224 | dD >>> 12), sD(128 | dD >>> 6 & 63), sD(128 | 63 & dD))
            }
            return zz(FD, 0, kD)
          }(Hu(JD)), {
            mtime: 0
          });
          return {
            contentType: Iz,
            body: DD.buffer.slice(DD.byteOffset, DD.byteOffset + DD.byteLength),
            estimatedSize: DD.byteLength
          }
        }
        if (FD === fp.Base64) {
          const DD = function(DD) {
              return DD ? btoa(encodeURIComponent(DD).replace(/%([0-9A-F]{2})/g, ((DD, JD) => String.fromCharCode(parseInt(JD, 16))))) : DD
            }(Hu(JD)),
            FD = (DD => "data=" + encodeURIComponent("string" == typeof DD ? DD : Hu(DD)))(DD);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: FD,
            estimatedSize: new Blob([FD]).size
          }
        }
        const kD = Hu(JD);
        return {
          contentType: "application/json",
          body: kD,
          estimatedSize: new Blob([kD]).size
        }
      },
      Tz = DD => {
        const JD = () => "sendBeacon" === DD.transport ? {
          url: Vz(DD.url, {
            compression: fp.Base64
          }),
          encodedBody: bz(fs(fs({}, DD), {}, {
            compression: fp.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Zz(DD.url, "compression"),
          encodedBody: bz(fs(fs({}, DD), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let FD;
        try {
          FD = bz(DD)
        } catch (FD) {
          if (fU(DD.compression, gu(DD.url, "compression"))) return ax.error("Failed to gzip request body, sending uncompressed payload", FD), JD();
          throw FD
        }
        return FD && fU(DD.compression, gu(DD.url, "compression")) && !((kD = FD.body) instanceof ArrayBuffer ? SU(new Uint8Array(kD)) : ArrayBuffer.isView(kD) && SU(new Uint8Array(kD.buffer, kD.byteOffset, kD.byteLength))) ? (Cz = !0, JD()) : {
          url: DD.url,
          encodedBody: FD
        };
        var kD
      },
      iz = DD => {
        try {
          return Tz(DD)
        } catch (UD) {
          var JD;
          return ax.error(UD), void(null === (JD = DD.callback) || void 0 === JD || JD.call(DD, {
            statusCode: 0,
            error: UD
          }))
        }
      },
      mz = function() {
        var DD = gF((function*(DD) {
          const JD = yield function(DD) {
            return ZU.apply(this, arguments)
          }(Hu(DD.data), UD.DEBUG, {
            rethrow: !0
          });
          if (!JD) return DD;
          const FD = yield JD.arrayBuffer();
          return fs(fs({}, DD), {}, {
            _encodedBody: {
              contentType: Iz,
              body: FD,
              estimatedSize: FD.byteLength
            }
          })
        }));
        return function(JD) {
          return DD.apply(this, arguments)
        }
      }(),
      Kz = /Failed to fetch|NetworkError|Load failed/i,
      Ez = DD => "TypeError" === (null == DD ? void 0 : DD.name) && Kz.test((null == DD ? void 0 : DD.message) || ""),
      Yz = DD => {
        try {
          const JD = function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof DD || !DD) return;
            const FD = DD.trim(),
              kD = /^\d+\s*,/.test(FD) ? FD.slice(0, FD.indexOf(",")).trim() : FD;
            if (/^\d+$/.test(kD)) {
              const DD = 1e3 * Math.min(Number(kD), 300);
              return DD > 0 ? DD : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(kD)) return;
            const sD = /^\w{3} \w{3} /.test(kD) ? kD + " GMT" : kD,
              UD = Date.parse(sD) - JD;
            return Number.isFinite(UD) && UD > 0 ? Math.min(UD, ds) : void 0
          }(DD());
          return qF(JD) ? void 0 : Math.min(JD, 3e4)
        } catch (DD) {
          return
        }
      },
      Mz = DD => {
        const JD = iz(DD);
        if (!JD) return;
        const FD = new FF;
        qz.set(FD, !0);
        const {
          url: kD,
          encodedBody: sD
        } = JD;
        FD.open(DD.method || "GET", kD, !0);
        const {
          contentType: UD,
          body: xD
        } = null != sD ? sD : {};
        ox(DD.headers, (function(DD, JD) {
          FD.setRequestHeader(JD, DD)
        })), UD && FD.setRequestHeader("Content-Type", UD), DD.timeout && (FD.timeout = DD.timeout), FD.onreadystatechange = () => {
          if (4 === FD.readyState) {
            var JD;
            const kD = {
              statusCode: FD.status,
              text: FD.responseText
            };
            if (200 === FD.status) try {
              kD.json = JSON.parse(FD.responseText)
            } catch (DD) {}
            null === (JD = DD.callback) || void 0 === JD || JD.call(DD, kD, Yz((() => FD.getResponseHeader("Retry-After"))))
          }
        }, FD.send(xD)
      },
      Nz = DD => {
        const JD = iz(DD);
        if (!JD) return;
        const {
          url: FD,
          encodedBody: kD
        } = JD, {
          contentType: sD,
          body: UD,
          estimatedSize: xD
        } = null != kD ? kD : {}, dD = new Headers;
        ox(DD.headers, (function(DD, JD) {
          dD.append(JD, DD)
        })), sD && dD.append("Content-Type", sD);
        let uD = null,
          pD = !1;
        if (kF) {
          const JD = new kF;
          uD = {
            signal: JD.signal,
            timeout: setTimeout((() => {
              pD = !0;
              try {
                JD.abort(ts("AbortError", "PostHog request timed out" + ((FD = DD.timeout) ? ` after ${FD}ms` : "")))
              } catch (DD) {
                jD(DD)
              }
              var FD
            }), DD.timeout)
          }
        }
        let zD = !1;
        const jD = JD => {
          var FD;
          zD || (zD = !0, pD && "AbortError" === (null == JD ? void 0 : JD.name) || Ez(JD) ? ax.warn(JD) : ax.error(JD), null === (FD = DD.callback) || void 0 === FD || FD.call(DD, {
            statusCode: 0,
            error: JD
          }))
        };
        let tD = 0;
        const eD = () => {
          cz -= tD, tD = 0, uD && clearTimeout(uD.timeout)
        };
        try {
          const JD = fs({
              method: (null == DD ? void 0 : DD.method) || "GET",
              headers: dD,
              referrerPolicy: "strict-origin",
              body: UD,
              signal: null == uD ? void 0 : uD.signal
            }, DD.fetchOptions),
            kD = null != xD ? xD : qF(UD) ? 0 : void 0;
          JD.keepalive = "POST" === JD.method && !DD._keepaliveDisabled && !1 !== JD.keepalive && JD.body === UD && !qF(kD) && kD >= 0 && 52428.8 > cz + kD, JD.keepalive && (tD = kD, cz += tD), JF(FD, JD).then((JD => JD.text().then((FD => {
            var kD;
            if (zD) return;
            const sD = {
              statusCode: JD.status,
              text: FD
            };
            if (200 === JD.status) try {
              sD.json = JSON.parse(FD)
            } catch (DD) {
              ax.error(DD)
            }
            zD = !0, eD(), null === (kD = DD.callback) || void 0 === kD || kD.call(DD, sD, Yz((() => JD.headers.get("Retry-After"))))
          })))).catch((DD => {
            eD(), jD(DD)
          })).finally(eD)
        } catch (DD) {
          eD(), jD(DD)
        }
      },
      az = DD => {
        try {
          var JD;
          const {
            url: FD,
            encodedBody: kD
          } = Tz(DD), {
            contentType: sD,
            body: UD,
            estimatedSize: xD
          } = null != kD ? kD : {};
          if (!UD) return;
          const dD = UD instanceof Blob ? UD : new Blob([UD], {
            type: sD
          });
          if (WJ.sendBeacon(FD, dD)) return;
          const uD = LF(DD.data) ? DD.data : null === (JD = DD.data) || void 0 === JD ? void 0 : JD.batch;
          if (LF(uD) && uD.length > 1 && (null != xD ? xD : 0) > 16384) {
            const JD = Math.ceil(uD.length / 2),
              FD = JD => LF(DD.data) ? JD : fs(fs({}, DD.data), {}, {
                batch: JD
              });
            return az(fs(fs({}, DD), {}, {
              data: FD(uD.slice(0, JD))
            })), void az(fs(fs({}, DD), {}, {
              data: FD(uD.slice(JD))
            }))
          }
          ax.warn(`Beacon of ~${null!=xD?xD:0} bytes was rejected by the browser, falling back to ${JF?"fetch":"XHR"}`), JF ? Nz(fs(fs({}, DD), {}, {
            _keepaliveDisabled: !0
          })) : Mz(DD)
        } catch (DD) {
          ax.warn("Beacon send failed", DD)
        }
      },
      Rz = (DD, JD, FD, kD) => {
        const sD = "query" === kD ? "POST" === JD ? "sent_at" : "_" : void 0;
        return Vz(FD === fp.GZipJS ? Zz(DD, "compression") : DD, fs(fs({}, sD ? {
          [sD]: Date.now().toString()
        } : {}), FD === fp.GZipJS ? {} : {
          compression: FD
        }))
      },
      Hz = (() => {
        const DD = [];
        return JF && DD.push({
          transport: "fetch",
          method: Nz
        }), FF && DD.push({
          transport: "XHR",
          method: Mz
        }), (null == WJ ? void 0 : WJ.sendBeacon) && DD.push({
          transport: "sendBeacon",
          method: az
        }), DD
      })();
    let oz = !nz && -1 === (null == UF ? void 0 : UF.indexOf("MSIE")) && -1 === (null == UF ? void 0 : UF.indexOf("Mozilla"));

    function gz(DD, JD, FD) {
      var kD, sD, UD;
      FD && (JD = fs(fs({}, JD), {}, {
        callback: DD => FD(DD)
      })), DD.__loaded ? oz ? DD.__request_queue.push(JD) : DD.rateLimiter.isServerRateLimited(JD.batchKey) ? JD.fireCallbackOnDrop && (null === (sD = JD.callback) || void 0 === sD || sD.call(JD, {
        statusCode: 429
      })) : (JD.transport = JD.transport || DD.config.api_transport, JD.headers = fs(fs({}, DD.config.request_headers), JD.headers), JD.compression = "best-available" === JD.compression ? null !== (kD = DD.compression) && void 0 !== kD ? kD : JD.compressionFallback : JD.compression, (qF(DD.config.disable_beacon) ? DD.config.__preview_disable_beacon : DD.config.disable_beacon) && (JD.disableTransport = ["sendBeacon"]), JD.fetchOptions = JD.fetchOptions || DD.config.fetch_options, ((DD, JD) => {
        var FD, kD, sD;
        const UD = fs(fs({}, DD), {}, {
          callback: null != JD ? JD : JD => {
            var FD;
            return null === (FD = DD.callback) || void 0 === FD ? void 0 : FD.call(DD, JD)
          }
        });
        UD.timeout = UD.timeout || 6e4;
        const xD = null !== (FD = UD.transport) && void 0 !== FD ? FD : "fetch";
        "sendBeacon" === xD && qF(UD.compression) && UD.data && (UD.compression = fp.Base64), "POST" === UD.method && UD.data && ("capture-body" === UD.timestampMode ? UD.data = (DD => {
          var JD, FD;
          const kD = (LF(DD) ? DD : [DD]).map((DD => fs(fs({}, DD), DD.timestamp instanceof Date && !isNaN(DD.timestamp.getTime()) ? {
              timestamp: DD.timestamp.toISOString()
            } : {}))),
            sD = kD[0];
          return {
            api_key: null !== (JD = null == sD || null === (FD = sD.properties) || void 0 === FD ? void 0 : FD.token) && void 0 !== JD ? JD : null == sD ? void 0 : sD.token,
            batch: kD,
            sent_at: (new Date).toISOString()
          }
        })(UD.data) : "body" === UD.timestampMode && (UD.data = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return LF(DD) ? DD.map((DD => fs(fs({}, DD), {}, {
            sent_at: JD
          }))) : fs(fs({}, DD), {}, {
            sent_at: JD
          })
        }(UD.data))), UD.url = Rz(UD.url, UD.method, UD.compression, UD.timestampMode);
        const dD = Hz.filter((DD => !UD.disableTransport || !DD.transport || !UD.disableTransport.includes(DD.transport))),
          uD = null !== (kD = null === (sD = function(DD, JD) {
            for (let FD = 0; DD.length > FD; FD++)
              if (JD(DD[FD])) return DD[FD]
          }(dD, (DD => DD.transport === xD))) || void 0 === sD ? void 0 : sD.method) && void 0 !== kD ? kD : dD[0].method;
        if (!uD) throw new Error("No available transport method");
        const pD = DD => {
          try {
            uD(DD)
          } catch (DD) {
            var JD;
            Ez(DD) ? ax.warn(DD) : ax.error(DD), null === (JD = UD.callback) || void 0 === JD || JD.call(UD, {
              statusCode: 0,
              error: DD
            })
          }
        };
        "sendBeacon" !== xD && !UD.preferSyncCompression && UD.data && UD.compression === fp.GZipJS && sF && "undefined" != typeof Promise && !Cz ? mz(UD).then((DD => {
          pD(DD)
        })).catch((JD => {
          if (nU(JD)) return Cz = !0, void pD(fs(fs({}, UD), {}, {
            compression: void 0,
            url: Rz(DD.url, DD.method, void 0, DD.timestampMode)
          }));
          (DD => {
            if (!DD || "object" != typeof DD) return !1;
            const JD = "name" in DD ? String(DD.name) : "";
            return nU(DD) || JD === LU
          })(JD) && (Cz = !0), pD(UD)
        })) : pD(UD)
      })(JD, ((kD, sD) => {
        var UD, xD, dD;
        DD.rateLimiter.checkForLimiting(kD), 400 > kD.statusCode || null === (UD = (xD = DD.config).on_request_error) || void 0 === UD || UD.call(xD, kD), FD ? FD(kD, sD) : null === (dD = JD.callback) || void 0 === dD || dD.call(JD, kD)
      }))) : JD.fireCallbackOnDrop && (null === (UD = JD.callback) || void 0 === UD || UD.call(JD, {
        statusCode: 0
      }))
    }
    var vz = class {
      constructor(DD, JD) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = OF((null == JD ? void 0 : JD.flush_interval_ms) || 3e3, 250, 5e3, ax.createLogger("flush interval"), 3e3), this._sendRequest = DD
      }
      enqueue(DD) {
        this._queue.push(DD), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const DD = this._queue.length > 0 ? this._formatQueue() : {},
          JD = Object.values(DD);
        [...JD.filter((DD => 0 === DD.url.indexOf("/e"))), ...JD.filter((DD => 0 !== DD.url.indexOf("/e")))].map((DD => {
          this._sendRequestSafely(fs(fs({}, DD), {}, {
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
          const DD = this._formatQueue();
          for (const JD in DD) this._sendRequestSafely(DD[JD])
        }
      }
      _sendRequestSafely(DD, JD) {
        try {
          this._sendRequest(DD, JD)
        } catch (DD) {
          ax.error(DD)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const DD = {},
          JD = {};
        ox(this._queue, (FD => {
          var kD;
          const sD = FD,
            UD = ((sD ? sD.batchKey : null) || sD.url) + (sD.batchGroup ? `:${sD.batchGroup}` : "");
          qF(DD[UD]) && (DD[UD] = fs(fs({}, sD), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), JD[UD] = []), null === (kD = DD[UD].data) || void 0 === kD || kD.push(sD.data), sD.callback && JD[UD].push(sD.callback)
        }));
        for (const FD in JD) {
          const kD = JD[FD];
          kD.length && (DD[FD].callback = DD => {
            for (const JD of kD) JD(DD)
          })
        }
        return this._queue = [], DD
      }
    };
    const Pz = ["retriesPerformedSoFar"];
    var lz = class {
        constructor(DD) {
          this._instance = DD, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!qF(XJ) && "onLine" in XJ.navigator) {
            if (this._areWeOnline = XJ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, wx(XJ, "online", this._onlineListener), wx(XJ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(DD, JD) {
          let {
            retriesPerformedSoFar: FD
          } = DD, kD = VU(DD, Pz);
          bF(FD) && (kD.url = Vz(kD.url, {
            retry_count: FD
          })), gz(this._instance, JD ? fs(fs({}, kD), {}, {
            transport: JD
          }) : kD, ((DD, JD) => {
            var sD;
            if (200 !== DD.statusCode && (400 > DD.statusCode || DD.statusCode >= 500)) {
              if ((0 === DD.statusCode ? 3 : 10) > (null != FD ? FD : 0)) return void this._enqueue(fs({
                retriesPerformedSoFar: FD
              }, kD), JD);
              0 === DD.statusCode && ax.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=FD?FD:0} retries.`)
            }
            null === (sD = kD.callback) || void 0 === sD || sD.call(kD, DD)
          }))
        }
        _enqueue(DD, JD) {
          const FD = DD.retriesPerformedSoFar || 0;
          DD.retriesPerformedSoFar = FD + 1;
          const kD = Math.max(function(DD) {
              const JD = 3e3 * Math.pow(2, DD),
                FD = JD / 2,
                kD = Math.min(18e5, JD),
                sD = (Math.random() - .5) * (kD - FD);
              return Math.ceil(kD + sD)
            }(FD), null != JD ? JD : 0),
            sD = Date.now() + kD;
          this._queue.push({
            retryAt: sD,
            requestOptions: DD
          });
          let UD = `Enqueued failed request for retry in ${kD}`;
          navigator.onLine || (UD += " (Browser is offline)"), ax.warn(UD), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const DD = Date.now(),
            JD = [],
            FD = this._queue.filter((FD => DD > FD.retryAt || (JD.push(FD), !1)));
          if (this._queue = JD, FD.length > 0)
            for (const {
                requestOptions: kD
              }
              of FD) this.retriableRequest(kD)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, qF(XJ) || (this._onlineListener && (XJ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (XJ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: DD
            }
            of this._queue) try {
            this._instance._send_request(fs(fs({}, DD), {}, {
              callback: LF(DD.data) ? void 0 : DD.callback,
              transport: "sendBeacon"
            }))
          } catch (kD) {
            ax.error(kD)
          }
          this._queue = []
        }
      },
      Oz = class {
        constructor(DD) {
          this._instance = DD, this._updateScrollData = () => {
            var DD, JD, FD, kD;
            this._context || (this._context = {});
            const sD = this.scrollElement(),
              UD = this.scrollY(),
              xD = sD ? Math.max(0, sD.scrollHeight - sD.clientHeight) : 0,
              dD = UD + ((null == sD ? void 0 : sD.clientHeight) || 0),
              uD = (null == sD ? void 0 : sD.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(UD), this._context.maxScrollY = Math.max(UD, null !== (DD = this._context.maxScrollY) && void 0 !== DD ? DD : 0), this._context.maxScrollHeight = Math.max(xD, null !== (JD = this._context.maxScrollHeight) && void 0 !== JD ? JD : 0), this._context.lastContentY = dD, this._context.maxContentY = Math.max(dD, null !== (FD = this._context.maxContentY) && void 0 !== FD ? FD : 0), this._context.maxContentHeight = Math.max(uD, null !== (kD = this._context.maxContentHeight) && void 0 !== kD ? kD : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const DD = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), DD
        }
        startMeasuringScrollPosition() {
          wx(XJ, "scroll", this._updateScrollData, {
            capture: !0
          }), wx(XJ, "scrollend", this._updateScrollData, {
            capture: !0
          }), wx(XJ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var DD;
          if (!this._scrollRoot) return null == XJ || null === (DD = XJ.document) || void 0 === DD ? void 0 : DD.documentElement;
          {
            const DD = LF(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const FD of DD) {
              var JD;
              const DD = null == XJ || null === (JD = XJ.document) || void 0 === JD ? void 0 : JD.querySelector(FD);
              if (DD) return DD
            }
          }
        }
        _scrollPosition(DD) {
          var JD, FD;
          const kD = "y" === DD ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const DD = this.scrollElement();
            return DD && DD[kD] || 0
          }
          return XJ ? "y" === DD ? XJ.scrollY || XJ.pageYOffset || (null === (JD = XJ.document) || void 0 === JD || null === (JD = JD.documentElement) || void 0 === JD ? void 0 : JD.scrollTop) || 0 : XJ.scrollX || XJ.pageXOffset || (null === (FD = XJ.document) || void 0 === FD || null === (FD = FD.documentElement) || void 0 === FD ? void 0 : FD.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Qz = DD => sp(null == DD ? void 0 : DD.config.mask_personal_data_properties, null == DD ? void 0 : DD.config.custom_personal_data_properties, null == DD ? void 0 : DD.config.disable_capture_url_hashes);
    var Xz = class {
        constructor(DD, JD, FD, kD) {
          this._onSessionIdCallback = DD => {
            const JD = this._getStored();
            if (JD && JD.sessionId === DD) return;
            const FD = {
              sessionId: DD,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [LJ]: FD
            })
          }, this._instance = DD, this._sessionIdManager = JD, this._persistence = FD, this._sessionSourceParamGenerator = kD || Qz, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[LJ]
        }
        getSetOnceProps() {
          var DD;
          const JD = null === (DD = this._getStored()) || void 0 === DD ? void 0 : DD.props;
          return JD ? "r" in JD ? Up(JD, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: JD.referringDomain,
            $pathname: JD.initialPathName,
            utm_source: JD.utm_source,
            utm_campaign: JD.utm_campaign,
            utm_medium: JD.utm_medium,
            utm_content: JD.utm_content,
            utm_term: JD.utm_term
          } : {}
        }
        getSessionProps() {
          const DD = {};
          return ox(lx(this.getSetOnceProps()), ((JD, FD) => {
            "$current_url" === FD && (FD = "url"), DD[`$session_entry_${yF(FD)}`] = JD
          })), DD
        }
      },
      wz = class {
        on(DD, JD) {
          return this._events[DD] || (this._events[DD] = []), this._events[DD].push(JD), () => {
            this._events[DD] = this._events[DD].filter((DD => DD !== JD))
          }
        }
        emit(DD, JD) {
          for (const FD of this._events[DD] || []) FD(JD);
          for (const FD of this._events["*"] || []) FD(DD, JD)
        }
        constructor() {
          this._events = {}
        }
      };
    const Wz = Rx("[SessionId]"),
      Az = 864e5;
    var Dj = class {
      on(DD, JD) {
        return this._eventEmitter.on(DD, JD)
      }
      constructor(DD, JD, FD) {
        var kD;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new wz, this._sessionHasBeenIdleTooLong = (DD, JD) => !(!bF(DD) || !bF(JD)) && Math.abs(DD - JD) > this.sessionTimeoutMs, !DD.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === DD.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = DD.config, this._persistence = DD.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = JD || Ud, this._windowIdGenerator = FD || Ud;
        const sD = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * OF(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Wz.createLogger("session_idle_timeout_seconds"), 1800), DD.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + sD + "_window_id", this._primary_window_exists_storage_key = "ph_" + sD + "_primary_window_exists", this._canUseSessionStorage()) {
          const DD = Cd._parse(this._window_id_storage_key),
            JD = Cd._parse(this._primary_window_exists_storage_key);
          DD && !JD ? this._windowId = DD : Cd._remove(this._window_id_storage_key), Cd._set(this._primary_window_exists_storage_key, !0)
        }(null === (kD = this._config.bootstrap) || void 0 === kD ? void 0 : kD.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(DD) {
        return qF(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(DD), this._sessionId && DD(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((JD => JD !== DD))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Cd._is_supported()
      }
      _setWindowId(DD) {
        DD !== this._windowId && (this._windowId = DD, this._canUseSessionStorage() && Cd._set(this._window_id_storage_key, DD))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Cd._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(DD) {
        const JD = this._lastPersistedActivityTimestamp;
        return !CF(JD) && !CF(DD) && 5e3 > Math.abs(DD - JD)
      }
      _setSessionId(DD, JD, FD) {
        const kD = JD !== this._sessionActivityTimestamp,
          sD = !(DD !== this._sessionId || FD !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = FD, this._sessionActivityTimestamp = JD, this._sessionId = DD, sD && !kD || sD && this._isActivityChangeBelowGranularity(JD) || (this._lastPersistedActivityTimestamp = JD, this._persistence.register({
          [WD]: [JD, DD, FD]
        }))
      }
      _useCrossTabRefreshHardening() {
        var DD;
        const JD = null === (DD = this._config) || void 0 === DD ? void 0 : DD.persistence_save_debounce_ms;
        return bF(JD) && JD > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(WD) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var DD;
        if (CF(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, JD, FD] = this._getSessionId();
        JD === this._sessionId && FD === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [WD]: [this._sessionActivityTimestamp, null !== (DD = this._sessionId) && void 0 !== DD ? DD : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [DD] = this._getSessionId(), JD = bF(DD) ? DD : 0, FD = bF(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(JD, FD)
      }
      _isSessionIdleAfterCrossTabRefresh(DD) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(DD, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const DD = this._persistence.props[WD];
        return LF(DD) && 2 === DD.length && DD.push(DD[0]), DD || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const FD = (DD => {
              const JD = DD.replace(/-/g, "");
              if (32 !== JD.length) throw new Error("Not a valid UUID");
              if ("7" !== JD[12]) throw new Error("Not a UUIDv7");
              return parseInt(JD.substring(0, 12), 16)
            })(DD);
            return FD > JD + 6e4 ? void Wz.error("Bootstrap sessionID cannot be in the future") : FD
          } catch (DD) {
            return void Wz.error("Invalid sessionID in bootstrap", DD)
          }
        }(DD);
        return !qF(FD) && (JD ? this._pendingBootstrapSession = {
          sessionId: DD,
          sessionStartTimestamp: FD
        } : this._setSessionId(DD, (new Date).getTime(), FD), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && XJ && (XJ.removeEventListener(vJ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Cd._remove(this._primary_window_exists_storage_key)
        }, wx(XJ, vJ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const kD = JD || (new Date).getTime(),
          sD = this._sessionId;
        if (FD) this._lastCookieSyncTimestamp = kD;
        else if (CF(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > kD || kD - this._lastCookieSyncTimestamp >= 1e3) {
          var UD, xD;
          null === (UD = (xD = this._persistence).syncCookieProperties) || void 0 === UD || UD.call(xD), this._lastCookieSyncTimestamp = kD
        }
        let [, dD, uD] = this._getSessionId();
        const pD = !qF(sD) && dD !== sD,
          zD = this._freshestActivityTimestamp();
        let jD = this._getWindowId();
        const tD = this._pendingBootstrapSession,
          eD = !!tD && (tD.sessionStartTimestamp > kD + 6e4 || kD - tD.sessionStartTimestamp > Az),
          yD = tD ? eD : bF(uD) && Math.abs(kD - uD) > Az;
        let hD = !1,
          rD = pD,
          GD = !dD || !!tD;
        const BD = dD;
        let LD = !GD && !DD && this._sessionHasBeenIdleTooLong(kD, zD);
        if (LD && (LD = this._isSessionIdleAfterCrossTabRefresh(kD), LD || Wz.info("cross-tab refresh kept the session alive", {
            sessionId: dD
          }), [, dD, uD] = this._getSessionId(), LD || (GD = !dD || !!tD)), GD || LD || yD) {
          rD = !1;
          const DD = tD && !eD;
          dD = DD ? tD.sessionId : this._sessionIdGenerator(), jD = this._windowIdGenerator(), Wz.info("new session ID assigned", {
            sessionId: dD,
            windowId: jD,
            bootstrapped: !!DD,
            changeReason: {
              noSessionId: GD,
              activityTimeout: LD,
              sessionPastMaximumLength: yD
            }
          }), uD = DD ? tD.sessionStartTimestamp : kD, this._pendingBootstrapSession = void 0, hD = !0
        } else jD || (jD = this._windowIdGenerator(), hD = !0), rD = rD || dD !== BD, rD && (Wz.info("adopted cross-tab session id", {
          sessionId: dD,
          windowId: jD
        }), hD = !0);
        const SD = bF(zD) && DD && !yD ? zD : kD,
          fD = bF(uD) ? uD : (new Date).getTime();
        this._setWindowId(jD), this._setSessionId(dD, SD, fD), DD || this._resetIdleTimer();
        const nD = {
          noSessionId: GD,
          activityTimeout: LD,
          sessionPastMaximumLength: yD,
          crossTabAdoption: rD
        };
        return hD && this._sessionIdChangedHandlers.forEach((DD => DD(dD, jD, nD))), {
          sessionId: dD,
          windowId: jD,
          sessionStartTimestamp: fD,
          changeReason: hD ? nD : void 0,
          lastActivityTimestamp: zD
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const DD = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: DD
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Jj = function(DD, JD) {
      if (!DD) return !1;
      const FD = DD.userAgent;
      if (FD && lF(FD, JD)) return !0;
      try {
        const FD = null == DD ? void 0 : DD.userAgentData;
        if ((null == FD ? void 0 : FD.brands) && FD.brands.some((DD => lF(null == DD ? void 0 : DD.brand, JD)))) return !0
      } catch (DD) {}
      return !!DD.webdriver
    };

    function Fj() {
      return (Fj = gF((function*() {
        const DD = null == WJ ? void 0 : WJ.userAgentData;
        if (null == DD ? void 0 : DD.getHighEntropyValues) try {
          const JD = yield DD.getHighEntropyValues(["model"]), FD = null == JD ? void 0 : JD.model;
          return IF(FD) && FD.length > 0 ? FD : void 0
        } catch (DD) {
          return void ax.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", DD)
        }
      }))).apply(this, arguments)
    }

    function kj(DD, JD) {
      let FD = `$survey_${JD}/${DD.id}`;
      return DD.current_iteration && DD.current_iteration > 0 && (FD = `$survey_${JD}/${DD.id}/${DD.current_iteration}`), FD
    }

    function sj(DD) {
      var JD;
      return !!(null === (JD = DD.conditions) || void 0 === JD || null === (JD = JD.events) || void 0 === JD || null === (JD = JD.values) || void 0 === JD ? void 0 : JD.length)
    }
    const Uj = (DD, JD) => {
        if (!(DD => {
            try {
              new RegExp(DD)
            } catch (DD) {
              return !1
            }
            return !0
          })(JD)) return !1;
        try {
          return new RegExp(JD).test(DD)
        } catch (DD) {
          return !1
        }
      },
      xj = DD => DD.toLowerCase(),
      dj = {
        exact: (DD, JD) => JD.some((JD => DD.some((DD => JD === DD)))),
        is_not: (DD, JD) => JD.every((JD => DD.every((DD => JD !== DD)))),
        regex: (DD, JD) => JD.some((JD => DD.some((DD => Uj(JD, DD))))),
        not_regex: (DD, JD) => JD.every((JD => DD.every((DD => !Uj(JD, DD))))),
        icontains: (DD, JD) => JD.map(xj).some((JD => DD.map(xj).some((DD => JD.includes(DD))))),
        not_icontains: (DD, JD) => JD.map(xj).every((JD => DD.map(xj).every((DD => !JD.includes(DD))))),
        gt: (DD, JD) => JD.some((JD => {
          const FD = parseFloat(JD);
          return !isNaN(FD) && DD.some((DD => FD > parseFloat(DD)))
        })),
        lt: (DD, JD) => JD.some((JD => {
          const FD = parseFloat(JD);
          return !isNaN(FD) && DD.some((DD => FD < parseFloat(DD)))
        }))
      };

    function uj(DD, JD) {
      return !DD || Object.entries(DD).every((DD => {
        let [FD, kD] = DD;
        const sD = null == JD ? void 0 : JD[FD];
        if (null == sD) return !1;
        const UD = dj[kD.operator];
        return !!UD && UD(kD.values.map(String), [String(sD)])
      }))
    }

    function pj(DD, JD, FD) {
      return Hu({
        distinct_id: DD,
        userPropertiesToSet: JD,
        userPropertiesToSetOnce: FD
      })
    }
    const zj = "custom",
      jj = "i.posthog.com",
      tj = /^\/static\//,
      ej = ["/s/", "/e/", "/i/"];
    var yj = class {
      constructor(DD) {
        this._regionCache = {}, this.instance = DD
      }
      get apiHost() {
        const DD = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === DD ? "https://us.i.posthog.com" : DD
      }
      get flagsApiHost() {
        const DD = this.instance.config.flags_api_host;
        return DD ? DD.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var DD;
        let JD = null === (DD = this.instance.config.ui_host) || void 0 === DD ? void 0 : DD.replace(/\/$/, "");
        return JD || (JD = this.apiHost.replace(`.${jj}`, ".posthog.com")), "https://app.posthog.com" === JD ? "https://us.posthog.com" : JD
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : zj), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(DD) {
        if (!tj.test(DD)) return;
        const JD = this.instance.config.asset_host;
        return "string" == typeof JD && JD.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(DD) {
        const JD = ou(DD);
        return JD ? JD.protocol + "//" + JD.host + JD.pathname : void 0
      }
      _prepareEndpoint(DD, JD, FD) {
        if ("ui" === DD) return FD;
        let kD = FD;
        const sD = this.instance.config.rewriteRequestPath;
        if (sD) {
          var UD;
          const DD = (null === (UD = ou(FD)) || void 0 === UD ? void 0 : UD.href) || FD;
          kD = sD(new URL(DD)).toString()
        }
        if (sD && "api" === DD && ej.some((DD => 0 === JD.indexOf(DD)))) {
          const DD = this._urlKey(kD);
          if (DD) {
            const JD = this.apiHost;
            let FD = this._ingestionEndpoints;
            (null == FD ? void 0 : FD.apiHost) === JD && FD.rewriteRequestPath === sD || (FD = {
              apiHost: JD,
              rewriteRequestPath: sD,
              urls: new Set
            }, this._ingestionEndpoints = FD), FD.urls.add(DD)
          }
        }
        return kD
      }
      isIngestionEndpoint(DD) {
        const JD = this._ingestionEndpoints,
          FD = this._urlKey(DD);
        return (null == JD ? void 0 : JD.apiHost) === this.apiHost && JD.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!FD && JD.urls.has(FD)
      }
      endpointFor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (JD && (JD = "/" === JD[0] ? JD : `/${JD}`), "ui" === DD) return this._prepareEndpoint(DD, JD, this.uiHost + JD);
        if ("flags" === DD) return this._prepareEndpoint(DD, JD, this.flagsApiHost + JD);
        if ("assets" === DD) {
          const FD = this._staticAssetHostOverride(JD);
          if (FD) return this._prepareEndpoint(DD, JD, `${FD}${JD}`)
        }
        if (this.region === zj) return this._prepareEndpoint(DD, JD, this.apiHost + JD);
        const FD = jj + JD;
        switch (DD) {
          case "assets":
            return this._prepareEndpoint(DD, JD, `https://${this.region}-assets.${FD}`);
          case "api":
            return this._prepareEndpoint(DD, JD, `https://${this.region}.${FD}`)
        }
      }
    };
    const hj = Rx("[Surveys]"),
      rj = DD => {
        try {
          const JD = (DD => ((DD, JD) => `seenSurvey_${function(DD){return DD.current_iteration&&DD.current_iteration>0?`${DD.id}_${DD.current_iteration}`:DD.id}(JD)}`)(0, DD))(DD);
          if (localStorage.getItem(JD)) return;
          localStorage.setItem(JD, "true")
        } catch (DD) {
          hj.error("Failed to persist survey seen state", DD)
        }
      },
      Gj = [Ip, Cp, cp],
      Bj = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Kp
      },
      Lj = Rx("[PostHog ExternalIntegrations]"),
      Sj = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var fj = class {
      constructor(DD) {
        this._instance = DD
      }
      _loadScript(DD, JD) {
        var FD, kD;
        null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (kD = FD.loadExternalDependency) || void 0 === kD || kD.call(FD, this._instance, DD, (DD => {
          if (DD) return Lj.error("failed to load script", DD);
          JD()
        }))
      }
      startIfEnabledOrStop() {
        var DD;
        for (const [sD, UD] of Object.entries(null !== (DD = this._instance.config.integrations) && void 0 !== DD ? DD : {})) {
          var JD, FD, kD;
          UD && !(null === (JD = dF.__PosthogExtensions__) || void 0 === JD || null === (JD = JD.integrations) || void 0 === JD ? void 0 : JD[sD]) && this._loadScript(Sj[sD], (() => {
            var DD;
            null === (DD = dF.__PosthogExtensions__) || void 0 === DD || null === (DD = DD.integrations) || void 0 === DD || null === (DD = DD[sD]) || void 0 === DD || DD.start(this._instance)
          })), !UD && (null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (FD = FD.integrations) || void 0 === FD ? void 0 : FD[sD]) && (null === (kD = dF.__PosthogExtensions__) || void 0 === kD || null === (kD = kD.integrations) || void 0 === kD || null === (kD = kD[sD]) || void 0 === kD || kD.stop())
        }
      }
    };
    const nj = "autocapture",
      qj = "featureFlags",
      Ij = "logs",
      cj = "surveys";
    var Cj = class {
        constructor(DD) {
          this._instance = DD
        }
        initialize() {}
        get(DD) {
          const JD = this._instance.persistence;
          if ("string" == typeof DD) return null == JD ? void 0 : JD.get_property(DD);
          const FD = {};
          for (const kD of DD) {
            const DD = null == JD ? void 0 : JD.get_property(kD);
            qF(DD) || (FD[kD] = DD)
          }
          return FD
        }
        set(DD, JD) {
          var FD;
          null === (FD = this._instance.persistence) || void 0 === FD || FD.register("string" == typeof DD ? {
            [DD]: JD
          } : DD)
        }
        remove(DD) {
          var JD;
          null === (JD = this._instance.persistence) || void 0 === JD || JD.unregister(DD)
        }
      },
      Zj = class {
        constructor(DD) {
          this.instance = DD, this._logger = ax, this.kv = new Cj(DD), this.onEvent = DD => Yp(this.instance._addCaptureHook(((JD, FD) => {
            if (FD) try {
              DD({
                event: JD,
                properties: FD.properties
              })
            } catch (DD) {
              this._logger.error("Browser extension event listener failed", DD)
            }
          }))), this.onRemoteConfig = DD => {
            const JD = JD => {
                try {
                  DD(JD)
                } catch (DD) {
                  this._logger.error("Browser extension remote config listener failed", DD)
                }
              },
              FD = this.instance._internalEventEmitter.on("extensionsRemoteConfig", JD);
            return this.instance._lastRemoteConfig && JD(this.instance._lastRemoteConfig), Yp(FD)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var DD;
          return null !== (DD = this.instance.get_property("$device_id")) && void 0 !== DD ? DD : this.distinctId
        }
        get deviceId() {
          const DD = this.instance.get_property(ID);
          return "string" == typeof DD ? DD : void 0
        }
        get library() {
          return {
            name: UD.LIB_NAME,
            version: UD.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var DD, JD;
          return null !== (DD = null === (JD = this.instance.persistence) || void 0 === JD ? void 0 : JD.get_initial_props()) && void 0 !== DD ? DD : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var DD, JD, FD, kD, sD;
            const UD = null === (DD = this.instance.sessionManager) || void 0 === DD ? void 0 : DD.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (JD = null == UD ? void 0 : UD.sessionId) && void 0 !== JD ? JD : "",
              windowId: null !== (FD = null == UD ? void 0 : UD.windowId) && void 0 !== FD ? FD : "",
              sessionStartTimestamp: null !== (kD = null == UD ? void 0 : UD.sessionStartTimestamp) && void 0 !== kD ? kD : 0,
              lastActivityTimestamp: null !== (sD = null == UD ? void 0 : UD.lastActivityTimestamp) && void 0 !== sD ? sD : 0
            }
          } catch (DD) {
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
          return SF(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(DD) {
          let JD;
          switch (DD) {
            case qj:
            case "featureFlagsCommon":
              JD = this.instance.featureFlags;
              break;
            case Ij:
              JD = this.instance.logs;
              break;
            case cj:
              JD = this.instance.surveys;
              break;
            case nj:
              JD = this.instance.autocapture
          }
          return JD
        }
        capture(DD, JD, FD) {
          FD ? this.instance.capture(DD, JD, {
            timestamp: FD.timestamp,
            uuid: FD.uuid,
            $set: FD.set,
            $set_once: FD.setOnce
          }) : this.instance.capture(DD, JD)
        }
        registerDynamicEventProperties(DD) {
          return Yp(this.instance._registerExtensionEventProperties(DD))
        }
        sendRequest(DD) {
          var JD = this;
          return gF((function*(DD) {
            let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var kD;
            const sD = null !== (kD = FD.target) && void 0 !== kD ? kD : "api",
              UD = JD.instance.requestRouter.endpointFor(sD, DD),
              xD = "api" === sD && "/i/v1/logs" === DD,
              dD = {
                method: FD.method,
                url: FD.query ? Vz(UD, FD.query) : UD,
                data: FD.body,
                headers: FD.headers,
                timeout: FD.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: FD.transport,
                compression: FD.compression,
                compressionFallback: "flags" === FD.target && "best-available" === FD.compression ? pF.Base64 : void 0,
                timestampMode: FD.sentAt
              };
            return xD && (dD.batchKey = "logs"), "sendBeacon" === FD.transport ? (JD.instance._send_request(dD), {
              statusCode: 202
            }) : new Promise((DD => {
              dD.callback = DD, JD.instance._send_request(dD)
            }))
          })).apply(this, arguments)
        }
      };
    const Vj = {};
    let bj = 0;
    const Tj = () => {},
      ij = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      mj = "Surveys module not available",
      Kj = "sanitize_properties is deprecated. Use before_send instead",
      Ej = "Invalid value for property_denylist config: ",
      Yj = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Mj = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Nj = DD => "$" === DD.charAt(0) && !tF(Mj, DD),
      aj = /^[A-Za-z0-9_-]{1,400}$/,
      Rj = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Hj = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      oj = ["token", "distinct_id", CJ],
      gj = "posthog",
      vj = DD => {
        const JD = {};
        return DD && "unset" !== DD ? ("2025-11-30" > DD || (JD.strictMinimumDuration = !0), "2026-05-30" > DD || (JD.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > DD || (JD.streamNetworkBody = !0), "2026-08-30" > DD || (JD.captureJsonLd = !0), JD) : JD
      },
      Pj = DD => {
        var JD;
        return fs({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Xx(null == AJ ? void 0 : AJ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Tj,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != DD ? DD : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: DF && IF(null == DF ? void 0 : DF.search) && -1 !== DF.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == XJ || null === (JD = XJ.location) || void 0 === JD ? void 0 : JD.protocol),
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
          on_request_error(DD) {
            ax.error("Bad HTTP status: " + DD.statusCode + " " + DD.text)
          },
          get_device_id: DD => DD,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: gJ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Tj
        }, (DD => ({
          rageclick: DD && DD >= "2026-05-30" ? {
            content_ignorelist: Xd,
            ignore_text_selection: !0
          } : !DD || "2025-11-30" > DD || {
            content_ignorelist: !0
          },
          capture_pageview: !DD || "2025-05-24" > DD || "history_change",
          session_recording: vj(DD),
          external_scripts_inject_target: DD && DD >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: DD && DD >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: DD && DD >= "2026-05-30" ? 250 : 0,
          split_storage: !(!DD || "2026-05-30" > DD),
          detect_google_search_app: !(!DD || "2026-05-30" > DD),
          disable_capture_url_hashes: !(!DD || "2026-06-25" > DD),
          cookieWinsOnConflict: !(!DD || "unset" === DD || "2026-08-29" > DD)
        }))(DD))
      },
      lj = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Oj = DD => {
        const JD = {};
        for (const [sD, UD] of lj) qF(DD[sD]) || (JD[UD] = DD[sD]);
        const FD = gx({}, JD, DD),
          kD = DD.__preview_external_dependency_versioned_paths;
        return qF(kD) || (qF(DD.strict_script_versioning) && (FD.strict_script_versioning = !!kD), IF(kD) && qF(DD.asset_host) && (FD.asset_host = kD)), LF(DD.property_blacklist) && (qF(DD.property_denylist) ? FD.property_denylist = DD.property_blacklist : LF(DD.property_denylist) ? FD.property_denylist = [...DD.property_blacklist, ...DD.property_denylist] : ax.error(Ej + DD.property_denylist)), FD
      };
    var Qj = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(DD) {
          ax.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = DD
        }
      },
      Xj = class DD {
        _removeExtension(DD) {
          if (!DD) return;
          const JD = this._extensions.indexOf(DD); - 1 !== JD && this._extensions.splice(JD, 1)
        }
        _replaceExtension(DD, JD) {
          var FD;
          return this._removeExtension(DD), this._extensions.push(JD), null === (FD = JD.initialize) || void 0 === FD || FD.call(JD), JD
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const DD = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!DD && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let JD, FD, kD;
          DD ? (JD = `persistence is set to '${this.config.persistence}'`, FD = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", kD = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (JD = "persistence is disabled (disable_persistence is true)", FD = "on every page load", kD = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${JD} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${FD}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${kD}`)
        }
        _syncCookielessIdentity() {
          const DD = this.persistence;
          if (!DD || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || DD.load(!0);
          const JD = this.get_distinct_id();
          if (!JD || "$posthog_cookieless" === JD) {
            const JD = this.config.get_device_id(Ud());
            this.register({
              distinct_id: JD,
              $device_id: JD
            }), DD.set_property(BJ, HJ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var DD, JD;
          return null !== (DD = null === (JD = this.featureFlags) || void 0 === JD ? void 0 : JD.hasLoadedFlags) && void 0 !== DD && DD
        }
        get flagsEndpointWasHit() {
          var DD, JD;
          return null !== (DD = null === (JD = this.featureFlags) || void 0 === JD ? void 0 : JD.hasLoadedFlags) && void 0 !== DD && DD
        }
        constructor() {
          var JD;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Qj, this._personProcessingSetOncePropertiesSent = !1, this.version = UD.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new wz, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Pj(), this.SentryIntegration = Tu, this.sentryIntegration = DD => function(DD, JD) {
            const FD = bu(DD, JD);
            return {
              name: Vu,
              processEvent: DD => FD(DD)
            }
          }(this, DD), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Oz(this), this.pageViewManager = new iu(this), this.rateLimiter = new Hp(this), this.requestRouter = new yj(this), this.consent = new Zd(this), this.externalIntegrations = new fj(this);
          const FD = null !== (JD = DD.__defaultExtensionClasses) && void 0 !== JD ? JD : {};
          this.featureFlags = FD.featureFlags && new FD.featureFlags(this), this.toolbar = FD.toolbar && new FD.toolbar(this), this.surveys = FD.surveys && new FD.surveys(this), this.conversations = FD.conversations && new FD.conversations(this), this.logs = FD.logs && new FD.logs(this), this.metrics = FD.metrics && new FD.metrics(this), this.experiments = FD.experiments && new FD.experiments(this), this.exceptions = FD.exceptions && new FD.exceptions(this), this.people = {
            set: (DD, JD, FD) => {
              const kD = IF(DD) ? {
                [DD]: JD
              } : DD;
              this.setPersonProperties(kD), null == FD || FD({})
            },
            set_once: (DD, JD, FD) => {
              const kD = IF(DD) ? {
                [DD]: JD
              } : DD;
              this.setPersonProperties(void 0, kD), null == FD || FD({})
            }
          }, this.on("eventCaptured", (DD => ax.info(`send "${null==DD?void 0:DD.event}"`, DD)))
        }
        init(JD, FD, kD) {
          if (kD && kD !== gj) {
            var sD;
            const UD = null !== (sD = Vj[kD]) && void 0 !== sD ? sD : new DD;
            return UD._init(JD, FD, kD), Vj[kD] = UD, Vj[gj][kD] = UD, UD
          }
          return this._init(JD, FD, kD)
        }
        _init(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FD = arguments.length > 2 ? arguments[2] : void 0;
          var kD, sD, xD;
          const dD = IF(DD) ? DD.trim() : "";
          if (!dD) return ax.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var uD;
          if (this.__loaded) return dD !== (null === (uD = this.config) || void 0 === uD ? void 0 : uD.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${dD}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Pj(JD.defaults), JD.debug = this._checkLocalStorageForDebug(JD.debug), this._originalUserConfig = JD, this._triggered_notifs = [], JD.person_profiles ? this._initialPersonProfilesConfig = JD.person_profiles : JD.process_person && (this._initialPersonProfilesConfig = JD.process_person);
          const pD = Pj(JD.defaults),
            zD = Oj(JD),
            jD = gx({}, pD, zD, {
              name: FD,
              token: dD
            });
          fF(pD.rageclick) && fF(zD.rageclick) && (jD.rageclick = gx({}, pD.rageclick, zD.rageclick)), fF(pD.session_recording) && fF(zD.session_recording) && (jD.session_recording = gx({}, pD.session_recording, zD.session_recording)), this.set_config(jD), this.config.on_xhr_error && ax.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = JD.disable_compression ? void 0 : fp.GZipJS;
          const tD = this._is_persistence_disabled(),
            eD = !this._inCookielessMode();
          if (this.persistence = new Sp(this.config, tD, !0, eD), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Sp(fs(fs({}, this.config), {}, {
              persistence: "sessionStorage"
            }), tD, !1, eD), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !tD && Cd._is_supported()) {
            const DD = Cd._parse(this._sessionRegisteredPropertiesStorageKey);
            LF(DD) && DD.forEach((DD => {
              IF(DD) && this._sessionRegisteredPropKeys.add(DD)
            }))
          } else Cd._remove(this._sessionRegisteredPropertiesStorageKey);
          const yD = fs({}, this.persistence.props),
            hD = fs({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new vz(((DD, JD) => this._send_retriable_request(DD, JD)), this.config.request_queue_config), this._retryQueue = new lz(this), this.__request_queue = [];
          const rD = this._inCookielessMode();
          rD || (this.sessionManager = new Dj(this), this.sessionPropsManager = new Xz(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((DD, JD, FD) => {
            ((null == FD ? void 0 : FD.activityTimeout) || (null == FD ? void 0 : FD.sessionPastMaximumLength) || (null == FD ? void 0 : FD.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (ax.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(rD)
          }), 0)) : (ax.info("Initializing extensions synchronously"), this._initExtensions(rD)), UD.DEBUG = UD.DEBUG || this.config.debug, UD.DEBUG && ax.info("Starting in debug mode", {
            this: this,
            config: JD,
            thisC: fs({}, this.config),
            p: yD,
            s: hD
          }), this.config.identity_distinct_id && !(null === (kD = JD.bootstrap) || void 0 === kD ? void 0 : kD.distinctID) && (JD.bootstrap = fs(fs({}, JD.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const GD = null === (sD = JD.bootstrap) || void 0 === sD ? void 0 : sD.distinctID;
          if (this._hasStableInitialDistinctId = !!GD && !cF(GD), null === (xD = JD.bootstrap) || void 0 === xD ? void 0 : xD.distinctID) {
            const DD = JD.bootstrap.distinctID,
              FD = this.get_distinct_id(),
              kD = this.persistence.get_property(BJ);
            if (JD.bootstrap.isIdentifiedID && null != FD && FD !== DD && "anonymous" === kD) this.identify(DD);
            else if (JD.bootstrap.isIdentifiedID && null != FD && FD !== DD && "identified" === kD) ax.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const FD = this.config.get_device_id(Ud()),
                kD = JD.bootstrap.isIdentifiedID ? FD : DD;
              this.persistence.set_property(BJ, JD.bootstrap.isIdentifiedID ? oJ : HJ), this.register({
                distinct_id: DD,
                $device_id: kD
              })
            }
          }
          if (rD) this.register_once({
            distinct_id: cJ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const DD = this.config.get_device_id(Ud());
            this.register_once({
              distinct_id: DD,
              $device_id: DD
            }, ""), this.persistence.set_property(BJ, HJ)
          }
          return wx(XJ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), wx(XJ, "pageshow", (() => {
            var DD;
            this._isPageUnloading = !1, this._isShutdown || null === (DD = this._retryQueue) || void 0 === DD || DD.resume()
          })), JD.segment ? Zu(this, (() => this._loaded())) : this._loaded(), SF(this.config._onCapture) && this.config._onCapture !== Tj && (ax.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (DD => this.config._onCapture(DD.event, DD)))), this.config.ip && ax.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Fj.apply(this, arguments)
          }().then((DD => {
            DD && this.register({
              [cD]: DD
            })
          })).catch(Tj), this
        }
        _isSharedExtension(DD) {
          const JD = DD;
          return IF(JD.name) && SF(JD.setup)
        }
        _enrollExtension(DD, JD) {
          var FD = this;
          this._isSharedExtension(DD) ? JD.push(gF((function*() {
            try {
              yield DD.setup(FD._getBrowserClientAdapter())
            } catch (FD) {
              ax.error(`Failed to set up extension "${DD.name}"`, FD);
              try {
                var JD;
                yield null === (JD = DD.dispose) || void 0 === JD ? void 0 : JD.call(DD)
              } catch (JD) {
                ax.error(`Failed to dispose extension "${DD.name}"`, JD)
              }
            }
          }))) : this._extensions.push(DD)
        }
        _enrollFeatureFlags() {
          var JD, FD, kD, sD = this;
          const UD = null !== (JD = null === (FD = this.config.__extensionClasses) || void 0 === FD ? void 0 : FD.featureFlags) && void 0 !== JD ? JD : null === (kD = DD.__defaultExtensionClasses) || void 0 === kD ? void 0 : kD.featureFlags;
          var xD, dD, uD;
          if (UD)
            if (this.featureFlags && this.featureFlags instanceof UD || (null === (xD = this._featureFlagsReloadingUnsubscribe) || void 0 === xD || xD.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new UD(this)), SF(this.featureFlags.onReloading) && SF(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const DD = this.featureFlags;
                gF((function*() {
                  try {
                    yield DD.setup(sD._getBrowserClientAdapter())
                  } catch (JD) {
                    ax.error("Failed to set up feature flags", JD);
                    const kD = sD._featureFlagsReloadingUnsubscribe;
                    sD._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == kD || kD()
                    } catch (DD) {
                      ax.error("Failed to unsubscribe feature flag reloading", DD)
                    }
                    try {
                      yield DD.dispose()
                    } catch (DD) {
                      ax.error("Failed to dispose feature flags", DD)
                    }
                  }
                }))()
              }
            } else null === (dD = (uD = this.featureFlags).initialize) || void 0 === dD || dD.call(uD)
        }
        _initExtensions(JD) {
          const FD = performance.now(),
            kD = fs(fs({}, DD.__defaultExtensionClasses), this.config.__extensionClasses),
            sD = [];
          var UD, xD, dD, uD, pD, zD, jD, tD;
          kD.exceptions && this._extensions.push(this.exceptions = null !== (UD = this.exceptions) && void 0 !== UD ? UD : new kD.exceptions(this)), kD.historyAutocapture && this._extensions.push(this.historyAutocapture = new kD.historyAutocapture(this)), kD.tracingHeaders && this._extensions.push(this.tracingHeaders = new kD.tracingHeaders(this)), kD.siteApps && this._extensions.push(this.siteApps = new kD.siteApps(this)), kD.sessionRecording && !JD && this._extensions.push(this.sessionRecording = new kD.sessionRecording(this)), this.config.disable_scroll_properties || sD.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), kD.autocapture && this._enrollExtension(this.autocapture = new kD.autocapture(this), sD), kD.surveys && this._enrollExtension(this.surveys = null !== (xD = this.surveys) && void 0 !== xD ? xD : new kD.surveys(this), sD), kD.logs && this._enrollExtension(this.logs = null !== (dD = this.logs) && void 0 !== dD ? dD : new kD.logs(this), sD), kD.metrics && this._extensions.push(this.metrics = null !== (uD = this.metrics) && void 0 !== uD ? uD : new kD.metrics(this)), kD.conversations && this._extensions.push(this.conversations = null !== (pD = this.conversations) && void 0 !== pD ? pD : new kD.conversations(this)), kD.productTours && this._extensions.push(this.productTours = new kD.productTours(this)), kD.heatmaps && this._extensions.push(this.heatmaps = new kD.heatmaps(this)), kD.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new kD.webVitalsAutocapture(this)), kD.exceptionObserver && this._extensions.push(this.exceptionObserver = new kD.exceptionObserver(this)), kD.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new kD.deadClicksAutocapture(this, Iu)), kD.toolbar && this._extensions.push(this.toolbar = null !== (zD = this.toolbar) && void 0 !== zD ? zD : new kD.toolbar(this)), kD.experiments && this._extensions.push(this.experiments = null !== (jD = this.experiments) && void 0 !== jD ? jD : new kD.experiments(this)), kD.webMCP && this._extensions.push(this.webMCP = null !== (tD = this.webMCP) && void 0 !== tD ? tD : new kD.webMCP(this)), this._extensions.forEach((DD => {
            DD.initialize && sD.push((() => {
              var JD;
              null === (JD = DD.initialize) || void 0 === JD || JD.call(DD)
            }))
          })), sD.push((() => {
            if (this._pendingRemoteConfig) {
              const DD = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((JD => {
                var FD;
                return null === (FD = JD.onRemoteConfig) || void 0 === FD ? void 0 : FD.call(JD, DD)
              }))
            }
          })), this._processInitTaskQueue(sD, FD)
        }
        _processInitTaskQueue(DD, JD) {
          for (; DD.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - JD >= 30 && DD.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(DD, JD)
            }), 0));
            const FD = DD.shift();
            if (FD) try {
              FD()
            } catch (DD) {
              ax.error("Error initializing extension:", DD)
            }
          }
          const FD = Math.round(performance.now() - JD);
          this.register_for_session({
            [ZJ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [VJ]: FD
          }), this.config.__preview_deferred_init_extensions && ax.info(`PostHog extensions initialized (${FD}ms)`)
        }
        _onRemoteConfig(DD) {
          if (!AJ || !AJ.body) return ax.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(DD)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = DD), this._lastRemoteConfig = DD, this.compression = void 0, DD.ok) {
            var JD;
            const FD = DD.config;
            FD.supportedCompression && !this.config.disable_compression && (this.compression = tF(FD.supportedCompression, fp.GZipJS) ? fp.GZipJS : tF(FD.supportedCompression, fp.Base64) ? fp.Base64 : void 0), (null === (JD = FD.analytics) || void 0 === JD ? void 0 : JD.endpoint) && (this.analyticsDefaultEndpoint = FD.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : gJ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", DD), this._extensions.forEach((JD => {
            var FD;
            return null === (FD = JD.onRemoteConfig) || void 0 === FD ? void 0 : FD.call(JD, DD)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (DD) {
            ax.critical("`loaded` function failed", DD)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == DF ? void 0 : DF.hostname)) {
            const DD = DF.hostname,
              JD = this.config.internal_or_test_user_hostname;
            ("string" == typeof JD ? DD === JD : JD.test(DD)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new gp(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var DD;
          this.is_capturing() && this.config.request_batching && (null === (DD = this._requestQueue) || void 0 === DD || DD.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Hx(this.__request_queue, (DD => this._send_retriable_request(DD))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var DD, JD, FD, kD, sD, UD;
          this._isPageUnloading = !0, null === (DD = this.surveys) || void 0 === DD || null === (JD = DD.handlePageUnload) || void 0 === JD || JD.call(DD), null === (FD = this.metrics) || void 0 === FD || FD.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(lJ), null === (kD = this.logs) || void 0 === kD || kD.flushLogs("sendBeacon"), null === (sD = this._requestQueue) || void 0 === sD || sD.unload(), null === (UD = this._retryQueue) || void 0 === UD || UD.unload()) : this._shouldCapturePageleave() && this.capture(lJ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(DD) {
          gz(this, DD)
        }
        _send_retriable_request(DD, JD) {
          this._retryQueue ? this._retryQueue.retriableRequest(DD, JD) : this._send_request(JD ? fs(fs({}, DD), {}, {
            transport: JD
          }) : DD)
        }
        _execute_array(DD) {
          bj++;
          try {
            let JD;
            const FD = [],
              kD = [],
              sD = [];
            Hx(DD, (DD => {
              if (DD)
                if (JD = DD[0], LF(JD)) sD.push(DD);
                else if (SF(DD)) try {
                DD.call(this)
              } catch (JD) {
                ax.error("Error executing queued PostHog call", DD, JD)
              } else LF(DD) && "alias" === JD ? FD.push(DD) : LF(DD) && -1 !== JD.indexOf("capture") && SF(this[JD]) ? sD.push(DD) : kD.push(DD)
            }));
            const UD = function(DD, JD) {
              Hx(DD, (function(DD) {
                try {
                  if (LF(DD[0])) {
                    let FD = JD;
                    ox(DD, (function(DD) {
                      FD = FD[DD[0]].apply(FD, DD.slice(1))
                    }))
                  } else JD[DD[0]].apply(JD, DD.slice(1))
                } catch (JD) {
                  ax.error("Error executing queued PostHog call", DD, JD)
                }
              }))
            };
            UD(FD, this), UD(kD, this), UD(sD, this)
          } finally {
            bj--
          }
        }
        push(JD) {
          if (bj > 0 && LF(JD) && IF(JD[0])) {
            const FD = DD.prototype[JD[0]];
            SF(FD) && FD.apply(this, JD.slice(1))
          } else this._execute_array([JD])
        }
        get _facebookClickIdChannel() {
          return {
            property: VD,
            persistenceKey: bD,
            cookieName: "_fbc",
            pattern: Rj,
            register: (DD, JD) => {
              var FD;
              return null === (FD = this.persistence) || void 0 === FD ? void 0 : FD.register({
                [bD]: {
                  value: DD,
                  delivered: JD
                }
              })
            },
            unregister: () => {
              var DD;
              return null === (DD = this.persistence) || void 0 === DD ? void 0 : DD.unregister(bD)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: TD,
            persistenceKey: iD,
            cookieName: "_fbp",
            pattern: Hj,
            register: (DD, JD) => {
              var FD;
              return null === (FD = this.persistence) || void 0 === FD ? void 0 : FD.register({
                [iD]: {
                  value: DD,
                  delivered: JD
                }
              })
            },
            unregister: () => {
              var DD;
              return null === (DD = this.persistence) || void 0 === DD ? void 0 : DD.unregister(iD)
            }
          }
        }
        _getPersistedMetaIdentifier(DD) {
          var JD;
          const FD = null === (JD = this.persistence) || void 0 === JD ? void 0 : JD.get_property(DD.persistenceKey);
          return IF(FD) && DD.pattern.test(FD) ? {
            value: FD,
            delivered: !1
          } : fF(FD) && IF(FD.value) && DD.pattern.test(FD.value) ? {
            value: FD.value,
            delivered: !0 === FD.delivered
          } : void 0
        }
        _storeMetaIdentifier(DD, JD, FD) {
          return JD === (null == FD ? void 0 : FD.value) ? {
            value: JD,
            pending: !FD.delivered
          } : (DD.register(JD, !1), {
            value: JD,
            pending: !0
          })
        }
        _readMetaCookie(DD) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const JD = Ax(DD.cookieName);
          return IF(JD) && DD.pattern.test(JD) ? JD : void 0
        }
        _updateFacebookClickId(DD, JD, FD, kD) {
          if (!this.persistence) return;
          const sD = this._facebookClickIdChannel;
          this.persistence.refreshKey(sD.persistenceKey);
          const UD = this._getPersistedMetaIdentifier(sD);
          if (kD) return void sD.unregister();
          if (FD) return IF(JD) && Rj.test(JD) ? this._storeMetaIdentifier(sD, JD, UD) : void sD.unregister();
          const xD = IF(DD) && aj.test(DD) ? DD : void 0,
            dD = this._readMetaCookie(sD);
          return dD && ((DD, JD, FD) => {
            const kD = DD.split(".");
            if (JD) return kD[3] === JD;
            if (!FD) return !0;
            const sD = FD.value.split(".");
            return kD[3] === sD[3] || Number(kD[2]) > Number(sD[2])
          })(dD, xD, UD) ? this._storeMetaIdentifier(sD, dD, UD) : xD ? (null == UD ? void 0 : UD.value.split(".")[3]) === xD ? {
            value: UD.value,
            pending: !UD.delivered
          } : this._storeMetaIdentifier(sD, `fb.1.${Date.now()}.${xD}`, UD) : UD ? {
            value: UD.value,
            pending: !UD.delivered
          } : void 0
        }
        _updateFacebookBrowserId(DD, JD, FD) {
          if (!this.persistence) return;
          const kD = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(kD.persistenceKey);
          const sD = this._getPersistedMetaIdentifier(kD);
          if (FD) return void kD.unregister();
          if (JD) return IF(DD) && Hj.test(DD) ? this._storeMetaIdentifier(kD, DD, sD) : void kD.unregister();
          const UD = this._readMetaCookie(kD);
          return UD ? this._storeMetaIdentifier(kD, UD, sD) : sD ? {
            value: sD.value,
            pending: !sD.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(DD, JD) {
          if (!this.persistence) return;
          this.persistence.refreshKey(DD.persistenceKey);
          const FD = this._getPersistedMetaIdentifier(DD);
          (null == FD ? void 0 : FD.value) !== JD || FD.delivered || DD.register(JD, !0)
        }
        capture(DD, JD, FD) {
          var kD, sD;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void ax.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (qF(DD) || !IF(DD)) return void ax.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === DD && this._inCookielessMode()) return;
          const UD = !this.config.opt_out_useragent_filter && this._is_bot();
          if (UD && !this.config.__preview_capture_bot_pageviews) return;
          const xD = (null == FD ? void 0 : FD.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == xD ? void 0 : xD.isRateLimited) return void ax.critical("This capture call is ignored due to client rate limiting.");
          let dD;
          (null == JD ? void 0 : JD.$current_url) && !IF(null == JD ? void 0 : JD.$current_url) && (ax.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == JD || delete JD.$current_url), "$exception" !== DD || (null == FD ? void 0 : FD._originatedFromCaptureException) || ax.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (dD = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const uD = new Date,
            pD = (null == FD ? void 0 : FD.timestamp) || uD,
            zD = zs(null == FD ? void 0 : FD.uuid, Ud);
          let jD = {
            uuid: zD,
            event: DD,
            properties: this.calculateEventProperties(DD, JD || {}, pD, zD)
          };
          "$pageview" === DD && this.config.__preview_capture_bot_pageviews && UD && (jD.event = "$bot_pageview", jD.properties.$browser_type = "bot"), xD && (jD.properties.$lib_rate_limit_remaining_tokens = xD.remainingTokens);
          const tD = "$feature_flag_called" === DD && !1 === jD.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == FD ? void 0 : FD.$set) && !tD && (jD.$set = null == FD ? void 0 : FD.$set);
          const eD = fF(null == JD ? void 0 : JD.$set) ? JD.$set : void 0,
            yD = LF(null == JD ? void 0 : JD.$unset) ? JD.$unset : [],
            hD = (null == FD ? void 0 : FD.$unset) || [],
            rD = DD => {
              var JD;
              const kD = !!(null == FD ? void 0 : FD.$set) && DD in FD.$set;
              return {
                hasProvided: kD || !!eD && DD in eD,
                provided: kD ? null == FD || null === (JD = FD.$set) || void 0 === JD ? void 0 : JD[DD] : null == eD ? void 0 : eD[DD],
                unset: -1 !== yD.indexOf(DD) || -1 !== hD.indexOf(DD)
              }
            },
            GD = rD(VD),
            BD = rD(TD),
            LD = [{
              channel: this._facebookClickIdChannel,
              hasProvided: GD.hasProvided,
              update: this._updateFacebookClickId(null == dD ? void 0 : dD.fbclid, GD.provided, GD.hasProvided, GD.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: BD.hasProvided,
              update: this._updateFacebookBrowserId(BD.provided, BD.hasProvided, BD.unset)
            }];
          for (const {
              channel: VD,
              hasProvided: TD,
              update: iD
            }
            of LD) iD && !0 === jD.properties.$process_person_profile && iD.pending && !TD && !tD && (jD.$set = fs({
            [VD.property]: iD.value
          }, jD.$set));
          const SD = null == FD ? void 0 : FD.$unset;
          SD && (jD.$unset = SD);
          const fD = tD ? void 0 : this._calculate_set_once_properties(null == FD ? void 0 : FD.$set_once, DD !== QJ, DD === OJ);
          if (fD && (jD.$set_once = fD), (null == FD ? void 0 : FD._noTruncate) || (nD = this.config.properties_string_max_length, jD = function(DD, JD) {
              const FD = new Set;
              return function DD(kD, sD) {
                if (kD !== Object(kD)) return JD ? JD(kD) : kD;
                if (FD.has(kD)) return;
                let UD;
                if (FD.add(kD), LF(kD)) UD = [], Hx(kD, (JD => {
                  UD.push(DD(JD))
                }));
                else {
                  const JD = {};
                  ox(YF(kD) ? Ox(kD) : kD, ((kD, sD) => {
                    FD.has(kD) || (JD[sD] = DD(kD, sD))
                  })), UD = JD
                }
                return UD
              }(DD)
            }(jD, (DD => IF(DD) ? DD.slice(0, nD) : DD))), jD.timestamp = pD, qF(null == FD ? void 0 : FD.timestamp) || (jD.properties.$event_time_override_provided = !0, jD.properties.$event_time_override_system_time = uD), tD && (jD.properties = function(DD) {
              let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const FD = {},
                kD = JD => {
                  void 0 !== DD[JD] && (FD[JD] = DD[JD])
                };
              return BU.forEach(kD), JD.forEach(kD), FD
            }(jD.properties, oj)), DD === Vp || DD === bp) {
            const FD = null == JD ? void 0 : JD[Tp],
              kD = null == JD ? void 0 : JD[ip];
            rj({
              id: FD,
              current_iteration: kD
            }), jD.$set = fs(fs({}, jD.$set), {}, {
              [kj({
                id: FD,
                current_iteration: kD
              }, DD === bp ? "responded" : "dismissed")]: !0
            })
          } else DD === Zp && (jD.$set = fs(fs({}, jD.$set), {}, {
            [mp]: (new Date).toISOString()
          }));
          var nD;
          if (DD === Mp) {
            const DD = null == JD ? void 0 : JD[ap];
            DD && (jD.$set = fs(fs({}, jD.$set), {}, {
              [`${Np}/${DD}`]: (new Date).toISOString()
            }))
          }
          const qD = fs(fs({}, jD.properties.$set), jD.$set);
          if (nF(qD) || this.setPersonPropertiesForFlags(qD), !ZF(this.config.before_send)) {
            const DD = this._runBeforeSend(jD);
            if (!DD) return;
            jD = DD, jD.uuid = zs(jD.uuid, Ud)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Nj(DD) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const ID = LD.filter((DD => {
            let {
              channel: JD,
              update: FD
            } = DD;
            var kD, sD, UD;
            const xD = null !== (kD = null === (sD = jD.$set) || void 0 === sD ? void 0 : sD[JD.property]) && void 0 !== kD ? kD : fF(null === (UD = jD.properties) || void 0 === UD ? void 0 : UD.$set) ? jD.properties.$set[JD.property] : void 0;
            return (null == FD ? void 0 : FD.pending) && xD === FD.value
          }));
          this._internalEventEmitter.emit("eventCaptured", jD);
          const cD = null !== (kD = null == FD ? void 0 : FD._url) && void 0 !== kD ? kD : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            CD = "recordings" === (null == FD ? void 0 : FD._batchKey) || /\/s\/(?:\?|$)/.test(cD),
            ZD = fs(fs(fs({
              method: "POST",
              url: cD,
              data: jD,
              compression: "best-available",
              preferSyncCompression: null == FD ? void 0 : FD.send_instantly,
              timestampMode: CD ? "body" : "capture-body",
              batchKey: null == FD ? void 0 : FD._batchKey
            }, CD && (null === (sD = jD.properties) || void 0 === sD ? void 0 : sD.$session_id) ? {
              batchGroup: jD.properties.$session_id + (jD.properties.$window_id ? `-${jD.properties.$window_id}` : "")
            } : {}), (null == FD ? void 0 : FD.transport) ? {
              transport: FD.transport
            } : {}), ID.length ? {
              fireCallbackOnDrop: !0,
              callback: DD => {
                if (DD.statusCode >= 200 && 300 > DD.statusCode)
                  for (const {
                      channel: JD,
                      update: FD
                    }
                    of ID) this._markMetaIdentifierDelivered(JD, FD.value)
              }
            } : {});
          if (!this.config.request_batching || FD && !(null == FD ? void 0 : FD._batchKey) || (null == FD ? void 0 : FD.send_instantly)) {
            var bD;
            let DD;
            !ZD.transport && !ZD.callback && nF(null !== (bD = this.config.request_headers) && void 0 !== bD ? bD : {}) && this._isPageUnloading && (DD = "sendBeacon"), this._send_retriable_request(ZD, DD)
          } else this._requestQueue.enqueue(ZD);
          return jD
        }
        _addCaptureHook(DD) {
          return this.on("eventCaptured", (JD => DD(JD.event, JD)))
        }
        getExtension(DD) {
          var JD;
          return null === (JD = this._browserClientAdapter) || void 0 === JD ? void 0 : JD.getExtension(DD)
        }
        _getBrowserClientAdapter() {
          var DD;
          return null !== (DD = this._browserClientAdapter) && void 0 !== DD ? DD : this._browserClientAdapter = new Zj(this)
        }
        _registerExtensionEventProperties(DD) {
          this._extensionEventPropertyProducers.push(DD);
          let JD = !0;
          return () => {
            if (!JD) return;
            JD = !1;
            const FD = this._extensionEventPropertyProducers.indexOf(DD); - 1 !== FD && this._extensionEventPropertyProducers.splice(FD, 1)
          }
        }
        _processCookieIdentityChange() {
          let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var JD, FD, kD;
          return !!(null === (JD = this.persistence) || void 0 === JD ? void 0 : JD.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (kD = this.sessionPersistence) || void 0 === kD || kD.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (FD = this.featureFlags) || void 0 === FD || FD.reset(), DD && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(DD, JD, FD, kD, UD) {
          if (FD = FD || new Date, !this.persistence || !this.sessionPersistence) return JD;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const xD = UD ? void 0 : this.persistence.remove_event_timer(DD);
          let dD = fs({}, JD);
          if (dD.token = this.config.token, dD.$config_defaults = this.config.defaults, this._inCookielessMode() && (dD[CJ] = !0), "$snapshot" === DD) {
            const DD = fs(fs({}, this.persistence.properties()), this.sessionPersistence.properties());
            return dD.distinct_id = DD.distinct_id, (!IF(dD.distinct_id) && !VF(dD.distinct_id) || cF(dD.distinct_id)) && ax.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), dD
          }
          const uD = function(DD, JD, FD) {
            let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var UD, xD, dD, uD;
            if (!UF) return {};
            const pD = DD ? [...lu, ...JD || []] : [],
              [zD, jD] = wk(UF),
              [tD, eD] = function(DD) {
                for (let JD = 0; Fs.length > JD; JD++) {
                  const [FD, kD, sD] = Fs[JD], UD = DD.match(FD);
                  if (UD) {
                    const JD = sD && DD.match(sD) || UD;
                    return [kD, (null == JD ? void 0 : JD[1]) || ""]
                  }
                }
                return ["", ""]
              }(UF),
              yD = function() {
                const DD = "u" > typeof navigator ? navigator : void 0;
                return (null == DD ? void 0 : DD.brave) ? {
                  brave: !0
                } : {}
              }(),
              hD = {};
            qF(FD) || (hD.detectGoogleSearchApp = FD);
            const rD = {},
              GD = null === (UD = navigator) || void 0 === UD || null === (UD = UD.userAgentData) || void 0 === UD ? void 0 : UD.platform,
              BD = null === (xD = navigator) || void 0 === xD ? void 0 : xD.maxTouchPoints,
              LD = null == XJ || null === (dD = XJ.screen) || void 0 === dD ? void 0 : dD.width,
              SD = null == XJ || null === (uD = XJ.screen) || void 0 === uD ? void 0 : uD.height,
              fD = null == XJ ? void 0 : XJ.devicePixelRatio;
            qF(GD) || (rD.userAgentDataPlatform = GD), qF(BD) || (rD.maxTouchPoints = BD), qF(LD) || (rD.screenWidth = LD), qF(SD) || (rD.screenHeight = SD), qF(fD) || (rD.devicePixelRatio = fD);
            const nD = gx(lx({
              $os: zD,
              $os_version: jD,
              $browser: lk(UF, navigator.vendor, yD, hD),
              $webview_app: tD,
              $webview_app_version: eD,
              $device: Wk(UF),
              $device_type: Ak(UF, rD),
              $timezone: Mu(),
              $timezone_offset: xp()
            }), {
              $current_url: vu(kD ? es(null == DF ? void 0 : DF.href) : null == DF ? void 0 : DF.href, pD, Qu),
              $host: null == DF ? void 0 : DF.host,
              $pathname: null == DF ? void 0 : DF.pathname,
              $raw_user_agent: UF.length > 1e3 ? UF.substring(0, 997) + "..." : UF,
              $browser_version: Qk(UF, navigator.vendor, yD, hD),
              $browser_language: Dp(),
              $browser_language_prefix: Jp(),
              $screen_height: null == XJ ? void 0 : XJ.screen.height,
              $screen_width: null == XJ ? void 0 : XJ.screen.width,
              $viewport_height: null == XJ ? void 0 : XJ.innerHeight,
              $viewport_width: null == XJ ? void 0 : XJ.innerWidth,
              $lib: sD.LIB_NAME,
              $lib_version: sD.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return sD.SDK_DIST_CHANNEL && (nD.$sdk_dist_channel = sD.SDK_DIST_CHANNEL), nD
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: DD,
              windowId: JD
            } = this.sessionManager.checkAndGetSessionAndWindowId(UD, FD.getTime(), !0);
            dD.$session_id = DD, dD.$window_id = JD
          }
          this.sessionPropsManager && gx(dD, this.sessionPropsManager.getSessionProps());
          try {
            var pD;
            if (this.sessionRecording) {
              const JD = this.sessionRecording.sdkDebugProperties,
                FD = !this._replayDebugPropertiesPaused && Nj(DD);
              for (const DD in JD)(FD || tF(Yj, DD)) && (dD[DD] = JD[DD])
            }
            dD.$sdk_debug_retry_queue_size = null === (pD = this._retryQueue) || void 0 === pD ? void 0 : pD.length
          } catch (DD) {
            dD.$sdk_debug_error_capturing_properties = String(DD)
          }
          let zD;
          if (this.requestRouter.region === zj && (dD.$lib_custom_api_host = this.config.api_host), zD = "$pageview" !== DD || UD ? "$pageleave" !== DD || UD ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(FD) : this.pageViewManager.doPageView(FD, kD), dD = gx(dD, zD), "$pageview" === DD && AJ && (dD.title = AJ.title), !qF(xD)) {
            const DD = FD.getTime() - xD;
            dD.$duration = parseFloat((DD / 1e3).toFixed(3))
          }
          UF && this.config.opt_out_useragent_filter && (dD.$browser_type = this._is_bot() ? "bot" : "browser");
          const jD = this.persistence.properties(),
            tD = this.sessionPersistence.properties(),
            eD = dD.$groups,
            yD = jD.$groups;
          fF(eD) && !nF(eD) && (dD.$groups = fs(fs({}, fF(yD) ? yD : {}), eD)), ox(["$referrer", "$referring_domain"], (DD => {
            DD in jD && delete tD[DD]
          }));
          const hD = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const sD of this._extensionEventPropertyProducers.slice()) try {
              gx(hD, sD())
            } catch (DD) {
              ax.error("Failed to produce browser extension event properties", DD)
            }
          dD = gx({}, uD, jD, tD, fs(fs({}, hD), dD)), dD.$is_identified = this._isIdentified(), LF(this.config.property_denylist) ? ox(this.config.property_denylist, (function(DD) {
            delete dD[DD]
          })) : ax.error(Ej + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const rD = this.config.sanitize_properties;
          rD && (ax.error(Kj), dD = rD(dD, DD));
          const GD = this._hasPersonProcessing();
          return dD.$process_person_profile = GD, GD && !UD && this._requirePersonProcessing("_calculate_event_properties"), dD
        }
        _calculate_set_once_properties(DD) {
          let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var kD;
          if (!this.persistence || !this._hasPersonProcessing()) return DD;
          if (this._personProcessingSetOncePropertiesSent && !FD) return DD;
          const sD = this.persistence.get_initial_props(),
            UD = null === (kD = this.sessionPropsManager) || void 0 === kD ? void 0 : kD.getSetOnceProps();
          let xD = gx({}, sD, UD || {}, DD || {});
          const dD = this.config.sanitize_properties;
          return dD && (ax.error(Kj), xD = dD(xD, "$set_once")), JD && (this._personProcessingSetOncePropertiesSent = !0), nF(xD) ? void 0 : xD
        }
        register(DD, JD) {
          var FD;
          null === (FD = this.persistence) || void 0 === FD || FD.register(DD, JD)
        }
        register_once(DD, JD, FD) {
          var kD;
          null === (kD = this.persistence) || void 0 === kD || kD.register_once(DD, JD, FD)
        }
        register_for_session(DD) {
          var JD, FD;
          null === (JD = this.persistence) || void 0 === JD || JD.syncCookieProperties(), this._processCookieIdentityChange(), null === (FD = this.sessionPersistence) || void 0 === FD || FD.register(DD), Object.keys(DD).forEach((DD => this._sessionRegisteredPropKeys.add(DD))), this._persistSessionRegisteredPropKeys()
        }
        unregister(DD) {
          var JD;
          null === (JD = this.persistence) || void 0 === JD || JD.unregister(DD)
        }
        unregister_for_session(DD) {
          var JD;
          null === (JD = this.sessionPersistence) || void 0 === JD || JD.unregister(DD), this._sessionRegisteredPropKeys.delete(DD), this._persistSessionRegisteredPropKeys()
        }
        _register_single(DD, JD) {
          this.register({
            [DD]: JD
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((DD => {
            var JD;
            null === (JD = this.sessionPersistence) || void 0 === JD || JD.unregister(DD)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var DD;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (DD = this.sessionPersistence) || void 0 === DD ? void 0 : DD._disabled) || !Cd._is_supported()) return void Cd._remove(this._sessionRegisteredPropertiesStorageKey);
          const JD = [];
          this._sessionRegisteredPropKeys.forEach((DD => JD.push(DD))), JD.length > 0 ? Cd._set(this._sessionRegisteredPropertiesStorageKey, JD) : Cd._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(DD, JD) {
          var FD;
          return null === (FD = this.featureFlags) || void 0 === FD ? void 0 : FD.getFeatureFlag(DD, JD)
        }
        getFeatureFlagPayload(DD) {
          var JD;
          return null === (JD = this.featureFlags) || void 0 === JD ? void 0 : JD.getFeatureFlagPayload(DD)
        }
        getFeatureFlagResult(DD, JD) {
          var FD;
          return null === (FD = this.featureFlags) || void 0 === FD ? void 0 : FD.getFeatureFlagResult(DD, JD)
        }
        getAllFeatureFlags() {
          var DD, JD;
          return null !== (DD = null === (JD = this.featureFlags) || void 0 === JD ? void 0 : JD.getAllFeatureFlags()) && void 0 !== DD ? DD : []
        }
        isFeatureEnabled(DD, JD) {
          var FD, kD;
          return null !== (FD = null === (kD = this.featureFlags) || void 0 === kD ? void 0 : kD.isFeatureEnabled(DD, JD)) && void 0 !== FD ? FD : null == JD ? void 0 : JD.defaultValue
        }
        reloadFeatureFlags() {
          var DD;
          null === (DD = this.featureFlags) || void 0 === DD || DD.reloadFeatureFlags()
        }
        updateFlags(DD, JD, FD) {
          var kD;
          null === (kD = this.featureFlags) || void 0 === kD || kD.updateFlags(DD, JD, FD)
        }
        updateEarlyAccessFeatureEnrollment(DD, JD, FD) {
          var kD;
          null === (kD = this.featureFlags) || void 0 === kD || kD.updateEarlyAccessFeatureEnrollment(DD, JD, FD)
        }
        getEarlyAccessFeatures(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FD = arguments.length > 2 ? arguments[2] : void 0;
          var kD;
          return null === (kD = this.featureFlags) || void 0 === kD ? void 0 : kD.getEarlyAccessFeatures(DD, JD, FD)
        }
        on(DD, JD) {
          return this._internalEventEmitter.on(DD, JD)
        }
        onFeatureFlags(DD) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(DD) : (DD([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(DD) {
          return this.surveys ? this.surveys.onSurveysLoaded(DD) : (DD([], {
            isLoaded: !1,
            error: mj
          }), () => {})
        }
        onSessionId(DD) {
          var JD, FD;
          return null !== (JD = null === (FD = this.sessionManager) || void 0 === FD ? void 0 : FD.onSessionId(DD)) && void 0 !== JD ? JD : () => {}
        }
        getSurveys(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(DD, JD) : DD([], {
            isLoaded: !1,
            error: mj
          })
        }
        getActiveMatchingSurveys(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(DD, JD) : DD([], {
            isLoaded: !1,
            error: mj
          })
        }
        onActiveMatchingSurveysChanged(DD) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(DD) : (DD([], {
            isLoaded: !1,
            error: mj
          }), () => {})
        }
        renderSurvey(DD, JD) {
          var FD;
          null === (FD = this.surveys) || void 0 === FD || FD.renderSurvey(DD, JD)
        }
        displaySurvey(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bj;
          var FD;
          null === (FD = this.surveys) || void 0 === FD || FD.displaySurvey(DD, JD)
        }
        cancelPendingSurvey(DD) {
          var JD;
          null === (JD = this.surveys) || void 0 === JD || JD.cancelPendingSurvey(DD)
        }
        canRenderSurvey(DD) {
          var JD, FD;
          return null !== (JD = null === (FD = this.surveys) || void 0 === FD ? void 0 : FD.canRenderSurvey(DD)) && void 0 !== JD ? JD : {
            visible: !1,
            disabledReason: mj
          }
        }
        canRenderSurveyAsync(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var FD, kD;
          return null !== (FD = null === (kD = this.surveys) || void 0 === kD ? void 0 : kD.canRenderSurveyAsync(DD, JD)) && void 0 !== FD ? FD : Promise.resolve({
            visible: !1,
            disabledReason: mj
          })
        }
        _validateIdentifyId(DD) {
          return !DD || cF(DD) ? (ax.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === DD ? (ax.critical(`The string "${DD}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(DD.toLowerCase()) && !["undefined", "null"].includes(DD.toLowerCase()) || (ax.critical(`The string "${DD}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(DD, JD, FD) {
          if (!this.__loaded || !this.persistence) return ax.uninitializedWarning("posthog.identify");
          if (VF(DD) && (DD = DD.toString(), ax.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(DD)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const kD = this.get_distinct_id(),
            sD = this.persistence.syncCookieProperties() && this.get_distinct_id() !== kD,
            UD = this._processCookieIdentityChange(!1),
            xD = this.persistence._beginCookieSyncSuppression();
          let dD = !1;
          try {
            const kD = this.get_distinct_id();
            this.register({
              $user_id: DD
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: kD
            }, ""), DD !== kD && DD !== this.get_property("__alias") && (this.unregister(CD), this.register({
              distinct_id: DD
            }));
            const xD = (this.persistence.get_property("$user_state") || "anonymous") === HJ,
              pD = DD !== kD,
              zD = !pD && xD;
            if (pD && xD) {
              var uD;
              const sD = this.config.reuseAnonymousId ? {
                distinct_id: DD
              } : {
                distinct_id: DD,
                $anon_distinct_id: kD
              };
              this.persistence.set_property(BJ, oJ), this.setPersonPropertiesForFlags({
                $set: JD || {},
                $set_once: FD || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", sD, {
                $set: JD || {},
                $set_once: FD || {}
              }) && (this._cachedPersonProperties = pj(DD, JD, FD)), null === (uD = this.featureFlags) || void 0 === uD || uD.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : kD)
            } else if (zD) {
              this.persistence.set_property(BJ, oJ);
              const kD = JD || {},
                sD = FD || {};
              this.setPersonPropertiesForFlags({
                $set: kD,
                $set_once: sD
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: kD,
                $set_once: sD
              }) && (this._cachedPersonProperties = pj(DD, JD, FD))
            } else(JD || FD) && this.setPersonProperties(JD, FD);
            pD || sD || UD ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(rD)) : zD && (JD || FD) && this.reloadFeatureFlags(), dD = !0
          } finally {
            xD && this.persistence._endCookieSyncSuppression(dD)
          }
        }
        setPersonProperties(DD, JD) {
          if (!DD && !JD) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const FD = pj(this.get_distinct_id(), DD, JD);
          this._cachedPersonProperties !== FD ? (this.setPersonPropertiesForFlags({
            $set: DD || {},
            $set_once: JD || {}
          }, !0), this.capture("$set", {
            $set: DD || {},
            $set_once: JD || {}
          }) && (this._cachedPersonProperties = FD)) : ax.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(DD) {
          var JD;
          const FD = (LF(DD) ? DD : [DD]).filter((DD => IF(DD) && DD.length > 0));
          0 !== FD.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (JD = this.featureFlags) || void 0 === JD || JD.unsetPersonPropertiesForFlags(FD, !0), this.capture("$set", {
            $unset: FD
          }), this._cachedPersonProperties = null)
        }
        group(DD, JD, FD) {
          var kD;
          if (!DD || !JD) return void ax.error("posthog.group requires a group type and group key");
          null === (kD = this.persistence) || void 0 === kD || kD.syncCookieProperties(), this._processCookieIdentityChange();
          const sD = this.getGroups(),
            UD = sD[DD] !== JD;
          if (UD && this.resetGroupPropertiesForFlags(DD), this.register({
              $groups: fs(fs({}, sD), {}, {
                [DD]: JD
              })
            }), (UD || FD) && this._hasPersonProcessing()) {
            const kD = {
              $group_type: DD,
              $group_key: JD
            };
            FD && (kD.$group_set = FD), this.capture(QJ, kD)
          }
          FD && this.setGroupPropertiesForFlags({
            [DD]: FD
          }), UD && !FD && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(DD) {
          let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var FD;
          null === (FD = this.featureFlags) || void 0 === FD || FD.setPersonPropertiesForFlags(DD, JD)
        }
        resetPersonPropertiesForFlags() {
          let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var JD;
          null === (JD = this.featureFlags) || void 0 === JD || JD.resetPersonPropertiesForFlags(DD)
        }
        setGroupPropertiesForFlags(DD) {
          let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var FD;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (FD = this.featureFlags) || void 0 === FD || FD.setGroupPropertiesForFlags(DD, JD))
        }
        resetGroupPropertiesForFlags(DD) {
          var JD;
          null === (JD = this.featureFlags) || void 0 === JD || JD.resetGroupPropertiesForFlags(DD)
        }
        reset(DD) {
          const JD = TF(DD) ? DD : null == DD ? void 0 : DD.resetDeviceID,
            FD = TF(DD) || null == DD ? void 0 : DD.bootstrap;
          this._reset(JD, !1, FD)
        }
        _reset(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            FD = arguments.length > 2 ? arguments[2] : void 0;
          var kD, sD, UD, xD, dD, uD;
          if (ax.info("reset"), !this.__loaded) return ax.uninitializedWarning("posthog.reset");
          const pD = null == FD ? void 0 : FD.sessionID;
          this.config.bootstrap = FD || (null === (kD = this._originalUserConfig) || void 0 === kD ? void 0 : kD.bootstrap) || {}, null === (sD = this.featureFlags) || void 0 === sD || null === (UD = sD.updateConfig) || void 0 === UD || UD.call(sD, this.config, this._shouldDisableFlags());
          const zD = this.get_property(ID),
            jD = this.get_property(cD),
            tD = this.get_property(vD);
          null === (xD = this.sessionRecording) || void 0 === xD || xD.flushBeforeIdentityReset();
          const eD = this.is_capturing();
          JD || this.consent.reset(), JD || !eD || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const yD = null === (dD = this.persistence) || void 0 === dD || null === (uD = dD._beginCookieSyncSuppression) || void 0 === uD ? void 0 : uD.call(dD),
            hD = this._isConsentTransition;
          this._isConsentTransition = hD || JD;
          let rD = !1;
          try {
            var GD, BD, LD, SD, fD, nD, qD, CD, ZD, VD, bD, TD, iD;
            if (null === (GD = this.persistence) || void 0 === GD || GD.clear(), null === (BD = this.sessionPersistence) || void 0 === BD || BD.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), qF(tD) || null === (VD = this.persistence) || void 0 === VD || VD.register({
                $session_recording_remote_config: tD
              }), null === (LD = this.surveys) || void 0 === LD || LD.reset(), null === (SD = this.featureFlags) || void 0 === SD || SD.reset(), null === (fD = this.conversations) || void 0 === fD || fD.reset(), null === (nD = this.logs) || void 0 === nD || nD.reset(), null === (qD = this.metrics) || void 0 === qD || qD.reset(), null === (CD = this.persistence) || void 0 === CD || CD.set_property("$user_state", "anonymous"), null === (ZD = this.sessionManager) || void 0 === ZD || ZD.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: cJ,
              $device_id: null
            }, "");
            else {
              const JD = this.config.get_device_id(Ud());
              this.register_once({
                distinct_id: JD,
                $device_id: DD ? JD : zD
              }, ""), DD || qF(jD) || this.register({
                [cD]: jD
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), FD && (FD.distinctID && !this._inCookielessMode() && (null === (iD = this.persistence) || void 0 === iD || iD.set_property("$user_state", FD.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: FD.distinctID
              })), null === (bD = this.featureFlags) || void 0 === bD || bD.initialize(), !ZF(pD) && !(null === (TD = this.sessionManager) || void 0 === TD ? void 0 : TD.setBootstrapSessionId(pD, !0)))) {
              const DD = fs({}, FD);
              delete DD.sessionID, this.config.bootstrap = DD
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, rD = !0
          } finally {
            var mD, KD;
            this._isConsentTransition = hD, yD && (null === (mD = this.persistence) || void 0 === mD || null === (KD = mD._endCookieSyncSuppression) || void 0 === KD || KD.call(mD, rD))
          }
          this.reloadFeatureFlags()
        }
        shutdown(DD) {
          var JD = this;
          return gF((function*() {
            if (!JD.__loaded) return void ax.uninitializedWarning("posthog.shutdown");
            JD._isShutdown = !0, clearTimeout(JD._extensionInitTimeout), JD._extensionInitTimeout = void 0;
            const DD = JD._featureFlagsReloadingUnsubscribe;
            JD._featureFlagsReloadingUnsubscribe = void 0;
            for (const FD of [() => {
                var DD;
                return null === (DD = JD.sessionRecording) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = JD.logs) || void 0 === DD ? void 0 : DD.flushLogs("sendBeacon")
              }, () => {
                var DD;
                return null === (DD = JD.metrics) || void 0 === DD ? void 0 : DD.flush("sendBeacon")
              }, () => {
                var DD;
                return null === (DD = JD.metrics) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = JD.logs) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = JD.surveys) || void 0 === DD ? void 0 : DD.dispose()
              }, () => {
                var DD;
                return null === (DD = JD.autocapture) || void 0 === DD ? void 0 : DD.dispose()
              }, () => null == DD ? void 0 : DD(), () => {
                var DD;
                return null === (DD = JD._requestQueue) || void 0 === DD ? void 0 : DD.unload()
              }, () => {
                var DD;
                return null === (DD = JD._retryQueue) || void 0 === DD ? void 0 : DD.unload()
              }, () => {
                var DD;
                return null === (DD = JD.featureFlags) || void 0 === DD ? void 0 : DD.destroy()
              }, () => {
                var DD;
                return null === (DD = JD.persistence) || void 0 === DD ? void 0 : DD.destroy()
              }, () => {
                var DD;
                return null === (DD = JD.sessionPersistence) || void 0 === DD ? void 0 : DD.destroy()
              }]) try {
              const DD = FD();
              DD && SF(DD.then) && DD.then(void 0, (DD => {
                ax.error("Error during shutdown", DD)
              }))
            } catch (DD) {
              ax.error("Error during shutdown", DD)
            }
          }))()
        }
        setIdentity(DD, JD) {
          var FD;
          delete this.config.identity_claims, this.config.identity_distinct_id = DD, this.config.identity_hash = JD, this.alias(DD), null === (FD = this.conversations) || void 0 === FD || FD._onIdentityChanged()
        }
        clearIdentity() {
          var DD;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (DD = this.conversations) || void 0 === DD || DD._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var DD, JD;
          return null !== (DD = null === (JD = this.sessionManager) || void 0 === JD ? void 0 : JD.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== DD ? DD : ""
        }
        get_session_replay_url(DD) {
          if (!this.sessionManager) return "";
          const {
            sessionId: JD,
            sessionStartTimestamp: FD
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let kD = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${JD}`);
          if ((null == DD ? void 0 : DD.withTimestamp) && FD) {
            var sD;
            const JD = null !== (sD = DD.timestampLookBack) && void 0 !== sD ? sD : 10;
            if (!FD) return kD;
            kD += `?t=${Math.max(Math.floor(((new Date).getTime()-FD)/1e3)-JD,0)}`
          }
          return kD
        }
        alias(DD, JD) {
          return DD === this.get_property("$people_distinct_id") ? (ax.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (qF(JD) && (JD = this.get_distinct_id()), DD !== JD ? (this._register_single(CD, DD), this.capture("$create_alias", {
            alias: DD,
            distinct_id: JD
          })) : (ax.warn("alias matches current distinct_id - skipping api call."), this.identify(DD), -1)) : void 0
        }
        set_config(DD) {
          const JD = fs({}, this.config);
          if (fF(DD)) {
            var FD, kD, sD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD;
            gx(this.config, Oj(DD));
            const fD = this._is_persistence_disabled();
            if (this.persistence) {
              const DD = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var GD, BD;
              if (DD && this.sessionPersistence !== this.persistence && (null === (GD = this.sessionPersistence) || void 0 === GD || GD.remove(), null === (BD = this.sessionPersistence) || void 0 === BD || BD.destroy()), this.persistence.update_config(this.config, JD, fD), DD) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Sp(fs(fs({}, this.config), {}, {
                persistence: "sessionStorage"
              }), fD, !1);
              else {
                var LD;
                null === (LD = this.sessionPersistence) || void 0 === LD || LD.update_config(fs(fs({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), fs(fs({}, JD), {}, {
                  persistence: "sessionStorage"
                }), fD)
              }
            }
            const nD = this._checkLocalStorageForDebug(this.config.debug);
            var SD;
            TF(nD) && (this.config.debug = nD), TF(this.config.debug) && (this.config.debug ? (UD.DEBUG = !0, td._is_supported() && td._set("ph_debug", !0), ax.info("set_config", {
              config: DD,
              oldConfig: JD,
              newConfig: fs({}, this.config)
            })) : (UD.DEBUG = !1, td._is_supported() && td._remove("ph_debug"))), null === (FD = this.featureFlags) || void 0 === FD || null === (kD = FD.updateConfig) || void 0 === kD || kD.call(FD, this.config, this._shouldDisableFlags()), null === (sD = this.exceptionObserver) || void 0 === sD || sD.onConfigChange(), null === (xD = this.exceptions) || void 0 === xD || xD.onConfigChange(), null === (dD = this.metrics) || void 0 === dD || dD.onConfigChange(), null === (uD = this.webMCP) || void 0 === uD || uD.startIfEnabled(), null === (pD = this.sessionRecording) || void 0 === pD || pD.startIfEnabledOrStop(), null === (zD = this.tracingHeaders) || void 0 === zD || zD.startIfEnabledOrStop(), null === (jD = this.autocapture) || void 0 === jD || jD.startIfEnabled(), null === (tD = this.heatmaps) || void 0 === tD || tD.startIfEnabled(), ("capture_pageview" in DD || "disable_capture_url_hashes" in DD) && (null === (SD = this.historyAutocapture) || void 0 === SD || SD.startIfEnabledOrStop()), null === (eD = this.exceptionObserver) || void 0 === eD || eD.startIfEnabledOrStop(), null === (yD = this.deadClicksAutocapture) || void 0 === yD || yD.startIfEnabledOrStop(), null === (hD = this.surveys) || void 0 === hD || hD.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (rD = this.externalIntegrations) || void 0 === rD || rD.startIfEnabledOrStop(), !JD.segment && this.config.segment && this.persistence && Zu(this, Tj, !1)
          }
        }
        _overrideSDKInfo(DD, JD) {
          UD.LIB_NAME = DD, UD.LIB_VERSION = JD
        }
        startSessionRecording(DD) {
          const JD = !0 === DD,
            FD = {
              sampling: JD || !!(null == DD ? void 0 : DD.sampling),
              linked_flag: JD || !!(null == DD ? void 0 : DD.linked_flag),
              url_trigger: JD || !!(null == DD ? void 0 : DD.url_trigger),
              event_trigger: JD || !!(null == DD ? void 0 : DD.event_trigger)
            };
          var kD, sD, UD, xD, dD;
          Object.values(FD).some(Boolean) && (null === (kD = this.sessionManager) || void 0 === kD || kD.checkAndGetSessionAndWindowId(), FD.sampling && (null === (sD = this.sessionRecording) || void 0 === sD || sD.overrideSampling()), FD.linked_flag && (null === (UD = this.sessionRecording) || void 0 === UD || UD.overrideLinkedFlag()), FD.url_trigger && (null === (xD = this.sessionRecording) || void 0 === xD || xD.overrideTrigger("url")), FD.event_trigger && (null === (dD = this.sessionRecording) || void 0 === dD || dD.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var DD;
          return !!(null === (DD = this.sessionRecording) || void 0 === DD ? void 0 : DD.started)
        }
        captureException(DD, JD) {
          try {
            if (!this.exceptions) return;
            const FD = this.exceptions.buildProperties(DD, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(fs(fs({}, FD), JD))
          } catch (DD) {
            return
          }
        }
        addExceptionStep(DD, JD) {
          var FD;
          null === (FD = this.exceptions) || void 0 === FD || FD.addExceptionStep(DD, JD)
        }
        captureLog(DD) {
          var JD;
          null === (JD = this.logs) || void 0 === JD || JD.captureLog(DD)
        }
        get logger() {
          var JD, FD;
          return null !== (JD = null === (FD = this.logs) || void 0 === FD ? void 0 : FD.logger) && void 0 !== JD ? JD : DD._noopLogger
        }
        startExceptionAutocapture(DD) {
          this.set_config({
            capture_exceptions: null == DD || DD
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(DD) {
          var JD, FD;
          return null !== (JD = null === (FD = this.toolbar) || void 0 === FD ? void 0 : FD.loadToolbar(DD)) && void 0 !== JD && JD
        }
        get_property(DD) {
          var JD;
          return null === (JD = this.persistence) || void 0 === JD ? void 0 : JD.props[DD]
        }
        getSessionProperty(DD) {
          var JD;
          return null === (JD = this.sessionPersistence) || void 0 === JD ? void 0 : JD.props[DD]
        }
        toString() {
          var DD;
          let JD = null !== (DD = this.config.name) && void 0 !== DD ? DD : gj;
          return JD !== gj && (JD = "posthog." + JD), JD
        }
        _isIdentified() {
          var DD, JD;
          return "identified" === (null === (DD = this.persistence) || void 0 === DD ? void 0 : DD.get_property("$user_state")) || "identified" === (null === (JD = this.sessionPersistence) || void 0 === JD ? void 0 : JD.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var DD, JD;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && nF(this.getGroups()) && !(null === (DD = this.persistence) || void 0 === DD || null === (DD = DD.props) || void 0 === DD ? void 0 : DD.__alias) && !(null === (JD = this.persistence) || void 0 === JD || null === (JD = JD.props) || void 0 === JD ? void 0 : JD.$epp))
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
        _requirePersonProcessing(DD) {
          return "never" === this.config.person_profiles ? (ax.error(DD + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(IJ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const DD = this.consent.isOptedOut();
          return this.config.disable_persistence || DD && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var DD, JD;
          const FD = this._is_persistence_disabled();
          var kD, sD, UD;
          return this.is_capturing() || null === (kD = this.logs) || void 0 === kD || kD._onOptOut(), (null === (DD = this.persistence) || void 0 === DD ? void 0 : DD._disabled) !== FD && (null === (sD = this.persistence) || void 0 === sD || sD.set_disabled(FD)), (null === (JD = this.sessionPersistence) || void 0 === JD ? void 0 : JD._disabled) !== FD && (null === (UD = this.sessionPersistence) || void 0 === UD || UD.set_disabled(FD)), this._persistSessionRegisteredPropKeys(), FD
        }
        opt_in_capturing(JD) {
          var FD;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var kD, sD, UD, xD, dD, uD;
              null === (kD = this.sessionRecording) || void 0 === kD || kD.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (sD = this.sessionManager) || void 0 === sD || sD.destroy(), null === (UD = this.pageViewManager) || void 0 === UD || UD.destroy(), this.sessionManager = new Dj(this), this.pageViewManager = new iu(this), this.persistence && (this.sessionPropsManager = new Xz(this, this.sessionManager, this.persistence));
              const JD = null !== (xD = null === (dD = this.config.__extensionClasses) || void 0 === dD ? void 0 : dD.sessionRecording) && void 0 !== xD ? xD : null === (uD = DD.__defaultExtensionClasses) || void 0 === uD ? void 0 : uD.sessionRecording;
              var pD, zD;
              JD && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new JD(this)), this._lastRemoteConfig && (null === (pD = this.sessionRecording) || void 0 === pD || null === (zD = pD.onRemoteConfig) || void 0 === zD || zD.call(pD, this._lastRemoteConfig)))
            }
            var jD, tD;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (FD = this.sessionRecording) || void 0 === FD || FD.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (jD = this.surveys) || void 0 === jD || jD.loadIfEnabled()), (qF(null == JD ? void 0 : JD.captureEventName) || (null == JD ? void 0 : JD.captureEventName)) && this.capture(null !== (tD = null == JD ? void 0 : JD.captureEventName) && void 0 !== tD ? tD : "$opt_in", null == JD ? void 0 : JD.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else ax.warn(ij)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : ax.warn(ij)
        }
        _enterCookielessMode() {
          var DD, JD;
          const FD = this.sessionRecording;
          null == FD || FD.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: cJ,
            $device_id: null
          }), this._removeExtension(FD), this.sessionRecording = void 0, null === (DD = this.sessionManager) || void 0 === DD || DD.destroy(), null === (JD = this.pageViewManager) || void 0 === JD || JD.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const DD = this.consent.consent;
          return 1 === DD ? "granted" : 0 === DD ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return WJ ? Jj(WJ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          AJ && ("visible" === AJ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(PJ, {
            title: AJ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (AJ.removeEventListener(fD, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), wx(AJ, fD, this._visibilityStateListener)))
        }
        debug(DD) {
          !1 === DD ? (null == XJ || XJ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == XJ || XJ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const DD = this._originalUserConfig || {};
          return "advanced_disable_flags" in DD ? !!DD.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (ax.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(DD, JD, FD, kD, sD) {
            const UD = JD in DD && !ZF(DD[JD]),
              xD = FD in DD && !ZF(DD[FD]);
            return UD ? DD[JD] : !!xD && (sD && sD.warn(`Config field '${FD}' is deprecated. Please use '${JD}' instead. The old field will be removed in a future major version.`), DD[FD])
          }(DD, "advanced_disable_flags", "advanced_disable_decide", 0, ax)
        }
        _runBeforeSend(DD) {
          var JD;
          if (ZF(this.config.before_send)) return DD;
          const FD = Object.keys(null !== (JD = DD.properties) && void 0 !== JD ? JD : {}).filter(mF),
            kD = LF(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let sD = DD;
          for (const UD of kD) try {
            if (sD = UD(sD), ZF(sD)) {
              const JD = `Event '${DD.event}' was rejected in beforeSend function`;
              return iF(DD.event) ? ax.warn(`${JD}. This can cause unexpected behavior.`) : ax.info(JD), null
            }
            sD.properties && !nF(sD.properties) || ax.warn(`Event '${DD.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (JD) {
            return ax.error(`Error in beforeSend function for event '${DD.event}':`, JD), null
          }
          for (const UD of FD)
            if (sD.properties && ZF(sD.properties[UD])) return ax.warn(`Event '${DD.event}' had its '${UD}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return sD
        }
        getPageViewId() {
          var DD;
          return null === (DD = this.pageViewManager._currentPageview) || void 0 === DD ? void 0 : DD.pageViewId
        }
        captureTraceFeedback(DD, JD) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(DD),
            $ai_feedback_text: JD
          })
        }
        captureTraceMetric(DD, JD, FD) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(DD),
            $ai_metric_name: JD,
            $ai_metric_value: String(FD)
          })
        }
        _checkLocalStorageForDebug(DD) {
          const JD = TF(DD) && !DD,
            FD = td._is_supported() && "true" === td._get("ph_debug");
          return !JD && (!!FD || DD)
        }
      };
    Xj.__defaultExtensionClasses = {}, Xj._noopLogger = (() => {
        const DD = () => {};
        return {
          trace: DD,
          debug: DD,
          info: DD,
          warn: DD,
          error: DD,
          fatal: DD
        }
      })(),
      function(DD, JD) {
        for (let FD = 0; JD.length > FD; FD++) DD.prototype[JD[FD]] = Px(DD.prototype[JD[FD]])
      }(Xj, ["identify"]);
    var wj = class {
      constructor(DD) {
        this.disabled = !1 === DD;
        const JD = fF(DD) ? DD : {};
        this.thresholdPx = JD.threshold_px || 30, this.timeoutMs = JD.timeout_ms || 1e3, this.clickCount = JD.click_count || 3, this.clicks = []
      }
      isRageClick(DD, JD, FD) {
        if (this.disabled) return !1;
        const kD = this.clicks[this.clicks.length - 1];
        if (kD && Math.abs(DD - kD.x) + Math.abs(JD - kD.y) < this.thresholdPx && this.timeoutMs > FD - kD.timestamp) {
          if (this.clicks.push({
              x: DD,
              y: JD,
              timestamp: FD
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: DD,
          y: JD,
          timestamp: FD
        }];
        return !1
      }
    };
    const Wj = "$copy_autocapture",
      Aj = Rx("[AutoCapture]");

    function Dt(DD, JD) {
      return JD.length > DD ? JD.slice(0, DD) + "..." : JD
    }

    function Jt(DD) {
      if (DD.previousElementSibling) return DD.previousElementSibling;
      let JD = DD;
      do {
        JD = JD.previousSibling
      } while (JD && !Td(JD));
      return JD
    }
    var Ft = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(DD) {
          var JD;
          if (!uu(DD)) return !0;
          const FD = null !== (JD = this._refreshConfig().css_selector_ignorelist) && void 0 !== JD ? JD : Od,
            kD = new Set;
          let sD = DD;
          for (; sD;) {
            if (kD.size >= 1e3 || kD.has(sD)) return !0;
            kD.add(sD);
            const DD = sD,
              JD = Nd(DD);
            if (tF(JD, "ph-no-capture") || tF(JD, "ph-sensitive") || pu(DD) || FD.some((JD => vd(DD, JD)))) return !0;
            const UD = sD.parentNode;
            sD = Ed(UD) ? UD.host : UD && Td(UD) ? UD : null
          }
          return !1
        }
        _trackPointer(DD) {
          if (!this.isEnabled || "pointercancel" === DD.type) return void this._clearPointer();
          if ("pointerdown" === DD.type) {
            this._clearPointer();
            const FD = od(DD);
            var JD;
            return void(DD.isPrimary && 0 === DD.button && !DD.ctrlKey && FD && Td(FD) && (this._pointerDown = {
              target: FD,
              excluded: this._isExcludedPointerTarget(FD),
              id: DD.pointerId,
              x: DD.clientX,
              y: DD.clientY,
              released: !1,
              distinctId: null === (JD = this._client) || void 0 === JD ? void 0 : JD.distinctId
            }))
          }
          const FD = this._pointerDown;
          FD && (DD.pointerId !== FD.id || Math.abs(DD.clientX - FD.x) > 5 || Math.abs(DD.clientY - FD.y) > 5 ? this._clearPointer() : "pointerup" === DD.type && (FD.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(DD) {
          var JD;
          const FD = this._pointerDown;
          this._clearPointer();
          const kD = od(DD);
          if ((null == FD ? void 0 : FD.released) && FD.target.isConnected && FD.distinctId === (null === (JD = this._client) || void 0 === JD ? void 0 : JD.distinctId) && DD.pointerId === FD.id && (DD.detail > 0 || "touch" === DD.pointerType || "pen" === DD.pointerType) && 0 === DD.button && 5 >= Math.abs(DD.clientX - FD.x) && 5 >= Math.abs(DD.clientY - FD.y) && kD && (md(kD, "html") || md(kD, "body"))) {
            var sD;
            if (FD.excluded) return null;
            const DD = null !== (sD = this._refreshConfig().css_selector_ignorelist) && void 0 !== sD ? sD : Od;
            return [kD, null == AJ ? void 0 : AJ.documentElement, null == AJ ? void 0 : AJ.body].some((JD => {
              if (!JD) return !1;
              const FD = Nd(JD);
              return tF(FD, "ph-no-capture") || tF(FD, "ph-sensitive") || !uu(JD) || pu(JD) || DD.some((DD => vd(JD, DD)))
            })) ? null : FD.target
          }
        }
        constructor(DD) {
          this._configSource = DD, this.name = nj, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new wj(this._config.rageclick), this._elementSelectors = null
        }
        setup(DD) {
          this._compileUrlPatterns(), this._client = DD;
          const JD = DD.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? JD.dispose() : (this._remoteConfigSubscription = JD, this.startIfEnabled())
        }
        dispose() {
          var DD;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (DD = this._remoteConfigSubscription) || void 0 === DD || DD.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var DD, JD;
          return this._refreshConfig(), this._config.url_allowlist = null === (DD = this._config.url_allowlist) || void 0 === DD ? void 0 : DD.map((DD => new RegExp(DD))), this._config.url_ignorelist = null === (JD = this._config.url_ignorelist) || void 0 === JD ? void 0 : JD.map((DD => new RegExp(DD))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Aj.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!XJ || !AJ) return;
          const DD = this._domEventHandler = DD => {
            DD = DD || (null == XJ ? void 0 : XJ.event);
            try {
              if ("blur" === DD.type) return void this._clearPointer();
              if (0 === DD.type.indexOf("pointer")) return void this._trackPointer(DD);
              const JD = "click" === DD.type ? this._recoverClickTarget(DD) : void 0;
              if (CF(JD)) return;
              this._captureEvent(DD, "$autocapture", JD)
            } catch (DD) {
              Aj.error("Failed to capture event", DD)
            }
          };
          if (wx(XJ, "blur", DD), wx(AJ, "submit", DD, {
              capture: !0
            }), wx(AJ, "change", DD, {
              capture: !0
            }), wx(AJ, "click", DD, {
              capture: !0
            }), ox(["pointerdown", "pointermove", "pointerup", "pointercancel"], (JD => {
              wx(AJ, JD, DD, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const DD = this._copiedTextHandler = DD => {
              DD = DD || (null == XJ ? void 0 : XJ.event);
              try {
                this._captureEvent(DD, Wj)
              } catch (DD) {
                Aj.error("Failed to capture clipboard event", DD)
              }
            };
            wx(AJ, "copy", DD, {
              capture: !0
            }), wx(AJ, "cut", DD, {
              capture: !0
            }), wx(AJ, "paste", DD, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == XJ || XJ.removeEventListener("blur", this._domEventHandler), ox(["pointerdown", "pointermove", "pointerup", "pointercancel"], (DD => {
            null == AJ || AJ.removeEventListener(DD, this._domEventHandler, !0)
          })), null == AJ || AJ.removeEventListener("submit", this._domEventHandler, !0), null == AJ || AJ.removeEventListener("change", this._domEventHandler, !0), null == AJ || AJ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == AJ || AJ.removeEventListener("copy", this._copiedTextHandler, !0), null == AJ || AJ.removeEventListener("cut", this._copiedTextHandler, !0), null == AJ || AJ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(DD) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !DD.ok) return void this.startIfEnabled();
          const JD = DD.config;
          JD.elementsChainAsString && (this._elementsChainAsString = JD.elementsChainAsString);
          const FD = JD.autocapture_opt_out;
          var kD;
          TF(FD) && (null === (kD = this._client) || void 0 === kD || kD.kv.set("$autocapture_disabled_server_side", FD), this._isDisabledServerSide = FD), this.startIfEnabled()
        }
        setElementSelectors(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          DD.size ? this._elementSelectorsByOwner.set(JD, new Set(DD)) : this._elementSelectorsByOwner.delete(JD);
          const FD = new Set;
          this._elementSelectorsByOwner.forEach((DD => {
            DD.forEach((DD => FD.add(DD)))
          })), this._elementSelectors = FD
        }
        getElementSelectors(DD, JD) {
          var FD;
          const kD = [];
          return null === (FD = this._elementSelectors) || void 0 === FD || FD.forEach((FD => {
            const sD = null == AJ ? void 0 : AJ.querySelectorAll(FD);
            null == sD || sD.forEach((sD => {
              DD !== sD && JD !== sD || tF(kD, FD) || kD.push(FD)
            }))
          })), kD
        }
        get isEnabled() {
          var DD, JD;
          if (this._disposed) return !1;
          const FD = null === (DD = this._client) || void 0 === DD ? void 0 : DD.kv.get(KD),
            kD = this._isDisabledServerSide,
            sD = this._refreshConfig();
          if (!sD.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const UD = sD.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (CF(kD) && !TF(FD) && !UD) return !1;
          const xD = null !== (JD = this._isDisabledServerSide) && void 0 !== JD ? JD : !!FD;
          return !!sD.enabled && !xD
        }
        _captureEvent(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            FD = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let kD = FD || od(DD);
          Kd(kD) && (kD = kD.parentNode || null);
          const sD = this._compileUrlPatterns();
          var UD;
          "$autocapture" === JD && "click" === DD.type && DD instanceof MouseEvent && sD.rageclick && (null === (UD = this.rageclicks) || void 0 === UD ? void 0 : UD.isRageClick(DD.clientX, DD.clientY, DD.timeStamp || (new Date).getTime())) && Uu(kD, sD.rageclick) && this._captureEvent(DD, "$rageclick", FD);
          const xD = JD === Wj,
            dD = xD ? fs(fs({}, sD), {}, {
              dom_event_allowlist: void 0
            }) : sD;
          if (kD && function(DD, JD, FD, kD, sD, UD) {
              var xD;
              if (!XJ || xu(DD)) return !1;
              if ((null == FD ? void 0 : FD.url_allowlist) && !Md(FD.url_allowlist, UD)) return !1;
              if ((null == FD ? void 0 : FD.url_ignorelist) && Md(FD.url_ignorelist, UD)) return !1;
              if (null == FD ? void 0 : FD.dom_event_allowlist) {
                const DD = FD.dom_event_allowlist;
                if (DD && !DD.some((DD => JD.type === DD))) return !1
              }
              const {
                parentIsUsefulElement: dD,
                targetElementList: uD
              } = du(DD, kD);
              if (! function(DD, JD) {
                  const FD = null == JD ? void 0 : JD.element_allowlist;
                  if (qF(FD)) return !0;
                  for (const kD of DD)
                    if (FD.some((DD => kD.tagName.toLowerCase() === DD))) return !0;
                  return !1
                }(uD, FD)) return !1;
              if (!Pd(uD, null == FD ? void 0 : FD.css_selector_allowlist)) return !1;
              if (Pd(uD, null !== (xD = null == FD ? void 0 : FD.css_selector_ignorelist) && void 0 !== xD ? xD : Od)) return !1;
              try {
                const FD = XJ.getComputedStyle(DD);
                if (FD && "pointer" === FD.getPropertyValue("cursor") && "click" === JD.type) return !0
              } catch (DD) {}
              const pD = DD.tagName.toLowerCase();
              switch (pD) {
                case "html":
                  return !1;
                case "form":
                  return (sD || ["submit"]).indexOf(JD.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (sD || ["change", "click"]).indexOf(JD.type) >= 0;
                default:
                  return dD ? (sD || ["click"]).indexOf(JD.type) >= 0 : (sD || ["click"]).indexOf(JD.type) >= 0 && (gd.indexOf(pD) > -1 || "true" === DD.getAttribute("contenteditable"))
              }
            }(kD, DD, dD, xD, xD ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: sD.getCurrentUrl
              }
            })) {
            var uD;
            const {
              props: FD,
              explicitNoCapture: UD,
              target: xD
            } = function(DD, JD) {
              let {
                e: FD,
                maskAllElementAttributes: kD,
                maskAllText: sD,
                elementAttributeIgnoreList: UD,
                elementsChainAsString: xD,
                disableCaptureUrlHashes: dD
              } = JD;
              var uD, pD;
              if (!Td(DD)) return {
                props: {}
              };
              const zD = [DD],
                jD = new Set([DD]);
              let tD = DD;
              for (; tD.parentNode && !md(tD, "body") && 1e3 > zD.length;)
                if (Ed(tD.parentNode)) {
                  const DD = tD.parentNode.host;
                  if (jD.has(DD)) break;
                  jD.add(DD), zD.push(DD), tD = DD
                } else {
                  if (!Td(tD.parentNode)) break;
                  if (jD.has(tD.parentNode)) break;
                  jD.add(tD.parentNode), zD.push(tD.parentNode), tD = tD.parentNode
                } const eD = "click" === FD.type && "http://www.w3.org/2000/svg" === DD.namespaceURI ? zD.findIndex((DD => md(DD, "button") || md(DD, "a"))) : -1;
              eD > 0 && (sD = sD || zD.slice(0, eD + 1).some((DD => !uu(DD) || pu(DD))));
              const yD = [],
                hD = {};
              let rD, GD = !1,
                BD = !1;
              if (ox(zD, (DD => {
                  const JD = uu(DD);
                  if (md(DD, "a") && !kD && !(null == UD ? void 0 : UD.includes("href"))) {
                    const FD = DD.getAttribute("href");
                    GD = !!(JD && FD && Gu(FD)) && (dD ? es(FD) : FD)
                  }
                  tF(Nd(DD), "ph-no-capture") && (BD = !0), yD.push(function(DD, JD, FD, kD) {
                    let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const UD = DD.tagName.toLowerCase(),
                      xD = {
                        tag_name: UD
                      };
                    gd.indexOf(UD) > -1 && !FD && (xD.$el_text = "a" === UD.toLowerCase() || "button" === UD.toLowerCase() ? Dt(1024, Bu(DD)) : Dt(1024, Hd(DD)));
                    const dD = Nd(DD);
                    JD || (null == kD ? void 0 : kD.includes("class")) || 0 >= dD.length || (xD.classes = dD.filter((function(DD) {
                      return "" !== DD
                    }))), ox(DD.attributes, (function(FD) {
                      var UD;
                      if ((!pu(DD) || -1 !== ["name", "id", "class", "aria-label"].indexOf(FD.name)) && !(null == kD ? void 0 : kD.includes(FD.name)) && !JD && Gu(FD.value) && (!IF(UD = FD.name) || "_ngcontent" !== UD.substring(0, 10) && "_nghost" !== UD.substring(0, 7))) {
                        let DD = FD.value;
                        "class" === FD.name && (DD = Yd(DD).join(" ")), xD["attr__" + FD.name] = Dt(1024, "href" === FD.name && sD ? es(DD) : DD)
                      }
                    }));
                    let uD = 1,
                      pD = 1,
                      zD = DD;
                    for (; zD = Jt(zD);) uD++, zD.tagName === DD.tagName && pD++;
                    return xD.nth_child = uD, xD.nth_of_type = pD, xD
                  }(DD, kD, sD, UD, dD)), ox(function(DD) {
                    if (!uu(DD)) return {};
                    const JD = {};
                    return ox(DD.attributes, (function(DD) {
                      if (DD.name && 0 === DD.name.indexOf("data-ph-capture-attribute")) {
                        const FD = DD.name.replace("data-ph-capture-attribute-", ""),
                          kD = DD.value;
                        FD && kD && Gu(kD) && (JD[FD] = kD)
                      }
                    })), JD
                  }(DD), ((DD, JD) => {
                    ({}).hasOwnProperty.call(hD, JD) || (hD[JD] = DD)
                  }))
                })), BD) return {
                props: {},
                explicitNoCapture: BD
              };
              if (eD > 0 && (DD = zD[eD], yD.splice(0, eD)), sD || (yD[0].$el_text = md(DD, "a") || md(DD, "button") ? Bu(DD) : Hd(DD)), GD) {
                var LD, SD;
                yD[0].attr__href = GD;
                const DD = null === (LD = ou(GD)) || void 0 === LD ? void 0 : LD.host,
                  JD = null == XJ || null === (SD = XJ.location) || void 0 === SD ? void 0 : SD.host;
                DD && JD && DD !== JD && (rD = GD)
              }
              return {
                props: gx((nD = FD.type, {
                  $event_type: nD,
                  $ce_version: 1
                }), xD ? {} : {
                  $elements: yD
                }, {
                  $elements_chain: (fD = yD, LF(fD) ? function(DD) {
                    return DD.map((DD => {
                      var JD, FD;
                      let kD = "";
                      if (DD.tag_name && (kD += DD.tag_name), DD.attr_class) {
                        DD.attr_class.sort();
                        for (const JD of DD.attr_class) kD += `.${JD.replace(/"/g,"")}`
                      }
                      const sD = fs(fs(fs(fs({}, DD.text ? {
                          text: DD.text
                        } : {}), {}, {
                          "nth-child": null !== (JD = DD.nth_child) && void 0 !== JD ? JD : 0,
                          "nth-of-type": null !== (FD = DD.nth_of_type) && void 0 !== FD ? FD : 0
                        }, DD.href ? {
                          href: DD.href
                        } : {}), DD.attr_id ? {
                          attr_id: DD.attr_id
                        } : {}), DD.attributes),
                        UD = {};
                      return vx(sD).sort(((DD, JD) => {
                        let [FD] = DD, [kD] = JD;
                        return function(DD, JD) {
                          return JD > DD ? -1 : DD > JD ? 1 : 0
                        }(FD, kD)
                      })).forEach((DD => {
                        let [JD, FD] = DD;
                        return UD[Su(JD.toString())] = Su(FD.toString())
                      })), kD += ":", kD += vx(UD).map((DD => {
                        let [JD, FD] = DD;
                        return `${JD}="${FD}"`
                      })).join(""), kD
                    })).join(";")
                  }(function(DD) {
                    return DD.map((DD => {
                      var JD, FD;
                      const kD = {
                        text: null === (JD = DD.$el_text) || void 0 === JD ? void 0 : JD.slice(0, 400),
                        tag_name: DD.tag_name,
                        href: null === (FD = DD.attr__href) || void 0 === FD ? void 0 : FD.slice(0, 2048),
                        attr_class: fu(DD),
                        attr_id: DD.attr__id,
                        nth_child: DD.nth_child,
                        nth_of_type: DD.nth_of_type,
                        attributes: {}
                      };
                      return vx(DD).filter((DD => {
                        let [JD] = DD;
                        return 0 === JD.indexOf("attr__")
                      })).forEach((DD => {
                        let [JD, FD] = DD;
                        return kD.attributes[JD] = FD
                      })), kD
                    }))
                  }(fD)) : "")
                }, (null === (uD = yD[0]) || void 0 === uD ? void 0 : uD.$el_text) ? {
                  $el_text: null === (pD = yD[0]) || void 0 === pD ? void 0 : pD.$el_text
                } : {}, rD && "click" === FD.type ? {
                  $external_click_url: rD
                } : {}, hD),
                target: DD
              };
              var fD, nD
            }(kD, {
              e: DD,
              maskAllElementAttributes: sD.maskAllElementAttributes,
              maskAllText: sD.maskAllText,
              elementAttributeIgnoreList: sD.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: sD.disableCaptureUrlHashes
            });
            if (UD) return !1;
            const dD = this.getElementSelectors(kD, xD);
            if (dD && dD.length > 0 && (FD.$element_selectors = dD), JD === Wj) {
              const JD = DD.type || "clipboard";
              if ("paste" !== JD) {
                var pD, zD;
                const DD = null == XJ || null === (pD = XJ.getSelection()) || void 0 === pD ? void 0 : pD.toString(),
                  JD = Rd(DD);
                if (!JD) return !1;
                FD.$selected_content = JD, FD.$clipboard_text_length = null !== (zD = null == DD ? void 0 : DD.length) && void 0 !== zD ? zD : 0
              }
              FD.$copy_type = JD
            }
            return null === (uD = this._client) || void 0 === uD || uD.capture(JD, FD), !0
          }
        }
        isBrowserSupported() {
          return SF(null == AJ ? void 0 : AJ.querySelectorAll)
        }
      },
      kt = class {
        constructor(DD) {
          this._instance = DD
        }
        refresh(DD) {
          const JD = this._instance.config,
            FD = fF(JD.autocapture) ? JD.autocapture : void 0;
          DD.enabled = !!JD.autocapture, DD.rageclick = JD.rageclick, DD.maskAllElementAttributes = JD.mask_all_element_attributes, DD.maskAllText = JD.mask_all_text, DD.disableCaptureUrlHashes = JD.disable_capture_url_hashes, DD.getCurrentUrl = JD.get_current_url, DD.remoteRequestsDisabled = this._instance._shouldDisableFlags(), DD.url_allowlist = null == FD ? void 0 : FD.url_allowlist, DD.url_ignorelist = null == FD ? void 0 : FD.url_ignorelist, DD.dom_event_allowlist = null == FD ? void 0 : FD.dom_event_allowlist, DD.element_allowlist = null == FD ? void 0 : FD.element_allowlist, DD.css_selector_allowlist = null == FD ? void 0 : FD.css_selector_allowlist, DD.css_selector_ignorelist = null == FD ? void 0 : FD.css_selector_ignorelist, DD.element_attribute_ignorelist = null == FD ? void 0 : FD.element_attribute_ignorelist, DD.capture_copied_text = null == FD ? void 0 : FD.capture_copied_text
        }
      };
    const st = Rx("[ExceptionAutocapture]"),
      Ut = () => {},
      xt = DD => {
        var JD;
        if (SF(DD)) return null !== (JD = DD.__posthog_layer__) && void 0 !== JD ? JD : DD.__rrweb_layer__
      };

    function dt(DD, JD, FD) {
      try {
        if (!(JD in DD)) return Ut;
        const kD = {
            next: DD[JD]
          },
          sD = FD((function() {
            for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
            return kD.next.apply(this, JD)
          }));
        return SF(sD) && (sD.prototype = sD.prototype || {}, Object.defineProperties(sD, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: kD
          }
        })), DD[JD] = sD, () => {
          if (DD[JD] === sD) return void(DD[JD] = kD.next);
          let FD = DD[JD],
            UD = xt(FD);
          for (; UD;) {
            if (UD.next === sD) return void(UD.next = kD.next);
            FD = UD.next, UD = xt(FD)
          }
        }
      } catch (DD) {
        return Ut
      }
    }
    const ut = Rx("[TracingHeaders]"),
      pt = Rx("[Web Vitals]"),
      zt = 9e5,
      jt = ["CLS", "FCP", "INP", "LCP"],
      tt = ["INP", "LCP"],
      et = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      yt = "disabled",
      ht = "lazy_loading",
      rt = Rx("[SessionRecording]"),
      Gt = [bJ, TJ, iJ, mJ, KJ, EJ, YJ, MJ, NJ],
      Bt = Rx("[Heatmaps]");

    function Lt(DD) {
      return fF(DD) && "clientX" in DD && "clientY" in DD && VF(DD.clientX) && VF(DD.clientY)
    }
    const St = Rx("[Product Tours]"),
      ft = DD => {
        var JD;
        return !DD.config.disable_product_tours && !!(null === (JD = DD.persistence) || void 0 === JD ? void 0 : JD.get_property(HD))
      },
      nt = ["$set_once", "$set"],
      qt = Rx("[SiteApps]"),
      It = "Error while initializing PostHog app with config id ",
      ct = (DD, JD) => (null == DD ? void 0 : DD.then) ? DD.then(JD) : JD(DD),
      Ct = "SDK is not enabled or survey functionality is not yet loaded",
      Zt = "Disabled. Not loading surveys.";
    var Vt = class {
      constructor(DD, JD) {
        this._configSource = DD, this._initialClientState = JD, this.name = cj, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = DD => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!DD.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), hj.warn("Remote config unavailable. Not loading surveys.");
          const JD = DD.config.surveys;
          if (ZF(JD)) return hj.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = TF(JD) ? JD : JD.length > 0, hj.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = DD => {
          this._activeMatchingSurveyCallbacks.slice().forEach((JD => this._notifyActiveMatchingSurveyCallback(JD, DD)))
        }
      }
      setup(DD) {
        if (!this._disposed) return this._initializingClient = DD, ct(DD.kv.initialize(), (() => {
          if (this._initializingClient !== DD || this._disposed) return;
          this._initializingClient = void 0, this._client = DD;
          const JD = DD.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? JD.dispose() : (this._remoteConfigSubscription = JD, this.loadIfEnabled())
        }))
      }
      dispose() {
        var DD, JD, FD, kD, sD;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (DD = this._remoteConfigSubscription) || void 0 === DD || DD.dispose(), this._remoteConfigSubscription = void 0, null === (JD = this._surveyEventReceiver) || void 0 === JD || JD.dispose(), this._surveyEventReceiver = null, null === (FD = this._surveyManager) || void 0 === FD || null === (kD = FD.dispose) || void 0 === kD || kD.call(FD), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((DD => {
          DD.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (sD = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === sD || sD.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((DD => clearTimeout(DD))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var DD, JD;
        null === (DD = this._surveyManager) || void 0 === DD || null === (JD = DD.clearInMemoryInProgressSurveyState) || void 0 === JD || JD.call(DD);
        try {
          var FD;
          null === (FD = this._surveyEventReceiver) || void 0 === FD || FD.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const DD = [];
          for (let JD = 0; JD < localStorage.length; JD++) {
            const FD = localStorage.key(JD);
            ((null == FD ? void 0 : FD.startsWith("seenSurvey_")) || (null == FD ? void 0 : FD.startsWith("inProgressSurvey_"))) && DD.push(FD)
          }
          DD.forEach((DD => localStorage.removeItem(DD)))
        } catch (DD) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const DD = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void hj.info("Already initializing surveys, skipping...");
        if (DD.disableSurveys) return void hj.info(Zt);
        if (DD.cookielessMode && this._configSource.isOptedOut()) return void hj.info("Not loading surveys in cookieless mode without consent.");
        const JD = this._configSource.getExtensions();
        if (!JD) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (qF(this._isSurveysEnabled) && !DD.advancedEnableSurveys) return;
        const FD = this._isSurveysEnabled || DD.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const DD = JD.generateSurveys;
          if (DD) return this._completeSurveyInitialization(DD, FD), void(this._isInitializingSurveys = !1);
          const kD = JD.loadExternalDependency;
          if (!kD) return this._handleSurveyLoadError(RJ), void(this._isInitializingSurveys = !1);
          kD((DD => {
            try {
              if (this._disposed) return;
              const JD = this._configSource.getExtensions();
              DD || !(null == JD ? void 0 : JD.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", DD) : this._completeSurveyInitialization(JD.generateSurveys, FD)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (DD) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", DD), DD
        }
      }
      _completeSurveyInitialization(DD, JD) {
        var FD, kD;
        if (this._disposed) return;
        this._surveyManager = DD(JD), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const sD = null === (FD = null !== (kD = this._client) && void 0 !== kD ? kD : this._initialClientState) || void 0 === FD ? void 0 : FD.kv.get(xJ);
        sD && this._registerEventOrActionBasedSurveys(sD), hj.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(DD, JD) {
        this._surveyInitializationFailed = !0, hj.error(DD, JD), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: DD
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: DD
        })
      }
      onSurveysLoaded(DD) {
        return this._surveyCallbacks.push(DD), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((JD => JD !== DD))
        }
      }
      getSurveys(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var FD;
        const kD = null !== (FD = this._client) && void 0 !== FD ? FD : this._initialClientState;
        if (!kD || this._disposed) return;
        if (this._config.disableSurveys) return hj.info(Zt), DD([]);
        const sD = kD.kv.get(xJ);
        if (sD && !JD) return DD(sD, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((JD => {
          let {
            surveys: FD,
            context: kD
          } = JD;
          this._disposed || DD(FD, kD)
        })).catch((DD => hj.error("Error in survey callback", DD)));
        const UD = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: kD.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((DD => {
          try {
            return this._handleSurveyResponse(kD, DD)
          } catch (DD) {
            return hj.error("Error processing surveys response", DD), this._handleSurveyResponse(kD, {
              statusCode: 0,
              error: DD
            })
          }
        }), (DD => this._handleSurveyResponse(kD, {
          statusCode: 0,
          error: DD
        })));
        this._getSurveysInFlightPromise = UD;
        const xD = () => {
          this._getSurveysInFlightPromise === UD && (this._getSurveysInFlightPromise = null)
        };
        UD.then((JD => {
          xD(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(JD.context), DD(JD.surveys, JD.context))
        }), xD).catch((DD => hj.error("Error in survey callback", DD)))
      }
      _sendSurveysRequest(DD, JD) {
        const FD = this._client;
        return FD ? FD.sendRequest(DD, JD) : new Promise((DD => DD({
          statusCode: 0,
          error: new Error(Ct)
        })))
      }
      _handleSurveyResponse(DD, JD) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Ct
          }
        };
        const FD = JD.statusCode;
        if (200 !== FD || !JD.json) {
          const DD = `Surveys API could not be loaded, status: ${FD}`;
          return 0 !== FD ? hj.error(DD) : JD.error || hj.warn(DD), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: DD
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const kD = JD.json.surveys || [];
        return DD.kv.set({
          [xJ]: kD,
          [dJ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(kD), {
          surveys: kD,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(DD) {
        var JD;
        const FD = DD.filter((DD => function(DD) {
          return !(!DD.start_date || DD.end_date)
        }(DD) && (sj(DD) || function(DD) {
          var JD;
          return !!(null === (JD = DD.conditions) || void 0 === JD || null === (JD = JD.actions) || void 0 === JD || null === (JD = JD.values) || void 0 === JD ? void 0 : JD.length)
        }(DD))));
        null === (JD = this._surveyEventReceiver) || void 0 === JD || JD.replace(FD)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var DD, JD;
        const FD = null === (DD = null !== (JD = this._client) && void 0 !== JD ? JD : this._initialClientState) || void 0 === DD ? void 0 : DD.kv.get(dJ);
        return VF(FD) && Date.now() - FD > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return VF(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(DD, JD) {
        var FD;
        const kD = {
          id: DD,
          current_iteration: null !== (FD = null == JD ? void 0 : JD.iteration) && void 0 !== FD ? FD : null
        };
        rj(kD);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (DD) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(DD) {
        for (const JD of this._surveyCallbacks) try {
          if (!DD.isLoaded) return JD([], DD);
          this.getSurveys(JD)
        } catch (DD) {
          hj.error("Error in survey callback", DD)
        }
      }
      getActiveMatchingSurveys(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!ZF(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(DD, JD);
        hj.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(DD) {
        var JD, FD;
        if (this._disposed) return () => {};
        const kD = {
          callback: DD,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(kD), this._startActiveMatchingSurveyConditions();
        const sD = null === (JD = null !== (FD = this._client) && void 0 !== FD ? FD : this._initialClientState) || void 0 === JD ? void 0 : JD.kv.get(xJ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !sD && !ZF(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(kD, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(kD), () => {
          var DD;
          kD.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((DD => DD !== kD)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (DD = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === DD || DD.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var DD, JD, FD;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (DD = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== DD || (this._activeMatchingSurveyConditionsUnsubscribe = null === (JD = (FD = this._configSource).onMatchingConditionsChanged) || void 0 === JD ? void 0 : JD.call(FD, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(DD, JD) {
        if (this._disposed || !DD.active) return;
        const FD = ++DD.revision,
          kD = kD => {
            if (!this._disposed && DD.active && FD === DD.revision) try {
              const FD = null != JD ? JD : {
                  isLoaded: !0
                },
                sD = JSON.stringify([kD, FD]);
              if (sD === DD.lastResult) return;
              DD.lastResult = sD, DD.callback(kD, FD)
            } catch (DD) {
              hj.error("Error in active matching surveys callback", DD)
            }
          };
        try {
          JD && !JD.isLoaded ? kD([]) : this.getActiveMatchingSurveys(kD)
        } catch (DD) {
          hj.error("Error in active matching surveys callback", DD)
        }
      }
      _getSurveyById(DD) {
        let JD = null;
        return this.getSurveys((FD => {
          var kD;
          JD = null !== (kD = FD.find((JD => JD.id === DD))) && void 0 !== kD ? kD : null
        })), JD
      }
      _checkSurveyEligibility(DD) {
        if (ZF(this._surveyManager)) return {
          eligible: !1,
          reason: Ct
        };
        const JD = "string" == typeof DD ? this._getSurveyById(DD) : DD;
        return JD ? this._surveyManager.checkSurveyEligibility(JD) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(DD) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (ZF(this._surveyManager)) return {
          eligible: !1,
          reason: Ct
        };
        const JD = "string" == typeof DD ? this._getSurveyById(DD) : DD;
        return JD ? this._surveyManager.checkSurveyRenderability(JD) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(DD) {
        if (ZF(this._surveyManager)) return hj.warn("init was not called"), {
          visible: !1,
          disabledReason: Ct
        };
        const JD = this._checkSurveyRenderability(DD);
        return {
          visible: JD.eligible,
          disabledReason: JD.reason
        }
      }
      canRenderSurveyAsync(DD, JD) {
        return ZF(this._surveyManager) ? (hj.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Ct
        })) : new Promise((FD => {
          this.getSurveys((JD => {
            var kD;
            const sD = null !== (kD = JD.find((JD => JD.id === DD))) && void 0 !== kD ? kD : null;
            if (sD) {
              const DD = this._checkSurveyRenderability(sD);
              FD({
                visible: DD.eligible,
                disabledReason: DD.reason
              })
            } else FD({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), JD)
        }))
      }
      renderSurvey(DD, JD, FD) {
        var kD;
        if (!this._configSource.isCapturing()) return;
        if (ZF(this._surveyManager)) return void hj.warn("init was not called");
        const sD = "string" == typeof DD ? this._getSurveyById(DD) : DD;
        if (!(null == sD ? void 0 : sD.id)) return void hj.warn("Survey not found");
        if (!Gj.includes(sD.type)) return void hj.warn(`Surveys of type ${sD.type} cannot be rendered in the app`);
        const UD = null == AJ ? void 0 : AJ.querySelector(JD);
        if (UD) {
          if (null === (kD = sD.appearance) || void 0 === kD ? void 0 : kD.surveyPopupDelaySeconds) {
            hj.info(`Rendering survey ${sD.id} with delay of ${sD.appearance.surveyPopupDelaySeconds} seconds`);
            const DD = setTimeout((() => {
              var JD, kD;
              this._renderTimeouts.delete(DD), !this._disposed && this._configSource.isCapturing() && (hj.info(`Rendering survey ${sD.id} with delay of ${null===(JD=sD.appearance)||void 0===JD?void 0:JD.surveyPopupDelaySeconds} seconds`), null === (kD = this._surveyManager) || void 0 === kD || kD.renderSurvey(sD, UD, FD), hj.info(`Survey ${sD.id} rendered`))
            }), 1e3 * sD.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(DD)
          }
          this._surveyManager.renderSurvey(sD, UD, FD)
        } else hj.warn("Survey element not found")
      }
      displaySurvey(DD, JD) {
        var FD;
        if (!this._configSource.isCapturing()) return;
        if (ZF(this._surveyManager)) return void hj.warn("init was not called");
        const kD = this._getSurveyById(DD);
        if (!kD) return void hj.warn("Survey not found");
        let sD = kD;
        if ((null === (FD = kD.appearance) || void 0 === FD ? void 0 : FD.surveyPopupDelaySeconds) && JD.ignoreDelay && (sD = fs(fs({}, kD), {}, {
            appearance: fs(fs({}, kD.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), JD.displayType !== Kp && JD.initialResponses && hj.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === JD.ignoreConditions) {
          const DD = this._checkSurveyEligibility(kD);
          if (!DD.eligible) return void hj.warn("Survey is not eligible to be displayed: ", DD.reason)
        }
        JD.displayType !== Ep ? this._surveyManager.handlePopoverSurvey(sD, JD) : this.renderSurvey(sD, JD.selector, JD.properties)
      }
      cancelPendingSurvey(DD) {
        ZF(this._surveyManager) ? hj.warn("init was not called") : this._surveyManager.cancelSurvey(DD)
      }
      handlePageUnload() {
        var DD, JD;
        null === (DD = this._surveyManager) || void 0 === DD || null === (JD = DD.handlePageUnload) || void 0 === JD || JD.call(DD)
      }
    };

    function bt(DD, JD, FD) {
      if (ZF(DD)) return !1;
      switch (FD) {
        case "exact":
          return DD === JD;
        case "contains": {
          const FD = JD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(FD, "i").test(DD)
        }
        case "regex":
          try {
            return new RegExp(JD).test(DD)
          } catch (DD) {
            return !1
          }
        default:
          return !1
      }
    }
    var Tt = class {
        constructor(DD) {
          this._instance = DD, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new wz, this._checkStep = (DD, JD) => this._checkStepEvent(DD, JD) && this._checkStepUrl(DD, JD) && this._checkStepElement(DD, JD) && this._checkStepProperties(DD, JD), this._checkStepEvent = (DD, JD) => !(null == JD ? void 0 : JD.event) || (null == DD ? void 0 : DD.event) === (null == JD ? void 0 : JD.event)
        }
        init() {
          var DD, JD;
          qF(null === (DD = this._instance) || void 0 === DD ? void 0 : DD._addCaptureHook) || (this._captureHookUnsubscribe = null === (JD = this._instance) || void 0 === JD ? void 0 : JD._addCaptureHook(((DD, JD) => {
            this.on(DD, JD)
          })))
        }
        dispose() {
          var DD, JD;
          null === (DD = this._captureHookUnsubscribe) || void 0 === DD || DD.call(this), this._captureHookUnsubscribe = void 0, null === (JD = this._instance) || void 0 === JD || null === (JD = JD.autocapture) || void 0 === JD || JD.setElementSelectors(new Set, this), this._debugEventEmitter = new wz
        }
        register(DD) {
          var JD, FD;
          if (!qF(null === (JD = this._instance) || void 0 === JD ? void 0 : JD._addCaptureHook) && (DD.forEach((DD => {
              var JD;
              this._actionRegistry.add(DD), null === (JD = DD.steps) || void 0 === JD || JD.forEach((DD => {
                this._actionEvents.add((null == DD ? void 0 : DD.event) || "")
              }))
            })), null === (FD = this._instance) || void 0 === FD ? void 0 : FD.autocapture)) {
            const DD = new Set;
            this._actionRegistry.forEach((JD => {
              var FD;
              null === (FD = JD.steps) || void 0 === FD || FD.forEach((JD => {
                (null == JD ? void 0 : JD.selector) && DD.add(JD.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(DD, this)
          }
        }
        replace(DD) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(DD)
        }
        on(DD, JD) {
          null != JD && 0 != DD.length && (this._actionEvents.has(DD) || this._actionEvents.has(JD.event)) && this._actionRegistry.forEach((DD => {
            this._checkAction(JD, DD) && this._debugEventEmitter.emit("actionCaptured", DD.name)
          }))
        }
        _addActionHook(DD) {
          this.onAction("actionCaptured", (JD => DD(JD)))
        }
        _checkAction(DD, JD) {
          if (null == (null == JD ? void 0 : JD.steps)) return !1;
          for (const FD of JD.steps)
            if (this._checkStep(DD, FD)) return !0;
          return !1
        }
        onAction(DD, JD) {
          return this._debugEventEmitter.on(DD, JD)
        }
        _checkStepUrl(DD, JD) {
          if (null == JD ? void 0 : JD.url) {
            var FD;
            const kD = null == DD || null === (FD = DD.properties) || void 0 === FD ? void 0 : FD.$current_url;
            if (!kD || "string" != typeof kD) return !1;
            if (!bt(kD, JD.url, JD.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(DD, JD) {
          return !!this._checkStepHref(DD, JD) && !!this._checkStepText(DD, JD) && !!this._checkStepSelector(DD, JD)
        }
        _checkStepHref(DD, JD) {
          var FD;
          if (!(null == JD ? void 0 : JD.href)) return !0;
          const kD = this._getElementsList(DD);
          if (kD.length > 0) return kD.some((DD => bt(DD.href, JD.href, JD.href_matching || "exact")));
          const sD = (null == DD || null === (FD = DD.properties) || void 0 === FD ? void 0 : FD.$elements_chain) || "";
          return !!sD && bt(function(DD) {
            const JD = DD.match(/(?::|")href="(.*?)"/);
            return JD ? JD[1] : ""
          }(sD), JD.href, JD.href_matching || "exact")
        }
        _checkStepText(DD, JD) {
          var FD;
          if (!(null == JD ? void 0 : JD.text)) return !0;
          const kD = this._getElementsList(DD);
          if (kD.length > 0) return kD.some((DD => bt(DD.text, JD.text, JD.text_matching || "exact") || bt(DD.$el_text, JD.text, JD.text_matching || "exact")));
          const sD = (null == DD || null === (FD = DD.properties) || void 0 === FD ? void 0 : FD.$elements_chain) || "";
          return !!sD && (UD = function(DD) {
            const JD = [],
              FD = /(?::|")text="(.*?)"/g;
            let kD;
            for (; !ZF(kD = FD.exec(DD));) JD.includes(kD[1]) || JD.push(kD[1]);
            return JD
          }(sD), xD = JD.text, dD = JD.text_matching || "exact", UD.some((DD => bt(DD, xD, dD))));
          var UD, xD, dD
        }
        _checkStepSelector(DD, JD) {
          var FD, kD;
          if (!(null == JD ? void 0 : JD.selector)) return !0;
          const sD = null == DD || null === (FD = DD.properties) || void 0 === FD ? void 0 : FD.$element_selectors;
          if (null == sD ? void 0 : sD.includes(JD.selector)) return !0;
          const UD = (null == DD || null === (kD = DD.properties) || void 0 === kD ? void 0 : kD.$elements_chain) || "";
          if (JD.selector_regex && UD) try {
            return new RegExp(JD.selector_regex).test(UD)
          } catch (DD) {
            return !1
          }
          return !1
        }
        _getElementsList(DD) {
          var JD;
          return null == (null == DD || null === (JD = DD.properties) || void 0 === JD ? void 0 : JD.$elements) ? [] : null == DD ? void 0 : DD.properties.$elements
        }
        _checkStepProperties(DD, JD) {
          return !(null == JD ? void 0 : JD.properties) || 0 === JD.properties.length || uj(JD.properties.reduce(((DD, JD) => {
            const FD = LF(JD.value) ? JD.value.map(String) : null != JD.value ? [String(JD.value)] : [];
            return DD[JD.key] = {
              values: FD,
              operator: JD.operator || "exact"
            }, DD
          }), {}), null == DD ? void 0 : DD.properties)
        }
      },
      it = class {
        constructor(DD, JD) {
          var FD, kD;
          this._pendingActivatedItems = [], this._instance = DD, this._onActivationChanged = JD, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (FD = this._instance) || void 0 === FD || null === (kD = FD.onSessionId) || void 0 === kD ? void 0 : kD.call(FD, (DD => this._onSessionIdChanged(DD)))
        }
        _shouldPersistArmedActivation(DD) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(DD) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(DD, JD) {
          return !!DD && uj(DD.propertyFilters, null == JD ? void 0 : JD.properties)
        }
        _buildEventToItemMap(DD, JD) {
          const FD = new Map;
          return DD.forEach((DD => {
            var kD;
            null === (kD = DD.conditions) || void 0 === kD || null === (kD = kD[JD]) || void 0 === kD || null === (kD = kD.values) || void 0 === kD || kD.forEach((JD => {
              if (null == JD ? void 0 : JD.name) {
                const kD = FD.get(JD.name) || [];
                kD.push(DD.id), FD.set(JD.name, kD)
              }
            }))
          })), FD
        }
        _getMatchingItems(DD, JD, FD) {
          const kD = (FD === np ? this._eventToItems : this._cancelEventToItems).get(DD);
          let sD = [];
          return this._getItems((DD => {
            sD = DD.filter((DD => null == kD ? void 0 : kD.includes(DD.id)))
          })), sD.filter((kD => {
            var sD;
            const UD = null === (sD = kD.conditions) || void 0 === sD || null === (sD = sD[FD]) || void 0 === sD || null === (sD = sD.values) || void 0 === sD ? void 0 : sD.find((JD => JD.name === DD));
            return this._doesEventMatchFilter(UD, JD)
          }))
        }
        register(DD) {
          this._register(DD, !1)
        }
        replace(DD) {
          this._register(DD, !0)
        }
        _register(DD, JD) {
          var FD;
          qF(null === (FD = this._instance) || void 0 === FD ? void 0 : FD._addCaptureHook) || (this._setupEventBasedItems(DD, JD), this._setupActionBasedItems(DD, JD))
        }
        _setupActionBasedItems(DD, JD) {
          const FD = DD.filter((DD => {
            var JD;
            return null === (JD = DD.conditions) || void 0 === JD || null === (JD = JD.actions) || void 0 === JD || null === (JD = JD.values) || void 0 === JD ? void 0 : JD.length
          }));
          var kD;
          if (JD && this._actionToItems.clear(), 0 === FD.length) return void(JD && (null === (kD = this._actionMatcher) || void 0 === kD || kD.replace([])));
          this._actionMatcher || (this._actionMatcher = new Tt(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((DD => this.onAction(DD))));
          const sD = [];
          FD.forEach((DD => {
            var JD;
            null === (JD = DD.conditions) || void 0 === JD || null === (JD = JD.actions) || void 0 === JD || JD.values.forEach((JD => {
              if (sD.push(JD), JD.name) {
                var FD;
                const kD = null !== (FD = this._actionToItems.get(JD.name)) && void 0 !== FD ? FD : [];
                kD.includes(DD.id) || kD.push(DD.id), this._actionToItems.set(JD.name, kD)
              }
            }))
          })), JD ? this._actionMatcher.replace(sD) : this._actionMatcher.register(sD)
        }
        _mergeItemMaps(DD, JD) {
          JD.forEach(((JD, FD) => {
            var kD;
            const sD = null !== (kD = DD.get(FD)) && void 0 !== kD ? kD : [];
            JD.forEach((DD => {
              sD.includes(DD) || sD.push(DD)
            })), DD.set(FD, sD)
          }))
        }
        _setupEventBasedItems(DD, JD) {
          var FD, kD;
          const sD = DD.filter((DD => {
              var JD, FD;
              return (null === (JD = DD.conditions) || void 0 === JD ? void 0 : JD.events) && (null === (FD = DD.conditions) || void 0 === FD || null === (FD = FD.events) || void 0 === FD || null === (FD = FD.values) || void 0 === FD ? void 0 : FD.length) > 0
            })),
            UD = DD.filter((DD => {
              var JD, FD;
              return (null === (JD = DD.conditions) || void 0 === JD ? void 0 : JD.cancelEvents) && (null === (FD = DD.conditions) || void 0 === FD || null === (FD = FD.cancelEvents) || void 0 === FD || null === (FD = FD.values) || void 0 === FD ? void 0 : FD.length) > 0
            })),
            xD = this._buildEventToItemMap(DD, np),
            dD = this._buildEventToItemMap(DD, qp);
          JD ? (this._eventToItems = xD, this._cancelEventToItems = dD) : (this._mergeItemMaps(this._eventToItems, xD), this._mergeItemMaps(this._cancelEventToItems, dD)), (0 !== sD.length || 0 !== UD.length || DD.some((DD => {
            var JD;
            return null === (JD = DD.conditions) || void 0 === JD || null === (JD = JD.actions) || void 0 === JD || null === (JD = JD.values) || void 0 === JD ? void 0 : JD.length
          }))) && (null !== (FD = this._captureHookUnsubscribe) && void 0 !== FD || (this._captureHookUnsubscribe = null === (kD = this._instance) || void 0 === kD ? void 0 : kD._addCaptureHook(((DD, JD) => {
            this.onEvent(DD, JD)
          }))))
        }
        onEvent(DD, JD) {
          var FD, kD;
          const sD = this._getLogger(),
            UD = (null == JD || null === (FD = JD.properties) || void 0 === FD ? void 0 : FD.$survey_id) || (null == JD || null === (kD = JD.properties) || void 0 === kD ? void 0 : kD.$product_tour_id);
          if (UD && this.getActivatedIds().includes(UD)) {
            const FD = this._activationOutcome(DD, UD, JD);
            if ("consume" === FD) return sD.info("event consumed activated item, removing it", {
              event: DD,
              itemId: UD
            }), void this._deactivateItems([UD]);
            if ("persist" === FD) return sD.info("shown item promoted to persisted activation", {
              event: DD,
              itemId: UD
            }), this._persistActivation(UD), void this._clearActivationTimestamps([UD])
          }
          if (this._cancelEventToItems.has(DD)) {
            const FD = this._getMatchingItems(DD, JD, qp);
            FD.length > 0 && (sD.info("cancel event matched, cancelling items", {
              event: DD,
              itemsToCancel: FD.map((DD => DD.id))
            }), this._deactivateItems(FD.map((DD => DD.id))), FD.forEach((DD => this._cancelPendingItem(DD.id))))
          }
          if (!this._eventToItems.has(DD)) return;
          sD.info("event name matched", {
            event: DD,
            eventPayload: JD,
            items: this._eventToItems.get(DD)
          });
          const xD = this._getMatchingItems(DD, JD, np);
          this._activateItems(xD.map((DD => DD.id)))
        }
        onAction(DD) {
          this._actionToItems.has(DD) && this._activateItems(this._actionToItems.get(DD) || [])
        }
        _activateItems(DD) {
          var JD, FD;
          if (0 === DD.length) return;
          const kD = !!(null === (JD = this._instance) || void 0 === JD || null === (FD = JD.get_session_id) || void 0 === FD ? void 0 : FD.call(JD)),
            sD = [];
          for (const UD of DD) kD && this._shouldPersistArmedActivation(UD) ? this._persistActivation(UD) && this._recordActivationTimestamp(UD) : sD.push(UD);
          sD.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...sD])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(DD) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((JD => JD !== DD));
          const JD = this._getPersistedActivatedIds();
          return !JD.includes(DD) && (this._setActivatedItems([...JD, DD]), this._stampActivationSession(), !0)
        }
        _deactivateItems(DD) {
          const JD = new Set(DD);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((DD => !JD.has(DD)));
          const FD = this._getRawPersistedActivatedIds(),
            kD = FD.filter((DD => !JD.has(DD)));
          kD.length !== FD.length && (this._setActivatedItems(kD), 0 === kD.length && this._clearActivationSession()), this._clearActivationTimestamps(DD), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var DD;
            null === (DD = this._onActivationChanged) || void 0 === DD || DD.call(this)
          } catch (DD) {
            this._getLogger().error("Error while handling activated items change", DD)
          }
        }
        _getRawActivationTimestamps() {
          var DD;
          const JD = this._getActivationTimestampsKey();
          if (!JD) return {};
          const FD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.props[JD];
          return FD && "object" == typeof FD ? FD : {}
        }
        _recordActivationTimestamp(DD) {
          if (!this._getActivationTimestampsKey()) return;
          const JD = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(fs(fs({}, JD), {}, {
            [DD]: Date.now()
          }))
        }
        _clearActivationTimestamps(DD) {
          if (!this._getActivationTimestampsKey()) return;
          const JD = this._getRawActivationTimestamps(),
            FD = {};
          let kD = !1;
          for (const [sD, UD] of Object.entries(JD)) DD.includes(sD) ? kD = !0 : FD[sD] = UD;
          kD && (nF(FD) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(FD))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(DD) {
          if (!this._getPersistedActivatedIds().includes(DD)) return;
          const JD = this._getRawActivationTimestamps()[DD];
          return VF(JD) ? JD : void 0
        }
        _getRawPersistedActivatedIds() {
          var DD;
          const JD = this._getActivatedKey();
          return (null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.props[JD]) || []
        }
        _getPersistedActivatedIds() {
          var DD, JD, FD;
          const kD = this._getRawPersistedActivatedIds();
          if (0 === kD.length) return [];
          const sD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.props[this._getActivatedSessionKey()],
            UD = null === (JD = this._instance) || void 0 === JD || null === (FD = JD.get_session_id) || void 0 === FD ? void 0 : FD.call(JD);
          return UD && sD === UD ? kD : []
        }
        _stampActivationSession() {
          var DD, JD;
          const FD = null === (DD = this._instance) || void 0 === DD || null === (JD = DD.get_session_id) || void 0 === JD ? void 0 : JD.call(DD);
          FD && this._setActivatedSession(FD)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(DD) {
          var JD;
          const FD = null === (JD = this._instance) || void 0 === JD || null === (JD = JD.persistence) || void 0 === JD ? void 0 : JD.props[this._getActivatedSessionKey()];
          if (FD && FD !== DD) {
            const DD = this._getRawPersistedActivatedIds(),
              JD = this._getRawActivationTimestamps();
            DD.length > 0 && (this._setActivatedItems([]), DD.filter((DD => VF(JD[DD]))).forEach((DD => this._cancelPendingItem(DD)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), DD.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((DD => !this._isItemPermanentlyIneligible(DD)))
        }
        dispose() {
          var DD, JD, FD;
          null === (DD = this._sessionIdUnsubscribe) || void 0 === DD || DD.call(this), this._sessionIdUnsubscribe = void 0, null === (JD = this._captureHookUnsubscribe) || void 0 === JD || JD.call(this), this._captureHookUnsubscribe = void 0, null === (FD = this._actionMatcher) || void 0 === FD || FD.dispose(), this._actionMatcher = void 0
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
      mt = class extends it {
        constructor(DD, JD) {
          super(DD, JD)
        }
        _getActivatedKey() {
          return uJ
        }
        _getActivatedSessionKey() {
          return pJ
        }
        _getActivationTimestampsKey() {
          return zJ
        }
        _writeActivationTimestamps(DD) {
          var JD;
          null === (JD = this._instance) || void 0 === JD || null === (JD = JD.persistence) || void 0 === JD || JD.register({
            $surveys_activated_timestamps: DD
          })
        }
        _clearActivationTimestampsStore() {
          var DD;
          null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD || DD.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(DD) {
          var JD;
          let FD;
          this._getItems((JD => {
            FD = JD.find((JD => JD.id === DD))
          }));
          const kD = null == FD || null === (JD = FD.appearance) || void 0 === JD ? void 0 : JD.surveyPopupDelaySeconds;
          return VF(kD) && kD > 0
        }
        _getShownEventName() {
          return Zp
        }
        _getItems(DD) {
          var JD;
          null === (JD = this._instance) || void 0 === JD || JD.getSurveys(DD)
        }
        _cancelPendingItem(DD) {
          var JD;
          null === (JD = this._instance) || void 0 === JD || JD.cancelPendingSurvey(DD)
        }
        _getLogger() {
          return hj
        }
        _setActivatedItems(DD) {
          var JD;
          null === (JD = this._instance) || void 0 === JD || null === (JD = JD.persistence) || void 0 === JD || JD.register({
            $surveys_activated: DD
          })
        }
        _setActivatedSession(DD) {
          var JD;
          null === (JD = this._instance) || void 0 === JD || null === (JD = JD.persistence) || void 0 === JD || JD.register({
            $surveys_activated_session: DD
          })
        }
        _clearActivatedSession() {
          var DD;
          null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD || DD.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(DD, JD, FD) {
          var kD;
          if (DD === bp && !1 === (null == FD || null === (kD = FD.properties) || void 0 === kD ? void 0 : kD.$survey_completed)) return "ignore";
          let sD;
          return this._getItems((DD => {
            sD = DD.find((DD => DD.id === JD))
          })), !sD || function(DD) {
            var JD;
            return sj(DD) && !!(null === (JD = DD.conditions) || void 0 === JD || null === (JD = JD.events) || void 0 === JD ? void 0 : JD.repeatedActivation) || "always" === DD.schedule
          }(sD) ? DD === Zp ? "consume" : "ignore" : DD === Zp ? "persist" : DD === Vp || DD === bp ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Kt = class {
        constructor(DD) {
          this._instance = DD
        }
        initialize() {}
        get(DD) {
          if ("string" == typeof DD) return this._instance.get_property(DD);
          const JD = {};
          for (const FD of DD) {
            const DD = this._instance.get_property(FD);
            qF(DD) || (JD[FD] = DD)
          }
          return JD
        }
        set(DD, JD) {
          this._instance.register("string" == typeof DD ? {
            [DD]: JD
          } : DD)
        }
        remove(DD) {
          "string" != typeof DD ? DD.forEach((DD => this._instance.unregister(DD))) : this._instance.unregister(DD)
        }
      },
      Et = class {
        constructor(DD) {
          this._instance = DD
        }
        get() {
          const DD = this._instance.config;
          return {
            disableSurveys: DD.disable_surveys,
            cookielessMode: !!DD.cookieless_mode,
            advancedEnableSurveys: DD.advanced_enable_surveys,
            requestTimeoutMs: DD.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const DD = null == dF ? void 0 : dF.__PosthogExtensions__;
          if (!DD) return;
          const {
            generateSurveys: JD,
            loadExternalDependency: FD
          } = DD;
          return {
            generateSurveys: JD ? DD => JD(this._instance, DD) : void 0,
            loadExternalDependency: FD ? DD => FD(this._instance, "surveys", DD) : void 0
          }
        }
        createEventReceiver(DD) {
          return new mt(this._instance, DD)
        }
        onMatchingConditionsChanged(DD) {
          const JD = this._instance._addCaptureHook((JD => {
              "$pageview" !== JD && JD !== Zp && JD !== Vp && JD !== bp || DD()
            })),
            FD = () => DD();
          wx(XJ, "PHSurveyShown", FD);
          let kD = !1;
          const sD = this._instance.onFeatureFlags((() => {
            kD && DD()
          }));
          return kD = !0, () => {
            kD = !1, JD(), sD(), null == XJ || XJ.removeEventListener("PHSurveyShown", FD)
          }
        }
      };
    const Yt = (null == XJ ? void 0 : XJ.location) ? Pu(XJ.location.hash, "__posthog") || Pu(location.hash, "state") : null,
      Mt = "_postHogToolbarParams",
      Nt = Rx("[Toolbar]"),
      Rt = Rx("[FeatureFlags]"),
      Ht = Rx("[FeatureFlags]", {
        debugEnabled: !0
      }),
      ot = "\" failed. Feature flags didn't load in time.",
      gt = [502, 504],
      vt = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Pt = "connection_error",
      lt = DD => {
        const JD = {};
        for (let FD = 0; DD.length > FD; FD++) JD[DD[FD]] = !0;
        return JD
      },
      Ot = DD => {
        const JD = {};
        for (const [FD, kD] of vx(DD || {})) kD && (JD[FD] = kD);
        return JD
      };
    var Qt = class {
      constructor(DD) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Rt, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const DD = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, DD && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var DD, JD;
          const FD = this._refreshIntervalMs,
            kD = null !== (DD = this._dueRefreshIntervalMs) && void 0 !== DD ? DD : FD;
          qF(FD) || qF(kD) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (JD = this._lastRefreshAt) && void 0 !== JD ? JD : 0) < kD || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? FD : Math.min(2 * kD, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var DD;
          "visible" === (null === (DD = this._document) || void 0 === DD ? void 0 : DD.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = DD
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(DD) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (DD) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = DD, this._logger = DD.logger.createLogger("[FeatureFlags]"), ct(DD.kv.initialize(), (() => {
          this._initializingClient === DD && (this._initializingClient = void 0, this._client = DD, this._finishSetup(DD))
        }))
      }
      _finishSetup(DD) {
        var JD;
        if (this._client === DD) return this._window && wx(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = DD.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (JD = this._crossTabPersistence) || void 0 === JD ? void 0 : JD.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var DD;
        const JD = this._config.refreshIntervalMs,
          FD = !this._config.remoteRequestsDisabled && this._document && !qF(JD) && JD > 0 ? JD : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = FD), FD !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), qF(FD) || (this._refreshIntervalMs = FD, this._dueRefreshIntervalMs = FD, this._scheduleNextRefresh(), (null === (DD = this._document) || void 0 === DD ? void 0 : DD.addEventListener) && (wx(this._document, fD, this._onVisibilityChange), Hx(vt, (DD => {
          wx(this._document, DD, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        qF(this._refreshIntervalMs) || (qF(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var DD, JD;
        qF(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (DD = this._document) || void 0 === DD || null === (JD = DD.removeEventListener) || void 0 === JD || JD.call(DD, "visibilitychange", this._onVisibilityChange), Hx(vt, (DD => {
          var JD, FD;
          null === (JD = this._document) || void 0 === JD || null === (FD = JD.removeEventListener) || void 0 === FD || FD.call(JD, DD, this._onUserInteraction, {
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
        var DD, JD, FD;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "yD"), this._settleReloads(this._activeReloads, "yD"), this._client && (this._clearDebouncer(), null === (DD = this._dynamicProperties) || void 0 === DD || DD.dispose(), this._dynamicProperties = void 0, null === (JD = this._crossTabPersistenceUnsubscribe) || void 0 === JD || JD.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (FD = this._window) || void 0 === FD || FD.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(DD) {
        var JD;
        return this._bootstrapState && DD in this._bootstrapState ? this._bootstrapState[DD] : null === (JD = this._client) || void 0 === JD ? void 0 : JD.kv.get(DD)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var DD;
        return !qF(null === (DD = this._client) || void 0 === DD ? void 0 : DD.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(DD) {
        this._persist((() => {
          var JD;
          return null === (JD = this._client) || void 0 === JD ? void 0 : JD.kv.set(DD)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(DD, JD, FD) {
        if (!this._crossTabPersistence || !DD.$enabled_feature_flags) return;
        const kD = this._prop("$enabled_feature_flags") || {},
          sD = DD.$enabled_feature_flags || {},
          UD = JD.flags || JD.featureFlags,
          xD = JD.flags ? Object.entries(JD.flags).filter((DD => {
            let [, JD] = DD;
            return !(null == JD ? void 0 : JD.failed)
          })).map((DD => {
            let [JD] = DD;
            return JD
          })) : [],
          pD = !!JD.errorsWhileComputingFlags && !!JD.flags,
          yD = pD ? xD : FD && !LF(UD) ? Object.keys(UD || {}) : Array.from(new Set([...Object.keys(kD), ...Object.keys(sD)])),
          hD = this._prop("$feature_flag_payloads") || {},
          rD = DD.$feature_flag_payloads || {},
          GD = pD || FD ? yD : Array.from(new Set([...Object.keys(hD), ...Object.keys(rD)])),
          LD = !pD && !FD,
          SD = !!LD || yD,
          fD = !!LD || GD,
          nD = {
            [dD]: SD,
            [eD]: SD,
            [BD]: fD
          };
        DD.$feature_flag_details && (nD[uD] = SD);
        for (const dD of [jD, zD, tD]) qF(DD[dD]) || (nD[dD] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(nD)
      }
      _remove(DD) {
        this._persist((() => {
          var JD;
          return null === (JD = this._client) || void 0 === JD ? void 0 : JD.kv.remove(DD)
        }))
      }
      _persist(DD) {
        try {
          DD()
        } catch (DD) {
          this._logger.error("Failed to update feature flag persistence", DD)
        }
      }
      _rebuildEventProperties() {
        const DD = {};
        for (const kD of [dD, BD, jD, LD]) {
          const JD = this._prop(kD);
          qF(JD) || (DD[kD] = JD)
        }
        this._baseEventProperties = DD;
        const JD = fs({}, DD),
          FD = this._prop(eD);
        if (FD)
          for (const [kD, sD] of Object.entries(FD)) JD[`$feature/${kD}`] = sD;
        this._eventPropertiesWithFlagValues = JD
      }
      _isCacheStale() {
        const DD = this._config.cacheTtlMs;
        if (!DD || 0 >= DD) return !1;
        const JD = this._prop(zD);
        return "number" != typeof JD || Date.now() - JD > DD
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const DD = this._config.evaluationContexts;
        return (null == DD ? void 0 : DD.length) ? DD.filter((DD => {
          const JD = DD && "string" == typeof DD && DD.trim().length > 0;
          return JD || this._logger.error("Invalid evaluation context found:", DD, "Expected non-empty string"), JD
        })) : []
      }
      _getValidFlagKeys() {
        const DD = this._config.flagKeys;
        if (!qF(DD)) return DD.filter((DD => {
          const JD = DD && "string" == typeof DD && DD.trim().length > 0;
          return JD || this._logger.error("Invalid flag key found:", DD, "Expected non-empty string"), JD
        }))
      }
      initialize() {
        var DD, JD;
        const FD = this._config,
          kD = null !== (DD = null === (JD = FD.bootstrap) || void 0 === JD ? void 0 : JD.featureFlags) && void 0 !== DD ? DD : {};
        if (Object.keys(kD).length) {
          var sD, UD;
          const DD = null !== (sD = null === (UD = FD.bootstrap) || void 0 === UD ? void 0 : UD.featureFlagPayloads) && void 0 !== sD ? sD : {},
            JD = Object.keys(kD).filter((DD => !qF(kD[DD]))).reduce(((DD, JD) => (DD[JD] = kD[JD], DD)), {}),
            xD = Object.keys(DD).filter((DD => JD[DD])).reduce(((JD, FD) => (JD[FD] = DD[FD], JD)), {});
          return this._receivedFeatureFlags({
            featureFlags: JD,
            featureFlagPayloads: xD
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(DD, JD, FD) {
        var kD, sD;
        const UD = (null == FD ? void 0 : FD.merge) && null !== (kD = this._prop("$enabled_feature_flags")) && void 0 !== kD ? kD : {},
          xD = (null == FD ? void 0 : FD.merge) && null !== (sD = this._prop("$feature_flag_payloads")) && void 0 !== sD ? sD : {},
          dD = fs(fs({}, UD), DD),
          uD = fs(fs({}, xD), JD),
          pD = {};
        for (const [zD, jD] of Object.entries(dD)) pD[zD] = {
          key: zD,
          enabled: rU(jD),
          variant: GU(jD),
          reason: void 0,
          metadata: qF(null == uD ? void 0 : uD[zD]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: uD[zD]
          }
        };
        this._receivedFeatureFlags({
          flags: pD
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const DD = this._prop(uD),
          JD = this._prop(LD),
          FD = this._prop(SD);
        if (!FD && !JD) return DD || {};
        const kD = gx({}, DD || {}),
          sD = [...new Set([...Object.keys(FD || {}), ...Object.keys(JD || {})])];
        for (const dD of sD) {
          var UD, xD;
          const DD = kD[dD],
            sD = null == JD ? void 0 : JD[dD],
            uD = qF(sD) ? null !== (UD = null == DD ? void 0 : DD.enabled) && void 0 !== UD && UD : !!sD,
            pD = qF(sD) ? null == DD ? void 0 : DD.variant : "string" == typeof sD ? sD : void 0,
            zD = null == FD ? void 0 : FD[dD],
            jD = fs(fs({}, DD), {}, {
              enabled: uD,
              variant: uD ? null != pD ? pD : null == DD ? void 0 : DD.variant : void 0
            });
          uD !== (null == DD ? void 0 : DD.enabled) && (jD.original_enabled = null == DD ? void 0 : DD.enabled), pD !== (null == DD ? void 0 : DD.variant) && (jD.original_variant = null == DD ? void 0 : DD.variant), zD && (jD.metadata = fs(fs({}, null == DD ? void 0 : DD.metadata), {}, {
            payload: zD,
            original_payload: null == DD || null === (xD = DD.metadata) || void 0 === xD ? void 0 : xD.payload
          })), kD[dD] = jD
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: DD,
          overriddenPayloads: FD,
          finalDetails: kD
        }), this._override_warning = !0), kD
      }
      getAllFeatureFlags() {
        const DD = this.getFlagVariants(),
          JD = this.getFlagPayloads();
        return Object.keys(DD).map((FD => {
          const kD = DD[FD];
          return {
            key: FD,
            enabled: rU(kD),
            variant: GU(kD),
            payload: hU(JD[FD])
          }
        }))
      }
      getFlagVariants() {
        const DD = this._prop(eD),
          JD = this._prop(LD);
        if (!JD) return DD || {};
        const FD = gx({}, DD || {}),
          kD = Object.keys(JD);
        for (let sD = 0; kD.length > sD; sD++) FD[kD[sD]] = JD[kD[sD]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: DD,
          overriddenFlags: JD,
          finalFlags: FD
        }), this._override_warning = !0), FD
      }
      getFlagPayloads() {
        const DD = this._prop(BD),
          JD = this._prop(SD);
        if (!JD) return DD || {};
        const FD = gx({}, DD || {}),
          kD = Object.keys(JD);
        for (let sD = 0; kD.length > sD; sD++) FD[kD[sD]] = JD[kD[sD]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: DD,
          overriddenPayloads: JD,
          finalPayloads: FD
        }), this._override_warning = !0), FD
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((DD => {
          try {
            DD()
          } catch (DD) {
            this._logger.error("Error while running feature flags reloading callback", DD)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((DD => {
          this._pendingReloads.add(DD), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(DD, JD) {
        DD.forEach((DD => DD({
          status: JD
        }))), DD.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(DD) {
        return this._reloadingHandlers.push(DD), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((JD => JD !== DD))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(DD) {
        this.$anon_distinct_id = DD
      }
      setReloadingPaused(DD) {
        this._reloadingDisabled = DD
      }
      resetFlagCallReported() {
        this._remove(rD)
      }
      _callFlagsEndpoint(DD) {
        var JD;
        this._clearDebouncer();
        const FD = this._client;
        if (!FD || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const kD = {
          token: FD.projectToken,
          distinct_id: FD.distinctId,
          groups: FD.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: fs(fs(fs({}, FD.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: FD.library.name,
            $lib_version: FD.library.version
          }),
          group_properties: this._prop(yD),
          timezone: Mu()
        };
        qF(FD.deviceId) || (kD.$device_id = FD.deviceId), ((null == DD ? void 0 : DD.disableFlags) || this._config.featureFlagsDisabled) && (kD.disable_flags = !0);
        const sD = this._getValidEvaluationEnvironments();
        sD.length && (kD.evaluation_contexts = sD);
        const UD = this._getValidFlagKeys();
        qF(UD) || (kD.flag_keys = UD);
        const xD = this._config.onlyEvaluateSurveyFeatureFlags,
          dD = "/flags/?v=2" + (xD ? "&only_evaluate_survey_feature_flags=true" : ""),
          uD = this._requestGeneration,
          zD = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = zD, this._requestInFlight = !0;
        const jD = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          tD = DD => {
            var JD, FD;
            const sD = null !== (JD = DD.json) && void 0 !== JD ? JD : {},
              UD = 200 !== DD.statusCode;
            if (this._requestInFlight = !1, uD !== this._requestGeneration) return void jD();
            if (this._trackStatusZeroReachability(DD.statusCode), UD || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), kD.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(zD, "skipped");
            this._flagsLoadedFromRemote = !UD;
            const dD = [];
            DD.error ? dD.push(DD.error instanceof Error && "AbortError" === DD.error.name ? "timeout" : DD.error instanceof Error ? Pt : "unknown_error") : 200 !== DD.statusCode && dD.push(`api_error_${DD.statusCode}`), sD.errorsWhileComputingFlags && dD.push("errors_while_computing_flags");
            const tD = !!(null === (FD = sD.quotaLimited) || void 0 === FD ? void 0 : FD.includes("feature_flags"));
            tD && dD.push("quota_limited"), this._set({
              [pD]: dD
            }), tD ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : kD.disable_flags || this._receivedFeatureFlags(sD, UD, {
              partialResponse: xD
            }), this._settleReloads(zD, kD.disable_flags ? "skipped" : dD.length || !sD.flags && !sD.featureFlags ? "error" : "loaded"), jD()
          },
          eD = DD => {
            this._requestInFlight = !1, uD === this._requestGeneration ? (this._set({
              [pD]: [Pt]
            }), this._logger.error("Feature flag request failed", DD), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(zD, "error"), jD()) : jD()
          };
        let hD = null !== (JD = this._config.requestMaxRetries) && void 0 !== JD ? JD : 1;
        const rD = () => hD > 0 && uD === this._requestGeneration,
          GD = () => {
            if (uD !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(zD, "skipped"), void jD();
            try {
              FD.sendRequest(dD, {
                target: "flags",
                method: "POST",
                body: kD,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((DD => {
                if ((DD => gt.includes(DD.statusCode) || (DD => 0 === DD.statusCode && DD.error instanceof Error && "AbortError" === DD.error.name)(DD))(DD) && rD()) return hD--, void setTimeout(GD, 500);
                tD(DD)
              })).catch(eD)
            } catch (DD) {
              eD(DD)
            }
          };
        GD()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return au(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(DD) {
        this._consecutiveStatusZeroFailures = Ru(DD, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var FD;
        if (JD.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + DD + ot);
        if (this._checkAndTriggerStaleRefresh()) return;
        const kD = this.getFeatureFlagResult(DD, JD);
        return null !== (FD = null == kD ? void 0 : kD.variant) && void 0 !== FD ? FD : null == kD ? void 0 : kD.enabled
      }
      getFeatureFlagDetails(DD) {
        return this.getFlagsWithDetails()[DD]
      }
      getFeatureFlagPayload(DD) {
        const JD = this.getFeatureFlagResult(DD, {
          send_event: !1
        });
        return null == JD ? void 0 : JD.payload
      }
      getFeatureFlagResult(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JD.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + DD + ot);
        if (this._checkAndTriggerStaleRefresh()) return;
        const FD = this.getFlagVariants(),
          kD = DD in FD,
          sD = FD[DD],
          UD = this.getFlagPayloads()[DD],
          xD = String(sD),
          dD = this._prop("$feature_flag_request_id") || void 0,
          uD = this._prop("$feature_flag_evaluated_at") || void 0;
        let pD, zD = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var jD;
          const DD = null === (jD = this._client) || void 0 === jD || null === (jD = jD.session) || void 0 === jD ? void 0 : jD.sessionId,
            JD = this._prop(GD);
          DD && DD !== JD && (zD = {}, pD = DD)
        }
        if (!JD.send_event && "send_event" in JD) pD && this._set({
          [rD]: zD,
          [GD]: pD
        });
        else if (DD in zD && zD[DD].includes(xD)) pD && this._set({
          [rD]: zD,
          [GD]: pD
        });
        else {
          var tD, eD, yD, hD, BD, LD, SD, fD, nD, qD, ID, cD, CD;
          LF(zD[DD]) ? zD[DD].push(xD) : zD[DD] = [xD], this._set(fs({
            [rD]: zD
          }, pD ? {
            [GD]: pD
          } : {}));
          const JD = this.getFeatureFlagDetails(DD),
            FD = [...null !== (tD = this._prop("$feature_flag_errors")) && void 0 !== tD ? tD : []];
          qF(sD) && FD.push("flag_missing");
          const kD = {
            $feature_flag: DD,
            $feature_flag_response: sD,
            $feature_flag_payload: null != UD ? UD : null,
            $feature_flag_request_id: dD,
            $feature_flag_evaluated_at: uD,
            $feature_flag_bootstrapped_response: null !== (eD = null === (yD = this._config.bootstrap) || void 0 === yD || null === (yD = yD.featureFlags) || void 0 === yD ? void 0 : yD[DD]) && void 0 !== eD ? eD : null,
            $feature_flag_bootstrapped_payload: null !== (hD = null === (BD = this._config.bootstrap) || void 0 === BD || null === (BD = BD.featureFlagPayloads) || void 0 === BD ? void 0 : BD[DD]) && void 0 !== hD ? hD : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          qF(null == JD || null === (LD = JD.metadata) || void 0 === LD ? void 0 : LD.has_experiment) || (kD.$feature_flag_has_experiment = JD.metadata.has_experiment), qF(null == JD || null === (SD = JD.metadata) || void 0 === SD ? void 0 : SD.version) || (kD.$feature_flag_version = JD.metadata.version);
          const jD = null !== (fD = null == JD || null === (nD = JD.reason) || void 0 === nD ? void 0 : nD.description) && void 0 !== fD ? fD : null == JD || null === (qD = JD.reason) || void 0 === qD ? void 0 : qD.code;
          jD && (kD.$feature_flag_reason = jD), (null == JD || null === (ID = JD.metadata) || void 0 === ID ? void 0 : ID.id) && (kD.$feature_flag_id = JD.metadata.id), qF(null == JD ? void 0 : JD.original_variant) && qF(null == JD ? void 0 : JD.original_enabled) || (kD.$feature_flag_original_response = qF(JD.original_variant) ? JD.original_enabled : JD.original_variant), (null == JD || null === (cD = JD.metadata) || void 0 === cD ? void 0 : cD.original_payload) && (kD.$feature_flag_original_payload = null == JD || null === (CD = JD.metadata) || void 0 === CD ? void 0 : CD.original_payload), FD.length && (kD.$feature_flag_error = FD.join(",")), this._captureFeatureFlagCalled(kD)
        }
        return kD ? {
          key: DD,
          enabled: !!sD,
          variant: "string" == typeof sD ? sD : void 0,
          payload: hU(UD)
        } : void 0
      }
      _captureFeatureFlagCalled(DD) {
        try {
          var JD;
          null === (JD = this._client) || void 0 === JD || JD.capture("$feature_flag_called", DD)
        } catch (DD) {
          this._logger.error("Failed to capture feature flag call", DD)
        }
      }
      getRemoteConfigPayload(DD, JD) {
        this._getRemoteConfigPayload(DD, JD)
      }
      _getRemoteConfigPayload(DD, JD) {
        var FD = this;
        return gF((function*() {
          const kD = FD._client;
          if (!kD) return;
          const sD = {
              distinct_id: kD.distinctId,
              token: kD.projectToken,
              person_properties: {
                $lib: kD.library.name,
                $lib_version: kD.library.version
              }
            },
            UD = FD._getValidEvaluationEnvironments();
          UD.length && (sD.evaluation_contexts = UD);
          const xD = FD._getValidFlagKeys();
          let dD;
          qF(xD) || (sD.flag_keys = xD);
          try {
            var uD;
            const JD = null === (uD = (yield kD.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: sD,
              compression: FD._config.compression,
              sentAt: "body",
              timeoutMs: FD._config.requestTimeoutMs
            })).json) || void 0 === uD ? void 0 : uD.featureFlagPayloads;
            dD = (null == JD ? void 0 : JD[DD]) || void 0
          } catch (DD) {
            return void FD._logger.error("Remote config feature flag request failed", DD)
          }
          try {
            JD(dD)
          } catch (DD) {
            FD._logger.error("Remote config feature flag callback failed", DD)
          }
        }))()
      }
      isFeatureEnabled(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JD.fresh && !this._flagsLoadedFromRemote) return JD.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + DD + ot), JD.defaultValue;
        const FD = this.getFeatureFlag(DD, JD);
        return qF(FD) ? JD.defaultValue : !!FD
      }
      addFeatureFlagsHandler(DD) {
        this.featureFlagEventHandlers.push(DD)
      }
      removeFeatureFlagsHandler(DD) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((JD => JD !== DD))
      }
      receivedFeatureFlags(DD, JD, FD) {
        this._receivedFeatureFlags(DD, JD, FD)
      }
      _receivedFeatureFlags(DD, JD, FD) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const kD = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            sD = arguments.length > 4 ? arguments[4] : void 0,
            UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Rt;
          const xD = ((DD, JD) => {
              const FD = DD.flags;
              if (FD) {
                const JD = Object.fromEntries(Object.keys(FD).map((DD => {
                    var JD;
                    return [DD, null !== (JD = FD[DD].variant) && void 0 !== JD ? JD : FD[DD].enabled]
                  }))),
                  kD = Object.fromEntries(Object.keys(FD).filter((DD => FD[DD].enabled)).filter((DD => {
                    var JD;
                    return !qF(null === (JD = FD[DD].metadata) || void 0 === JD ? void 0 : JD.payload)
                  })).map((DD => {
                    var JD;
                    return [DD, null === (JD = FD[DD].metadata) || void 0 === JD ? void 0 : JD.payload]
                  })));
                return fs(fs({}, DD), {}, {
                  featureFlags: JD,
                  featureFlagPayloads: kD
                })
              }
              return DD.featureFlags && JD.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), DD
            })(DD, UD),
            pD = xD.flags,
            yD = xD.featureFlags,
            hD = xD.featureFlagPayloads;
          if (!yD) return;
          const rD = DD.requestId,
            GD = DD.evaluatedAt;
          if (LF(yD)) {
            UD.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const DD = {};
            if (yD)
              for (let JD = 0; yD.length > JD; JD++) DD[yD[JD]] = !0;
            return {
              [dD]: yD,
              [eD]: DD,
              [tD]: !1
            }
          }
          let LD = yD,
            SD = hD,
            fD = pD;
          if (null == sD ? void 0 : sD.partialResponse) {
            const DD = Object.keys(LD),
              sD = SD || {};
            LD = fs(fs({}, JD), LD), SD = fs(fs({}, FD), sD), DD.forEach((DD => {
              DD in sD || null == SD || delete SD[DD]
            })), fD = fs(fs({}, kD), fD)
          } else if (DD.errorsWhileComputingFlags)
            if (pD) {
              const DD = new Set(Object.keys(pD).filter((DD => {
                var JD;
                return !(null === (JD = pD[DD]) || void 0 === JD ? void 0 : JD.failed)
              })));
              LD = fs(fs({}, JD), Object.fromEntries(Object.entries(LD).filter((JD => {
                let [FD] = JD;
                return DD.has(FD)
              }))));
              const sD = Object.fromEntries(Object.entries(SD || {}).filter((JD => {
                let [FD] = JD;
                return DD.has(FD)
              })));
              SD = fs(fs({}, FD), sD), DD.forEach((DD => {
                DD in sD || null == SD || delete SD[DD]
              })), fD = fs(fs({}, kD), Object.fromEntries(Object.entries(fD || {}).filter((JD => {
                let [FD] = JD;
                return DD.has(FD)
              }))))
            } else LD = fs(fs({}, JD), LD), SD = fs(fs({}, FD), SD), fD = fs(fs({}, kD), fD);
          return fs(fs({
            [dD]: Object.keys(Ot(LD)),
            [eD]: LD || {},
            [BD]: SD || {},
            [uD]: fD || {},
            [tD]: !0 === DD.minimalFlagCalledEvents
          }, rD ? {
            [jD]: rD
          } : {}), GD ? {
            [zD]: GD
          } : {})
        }(DD, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), FD, this._logger);
        if (kD)
          if (!1 === (null == FD ? void 0 : FD.persist)) {
            const DD = !qF(this._client.kv.get(eD));
            this._bootstrapState = kD, DD || this._set(kD)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(kD, DD, !!(null == FD ? void 0 : FD.partialResponse)), this._set(kD);
        else JD && this._fallBackToPersistedFlags();
        JD || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(JD)
      }
      override(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: DD,
          suppressWarning: JD
        })
      }
      overrideFeatureFlags(DD) {
        this._overrideFeatureFlags(DD)
      }
      _overrideFeatureFlags(DD) {
        if (this._client) {
          if (!1 === DD) return this._remove([LD, SD]), this._fireFeatureFlagsCallbacks(), void Ht.info("All overrides cleared");
          if (LF(DD)) return this._set({
            [LD]: lt(DD)
          }), this._fireFeatureFlagsCallbacks(), void Ht.info("Flag overrides set", {
            flags: DD
          });
          if (DD && "object" == typeof DD && ("flags" in DD || "payloads" in DD)) {
            var JD;
            const FD = DD;
            this._override_warning = Boolean(null !== (JD = FD.suppressWarning) && void 0 !== JD && JD);
            const kD = {},
              sD = FD.flags,
              UD = FD.payloads;
            return sD && (kD[LD] = LF(sD) ? lt(sD) : sD), UD && (kD[SD] = UD), Object.keys(kD).length && this._set(kD), !1 === sD && !1 === UD ? this._remove([LD, SD]) : !1 === sD ? this._remove(LD) : !1 === UD && this._remove(SD), this._fireFeatureFlagsCallbacks(), !1 === sD ? Ht.info("Flag overrides cleared") : sD && Ht.info("Flag overrides set", {
              flags: sD
            }), void(!1 === UD ? Ht.info("Payload overrides cleared") : UD && Ht.info("Payload overrides set", {
              payloads: UD
            }))
          }
          if (DD && "object" == typeof DD) return this._set({
            [LD]: DD
          }), this._fireFeatureFlagsCallbacks(), void Ht.info("Flag overrides set", {
            flags: DD
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: DD
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(DD) {
        if (this.addFeatureFlagsHandler(DD), this._hasLoadedFlags) {
          const {
            flags: JD,
            flagVariants: FD
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            DD(JD, FD)
          } catch (DD) {
            this._logger.error("Error while running feature flags callback", DD)
          }
        }
        return () => this.removeFeatureFlagsHandler(DD)
      }
      updateEarlyAccessFeatureEnrollment(DD, JD, FD) {
        var kD;
        const sD = (this._prop("$early_access_features") || []).find((JD => JD.flagKey === DD)),
          UD = {
            [`$feature_enrollment/${DD}`]: JD
          },
          xD = {
            $feature_flag: DD,
            $feature_enrollment: JD,
            $set: UD
          };
        sD && (xD.$early_access_feature_name = sD.name), FD && (xD.$feature_enrollment_stage = FD);
        const uD = fs(fs({}, this.getFlagVariants()), {}, {
          [DD]: JD
        });
        null === (kD = this._crossTabPersistence) || void 0 === kD || kD.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [DD],
          $enabled_feature_flags: [DD],
          $stored_person_properties: Object.keys(UD)
        }), this._set({
          [dD]: Object.keys(Ot(uD)),
          [eD]: uD,
          [hD]: fs(fs({}, this._prop("$stored_person_properties") || {}), UD)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var pD;
          null === (pD = this._client) || void 0 === pD || pD.capture("$feature_enrollment_update", xD)
        } catch (DD) {
          this._logger.error("Failed to capture early access feature enrollment", DD)
        }
      }
      getEarlyAccessFeatures(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 ? arguments[2] : void 0;
        const kD = this._prop(xD);
        !kD || JD ? this._getEarlyAccessFeatures(DD, FD) : DD(kD)
      }
      _getEarlyAccessFeatures(DD, JD) {
        var FD = this;
        return gF((function*() {
          const kD = FD._client;
          if (!kD) return;
          const sD = JD ? `&${JD.map((DD=>`stage=${DD}`)).join("&")}` : "";
          let UD;
          try {
            const DD = yield kD.sendRequest(`/api/early_access_features/?token=${kD.projectToken}${sD}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!DD.json) return;
            UD = DD.json.earlyAccessFeatures, FD._set({
              [xD]: UD
            })
          } catch (DD) {
            return void FD._logger.error("Early access feature request failed", DD)
          }
          try {
            DD(UD)
          } catch (DD) {
            FD._logger.error("Early access feature callback failed", DD)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const DD = this.getFlags(),
          JD = this.getFlagVariants();
        return {
          flags: DD.filter((DD => JD[DD])),
          flagVariants: Object.keys(JD).filter((DD => JD[DD])).reduce(((DD, FD) => (DD[FD] = JD[FD], DD)), {})
        }
      }
      _fireFeatureFlagsCallbacks(DD) {
        this._rebuildEventProperties();
        const {
          flags: JD,
          flagVariants: FD
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((kD => {
          try {
            kD(JD, FD, {
              errorsLoading: DD
            })
          } catch (DD) {
            this._logger.error("Error while running feature flags callback", DD)
          }
        }))
      }
      setPersonPropertiesForFlags(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(DD, JD)
      }
      _setPersonPropertiesForFlags(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FD = this._prop("$stored_person_properties") || {},
          kD = (null == DD ? void 0 : DD.$set) || ((null == DD ? void 0 : DD.$set_once) ? {} : DD),
          sD = null == DD ? void 0 : DD.$set_once,
          UD = {};
        if (sD)
          for (const xD in sD)({}).hasOwnProperty.call(sD, xD) && (xD in FD || (UD[xD] = sD[xD]));
        this._set({
          [hD]: fs(fs(fs({}, FD), UD), kD)
        }), JD && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FD = fs({}, this._prop("$stored_person_properties") || {});
        DD.forEach((DD => {
          delete FD[DD]
        })), this._set({
          [hD]: FD
        }), JD && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(hD), DD && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FD = this._prop("$stored_group_properties") || {},
          kD = fs({}, FD);
        for (const sD of Object.keys(DD)) kD[sD] = fs(fs({}, FD[sD]), DD[sD]);
        this._set({
          [yD]: kD
        }), JD && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(DD) {
        if (DD) {
          const JD = this._prop("$stored_group_properties") || {};
          this._set({
            [yD]: fs(fs({}, JD), {}, {
              [DD]: {}
            })
          })
        } else this._remove(yD)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "yD"), this._settleReloads(this._activeReloads, "yD"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Xt = Rx("[FeatureFlags]");
    var wt = class {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(DD, JD)
      }
      update(DD, JD) {
        this._snapshot = ((DD, JD) => {
          var FD, kD, sD, UD, xD, dD, uD, pD;
          return {
            bootstrap: {
              featureFlags: null !== (FD = null === (kD = DD.bootstrap) || void 0 === kD ? void 0 : kD.featureFlags) && void 0 !== FD ? FD : void 0,
              featureFlagPayloads: null !== (sD = null === (UD = DD.bootstrap) || void 0 === UD ? void 0 : UD.featureFlagPayloads) && void 0 !== sD ? sD : void 0
            },
            remoteRequestsDisabled: JD,
            featureFlagsDisabled: !!DD.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!DD.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!DD.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: DD.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (xD = DD.remote_config_refresh_interval_ms) && void 0 !== xD ? xD : 3e5,
            idleRefreshBackoff: qF(DD.remote_config_refresh_interval_ms),
            requestTimeoutMs: DD.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (dD = DD.feature_flag_request_max_retries) && void 0 !== dD ? dD : 1),
            compression: DD.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (uD = null !== (pD = DD.evaluation_contexts) && void 0 !== pD ? pD : DD.evaluation_environments) && void 0 !== uD ? uD : [],
            flagKeys: LF(DD.flag_keys) ? DD.flag_keys : void 0
          }
        })(DD, JD), !DD.evaluation_environments || DD.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Xt.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), qF(DD.flag_keys) || LF(DD.flag_keys) || Xt.error("Invalid flag_keys found:", DD.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Wt = DD => YF(DD) && ("RangeError" === DD.name && 0 === DD.message.indexOf("Maximum call stack size exceeded") || "InternalError" === DD.name && "too much recursion" === DD.message),
      At = Rx("[Error tracking]"),
      De = "webkit-masked-url:",
      Je = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Fe = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", De],
      ke = ["__firefox__", "__gCrWeb"],
      se = "Refusing to render web experiment since the viewer is a likely bot",
      Ue = {
        icontains: (DD, JD) => JD.toLowerCase().indexOf(DD.toLowerCase()) > -1,
        not_icontains: (DD, JD) => -1 === JD.toLowerCase().indexOf(DD.toLowerCase()),
        regex: (DD, JD) => Uj(JD, DD),
        not_regex: (DD, JD) => !Uj(JD, DD),
        exact: (DD, JD) => JD === DD,
        is_not: (DD, JD) => JD !== DD
      },
      xe = Rx("[Conversations]"),
      de = "Conversations not available yet.";

    function ue(DD, JD) {
      var FD, kD, sD, UD, xD, dD, uD;
      const pD = null !== (FD = null == DD ? void 0 : DD.flushIntervalMs) && void 0 !== FD ? FD : 3e3,
        zD = null !== (kD = null == DD ? void 0 : DD.maxBufferSize) && void 0 !== kD ? kD : 100,
        jD = (null == JD ? void 0 : JD.consoleCapture) ? void 0 : null !== (sD = null == DD ? void 0 : DD.maxLogsPerInterval) && void 0 !== sD ? sD : 1e3,
        tD = qF(jD) ? Math.max(zD, 2048) : Math.max(zD, jD),
        eD = fs(fs({}, function() {
          let DD = "",
            JD = "";
          try {
            var FD;
            const kD = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              sD = null == kD || null === (FD = kD.navigator) || void 0 === FD ? void 0 : FD.userAgent;
            sD && ([DD, JD] = wk(sD))
          } catch (DD) {}
          return function(DD, JD) {
            const FD = function(DD) {
              if (DD) return {}.hasOwnProperty.call(nx, DD) ? nx[DD] : DD
            }(DD);
            return fs(fs({}, FD ? {
              "os.name": FD
            } : {}), JD ? {
              "os.version": JD
            } : {})
          }(DD, JD)
        }()), null == DD ? void 0 : DD.resourceAttributes);
      return {
        serviceName: null !== (UD = null !== (xD = null == eD ? void 0 : eD["service.name"]) && void 0 !== xD ? xD : null == DD ? void 0 : DD.serviceName) && void 0 !== UD ? UD : null == JD ? void 0 : JD.serviceNameDefault,
        serviceVersion: null !== (dD = null == eD ? void 0 : eD["service.version"]) && void 0 !== dD ? dD : null == DD ? void 0 : DD.serviceVersion,
        environment: null !== (uD = null == eD ? void 0 : eD["deployment.environment"]) && void 0 !== uD ? uD : null == DD ? void 0 : DD.environment,
        resourceAttributes: eD,
        beforeSend: null == DD ? void 0 : DD.beforeSend,
        flushIntervalMs: pD,
        maxBufferSize: zD,
        maxQueueSize: tD,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: pD,
        maxLogsPerInterval: jD,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const pe = ["debug", "log", "warn", "error", "info"],
      ze = DD => {
        for (; null == DD ? void 0 : DD.__rrweb_original__;) DD = DD.__rrweb_original__;
        return DD
      },
      je = "console",
      te = "__posthogHandledLogsRequestError",
      ee = (DD, JD) => {
        const FD = DD instanceof Error ? DD : new Error(JD);
        return FD[te] = !0, FD
      },
      ye = DD => !!DD && "object" == typeof DD && !0 === DD[te];
    var he = class {
      get _coreLogger() {
        var DD = this;
        return fs(fs({}, this._logger), {}, {
          error: function() {
            for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
            FD.some(ye) || DD._logger.error(...FD)
          }
        })
      }
      constructor(DD, JD) {
        var FD;
        this._configSource = DD, this._getSdkContext = JD, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Rx("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var DD, JD;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (DD = this._core) || void 0 === DD || DD.onReconnect(), null === (JD = this._consoleCore) || void 0 === JD || JD.onReconnect())
        }, this._isLogsEnabled = !!(null === (FD = DD.get()) || void 0 === FD ? void 0 : FD.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (kD) {
            this._window = void 0
          }
          this._window && (wx(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(DD, JD, FD, kD) {
        this._listenForReconnect();
        const sD = ue(this._configSource.get(), FD);
        return [new mx(this._createHost(DD, JD), sD, this._coreLogger, (() => this._getSdkContext()), (DD => DD()), void 0, kD), sD]
      }
      _getCore() {
        const DD = this._configSource.get();
        var JD;
        return this._core && this._resolvedFrom === DD || (null === (JD = this._core) || void 0 === JD || JD.reset(), this._resolvedFrom = DD, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (DD => {
          this._queue = DD
        }))), this._core
      }
      _getConsoleCore() {
        const DD = this._configSource.get();
        var JD;
        return this._consoleCore && this._consoleResolvedFrom === DD || (null === (JD = this._consoleCore) || void 0 === JD || JD.reset(), this._consoleResolvedFrom = DD, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (DD => {
          this._consoleQueue = DD
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, je)), this._consoleCore
      }
      setup(DD) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = DD, this._logger = DD.logger.createLogger("[logs]"), ct(DD.kv.initialize(), (() => {
          this._disposed || this._finishSetup(DD)
        }))
      }
      _finishSetup(DD) {
        var JD;
        this._listenForReconnect(), (null === (JD = this._configSource.get()) || void 0 === JD ? void 0 : JD.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && DD.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let FD = !1;
        const kD = DD.onRemoteConfig((DD => {
          var JD;
          FD = DD.ok && !0 === (null === (JD = DD.config.logs) || void 0 === JD ? void 0 : JD.captureConsoleLogs), this.onRemoteConfig(DD)
        }));
        this._disposed ? kD.dispose() : (this._remoteConfigSubscription = kD, FD || this.loadIfEnabled())
      }
      dispose() {
        var DD, JD, FD, kD, sD, UD, xD;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (DD = this._remoteConfigSubscription) || void 0 === DD || DD.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (JD = this._window) || void 0 === JD || JD.removeEventListener("online", this._onReconnect), null === (FD = this._consoleLogsDispose) || void 0 === FD || FD.call(this), this._consoleLogsDispose = void 0, null === (kD = this._core) || void 0 === kD || kD.clearQueue(), null === (sD = this._consoleCore) || void 0 === sD || sD.clearQueue(), null === (UD = this._core) || void 0 === UD || UD.reset(), null === (xD = this._consoleCore) || void 0 === xD || xD.reset())
      }
      onRemoteConfig(DD) {
        var JD, FD;
        if (this._disposed) return;
        const kD = DD.ok ? null === (JD = DD.config.logs) || void 0 === JD ? void 0 : JD.captureConsoleLogs : void 0;
        ZF(kD) ? this._stopRecorderStartedByPersistedHint() : (null === (FD = this._client) || void 0 === FD || FD.kv.set(this._configSource.captureHintKey, !!kD), kD ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var DD, JD, FD, kD;
        this._stopConsoleRecorder(), null === (DD = this._core) || void 0 === DD || DD.clearQueue(), this._queue = [], null === (JD = this._core) || void 0 === JD || JD.reset(), null === (FD = this._consoleCore) || void 0 === FD || FD.clearQueue(), this._consoleQueue = [], null === (kD = this._consoleCore) || void 0 === kD || kD.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(DD) {
        !this._disposed && this._client && this._getCore().captureLog(DD)
      }
      captureConsoleLog(DD) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(DD)
      }
      captureBufferedConsoleLog(DD, JD, FD) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(DD, {
          context: JD,
          occurredAtMs: FD
        })
      }
      _onOptOut() {
        var DD;
        this._stopConsoleRecorder(), null === (DD = this._consoleCore) || void 0 === DD || DD.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var DD, JD = this;
        if (this._isRecordingConsole || !(null === (DD = this._window) || void 0 === DD ? void 0 : DD.console)) return;
        const FD = ue(this._configSource.get()).maxBufferSize;
        let kD = !0;
        this._consoleRecorderUnpatchers.push((() => {
          kD = !1
        }));
        for (const sD of pe) {
          let UD;
          try {
            UD = ze(this._window.console[sD])
          } catch (DD) {
            continue
          }
          UD && this._consoleRecorderUnpatchers.push(dt(this._window.console, sD, (DD => {
            const xD = function() {
              for (var UD = arguments.length, xD = new Array(UD), dD = 0; dD < UD; dD++) xD[dD] = arguments[dD];
              try {
                kD && JD._recordConsoleEntry(sD, xD, FD)
              } catch (sD) {}
              return DD.apply(JD._window.console, xD)
            };
            return xD.__rrweb_original__ = UD, xD
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(DD, JD, FD) {
        var kD;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== JD.length)
          if (null === (kD = this._client) || void 0 === kD ? void 0 : kD.canCapture) {
            if (FD > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: DD,
                  args: JD,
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
          for (const DD of this._consoleRecorderUnpatchers) DD();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const DD = this._consoleBuffer;
        return this._stopConsoleRecorder(), DD
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (DD, JD) => this.captureLog({
            body: DD,
            level: "trace",
            attributes: JD
          }),
          debug: (DD, JD) => this.captureLog({
            body: DD,
            level: "debug",
            attributes: JD
          }),
          info: (DD, JD) => this.captureLog({
            body: DD,
            level: "info",
            attributes: JD
          }),
          warn: (DD, JD) => this.captureLog({
            body: DD,
            level: "warn",
            attributes: JD
          }),
          error: (DD, JD) => this.captureLog({
            body: DD,
            level: "error",
            attributes: JD
          }),
          fatal: (DD, JD) => this.captureLog({
            body: DD,
            level: "fatal",
            attributes: JD
          })
        }), this._capture_logger
      }
      flushLogs(DD) {
        this._client && (DD ? this._flushViaTransport(DD) : (this._core && this._core.flush().catch((DD => this._logFlushError(DD))), this._consoleCore && this._consoleCore.flush().catch((DD => this._logFlushError(DD)))))
      }
      flush() {
        var DD = this;
        return gF((function*() {
          var JD, FD;
          const kD = null === (JD = DD._core) || void 0 === JD ? void 0 : JD.flush().catch((JD => DD._logFlushError(JD))),
            sD = null === (FD = DD._consoleCore) || void 0 === FD ? void 0 : FD.flush().catch((JD => DD._logFlushError(JD)));
          yield kD, yield sD
        }))()
      }
      _logFlushError(DD) {
        ye(DD) || this._logger.error("PostHog logs flush failed:", DD)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const DD = this._getConsoleLoader();
        if (DD) {
          this._isLoading = !0;
          try {
            DD(((DD, JD) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (DD || !JD) this._logger.error("Could not load logs script", DD), this._stopConsoleRecorder();
                else {
                  const DD = this._takeConsoleBuffer();
                  this._consoleLogsDispose = JD.initialize(this._client), this._isLoaded = !0, DD.length > 0 && JD.replay(this._client, DD)
                }
            }))
          } catch (DD) {
            throw this._isLoading = !1, DD
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(DD, JD) {
        const FD = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !FD.canCapture
          },
          getPersistedProperty: JD => JD === uF.LogsQueue ? DD() : void 0,
          setPersistedProperty(DD, FD) {
            DD === uF.LogsQueue && JD(null != FD ? FD : [])
          },
          _sendLogsBatch: DD => this._sendLogsBatch(DD),
          getLibraryId: () => FD.library.name,
          getLibraryVersion: () => FD.library.version
        }
      }
      _sendLogsBatch(DD) {
        return new Promise((JD => {
          if (au(this._consecutiveStatusZeroFailures, 3)) return void JD({
            kind: "fatal",
            error: ee(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let FD = !1;
          const kD = DD => {
              FD || (FD = !0, clearTimeout(sD), JD(DD))
            },
            sD = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), kD({
                kind: "retry-later",
                error: ee(void 0, "logs request timed out")
              })
            }), 9e4),
            UD = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: DD,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((DD => {
            var JD;
            const FD = DD.statusCode;
            this._trackEndpointReachability(FD, UD), FD >= 200 && 300 > FD ? kD({
              kind: "ok"
            }) : 413 === FD ? kD({
              kind: "too-large"
            }) : 0 !== FD && 408 !== FD && 429 !== FD && 500 > FD ? kD({
              kind: "fatal",
              error: new Error(`logs request failed with status ${FD}`)
            }) : 0 === FD ? (DD.error || this._logger.warn("Logs request failed before receiving an HTTP response"), kD({
              kind: "retry-later",
              error: ee(DD.error, "logs request failed before receiving an HTTP response")
            })) : kD({
              kind: "retry-later",
              error: null !== (JD = DD.error) && void 0 !== JD ? JD : new Error(`logs request failed with status ${FD}`)
            })
          }), (DD => {
            kD({
              kind: "retry-later",
              error: DD
            })
          }))
        }))
      }
      _trackEndpointReachability(DD, JD) {
        (0 !== DD || JD) && (this._consecutiveStatusZeroFailures = Ru(DD, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(DD) {
        this._queue.length > 0 && this._drainQueueViaTransport(DD, this._queue, this._resolvedConfig, this._client.library.name, (DD => {
          this._queue = DD
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(DD, this._consoleQueue, this._consoleResolvedConfig, je, (DD => {
          this._consoleQueue = DD
        }))
      }
      _drainQueueViaTransport(DD, JD, FD, kD, sD) {
        if (0 === JD.length) return;
        const UD = JD.map((DD => DD.record));
        sD([]);
        const xD = Vx(UD, Zx(FD, this._client.library.name, this._client.library.version), kD, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: xD,
          compression: "best-available",
          transport: DD,
          timeoutMs: 6e4
        }).catch((DD => this._logFlushError(DD)))
      }
    };
    const re = Rx("[NetworkMetrics]"),
      Ge = () => {
        var DD;
        return (null == XJ || null === (DD = XJ.performance) || void 0 === DD ? void 0 : DD.now) ? XJ.performance.now() : Date.now()
      },
      Be = {
        "http:": 80,
        "https:": 443
      },
      Le = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Se = (DD, JD) => {
        var FD;
        const kD = String(JD);
        return {
          method: String(DD).toUpperCase(),
          url: (null === (FD = ou(kD)) || void 0 === FD ? void 0 : FD.href) || kD
        }
      },
      fe = function(DD, JD, FD, kD, sD, UD) {
        let xD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var dD, uD;
          const pD = sD();
          if (!pD) return;
          const zD = FD || void 0,
            jD = Ge() - kD,
            tD = ou(JD.url);
          if (tD && "http:" !== tD.protocol && "https:" !== tD.protocol) return;
          const eD = {
              url: (null == tD ? void 0 : tD.href) || JD.url,
              method: JD.method
            },
            yD = SF(pD.name) ? pD.name(eD) : IF(pD.name) ? pD.name : "http.client.request.duration";
          if (!yD) return;
          const hD = xD && !zD ? void 0 : ((DD, JD) => DD ? 400 > DD ? void 0 : String(DD) : (null == JD ? void 0 : JD.name) || "_OTHER")(zD, UD),
            rD = fs(fs(fs(fs(fs({}, (DD => {
              const JD = Le.has(DD) ? DD : "_OTHER";
              return fs({
                "http.request.method": JD
              }, "_OTHER" === JD && DD !== JD ? {
                "http.request.method_original": DD
              } : {})
            })(eD.method)), tD ? (DD => {
              return {
                "server.address": DD.hostname.startsWith("[") && DD.hostname.endsWith("]") ? DD.hostname.slice(1, -1) : DD.hostname,
                "server.port": Number(DD.port) || Be[DD.protocol],
                "url.scheme": DD.protocol.slice(0, -1),
                "url.template": (JD = DD.pathname, JD.split("/").map((DD => (DD => /^\d+$/.test(DD) || DD.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(DD))(DD) ? ":id" : DD)).join("/"))
              };
              var JD
            })(tD) : {}), zD ? {
              "http.response.status_code": zD
            } : {}), hD ? {
              "error.type": hD
            } : {}), null === (dD = pD.attributes) || void 0 === dD ? void 0 : dD.call(pD, eD, {
              status: zD,
              durationMs: jD
            }));
          null === (uD = DD.metrics) || void 0 === uD || uD.histogram(yD, jD, {
            unit: "ms",
            attributes: rD
          })
        } catch (DD) {
          re.error("Failed to record network metric", DD)
        }
      },
      ne = () => {},
      qe = (DD, JD) => SF(null == XJ ? void 0 : XJ.fetch) ? dt(XJ, "fetch", (FD => function() {
        for (var kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
        const xD = Ge(),
          dD = FD.apply(this, sD);
        if (!JD()) return dD;
        try {
          var uD, pD, zD;
          const [FD, kD] = sD, UD = Se(null !== (uD = null !== (pD = null == kD ? void 0 : kD.method) && void 0 !== pD ? pD : null == FD ? void 0 : FD.method) && void 0 !== uD ? uD : "GET", null !== (zD = null == FD ? void 0 : FD.url) && void 0 !== zD ? zD : FD);
          return dD.then((FD => (fe(DD, UD, null == FD ? void 0 : FD.status, xD, JD, void 0, !0), FD)), (FD => {
            throw fe(DD, UD, void 0, xD, JD, FD), FD
          }))
        } catch (DD) {
          return re.error("Failed to observe fetch", DD), dD
        }
      })) : ne,
      Ie = (DD, JD) => {
        var FD;
        const kD = null == XJ || null === (FD = XJ.XMLHttpRequest) || void 0 === FD ? void 0 : FD.prototype;
        if (!kD) return ne;
        const sD = new WeakMap,
          UD = dt(kD, "open", (DD => function() {
            for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
            try {
              (() => qz.has(this))() || sD.set(this, Se(FD[0], FD[1]))
            } catch (DD) {
              re.error("Failed to observe XHR open", DD)
            }
            return DD.apply(this, FD)
          })),
          xD = dt(kD, "send", (FD => function() {
            let kD;
            try {
              const FD = sD.get(this);
              if (FD && JD()) {
                const sD = Ge();
                kD = () => {
                  this.removeEventListener("loadend", kD), fe(DD, FD, this.status, sD, JD)
                }, wx(this, "loadend", kD)
              }
            } catch (DD) {
              re.error("Failed to observe XHR send", DD)
            }
            try {
              for (var UD = arguments.length, xD = new Array(UD), dD = 0; dD < UD; dD++) xD[dD] = arguments[dD];
              return FD.apply(this, xD)
            } catch (DD) {
              throw kD && this.removeEventListener("loadend", kD), DD
            }
          }));
        return () => {
          UD(), xD()
        }
      },
      ce = new WeakMap,
      Ce = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Ze = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Ve(DD) {
      if (DD) return !0 === DD ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== DD.intent,
        model: !1 !== DD.model
      }
    }

    function be(DD, JD) {
      return {}.hasOwnProperty.call(DD, JD)
    }

    function Te(DD, JD) {
      const FD = Object.create(DD);
      return JD && Object.defineProperty(FD, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: JD
      }), FD
    }

    function ie(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!IF(DD)) return;
      const kD = DD.trim();
      return kD ? (FD ? function(DD, JD) {
        return function(DD) {
          return DD.length >= 10240 && (TU.test(DD) || function(DD) {
            const JD = KU.exec(DD);
            if (!JD) return !1;
            let FD;
            try {
              FD = decodeURIComponent(DD.slice(JD[0].length))
            } catch (DD) {
              return !1
            }
            return EU.test(FD.replace(/[\r\n]/g, ""))
          }(DD) || mU.test(DD) && iU.test(DD))
        }(DD) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(DD, JD, FD) {
          const kD = 4 * FD.maxStringLength;
          if (DD.length > kD) {
            const sD = JD(DD.slice(0, function(DD, JD) {
              let FD = JD;
              for (; FD > 0 && !aU.test(DD[FD - 1]);) FD--;
              return FD
            }(DD, kD)));
            if (sD.length >= 2 * FD.maxStringLength) return sD + FD.truncationSuffix
          }
          return JD(DD)
        }(DD, (DD => function(DD) {
          return zx(DD, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(DD) {
          let JD = DD.replace(lU, " ");
          return JD = JD.replace(OU, bU), JD = JD.replace(QU, bU), JD = JD.replace(XU, `$1${bU}`), JD = JD.replace(WU, ex), JD = JD.replace(wU, bU), JD = JD.replace(Dx, `$1${bU}`), JD = JD.replace(Jx, `$1${bU}`), JD
        }(jx(DD)))), JD)
      }(kD, Ze) : kD).slice(0, JD) : void 0
    }

    function me(DD) {
      try {
        return fF(DD) && !0 === DD.isError
      } catch (DD) {
        return !1
      }
    }
    const Ke = {
        featureFlags: class extends Qt {
          constructor(DD) {
            const JD = new wt(DD.config, DD._shouldDisableFlags());
            super(JD), this.name = qj, this._instance = DD, this._mutableConfigSource = JD
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(DD, JD) {
            this._mutableConfigSource.update(DD, JD), this._onConfigUpdated()
          }
        }
      },
      Ee = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var DD;
            return !!(null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD ? void 0 : DD.isStarted)
          }
          get status() {
            var DD, JD;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (DD = null === (JD = this._lazyLoadedSessionRecording) || void 0 === JD ? void 0 : JD.status) && void 0 !== DD ? DD : this._recordingStatus
          }
          constructor(DD) {
            if (this._instance = DD, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = yt, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var DD, JD;
                if (!(null == AJ ? void 0 : AJ.visibilityState) || "visible" === AJ.visibilityState) return !0;
                const FD = null == XJ || null === (DD = XJ.performance) || void 0 === DD || null === (JD = DD.getEntriesByType) || void 0 === JD ? void 0 : JD.call(DD, "visibility-state");
                return !(null == FD ? void 0 : FD.length) || FD.some((DD => "visible" === DD.name))
              })(), this._onVisibilityChange = () => {
                var DD, JD;
                "visible" === (null == AJ ? void 0 : AJ.visibilityState) && (this._documentWasEverVisible = !0, null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || null === (JD = DD.setDocumentWasEverVisible) || void 0 === JD || JD.call(DD, !0))
              }, !this._instance.sessionManager) throw rt.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == AJ ? void 0 : AJ.addEventListener) && wx(AJ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: DD = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var JD;
            this._sessionRecordingDisposed = !0, null == AJ || null === (JD = AJ.removeEventListener) || void 0 === JD || JD.call(AJ, "visibilitychange", this._onVisibilityChange), DD ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var DD;
            const JD = !!(null === (DD = this._instance.get_property("$session_recording_remote_config")) || void 0 === DD ? void 0 : DD.enabled),
              FD = !this._config.disable_session_recording,
              kD = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return XJ && JD && FD && !kD
          }
          startIfEnabledOrStop(DD) {
            var JD;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (JD = this._lazyLoadedSessionRecording) || void 0 === JD ? void 0 : JD.isStarted)) return;
            const FD = !qF(Object.assign) && !qF(Array.from);
            this._isRecordingEnabled && FD ? (this._lazyLoadAndStart(DD), rt.info("starting")) : (this._recordingStatus = yt, this.stopRecording())
          }
          _lazyLoadAndStart(DD) {
            var JD, FD;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ht), (null == dF || null === (JD = dF.__PosthogExtensions__) || void 0 === JD || null === (JD = JD.rrweb) || void 0 === JD ? void 0 : JD.record) && (null === (FD = dF.__PosthogExtensions__) || void 0 === FD ? void 0 : FD.initSessionRecording)) this._onScriptLoaded(DD);
              else {
                var kD, sD;
                const JD = this._instance.sessionManager;
                null === (kD = dF.__PosthogExtensions__) || void 0 === kD || null === (sD = kD.loadExternalDependency) || void 0 === sD || sD.call(kD, this._instance, this._scriptName, (FD => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === JD) return FD ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), rt.error("could not load recorder", FD)) : void this._onScriptLoaded(DD);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var DD, JD;
            null === (DD = this._persistFlagsOnSessionListener) || void 0 === DD || DD.call(this), this._persistFlagsOnSessionListener = void 0, null === (JD = this._lazyLoadedSessionRecording) || void 0 === JD || JD.stop()
          }
          _discardRecording() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var JD, FD;
            null === (JD = this._persistFlagsOnSessionListener) || void 0 === JD || JD.call(this), this._persistFlagsOnSessionListener = void 0, null === (FD = this._lazyLoadedSessionRecording) || void 0 === FD || FD.discard({
              discardProducerEvents: DD
            })
          }
          _resetSampling() {
            var DD, JD;
            null === (DD = this._persistence) || void 0 === DD || DD.unregister("$session_is_sampled"), null === (JD = this._persistence) || void 0 === JD || JD.unregister("$replay_sample_rate")
          }
          _validateSampleRate(DD, JD) {
            if (ZF(DD)) return null;
            const FD = VF(DD) ? DD : parseFloat(DD);
            return "number" != typeof(kD = FD) || !Number.isFinite(kD) || 0 > kD || kD > 1 ? (rt.warn(`${JD} must be between 0 and 1. Ignoring invalid value:`, DD), null) : FD;
            var kD
          }
          _persistRemoteConfig(DD) {
            if (this._persistence) {
              var JD, FD;
              const kD = this._persistence,
                sD = () => {
                  var JD;
                  const FD = !1 === DD.sessionRecording ? void 0 : DD.sessionRecording,
                    sD = this._validateSampleRate(null === (JD = this._config.session_recording) || void 0 === JD ? void 0 : JD.sampleRate, "session_recording.sampleRate"),
                    UD = this._validateSampleRate(null == FD ? void 0 : FD.sampleRate, "remote config sampleRate"),
                    xD = null != sD ? sD : UD;
                  ZF(xD) && this._resetSampling();
                  const dD = null == FD ? void 0 : FD.minimumDurationMilliseconds;
                  kD.register({
                    [vD]: fs(fs({
                      cache_timestamp: Date.now(),
                      enabled: !!FD
                    }, FD), {}, {
                      networkPayloadCapture: fs({
                        capturePerformance: DD.capturePerformance
                      }, null == FD ? void 0 : FD.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == FD ? void 0 : FD.recordCanvas,
                        fps: null == FD ? void 0 : FD.canvasFps,
                        quality: null == FD ? void 0 : FD.canvasQuality
                      },
                      sampleRate: xD,
                      minimumDurationMilliseconds: qF(dD) ? null : dD,
                      endpoint: null == FD ? void 0 : FD.endpoint,
                      triggerMatchType: null == FD ? void 0 : FD.triggerMatchType,
                      masking: null == FD ? void 0 : FD.masking,
                      urlTriggers: null == FD ? void 0 : FD.urlTriggers,
                      version: null == FD ? void 0 : FD.version,
                      triggerGroups: null == FD ? void 0 : FD.triggerGroups
                    })
                  })
                };
              sD(), null === (JD = this._persistFlagsOnSessionListener) || void 0 === JD || JD.call(this), this._persistFlagsOnSessionListener = null === (FD = this._instance.sessionManager) || void 0 === FD ? void 0 : FD.onSessionId(sD)
            }
          }
          onRemoteConfig(DD) {
            const JD = DD.ok ? DD.config : void 0;
            return JD && "sessionRecording" in JD ? !1 === JD.sessionRecording ? (this._persistRemoteConfig(JD), void this._discardRecording()) : (this._persistRemoteConfig(JD), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [TJ]: !0
            }), rt.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var FD;
            (null === (FD = this._lazyLoadedSessionRecording) || void 0 === FD ? void 0 : FD.log) ? this._lazyLoadedSessionRecording.log(DD, JD): rt.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var DD, JD;
            const FD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.persistence) || void 0 === DD ? void 0 : DD.get_property(vD);
            return (null == FD || null === (JD = FD.scriptConfig) || void 0 === JD ? void 0 : JD.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const DD = this._instance.get_property(vD);
            if (!DD) return !1;
            let JD;
            try {
              JD = "object" == typeof DD ? DD : JSON.parse(DD)
            } catch (DD) {
              return rt.warn("persisted remote config for session recording is invalid and will be ignored", DD), !1
            }
            return !ZF(JD.cache_timestamp) && 36e5 >= Date.now() - JD.cache_timestamp
          }
          _onScriptLoaded(DD) {
            var JD, FD, kD;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (JD = dF.__PosthogExtensions__) || void 0 === JD ? void 0 : JD.initSessionRecording)) return rt.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [bJ]: !0
              });
              var sD;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (sD = dF.__PosthogExtensions__) || void 0 === sD ? void 0 : sD.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", rt.info("persisted remote config is stale, requesting fresh config before starting"), void new gp(this._instance).load()
              }
              this._recordingStatus = ht, null === (FD = (kD = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === FD || FD.call(kD, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(DD)
            } else this._recordingStatus = yt
          }
          onRRwebEmit(DD) {
            var JD, FD;
            null === (JD = this._lazyLoadedSessionRecording) || void 0 === JD || null === (FD = JD.onRRwebEmit) || void 0 === FD || FD.call(JD, DD)
          }
          overrideLinkedFlag() {
            var DD, JD;
            this._lazyLoadedSessionRecording || null === (JD = this._persistence) || void 0 === JD || JD.register({
              $replay_override_linked_flag: !0
            }), null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || DD.overrideLinkedFlag()
          }
          overrideSampling() {
            var DD, JD;
            this._lazyLoadedSessionRecording || null === (JD = this._persistence) || void 0 === JD || JD.register({
              $replay_override_sampling: !0
            }), null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || DD.overrideSampling()
          }
          overrideTrigger(DD) {
            var JD, FD;
            this._lazyLoadedSessionRecording || null === (FD = this._persistence) || void 0 === FD || FD.register({
              ["url" === DD ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (JD = this._lazyLoadedSessionRecording) || void 0 === JD || JD.overrideTrigger(DD)
          }
          get sdkDebugProperties() {
            var DD;
            const JD = {};
            for (const kD of Gt) {
              var FD;
              const DD = null === (FD = this._instance.sessionPersistence) || void 0 === FD ? void 0 : FD.get_property(kD);
              qF(DD) || (JD[kD] = DD)
            }
            return fs(fs({}, JD), (null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD ? void 0 : DD.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(DD, JD) {
            var FD;
            return !!(null === (FD = this._lazyLoadedSessionRecording) || void 0 === FD ? void 0 : FD.tryAddCustomEvent(DD, JD))
          }
          flushBeforeIdentityReset() {
            var DD, JD;
            null === (DD = this._lazyLoadedSessionRecording) || void 0 === DD || null === (JD = DD.flushBeforeIdentityReset) || void 0 === JD || JD.call(DD)
          }
        }
      },
      Ye = {
        autocapture: class extends Ft {
          constructor(DD) {
            super(new kt(DD)), this.instance = DD
          }
        },
        historyAutocapture: class {
          constructor(DD) {
            this._isFlushingPageview = !1, this._instance = DD, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const DD = this._getCaptureOptions();
            return !!(DD.path || DD.search || this._shouldCaptureHashChanges(DD))
          }
          startIfEnabled() {
            this.isEnabled && (ax.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, ax.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            XJ && XJ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(DD) {
            var JD;
            if (!XJ || (null === (JD = XJ.history[DD]) || void 0 === JD ? void 0 : JD.__posthog_wrapped__)) return;
            const FD = this;
            dt(XJ.history, DD, (JD => function(kD, sD, UD) {
              var xD;
              FD._isUrlChanging(UD) && FD._flushPendingPageview(), JD.call(this, kD, sD, UD), FD._capturePageview(DD, !FD._isFlushingPageview && "popstate" !== (null == XJ || null === (xD = XJ.event) || void 0 === xD ? void 0 : xD.type))
            }))
          }
          _getCurrentLocation() {
            const DD = null == XJ ? void 0 : XJ.location;
            if (null == DD ? void 0 : DD.pathname) return {
              pathname: DD.pathname,
              search: DD.search,
              hash: DD.hash
            }
          }
          _getCaptureOptions() {
            const DD = this._instance.config.capture_pageview;
            return "history_change" === DD ? {
              path: !0
            } : fF(DD) ? DD : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(DD) {
            const JD = this._getCaptureOptions(),
              FD = this._lastLocation;
            return !(!FD || !(JD.path && DD.pathname !== FD.pathname || JD.search && DD.search !== FD.search || this._shouldCaptureHashChanges(JD) && DD.hash !== FD.hash))
          }
          _capturePageview(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              JD || this._flushPendingPageview();
              const FD = this._getCurrentLocation();
              if (!FD) return;
              if (this._hasLocationChanged(FD)) {
                const FD = () => this._instance.capture(PJ, {
                  navigation_type: DD
                });
                JD ? (this._pendingPageview = FD, Promise.resolve().then((() => this._flushPendingPageview()))) : FD()
              }
              this._lastLocation = FD
            } catch (JD) {
              ax.error(`Error capturing ${DD} pageview`, JD)
            }
          }
          _isUrlChanging(DD) {
            var JD, FD;
            return !(ZF(DD) || !XJ) && (null === (JD = ou(String(DD))) || void 0 === JD ? void 0 : JD.href) !== (null === (FD = XJ.location) || void 0 === FD ? void 0 : FD.href)
          }
          _flushPendingPageview() {
            const DD = this._pendingPageview;
            if (DD) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                DD()
              } catch (DD) {
                ax.error("Error capturing deferred pageview", DD)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const DD = () => {
              this._capturePageview("popstate")
            };
            wx(XJ, "popstate", DD), this._popstateListener = () => {
              XJ && XJ.removeEventListener("popstate", DD)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const DD = () => {
              this._capturePageview("hashchange")
            };
            wx(XJ, "hashchange", DD), this._hashchangeListener = () => {
              XJ && XJ.removeEventListener("hashchange", DD)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(DD) {
            var JD;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = DD, this._enabledServerSide = !!(null === (JD = this.instance.persistence) || void 0 === JD ? void 0 : JD.props[ED]), this.rageclicks = new wj(DD.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let DD = 5e3;
            return fF(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (DD = this._config.capture_heatmaps.flush_interval_milliseconds), DD
          }
          get isEnabled() {
            return ZF(this._config.capture_heatmaps) ? ZF(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Bt.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var DD;
              clearInterval(null !== (DD = this._flushInterval) && void 0 !== DD ? DD : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const JD = DD.config;
            if (!("heatmaps" in JD)) return;
            const FD = !!JD.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [ED]: FD
            }), this._enabledServerSide = FD, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const DD = this._buffer;
            return this._buffer = void 0, DD
          }
          _onDeadClick(DD) {
            Lt(DD.originalEvent) && this._onClick(DD.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == AJ ? void 0 : AJ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            XJ && AJ && (this._flushHandler = this._flush.bind(this), wx(XJ, vJ, this._flushHandler), this._onClickHandler = DD => this._onClick(DD || (null == XJ ? void 0 : XJ.event)), wx(AJ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = DD => this._onMouseMove(DD || (null == XJ ? void 0 : XJ.event)), wx(AJ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new cu(this.instance, qu, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wx(AJ, fD, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var DD;
            XJ && AJ && (this._flushHandler && XJ.removeEventListener(vJ, this._flushHandler), this._onClickHandler && AJ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && AJ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && AJ.removeEventListener(fD, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (DD = this._deadClicksCapture) || void 0 === DD || DD.stop(), this._initialized = !1)
          }
          _getProperties(DD, JD) {
            const FD = this.instance.scrollManager.scrollY(),
              kD = this.instance.scrollManager.scrollX(),
              sD = this.instance.scrollManager.scrollElement(),
              UD = function(DD, JD, FD) {
                let kD = DD;
                for (; kD && Td(kD) && !md(kD, "body");) {
                  if (kD === FD) return !1;
                  let dD;
                  try {
                    var sD, UD, xD;
                    dD = null === (sD = null !== (UD = null === (xD = kD.ownerDocument) || void 0 === xD ? void 0 : xD.defaultView) && void 0 !== UD ? UD : XJ) || void 0 === sD ? void 0 : sD.getComputedStyle(kD).position
                  } catch (DD) {
                    return !1
                  }
                  if (tF(JD, dD)) return !0;
                  kD = ld(kD)
                }
                return !1
              }(od(DD), ["fixed", "sticky"], sD);
            return {
              x: DD.clientX + (UD ? 0 : kD),
              y: DD.clientY + (UD ? 0 : FD),
              target_fixed: UD,
              type: JD
            }
          }
          _onClick(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var FD;
            if (bd(DD.target) || !Lt(DD)) return;
            const kD = this._getProperties(DD, JD);
            (null === (FD = this.rageclicks) || void 0 === FD ? void 0 : FD.isRageClick(DD.clientX, DD.clientY, (new Date).getTime())) && Uu(od(DD), this.instance.config.rageclick) && this._capture(fs(fs({}, kD), {}, {
              type: "rageclick"
            })), this._capture(kD)
          }
          _onMouseMove(DD) {
            !bd(DD.target) && Lt(DD) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(DD, "mousemove"))
            }), 500))
          }
          _capture(DD) {
            if (!XJ) return;
            const JD = this._config.disable_capture_url_hashes ? es(XJ.location.href) : XJ.location.href,
              FD = this._config.custom_personal_data_properties,
              kD = this._config.mask_personal_data_properties ? [...lu, ...FD || []] : [],
              sD = vu(JD, kD, Qu);
            this._buffer = this._buffer || {}, this._buffer[sD] || (this._buffer[sD] = []), this._buffer[sD].push(DD)
          }
          _flush() {
            this._buffer && !nF(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: cu,
        webVitalsAutocapture: class {
          constructor(DD) {
            var JD;
            this._instance = DD, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", fs({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((DD, JD) => fs(fs({}, DD), {}, {
                [`$web_vitals_${JD.name}_event`]: fs({}, JD),
                [`$web_vitals_${JD.name}_value`]: JD.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = DD => {
              var JD;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, ZF(null == DD ? void 0 : DD.name) || ZF(null == DD ? void 0 : DD.value)) return void pt.error("Invalid metric received", DD);
              const FD = "string" == typeof DD.navigationURL ? DD.navigationURL : void 0,
                kD = this._maskedURL(FD);
              if (qF(kD)) return;
              const sD = VF(DD.navigationId) || "string" == typeof DD.navigationId ? `navigation:${DD.navigationId}` : `url:${kD}`;
              if (this._maxAllowedValue && DD.value >= this._maxAllowedValue) return void pt.error("Ignoring metric with value >= " + this._maxAllowedValue, DD);
              this._buffer.navigationKey !== sD && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), qF(this._buffer.navigationKey) && (this._buffer.navigationKey = sD, this._buffer.url = kD), this._buffer.firstMetricTimestamp = qF(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const UD = null === (JD = this._instance.sessionManager) || void 0 === JD ? void 0 : JD.checkAndGetSessionAndWindowId(!0),
                xD = fs(fs(fs({}, DD), FD ? {
                  navigationURL: kD
                } : {}), {}, {
                  $current_url: kD,
                  timestamp: Date.now()
                });
              if (delete xD.entries, fF(DD.attribution) && this.attributionMetrics.indexOf(DD.name) > -1) {
                const JD = {};
                for (const FD of et) {
                  const kD = "url" === FD && "string" == typeof DD.attribution[FD] ? this._maskedURL(DD.attribution[FD]) : DD.attribution[FD];
                  qF(kD) || (JD[FD] = kD)
                }
                xD.attribution = JD
              } else delete xD.attribution;
              qF(UD) || (xD.$session_id = UD.sessionId, xD.$window_id = UD.windowId), this._buffer.metrics.push(xD), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let DD, JD, FD, kD, sD = !1;
              const UD = dF.__PosthogExtensions__,
                xD = null == UD ? void 0 : UD.postHogWebVitalsCallbacksByFlavor,
                dD = (null == xD ? void 0 : xD[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && qF(xD) ? null == UD ? void 0 : UD.postHogWebVitalsCallbacks : void 0);
              if (!qF(dD)) {
                const UD = dD.withoutAttribution,
                  xD = this.attributionMetrics;
                sD = !qF(UD), DD = xD.indexOf("LCP") > -1 ? dD.onLCP : (null == UD ? void 0 : UD.onLCP) || dD.onLCP, JD = xD.indexOf("CLS") > -1 ? dD.onCLS : (null == UD ? void 0 : UD.onCLS) || dD.onCLS, FD = xD.indexOf("FCP") > -1 ? dD.onFCP : (null == UD ? void 0 : UD.onFCP) || dD.onFCP, kD = xD.indexOf("INP") > -1 ? dD.onINP : (null == UD ? void 0 : UD.onINP) || dD.onINP
              }
              if (!(DD && JD && FD && kD)) return void pt.error("web vitals callbacks not loaded - not starting");
              const uD = {
                  reportSoftNavs: this.useSoftNavs
                },
                pD = sD && this.attributionMetrics.indexOf("INP") > -1 ? fs(fs({}, uD), {}, {
                  includeProcessedEventEntries: !1
                }) : uD;
              this.allowedMetrics.indexOf("LCP") > -1 && DD(this._addToBuffer.bind(this), uD), this.allowedMetrics.indexOf("CLS") > -1 && JD(this._addToBuffer.bind(this), uD), this.allowedMetrics.indexOf("FCP") > -1 && FD(this._addToBuffer.bind(this), uD), this.allowedMetrics.indexOf("INP") > -1 && kD(this._addToBuffer.bind(this), pD), this._initialized = !0
            }, this._enabledServerSide = !!(null === (JD = this._instance.persistence) || void 0 === JD ? void 0 : JD.props[aD]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var DD, JD;
            const FD = fF(this._perfConfig) ? null === (DD = this._perfConfig) || void 0 === DD ? void 0 : DD.web_vitals_allowed_metrics : void 0;
            return ZF(FD) ? (null === (JD = this._instance.persistence) || void 0 === JD ? void 0 : JD.props.$web_vitals_allowed_metrics) || jt : FD
          }
          get flushToCaptureTimeoutMs() {
            return (fF(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const DD = fF(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return TF(DD) ? DD ? jt : [] : LF(DD) ? DD : tt
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const DD = fF(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != DD && DD
          }
          get _maxAllowedValue() {
            const DD = fF(this._perfConfig) && VF(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : zt;
            return DD > 0 && 6e4 >= DD ? zt : DD
          }
          get isEnabled() {
            const DD = null == DF ? void 0 : DF.protocol;
            if ("http:" !== DD && "https:" !== DD) return pt.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const JD = fF(this._perfConfig) ? this._perfConfig.web_vitals : TF(this._perfConfig) ? this._perfConfig : void 0;
            return TF(JD) ? JD : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (pt.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const JD = DD.config;
            if (!("capturePerformance" in JD)) return;
            const FD = fF(JD.capturePerformance) && !!JD.capturePerformance.web_vitals,
              kD = fF(JD.capturePerformance) ? JD.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [aD]: FD
            }), this._instance.persistence.register({
              [gD]: kD
            })), this._enabledServerSide = FD, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(DD) {
            var JD;
            const FD = dF.__PosthogExtensions__,
              kD = this._callbackFlavor,
              sD = null == FD ? void 0 : FD.postHogWebVitalsCallbacksByFlavor;
            (null == sD ? void 0 : sD[kD]) || "web-vitals" === kD && qF(sD) && (null == FD ? void 0 : FD.postHogWebVitalsCallbacks) ? DD() : null == FD || null === (JD = FD.loadExternalDependency) || void 0 === JD || JD.call(FD, this._instance, kD, (JD => {
              JD ? pt.error("failed to load script", JD) : DD()
            }))
          }
          _maskedURL(DD) {
            const JD = DD || (null == XJ ? void 0 : XJ.location.href);
            if (!JD) return void pt.error("Could not determine current URL");
            const FD = this._instance.config.disable_capture_url_hashes ? es(JD) : JD,
              kD = this._instance.config.custom_personal_data_properties,
              sD = this._instance.config.mask_personal_data_properties ? [...lu, ...kD || []] : [];
            return vu(FD, sD, Qu)
          }
        }
      },
      Me = {
        exceptionObserver: class {
          constructor(DD) {
            var JD;
            this._startCapturing = () => {
              var DD;
              if (!XJ || !this.isEnabled || !(null === (DD = dF.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.errorWrappingFunctions)) return;
              const JD = dF.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                FD = dF.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                kD = dF.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = JD(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = FD(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = kD(this.captureException.bind(this)))
              } catch (DD) {
                st.error("failed to start", DD), this._stopCapturing()
              }
            }, this._instance = DD, this._remoteEnabled = !!(null === (JD = this._instance.persistence) || void 0 === JD ? void 0 : JD.props[YD]), this._rateLimiter = new QF(fs(fs({}, function() {
              let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var JD, FD, kD, sD;
              return {
                refillRate: null !== (JD = null !== (FD = DD.exceptionRateLimiterRefillRate) && void 0 !== FD ? FD : DD.__exceptionRateLimiterRefillRate) && void 0 !== JD ? JD : 1,
                bucketSize: null !== (kD = null !== (sD = DD.exceptionRateLimiterBucketSize) && void 0 !== sD ? sD : DD.__exceptionRateLimiterBucketSize) && void 0 !== kD ? kD : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: st
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const DD = this._instance.config.capture_exceptions;
            let JD = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return fF(DD) ? JD = fs(fs({}, JD), DD) : (qF(DD) ? this._remoteEnabled : DD) && (JD = fs(fs({}, JD), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), JD
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (st.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(DD) {
            var JD, FD, kD;
            (null === (JD = dF.__PosthogExtensions__) || void 0 === JD ? void 0 : JD.errorWrappingFunctions) ? DD(): null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (kD = FD.loadExternalDependency) || void 0 === kD || kD.call(FD, this._instance, "exception-autocapture", (JD => {
              if (JD) return st.error("failed to load script", JD);
              DD()
            }))
          }
          _stopCapturing() {
            var DD, JD, FD;
            null === (DD = this._unwrapOnError) || void 0 === DD || DD.call(this), this._unwrapOnError = void 0, null === (JD = this._unwrapUnhandledRejection) || void 0 === JD || JD.call(this), this._unwrapUnhandledRejection = void 0, null === (FD = this._unwrapConsoleError) || void 0 === FD || FD.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const JD = DD.config;
            "autocaptureExceptions" in JD && (this._remoteEnabled = !!JD.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [YD]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(DD) {
            try {
              var JD, FD, kD;
              const sD = null !== (JD = null == DD || null === (FD = DD.$exception_list) || void 0 === FD || null === (FD = FD[0]) || void 0 === FD ? void 0 : FD.type) && void 0 !== JD ? JD : "Exception";
              if (this._rateLimiter.consumeRateLimit(sD)) return void st.info("Skipping exception capture because of client rate limiting.", {
                exception: sD
              });
              null === (kD = this._instance.exceptions) || void 0 === kD || kD.sendExceptionEvent(DD)
            } catch (DD) {}
          }
        },
        exceptions: class {
          constructor(DD) {
            var JD, FD;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Vs([new ws, new dU, new As, new Ws, new UU, new sU, new JU, new xU], function(DD) {
              for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
              return function(JD) {
                let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const sD = [],
                  UD = JD.split("\n"),
                  xD = Math.min(UD.length, kD + 1e3),
                  dD = [];
                for (let zD = kD; xD > zD; zD++) {
                  const JD = UD[zD];
                  if (JD.length > 1024) continue;
                  const kD = os.test(JD) ? JD.replace(os, "$1") : JD;
                  if (!kD.match(/\S*Error: /)) {
                    for (const JD of FD) {
                      const FD = JD(kD, DD);
                      if (FD) {
                        sD.push(FD);
                        const DD = vs(sD);
                        if (DD) {
                          for (let JD = dD.length - 1; JD >= 0; JD--) {
                            const FD = dD[JD];
                            if (DD.start >= FD.start + FD.length) break;
                            dD.pop()
                          }
                          dD.push(DD)
                        }
                        break
                      }
                    }
                    if (Qs(sD, dD) >= 50) break
                  }
                }
                const uD = [...dD].sort(((DD, JD) => JD.start - DD.start)),
                  pD = uD[uD.length - 1];
                if (pD) {
                  const DD = ls(sD, pD);
                  sD.splice(pD.start - DD, DD);
                  for (const JD of uD) JD.start -= DD
                }
                for (const DD of uD) Ps(sD, DD);
                return dD.some((DD => 0 === DD.start && sD.length === DD.length)) && function(DD) {
                    const JD = DD.map((DD => `${DD.function}|${DD.filename}|${DD.lineno}|${DD.colno}|${DD.module}`));
                    let FD = 0;
                    for (let kD = 1; JD.length > kD; kD++) Xs(JD, kD, FD) && (FD = kD);
                    DD.push(...DD.splice(0, FD))
                  }(sD),
                  function(DD) {
                    if (!DD.length) return [];
                    const JD = Array.from(DD);
                    return JD.reverse(), JD.slice(0, 50).map((DD => {
                      return fs(fs({}, DD), {}, {
                        filename: DD.filename || (FD = JD, FD[FD.length - 1] || {}).filename,
                        function: DD.function || "?"
                      });
                      var FD
                    }))
                  }(sD)
              }
            }("web:javascript", Ns, Hs)), this._instance = DD, this._suppressionRules = null !== (JD = null === (FD = this._instance.persistence) || void 0 === FD ? void 0 : FD.get_property("$error_tracking_suppression_rules")) && void 0 !== JD ? JD : [], this._exceptionStepsConfig = tU(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new eU(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = tU(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(DD) {
            var JD, FD, kD;
            if (!DD.ok) return;
            const sD = DD.config;
            if (!("errorTracking" in sD)) return;
            const UD = null !== (JD = null === (FD = sD.errorTracking) || void 0 === FD ? void 0 : FD.suppressionRules) && void 0 !== JD ? JD : [],
              xD = null === (kD = sD.errorTracking) || void 0 === kD ? void 0 : kD.captureExtensionExceptions;
            this._suppressionRules = UD, this._instance.persistence && this._instance.persistence.register({
              [MD]: this._suppressionRules,
              [ND]: xD
            })
          }
          get _captureExtensionExceptions() {
            var DD;
            const JD = !!this._instance.get_property(ND),
              FD = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (DD = null != FD ? FD : JD) && void 0 !== DD && DD
          }
          buildProperties(DD, JD) {
            return this._errorPropertiesBuilder.buildFromUnknown(DD, {
              syntheticException: null == JD ? void 0 : JD.syntheticException,
              mechanism: {
                handled: null == JD ? void 0 : JD.handled
              }
            })
          }
          addExceptionStep(DD, JD) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!IF(DD) || 0 === DD.trim().length) return void At.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: FD,
                droppedKeys: kD
              } = function(DD) {
                if (!DD) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const JD = [];
                return {
                  sanitizedProperties: Object.keys(DD).reduce(((FD, kD) => zU.has(kD) ? (JD.push(kD), FD) : (FD[kD] = DD[kD], FD)), {}),
                  droppedKeys: JD
                }
              }(this._coerceExceptionStepProperties(JD));
              kD.length > 0 && At.warn("Ignoring reserved exception step fields", {
                droppedKeys: kD
              }), this._exceptionStepsBuffer.add(fs({
                [uU]: DD,
                [pU]: (new Date).toISOString()
              }, FD))
            } catch (DD) {
              At.error("Failed to add exception step. Ignoring breadcrumb.", DD)
            }
          }
          sendExceptionEvent(DD) {
            try {
              const JD = DD.$exception_list;
              if (this._isExceptionList(JD)) {
                if (this._matchesSuppressionRule(JD)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void At.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(JD)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void At.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(JD)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void At.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(JD)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void At.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const FD = this._exceptionStepsConfig.enabled && ZF(DD.$exception_steps) ? this._addBufferedExceptionSteps(DD) : DD,
                kD = function() {
                  if ("u" > typeof process) {
                    var DD;
                    const JD = null === (DD = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === DD ? void 0 : DD.trim();
                    if (JD) return JD
                  }
                  const JD = globalThis._posthogReleaseId;
                  return "string" == typeof JD && JD.length > 0 ? JD : void 0
                }();
              kD && (FD.$release_id = kD);
              try {
                const DD = this._instance.capture("$exception", FD, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return DD && this._exceptionStepsBuffer.clear(), DD
              } catch (DD) {
                return Wt(DD) || At.error("Failed to capture exception event. Dropping this exception.", DD), void this._exceptionStepsBuffer.clear()
              }
            } catch (DD) {
              return void(Wt(DD) || At.error("Failed to process exception event. Ignoring this exception.", DD))
            }
          }
          _addBufferedExceptionSteps(DD) {
            try {
              const JD = this._exceptionStepsBuffer.getAttachable();
              return 0 === JD.length ? DD : fs(fs({}, DD), {}, {
                $exception_steps: JD
              })
            } catch (sD) {
              return At.error("Failed to read buffered exception steps. Capturing exception without steps.", sD), DD
            }
          }
          _addDroppedExceptionStep(DD) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [uU]: DD,
              [pU]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(DD) {
            return fF(DD) ? fs({}, DD) : {}
          }
          _getExceptionStepsConfig() {
            var DD, JD;
            return null !== (DD = null === (JD = this._instance.config.error_tracking) || void 0 === JD ? void 0 : JD.exception_steps) && void 0 !== DD ? DD : {}
          }
          _matchesSuppressionRule(DD) {
            if (0 === DD.length) return !1;
            try {
              const JD = DD.reduce(((DD, JD) => {
                let {
                  type: FD,
                  value: kD
                } = JD;
                return IF(FD) && FD.length > 0 && DD.$exception_types.push(FD), IF(kD) && kD.length > 0 && DD.$exception_values.push(kD), DD
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((DD => {
                const FD = DD.values.map((DD => {
                  const FD = dj[DD.operator],
                    kD = JD[DD.key];
                  if (!FD || !kD) return !1;
                  const sD = LF(DD.value) ? DD.value : [DD.value];
                  return sD.length > 0 && FD(sD, kD)
                }));
                return "OR" === DD.type ? FD.some(Boolean) : FD.every(Boolean)
              }))
            } catch (DD) {
              return At.warn("Failed to evaluate suppression rules. Capturing the exception.", DD), !1
            }
          }
          _isExtensionException(DD) {
            const JD = DD.flatMap((DD => {
                var JD, FD;
                return null !== (JD = null === (FD = DD.stacktrace) || void 0 === FD ? void 0 : FD.frames) && void 0 !== JD ? JD : []
              })),
              FD = JD.filter((DD => {
                let {
                  filename: JD
                } = DD;
                return !!JD && Fe.some((DD => JD.startsWith(DD)))
              }));
            return 0 !== FD.length && (!FD.every((DD => {
              let {
                filename: JD
              } = DD;
              return !!JD && JD.startsWith(De)
            })) || DD.some((DD => {
              let {
                type: JD,
                value: FD
              } = DD;
              return "NoResponse" === JD || IF(FD) && Je.some((DD => {
                let {
                  value: JD,
                  exact: kD
                } = DD;
                return kD ? FD === JD : FD.includes(JD)
              }))
            })) && !JD.some((DD => {
              let {
                in_app: JD,
                filename: FD
              } = DD;
              return JD && !(null == FD ? void 0 : FD.startsWith(De))
            })))
          }
          _isInjectedBrowserScriptException(DD) {
            return DD.some((DD => {
              let {
                value: JD
              } = DD;
              return IF(JD) && ke.some((DD => JD.includes(DD)))
            }))
          }
          _isPostHogException(DD) {
            if (DD.length > 0) {
              var JD, FD, kD, sD;
              const UD = null !== (JD = null === (FD = DD[0].stacktrace) || void 0 === FD ? void 0 : FD.frames) && void 0 !== JD ? JD : [],
                xD = UD[UD.length - 1];
              return null !== (kD = null == xD || null === (sD = xD.filename) || void 0 === sD ? void 0 : sD.includes("posthog.com/static")) && void 0 !== kD && kD
            }
            return !1
          }
          _isExceptionList(DD) {
            return !ZF(DD) && LF(DD)
          }
        }
      },
      Ne = fs({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(DD) {
            this._productTourManager = null, this._cachedTours = null, this._instance = DD
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(DD) {
            if (!DD.ok) return;
            const JD = DD.config;
            if ("productTours" in JD) {
              var FD, kD;
              if (this._persistence && this._persistence.register({
                  [HD]: !!JD.productTours
                }), !ft(this._instance)) return !this._productTourManager && ZF(null === (FD = this._persistence) || void 0 === FD ? void 0 : FD.props.ph_product_tours) || St.info("product tours disabled; stopping and clearing cached tours"), null === (kD = this._productTourManager) || void 0 === kD || kD.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && ft(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(DD) {
            var JD, FD, kD;
            (null === (JD = dF.__PosthogExtensions__) || void 0 === JD ? void 0 : JD.generateProductTours) ? DD(): null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (kD = FD.loadExternalDependency) || void 0 === kD || kD.call(FD, this._instance, "product-tours", (JD => {
              JD ? St.error("Could not load product tours script", JD) : DD()
            }))
          }
          _startProductTours() {
            var DD;
            !this._productTourManager && (null === (DD = dF.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.generateProductTours) && (this._productTourManager = dF.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (LF(this._cachedTours) && !JD) return void DD(this._cachedTours, {
              isLoaded: !0
            });
            const FD = this._persistence;
            if (FD) {
              const kD = FD.props[jJ];
              if (LF(kD) && !JD) return this._cachedTours = kD, void DD(kD, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: JD => {
                if (!ft(this._instance)) return void DD([], {
                  isLoaded: !0
                });
                const kD = JD.statusCode;
                if (200 !== kD || !JD.json) {
                  const FD = `Product Tours API could not be loaded, status: ${kD}`;
                  return 0 === kD ? JD.error || St.warn(FD) : St.error(FD), void DD([], {
                    isLoaded: !1,
                    error: FD
                  })
                }
                const sD = LF(JD.json.product_tours) ? JD.json.product_tours : [];
                this._cachedTours = sD, FD && FD.register({
                  [jJ]: sD
                }), DD(sD, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(DD) {
            ZF(this._productTourManager) ? DD([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(DD)
          }
          showProductTour(DD) {
            var JD;
            null === (JD = this._productTourManager) || void 0 === JD || JD.showTourById(DD)
          }
          previewTour(DD) {
            this._productTourManager ? this._productTourManager.previewTour(DD) : this._loadScript((() => {
              var JD;
              this._startProductTours(), null === (JD = this._productTourManager) || void 0 === JD || JD.previewTour(DD)
            }))
          }
          dismissProductTour() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.nextStep()
          }
          previousStep() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.previousStep()
          }
          clearCache() {
            var DD;
            this._cachedTours = null, null === (DD = this._persistence) || void 0 === DD || DD.unregister("ph_product_tours")
          }
          resetTour(DD) {
            var JD;
            null === (JD = this._productTourManager) || void 0 === JD || JD.resetTour(DD)
          }
          resetAllTours() {
            var DD;
            null === (DD = this._productTourManager) || void 0 === DD || DD.resetAllTours()
          }
          cancelPendingTour(DD) {
            var JD;
            null === (JD = this._productTourManager) || void 0 === JD || JD.cancelPendingTour(DD)
          }
        }
      }, Ke),
      ae = {
        siteApps: class {
          constructor(DD) {
            this._instance = DD, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(DD, JD) {
            if (!JD) return;
            const FD = this.globalsForEvent(JD);
            this._bufferedInvocations.push(FD), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var DD;
            return null === (DD = dF._POSTHOG_REMOTE_CONFIG) || void 0 === DD || null === (DD = DD[this._instance.config.token]) || void 0 === DD ? void 0 : DD.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const DD = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                DD(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(DD) {
            var JD, FD, kD, sD, UD, xD, dD;
            if (!DD) throw new Error("Event payload is required");
            const uD = {},
              pD = this._instance.get_property("$groups") || [],
              zD = this._instance.get_property("$stored_group_properties") || {};
            for (const [eD, yD] of Object.entries(zD)) uD[eD] = {
              id: pD[eD],
              type: eD,
              properties: yD
            };
            const {
              $set_once: jD,
              $set: tD
            } = DD;
            return {
              event: fs(fs({}, VU(DD, nt)), {}, {
                properties: fs(fs(fs({}, DD.properties), tD ? {
                  $set: fs(fs({}, null !== (JD = null === (FD = DD.properties) || void 0 === FD ? void 0 : FD.$set) && void 0 !== JD ? JD : {}), tD)
                } : {}), jD ? {
                  $set_once: fs(fs({}, null !== (kD = null === (sD = DD.properties) || void 0 === sD ? void 0 : sD.$set_once) && void 0 !== kD ? kD : {}), jD)
                } : {}),
                elements_chain: null !== (UD = null === (xD = DD.properties) || void 0 === xD ? void 0 : xD.$elements_chain) && void 0 !== UD ? UD : "",
                distinct_id: null === (dD = DD.properties) || void 0 === dD ? void 0 : dD.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: uD
            }
          }
          _prepareElementForSiteApp(DD) {
            var JD;
            const FD = null === (JD = DD.tagName) || void 0 === JD ? void 0 : JD.toLowerCase();
            return "style" === FD && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(DD) || (qt.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === FD && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(DD) || (qt.error("prepare_external_dependency_script returned null"), null) : DD
          }
          _patchSiteAppElementInsertionMethods() {
            var DD, JD, FD, kD, sD, UD, xD, dD;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const uD = null == AJ ? void 0 : AJ.defaultView,
              pD = null == uD || null === (DD = uD.Node) || void 0 === DD ? void 0 : DD.prototype;
            if (!uD || !pD) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const zD = [],
              jD = this,
              tD = new WeakSet,
              eD = (DD, JD, FD) => {
                if (!(null == DD ? void 0 : DD[JD])) return;
                const kD = DD[JD];
                DD[JD] = FD(kD), zD.push((() => {
                  DD[JD] = kD
                }))
              },
              yD = DD => {
                if (tD.has(DD)) return DD;
                const JD = jD._prepareElementForSiteApp(DD);
                return JD && tD.add(JD), JD
              },
              hD = DD => DD.map((DD => "string" == typeof DD ? DD : yD(DD))).filter((DD => !CF(DD)));
            return eD(pD, "appendChild", (DD => function(JD) {
              const FD = yD(JD);
              return FD ? DD.call(this, FD) : JD
            })), eD(pD, "insertBefore", (DD => function(JD, FD) {
              const kD = yD(JD);
              return kD ? DD.call(this, kD, FD) : JD
            })), eD(pD, "replaceChild", (DD => function(JD, FD) {
              const kD = yD(JD);
              return kD ? DD.call(this, kD, FD) : FD
            })), [null === (JD = uD.Element) || void 0 === JD ? void 0 : JD.prototype, null === (FD = uD.Document) || void 0 === FD ? void 0 : FD.prototype, null === (kD = uD.DocumentFragment) || void 0 === kD ? void 0 : kD.prototype].forEach((DD => {
              eD(DD, "append", (DD => function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                return DD.apply(this, hD(FD))
              })), eD(DD, "prepend", (DD => function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                return DD.apply(this, hD(FD))
              }))
            })), [null === (sD = uD.Element) || void 0 === sD ? void 0 : sD.prototype, null === (UD = uD.CharacterData) || void 0 === UD ? void 0 : UD.prototype, null === (xD = uD.DocumentType) || void 0 === xD ? void 0 : xD.prototype].forEach((DD => {
              eD(DD, "before", (DD => function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                return DD.apply(this, hD(FD))
              })), eD(DD, "after", (DD => function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                return DD.apply(this, hD(FD))
              })), eD(DD, "replaceWith", (DD => function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                const sD = hD(FD);
                return FD.length && !sD.length ? void 0 : DD.apply(this, sD)
              }))
            })), eD(null === (dD = uD.Element) || void 0 === dD ? void 0 : dD.prototype, "insertAdjacentElement", (DD => function(JD, FD) {
              const kD = yD(FD);
              return kD ? DD.call(this, JD, kD) : null
            })), this._restoreSiteAppElementPatches = () => {
              zD.forEach((DD => DD())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let DD = !1;
            return () => {
              var JD;
              DD || (DD = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (JD = this._restoreSiteAppElementPatches) || void 0 === JD || JD.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(DD) {
            let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const FD = this._patchSiteAppElementInsertionMethods();
            try {
              const kD = DD(FD);
              return JD && FD(), kD
            } catch (DD) {
              throw FD(), DD
            }
          }
          setupSiteApp(DD) {
            const JD = this.apps[DD.id],
              FD = () => {
                var FD;
                !JD.errored && this._bufferedInvocations.length && (qt.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${DD.id}`), this._bufferedInvocations.forEach((DD => this._runWithPreparedSiteAppElements((() => {
                  var FD;
                  return null === (FD = JD.processEvent) || void 0 === FD ? void 0 : FD.call(JD, DD)
                })))), JD.processedBuffer = !0), Object.values(this.apps).every((DD => DD.processedBuffer || DD.errored)) && (null === (FD = this._stopBuffering) || void 0 === FD || FD.call(this))
              };
            let kD = !1;
            const sD = sD => {
              JD.errored = !sD, JD.loaded = !0, qt.info(`Site app with id ${DD.id} ${sD?"loaded":"errored"}`), kD && FD()
            };
            try {
              const {
                processEvent: FD
              } = this._runWithPreparedSiteAppElements((JD => DD.init({
                posthog: this._instance,
                callback(DD) {
                  JD(), sD(DD)
                }
              })), !1);
              FD && (JD.processEvent = FD), kD = !0
            } catch (JD) {
              qt.error(It + DD.id, JD), sD(!1)
            }
            if (kD && JD.loaded) try {
              FD()
            } catch (FD) {
              qt.error(`Error while processing buffered events PostHog app with config id ${DD.id}`, FD), JD.errored = !0
            }
          }
          _setupSiteApps() {
            const DD = this.siteAppLoaders || [];
            for (const JD of DD) this.apps[JD.id] = {
              id: JD.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const JD of DD) this.setupSiteApp(JD)
          }
          _onCapturedEvent(DD) {
            if (0 === Object.keys(this.apps).length) return;
            const JD = this.globalsForEvent(DD);
            for (const FD of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var DD;
                return null === (DD = FD.processEvent) || void 0 === DD ? void 0 : DD.call(FD, JD)
              }))
            } catch (JD) {
              qt.error(`Error while processing event ${DD.event} for site app ${FD.id}`, JD)
            }
          }
          onRemoteConfig(DD) {
            var JD, FD, kD;
            if (null === (JD = this.siteAppLoaders) || void 0 === JD ? void 0 : JD.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (DD => this._onCapturedEvent(DD)))) : void qt.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (FD = this._stopBuffering) || void 0 === FD || FD.call(this), !DD.ok) return;
            const sD = DD.config;
            if (null === (kD = sD.siteApps) || void 0 === kD ? void 0 : kD.length)
              if (this.isEnabled)
                for (const {
                    id: dD,
                    url: uD
                  }
                  of sD.siteApps) {
                  var UD, xD;
                  dF[`__$$ph_site_app_${dD}`] = this._instance, null === (UD = dF.__PosthogExtensions__) || void 0 === UD || null === (xD = UD.loadSiteApp) || void 0 === xD || xD.call(UD, this._instance, uD, (DD => {
                    if (DD) return qt.error(It + dD, DD)
                  }))
                } else qt.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Re = {
        tracingHeaders: class {
          constructor(DD) {
            this._instance = DD, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const DD = this._syncHostnamesForPatch();
              var JD, FD;
              DD ? (qF(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (JD = dF.__PosthogExtensions__) || void 0 === JD || null === (JD = JD.tracingHeadersPatchFns) || void 0 === JD ? void 0 : JD._patchXHR(DD, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), qF(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (FD = FD.tracingHeadersPatchFns) || void 0 === FD ? void 0 : FD._patchFetch(DD, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(DD) {
            var JD, FD, kD;
            (null === (JD = dF.__PosthogExtensions__) || void 0 === JD ? void 0 : JD.tracingHeadersPatchFns) ? DD(): null === (FD = dF.__PosthogExtensions__) || void 0 === FD || null === (kD = FD.loadExternalDependency) || void 0 === kD || kD.call(FD, this._instance, "tracing-headers", (JD => {
              if (JD) return ut.error("failed to load script", JD);
              DD()
            }))
          }
          _getConfiguredHostnames() {
            var DD, JD;
            return null !== (DD = null !== (JD = this._instance.config.tracing_headers) && void 0 !== JD ? JD : this._instance.config.addTracingHeaders) && void 0 !== DD ? DD : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const DD = this._getConfiguredHostnames();
            return LF(DD) ? (LF(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...DD) : this._hostnamesForPatch = [...DD], DD.length > 0 ? this._hostnamesForPatch : void 0) : (LF(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = DD || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var DD, JD;
            null === (DD = this._restoreXHRPatch) || void 0 === DD || DD.call(this), null === (JD = this._restoreFetchPatch) || void 0 === JD || JD.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      He = fs({
        surveys: class extends Vt {
          constructor(DD) {
            var JD;
            super(new Et(DD), (JD = DD, {
              get projectToken() {
                return JD.config.token
              },
              kv: new Kt(JD)
            })), this._instance = DD
          }
          _sendSurveysRequest(DD, JD) {
            const FD = JD.query ? Vz(DD, JD.query) : DD;
            return new Promise((DD => {
              var kD;
              this._instance._send_request({
                method: JD.method,
                url: this._instance.requestRouter.endpointFor(null !== (kD = JD.target) && void 0 !== kD ? kD : "api", FD),
                data: JD.body,
                headers: JD.headers,
                timeout: JD.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: JD.transport,
                compression: JD.compression,
                timestampMode: JD.sentAt,
                callback: DD
              })
            }))
          }
        }
      }, Ke),
      oe = {
        toolbar: class {
          constructor(DD) {
            this.instance = DD
          }
          _setToolbarState(DD) {
            dF.ph_toolbar_state = DD
          }
          _getToolbarState() {
            var DD;
            return null !== (DD = dF.ph_toolbar_state) && void 0 !== DD ? DD : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var kD, sD;
            if (Wx(this.instance.config)) return !1;
            if (!XJ || !AJ) return !1;
            DD = null !== (kD = DD) && void 0 !== kD ? kD : XJ.location, FD = null !== (sD = FD) && void 0 !== sD ? sD : XJ.history;
            try {
              if (!JD) {
                try {
                  XJ.localStorage.setItem("test", "test"), XJ.localStorage.removeItem("test")
                } catch (DD) {
                  return !1
                }
                JD = null == XJ ? void 0 : XJ.localStorage
              }
              const kD = Yt || Pu(DD.hash, "__posthog") || Pu(DD.hash, "state");
              let sD;
              const UD = kD ? ys((() => JSON.parse(atob(decodeURIComponent(kD))))) || ys((() => JSON.parse(decodeURIComponent(kD)))) : null;
              return UD && "ph_authorize" === UD.action ? (sD = UD, sD.source = "url", sD && Object.keys(sD).length > 0 && (UD.desiredHash ? DD.hash = UD.desiredHash : FD ? FD.replaceState(FD.state, "", DD.pathname + DD.search) : DD.hash = "")) : (sD = JSON.parse(JD.getItem(Mt) || "{}"), sD.source = "localstorage", delete sD.userIntent), !(!sD.token || this.instance.config.token !== sD.token || (this.loadToolbar(sD), 0))
            } catch (DD) {
              return !1
            }
          }
          _callLoadToolbar(DD) {
            const JD = dF.ph_load_toolbar || dF.ph_load_editor;
            !ZF(JD) && SF(JD) ? JD(DD, this.instance) : Nt.warn("No toolbar load function found")
          }
          loadToolbar(DD) {
            const JD = !!(null == AJ ? void 0 : AJ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!XJ || JD) return !1;
            const FD = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              kD = fs(fs({
                token: this.instance.config.token
              }, DD), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, FD ? {
                instrument: !1
              } : {});
            if (XJ.localStorage.setItem(Mt, JSON.stringify(fs(fs({}, kD), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(kD);
            else if (0 === this._getToolbarState()) {
              var sD, UD;
              this._setToolbarState(1), null === (sD = dF.__PosthogExtensions__) || void 0 === sD || null === (UD = sD.loadExternalDependency) || void 0 === UD || UD.call(sD, this.instance, "toolbar", (DD => {
                if (DD) return Nt.error("[Toolbar] Failed to load", DD), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(kD)
              })), wx(XJ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(kD)
              }))
            }
            return !0
          }
          _loadEditor(DD) {
            return this.loadToolbar(DD)
          }
          maybeLoadEditor() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(DD, JD, FD)
          }
        }
      },
      ge = fs({
        experiments: class DD {
          get _config() {
            return this._instance.config
          }
          constructor(JD) {
            var FD = this;
            this._instance = JD, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let JD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              FD.getWebExperiments((JD => {
                DD._logInfo("retrieved web experiments from the server"), FD._flagToExperiments = new Map, JD.forEach((JD => {
                  if (JD.feature_flag_key) {
                    var kD;
                    FD._flagToExperiments && (DD._logInfo("setting flag key ", JD.feature_flag_key, " to web experiment ", JD), null === (kD = FD._flagToExperiments) || void 0 === kD || kD.set(JD.feature_flag_key, JD));
                    const sD = FD._instance.getFeatureFlag(JD.feature_flag_key);
                    IF(sD) && JD.variants[sD] && FD._applyTransforms(JD.name, sD, JD.variants[sD].transforms)
                  } else if (JD.variants)
                    for (const sD in JD.variants) {
                      const kD = JD.variants[sD];
                      DD._matchesTestVariant(kD, FD._instance) && FD._applyTransforms(JD.name, sD, kD.transforms)
                    }
                }))
              }), JD)
            }, this._instance.onFeatureFlags((DD => {
              this.onFeatureFlags(DD)
            }))
          }
          initialize() {}
          onFeatureFlags(JD) {
            if (this._is_bot()) DD._logInfo(se);
            else if (!this._config.disable_web_experiments) {
              if (ZF(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              DD._logInfo("applying feature flags", JD), JD.forEach((DD => {
                var JD;
                if (this._flagToExperiments && (null === (JD = this._flagToExperiments) || void 0 === JD ? void 0 : JD.has(DD))) {
                  var FD;
                  const JD = this._instance.getFeatureFlag(DD),
                    kD = null === (FD = this._flagToExperiments) || void 0 === FD ? void 0 : FD.get(DD);
                  JD && (null == kD ? void 0 : kD.variants[JD]) && this._applyTransforms(kD.name, JD, kD.variants[JD].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const JD = DD.getWindowLocation();
            if (null == JD ? void 0 : JD.search) {
              const FD = gu(null == JD ? void 0 : JD.search, "__experiment_id"),
                kD = gu(null == JD ? void 0 : JD.search, "__experiment_variant");
              FD && kD && (DD._logInfo(`previewing web experiments ${FD} && ${kD}`), this.getWebExperiments((DD => {
                this._showPreviewWebExperiment(parseInt(FD), kD, DD)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(DD, JD, FD) {
            if (this._config.disable_web_experiments && !FD) return DD([]);
            const kD = this._instance.get_property("$web_experiments");
            if (kD && !JD) return DD(kD);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: JD => DD(200 === JD.statusCode && JD.json && JD.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(JD, FD, kD) {
            const sD = kD.filter((DD => DD.id === JD));
            sD && sD.length > 0 && (DD._logInfo(`Previewing web experiment [${sD[0].name}] with variant [${FD}]`), this._applyTransforms(sD[0].name, FD, sD[0].variants[FD].transforms))
          }
          static _matchesTestVariant(JD, FD) {
            return !ZF(JD.conditions) && DD._matchUrlConditions(JD, FD) && DD._matchUTMConditions(JD)
          }
          static _matchUrlConditions(JD, FD) {
            var kD;
            if (ZF(JD.conditions) || ZF(null === (kD = JD.conditions) || void 0 === kD ? void 0 : kD.url)) return !0;
            const sD = DD.getWindowLocation();
            if (sD) {
              var UD, xD, dD;
              const DD = Vd(FD, sD.href);
              return !(null === (UD = JD.conditions) || void 0 === UD ? void 0 : UD.url) || Ue[null !== (xD = null === (dD = JD.conditions) || void 0 === dD ? void 0 : dD.urlMatchType) && void 0 !== xD ? xD : "icontains"](JD.conditions.url, DD)
            }
            return !1
          }
          static getWindowLocation() {
            return null == XJ ? void 0 : XJ.location
          }
          static _matchUTMConditions(DD) {
            var JD;
            if (ZF(DD.conditions) || ZF(null === (JD = DD.conditions) || void 0 === JD ? void 0 : JD.utm)) return !0;
            const FD = wu();
            if (FD.utm_source) {
              var kD, sD, UD, xD, dD, uD, pD, zD;
              const JD = !(null === (kD = DD.conditions) || void 0 === kD || null === (kD = kD.utm) || void 0 === kD ? void 0 : kD.utm_campaign) || (null === (sD = DD.conditions) || void 0 === sD || null === (sD = sD.utm) || void 0 === sD ? void 0 : sD.utm_campaign) == FD.utm_campaign,
                jD = !(null === (UD = DD.conditions) || void 0 === UD || null === (UD = UD.utm) || void 0 === UD ? void 0 : UD.utm_source) || (null === (xD = DD.conditions) || void 0 === xD || null === (xD = xD.utm) || void 0 === xD ? void 0 : xD.utm_source) == FD.utm_source,
                tD = !(null === (dD = DD.conditions) || void 0 === dD || null === (dD = dD.utm) || void 0 === dD ? void 0 : dD.utm_medium) || (null === (uD = DD.conditions) || void 0 === uD || null === (uD = uD.utm) || void 0 === uD ? void 0 : uD.utm_medium) == FD.utm_medium,
                eD = !(null === (pD = DD.conditions) || void 0 === pD || null === (pD = pD.utm) || void 0 === pD ? void 0 : pD.utm_term) || (null === (zD = DD.conditions) || void 0 === zD || null === (zD = zD.utm) || void 0 === zD ? void 0 : zD.utm_term) == FD.utm_term;
              return JD && tD && eD && jD
            }
            return !1
          }
          static _logInfo(DD) {
            for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
            ax.info(`[WebExperiments] ${DD}`, FD)
          }
          _applyTransforms(JD, FD, kD) {
            this._is_bot() ? DD._logInfo(se) : "control" !== FD ? kD.forEach((kD => {
              if (kD.selector) {
                var sD;
                DD._logInfo(`applying transform of variant ${FD} for experiment ${JD} `, kD);
                const UD = null === (sD = document) || void 0 === sD ? void 0 : sD.querySelectorAll(kD.selector);
                null == UD || UD.forEach((DD => {
                  const JD = DD;
                  kD.html && (JD.innerHTML = kD.html), kD.css && JD.setAttribute("style", kD.css)
                }))
              }
            })) : DD._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return WJ && this._instance ? Jj(WJ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Ke),
      ve = {
        conversations: class {
          constructor(DD) {
            this._instance = DD, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(DD) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = DD.ok, !DD.ok) return;
            const JD = DD.config.conversations;
            ZF(JD) || (TF(JD) ? this._isConversationsEnabled = JD : (this._isConversationsEnabled = JD.enabled, this._remoteConfig = JD), this.loadIfEnabled())
          }
          reset() {
            var DD;
            null === (DD = this._conversationsManager) || void 0 === DD || DD.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Wx(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const DD = null == dF ? void 0 : dF.__PosthogExtensions__;
            if (DD && !qF(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const JD = DD.initConversations;
                  if (JD) return this._completeInitialization(JD), void(this._isInitializing = !1);
                  const FD = DD.loadExternalDependency;
                  if (!FD) return void this._handleLoadError(RJ);
                  FD(this._instance, "conversations", (JD => {
                    JD || !DD.initConversations ? this._handleLoadError("Could not load conversations script", JD) : this._completeInitialization(DD.initConversations), this._isInitializing = !1
                  }))
                } catch (DD) {
                  this._handleLoadError("Error initializing conversations", DD), this._isInitializing = !1
                }
              } else xe.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(DD) {
            if (this._remoteConfig) try {
              this._conversationsManager = DD(this._remoteConfig, this._instance), this._loadFailed = !1, xe.info("Conversations loaded successfully")
            } catch (DD) {
              this._handleLoadError("Error completing conversations initialization", DD)
            } else xe.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(DD, JD) {
            xe.error(DD, JD), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : xe.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !CF(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Wx(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : qF(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? ZF(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == dF ? void 0 : dF.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var DD, JD;
            return null !== (DD = null === (JD = this._conversationsManager) || void 0 === JD ? void 0 : JD.isVisible()) && void 0 !== DD && DD
          }
          sendMessage(DD, JD, FD) {
            var kD = this;
            return gF((function*() {
              return kD._conversationsManager ? kD._conversationsManager.sendMessage(DD, JD, FD) : (xe.warn(de), null)
            }))()
          }
          getMessages(DD, JD) {
            var FD = this;
            return gF((function*() {
              return FD._conversationsManager ? FD._conversationsManager.getMessages(DD, JD) : (xe.warn(de), null)
            }))()
          }
          markAsRead(DD) {
            var JD = this;
            return gF((function*() {
              return JD._conversationsManager ? JD._conversationsManager.markAsRead(DD) : (xe.warn(de), null)
            }))()
          }
          getTickets(DD) {
            var JD = this;
            return gF((function*() {
              return JD._conversationsManager ? JD._conversationsManager.getTickets(DD) : (xe.warn(de), null)
            }))()
          }
          requestRestoreLink(DD) {
            var JD = this;
            return gF((function*() {
              return JD._conversationsManager ? JD._conversationsManager.requestRestoreLink(DD) : (xe.warn(de), null)
            }))()
          }
          restoreFromToken(DD) {
            var JD = this;
            return gF((function*() {
              return JD._conversationsManager ? JD._conversationsManager.restoreFromToken(DD) : (xe.warn(de), null)
            }))()
          }
          restoreFromUrlToken() {
            var DD = this;
            return gF((function*() {
              return DD._conversationsManager ? DD._conversationsManager.restoreFromUrlToken() : (xe.warn(de), null)
            }))()
          }
          getCurrentTicketId() {
            var DD, JD;
            return null !== (DD = null === (JD = this._conversationsManager) || void 0 === JD ? void 0 : JD.getCurrentTicketId()) && void 0 !== DD ? DD : null
          }
          getWidgetSessionId() {
            var DD, JD;
            return null !== (DD = null === (JD = this._conversationsManager) || void 0 === JD ? void 0 : JD.getWidgetSessionId()) && void 0 !== DD ? DD : null
          }
          _onIdentityChanged() {
            var DD;
            null === (DD = this._conversationsManager) || void 0 === DD || DD.setIdentity()
          }
          _onIdentityCleared() {
            var DD;
            null === (DD = this._conversationsManager) || void 0 === DD || DD.clearIdentity()
          }
        }
      },
      Pe = {
        logs: class extends he {
          constructor(DD) {
            super({
              get() {
                var JD;
                return null == DD || null === (JD = DD.config) || void 0 === JD ? void 0 : JD.logs
              },
              captureHintKey: oD,
              get remoteConfigWillArrive() {
                var JD, FD;
                return !(null === (JD = DD._shouldDisableFlags) || void 0 === JD ? void 0 : JD.call(DD)) || !!(null === (FD = dF._POSTHOG_REMOTE_CONFIG) || void 0 === FD || null === (FD = FD[DD.config.token]) || void 0 === FD ? void 0 : FD.config)
              }
            }, (() => function(DD) {
              var JD;
              const FD = {};
              if (FD.distinctId = DD.get_distinct_id(), DD.sessionManager) {
                const {
                  sessionId: JD,
                  windowId: kD,
                  sessionStartTimestamp: sD,
                  lastActivityTimestamp: UD
                } = DD.sessionManager.checkAndGetSessionAndWindowId(!0);
                FD.sessionId = JD, FD.windowId = kD, ZF(sD) || (FD.sessionStartTimestamp = sD), ZF(UD) || (FD.lastActivityTimestamp = UD)
              }
              if ((null == dF || null === (JD = dF.location) || void 0 === JD ? void 0 : JD.href) && (FD.currentUrl = DD.config.disable_capture_url_hashes ? es(dF.location.href) : dF.location.href), DD.featureFlags) {
                const JD = DD.featureFlags.getFlags();
                JD && JD.length > 0 && (FD.activeFeatureFlags = JD)
              }
              return FD
            }(DD))), this._instance = DD, this.name = Ij, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const DD = Rx("[logs]"),
              JD = null == dF ? void 0 : dF.__PosthogExtensions__;
            if (!JD) return void DD.error("PostHog Extensions not found.");
            const FD = JD.loadExternalDependency;
            if (FD) return DD => {
              FD(this._instance, "logs", (FD => {
                const kD = JD.logs;
                DD(FD, (null == kD ? void 0 : kD.initializeLogs) ? {
                  initialize: DD => kD.initializeLogs(DD),
                  replay(DD, JD) {
                    var FD;
                    return null === (FD = kD.replayConsoleBuffer) || void 0 === FD ? void 0 : FD.call(kD, DD, JD)
                  }
                } : void 0)
              }))
            };
            DD.error(RJ)
          }
        }
      },
      le = {
        metrics: class {
          constructor(DD) {
            this._instance = DD, this._logger = Rx("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var DD;
            if (this._disposed) return;
            const JD = !!(null === (DD = this._instance.config.metrics) || void 0 === DD ? void 0 : DD.network);
            JD && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (DD => {
              let JD = !0;
              const FD = () => JD ? (DD => {
                  var JD;
                  const FD = null === (JD = DD.config.metrics) || void 0 === JD ? void 0 : JD.network;
                  return !0 === FD ? {} : FD || void 0
                })(DD) : void 0,
                kD = qe(DD, FD),
                sD = Ie(DD, FD);
              return () => {
                JD = !1, kD(), sD()
              }
            })(this._instance) : !JD && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var DD;
            const JD = null === (DD = this._instance) || void 0 === DD || null === (DD = DD.config) || void 0 === DD ? void 0 : DD.metrics;
            var FD;
            return this._core && this._resolvedFrom === JD || (null === (FD = this._core) || void 0 === FD || FD.reset(), this._resolvedFrom = JD, this._core = new Mx(this._createHost(), function(DD) {
              var JD, FD, kD, sD, UD;
              const xD = null == DD ? void 0 : DD.resourceAttributes;
              return {
                serviceName: null !== (JD = null == xD ? void 0 : xD["service.name"]) && void 0 !== JD ? JD : null == DD ? void 0 : DD.serviceName,
                serviceVersion: null !== (FD = null == xD ? void 0 : xD["service.version"]) && void 0 !== FD ? FD : null == DD ? void 0 : DD.serviceVersion,
                environment: null !== (kD = null == xD ? void 0 : xD["deployment.environment"]) && void 0 !== kD ? kD : null == DD ? void 0 : DD.environment,
                resourceAttributes: xD,
                beforeSend: null == DD ? void 0 : DD.beforeSend,
                flushIntervalMs: null !== (sD = null == DD ? void 0 : DD.flushIntervalMs) && void 0 !== sD ? sD : 1e4,
                maxSeriesPerFlush: null !== (UD = null == DD ? void 0 : DD.maxSeriesPerFlush) && void 0 !== UD ? UD : 1e3
              }
            }(JD), this._logger)), this._core
          }
          count(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              FD = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(DD, JD, FD)
          }
          gauge(DD, JD, FD) {
            this._getCore().gauge(DD, JD, FD)
          }
          histogram(DD, JD, FD) {
            this._getCore().histogram(DD, JD, FD)
          }
          flush(DD) {
            if (!this._core) return Promise.resolve();
            if (DD) {
              const JD = this._core.drainWindow();
              return JD && this._sendMetricsBatch(JD, DD), Promise.resolve()
            }
            return this._core.flush().catch((DD => this._logger.error("PostHog metrics flush failed:", DD)))
          }
          reset() {
            var DD;
            null === (DD = this._core) || void 0 === DD || DD.reset()
          }
          dispose() {
            var DD, JD;
            this._disposed = !0, null === (DD = this._stopNetworkMetrics) || void 0 === DD || DD.call(this), this._stopNetworkMetrics = void 0, null === (JD = this._core) || void 0 === JD || JD.reset()
          }
          _createHost() {
            const DD = this._instance,
              JD = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !DD.is_capturing()
              },
              _sendMetricsBatch: DD => JD._sendMetricsBatch(DD),
              getLibraryId: () => UD.LIB_NAME,
              getLibraryVersion: () => UD.LIB_VERSION
            }
          }
          _sendMetricsBatch(DD, JD) {
            return new Promise((FD => {
              let kD = !1;
              const sD = DD => {
                  kD || (kD = !0, clearTimeout(UD), FD(DD))
                },
                UD = setTimeout((() => sD({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(fs(fs({
                method: "POST",
                url: this._metricsUrl(),
                data: DD,
                compression: "best-available",
                batchKey: "metrics"
              }, JD && {
                transport: JD
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(DD) {
                  const JD = DD.statusCode;
                  if (JD >= 200 && 300 > JD) sD({
                    kind: "ok"
                  });
                  else if (413 === JD) sD({
                    kind: "too-large"
                  });
                  else if (0 !== JD && 408 !== JD && 429 !== JD && 500 > JD) sD({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${JD}`)
                  });
                  else {
                    var FD;
                    sD({
                      kind: "retry-later",
                      error: null !== (FD = DD.error) && void 0 !== FD ? FD : new Error(`metrics request failed with status ${JD}`)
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
      Oe = {
        webMCP: class {
          constructor(DD) {
            this._instance = DD, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const DD = null == AJ ? void 0 : AJ.modelContext;
            if (!DD || !SF(DD.registerTool)) return;
            const JD = ce.get(DD);
            if (JD) return JD.instances.add(this._instance), void(this._isPatched = !0);
            const FD = {
                instances: new Set([this._instance])
              },
              kD = DD.registerTool,
              sD = this;
            dt(DD, "registerTool", (DD => {
              const JD = DD;
              return function(DD) {
                let kD = DD;
                for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
                try {
                  kD = sD._wrapTool(DD, FD)
                } catch (FD) {
                  return JD.call(this, DD, ...xD)
                }
                return JD.call(this, kD, ...xD)
              }
            })), DD.registerTool !== kD && (ce.set(DD, FD), this._isPatched = !0)
          }
          _wrapTool(DD, JD) {
            if (!DD || !SF(DD.execute)) return DD;
            const FD = DD.execute,
              kD = this,
              {
                tool: sD,
                injected: UD
              } = function(DD, JD) {
                const FD = {
                    intent: !1,
                    model: !1
                  },
                  kD = DD.inputSchema;
                if (! function(DD) {
                    return !!qF(DD) || fF(DD) && Object.keys(DD).every((DD => Ce.has(DD) || DD.startsWith("x-"))) && !0 !== DD.additionalProperties && !fF(DD.additionalProperties) && (!DD.type || "object" === DD.type) && (!DD.properties || fF(DD.properties)) && (!DD.required || LF(DD.required))
                  }(kD)) return {
                  tool: Te(DD),
                  injected: FD
                };
                const sD = (null == kD ? void 0 : kD.properties) || {},
                  UD = DD => be(sD, DD) || LF(null == kD ? void 0 : kD.required) && kD.required.includes(DD);
                if (FD.intent = JD.intent && !UD("context"), FD.model = JD.model && !UD("llm_model"), !FD.intent && !FD.model) return {
                  tool: Te(DD),
                  injected: FD
                };
                const xD = fs({}, sD),
                  dD = LF(null == kD ? void 0 : kD.required) ? [...kD.required] : [];
                return FD.intent && (xD.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, dD.includes("context") || dD.push("context")), FD.model && (xD.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, dD.includes("llm_model") || dD.push("llm_model")), {
                  tool: Te(DD, fs(fs({}, kD), {}, {
                    type: (null == kD ? void 0 : kD.type) || "object",
                    properties: xD,
                    required: dD
                  })),
                  injected: FD
                }
              }(DD, function(DD) {
                const JD = {
                  intent: !1,
                  model: !1
                };
                for (const FD of DD.instances) {
                  const DD = Ve(FD.config.capture_webmcp);
                  JD.intent || (JD.intent = !0 === (null == DD ? void 0 : DD.intent)), JD.model || (JD.model = !0 === (null == DD ? void 0 : DD.model))
                }
                return JD
              }(JD));
            return Object.defineProperty(sD, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var xD = arguments.length, dD = new Array(xD), uD = 0; uD < xD; uD++) dD[uD] = arguments[uD];
                const pD = new Date,
                  zD = function(DD, JD) {
                    if (!fF(DD)) return {};
                    try {
                      const FD = JD.intent ? ie(DD.context, 2048, !0) : void 0,
                        kD = JD.model ? ie(DD.llm_model, 256) : void 0;
                      return fs(fs({}, FD && "{}" !== FD ? {
                        intent: FD
                      } : {}), kD && "unknown" !== kD.toLowerCase() ? {
                        model: kD
                      } : {})
                    } catch (DD) {
                      return {}
                    }
                  }(dD[0], UD),
                  jD = function(DD, JD) {
                    const FD = DD[0];
                    if (!fF(FD)) return DD;
                    try {
                      const kD = JD.intent && be(FD, "context"),
                        sD = JD.model && be(FD, "llm_model");
                      if (!kD && !sD) return DD;
                      const UD = fs({}, FD);
                      return kD && delete UD.context, sD && delete UD.llm_model, [UD, ...DD.slice(1)]
                    } catch (JD) {
                      return DD
                    }
                  }(dD, UD);
                let tD;
                try {
                  tD = FD.apply(this === sD ? DD : this, jD)
                } catch (DD) {
                  throw kD._captureToolCall(JD, sD, pD, !0, zD), DD
                }
                return (eD = tD) && "function" == typeof eD.then ? Promise.resolve(tD).then((DD => (kD._captureToolCall(JD, sD, pD, me(DD), zD), DD)), (DD => {
                  throw kD._captureToolCall(JD, sD, pD, !0, zD), DD
                })) : (kD._captureToolCall(JD, sD, pD, me(tD), zD), tD);
                var eD
              }
            }), sD
          }
          _captureToolCall(DD, JD, FD, kD, sD) {
            const UD = Date.now() - FD.getTime();
            for (const xD of DD.instances) {
              const dD = Ve(xD.config.capture_webmcp);
              if (dD) try {
                xD.capture("$mcp_tool_call", fs(fs({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: JD.name,
                  $mcp_resource_name: JD.name,
                  $mcp_tool_description: JD.description,
                  $mcp_server_name: null == DF ? void 0 : DF.hostname,
                  $mcp_duration_ms: UD,
                  $mcp_is_error: kD
                }, dD.intent && sD.intent ? {
                  $mcp_intent: sD.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), dD.model && sD.model ? {
                  $mcp_llm_model: sD.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: FD
                })
              } catch (DD) {
                continue
              }
            }
          }
        }
      };
    Xj.__defaultExtensionClasses = fs({}, fs(fs(fs(fs(fs(fs(fs(fs(fs(fs(fs(fs(fs(fs({}, Ke), Ee), Ye), Me), Ne), ae), He), Re), oe), ge), ve), Pe), le), Oe));
    const Qe = function() {
      UD.SDK_DIST_CHANNEL = "npm";
      const DD = Vj[gj] = new Xj;
      return function() {
        function DD() {
          DD.done || (DD.done = !0, oz = !1, ox(Vj, (function(DD) {
            DD._dom_loaded()
          })))
        }(null == AJ ? void 0 : AJ.addEventListener) ? "complete" === AJ.readyState ? DD() : wx(AJ, "DOMContentLoaded", DD, {
          capture: !1
        }): XJ && ax.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), DD
    }()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);