export const id = 319;
export const ids = [319];
export const modules = {
  44074: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => Hw,
      h: () => Mv
    });
    const AP = "0.9.4",
      fP = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: AP
      };
    var sP = fP;
    const SP = "$early_access_features",
      GP = "$active_feature_flags",
      lP = "$feature_flag_details",
      wP = "$feature_flag_errors",
      IP = "$feature_flag_evaluated_at",
      gP = "$feature_flag_request_id",
      jP = "$minimal_flag_called_events",
      vP = "$enabled_feature_flags",
      yP = "$stored_group_properties",
      zP = "$stored_person_properties",
      pP = "$flag_call_reported",
      xP = "$flag_call_reported_session_id",
      LP = "$feature_flag_payloads",
      HP = "$override_feature_flags",
      ZP = "$override_feature_flag_payloads",
      nP = "visibilitychange",
      DP = "$people_distinct_id",
      TP = "distinct_id",
      hP = "$device_id",
      aP = "$device_model",
      YP = "__alias",
      iP = "__cmpns",
      WP = "$fbc",
      mP = "$fbc_persistence",
      OP = "$fbp",
      rP = "$fbp_persistence",
      XP = "__timers",
      oP = "$autocapture_disabled_server_side",
      NP = "$heatmaps_enabled_server_side",
      cP = "$exception_capture_enabled_server_side",
      FP = "$error_tracking_suppression_rules",
      kP = "$error_tracking_capture_extension_exceptions",
      qP = "$web_vitals_enabled_server_side",
      eP = "$dead_clicks_enabled_server_side",
      dP = "$product_tours_enabled_server_side",
      KP = "$logs_capture_enabled_server_side",
      BP = "$web_vitals_allowed_metrics",
      QP = "$session_recording_remote_config",
      CP = "$session_recording_enabled_server_side",
      MP = "$replay_sample_rate",
      UP = "$replay_override_sampling",
      tP = "$replay_override_linked_flag",
      bP = "$replay_override_url_trigger",
      VP = "$replay_override_event_trigger",
      EP = "$sesid",
      uP = "$session_is_sampled",
      PJ = "$session_past_minimum_duration",
      JJ = "$session_recording_url_trigger_activated_session",
      RJ = "$session_recording_event_trigger_activated_session",
      AJ = "$debug_first_full_snapshot_timestamp",
      fJ = "$sess_rec_flush_size",
      sJ = "$groups",
      SJ = "$surveys",
      GJ = "$surveys_loaded_at",
      lJ = "$surveys_activated",
      wJ = "$surveys_activated_session",
      IJ = "$surveys_activated_timestamps",
      gJ = "ph_product_tours",
      jJ = "$product_tours_activated",
      vJ = "$product_tours_activated_session",
      yJ = "$conversations_widget_session_id",
      zJ = "$conversations_ticket_id",
      pJ = "$conversations_widget_state",
      xJ = "$conversations_user_traits",
      LJ = "$user_state",
      HJ = "$client_session_props",
      ZJ = "$capture_rate_limit",
      nJ = "$initial_campaign_params",
      DJ = "$initial_referrer_info",
      TJ = "$initial_person_info",
      hJ = "$epp",
      aJ = "$posthog_cookieless",
      YJ = "$cookieless_mode",
      iJ = "$sdk_debug_extensions_init_method",
      WJ = "$sdk_debug_extensions_init_time_ms",
      mJ = "$sdk_debug_recording_script_not_loaded",
      OJ = "$sdk_debug_replay_stale_config",
      rJ = "$sdk_debug_replay_event_trigger_status",
      XJ = "$sdk_debug_replay_linked_flag_trigger_status",
      oJ = "$sdk_debug_replay_matched_recording_trigger_groups",
      NJ = "$sdk_debug_replay_pending_trigger_conditions",
      cJ = "$sdk_debug_replay_remote_trigger_matching_config",
      FJ = "$sdk_debug_replay_trigger_groups_count",
      kJ = "$sdk_debug_replay_url_trigger_status",
      qJ = "$session_recording_start_reason",
      eJ = "PostHog loadExternalDependency extension not found.",
      dJ = "anonymous",
      KJ = "identified",
      BJ = "identified_only",
      QJ = "beforeunload",
      CJ = "$pageview",
      MJ = "$pageleave",
      UJ = "$identify",
      tJ = "$groupidentify",
      bJ = "u" > typeof window ? window : void 0,
      VJ = "u" > typeof globalThis ? globalThis : bJ,
      EJ = null == VJ ? void 0 : VJ.navigator,
      uJ = null == VJ ? void 0 : VJ.document,
      PR = null == VJ ? void 0 : VJ.location,
      JR = null == VJ ? void 0 : VJ.fetch,
      RR = (null == VJ ? void 0 : VJ.XMLHttpRequest) && "withCredentials" in new VJ.XMLHttpRequest ? VJ.XMLHttpRequest : void 0,
      AR = null == VJ ? void 0 : VJ.AbortController,
      fR = null == VJ ? void 0 : VJ.CompressionStream,
      sR = null == EJ ? void 0 : EJ.userAgent,
      SR = "undefined" != typeof globalThis ? globalThis : bJ;
    SR && "undefined" == typeof self && (SR.self = SR), SR && "undefined" == typeof File && (SR.File = function() {});
    const GR = null != bJ ? bJ : {};
    var lR = function(PP) {
        return PP.AnonymousId = "anonymous_id", PP.DistinctId = "distinct_id", PP.Props = "props", PP.EnablePersonProcessing = "enable_person_processing", PP.PersonMode = "person_mode", PP.FeatureFlagDetails = "feature_flag_details", PP.FeatureFlags = "feature_flags", PP.FeatureFlagPayloads = "feature_flag_payloads", PP.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", PP.BootstrapFeatureFlags = "bootstrap_feature_flags", PP.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", PP.OverrideFeatureFlags = "override_feature_flags", PP.Queue = "queue", PP.AiQueue = "ai_queue", PP.AiCaptureQueue = "ai_capture_queue", PP.LogsQueue = "logs_queue", PP.OptedOut = "opted_out", PP.SessionId = "session_id", PP.SessionStartTimestamp = "session_start_timestamp", PP.SessionLastTimestamp = "session_timestamp", PP.PersonProperties = "person_properties", PP.GroupProperties = "group_properties", PP.InstalledAppBuild = "installed_app_build", PP.InstalledAppVersion = "installed_app_version", PP.SessionReplay = "session_replay", PP.PushRegistered = "push_registered", PP.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", PP.SurveyLastSeenDate = "survey_last_seen_date", PP.SurveysInProgress = "surveys_in_progress", PP.SurveysSeen = "surveys_seen", PP.Surveys = "surveys", PP.RemoteConfig = "remote_config", PP.FlagsEndpointWasHit = "flags_endpoint_was_hit", PP.DeviceId = "device_id", PP
      }({}),
      wR = function(PP) {
        return PP.GZipJS = "gzip-js", PP.Base64 = "base64", PP
      }({});
    const IR = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      gR = ["token"];

    function jR(PP, JP) {
      return -1 !== PP.indexOf(JP)
    }
    const vR = function(PP) {
        return PP.trim()
      },
      yR = function(PP) {
        return PP.replace(/^\$/, "")
      };

    function zR(PP) {
      var JP;
      const RP = [];
      return null !== (JP = JSON.stringify(PP, (function(PP, JP) {
        if ("bigint" == typeof JP) return JP.toString();
        if ("function" != typeof JP && "symbol" != typeof JP) {
          if (JP instanceof Error) return {
            name: JP.name,
            message: JP.message,
            stack: JP.stack
          };
          if (JP && "object" == typeof JP) {
            for (; RP.length > 0 && RP[RP.length - 1] !== this;) RP.pop();
            if (RP.includes(JP)) return "[Circular]";
            RP.push(JP)
          }
          return JP
        }
      }))) && void 0 !== JP ? JP : "null"
    }
    const pR = Object.prototype,
      xR = pR.hasOwnProperty,
      LR = pR.toString,
      HR = Array.isArray || function(PP) {
        return "[object Array]" === LR.call(PP)
      },
      ZR = PP => "function" == typeof PP,
      nR = PP => PP === Object(PP) && !HR(PP),
      DR = PP => {
        if (nR(PP)) {
          for (const JP in PP)
            if (xR.call(PP, JP)) return !1;
          return !0
        }
        return !1
      },
      TR = PP => void 0 === PP,
      hR = PP => "[object String]" == LR.call(PP),
      aR = PP => hR(PP) && 0 === PP.trim().length,
      YR = PP => null === PP,
      iR = PP => TR(PP) || YR(PP),
      WR = PP => "[object Number]" == LR.call(PP) && PP == PP,
      mR = PP => WR(PP) && PP > 0,
      OR = PP => "[object Boolean]" === LR.call(PP),
      rR = PP => jR(IR, PP),
      XR = PP => jR(gR, PP);

    function oR(PP) {
      return null === PP || "object" != typeof PP
    }

    function NR(PP, JP) {
      return {}.toString.call(PP) === `[object ${JP}]`
    }

    function cR(PP) {
      switch ({}.toString.call(PP)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return kR(PP, Error)
      }
    }

    function FR(PP) {
      return "u" > typeof Event && kR(PP, Event)
    }

    function kR(PP, JP) {
      try {
        return PP instanceof JP
      } catch (PP) {
        return !1
      }
    }
    const qR = [!0, "true", 1, "1", "yes"],
      eR = PP => jR(qR, PP),
      dR = [!1, "false", 0, "0", "no"];

    function KR(PP, JP, RP, AP, fP, sP, SP) {
      try {
        var GP = PP[sP](SP),
          lP = GP.value
      } catch (PP) {
        return void RP(PP)
      }
      GP.done ? JP(lP) : Promise.resolve(lP).then(AP, fP)
    }

    function BR(PP) {
      return function() {
        var JP = this,
          RP = arguments;
        return new Promise((function(AP, fP) {
          var sP = PP.apply(JP, RP);

          function SP(PP) {
            KR(sP, AP, fP, SP, GP, "next", PP)
          }

          function GP(PP) {
            KR(sP, AP, fP, SP, GP, "throw", PP)
          }
          SP(void 0)
        }))
      }
    }
    const QR = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      CR = new Map,
      MR = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!PP) return !1;
        const RP = function(PP, JP) {
            let RP = "";
            for (let AP = 0; JP.length > AP; AP++) {
              const PP = JP[AP];
              RP += PP.length + ":" + PP
            }
            return PP.length + ":" + PP + "|" + JP.length + ":" + RP
          }(PP, JP),
          AP = CR.get(RP);
        if (void 0 !== AP) return AP;
        const fP = PP.toLowerCase(),
          sP = QR.concat(JP).some((PP => -1 !== fP.indexOf(PP.toLowerCase())));
        return 256 > CR.size || CR.clear(), CR.set(RP, sP), sP
      };

    function UR(PP, JP, RP, AP, fP) {
      return JP > RP && (AP.warn("min cannot be greater than max."), JP = RP), WR(PP) ? PP > RP ? (AP.warn(" cannot be  greater than max: " + RP + ". Using max value instead."), RP) : JP > PP ? (AP.warn(" cannot be less than min: " + JP + ". Using min value instead."), JP) : PP : (AP.warn(" must be a number. using max or fallback. max: " + RP + ", fallback: " + fP), UR(null != fP ? fP : RP, JP, RP, AP))
    }
    var tR = class {
      constructor(PP) {
        this._buckets = {}, this._onBucketRateLimited = PP._onBucketRateLimited, this._bucketSize = UR(PP.bucketSize, 0, 100, PP._logger), this._refillRate = UR(PP.refillRate, 0, this._bucketSize, PP._logger), this._refillInterval = UR(PP.refillInterval, 0, 864e5, PP._logger)
      }
      _applyRefill(PP, JP) {
        const RP = Math.floor((JP - PP.lastAccess) / this._refillInterval);
        RP > 0 && (PP.tokens = Math.min(PP.tokens + RP * this._refillRate, this._bucketSize), PP.lastAccess = PP.lastAccess + RP * this._refillInterval)
      }
      consumeRateLimit(PP) {
        var JP;
        const RP = Date.now(),
          AP = String(PP);
        let fP = this._buckets[AP];
        return fP ? this._applyRefill(fP, RP) : (fP = {
          tokens: this._bucketSize,
          lastAccess: RP
        }, this._buckets[AP] = fP), 0 === fP.tokens || (fP.tokens--, 0 === fP.tokens && (null === (JP = this._onBucketRateLimited) || void 0 === JP || JP.call(this, PP)), 0 === fP.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const bR = "Mobile",
      VR = "Android",
      ER = "Tablet",
      uR = "Android Tablet",
      PA = "iPad",
      JA = "Apple Watch",
      RA = "Safari",
      AA = "BlackBerry",
      fA = "Samsung Internet",
      sA = "Chrome",
      SA = "Chrome iOS",
      GA = "Internet Explorer",
      lA = "Internet Explorer Mobile",
      wA = "Opera",
      IA = "Microsoft Edge",
      gA = "Firefox",
      jA = "Firefox iOS",
      vA = "Nintendo",
      yA = "PlayStation",
      zA = "Xbox",
      pA = "Android Mobile",
      xA = "Mobile Safari",
      LA = "Windows",
      HA = "Windows Phone",
      ZA = "Nokia",
      nA = "Ouya",
      DA = "Generic " + bR.toLowerCase(),
      TA = "Generic " + ER.toLowerCase(),
      hA = "Konqueror",
      aA = "Oculus Browser",
      YA = "Vivaldi",
      iA = "Yandex",
      WA = "Whale",
      mA = "DuckDuckGo",
      OA = "Pale Moon",
      rA = "Waterfox",
      XA = "Brave",
      oA = "Claude",
      NA = "Codex",
      cA = "ChatGPT",
      FA = "Google Search App",
      kA = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      qA = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      eA = new RegExp(zA, "i"),
      dA = new RegExp("PlayStation \\w+", "i"),
      KA = new RegExp("Nintendo \\w+", "i"),
      BA = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      QA = {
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
      CA = function(PP, JP, RP, AP) {
        JP = JP || "";
        const fP = function(PP) {
          return (null == PP ? void 0 : PP.brave) ? XA : null
        }(RP);
        return fP || ((null == AP ? void 0 : AP.detectGoogleSearchApp) && jR(PP, "GSA/") ? FA : jR(PP, " OPR/") && jR(PP, "Mini") ? "Opera Mini" : jR(PP, " OPR/") ? wA : BA.test(PP) ? AA : jR(PP, "IEMobile") || jR(PP, "WPDesktop") ? lA : jR(PP, "OculusBrowser") ? aA : jR(PP, "SamsungBrowser") ? fA : jR(PP, "Edge") || jR(PP, "Edg/") ? IA : jR(PP, "Vivaldi/") ? YA : jR(PP, "YaBrowser/") ? iA : jR(PP, "Whale/") ? WA : jR(PP, "DuckDuckGo/") || jR(PP, "Ddg/") ? mA : jR(PP, "Claude/") ? oA : jR(PP, "Codex/") ? NA : jR(PP, "ChatGPT/") ? cA : jR(PP, "FBIOS") ? "Facebook Mobile" : jR(PP, "UCWEB") || jR(PP, "UCBrowser") ? "UC Browser" : jR(PP, "CriOS") ? SA : jR(PP, "CrMo") || jR(PP, sA) ? sA : jR(PP, VR) && jR(PP, RA) ? pA : jR(PP, "FxiOS") ? jA : jR(PP.toLowerCase(), hA.toLowerCase()) ? hA : jR(PP, "Brave/") ? XA : ((PP, JP) => JP && jR(JP, "Apple") || function(PP) {
          return jR(PP, RA) && !jR(PP, sA) && !jR(PP, VR)
        }(PP))(PP, JP) ? jR(PP, bR) ? xA : RA : jR(PP, "PaleMoon/") ? OA : jR(PP, "Waterfox/") ? rA : jR(PP, gA) ? gA : jR(PP, "MSIE") || jR(PP, "Trident/") ? GA : jR(PP, "Gecko") ? gA : "")
      },
      MA = {
        [lA]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [IA]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [sA]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [SA]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [RA]: [kA],
        [xA]: [kA],
        [wA]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [gA]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [jA]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [hA]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [AA]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), kA],
        [pA]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [fA]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [aA]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [YA]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [iA]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [WA]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [XA]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [oA]: [qA],
        [NA]: [qA],
        [cA]: [qA],
        [mA]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [OA]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [rA]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [FA]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [GA]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      UA = function(PP, JP, RP, AP) {
        const fP = CA(PP, JP, RP, AP),
          sP = MA[fP];
        if (TR(sP)) return null;
        for (let SP = 0; sP.length > SP; SP++) {
          const JP = PP.match(sP[SP]);
          if (JP) return parseFloat(JP[JP.length - 2])
        }
        return null
      },
      tA = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), PP => [zA, PP && PP[1] || ""]],
        [new RegExp(vA, "i"), [vA, ""]],
        [new RegExp(yA, "i"), [yA, ""]],
        [BA, [AA, ""]],
        [new RegExp(LA, "i"), (PP, JP) => {
          if (/Phone/.test(JP) || /WPDesktop/.test(JP)) return [HA, ""];
          if (new RegExp(bR).test(JP) && !/IEMobile\b/.test(JP)) return ["Windows Mobile", ""];
          const RP = /Windows NT ([0-9.]+)/i.exec(JP);
          if (RP && RP[1]) {
            let PP = QA[RP[1]] || "";
            return /arm/i.test(JP) && (PP = "RT"), [LA, PP]
          }
          return [LA, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, PP => PP && PP[3] ? ["iOS", [PP[3], PP[4], PP[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, PP => {
          let JP = "";
          return PP && PP.length >= 3 && (JP = TR(PP[2]) ? PP[3] : PP[2]), ["watchOS", JP]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), PP => PP && PP[2] ? [VR, [PP[2], PP[3], PP[4] || "0"].join(".")] : [VR, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, PP => {
          const JP = ["Mac OS X", ""];
          return PP && PP[1] && (JP[1] = [PP[1], PP[2], PP[3] || "0"].join(".")), JP
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      bA = function(PP) {
        for (let JP = 0; tA.length > JP; JP++) {
          const [RP, AP] = tA[JP], fP = RP.exec(PP), sP = fP && (ZR(AP) ? AP(fP, PP) : AP);
          if (sP) return sP
        }
        return ["", ""]
      },
      VA = function(PP) {
        return KA.test(PP) ? vA : dA.test(PP) ? yA : eA.test(PP) ? zA : new RegExp(nA, "i").test(PP) ? nA : new RegExp("(Windows Phone|WPDesktop)", "i").test(PP) ? HA : /iPad/.test(PP) ? PA : /iPod/.test(PP) ? "iPod Touch" : /iPhone/.test(PP) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(PP) ? JA : BA.test(PP) ? AA : /(kobo)\s(ereader|touch)/i.test(PP) ? "Kobo" : new RegExp(ZA, "i").test(PP) ? ZA : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(PP) || /(kf[a-z]+)( bui|\)).+silk\//i.test(PP) ? "Kindle Fire" : /(Android|ZTE)/i.test(PP) ? new RegExp(bR).test(PP) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(PP) || /pixel[\daxl ]{1,6}/i.test(PP) && !/pixel c/i.test(PP) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(PP) || /lmy47v/i.test(PP) && !/QTAQZ3/i.test(PP) ? VR : uR : new RegExp("(pda|Mobile)", "i").test(PP) ? DA : new RegExp(ER, "i").test(PP) && !new RegExp("Tablet pc", "i").test(PP) ? TA : ""
      },
      EA = function(PP, JP) {
        var RP;
        const AP = VA(PP);
        return AP === PA || AP === uR || "Kobo" === AP || "Kindle Fire" === AP || AP === TA ? ER : AP === vA || AP === zA || AP === yA || AP === nA ? "Console" : AP === JA ? "Wearable" : AP ? bR : "Android" === (null == JP ? void 0 : JP.userAgentDataPlatform) && (null !== (RP = null == JP ? void 0 : JP.maxTouchPoints) && void 0 !== RP ? RP : 0) > 0 ? 600 > Math.min(null !== (fP = null == JP ? void 0 : JP.screenWidth) && void 0 !== fP ? fP : 0, null !== (sP = null == JP ? void 0 : JP.screenHeight) && void 0 !== sP ? sP : 0) / (null !== (SP = null == JP ? void 0 : JP.devicePixelRatio) && void 0 !== SP ? SP : 1) ? bR : ER : "Desktop";
        var fP, sP, SP
      },
      uA = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Pf = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", uA],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", uA],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", uA],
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
      Jf = "[Truncated]",
      Rf = "[Unserializable]";

    function Af(PP) {
      let JP = "";
      for (let RP = 0; PP.length > RP; RP++) {
        const AP = PP.charCodeAt(RP);
        if (55296 > AP || AP > 56319) JP += 56320 > AP || AP > 57343 ? PP[RP] : "\ufffd";
        else {
          const AP = PP.charCodeAt(RP + 1);
          56320 > AP || AP > 57343 ? JP += "\ufffd" : (JP += PP[RP] + PP[RP + 1], RP++)
        }
      }
      return JP
    }

    function ff(PP, JP) {
      if (!JP) return PP;
      let RP = [];
      try {
        RP = Object.keys(JP)
      } catch (PP) {
        RP = []
      }
      for (const AP of RP) {
        let RP;
        try {
          RP = JP[AP]
        } catch (PP) {
          RP = Rf
        }
        Object.defineProperty(PP, AP, {
          value: RP,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return PP
    }
    Date, Date;
    const sf = 3e5;
    var Sf = class {
      record(PP) {
        if ("too-large" === PP.kind) return;
        if ("retry-later" !== PP.kind) return void this.reset();
        if (!PP.retryAfterMs) return;
        const JP = this.isOpen(),
          RP = Date.now(),
          AP = Math.min(PP.retryAfterMs, sf);
        if (!JP) return this._installedAt = RP, void(this._until = RP + AP);
        this._until = Math.max(this._until, Math.min(RP + AP, this._installedAt + sf))
      }
      remainingMs() {
        const PP = Date.now();
        if (this._installedAt - 5e3 > PP) return this.reset(), 0;
        const JP = Math.min(sf, Math.max(0, this._until - PP));
        return 0 === JP && this.reset(), JP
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
    const Gf = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function lf(PP, JP) {
      return "string" == typeof(RP = PP) && Gf.test(RP) ? PP : JP();
      var RP
    }

    function wf(PP, JP) {
      const RP = new Error(JP);
      try {
        Object.defineProperty(RP, "name", {
          value: PP,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (PP) {}
      return RP
    }

    function If(PP) {
      return PP ? PP.split("#")[0] : PP
    }

    function gf(PP) {
      try {
        return PP()
      } catch (PP) {
        return
      }
    }

    function jf(PP, JP) {
      const RP = setTimeout(PP, JP);
      return null != RP && RP.unref && (null == RP || RP.unref()), RP
    }

    function vf(PP, JP, RP) {
      return yf.apply(this, arguments)
    }

    function yf() {
      return (yf = BR((function*(PP, JP, RP) {
        let AP;
        try {
          return yield Promise.race([PP, new Promise(((PP, fP) => {
            AP = jf((() => {
              try {
                null == RP || RP(), PP()
              } catch (PP) {
                fP(PP)
              }
            }), JP)
          }))])
        } finally {
          clearTimeout(AP)
        }
      }))).apply(this, arguments)
    }

    function zf(PP) {
      return zf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, zf(PP)
    }

    function pf(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP) {
          if ("object" != zf(PP) || !PP) return PP;
          var JP = PP[Symbol.toPrimitive];
          if (void 0 !== JP) {
            var RP = JP.call(PP, "string");
            if ("object" != zf(RP)) return RP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(PP)
        }(PP);
        return "symbol" == zf(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function xf(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function Lf(PP) {
      for (var JP = 1; arguments.length > JP; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? xf(Object(RP), !0).forEach((function(JP) {
          pf(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : xf(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }
    let Hf, Zf, nf, Df;

    function Tf(PP) {
      var JP;
      const RP = globalThis._posthogChunkIds,
        AP = globalThis._debugIds;
      if (!RP && !AP) return;
      const fP = RP ? Object.keys(RP) : [],
        sP = AP ? Object.keys(AP) : [];
      if (Df && hf(RP, fP, Zf) && hf(AP, sP, nf)) return Df;
      Zf = RP ? Lf({}, RP) : void 0, nf = AP ? Lf({}, AP) : void 0, Df = {}, null !== (JP = Hf) && void 0 !== JP || (Hf = {});
      const SP = (JP, RP) => {
        for (const fP of JP) {
          const JP = RP[fP];
          if (!JP) continue;
          const sP = null == Hf ? void 0 : Hf[fP];
          if (sP) {
            Df[sP] = JP;
            continue
          }
          const SP = PP(fP);
          for (let PP = SP.length - 1; PP >= 0; PP--) {
            var AP;
            const RP = null === (AP = SP[PP]) || void 0 === AP ? void 0 : AP.filename;
            if (RP) {
              Df[RP] = JP, Hf[fP] = RP;
              break
            }
          }
        }
      };
      return AP && SP(sP, AP), RP && SP(fP, RP), Df
    }

    function hf(PP, JP, RP) {
      return PP && RP ? JP.length === Object.keys(RP).length && JP.every((JP => PP[JP] === RP[JP])) : PP === RP
    }
    var af = class {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = PP, this.stackParser = JP, this.modifiers = RP
      }
      buildFromUnknown(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = JP && JP.mechanism || {
            handled: !0,
            type: "generic"
          },
          AP = this.buildCoercingContext(RP, JP, 0).apply(PP),
          fP = this.buildParsingContext(JP),
          sP = this.parseStacktrace(AP, fP);
        return {
          $exception_list: this.convertToExceptionList(sP, RP),
          $exception_level: "error"
        }
      }
      modifyFrames(PP) {
        var JP = this;
        return BR((function*() {
          for (const RP of PP) RP.stacktrace && RP.stacktrace.frames && HR(RP.stacktrace.frames) && (RP.stacktrace.frames = yield JP.applyModifiers(RP.stacktrace.frames));
          return PP
        }))()
      }
      coerceFallback(PP) {
        var JP;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (JP = PP.syntheticException) || void 0 === JP ? void 0 : JP.stack,
          synthetic: !0
        }
      }
      parseStacktrace(PP, JP) {
        var RP;
        let AP, fP;
        if (null != PP.cause && (AP = this.parseStacktrace(PP.cause, JP)), "" != PP.stack && null != PP.stack) try {
          fP = this.applyChunkIds(this.stackParser(PP.stack, PP.synthetic ? JP.skipFirstLines : 0), JP.chunkIdMap)
        } catch (PP) {}
        return Lf(Lf({}, PP), {}, {
          cause: AP,
          stack: fP,
          errors: null === (RP = PP.errors) || void 0 === RP ? void 0 : RP.map((PP => this.parseStacktrace(PP, JP)))
        })
      }
      applyChunkIds(PP, JP) {
        return PP.map((PP => (PP.filename && JP && (PP.chunk_id = JP[PP.filename]), PP)))
      }
      applyCoercers(PP, JP) {
        for (const RP of this.coercers)
          if (RP.match(PP)) return RP.coerce(PP, JP);
        return this.coerceFallback(JP)
      }
      applyModifiers(PP) {
        var JP = this;
        return BR((function*() {
          let RP = PP;
          for (const PP of JP.modifiers) RP = yield PP(RP);
          return RP
        }))()
      }
      convertToExceptionList(PP, JP) {
        const RP = [],
          AP = (PP, fP, sP) => {
            var SP;
            const GP = RP.length,
              lP = void 0 === fP ? Lf(Lf({
                type: "string" == typeof JP.type && JP.type.length > 0 ? JP.type : "generic"
              }, "boolean" == typeof JP.handled ? {
                handled: JP.handled
              } : void 0 === JP.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof JP.synthetic ? JP.synthetic : PP.synthetic,
                exception_id: GP
              }) : {
                type: "chained",
                source: sP,
                synthetic: PP.synthetic,
                exception_id: GP,
                parent_id: fP
              },
              wP = {
                type: PP.type,
                value: PP.value,
                mechanism: lP
              };
            PP.stack && (wP.stacktrace = {
              type: "raw",
              frames: PP.stack
            }), RP.push(wP), PP.cause && AP(PP.cause, GP, "cause");
            for (const JP of null !== (SP = PP.errors) && void 0 !== SP ? SP : []) AP(JP, GP, "member")
          };
        return AP(PP), RP
      }
      buildParsingContext(PP) {
        var JP;
        return {
          chunkIdMap: Tf(this.stackParser),
          skipFirstLines: null !== (JP = PP.skipFirstLines) && void 0 !== JP ? JP : 1
        }
      }
      getAggregateErrors(PP) {
        try {
          if (cR(PP)) {
            let RP = Object.getPrototypeOf(PP);
            for (let AP = 0; RP && 100 > AP; AP++) {
              var JP;
              const AP = null === (JP = Object.getOwnPropertyDescriptor(RP, "constructor")) || void 0 === JP ? void 0 : JP.value;
              if ("function" == typeof AP && "AggregateError" === AP.name) {
                const JP = PP.errors;
                return HR(JP) ? JP : void 0
              }
              RP = Object.getPrototypeOf(RP)
            }
          }
        } catch (PP) {}
      }
      buildCoercingContext(PP, JP) {
        var RP = this;
        let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fP = 0,
          sP = 0,
          SP = !1;
        const GP = new Set,
          lP = [],
          wP = {},
          IP = function(PP, JP) {
            let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const IP = gP(JP, AP),
              jP = IP.apply;
            if (IP.apply = JP => {
                lP.push(PP);
                try {
                  return jP(JP)
                } finally {
                  lP.pop()
                }
              }, AP > 4 || AP > 0 && -1 !== lP.indexOf(PP)) return RP.coerceFallback(IP);
            const vP = "object" == typeof PP && null !== PP || "function" == typeof PP;
            if (0 === AP && fP >= 50 || vP && GP.has(PP)) return;
            vP && GP.add(PP), 0 === AP && fP++;
            const yP = RP.getAggregateErrors(PP);
            let zP, pP;
            SP || (SP = !!yP);
            try {
              if (zP = RP.applyCoercers(PP, IP), !zP) throw wP
            } catch (PP) {
              if (PP === wP) return void(0 === AP && fP--);
              if (!SP) throw PP;
              zP = RP.coerceFallback(IP)
            }
            if (!yP || fP >= 50) return zP;
            try {
              pP = yP.length
            } catch (PP) {
              return zP
            }
            if (!Number.isInteger(pP) || 0 > pP || pP > 4294967295) return zP;
            const xP = [];
            for (let SP = 0; 50 > fP && 1e3 > sP && pP > SP; SP++) {
              let AP;
              sP++;
              try {
                AP = IP.next(yP[SP])
              } catch (PP) {
                fP++, AP = RP.coerceFallback(gP(JP + 1))
              }
              AP && xP.push(AP)
            }
            return Lf(Lf({}, zP), {}, {
              errors: xP
            })
          },
          gP = function(RP) {
            let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Lf(Lf({}, JP), {}, {
              syntheticException: 0 == RP ? JP.syntheticException : void 0,
              mechanism: 0 == RP ? PP : {},
              apply(PP) {
                const JP = IP(PP, RP, AP + 1);
                if (!JP) throw wP;
                return JP
              },
              next: PP => IP(PP, RP + 1)
            })
          },
          jP = gP(AP);
        return Lf(Lf({}, jP), {}, {
          apply: PP => {
            var JP;
            return null !== (JP = IP(PP, AP)) && void 0 !== JP ? JP : this.coerceFallback(jP)
          }
        })
      }
    };
    const Yf = /^([a-z][a-z0-9.+-]+):/i,
      Wf = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function mf(PP) {
      if (!PP || "<anonymous>" === PP) return !1;
      const JP = Yf.exec(PP);
      return !JP || Wf.includes(JP[1].toLowerCase())
    }

    function Of(PP, JP, RP, AP, fP) {
      const sP = {
        platform: PP,
        filename: JP,
        function: "<anonymous>" === RP ? "?" : RP,
        in_app: mf(JP)
      };
      return TR(AP) || (sP.lineno = AP), TR(fP) || (sP.colno = fP), sP
    }
    const rf = (PP, JP) => {
        const RP = -1 !== PP.indexOf("safari-extension"),
          AP = -1 !== PP.indexOf("safari-web-extension");
        return RP || AP ? [-1 !== PP.indexOf("@") ? PP.split("@")[0] : "?", RP ? `safari-extension:${JP}` : `safari-web-extension:${JP}`] : [PP, JP]
      },
      Xf = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      of = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Nf = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ff = (PP, JP) => {
        const RP = Xf.exec(PP);
        if (RP) {
          const [, PP, AP, fP] = RP;
          return Of(JP, PP, "?", +AP, +fP)
        }
        const AP = of.exec(PP);
        if (AP) {
          if (AP[2] && 0 === AP[2].indexOf("eval")) {
            const PP = Nf.exec(AP[2]);
            PP && (AP[2] = PP[1], AP[3] = PP[2], AP[4] = PP[3])
          }
          const [PP, RP] = rf(AP[1] || "?", AP[2]);
          return Of(JP, RP, PP, AP[3] ? +AP[3] : void 0, AP[4] ? +AP[4] : void 0)
        }
      },
      kf = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      qf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ef = (PP, JP) => {
        const RP = kf.exec(PP);
        if (RP) {
          if (RP[3] && RP[3].indexOf(" > eval") > -1) {
            const PP = qf.exec(RP[3]);
            PP && (RP[1] = RP[1] || "eval", RP[3] = PP[1], RP[4] = PP[2], RP[5] = "")
          }
          let PP = RP[3],
            AP = RP[1] || "?";
          return [AP, PP] = rf(AP, PP), Of(JP, PP, AP, RP[4] ? +RP[4] : void 0, RP[5] ? +RP[5] : void 0)
        }
      },
      df = /\(error: (.*)\)/;

    function Kf(PP, JP) {
      return PP.filename === JP.filename && PP.function === JP.function && PP.module === JP.module && PP.lineno === JP.lineno && PP.colno === JP.colno
    }

    function Bf(PP) {
      for (let JP = 1; 10 >= JP; JP++) {
        const RP = PP.length - 2 * JP;
        if (0 > RP) break;
        let AP = !0;
        for (let fP = 0; JP > fP; fP++)
          if (!Kf(PP[RP + fP], PP[RP + JP + fP])) {
            AP = !1;
            break
          } if (AP) {
          for (let AP = 0; JP > AP; AP++) PP[RP + AP] = PP[RP + JP + AP];
          return PP.length = RP + JP, {
            start: RP,
            length: JP
          }
        }
      }
    }

    function Qf(PP, JP) {
      const RP = JP.start + JP.length,
        AP = Mf(PP, JP);
      AP && PP.splice(RP + AP === PP.length ? RP : JP.start, AP)
    }

    function Cf(PP, JP) {
      let RP = JP.start;
      for (; RP > 0 && Kf(PP[RP - 1], PP[RP - 1 + JP.length]);) RP--;
      return JP.start - RP
    }

    function Mf(PP, JP) {
      const RP = JP.start + JP.length;
      let AP = RP;
      for (; PP.length > AP && Kf(PP[AP], PP[AP - JP.length]);) AP++;
      return AP - RP
    }

    function Uf(PP, JP) {
      const RP = JP[0];
      let AP = PP.length - (RP ? Cf(PP, RP) : 0);
      for (const fP of JP) AP -= Mf(PP, fP);
      return AP
    }

    function tf(PP, JP, RP) {
      for (let AP = 0; PP.length > AP; AP++) {
        const fP = PP[(JP + AP) % PP.length],
          sP = PP[(RP + AP) % PP.length];
        if (fP !== sP) return sP > fP
      }
      return !1
    }
    var bf = class {
        match(PP) {
          return this.isDOMException(PP) || this.isDOMError(PP)
        }
        coerce(PP, JP) {
          const RP = hR(PP.stack);
          return {
            type: this.getType(PP),
            value: this.getValue(PP),
            stack: RP ? PP.stack : void 0,
            cause: PP.cause ? JP.next(PP.cause) : void 0,
            synthetic: !1
          }
        }
        getType(PP) {
          return this.isDOMError(PP) ? "DOMError" : "DOMException"
        }
        getValue(PP) {
          const JP = PP.name || (this.isDOMError(PP) ? "DOMError" : "DOMException");
          return PP.message ? `${JP}: ${PP.message}` : JP
        }
        isDOMException(PP) {
          return NR(PP, "DOMException")
        }
        isDOMError(PP) {
          return NR(PP, "DOMError")
        }
      },
      Vf = class {
        match(PP) {
          return cR(PP)
        }
        coerce(PP, JP) {
          var RP;
          const AP = this.getStack(PP),
            fP = void 0 === AP ? null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack : void 0,
            sP = !!fP;
          return {
            type: this.getType(PP),
            value: this.getMessage(PP, JP),
            stack: null != AP ? AP : fP,
            cause: PP.cause ? JP.next(PP.cause) : void 0,
            synthetic: sP
          }
        }
        getType(PP) {
          return PP.name || PP.constructor.name
        }
        getMessage(PP, JP) {
          const RP = PP.message;
          return String(RP.error && "string" == typeof RP.error.message ? RP.error.message : RP)
        }
        getStack(PP) {
          try {
            const JP = PP.stacktrace;
            if ("string" == typeof JP && JP.length > 0) return JP;
            const RP = PP.stack;
            return "string" == typeof RP && RP.length > 0 ? RP : void 0
          } catch (PP) {
            return
          }
        }
      },
      Ef = class {
        match(PP) {
          return !!NR(PP, "ErrorEvent") && (null != PP.error || this._hasUsableMessage(PP))
        }
        coerce(PP, JP) {
          var RP;
          if (null != PP.error) return JP.apply(PP.error);
          const AP = JP.apply(PP.message);
          return Lf(Lf({}, AP), {}, {
            stack: null !== (RP = this._buildLocationStack(PP)) && void 0 !== RP ? RP : AP.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(PP) {
          return hR(PP.message) && PP.message.length > 0
        }
        _buildLocationStack(PP) {
          var JP, RP;
          const AP = PP,
            fP = null !== (JP = AP.lineno) && void 0 !== JP ? JP : 0,
            sP = null !== (RP = AP.colno) && void 0 !== RP ? RP : 0;
          if (hR(AP.filename) && 0 !== AP.filename.length && 0 !== fP) return `Error\n    at ${AP.filename}:${fP}:${sP}`
        }
      };
    const uf = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Ps = class {
      match(PP) {
        return "string" == typeof PP
      }
      coerce(PP, JP) {
        var RP;
        const [AP, fP] = this.getInfos(PP);
        return {
          type: null != AP ? AP : "Error",
          value: null != fP ? fP : PP,
          stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
          synthetic: !0
        }
      }
      getInfos(PP) {
        let JP = "Error",
          RP = PP;
        const AP = PP.match(uf);
        return AP && (JP = AP[1], RP = AP[2]), [JP, RP]
      }
    };
    const Rs = ["fatal", "error", "warning", "log", "info", "debug"];

    function As(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const RP = Object.keys(PP);
      if (RP.sort(), !RP.length) return "[object has no keys]";
      for (let AP = RP.length; AP > 0; AP--) {
        const PP = RP.slice(0, AP).join(", ");
        if (JP >= PP.length) return AP === RP.length ? PP : PP.length > JP ? `${PP.slice(0,JP)}...` : PP
      }
      return ""
    }
    var fs = class {
        match(PP) {
          return "object" == typeof PP && null !== PP
        }
        coerce(PP, JP) {
          var RP, AP;
          const fP = this.getErrorPropertyFromObject(PP);
          return fP ? JP.apply(fP) : {
            type: this.getType(PP),
            value: this.getValue(PP),
            stack: null !== (RP = this.getStack(PP)) && void 0 !== RP ? RP : null === (AP = JP.syntheticException) || void 0 === AP ? void 0 : AP.stack,
            level: this.isSeverityLevel(PP.level) ? PP.level : "error",
            synthetic: !0
          }
        }
        getType(PP) {
          if (FR(PP)) return PP.constructor.name;
          const JP = "name" in PP ? PP.name : void 0;
          return hR(JP) && !aR(JP) ? JP : "Error"
        }
        getValue(PP) {
          if ("name" in PP && "string" == typeof PP.name) {
            let JP = `'${PP.name}' captured as exception`;
            return "message" in PP && "string" == typeof PP.message && (JP += ` with message: '${PP.message}'`), JP
          }
          if ("message" in PP && "string" == typeof PP.message) return PP.message;
          const JP = this.getObjectClassName(PP);
          return `${JP&&"Object"!==JP?`'${JP}'`:"Object"} captured as exception with keys: ${As(PP)}`
        }
        isSeverityLevel(PP) {
          return hR(PP) && !aR(PP) && Rs.indexOf(PP) >= 0
        }
        getStack(PP) {
          try {
            return hR(PP.stacktrace) && PP.stacktrace.length > 0 ? PP.stacktrace : hR(PP.stack) && PP.stack.length > 0 ? PP.stack : void 0
          } catch (PP) {
            return
          }
        }
        getErrorPropertyFromObject(PP) {
          for (const JP in PP)
            if ({}.hasOwnProperty.call(PP, JP)) {
              const RP = PP[JP];
              if (cR(RP)) return RP
            }
        }
        getObjectClassName(PP) {
          try {
            const JP = Object.getPrototypeOf(PP);
            return JP ? JP.constructor.name : void 0
          } catch (PP) {
            return
          }
        }
      },
      ss = class {
        match(PP) {
          return FR(PP)
        }
        coerce(PP, JP) {
          var RP;
          const AP = PP.constructor.name;
          return {
            type: AP,
            value: `${AP} captured as exception with keys: ${As(PP)}`,
            stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
            synthetic: !0
          }
        }
      },
      Ss = class {
        match(PP) {
          return oR(PP)
        }
        coerce(PP, JP) {
          var RP;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(PP)}`,
            stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
            synthetic: !0
          }
        }
      },
      Gs = class {
        match(PP) {
          return NR(PP, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(PP)
        }
        isCustomEventWrappingRejection(PP) {
          if (!FR(PP)) return !1;
          try {
            const JP = PP.detail;
            return null != JP && "object" == typeof JP && "reason" in JP
          } catch (PP) {
            return !1
          }
        }
        coerce(PP, JP) {
          var RP;
          const AP = this.getUnhandledRejectionReason(PP);
          return oR(AP) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(AP)}`,
            stack: null === (RP = JP.syntheticException) || void 0 === RP ? void 0 : RP.stack,
            synthetic: !0
          } : JP.apply(AP)
        }
        getUnhandledRejectionReason(PP) {
          try {
            if ("reason" in PP) return PP.reason;
            if ("detail" in PP && null != PP.detail && "object" == typeof PP.detail && "reason" in PP.detail) return PP.detail.reason
          } catch (PP) {}
          return PP
        }
      };
    const ls = "$message",
      ws = "$timestamp",
      Is = new Set([ls, ws]),
      gs = {
        enabled: !0,
        max_bytes: 32768
      };

    function vs(PP) {
      var JP;
      return PP ? {
        enabled: null !== (JP = PP.enabled) && void 0 !== JP ? JP : gs.enabled,
        max_bytes: zs(PP.max_bytes, gs.max_bytes)
      } : Lf({}, gs)
    }
    var ys = class {
      constructor(PP) {
        this._entries = [], this._totalBytes = 0, this._config = vs(PP)
      }
      setConfig(PP) {
        this._config = vs(PP), this._trimToMaxBytes()
      }
      add(PP) {
        const JP = function(PP) {
          let JP;
          try {
            JP = zR(PP)
          } catch (PP) {
            return
          }
          try {
            const PP = JSON.parse(JP);
            if (!nR(PP)) return;
            const RP = PP,
              AP = RP[ls],
              fP = RP[ws];
            if (!hR(AP) || 0 === AP.trim().length) return;
            if (!hR(fP) && !WR(fP)) return;
            return {
              step: RP,
              json: JP
            }
          } catch (PP) {
            return
          }
        }(PP);
        if (!JP) return;
        const RP = function(PP) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(PP).length;
          const JP = encodeURIComponent(PP);
          let RP = 0;
          for (let AP = 0; JP.length > AP; AP++) "%" === JP[AP] ? (RP += 1, AP += 2) : RP += 1;
          return RP
        }(JP.json);
        RP > this._config.max_bytes || (this._entries.push({
          step: JP.step,
          bytes: RP
        }), this._totalBytes += RP, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((PP => PP.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const PP = this._entries.shift();
          PP && (this._totalBytes -= PP.bytes)
        }
      }
    };

    function zs(PP, JP) {
      if (!WR(PP) || 1 / 0 === PP || -1 / 0 === PP) return JP;
      const RP = Math.floor(PP);
      return 0 > RP ? JP : RP
    }
    const ps = PP => {
      if ("string" != typeof PP) return PP;
      try {
        return JSON.parse(PP)
      } catch (fP) {
        return PP
      }
    };

    function xs(PP) {
      return "string" == typeof PP || PP
    }

    function Ls(PP) {
      return "string" == typeof PP ? PP : void 0
    }
    const Hs = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Zs = "NativeGzipValidationError",
      ns = PP => PP.length >= 2 && 31 === PP[0] && 139 === PP[1],
      Ds = (PP, JP) => PP === wR.GZipJS || JP === wR.GZipJS || "gzip" === JP,
      Ts = PP => !(!PP || "object" != typeof PP) && "NotReadableError" === ("name" in PP ? String(PP.name) : "");
    let hs;
    const as = PP => {
        throw wf(Zs, `Native gzip produced invalid output: ${PP}`)
      },
      Ys = (is = BR((function*(PP, JP) {
        18 > PP.size && as("too-short");
        const RP = new Uint8Array(yield PP.slice(0, 10).arrayBuffer());
        ns(RP) && 8 === RP[2] || as("invalid-header");
        const AP = new DataView(yield PP.slice(PP.size - 8).arrayBuffer());
        AP.getUint32(0, !0) !== (PP => {
          const JP = (() => {
            if (hs) return hs;
            hs = [];
            for (let PP = 0; 256 > PP; PP++) {
              let JP = PP;
              for (let PP = 0; 8 > PP; PP++) JP = 1 & JP ? 3988292384 ^ JP >>> 1 : JP >>> 1;
              hs[PP] = JP >>> 0
            }
            return hs
          })();
          let RP = 4294967295;
          for (let AP = 0; PP.length > AP; AP++) RP = JP[255 & (RP ^ PP[AP])] ^ RP >>> 8;
          return (4294967295 ^ RP) >>> 0
        })(JP) && as("invalid-crc");
        const fP = JP.length >>> 0;
        AP.getUint32(4, !0) !== fP && as("invalid-size")
      })), function(PP, JP) {
        return is.apply(this, arguments)
      });
    var is;

    function Ws() {
      return Ws = BR((function*(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const JP = (new TextEncoder).encode(PP),
            RP = new globalThis.CompressionStream("gzip"),
            fP = RP.writable.getWriter(),
            sP = fP.write(JP).then((() => fP.close())).catch((AP = BR((function*(PP) {
              try {
                yield fP.abort(PP)
              } catch (PP) {}
              throw PP
            })), function(PP) {
              return AP.apply(this, arguments)
            })),
            SP = new Response(RP.readable).blob(),
            [GP] = yield Promise.all([SP, sP]);
          return yield Ys(GP, JP), GP
        } catch (PP) {
          if (null == RP ? void 0 : RP.rethrow) throw PP;
          return JP && console.error("Failed to gzip compress data", PP), null
        }
        var AP
      })), Ws.apply(this, arguments)
    }

    function ms(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if ({}.hasOwnProperty.call(PP, AP)) {
            if (JP.includes(AP)) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; sP.length > AP; AP++) JP.includes(RP = sP[AP]) || {}.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    const Os = "[redacted]",
      rs = /^[A-Za-z0-9+/\n\r]+=*$/,
      Xs = /^[A-Za-z0-9_-]+={0,2}$/,
      os = /[-_]/,
      Ns = /^data:[^,\s]*;base64,/i,
      cs = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Fs = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      ks = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      qs = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      es = /[\s<>"]/,
      ds = new RegExp(qs.source, "i"),
      Ks = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Bs = new RegExp(`^${Ks.source}`, "i"),
      Qs = new RegExp(Ks.source, "gi"),
      Cs = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Ms = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Us = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      ts = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      bs = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Vs = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Es = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      us = /\b\d(?:[ ./-]?\d){12,}\b/g,
      PS = /\d+/g,
      JS = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      RS = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function AS(PP) {
      return function(PP) {
        return ks.test(PP)
      }(PP) || Cs.test(PP) || Ms.test(PP)
    }

    function fS(PP) {
      return PP.split("&", 129).length > 128
    }

    function sS(PP, JP, RP) {
      return AS(PP) || JP.includes(";") && function(PP) {
        return PP.split(";").some((PP => AS(PP.split("=", 1)[0])))
      }(JP) ? Os : ds.test(JP) ? RP ? gS(JP, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Os : JP
    }

    function SS(PP, JP) {
      const RP = new URLSearchParams;
      let AP = !1,
        fP = !1;
      for (const [sP, SP] of new URLSearchParams(PP)) {
        const PP = jS(sP),
          GP = jS(SP);
        AP || (AP = PP !== sP || GP !== SP);
        const lP = sS(PP, GP, JP);
        AP || (AP = lP !== GP), fP = AS(PP) || lP !== GP, RP.append(PP, lP)
      }
      return {
        changed: AP,
        lastFieldSensitive: fP,
        serialized: RP.toString()
      }
    }

    function GS(PP, JP) {
      if (!PP.includes("=")) return {
        value: lS(PP, JP),
        lastFieldSensitive: !1
      };
      const RP = SS(PP, JP);
      return {
        value: RP.changed ? RP.serialized : PP,
        lastFieldSensitive: RP.lastFieldSensitive
      }
    }

    function lS(PP, JP) {
      return JP ? gS(PP, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ds.test(PP) ? Os : PP
    }

    function wS(PP, JP, RP) {
      return "#" === PP ? !JP.fragment && (JP.fragment = !0) : "?" === PP && (JP.fragment ? "=" !== RP && !JP.fragmentQuery && (JP.fragmentQuery = !0) : !JP.query && (JP.query = !0))
    }

    function IS(PP, JP) {
      var RP;
      if (PP.length > 8192 && Bs.test(PP)) return Os;
      const {
        address: AP,
        suffix: fP
      } = JP.stripPunctuation ? function(PP) {
        let JP = PP.length;
        for (; JP > 0 && ".,;:!?)]}'".includes(PP[JP - 1]);) JP--;
        return {
          address: PP.slice(0, JP),
          suffix: PP.slice(JP)
        }
      }(PP) : {
        address: PP,
        suffix: ""
      };
      let sP;
      try {
        sP = new URL(AP)
      } catch (PP) {
        return Os + fP
      }
      const SP = sP.search.slice(1),
        GP = "" !== sP.hash,
        lP = function(PP) {
          const JP = PP.slice(1),
            RP = JP.indexOf("?");
          return 0 > RP ? {
            head: JP,
            tail: null
          } : {
            head: JP.slice(0, RP),
            tail: JP.slice(RP + 1)
          }
        }(sP.hash);
      if (fS(SP) || fS(lP.head) || fS(null !== (RP = lP.tail) && void 0 !== RP ? RP : "")) return Os + fP;
      let wP = !1;
      (sP.username || sP.password) && (sP.username = Os, sP.password = "", wP = !0);
      const IP = SS(SP, JP.allowNestedUrls);
      IP.changed && (sP.search = IP.serialized, wP = !0);
      const gP = GS(lP.head, JP.allowNestedUrls),
        jP = null === lP.tail ? null : (vP = lP.tail, gP.lastFieldSensitive ? {
          value: "" === vP ? "" : Os,
          lastFieldSensitive: !0
        } : GS(vP, JP.allowNestedUrls));
      var vP;
      const yP = null === jP ? gP.value : `${gP.value}?${jP.value}`;
      yP !== sP.hash.slice(1) && (sP.hash = yP, wP = !0);
      const zP = GP ? null != jP ? jP : gP : IP;
      return (wP ? jS(sP.toString()) : AP) + (zP.lastFieldSensitive ? "" : fP)
    }

    function gS(PP, JP) {
      return PP.replace(qs, (RP => function(PP, JP) {
        const RP = function(PP) {
          if (!PP.includes("://")) return [];
          const JP = [...PP.matchAll(Qs)].map((PP => PP.index)),
            RP = [],
            AP = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let fP = 0,
            sP = !1,
            SP = "";
          for (let GP = 0; PP.length > GP && JP.length > fP; GP++) {
            JP[fP] === GP && (GP > 0 && "=" !== SP && RP.push(GP), fP++);
            const lP = PP[GP];
            wS(lP, AP, SP) ? (SP = lP, sP = !0) : sP && "=&".includes(lP) && (SP = lP)
          }
          return RP
        }(PP);
        if (0 === RP.length) return IS(PP, JP);
        let AP = "",
          fP = 0;
        for (const sP of RP) AP += IS(PP.slice(fP, sP), Lf(Lf({}, JP), {}, {
          stripPunctuation: !1
        })), fP = sP;
        return AP + IS(PP.slice(fP), JP)
      }(RP, Lf(Lf({}, JP), {}, {
        stripPunctuation: JP.stripPunctuation && RP.length !== PP.length
      }))))
    }

    function jS(PP) {
      return PP.replace(Fs, Os)
    }

    function vS(PP) {
      let JP = 0,
        RP = !1;
      for (let AP = PP.length - 1; AP >= 0; AP--) {
        let fP = PP.charCodeAt(AP) - 48;
        if (0 > fP || fP > 9) return !1;
        RP && (fP *= 2, fP > 9 && (fP -= 9)), JP += fP, RP = !RP
      }
      return JP % 10 == 0
    }

    function yS(PP) {
      const JP = [];
      for (let sP = PS.exec(PP); null !== sP; sP = PS.exec(PP)) JP.push({
        digits: sP[0],
        start: sP.index,
        end: sP.index + sP[0].length
      });
      let RP = "",
        AP = 0,
        fP = 0;
      for (; JP.length > fP;) {
        let sP = "",
          SP = -1;
        for (let PP = fP; JP.length > PP && (sP += JP[PP].digits, 19 >= sP.length); PP++) sP.length >= 13 && vS(sP) && (SP = PP);
        0 > SP ? fP++ : (RP += PP.slice(AP, JP[fP].start) + Os, AP = JP[SP].end, fP = SP + 1)
      }
      return RP + PP.slice(AP)
    }
    const zS = {}.propertyIsEnumerable;

    function pS(PP, JP) {
      try {
        return HS(PP, JP, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (PP) {
        return []
      }
    }

    function xS(PP, JP, RP, AP) {
      if (0 >= RP.remainingNodes) return {
        stringValue: Jf
      };
      if (RP.remainingNodes--, OR(PP)) return {
        boolValue: PP
      };
      if ("bigint" == typeof PP) return function(PP, JP) {
        const RP = PP.toString(),
          AP = BigInt("9223372036854775808");
        return PP >= AP || -AP > PP ? (null == JP || JP.debug(`Attribute ${RP} is outside the int64 range; encoding it as a string`), {
          stringValue: RP
        }) : {
          intValue: RP
        }
      }(PP, JP);
      if ("number" == typeof PP) {
        if (!Number.isFinite(PP)) return {
          stringValue: String(PP)
        };
        if (Number.isInteger(PP)) {
          if (Number.isSafeInteger(PP)) return {
            intValue: String(PP)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(PP)
          };
          const RP = BigInt(PP).toString();
          return PP >= 0x8000000000000000 || -0x8000000000000000 > PP ? (null == JP || JP.debug(`Attribute ${RP} is outside the int64 range; encoding it as a string`), {
            stringValue: RP
          }) : {
            intValue: RP
          }
        }
        return {
          doubleValue: PP
        }
      }
      if ("string" == typeof PP) return {
        stringValue: Af(PP)
      };
      if ("function" == typeof PP) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof PP) return {
        stringValue: String(PP)
      };
      if ("object" == typeof PP && null !== PP) {
        if (RP.ancestors.has(PP)) return {
          stringValue: "[Circular]"
        };
        if (AP >= 20) return {
          stringValue: Jf
        };
        if (PP instanceof Date) {
          const JP = PP.getTime(),
            RP = Number.isFinite(JP) ? PP.toISOString() : String(PP);
          return {
            stringValue: "string" == typeof RP ? Af(RP) : String(RP)
          }
        }
        RP.ancestors.add(PP);
        try {
          try {
            const fP = PP.toJSON;
            if ("function" == typeof fP) return xS(fP.call(PP), JP, RP, AP + 1)
          } catch (PP) {}
          return HR(PP) ? {
            arrayValue: {
              values: LS(PP, JP, RP, AP + 1)
            }
          } : {
            kvlistValue: {
              values: HS(PP, JP, RP, AP + 1)
            }
          }
        } finally {
          RP.ancestors.delete(PP)
        }
      }
      return {
        stringValue: Af(String(PP))
      }
    }

    function LS(PP, JP, RP, AP) {
      const fP = [],
        sP = Math.min(PP.length, 1e3);
      let SP = 0;
      for (; sP > SP && RP.remainingNodes > 0; SP++) try {
        const sP = SP in PP ? PP[SP] : void 0;
        if (iR(sP)) continue;
        fP.push(xS(sP, JP, RP, AP))
      } catch (PP) {
        fP.push({
          stringValue: Rf
        })
      }
      return PP.length > SP && fP.push({
        stringValue: Jf
      }), fP
    }

    function HS(PP, JP, RP, AP) {
      const fP = [];
      for (const sP in PP)
        if (zS.call(PP, sP)) {
          if (!sP) {
            null == JP || JP.debug("Dropping an attribute with an empty key");
            continue
          }
          if (fP.length >= 1e3 || 0 >= RP.remainingNodes) {
            null == JP || JP.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const SP = PP[sP];
            if (YR(SP) || TR(SP)) continue;
            fP.push({
              key: Af(sP),
              value: xS(SP, JP, RP, AP)
            })
          } catch (PP) {
            fP.push({
              key: Af(sP),
              value: {
                stringValue: Rf
              }
            })
          }
        } return fP
    }

    function ZS(PP, JP, RP) {
      return Lf(Lf(Lf(Lf({}, ff({}, PP.resourceAttributes)), {}, {
        "service.name": PP.serviceName || "unknown_service"
      }, PP.environment && {
        "deployment.environment": PP.environment
      }), PP.serviceVersion && {
        "service.version": PP.serviceVersion
      }), {}, {
        "telemetry.sdk.name": JP,
        "telemetry.sdk.version": RP
      })
    }
    const nS = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function DS(PP, JP) {
      const RP = ff({}, PP),
        AP = {};
      for (const fP of nS)({}).hasOwnProperty.call(RP, fP) && (AP[fP] = RP[fP], delete RP[fP]);
      return [...pS(RP, JP), ...pS(AP, JP)]
    }
    const TS = {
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
      hS = {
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
      aS = hS.info;

    function YS(PP) {
      try {
        return Af(String(PP))
      } catch (PP) {
        return Rf
      }
    }

    function iS(PP, JP, RP, AP) {
      const fP = PP.level || "info",
        {
          text: sP,
          number: SP
        } = hS[fP] || aS,
        GP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(PP) + "000000"
        }(WR(AP) ? AP : void 0),
        lP = {};
      JP.distinctId && (lP.posthogDistinctId = JP.distinctId), JP.sessionId && (lP.sessionId = JP.sessionId), JP.windowId && (lP["window.id"] = JP.windowId), iR(JP.sessionStartTimestamp) || (lP.sessionStartTimestamp = String(JP.sessionStartTimestamp)), iR(JP.lastActivityTimestamp) || (lP.lastActivityTimestamp = String(JP.lastActivityTimestamp)), JP.currentUrl && (lP["url.full"] = JP.currentUrl), JP.screenName && (lP["screen.name"] = JP.screenName), JP.appState && (lP["app.state"] = JP.appState), JP.activeFeatureFlags && JP.activeFeatureFlags.length > 0 && (lP.feature_flags = JP.activeFeatureFlags);
      const wP = Lf({}, lP),
        IP = PP.attributes;
      if (IP) {
        let PP = [];
        try {
          PP = Object.keys(IP)
        } catch (JP) {
          PP = []
        }
        for (const RP of PP) {
          let PP;
          try {
            PP = IP[RP]
          } catch (JP) {
            PP = Rf
          }
          Object.defineProperty(wP, RP, {
            value: PP,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const gP = {
        timeUnixNano: GP,
        observedTimeUnixNano: GP,
        severityNumber: SP,
        severityText: sP,
        body: {
          stringValue: YS(PP.body)
        },
        attributes: pS(wP, RP)
      };
      return PP.trace_id && (gP.traceId = PP.trace_id), PP.span_id && (gP.spanId = PP.span_id), TR(PP.trace_flags) || (gP.flags = PP.trace_flags), gP
    }

    function WS(PP, JP, RP) {
      return ZS(PP, JP, RP)
    }

    function mS(PP, JP, RP, AP) {
      return {
        resourceLogs: [{
          resource: {
            attributes: DS(JP)
          },
          scopeLogs: [{
            scope: {
              name: RP,
              version: AP
            },
            logRecords: PP
          }]
        }]
      }
    }
    var OS = class {
      constructor(PP) {
        this._onFire = PP, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(PP) {
        this.clear(), this._firesAt = Date.now() + PP, this._timer = jf((() => {
          this._timer = void 0, this._onFire()
        }), PP)
      }
      armNoEarlierThan(PP) {
        this._timer && Date.now() + PP <= this._firesAt || this.arm(PP)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function rS() {
      return .75 + .5 * Math.random()
    }

    function XS(PP, JP, RP, AP) {
      const fP = Math.min(Math.max(0, JP - 1), 6),
        sP = PP * Math.pow(2, fP);
      return Math.round((void 0 === AP ? sP : Math.min(sP, Math.max(AP, PP))) * RP)
    }
    var oS = class {
      constructor(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          SP = arguments.length > 6 ? arguments[6] : void 0;
        var GP;
        this._instance = PP, this._config = JP, this._logger = RP, this._getContext = AP, this._onReady = fP, this._waitForStoragePersist = sP, this._scopeName = SP, this._flushTimer = new OS((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Sf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = JP.maxBufferSize, this._maxQueueSize = Math.max(null !== (GP = JP.maxQueueSize) && void 0 !== GP ? GP : JP.maxBufferSize, JP.maxBufferSize), this._flushIntervalMs = JP.flushIntervalMs, this._maxBatchRecordsPerPost = JP.maxBatchRecordsPerPost, this._rateCapWindowMs = JP.rateCapWindowMs, this._maxLogsPerInterval = JP.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(lR.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(PP, JP) {
        var RP;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == PP ? void 0 : PP.body)) return;
        const AP = this._runBeforeSend(PP);
        if (null === AP) return;
        if (!AP.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const fP = {
          record: iS(AP, null !== (RP = null == JP ? void 0 : JP.context) && void 0 !== RP ? RP : this._getContext(), this._logger, null == JP ? void 0 : JP.occurredAtMs)
        };
        this._onReady((() => this._enqueue(fP)))
      }
      _runBeforeSend(PP) {
        const JP = this._config.beforeSend;
        if (!JP) return PP;
        const RP = HR(JP) ? JP : [JP];
        let AP = PP;
        for (const fP of RP) try {
          const PP = fP(AP);
          if (!PP) return this._logger.info("Log was rejected in beforeSend function"), null;
          AP = PP
        } catch (PP) {
          return this._logger.error("Error in beforeSend function for log:", PP), null
        }
        return AP
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const PP = Date.now(),
          JP = PP - this._intervalWindowStart;
        return this._rateCapWindowMs > JP && JP >= 0 || (this._intervalWindowStart = PP, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var PP = this;
        return BR((function*() {
          if (!PP._instance.isDisabled) return PP._flushPromise || (PP._flushPromise = PP._flushInner().finally((() => {
            PP._flushPromise = null
          }))), PP._flushPromise
        }))()
      }
      _flushInner() {
        var PP = this;
        return BR((function*() {
          var JP;
          PP._flushTimer.clear();
          let RP = null !== (JP = PP._instance.getPersistedProperty(lR.LogsQueue)) && void 0 !== JP ? JP : [];
          if (0 === RP.length) return;
          const AP = RP.length;
          let fP = 0;
          for (; RP.length > 0 && AP > fP;) {
            var sP, SP;
            const JP = PP._queueGeneration;
            PP._evictedSinceAdvance = 0;
            const AP = Math.min(RP.length, PP._maxBatchRecordsPerPost),
              GP = RP.slice(0, AP),
              lP = mS(GP.map((PP => PP.record)), PP._buildResourceAttributes(), null !== (sP = PP._scopeName) && void 0 !== sP ? sP : PP._instance.getLibraryId(), PP._instance.getLibraryVersion()),
              wP = yield PP._instance._sendLogsBatch(lP);
            if (PP._queueGeneration !== JP) return;
            if ("too-large" === wP.kind && GP.length > 1) PP._maxBatchRecordsPerPost = Math.max(1, Math.floor(GP.length / 2)), PP._logger.warn(`Logs batch of size ${GP.length} was too large for the ingestion endpoint, reducing batch size to ${PP._maxBatchRecordsPerPost}`);
            else {
              if (PP._retryAfter.record(wP), PP._flushTimer.pending && PP._flushTimer.arm(Math.max(PP._flushIntervalMs, PP._retryAfter.remainingMs())), "retry-later" === wP.kind) throw wP.error;
              if ("too-large" === wP.kind ? PP._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === wP.kind && PP._config.maxBatchRecordsPerPost > PP._maxBatchRecordsPerPost && (PP._maxBatchRecordsPerPost = Math.min(PP._config.maxBatchRecordsPerPost, PP._maxBatchRecordsPerPost + 1)), yield PP._persistQueueAdvance(GP.length), RP = null !== (SP = PP._instance.getPersistedProperty(lR.LogsQueue)) && void 0 !== SP ? SP : [], fP += GP.length, "fatal" === wP.kind) throw wP.error
            }
          }
        }))()
      }
      _persistQueueAdvance(PP) {
        var JP = this;
        return BR((function*() {
          var RP;
          const AP = Math.max(0, PP - JP._evictedSinceAdvance),
            fP = null !== (RP = JP._instance.getPersistedProperty(lR.LogsQueue)) && void 0 !== RP ? RP : [];
          JP._instance.setPersistedProperty(lR.LogsQueue, fP.slice(AP)), yield JP._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return WS(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(PP) {
        var JP;
        if (this._instance.optedOut) return;
        const RP = null !== (JP = this._instance.getPersistedProperty(lR.LogsQueue)) && void 0 !== JP ? JP : [];
        this._maxQueueSize > RP.length || (RP.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), RP.push(PP), this._instance.setPersistedProperty(lR.LogsQueue, RP), this._maxBufferSize > RP.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(XS(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const PP = this._instance.getPersistedProperty(lR.LogsQueue);
        return !!PP && PP.length > 0
      }
      shutdown(PP) {
        var JP = this;
        return BR((function*() {
          JP._flushTimer.clear();
          const RP = JP.flush().catch((() => {}));
          void 0 !== PP ? yield vf(RP, PP): yield RP
        }))()
      }
      flushWithTimeout(PP) {
        var JP = this;
        return BR((function*() {
          const RP = JP.flush();
          yield vf(RP, PP, (() => {
            RP.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (PP => {
          this._consecutiveFlushFailures++, this._flushJitter = rS(), this._logger.error("PostHog logs flush failed:", PP)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const NS = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function cS(PP) {
      return String(PP) + "000000"
    }

    function FS(PP, JP, RP, AP) {
      let fP = "";
      return AP && (fP = Object.keys(AP).sort().map((PP => `${JSON.stringify(PP)}:${JSON.stringify(AP[PP])}`)).join(",")), `${PP}\0${JP}\0${null!=RP?RP:""}\0${fP}`
    }
    var kS = class {
      constructor(PP, JP, RP) {
        this._instance = PP, this._config = JP, this._logger = RP, this._series = new Map, this._flushTimer = new OS((() => this.flush().catch((PP => {
          this._logger.error("Metrics flush failed:", PP)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Sf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: PP,
          type: "count",
          value: JP,
          unit: null == RP ? void 0 : RP.unit,
          attributes: null == RP ? void 0 : RP.attributes
        })
      }
      gauge(PP, JP, RP) {
        this._capture({
          name: PP,
          type: "gauge",
          value: JP,
          unit: null == RP ? void 0 : RP.unit,
          attributes: null == RP ? void 0 : RP.attributes
        })
      }
      histogram(PP, JP, RP) {
        this._capture({
          name: PP,
          type: "histogram",
          value: JP,
          unit: null == RP ? void 0 : RP.unit,
          attributes: null == RP ? void 0 : RP.attributes
        })
      }
      flush() {
        var PP = this;
        const JP = this._flushPromise,
          RP = function() {
            var RP = BR((function*() {
              JP && (yield JP.catch((() => {}))), yield PP._doFlush()
            }));
            return function() {
              return RP.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === RP && (this._flushPromise = null)
          }));
        return this._flushPromise = RP, RP
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const PP = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(PP)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(PP) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const JP = this._runBeforeSend(PP);
        if (null === JP) return;
        if (!JP.name || "string" != typeof JP.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof JP.value || !Number.isFinite(JP.value)) return void this._logger.warn(`Dropping metric '${JP.name}': value must be a finite number`);
        if ("count" === JP.type && 0 > JP.value) return void this._logger.warn(`Dropping count '${JP.name}': counters are monotonic, value must be >= 0`);
        let RP, AP;
        try {
          RP = JP.attributes ? Lf({}, JP.attributes) : void 0, AP = FS(JP.type, JP.name, JP.unit, RP)
        } catch (PP) {
          return void this._logger.warn(`Dropping metric '${JP.name}': attributes could not be serialized`, PP)
        }
        let fP = this._series.get(AP);
        if (!fP) {
          if (!this._admitNewSeries()) return;
          fP = {
            name: JP.name,
            type: JP.type,
            unit: JP.unit,
            attributes: RP,
            windowStartMs: Date.now()
          }, this._series.set(AP, fP)
        }
        const sP = this._typeByName.get(JP.name);
        void 0 === sP ? this._typeByName.set(JP.name, JP.type) : sP === JP.type || this._typeCollisionWarned.has(JP.name) || (this._typeCollisionWarned.add(JP.name), this._logger.warn(`Metric name '${JP.name}' is already used as a ${sP}; recording it as a ${JP.type} too will blend both series in charts. Use a distinct name.`)), this._fold(fP, JP.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(PP, JP) {
        switch (PP.type) {
          case "count":
            var RP;
            PP.total = (null !== (RP = PP.total) && void 0 !== RP ? RP : 0) + JP;
            break;
          case "gauge":
            PP.last = JP;
            break;
          case "histogram": {
            PP.hist || (PP.hist = {
              count: 0,
              sum: 0,
              min: JP,
              max: JP,
              bucketCounts: new Array(NS.length + 1).fill(0)
            });
            const RP = PP.hist;
            RP.count += 1, RP.sum += JP, RP.min = Math.min(RP.min, JP), RP.max = Math.max(RP.max, JP), RP.bucketCounts[function(PP, JP) {
              for (let RP = 0; JP.length > RP; RP++)
                if (JP[RP] >= PP) return RP;
              return JP.length
            }(JP, NS)] += 1;
            break
          }
        }
      }
      _runBeforeSend(PP) {
        const JP = this._config.beforeSend;
        if (!JP) return PP;
        const RP = HR(JP) ? JP : [JP];
        let AP = PP;
        for (const fP of RP) try {
          const PP = fP(AP);
          if (!PP) return this._logger.info("Metric was rejected in beforeSend function"), null;
          AP = PP
        } catch (PP) {
          return this._logger.error("Error in beforeSend function for metric:", PP), null
        }
        return AP
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(XS(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var PP = this;
        return BR((function*() {
          if (PP._flushTimer.clear(), 0 === PP._series.size) return;
          const JP = PP._series;
          PP._series = new Map, PP._seriesCapWarned = !1, PP._typeByName = new Map, PP._typeCollisionWarned = new Set;
          const RP = PP._generation,
            AP = yield PP._instance._sendMetricsBatch(PP._buildPayload(JP));
          if (RP === PP._generation) switch (PP._retryAfter.record(AP), "retry-later" === AP.kind ? (PP._consecutiveFlushFailures++, PP._flushJitter = rS()) : (PP._consecutiveFlushFailures = 0, PP._flushJitter = 1), PP._flushTimer.pending && PP._flushTimer.arm(PP._nextFlushDelay()), AP.kind) {
            case "ok":
              return;
            case "retry-later":
              return PP._mergeWindowBack(JP), void PP._flushTimer.armNoEarlierThan(PP._nextFlushDelay());
            case "too-large":
              return void PP._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void PP._logger.error("Failed to send metrics batch:", AP.error)
          }
        }))()
      }
      _buildPayload(PP) {
        return JP = this._buildMetrics(PP), RP = function(PP, JP, RP) {
          return ZS(PP, JP, RP)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), AP = this._instance.getLibraryId(), fP = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: DS(RP)
            },
            scopeMetrics: [{
              scope: {
                name: AP,
                version: fP
              },
              metrics: JP
            }]
          }]
        };
        var JP, RP, AP, fP
      }
      _buildMetrics(PP) {
        const JP = cS(Date.now()),
          RP = new Map;
        for (const SP of PP.values()) {
          var AP;
          const PP = FS(SP.type, SP.name, SP.unit, void 0);
          let GP = RP.get(PP);
          GP || (GP = Lf({
            name: SP.name
          }, SP.unit && {
            unit: SP.unit
          }), "count" === SP.type ? GP.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === SP.type ? GP.gauge = {
            dataPoints: []
          } : GP.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, RP.set(PP, GP));
          const lP = pS(null !== (AP = SP.attributes) && void 0 !== AP ? AP : {}, this._logger),
            wP = cS(SP.windowStartMs);
          if ("count" === SP.type) {
            var fP;
            const PP = {
              attributes: lP,
              startTimeUnixNano: wP,
              timeUnixNano: JP,
              asDouble: null !== (fP = SP.total) && void 0 !== fP ? fP : 0
            };
            GP.sum.dataPoints.push(PP)
          } else if ("gauge" === SP.type) {
            var sP;
            const PP = {
              attributes: lP,
              timeUnixNano: JP,
              asDouble: null !== (sP = SP.last) && void 0 !== sP ? sP : 0
            };
            GP.gauge.dataPoints.push(PP)
          } else SP.hist && GP.histogram.dataPoints.push({
            attributes: lP,
            startTimeUnixNano: wP,
            timeUnixNano: JP,
            count: SP.hist.count,
            sum: SP.hist.sum,
            min: SP.hist.min,
            max: SP.hist.max,
            bucketCounts: SP.hist.bucketCounts,
            explicitBounds: NS
          })
        }
        return Array.from(RP.values())
      }
      _mergeWindowBack(PP) {
        for (const [AP, fP] of PP) {
          const PP = this._series.get(AP);
          if (PP) switch (PP.windowStartMs = Math.min(PP.windowStartMs, fP.windowStartMs), PP.type) {
            case "count":
              var JP, RP;
              PP.total = (null !== (JP = PP.total) && void 0 !== JP ? JP : 0) + (null !== (RP = fP.total) && void 0 !== RP ? RP : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (fP.hist)
                if (PP.hist) {
                  PP.hist.count += fP.hist.count, PP.hist.sum += fP.hist.sum, PP.hist.min = Math.min(PP.hist.min, fP.hist.min), PP.hist.max = Math.max(PP.hist.max, fP.hist.max);
                  for (let JP = 0; PP.hist.bucketCounts.length > JP; JP++) PP.hist.bucketCounts[JP] += fP.hist.bucketCounts[JP]
                } else PP.hist = fP.hist
          } else this._admitNewSeries() && this._series.set(AP, fP)
        }
      }
    };
    const qS = function(PP) {
        let {
          debugEnabled: JP
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = {
          _log(RP) {
            let AP;
            try {
              AP = typeof window > "u" ? void 0 : window
            } catch (PP) {
              return
            }
            for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
            AP && (fP.DEBUG || AP.POSTHOG_DEBUG || JP) && !TR(AP.console) && AP.console && ("__rrweb_original__" in AP.console[RP] ? AP.console[RP].__rrweb_original__ : AP.console[RP])(PP, ...SP)
          },
          debug() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            RP._log("debug", ...JP)
          },
          info() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            RP._log("log", ...JP)
          },
          warn() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            RP._log("warn", ...JP)
          },
          error() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            RP._log("error", ...JP)
          },
          critical() {
            for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
            console.error(PP, ...RP)
          },
          uninitializedWarning(PP) {
            RP.error(`You must initialize PostHog before calling ${PP}`)
          },
          createLogger: (JP, RP) => qS(`${PP} ${JP}`, RP)
        };
        return RP
      },
      eS = qS("[PostHog.js]"),
      dS = eS.createLogger;

    function KS(PP, JP) {
      HR(PP) && PP.forEach(JP)
    }

    function BS(PP, JP) {
      if (!iR(PP))
        if (HR(PP)) PP.forEach(JP);
        else if ((PP => PP instanceof FormData)(PP)) PP.forEach(((PP, RP) => JP(PP, RP)));
      else
        for (const RP in PP) xR.call(PP, RP) && JP(PP[RP], RP)
    }
    const QS = function(PP) {
      for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
      for (const fP of RP)
        for (const JP in fP) void 0 !== fP[JP] && (PP[JP] = fP[JP]);
      return PP
    };

    function CS(PP) {
      const JP = Object.keys(PP);
      let RP = JP.length;
      const AP = new Array(RP);
      for (; RP--;) AP[RP] = [JP[RP], PP[JP[RP]]];
      return AP
    }
    const MS = function(PP) {
        return function() {
          try {
            for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
            return PP.apply(this, RP)
          } catch (PP) {
            eS.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), eS.critical(PP)
          }
        }
      },
      US = function(PP) {
        const JP = {};
        return BS(PP, (function(PP, RP) {
          (hR(PP) && PP.length > 0 || WR(PP)) && (JP[RP] = PP)
        })), JP
      };

    function tS(PP) {
      const JP = Lf({}, PP);
      for (const RP of ["name", "message", "stack", "cause", "errors"]) try {
        RP in PP && (JP[RP] = PP[RP])
      } catch (PP) {}
      return JP
    }
    const bS = ["herokuapp.com", "vercel.app", "netlify.app"];

    function VS(PP) {
      const JP = null == PP ? void 0 : PP.hostname;
      if (!hR(JP)) return !1;
      const RP = JP.split(".").slice(-2).join(".");
      for (const AP of bS)
        if (RP === AP) return !1;
      return !0
    }

    function ES(PP, JP, RP, AP) {
      const {
        capture: fP = !1,
        passive: sP = !0
      } = null != AP ? AP : {};
      null == PP || PP.addEventListener(JP, RP, {
        capture: fP,
        passive: sP
      })
    }

    function uS(PP) {
      return "ph_toolbar_internal" === PP.name
    }
    const PG = PP => {
      if (uJ) {
        try {
          const JP = PP + "=",
            RP = uJ.cookie.split(";").filter((PP => PP.length));
          for (let PP = 0; RP.length > PP; PP++) {
            let AP = RP[PP];
            for (;
              " " == AP.charAt(0);) AP = AP.substring(1, AP.length);
            if (0 === AP.indexOf(JP)) return decodeURIComponent(AP.substring(JP.length, AP.length))
          }
        } catch (PP) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(PP) {
      return 0 > PP ? Math.ceil(PP) : Math.floor(PP)
    }), Number.isInteger || (Number.isInteger = function(PP) {
      return WR(PP) && isFinite(PP) && Math.floor(PP) === PP
    });
    var JG = class PP {
        constructor(PP) {
          if (this.bytes = PP, 16 !== PP.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(JP, RP, AP, fP) {
          if (!Number.isInteger(JP) || !Number.isInteger(RP) || !Number.isInteger(AP) || !Number.isInteger(fP) || 0 > JP || 0 > RP || 0 > AP || 0 > fP || JP > 0xffffffffffff || RP > 4095 || AP > 1073741823 || fP > 4294967295) throw new RangeError("invalid field value");
          const sP = new Uint8Array(16);
          return sP[0] = JP / Math.pow(2, 40), sP[1] = JP / Math.pow(2, 32), sP[2] = JP / Math.pow(2, 24), sP[3] = JP / Math.pow(2, 16), sP[4] = JP / 256, sP[5] = JP, sP[6] = 112 | RP >>> 8, sP[7] = RP, sP[8] = 128 | AP >>> 24, sP[9] = AP >>> 16, sP[10] = AP >>> 8, sP[11] = AP, sP[12] = fP >>> 24, sP[13] = fP >>> 16, sP[14] = fP >>> 8, sP[15] = fP, new PP(sP)
        }
        toString() {
          let PP = "";
          for (let JP = 0; this.bytes.length > JP; JP++) PP = PP + (this.bytes[JP] >>> 4).toString(16) + (15 & this.bytes[JP]).toString(16), 3 !== JP && 5 !== JP && 7 !== JP && 9 !== JP || (PP += "-");
          if (36 !== PP.length) throw new Error("Invalid UUIDv7 was generated");
          return PP
        }
        clone() {
          return new PP(this.bytes.slice(0))
        }
        equals(PP) {
          return 0 === this.compareTo(PP)
        }
        compareTo(PP) {
          for (let JP = 0; 16 > JP; JP++) {
            const RP = this.bytes[JP] - PP.bytes[JP];
            if (0 !== RP) return Math.sign(RP)
          }
          return 0
        }
      },
      RG = class {
        generate() {
          const PP = this.generateOrAbort();
          if (!TR(PP)) return PP;
          {
            this._timestamp = 0;
            const PP = this.generateOrAbort();
            if (TR(PP)) throw new Error("Could not generate UUID after timestamp reset");
            return PP
          }
        }
        generateOrAbort() {
          const PP = (() => {
            const PP = Date.now();
            return WR(PP) && isFinite(PP) ? Math.min(Math.max(Math.floor(PP), 0), 0xffffffffffff) : 0
          })();
          if (PP > this._timestamp) this._timestamp = PP, this._resetCounter();
          else {
            if (this._timestamp >= PP + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return JG.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new fG
        }
      };
    let AG = PP => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let JP = 0; PP.length > JP; JP++) PP[JP] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return PP
    };
    bJ && !TR(bJ.crypto) && crypto.getRandomValues && (AG = PP => crypto.getRandomValues(PP));
    var fG = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (AG(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let sG;
    const SG = () => GG().toString(),
      GG = () => (sG || (sG = new RG)).generate();
    let lG = "";
    const wG = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let IG = null;
    const gG = {
      _is_supported() {
        if (!YR(IG)) return IG;
        if (IG = !1, uJ) try {
          const PP = `__ph_cookie_support_${SG()}`;
          gG._set(PP, "xyz"), IG = '"xyz"' === PG(PP), gG._remove(PP)
        } catch (AP) {
          IG = !1
        }
        return IG
      },
      _error(PP) {
        eS.error("cookieStore error: " + PP)
      },
      _get: PG,
      _parse(PP) {
        let JP;
        try {
          JP = JSON.parse(gG._get(PP)) || {}
        } catch (PP) {}
        return JP
      },
      _set(PP, JP, RP, AP, fP) {
        if (!uJ) return !1;
        try {
          let sP = "",
            SP = "";
          const GP = function(PP, JP) {
            if (JP) {
              let JP = function(PP) {
                let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uJ;
                if (lG) return lG;
                if (!JP) return "";
                if (["localhost", "127.0.0.1"].includes(PP)) return "";
                const RP = PP.split(".");
                let AP = Math.min(RP.length, 8);
                const fP = "dmn_chk_" + SG();
                for (; !lG && AP--;) {
                  const PP = RP.slice(AP).join("."),
                    sP = fP + "=1;domain=." + PP + ";path=/";
                  JP.cookie = sP + ";max-age=3", JP.cookie.includes(fP) && (JP.cookie = sP + ";max-age=0", lG = PP)
                }
                return lG
              }(PP);
              if (!JP) {
                const RP = (PP => {
                  const JP = PP.match(wG);
                  return JP ? JP[0] : ""
                })(PP);
                RP !== JP && eS.info("Warning: cookie subdomain discovery mismatch", RP, JP), JP = RP
              }
              return JP ? "; domain=." + JP : ""
            }
            return ""
          }(uJ.location.hostname, AP);
          if (RP) {
            const PP = new Date;
            PP.setTime(PP.getTime() + 864e5 * RP), sP = "; expires=" + PP.toUTCString()
          }
          fP && (SP = "; secure");
          const lP = PP + "=" + encodeURIComponent(JSON.stringify(JP)) + sP + "; SameSite=Lax; path=/" + GP + SP;
          return lP.length > 3686.4 && eS.warn("cookieStore warning: large cookie, len=" + lP.length), uJ.cookie = lP, !0
        } catch (PP) {
          return !1
        }
      },
      _remove(PP, JP) {
        if ((null == uJ ? void 0 : uJ.cookie) && (!JP || !YR(PG(PP)))) try {
          gG._set(PP, "", -1, JP)
        } catch (PP) {
          return
        }
      }
    };
    let jG = null;
    const vG = {
        _is_supported() {
          if (!YR(jG)) return jG;
          let PP = !0;
          if (TR(bJ)) PP = !1;
          else try {
            const JP = "__mplssupport__";
            vG._set(JP, "xyz"), '"xyz"' !== vG._get(JP) && (PP = !1), vG._remove(JP)
          } catch (fP) {
            PP = !1
          }
          return PP || eS.error("localStorage unsupported; falling back to cookie store"), jG = PP, PP
        },
        _error(PP) {
          eS.error("localStorage error: " + PP)
        },
        _get(PP) {
          try {
            return null == bJ ? void 0 : bJ.localStorage.getItem(PP)
          } catch (PP) {
            vG._error(PP)
          }
          return null
        },
        _parse(PP) {
          try {
            return JSON.parse(vG._get(PP)) || {}
          } catch (PP) {}
          return null
        },
        _set(PP, JP) {
          try {
            return null == bJ || bJ.localStorage.setItem(PP, JSON.stringify(JP)), !0
          } catch (PP) {
            vG._error(PP)
          }
          return !1
        },
        _remove(PP) {
          try {
            null == bJ || bJ.localStorage.removeItem(PP)
          } catch (PP) {
            vG._error(PP)
          }
        }
      },
      yG = [zP, GP, vP, lP, LP, gP, IP, wP, pP],
      zG = [hP, TP, EP, uP, hJ, TJ, mP, LJ],
      pG = PP => PP + "_cpm",
      xG = ["__proto__", "constructor", "prototype"],
      LG = PP => {
        if (!nR(PP)) return {};
        const JP = {};
        return Object.keys(PP).forEach((RP => {
          -1 === xG.indexOf(RP) && (JP[RP] = PP[RP])
        })), JP
      },
      HG = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const RP = {};
        return [...zG, ...JP].forEach((JP => {
          const AP = PP[JP];
          TR(AP) || YR(AP) || "" === AP || (RP[JP] = AP)
        })), RP
      },
      ZG = PP => {
        let JP = 5381,
          RP = 2166136261;
        for (let AP = 0; PP.length > AP; AP++) {
          const fP = PP.charCodeAt(AP);
          JP = 33 * JP ^ fP, RP = Math.imul(RP ^ fP, 16777619)
        }
        return PP.length.toString(36) + "." + (JP >>> 0).toString(36) + "." + (RP >>> 0).toString(36)
      },
      nG = (PP, JP) => ({
        p: JP,
        f: ZG(JSON.stringify(PP))
      }),
      DG = (PP, JP) => {
        if (!JP) return {
          properties: [],
          isValid: !1
        };
        try {
          const RP = gG._parse(pG(PP)),
            AP = (null == RP ? void 0 : RP.f) === ZG(JP) && HR(RP.p);
          return {
            properties: AP ? RP.p : [],
            isValid: AP
          }
        } catch (PP) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      TG = (PP, JP) => JP + "|" + (gG._get(pG(PP)) || ""),
      hG = {},
      aG = {
        _is_supported: () => !0,
        _error(PP) {
          eS.error("memoryStorage error: " + PP)
        },
        _get: PP => PP in hG ? hG[PP] : null,
        _parse: PP => PP in hG ? hG[PP] : null,
        _set: (PP, JP) => (hG[PP] = JP, !0),
        _remove(PP) {
          delete hG[PP]
        }
      };
    let YG = null;
    const iG = {
      _is_supported() {
        if (!YR(YG)) return YG;
        if (YG = !0, TR(bJ)) YG = !1;
        else try {
          const PP = "__support__";
          iG._set(PP, "xyz"), '"xyz"' !== iG._get(PP) && (YG = !1), iG._remove(PP)
        } catch (AP) {
          YG = !1
        }
        return YG
      },
      _error(PP) {
        eS.error("sessionStorage error: ", PP)
      },
      _get(PP) {
        try {
          return null == bJ ? void 0 : bJ.sessionStorage.getItem(PP)
        } catch (PP) {
          iG._error(PP)
        }
        return null
      },
      _parse(PP) {
        try {
          return JSON.parse(iG._get(PP)) || null
        } catch (PP) {}
        return null
      },
      _set(PP, JP) {
        try {
          return null == bJ || bJ.sessionStorage.setItem(PP, JSON.stringify(JP)), !0
        } catch (PP) {
          iG._error(PP)
        }
        return !1
      },
      _remove(PP) {
        try {
          null == bJ || bJ.sessionStorage.removeItem(PP)
        } catch (PP) {
          iG._error(PP)
        }
      }
    };
    var WG = class {
      constructor(PP) {
        this._instance = PP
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
      optInOut(PP) {
        this.Oz._set(this._storageKey, PP ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Oz._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: PP,
          opt_out_capturing_cookie_prefix: JP,
          consent_persistence_name: RP
        } = this._instance.config;
        return RP || (JP ? JP + PP : "__ph_opt_in_out_" + PP)
      }
      get _storedConsent() {
        const PP = this.Oz._get(this._storageKey);
        return eR(PP) ? 1 : jR(dR, PP) ? 0 : -1
      }
      get Oz() {
        const PP = this._config.opt_out_capturing_persistence_type,
          JP = "localStorage" === PP ? vG : gG,
          RP = JP._is_supported() ? JP : aG;
        if (!this._persistentStore || this._persistentStore !== RP) {
          this._persistentStore = RP;
          const JP = "localStorage" === PP ? gG : vG;
          JP._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(eR(JP._get(this._storageKey))), JP._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == EJ ? void 0 : EJ.doNotTrack, null == EJ ? void 0 : EJ.msDoNotTrack, GR.doNotTrack, null == EJ ? void 0 : EJ.globalPrivacyControl].some((PP => eR(PP)))
      }
    };

    function mG(PP, JP) {
      var RP;
      const AP = null == PP || null === (RP = PP.config) || void 0 === RP ? void 0 : RP.get_current_url;
      if (!ZR(AP)) return JP;
      try {
        const PP = AP(JP);
        return hR(PP) && PP ? PP : JP
      } catch (PP) {
        return eS.error("Error in get_current_url, falling back to window.location.href", PP), JP
      }
    }

    function OG(PP) {
      var JP;
      return PP instanceof Element && ("__POSTHOG_TOOLBAR__" === PP.id || !!(null === (JP = PP.closest) || void 0 === JP ? void 0 : JP.call(PP, ".toolbar-global-fade-container")))
    }

    function rG(PP) {
      return !!PP && 1 === PP.nodeType
    }

    function XG(PP, JP) {
      return !!PP && !!PP.tagName && PP.tagName.toLowerCase() === JP.toLowerCase()
    }

    function oG(PP) {
      return !!PP && 3 === PP.nodeType
    }

    function NG(PP) {
      return !!PP && 11 === PP.nodeType && rG(PP.host)
    }

    function cG(PP) {
      return PP ? vR(PP).split(/\s+/) : []
    }

    function FG(PP, JP) {
      const RP = function(PP) {
        var JP;
        const RP = null == bJ || null === (JP = bJ.location) || void 0 === JP ? void 0 : JP.href;
        return TR(RP) ? void 0 : mG(PP, RP)
      }(JP);
      return !!(RP && PP && PP.some((PP => RP.match(PP))))
    }

    function kG(PP) {
      let JP = "";
      switch (typeof PP.className) {
        case "string":
          JP = PP.className;
          break;
        case "object":
          JP = (PP.className && "baseVal" in PP.className ? PP.className.baseVal : null) || PP.getAttribute("class") || "";
          break;
        default:
          JP = ""
      }
      return cG(JP)
    }

    function qG(PP) {
      return iR(PP) ? null : vR(PP).split(/(\s+)/).filter((PP => pl(PP))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function eG(PP) {
      let JP = "";
      return Gl(PP) && !ll(PP) && PP.childNodes && PP.childNodes.length && BS(PP.childNodes, (function(PP) {
        var RP;
        oG(PP) && PP.textContent && (JP += null !== (RP = qG(PP.textContent)) && void 0 !== RP ? RP : "")
      })), vR(JP)
    }

    function dG(PP) {
      var JP;
      return TR(PP.target) ? PP.srcElement || null : (null === (JP = PP.target) || void 0 === JP ? void 0 : JP.shadowRoot) ? PP.composedPath()[0] || null : PP.target || null
    }
    const KG = ["a", "button", "form", "input", "select", "textarea", "label"];

    function BG(PP, JP) {
      const RP = PP.matches || PP.matchesSelector || PP.msMatchesSelector || PP.mozMatchesSelector || PP.webkitMatchesSelector || PP.oMatchesSelector;
      try {
        return !!RP && RP.call(PP, JP)
      } catch (PP) {
        return !1
      }
    }

    function QG(PP, JP) {
      if (TR(JP)) return !0;
      for (const RP of PP)
        if (JP.some((PP => BG(RP, PP)))) return !0;
      return !1
    }

    function CG(PP) {
      const JP = PP.parentNode;
      return !(!JP || !rG(JP)) && JP
    }
    const MG = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      UG = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      tG = [...UG, "+", "-", "\u2212", "\u2013"],
      bG = tG.length + 10,
      VG = ["button", "a", "input", "select", "textarea", "label"],
      EG = ["button", "link", "tab", "menuitem", "option"],
      uG = (PP, JP) => /[a-z0-9]/i.test(JP) ? jR(tG, JP) ? new RegExp(`\\b${JP}\\b`).test(PP) : PP.includes(JP) : PP === JP,
      Pl = PP => jR(VG, PP.tagName.toLowerCase()) || jR(EG, (PP.getAttribute("role") || "").toLowerCase());

    function Jl(PP) {
      let JP = "",
        RP = "";
      const AP = PP => {
        rG(PP) && Gl(PP) && !ll(PP) && (JP += ` ${eG(PP)}`, RP = RP || PP.getAttribute("aria-label") || "", BS(PP.childNodes, AP))
      };
      AP(PP), JP = vR(JP.replace(/\s+/g, " "));
      const fP = (pl(JP) ? JP : "").toLowerCase(),
        sP = PP.getAttribute("aria-label") || (fP ? "" : RP);
      return {
        safeText: fP,
        ariaLabel: vR(sP).toLowerCase()
      }
    }
    const Rl = [".ph-no-rageclick", ".ph-no-capture"],
      Al = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function fl(PP, JP) {
      if (!bJ || sl(PP)) return !1;
      let RP, AP, fP;
      var sP, SP;
      if (OR(JP) ? (RP = !!JP && Rl, AP = void 0, fP = !1) : (RP = null !== (sP = null == JP ? void 0 : JP.css_selector_ignorelist) && void 0 !== sP ? sP : Rl, AP = null == JP ? void 0 : JP.content_ignorelist, fP = null !== (SP = null == JP ? void 0 : JP.ignore_text_selection) && void 0 !== SP && SP), !1 === RP) return !1;
      if (fP && function(PP) {
          return !(!PP || !rG(PP)) && (!!XG(PP, "textarea") || (XG(PP, "input") ? jR(Al, (PP.getAttribute("type") || "").toLowerCase()) : function(PP) {
            var JP;
            if (PP.isContentEditable) return !0;
            const RP = null === (JP = PP.getAttribute) || void 0 === JP ? void 0 : JP.call(PP, "contenteditable");
            return "true" === RP || "" === RP
          }(PP)))
        }(PP)) return !1;
      const {
        targetElementList: GP
      } = Sl(PP, !1);
      return !(AP && function(PP, JP) {
        let RP, {
          safeText: AP,
          ariaLabel: fP
        } = JP;
        if (!0 === PP) RP = UG;
        else {
          if (!HR(PP)) return !1;
          if (PP.length > bG) return eS.error(`[PostHog] content_ignorelist array cannot exceed ${bG} items. Use css_selector_ignorelist for more complex matching.`), !1;
          RP = PP.map((PP => PP.toLowerCase()))
        }
        return RP.some((PP => uG(AP, PP) || uG(fP, PP)))
      }(AP, function(PP, JP) {
        for (const RP of JP)
          if (Pl(RP)) return Jl(RP);
        for (const RP of JP) {
          try {
            if ("pointer" !== (null == bJ ? void 0 : bJ.getComputedStyle(RP).getPropertyValue("cursor"))) break
          } catch (PP) {
            break
          }
          const JP = Jl(RP);
          if (JP.safeText || JP.ariaLabel) return JP
        }
        return Jl(PP)
      }(PP, GP)) || QG(GP, RP))
    }
    const sl = PP => !PP || XG(PP, "html") || !rG(PP),
      Sl = (PP, JP) => {
        if (!bJ || sl(PP)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let RP = !1;
        const AP = [PP];
        let fP = PP;
        for (; fP.parentNode && !XG(fP, "body");) {
          if (NG(fP.parentNode)) {
            AP.push(fP.parentNode.host), fP = fP.parentNode.host;
            continue
          }
          const sP = CG(fP);
          if (!sP) break;
          if (JP || KG.indexOf(sP.tagName.toLowerCase()) > -1) RP = !0;
          else try {
            const PP = bJ.getComputedStyle(sP);
            PP && "pointer" === PP.getPropertyValue("cursor") && (RP = !0)
          } catch (PP) {}
          AP.push(sP), fP = sP
        }
        return {
          parentIsUsefulElement: RP,
          targetElementList: AP
        }
      };

    function Gl(PP) {
      const JP = new Set;
      let RP = 0;
      for (let sP = PP; sP.parentNode && !XG(sP, "body"); sP = sP.parentNode) {
        if (RP++ >= 1e3 || JP.has(sP)) return !1;
        JP.add(sP);
        const PP = kG(sP);
        if (jR(PP, "ph-sensitive") || jR(PP, "ph-no-capture")) return !1
      }
      if (jR(kG(PP), "ph-include")) return !0;
      const AP = PP.type || "";
      if (hR(AP)) switch (AP.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const fP = PP.name || PP.id || "";
      return !hR(fP) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(fP.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function ll(PP) {
      return !!(XG(PP, "input") && !["button", "checkbox", "submit", "reset"].includes(PP.type) || XG(PP, "select") || XG(PP, "textarea") || "true" === PP.getAttribute("contenteditable"))
    }
    const wl = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Il = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      gl = [16, 15, 14, 13],
      jl = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      vl = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      yl = /[0-9A-Za-z_]/;

    function zl(PP) {
      let JP = 0,
        RP = !1;
      for (let AP = PP.length - 1; AP >= 0; AP--) {
        let fP = PP.charCodeAt(AP) - 48;
        RP && (fP *= 2, fP > 9 && (fP -= 9)), JP += fP, RP = !RP
      }
      return JP % 10 == 0
    }

    function pl(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (iR(PP)) return !1;
      if (hR(PP)) {
        if (PP = vR(PP), JP ? wl.test((PP || "").replace(/[- ]/g, "")) : function(PP) {
            let JP;
            for (Il.lastIndex = 0; JP = Il.exec(PP);) {
              const PP = JP[2];
              if (!PP) continue;
              const RP = PP.replace(/[- ]/g, "");
              for (let JP = 0; RP.length > JP; JP++)
                for (const PP of gl) {
                  const AP = JP + PP;
                  if (RP.length >= AP) {
                    const PP = RP.slice(JP, AP);
                    if (wl.test(PP) && zl(PP)) return !0
                  }
                }
            }
            return !1
          }(PP)) return !1;
        if (JP ? jl.test(PP) : function(PP) {
            let JP;
            for (vl.lastIndex = 0; JP = vl.exec(PP);) {
              const PP = JP[1],
                RP = JP[3];
              if (!(PP && RP && yl.test(PP) && yl.test(RP))) return !0
            }
            return !1
          }(PP)) return !1
      }
      return !0
    }

    function xl(PP) {
      let JP = eG(PP);
      return JP = `${JP} ${Ll(PP)}`.trim(), pl(JP) ? JP : ""
    }

    function Ll(PP) {
      let JP = "";
      return PP && PP.childNodes && PP.childNodes.length && BS(PP.childNodes, (function(PP) {
        var RP;
        if (PP && "span" === (null === (RP = PP.tagName) || void 0 === RP ? void 0 : RP.toLowerCase())) try {
          const RP = eG(PP);
          JP = `${JP} ${RP}`.trim(), PP.childNodes && PP.childNodes.length && (JP = `${JP} ${Ll(PP)}`.trim())
        } catch (PP) {
          eS.error("[AutoCapture]", PP)
        }
      })), JP
    }

    function Hl(PP) {
      return PP.replace(/"|\\"/g, '\\"')
    }

    function Zl(PP) {
      const JP = PP.attr__class;
      if (JP) return HR(JP) ? JP : cG(JP)
    }
    const nl = dS("[Dead Clicks]"),
      Dl = () => !0,
      Tl = PP => {
        var JP;
        const RP = !!(null === (JP = PP.instance.persistence) || void 0 === JP ? void 0 : JP.get_property(eP)),
          AP = PP.instance.config.capture_dead_clicks;
        return OR(AP) ? AP : !!nR(AP) || RP
      };
    var hl = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(PP, JP, RP) {
        this.instance = PP, this.isEnabled = JP, this.onCapture = RP, this.startIfEnabledOrStop()
      }
      onRemoteConfig(PP) {
        if (!PP.ok) return;
        const JP = PP.config;
        "captureDeadClicks" in JP && (this.instance.persistence && this.instance.persistence.register({
          [eP]: JP.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(PP) {
        var JP, RP, AP;
        (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.initDeadClicksAutocapture) ? PP(): null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this.instance, "dead-clicks-autocapture", (JP => {
          JP ? nl.error("failed to load script", JP) : PP()
        }))
      }
      _start() {
        var PP;
        if (uJ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (PP = GR.__PosthogExtensions__) || void 0 === PP ? void 0 : PP.initDeadClicksAutocapture)) {
            const PP = nR(this.instance.config.capture_dead_clicks) ? Lf({}, this.instance.config.capture_dead_clicks) : {};
            PP.__onCapture = this.onCapture, this.onCapture && (PP.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = GR.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, PP), this._lazyLoadedDeadClicksAutocapture.start(uJ), nl.info("starting...")
          }
        } else nl.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, nl.info("stopping..."))
      }
    };
    const al = dS("[SegmentIntegration]");

    function Yl(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const AP = PP.config.segment;
      if (!AP) return JP();
      const {
        analytics: fP,
        filterProperties: sP
      } = (PP => ZR(PP.register))(SP = AP) ? {
        analytics: SP
      } : SP;
      var SP;
      ! function(PP, JP, RP, AP) {
        const fP = JP => {
            const fP = () => JP.anonymousId() || SG();
            PP.config.get_device_id = fP, AP && JP.id() && (PP.register({
              distinct_id: JP.id(),
              $device_id: fP()
            }), PP.persistence.set_property(LJ, KJ)), RP(AP ? void 0 : JP.anonymousId() || void 0)
          },
          sP = JP.user();
        "then" in sP && ZR(sP.then) ? sP.then(fP) : fP(sP)
      }(PP, fP, (RP => {
        fP.register(function(PP, JP) {
          let {
            filterProperties: RP
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || al.warn("This browser does not have Promise support, and can not use the segment integration");
          const AP = (AP, fP) => {
            if (!fP) return AP;
            const sP = !!JP && AP.event.anonymousId === JP && !AP.event.userId;
            sP || AP.event.userId || AP.event.anonymousId === PP.get_distinct_id() || (al.info("No userId set, resetting PostHog"), PP.reset()), sP || (JP = void 0), AP.event.userId && AP.event.userId !== PP.get_distinct_id() && (al.info("UserId set, identifying with PostHog"), PP.identify(AP.event.userId));
            let SP = PP.calculateEventProperties(fP, AP.event.properties);
            if (!iR(RP)) {
              const PP = AP.event.properties || {},
                JP = {};
              for (const RP of Object.keys(SP)) xR.call(PP, RP) || (JP[RP] = SP[RP]);
              const fP = ((PP, JP) => {
                const RP = HR(PP) ? PP : [PP];
                let AP = Lf({}, JP);
                for (const fP of RP) try {
                  if (AP = fP(AP), iR(AP)) return null
                } catch (PP) {
                  return al.error("Error in Segment filterProperties:", PP), null
                }
                return AP
              })(RP, JP);
              if (iR(fP)) return AP;
              SP = fP
            }
            return AP.event.properties = Object.assign({}, SP, AP.event.properties), AP
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: PP => AP(PP, PP.event.event),
            page: PP => AP(PP, CJ),
            identify: PP => AP(PP, UJ),
            screen: PP => AP(PP, "$screen")
          }
        }(PP, RP, {
          filterProperties: sP
        })).then((() => {
          JP()
        }), (PP => {
          al.error("Failed to register the Segment integration", PP), JP()
        }))
      }), RP)
    }
    const il = "posthog-js";

    function Wl(PP) {
      let {
        organization: JP,
        projectId: RP,
        prefix: AP,
        severityAllowList: fP = ["error"],
        sendExceptionsToPostHog: sP = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return SP => {
        var GP, lP, wP, IP, gP;
        if ("*" !== fP && !fP.includes(SP.level) || !PP.__loaded) return SP;
        SP.tags || (SP.tags = {});
        const jP = PP.requestRouter.endpointFor("ui", `/project/${PP.config.token}/person/${PP.get_distinct_id()}`);
        SP.tags["PostHog Person URL"] = jP, PP.sessionRecordingStarted() && (SP.tags["PostHog Recording URL"] = PP.get_session_replay_url({
          withTimestamp: !0
        }));
        const vP = (null === (GP = SP.exception) || void 0 === GP ? void 0 : GP.values) || [],
          yP = vP.map((PP => Lf(Lf({}, PP), {}, {
            stacktrace: PP.stacktrace ? Lf(Lf({}, PP.stacktrace), {}, {
              type: "raw",
              frames: (PP.stacktrace.frames || []).map((PP => Lf(Lf({}, PP), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          zP = {
            $exception_message: (null === (lP = vP[0]) || void 0 === lP ? void 0 : lP.value) || SP.message,
            $exception_type: null === (wP = vP[0]) || void 0 === wP ? void 0 : wP.type,
            $exception_level: SP.level,
            $exception_list: yP,
            $sentry_event_id: SP.event_id,
            $sentry_exception: SP.exception,
            $sentry_exception_message: (null === (IP = vP[0]) || void 0 === IP ? void 0 : IP.value) || SP.message,
            $sentry_exception_type: null === (gP = vP[0]) || void 0 === gP ? void 0 : gP.type,
            $sentry_tags: SP.tags
          };
        var pP;
        return JP && RP && (zP.$sentry_url = (AP || "https://sentry.io/organizations/") + JP + "/issues/?project=" + RP + "&query=" + SP.event_id), sP && (null === (pP = PP.exceptions) || void 0 === pP || pP.sendExceptionEvent(zP)), SP
      }
    }
    var ml = class {
        constructor(PP, JP, RP, AP, fP, sP) {
          this.name = il, this.setupOnce = function(SP) {
            SP(Wl(PP, {
              organization: JP,
              projectId: RP,
              prefix: AP,
              severityAllowList: fP,
              sendExceptionsToPostHog: null == sP || sP
            }))
          }
        }
      },
      Ol = class {
        constructor(PP) {
          this._onSessionIdChange = (PP, JP, RP) => {
            RP && (RP.noSessionId || RP.activityTimeout || RP.sessionPastMaximumLength || RP.crossTabAdoption) && (eS.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: PP,
              changeReason: RP
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = PP, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var PP;
          this._unsubscribeSessionId = null === (PP = this._instance.sessionManager) || void 0 === PP ? void 0 : PP.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var PP;
          null === (PP = this._unsubscribeSessionId) || void 0 === PP || PP.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(PP, JP) {
          var RP;
          const AP = this._previousPageViewProperties(PP, JP);
          return this._currentPageview = {
            pathname: null !== (RP = null == bJ ? void 0 : bJ.location.pathname) && void 0 !== RP ? RP : "",
            pageViewId: JP,
            timestamp: PP
          }, this._instance.scrollManager.resetContext(), AP
        }
        doPageLeave(PP) {
          var JP;
          return this._previousPageViewProperties(PP, null === (JP = this._currentPageview) || void 0 === JP ? void 0 : JP.pageViewId)
        }
        doEvent() {
          var PP;
          return {
            $pageview_id: null === (PP = this._currentPageview) || void 0 === PP ? void 0 : PP.pageViewId
          }
        }
        _previousPageViewProperties(PP, JP) {
          const RP = this._currentPageview;
          if (!RP) return {
            $pageview_id: JP
          };
          let AP = {
            $pageview_id: JP,
            $prev_pageview_id: RP.pageViewId
          };
          const fP = this._instance.scrollManager.getContext();
          if (fP && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: PP,
              lastScrollY: JP,
              maxScrollY: RP,
              maxContentHeight: sP,
              lastContentY: SP,
              maxContentY: GP
            } = fP;
            if (!(TR(PP) || TR(JP) || TR(RP) || TR(sP) || TR(SP) || TR(GP))) {
              PP = Math.ceil(PP), JP = Math.ceil(JP), RP = Math.ceil(RP), sP = Math.ceil(sP), SP = Math.ceil(SP), GP = Math.ceil(GP);
              const fP = PP > 1 ? UR(JP / PP, 0, 1, eS) : 1,
                lP = PP > 1 ? UR(RP / PP, 0, 1, eS) : 1,
                wP = sP > 1 ? UR(SP / sP, 0, 1, eS) : 1,
                IP = sP > 1 ? UR(GP / sP, 0, 1, eS) : 1;
              AP = QS(AP, {
                $prev_pageview_last_scroll: JP,
                $prev_pageview_last_scroll_percentage: fP,
                $prev_pageview_max_scroll: RP,
                $prev_pageview_max_scroll_percentage: lP,
                $prev_pageview_last_content: SP,
                $prev_pageview_last_content_percentage: wP,
                $prev_pageview_max_content: GP,
                $prev_pageview_max_content_percentage: IP
              })
            }
          }
          return RP.pathname && (AP.$prev_pageview_pathname = RP.pathname), RP.timestamp && (AP.$prev_pageview_duration = (PP.getTime() - RP.timestamp.getTime()) / 1e3), AP
        }
      };
    const rl = ["flags", "surveys"],
      Xl = {
        [DP]: {
          exposure: "hidden"
        },
        [YP]: {
          exposure: "hidden"
        },
        [iP]: {
          exposure: "hidden"
        },
        [XP]: {
          exposure: "hidden"
        },
        [mP]: {
          exposure: "hidden"
        },
        [rP]: {
          exposure: "hidden"
        },
        [oP]: {
          exposure: "event"
        },
        [NP]: {
          exposure: "hidden"
        },
        [KP]: {
          exposure: "hidden"
        },
        [cP]: {
          exposure: "event"
        },
        [FP]: {
          exposure: "hidden"
        },
        [kP]: {
          exposure: "event"
        },
        [qP]: {
          exposure: "event"
        },
        [eP]: {
          exposure: "event"
        },
        [dP]: {
          exposure: "hidden"
        },
        [BP]: {
          exposure: "event"
        },
        [QP]: {
          exposure: "hidden"
        },
        [CP]: {
          exposure: "hidden"
        },
        [EP]: {
          exposure: "hidden"
        },
        [uP]: {
          exposure: "event"
        },
        [MP]: {
          exposure: "event",
          shouldSkipFromEventProperties: PP => YR(PP)
        },
        [PJ]: {
          exposure: "event"
        },
        [JJ]: {
          exposure: "event"
        },
        [RJ]: {
          exposure: "event"
        },
        [AJ]: {
          exposure: "event"
        },
        [fJ]: {
          exposure: "hidden"
        },
        [vP]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [GP]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [SP]: {
          exposure: "hidden"
        },
        [lP]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [LP]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gP]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [jP]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [HP]: {
          exposure: "hidden"
        },
        [ZP]: {
          exposure: "hidden"
        },
        [zP]: {
          exposure: "hidden"
        },
        [yP]: {
          exposure: "hidden"
        },
        [SJ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [GJ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [lJ]: {
          exposure: "event"
        },
        [wJ]: {
          exposure: "hidden"
        },
        [IJ]: {
          exposure: "hidden"
        },
        [gJ]: {
          exposure: "hidden"
        },
        [jJ]: {
          exposure: "hidden"
        },
        [vJ]: {
          exposure: "hidden"
        },
        [yJ]: {
          exposure: "event"
        },
        [zJ]: {
          exposure: "event"
        },
        [pJ]: {
          exposure: "event"
        },
        [xJ]: {
          exposure: "event"
        },
        [pP]: {
          exposure: "hidden"
        },
        [xP]: {
          exposure: "hidden"
        },
        [sJ]: {
          exposure: "event"
        },
        [wP]: {
          exposure: "hidden"
        },
        [IP]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [LJ]: {
          exposure: "hidden"
        },
        [HJ]: {
          exposure: "hidden"
        },
        [ZJ]: {
          exposure: "hidden"
        },
        [nJ]: {
          exposure: "hidden"
        },
        [DJ]: {
          exposure: "hidden"
        },
        [TJ]: {
          exposure: "hidden"
        },
        [hJ]: {
          exposure: "hidden"
        },
        [UP]: {
          exposure: "event"
        },
        [tP]: {
          exposure: "event"
        },
        [bP]: {
          exposure: "event"
        },
        [VP]: {
          exposure: "event"
        },
        [iJ]: {
          exposure: "event"
        },
        [WJ]: {
          exposure: "event"
        },
        [mJ]: {
          exposure: "hidden"
        },
        [OJ]: {
          exposure: "hidden"
        },
        [rJ]: {
          exposure: "hidden"
        },
        [XJ]: {
          exposure: "hidden"
        },
        [oJ]: {
          exposure: "hidden"
        },
        [NJ]: {
          exposure: "hidden"
        },
        [cJ]: {
          exposure: "hidden"
        },
        [FJ]: {
          exposure: "hidden"
        },
        [kJ]: {
          exposure: "hidden"
        },
        [qJ]: {
          exposure: "event"
        }
      },
      ol = [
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
      Nl = PP => {
        const JP = Xl[PP];
        if (JP) return JP;
        for (const [RP, AP] of ol)
          if (0 === PP.indexOf(RP)) return AP
      };

    function cl() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (AP) {
        return
      }
    }
    const Fl = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (AP) {
          return !1
        }
      },
      kl = (PP, JP) => PP >= JP && Fl(),
      ql = (PP, JP, RP, AP) => {
        if (0 === PP) {
          if (Fl()) {
            const PP = JP + 1;
            return PP === RP && AP(), PP
          }
          return JP
        }
        return 0
      },
      el = (PP, JP) => {
        try {
          let RP;
          return JSON.stringify(PP, ((PP, JP) => {
            var AP;
            return cR(JP) ? (null !== (AP = RP) && void 0 !== AP || (RP = new WeakMap), RP.has(JP) || RP.set(JP, tS(JP)), RP.get(JP)) : "bigint" == typeof JP ? JP.toString() : JP
          }), JP)
        } catch (JP) {
          return zR(PP)
        }
      },
      dl = PP => {
        const JP = null == uJ ? void 0 : uJ.createElement("a");
        return TR(JP) ? null : (JP.href = PP, JP)
      },
      Kl = function(PP, JP) {
        const RP = ((PP.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let AP;
        for (let fP = 0; RP.length > fP; fP++) {
          const PP = RP[fP].split("=");
          if (PP[0] === JP) {
            AP = PP;
            break
          }
        }
        if (!HR(AP) || 2 > AP.length) return "";
        {
          let PP = AP[1];
          try {
            PP = decodeURIComponent(PP)
          } catch (JP) {
            eS.error("Skipping decoding for malformed query param: " + PP)
          }
          return PP.replace(/\+/g, " ")
        }
      },
      Bl = function(PP, JP, RP) {
        if (!PP || !JP || !JP.length) return PP;
        const AP = PP.split("#"),
          fP = AP[1],
          sP = (AP[0] || "").split("?"),
          SP = sP[1],
          GP = sP[0],
          lP = (SP || "").split("&"),
          wP = [];
        for (let gP = 0; lP.length > gP; gP++) {
          const PP = lP[gP].split("=");
          HR(PP) && (JP.includes(PP[0]) ? wP.push(PP[0] + "=" + RP) : wP.push(lP[gP]))
        }
        let IP = GP;
        return null != SP && (IP += "?" + wP.join("&")), null != fP && (IP += "#" + fP), IP
      },
      Ql = function(PP, JP) {
        const RP = PP.match(new RegExp(JP + "=([^&]*)"));
        return RP ? RP[1] : null
      },
      Cl = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Ml = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Cl],
      Ul = "<masked>",
      tl = ["li_fat_id"];

    function bl(PP, JP, RP) {
      if (!uJ) return {};
      const AP = JP ? [...Cl, ...RP || []] : [],
        fP = Vl(Bl(uJ.URL, AP, Ul), PP),
        sP = function() {
          const PP = {};
          return BS(tl, (function(JP) {
            const RP = PG(JP);
            PP[JP] = RP || null
          })), PP
        }();
      return QS(sP, fP)
    }

    function Vl(PP, JP) {
      const RP = Ml.concat(JP || []),
        AP = {};
      return BS(RP, (function(JP) {
        const RP = Kl(PP, JP);
        AP[JP] = RP || null
      })), AP
    }

    function El(PP) {
      const JP = function(PP) {
          return PP ? 0 === PP.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === PP.search("https?://(.*)bing.com") ? "bing" : 0 === PP.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === PP.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(PP),
        RP = "yahoo" != JP ? "q" : "p",
        AP = {};
      if (!YR(JP)) {
        AP.$search_engine = JP;
        const PP = uJ ? Kl(uJ.referrer, RP) : "";
        PP.length && (AP.ph_keyword = PP)
      }
      return AP
    }

    function ul() {
      return navigator.language || navigator.userLanguage
    }

    function Pw() {
      const PP = ul();
      return "string" == typeof PP ? PP.split("-")[0] : void 0
    }
    const Jw = "$direct";

    function Rw() {
      return (null == uJ ? void 0 : uJ.referrer) || Jw
    }

    function Aw(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const AP = PP ? [...Cl, ...JP || []] : [],
        fP = RP ? If(null == PR ? void 0 : PR.href) : null == PR ? void 0 : PR.href,
        sP = null == fP ? void 0 : fP.substring(0, 1e3);
      return {
        r: Rw().substring(0, 1e3),
        u: sP ? Bl(sP, AP, Ul) : void 0
      }
    }

    function fw(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var RP;
      const {
        r: AP,
        u: fP
      } = PP, sP = JP ? If(fP) : fP, SP = {
        $referrer: AP,
        $referring_domain: null == AP ? void 0 : AP == Jw ? Jw : null === (RP = dl(AP)) || void 0 === RP ? void 0 : RP.host
      };
      if (sP) {
        SP.$current_url = sP;
        const PP = dl(sP);
        SP.$host = null == PP ? void 0 : PP.host, SP.$pathname = null == PP ? void 0 : PP.pathname;
        const JP = Vl(sP);
        QS(SP, JP)
      }
      if (AP) {
        const PP = El(AP);
        QS(SP, PP)
      }
      return SP
    }

    function sw() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (AP) {
        return
      }
    }
    const Sw = {
        flags: IP,
        surveys: GJ
      },
      Gw = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      lw = PP => `${PP}_cookie_identity_change_pending`,
      ww = PP => {
        let JP = "",
          RP = 0;
        for (const AP of PP) {
          const PP = encodeURIComponent(JSON.stringify(AP).slice(1, -1)).length;
          if (RP + PP > 1e3) break;
          JP += AP, RP += PP
        }
        return JP
      },
      Iw = "main",
      gw = [vP, GP, lP, LP, gP, IP, jP, zP],
      jw = PP => -1 !== gw.indexOf(PP),
      vw = [mP, rP],
      yw = PP => -1 !== vw.indexOf(PP),
      zw = (PP, JP) => {
        try {
          return JSON.stringify(PP) === JSON.stringify(JP)
        } catch (sP) {
          return PP === JP
        }
      },
      pw = PP => {
        if (!PP) return {};
        const JP = JSON.parse(PP);
        return nR(JP) ? JP : {}
      },
      xw = (PP, JP) => {
        BS(PP, ((RP, AP) => {
          const fP = Nl(AP);
          fP && "event" !== fP.exposure || {}.hasOwnProperty.call(JP, AP) || delete PP[AP]
        }))
      };
    var Lw = class {
      constructor(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !PP.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = PP, this._ownsSplitStorage = RP, this.props = {}, this._campaign_params_url = void 0, this._name = (PP => {
            let JP = "";
            return PP.token && (JP = PP.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), PP.persistence_name ? "ph_" + PP.persistence_name : "ph_" + JP + "_posthog"
          })(PP), this._disabled = PP.disable_persistence || !!JP, this.Oz = this._buildStorage(PP), this._splitStorage = this._resolveSplitStorage(PP), this.load(AP), this._markLoadedCrossTabFeatureFlagChangesPending(), PP.debug && eS.info("Persistence loaded", PP.persistence, Lf({}, this.props)), this.update_config(PP, PP, JP), this.save(), bJ) {
          const PP = () => this.flush();
          ES(bJ, "beforeunload", PP, {
            capture: !1
          }), ES(bJ, "pagehide", PP, {
            capture: !1
          }), this._onStorage = PP => {
            if (this._splitStorageEligible && (!PP.storageArea || PP.storageArea === (null == bJ ? void 0 : bJ.localStorage)) && PP.key)
              if (PP.key !== this._name) {
                if (this._splitStorage) {
                  const JP = rl.find((JP => PP.key === this._groupEntryName(JP)));
                  JP && this._syncCrossTabFeatureFlagProperties(PP.key, JP)
                }
              } else this._syncCrossTabFeatureFlagProperties(PP.key, Iw)
          }, ES(bJ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(PP) {
        Object.entries(PP).forEach((PP => {
          let [JP, RP] = PP;
          const AP = this._pendingCrossTabFeatureFlagChanges.get(JP);
          if (!jw(JP) || !0 === AP) return;
          if (!0 === RP) return void this._setCrossTabFeatureFlagChangesPending(JP, !0);
          const fP = new Set(AP || []);
          RP.forEach((PP => fP.add(PP))), fP.size && this._setCrossTabFeatureFlagChangesPending(JP, fP)
        }))
      }
      onCrossTabFeatureFlagChange(PP) {
        return this._crossTabFeatureFlagHandlers.add(PP), () => this._crossTabFeatureFlagHandlers.delete(PP)
      }
      destroy() {
        this._onStorage && bJ && (bJ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(PP, JP) {
        let RP, AP, fP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (AP = vG._get(PP), YR(AP)) {
            const PP = this._slotWriteState(JP);
            return PP.storageValue = null, JP !== Iw && (PP.persisted = !1), !1
          }
          RP = pw(AP)
        } catch (PP) {
          return !1
        }
        const sP = JP === Iw ? RP : vG._parse(this._name);
        if (sP && this._hasCrossTabFeatureFlagIdentityMismatch(sP)) return !1;
        const SP = this._mergeCrossTabFeatureFlagProperties(RP, JP, fP);
        return JP === Iw && this._splitStorage && !zw(this._partitionProps().main, RP) || this._rememberCrossTabStorageFingerprint(RP, JP, !0, AP), SP
      }
      _hasCrossTabFeatureFlagIdentityMismatch(PP) {
        const JP = this.props[TP],
          RP = PP[TP];
        return !TR(JP) && !TR(RP) && JP !== RP
      }
      _rememberCrossTabStorageFingerprint(PP, JP, RP, AP) {
        const fP = this._slotWriteState(JP);
        fP.storageValue = AP, JP !== Iw && (fP.persisted = RP);
        try {
          fP.fingerprint = this._entryFingerprint(PP, JP)
        } catch (PP) {
          fP.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(PP, JP, RP) {
        let AP = !1;
        return gw.forEach((RP => {
          var fP;
          const sP = null === (fP = Nl(RP)) || void 0 === fP ? void 0 : fP.storageGroup;
          if (JP === Iw && this._splitStorage && sP || JP !== Iw && sP !== JP) return;
          const SP = RP in PP,
            GP = this._mergePendingCrossTabFeatureFlagChanges(RP, SP ? PP[RP] : void 0),
            lP = this._pendingCrossTabFeatureFlagChanges.has(RP) ? RP in this.props : SP;
          lP === RP in this.props && zw(GP, this.props[RP]) || (lP ? this._setProp(RP, GP, !1) : this._deleteProp(RP, !1), AP = !0)
        })), AP && RP && this._crossTabFeatureFlagHandlers.forEach((PP => PP())), AP
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const PP = vG._get(this._name),
            JP = this._slotWriteState(Iw);
          let RP, AP = !1,
            fP = !1;
          if (PP !== JP.storageValue)
            if (YR(PP)) JP.storageValue = null;
            else {
              if (RP = pw(PP), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(RP), this._crossTabFeatureFlagIdentityMismatch) return !1;
              fP = this._mergeCrossTabFeatureFlagProperties(RP, Iw, !1), !this._splitStorage || zw(this._partitionProps().main, RP) ? this._rememberCrossTabStorageFingerprint(RP, Iw, !0, PP) : JP.storageValue = PP, AP = !0
            } return this._splitStorage && rl.forEach((PP => {
            const JP = vG._get(this._groupEntryName(PP)),
              sP = this._slotWriteState(PP),
              SP = RP || {},
              GP = AP && gw.some((JP => {
                var RP;
                return (null === (RP = Nl(JP)) || void 0 === RP ? void 0 : RP.storageGroup) === PP && JP in SP
              }));
            if (JP === sP.storageValue && !GP) return;
            if (YR(JP)) return sP.storageValue = null, sP.persisted = !1, void(GP && (fP = this._mergeCrossTabFeatureFlagProperties(SP, PP, !1) || fP));
            const lP = pw(JP);
            fP = this._mergeCrossTabFeatureFlagProperties(lP, PP, !1) || fP, this._rememberCrossTabStorageFingerprint(lP, PP, !0, JP)
          })), fP
        } catch (AP) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(PP, JP) {
        this._pendingCrossTabFeatureFlagChanges.set(PP, JP);
        const RP = Nl(PP);
        (null == RP ? void 0 : RP.volatile) || (this._slotWriteState((this._splitStorage ? null == RP ? void 0 : RP.storageGroup : void 0) || Iw).fingerprint = void 0, this._markGroupDirty(PP))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        gw.forEach((PP => this._pendingCrossTabFeatureFlagChanges.set(PP, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const PP = vG._get(this._name),
            JP = pw(PP);
          this._slotWriteState(Iw).storageValue = PP, gw.forEach((PP => {
            var RP;
            const AP = this._splitStorage ? null === (RP = Nl(PP)) || void 0 === RP ? void 0 : RP.storageGroup : void 0,
              fP = AP ? vG._get(this._groupEntryName(AP)) : null;
            if (AP) {
              const PP = this._slotWriteState(AP);
              PP.storageValue = fP, PP.persisted = !YR(fP)
            }
            const sP = AP && !YR(fP) ? pw(fP) : JP;
            PP in this.props ? this._markPendingCrossTabFeatureFlagChanges(PP, sP[PP], this.props[PP]) : PP in sP && this._setCrossTabFeatureFlagChangesPending(PP, !0)
          }))
        } catch (AP) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(PP, JP) {
        const RP = this._pendingCrossTabFeatureFlagChanges.get(PP);
        if (!RP) return JP;
        if (!0 === RP) return this.props[PP];
        if ("$active_feature_flags" === PP) {
          const AP = new Set(HR(JP) ? JP : []),
            fP = new Set(HR(this.props[PP]) ? this.props[PP] : []);
          return RP.forEach((PP => fP.has(PP) ? AP.add(PP) : AP.delete(PP))), Array.from(AP)
        }
        const AP = nR(JP) ? Lf({}, JP) : {},
          fP = nR(this.props[PP]) ? this.props[PP] : {};
        return RP.forEach((PP => {
          PP in fP ? AP[PP] = fP[PP] : delete AP[PP]
        })), AP
      }
      _markPendingCrossTabFeatureFlagChanges(PP, JP, RP) {
        if (!jw(PP)) return;
        const AP = this._pendingCrossTabFeatureFlagChanges.get(PP);
        if (!0 === AP) return;
        let fP = JP;
        if (this._splitStorageEligible) try {
          var sP;
          const JP = this._splitStorage ? null === (sP = Nl(PP)) || void 0 === sP ? void 0 : sP.storageGroup : void 0,
            RP = JP ? this._groupEntryName(JP) : this._name;
          fP = pw(vG._get(RP))[PP]
        } catch (PP) {}
        const SP = new Set(AP || []);
        if ("$active_feature_flags" === PP) {
          if (!TR(JP) && !HR(JP) || !TR(fP) && !HR(fP) || !HR(RP)) return void this._setCrossTabFeatureFlagChangesPending(PP, !0);
          const AP = new Set(JP || []),
            sP = new Set(fP || []),
            GP = new Set(RP);
          new Set([...AP, ...GP]).forEach((PP => {
            AP.has(PP) !== GP.has(PP) && SP.add(PP)
          })), SP.forEach((PP => {
            sP.has(PP) === GP.has(PP) && SP.delete(PP)
          }))
        } else {
          if (!nR(RP)) return void(zw(fP, RP) ? this._pendingCrossTabFeatureFlagChanges.delete(PP) : this._setCrossTabFeatureFlagChangesPending(PP, !0));
          {
            if (!TR(JP) && !nR(JP) || TR(JP) && DR(RP) && TR(fP)) return void this._setCrossTabFeatureFlagChangesPending(PP, !0);
            const AP = nR(JP) ? JP : {},
              sP = nR(fP) ? fP : {};
            new Set([...Object.keys(AP), ...Object.keys(RP)]).forEach((PP => {
              PP in AP == PP in RP && zw(AP[PP], RP[PP]) || SP.add(PP)
            })), SP.forEach((PP => {
              PP in sP == PP in RP && zw(sP[PP], RP[PP]) && SP.delete(PP)
            }))
          }
        }
        SP.size ? this._setCrossTabFeatureFlagChangesPending(PP, SP) : this._pendingCrossTabFeatureFlagChanges.delete(PP)
      }
      _saveDebounceMs() {
        var PP;
        const JP = null === (PP = this._config) || void 0 === PP ? void 0 : PP.persistence_save_debounce_ms;
        return WR(JP) && JP > 0 ? JP : 0
      }
      _rememberCurrentCookieProperties(PP) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (PP) try {
            const JP = HG(PP, this._config.cookie_persisted_properties || []),
              RP = nG(JP, this._config.cookie_persisted_properties || []),
              AP = JSON.stringify(JP) + "|" + JSON.stringify(RP),
              fP = gG._get(this._name) || void 0;
            fP && TG(this._name, fP) === AP && (this._lastSeenCookiePropertiesFingerprint = AP, this._lastSeenMainCookieValue = fP)
          } catch (PP) {} else try {
            const PP = gG._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = PP ? TG(this._name, PP) : void 0, this._lastSeenMainCookieValue = PP
          } catch (PP) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(PP) {
        let JP, RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !RP || this._cookieSyncSuppressed || !PP.cookieWinsOnConflict || "localstorage+cookie" !== PP.persistence.toLowerCase()) return !1;
        try {
          JP = gG._get(this._name) || void 0
        } catch (PP) {}
        if (!JP || JP === this._lastSeenMainCookieValue) return !1;
        const AP = TG(this._name, JP);
        let fP;
        try {
          fP = LG(JSON.parse(JP))
        } catch (PP) {
          return !1
        }
        if ((gG._get(this._name) || void 0) !== JP) return !1;
        this._lastSeenCookiePropertiesFingerprint = AP, this._lastSeenMainCookieValue = JP;
        const sP = DG(this._name, JP),
          SP = [...zG, ...sP.properties],
          jP = {};
        if (Object.keys(fP).forEach((PP => {
            const JP = fP[PP];
            (TR(JP) || YR(JP) || "" === JP || "$user_state" === PP && "anonymous" !== JP && "identified" !== JP) && (jP[PP] = !0, delete fP[PP])
          })), DR(fP)) return !1;
        const xP = "distinct_id" in fP || "anonymous" === fP.$user_state || "identified" === fP.$user_state,
          HP = this.props,
          ZP = HP[TP],
          nP = HP[LJ],
          DP = QS({}, HP);
        [...zG, ...PP.cookie_persisted_properties || []].forEach((PP => {
          if (-1 !== SP.indexOf(PP) && !(PP in fP) && !jP[PP] && (xP || "distinct_id" !== PP && "$user_state" !== PP)) {
            const JP = DP[PP];
            (sP.isValid || -1 === zG.indexOf(PP) || !1 !== JP && 0 !== JP) && delete DP[PP]
          }
        })), this.props = QS(DP, fP), gw.forEach((PP => {
          const JP = PP in this.props;
          PP in HP === JP && zw(HP[PP], this.props[PP]) || (JP ? this._markPendingCrossTabFeatureFlagChanges(PP, HP[PP], this.props[PP]) : this._setCrossTabFeatureFlagChangesPending(PP, !0))
        })), !xP || "$user_state" in fP || "$user_state" in this.props || this._setProp(LJ, dJ);
        const hP = this.props[TP],
          aP = this.props[LJ];
        return !xP || hP === ZP && aP === nP || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, iG._set(lw(this._name), !0), this._deleteProp(zP), this._deleteProp(GP), this._deleteProp(vP), this._deleteProp(lP), this._deleteProp(LP), this._deleteProp(gP), this._deleteProp(IP), this._deleteProp(wP), this._deleteProp(pP), "anonymous" !== aP || "identified" !== nP && "anonymous" !== fP.$user_state && (TR(ZP) || hP === ZP) || (xw(this.props, fP), this._deleteProp(yP)), "identified" === aP ? this.props.$user_id = hP : delete this.props.$user_id, this._deleteProp(YP)), !0
      }
      consumeCookieIdentityChange() {
        const PP = lw(this._name),
          JP = this._cookieIdentityChangePending || !!iG._get(PP);
        return this._cookieIdentityChangePending = !1, JP && iG._remove(PP), JP
      }
      _beginCookieSyncSuppression() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !PP || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (TR(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Iw], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          PP ? this._publishSuppressedCookieSnapshot() : TR(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(PP) {
        -1 === Gw.indexOf(PP.persistence.toLowerCase()) && (eS.critical("Unknown persistence type " + PP.persistence + "; falling back to localStorage+cookie"), PP.persistence = "localStorage+cookie");
        const JP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const AP = [...zG, ...PP];
          return Lf(Lf({}, vG), {}, {
            _parse(PP) {
              try {
                let sP, SP = {};
                try {
                  sP = gG._get(PP) || void 0, SP = sP ? LG(JSON.parse(sP)) : {}
                } catch (PP) {}
                const GP = JSON.parse(vG._get(PP) || "{}");
                let lP;
                if (JP) {
                  const JP = DG(PP, sP),
                    RP = [...zG, ...JP.properties],
                    wP = {};
                  Object.keys(SP).forEach((PP => {
                    const JP = SP[PP];
                    YR(JP) || "" === JP || "$user_state" === PP && "anonymous" !== JP && "identified" !== JP || (wP[PP] = JP)
                  }));
                  const IP = "distinct_id" in wP || "anonymous" === wP.$user_state || "identified" === wP.$user_state;
                  if (Object.keys(wP).length > 0) {
                    var fP;
                    const PP = GP[TP],
                      sP = null !== (fP = GP.$user_state) && void 0 !== fP ? fP : dJ;
                    AP.forEach((PP => {
                      if (-1 !== RP.indexOf(PP) && !(PP in SP) && (IP || "distinct_id" !== PP && "$user_state" !== PP)) {
                        const RP = GP[PP];
                        (JP.isValid || -1 === zG.indexOf(PP) || !1 !== RP && 0 !== RP) && delete GP[PP]
                      }
                    })), !IP || "$user_state" in SP || "$user_state" in GP || (GP[LJ] = dJ), !IP || ("distinct_id" in wP ? wP[TP] : GP[TP]) === PP && ("$user_state" in wP ? wP[LJ] : GP[LJ]) === sP || (yG.forEach((PP => delete GP[PP])), "identified" === wP.$user_state && "distinct_id" in wP ? GP.$user_id = wP[TP] : delete GP.$user_id, "identified" !== wP.$user_state && (delete GP[sJ], delete GP[yP]), delete GP.__alias)
                  }
                  lP = QS(GP, wP)
                } else lP = QS(SP, GP);
                return RP() || vG._set(PP, lP), lP
              } catch (PP) {}
              return null
            },
            _set(RP, AP, fP, sP, SP, GP) {
              const lP = vG._set(RP, AP, void 0, void 0, GP);
              try {
                const wP = HG(AP, PP);
                if (Object.keys(wP).length) {
                  if (JP) {
                    const JP = pG(RP),
                      IP = nG(wP, PP);
                    if (gG._set(JP, IP, fP, sP, SP, GP), gG._get(JP) !== JSON.stringify(IP)) {
                      gG._remove(JP, sP);
                      const PP = HG(AP);
                      return gG._set(RP, PP, fP, sP, SP, GP), lP
                    }
                  }
                  gG._set(RP, wP, fP, sP, SP, GP)
                }
              } catch (PP) {
                vG._error(PP)
              }
              return lP
            },
            _remove(PP, JP) {
              try {
                null == bJ || bJ.localStorage.removeItem(PP), gG._remove(PP, JP), gG._remove(pG(PP), JP)
              } catch (PP) {
                vG._error(PP)
              }
            }
          })
        }(PP.cookie_persisted_properties || [], PP.cookieWinsOnConflict, (() => !!this._disabled));
        let RP, AP = !1,
          fP = !1;
        const sP = PP.persistence.toLowerCase();
        return "localstorage" === sP && vG._is_supported() ? (RP = vG, fP = !0) : "localstorage+cookie" === sP && JP._is_supported() ? (RP = JP, fP = !0, AP = !0) : "sessionstorage" === sP && iG._is_supported() ? RP = iG : "memory" === sP ? RP = aG : "cookie" === sP && gG._is_supported() ? (RP = gG, AP = !0) : JP._is_supported() ? (RP = JP, fP = !0, AP = !0) : gG._is_supported() ? (RP = gG, AP = !0) : RP = aG, this._splitStorageEligible = fP, this._storesIdentityInCookie = AP, RP
      }
      _groupEntryName(PP) {
        return `${this._name}__${PP}`
      }
      _resolveSplitStorage(PP) {
        return this._splitStorageEligible && !!PP.split_storage
      }
      properties() {
        const PP = {};
        return BS(this.props, ((JP, RP) => {
          const AP = Nl(RP);
          if (!AP || "event" === AP.exposure) {
            var fP;
            if (null == AP || null === (fP = AP.shouldSkipFromEventProperties) || void 0 === fP ? void 0 : fP.call(AP, JP)) return;
            PP[RP] = JP
          }
        })), PP
      }
      load() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !PP) return;
        const JP = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          RP = JP ? vG._parse(this._name) : null;
        let AP = {};
        if (JP) try {
          AP = LG(gG._parse(this._name)), BS(AP, ((PP, JP) => {
            (TR(PP) || YR(PP) || "" === PP) && delete AP[JP]
          }))
        } catch (PP) {}
        const fP = this.Oz._parse(this._name);
        if (fP && (this.props = QS({}, fP)), this._splitStorage && this._loadGroupEntries(), JP && fP) {
          var sP, SP;
          const PP = null == RP ? void 0 : RP[TP],
            JP = null !== (sP = null == RP ? void 0 : RP.$user_state) && void 0 !== sP ? sP : dJ,
            GP = fP[TP],
            lP = null !== (SP = fP.$user_state) && void 0 !== SP ? SP : dJ;
          if (GP !== PP || lP !== JP) {
            this._cookieIdentityChangePending = !0, this._disabled || iG._set(lw(this._name), !0);
            const RP = QS({}, this.props);
            yG.forEach((PP => delete RP[PP])), "anonymous" !== lP || "identified" !== JP && "anonymous" !== AP.$user_state && (TR(PP) || GP === PP) || (xw(RP, AP), delete RP[yP]), this.props = RP;
            const fP = new Set;
            yG.forEach((PP => {
              var JP;
              const RP = null === (JP = Nl(PP)) || void 0 === JP ? void 0 : JP.storageGroup;
              RP && fP.add(RP)
            })), fP.forEach((PP => {
              if (this._disabled) return;
              const JP = {};
              BS(this.props, ((RP, AP) => {
                var fP;
                (null === (fP = Nl(AP)) || void 0 === fP ? void 0 : fP.storageGroup) === PP && (JP[AP] = RP)
              })), DR(JP) ? (vG._remove(this._groupEntryName(PP)), this._slotState[PP] = {}) : vG._set(this._groupEntryName(PP), JP) && (this._slotState[PP] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(JP, PP)
              })
            }))
          }
        }
        iG._get(lw(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const PP of rl) {
          const JP = vG._parse(this._groupEntryName(PP));
          if (JP && !DR(JP)) {
            const RP = this._slotWriteState(PP);
            RP.persisted = !0, this._mainCarriesGroupKey(PP) || (RP.fingerprint = this._entryFingerprint(JP, PP)), this._groupEntryIsStale(PP, JP) || QS(this.props, JP)
          }
        }
      }
      _mainCarriesGroupKey(PP) {
        return Object.keys(this.props).some((JP => {
          var RP;
          return (null === (RP = Nl(JP)) || void 0 === RP ? void 0 : RP.storageGroup) === PP
        }))
      }
      _groupEntryIsStale(PP, JP) {
        const RP = Sw[PP];
        if (!RP) return !1;
        const AP = JP[RP],
          fP = this.props[RP];
        return WR(AP) && WR(fP) && fP > AP
      }
      refreshKey(PP) {
        var JP;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(PP)) return;
        const RP = this._splitStorage ? null === (JP = Nl(PP)) || void 0 === JP ? void 0 : JP.storageGroup : void 0,
          AP = RP ? vG._parse(this._groupEntryName(RP)) : this.Oz._parse(this._name);
        if (AP && PP in AP) this._setProp(PP, AP[PP], !1);
        else {
          if (RP) {
            const JP = this.Oz._parse(this._name);
            if (JP && PP in JP) return void this._setProp(PP, JP[PP], !1)
          }
          this._deleteProp(PP, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const PP = this._saveDebounceMs();
        PP > 0 ? TR(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), PP)) : this._writeNow()
      }
      flush() {
        TR(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !PP) return;
        PP || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || vw.forEach((PP => this.refreshKey(PP))));
        const JP = !PP && !this._storageMigrationInProgress;
        JP || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const RP = !!JP && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && eS.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(RP && this._crossTabFeatureFlagHandlers.forEach((PP => PP())));
        const AP = this._writeEntry(this.Oz, this._name, this.props, Iw);
        "written" === AP && this._rememberCurrentCookieProperties(this.props), "failed" !== AP && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), RP && this._crossTabFeatureFlagHandlers.forEach((PP => PP()))
      }
      _writeNowSplit() {
        const {
          main: PP,
          groups: JP
        } = this._partitionProps(), RP = this._writeEntry(this.Oz, this._name, PP, Iw);
        "written" === RP && this._rememberCurrentCookieProperties(PP), "failed" !== RP && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), gw.forEach((PP => {
          var JP;
          (null === (JP = Nl(PP)) || void 0 === JP ? void 0 : JP.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(PP)
        })));
        for (const fP of rl) {
          var AP;
          const PP = JP[fP];
          if (DR(PP) && !(null === (AP = this._slotState[fP]) || void 0 === AP ? void 0 : AP.persisted)) {
            gw.forEach((PP => {
              var JP;
              (null === (JP = Nl(PP)) || void 0 === JP ? void 0 : JP.storageGroup) === fP && this._pendingCrossTabFeatureFlagChanges.delete(PP)
            }));
            continue
          }
          const RP = this._writeEntry(vG, this._groupEntryName(fP), PP, fP);
          "failed" !== RP && gw.forEach((PP => {
            const JP = Nl(PP);
            (null == JP ? void 0 : JP.storageGroup) !== fP || "written" !== RP && JP.volatile || this._pendingCrossTabFeatureFlagChanges.delete(PP)
          }))
        }
      }
      _partitionProps() {
        const PP = {},
          JP = {
            flags: {},
            surveys: {}
          };
        return BS(this.props, ((RP, AP) => {
          var fP;
          const sP = null === (fP = Nl(AP)) || void 0 === fP ? void 0 : fP.storageGroup;
          sP ? JP[sP][AP] = RP : PP[AP] = RP
        })), {
          main: PP,
          groups: JP
        }
      }
      _entryFingerprint(PP, JP) {
        if (JP === Iw) return JSON.stringify(PP) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const RP = {};
        return BS(PP, ((PP, JP) => {
          var AP;
          RP[JP] = (null === (AP = Nl(JP)) || void 0 === AP ? void 0 : AP.volatile) ? "__volatile__" : PP
        })), JSON.stringify(RP)
      }
      _writeEntry(PP, JP, RP, AP) {
        const fP = this._slotWriteState(AP);
        if (AP !== Iw && !fP.Ey && !TR(fP.fingerprint)) return "skipped";
        let sP;
        try {
          if (sP = this._entryFingerprint(RP, AP), sP === fP.fingerprint) return fP.Ey = !1, "skipped"
        } catch (PP) {
          sP = void 0
        }
        return PP._set(JP, RP, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (fP.Ey = !1, AP !== Iw && (fP.persisted = !0), TR(sP) || (fP.fingerprint = sP), this._splitStorageEligible && (fP.storageValue = vG._get(JP)), "written") : (this._config.debug && eS.warn(`failed to persist storage entry "${JP}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: PP = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), TR(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Oz._remove(this._name, !1), this.Oz._remove(this._name, !0), !PP && this._ownsSplitStorage)
          for (const JP of rl) vG._remove(this._groupEntryName(JP));
        PP ? delete this._slotState[Iw] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(PP, JP, RP) {
        if (nR(PP)) {
          this.syncCookieProperties(), TR(JP) && (JP = "None"), this._expire_days = TR(RP) ? this._default_expiry : RP;
          let AP = !1;
          if (BS(PP, ((PP, RP) => {
              this.props.hasOwnProperty(RP) && this.props[RP] !== JP || (this._setProp(RP, PP), AP = !0)
            })), AP) return this.save(), !0
        }
        return !1
      }
      register(PP, JP) {
        if (nR(PP)) {
          this.syncCookieProperties(), this._expire_days = TR(JP) ? this._default_expiry : JP;
          let RP = !1;
          if (BS(PP, ((JP, AP) => {
              PP.hasOwnProperty(AP) && (this.props[AP] !== JP || nR(JP) || HR(JP)) && (this._setProp(AP, JP), RP = !0)
            })), RP) return this.save(), !0
        }
        return !1
      }
      unregister(PP) {
        this.syncCookieProperties();
        const JP = "string" == typeof PP ? [PP] : PP;
        let RP = !1;
        for (const AP of JP) AP in this.props && (this._deleteProp(AP), RP = !0);
        RP && this.save()
      }
      update_campaign_params() {
        const PP = null == uJ ? void 0 : uJ.URL;
        if (PP === this._campaign_params_url) return;
        const JP = bl(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          RP = !DR(US(JP));
        return RP && this.register(JP), this._campaign_params_url = PP, RP ? JP : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const PP = null == uJ ? void 0 : uJ.referrer;
          return PP ? El(PP) : {}
        }())
      }
      update_referrer_info() {
        var PP;
        this.register_once({
          $referrer: Rw(),
          $referring_domain: (null == uJ ? void 0 : uJ.referrer) && (null === (PP = dl(uJ.referrer)) || void 0 === PP ? void 0 : PP.host) || Jw
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const PP = Aw(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [TJ]: this._storesIdentityInCookie ? {
            r: ww(PP.r),
            u: PP.u ? ww(PP.u) : void 0
          } : PP
        }, void 0)
      }
      get_initial_props() {
        const PP = {};
        BS([DJ, nJ], (JP => {
          const RP = this.props[JP];
          RP && BS(RP, (function(JP, RP) {
            PP["$initial_" + yR(RP)] = JP
          }))
        }));
        const JP = this.props[TJ];
        if (JP) {
          const RP = function(PP) {
            const JP = fw(PP, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              RP = {};
            return BS(JP, (function(PP, JP) {
              RP[`$initial_${yR(JP)}`] = PP
            })), RP
          }(JP, this._config.disable_capture_url_hashes);
          QS(PP, RP)
        }
        return PP
      }
      safe_merge(PP) {
        return BS(this.props, (function(JP, RP) {
          RP in PP || (PP[RP] = JP)
        })), PP
      }
      update_config(PP, JP, RP) {
        const AP = PP.persistence !== JP.persistence,
          fP = !((PP, JP) => {
            if (PP.length !== JP.length) return !1;
            const RP = [...PP].sort(),
              AP = [...JP].sort();
            return RP.every(((PP, JP) => PP === AP[JP]))
          })(PP.cookie_persisted_properties || [], JP.cookie_persisted_properties || []),
          sP = AP || fP,
          SP = PP.cookieWinsOnConflict !== JP.cookieWinsOnConflict,
          GP = PP.disable_persistence || !!RP,
          lP = !!this._disabled && !GP;
        GP || this._syncCookieProperties(JP, lP), this._config = PP, !GP && (AP || fP || SP) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Lf(Lf({}, PP), {}, {
          cookie_persisted_properties: JP.cookie_persisted_properties
        }), lP));
        const wP = sP || SP ? this._buildStorage(PP) : this.Oz;
        this._truncateExistingPersonInfoForCookie();
        const IP = this._resolveSplitStorage(PP),
          gP = sP || IP !== this._splitStorage,
          jP = !GP && (gP || PP.cross_subdomain_cookie !== this._cross_subdomain || PP.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(lP);
        this._storageMigrationInProgress = gP;
        try {
          if (this._default_expiry = this._expire_days = PP.cookie_expiration, this.set_disabled(GP), this.set_cross_subdomain(PP.cross_subdomain_cookie), this.set_secure(PP.secure_cookie), gP) {
            const PP = this.props;
            this.clear(), this.Oz = wP, this._splitStorage = IP, this.props = PP, this.save()
          } else SP && (this.Oz = wP, GP || (delete this._slotState[Iw], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, jP && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const PP = this.props[TJ];
        if (!this._storesIdentityInCookie || !nR(PP) || "string" != typeof PP.r) return;
        const JP = ww(PP.r),
          RP = "string" == typeof PP.u ? ww(PP.u) : PP.u;
        JP === PP.r && RP === PP.u || this._setProp(TJ, Lf(Lf({}, PP), {}, {
          r: JP,
          u: RP
        }))
      }
      set_disabled(PP) {
        this._disabled = PP, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(PP) {
        PP !== this._cross_subdomain && (this._cross_subdomain = PP, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(PP) {
        PP !== this._secure && (this._secure = PP, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(PP, JP) {
        const RP = this.props.__timers || {};
        RP[PP] = JP, this._setProp(XP, RP), this.save()
      }
      remove_event_timer(PP) {
        const JP = this.props.__timers || {},
          RP = JP[PP];
        return TR(RP) || (delete JP[PP], this._setProp(XP, JP), this.save()), RP
      }
      get_property(PP) {
        return this.props[PP]
      }
      set_property(PP, JP) {
        this._setProp(PP, JP), this.save()
      }
      _setProp(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var AP;
        const fP = this.props[PP];
        this.props[PP] = JP, RP && ("distinct_id" !== PP && "$user_state" !== PP || fP === JP || (this._localIdentityChangePending = !0), yw(PP) && !zw(fP, JP) && this._metaIdentifierChangePending.add(PP), this._markPendingCrossTabFeatureFlagChanges(PP, fP, JP), (null === (AP = Nl(PP)) || void 0 === AP ? void 0 : AP.volatile) || this._markGroupDirty(PP))
      }
      _deleteProp(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[PP], JP && (jw(PP) && this._setCrossTabFeatureFlagChangesPending(PP, !0), yw(PP) && this._metaIdentifierChangePending.add(PP), this._markGroupDirty(PP))
      }
      _markGroupDirty(PP) {
        var JP;
        const RP = null === (JP = Nl(PP)) || void 0 === JP ? void 0 : JP.storageGroup;
        RP && (this._slotWriteState(RP).Ey = !0)
      }
      _slotWriteState(PP) {
        return this._slotState[PP] || (this._slotState[PP] = {})
      }
    };
    const Hw = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Zw = "events",
      nw = "cancelEvents",
      Dw = "popover",
      Tw = "api",
      hw = "widget",
      aw = "survey shown",
      Yw = "survey dismissed",
      iw = "survey sent",
      Ww = "$survey_id",
      mw = "$survey_iteration",
      Ow = "$survey_last_seen_date",
      rw = "popover",
      Xw = "inline";

    function ow(PP) {
      let JP = !0;
      return {
        dispose() {
          if (JP) {
            JP = !1;
            const RP = PP();
            RP && ZR(RP.then) && RP.then(void 0, (() => {}))
          }
        }
      }
    }
    const Nw = "product tour shown",
      Fw = "$product_tour_last_seen_date",
      kw = "$product_tour_type",
      qw = dS("[RateLimiter]");
    var ew = class {
      constructor(PP) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = PP => {
          const JP = PP.text;
          if (JP && JP.length) try {
            (JSON.parse(JP).quota_limited || []).forEach((PP => {
              qw.info(`${PP||"events"} is quota limited.`), this.serverLimits[PP] = (new Date).getTime() + 6e4
            }))
          } catch (PP) {
            return void qw.warn(`could not rate limit - continuing. Error: "${null==PP?void 0:PP.message}"`, {
              text: JP
            })
          }
        }, this.instance = PP, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var PP;
        return (null === (PP = this.instance.config.rate_limiting) || void 0 === PP ? void 0 : PP.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var PP;
        return Math.max((null === (PP = this.instance.config.rate_limiting) || void 0 === PP ? void 0 : PP.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var JP, RP, AP;
        const {
          captureEventsBurstLimit: fP,
          captureEventsPerSecond: sP
        } = this, SP = (new Date).getTime(), GP = null !== (JP = null === (RP = this.instance.persistence) || void 0 === RP ? void 0 : RP.get_property("$capture_rate_limit")) && void 0 !== JP ? JP : {
          tokens: fP,
          last: SP
        };
        GP.tokens += (SP - GP.last) / 1e3 * sP, GP.last = SP, GP.tokens > fP && (GP.tokens = fP);
        const lP = 1 > GP.tokens;
        if (lP || PP || (GP.tokens = Math.max(0, GP.tokens - 1)), lP && !PP) {
          const PP = (WR(GP.dropped) ? GP.dropped : 0) + 1;
          GP.dropped = PP, !this.lastEventRateLimited && this._captureWarning(PP) && (GP.dropped = 0)
        }
        return this.lastEventRateLimited = lP, null === (AP = this.instance.persistence) || void 0 === AP || AP.set_property("$capture_rate_limit", GP), {
          isRateLimited: lP,
          remainingTokens: GP.tokens
        }
      }
      _isPropertyAllowed(PP) {
        const JP = this.instance.config.property_denylist;
        return !HR(JP) || !JP.includes(PP)
      }
      _triggeringPage() {
        var PP;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == PR ? void 0 : PR.pathname)) return `${null!==(PP=PR.origin)&&void 0!==PP?PP:""}${PR.pathname}`
      }
      _captureWarning(PP) {
        var JP, RP;
        const {
          captureEventsBurstLimit: AP,
          captureEventsPerSecond: fP
        } = this, sP = this._triggeringPage(), SP = this._isPropertyAllowed("$session_id") ? null === (JP = (RP = this.instance).get_session_id) || void 0 === JP ? void 0 : JP.call(RP) : void 0, GP = [`${PP} event(s) dropped since the last warning`, sP ? `triggered on ${sP}` : void 0, SP ? `session ${SP}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${GP}. Config is set to ${fP} events per second and ${AP} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(PP) {
        const JP = this.serverLimits[PP || "events"] || !1;
        return !1 !== JP && (new Date).getTime() < JP
      }
    };
    const dw = dS("[RemoteConfig]");
    var Kw = class {
      constructor(PP) {
        this._instance = PP
      }
      get remoteConfig() {
        var PP;
        return null === (PP = GR._POSTHOG_REMOTE_CONFIG) || void 0 === PP || null === (PP = PP[this._instance.config.token]) || void 0 === PP ? void 0 : PP.config
      }
      _loadRemoteConfigJs(PP) {
        var JP, RP, AP;
        (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.loadExternalDependency) ? null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, "remote-config", (() => PP(this.remoteConfig))): PP()
      }
      _loadRemoteConfigJSON(PP) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: PP
        })
      }
      load() {
        try {
          if (this.remoteConfig) return dw.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void dw.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((PP => {
            if (!PP) return dw.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((PP => {
              this._onRemoteConfig(PP.json, PP)
            }));
            this._onRemoteConfig(PP)
          }))
        } catch (AP) {
          dw.error("Error loading remote config", AP), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(PP, JP) {
        !PP && JP && (0 === JP.statusCode ? JP.error || dw.warn("Failed to fetch remote config from PostHog.") : dw.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(PP ? {
            ok: !0,
            config: PP
          } : {
            ok: !1
          })
        } catch (PP) {
          dw.error("Error applying remote config", PP)
        }
        if (!1 !== (null == PP ? void 0 : PP.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var RP;
          null === (RP = this._instance.featureFlags) || void 0 === RP || RP.ensureFlagsLoaded()
        } catch (PP) {
          dw.error("Error loading feature flags", PP)
        }
      }
    };
    var Bw = Uint8Array,
      Qw = Uint16Array,
      Cw = Uint32Array,
      Mw = new Bw([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Uw = new Bw([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      tw = new Bw([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      bw = function(PP, JP) {
        for (var RP = new Qw(31), AP = 0; 31 > AP; ++AP) RP[AP] = JP += 1 << PP[AP - 1];
        var fP = new Cw(RP[30]);
        for (AP = 1; 30 > AP; ++AP)
          for (var sP = RP[AP]; RP[AP + 1] > sP; ++sP) fP[sP] = sP - RP[AP] << 5 | AP;
        return [RP, fP]
      },
      Vw = bw(Mw, 2),
      Ew = Vw[1];
    Vw[0][28] = 258, Ew[258] = 28;
    for (var uw = bw(Uw, 0)[1], PI = new Qw(32768), JI = 0; 32768 > JI; ++JI) {
      var RI = (43690 & JI) >>> 1 | (21845 & JI) << 1;
      PI[JI] = ((65280 & (RI = (61680 & (RI = (52428 & RI) >>> 2 | (13107 & RI) << 2)) >>> 4 | (3855 & RI) << 4)) >>> 8 | (255 & RI) << 8) >>> 1
    }
    var AI = function(PP, JP, RP) {
        for (var AP = PP.length, fP = 0, sP = new Qw(JP); AP > fP; ++fP) ++sP[PP[fP] - 1];
        var SP, GP = new Qw(JP);
        for (fP = 0; JP > fP; ++fP) GP[fP] = GP[fP - 1] + sP[fP - 1] << 1;
        if (RP) {
          SP = new Qw(1 << JP);
          var lP = 15 - JP;
          for (fP = 0; AP > fP; ++fP)
            if (PP[fP])
              for (var wP = fP << 4 | PP[fP], IP = JP - PP[fP], gP = GP[PP[fP] - 1]++ << IP, jP = gP | (1 << IP) - 1; jP >= gP; ++gP) SP[PI[gP] >>> lP] = wP
        } else
          for (SP = new Qw(AP), fP = 0; AP > fP; ++fP) SP[fP] = PI[GP[PP[fP] - 1]++] >>> 15 - PP[fP];
        return SP
      },
      fI = new Bw(288);
    for (JI = 0; 144 > JI; ++JI) fI[JI] = 8;
    for (JI = 144; 256 > JI; ++JI) fI[JI] = 9;
    for (JI = 256; 280 > JI; ++JI) fI[JI] = 7;
    for (JI = 280; 288 > JI; ++JI) fI[JI] = 8;
    var sI = new Bw(32);
    for (JI = 0; 32 > JI; ++JI) sI[JI] = 5;
    var SI = AI(fI, 9, 0),
      GI = AI(sI, 5, 0),
      lI = function(PP) {
        return (PP / 8 | 0) + (7 & PP && 1)
      },
      wI = function(PP, JP, RP) {
        (null == JP || 0 > JP) && (JP = 0), (null == RP || RP > PP.length) && (RP = PP.length);
        var AP = new(PP instanceof Qw ? Qw : PP instanceof Cw ? Cw : Bw)(RP - JP);
        return AP.set(PP.subarray(JP, RP)), AP
      },
      II = function(PP, JP, RP) {
        var AP = JP / 8 | 0;
        PP[AP] |= RP <<= 7 & JP, PP[AP + 1] |= RP >>> 8
      },
      gI = function(PP, JP, RP) {
        var AP = JP / 8 | 0;
        PP[AP] |= RP <<= 7 & JP, PP[AP + 1] |= RP >>> 8, PP[AP + 2] |= RP >>> 16
      },
      jI = function(PP, JP) {
        for (var RP = [], AP = 0; PP.length > AP; ++AP) PP[AP] && RP.push({
          s: AP,
          f: PP[AP]
        });
        var fP = RP.length,
          sP = RP.slice();
        if (!fP) return [new Bw(0), 0];
        if (1 == fP) {
          var SP = new Bw(RP[0].s + 1);
          return SP[RP[0].s] = 1, [SP, 1]
        }
        RP.sort((function(PP, JP) {
          return PP.f - JP.f
        })), RP.push({
          s: -1,
          f: 25001
        });
        var GP = RP[0],
          lP = RP[1],
          wP = 0,
          IP = 1,
          gP = 2;
        for (RP[0] = {
            s: -1,
            f: GP.f + lP.f,
            l: GP,
            r: lP
          }; IP != fP - 1;) GP = RP[RP[gP].f > RP[wP].f ? wP++ : gP++], lP = RP[wP != IP && RP[gP].f > RP[wP].f ? wP++ : gP++], RP[IP++] = {
          s: -1,
          f: GP.f + lP.f,
          l: GP,
          r: lP
        };
        var jP = sP[0].s;
        for (AP = 1; fP > AP; ++AP) sP[AP].s > jP && (jP = sP[AP].s);
        var vP = new Qw(jP + 1),
          yP = vI(RP[IP - 1], vP, 0);
        if (yP > JP) {
          AP = 0;
          var zP = 0,
            pP = yP - JP,
            xP = 1 << pP;
          for (sP.sort((function(PP, JP) {
              return vP[JP.s] - vP[PP.s] || PP.f - JP.f
            })); fP > AP; ++AP) {
            var LP = sP[AP].s;
            if (JP >= vP[LP]) break;
            zP += xP - (1 << yP - vP[LP]), vP[LP] = JP
          }
          for (zP >>>= pP; zP > 0;) {
            var HP = sP[AP].s;
            JP > vP[HP] ? zP -= 1 << JP - vP[HP]++ - 1 : ++AP
          }
          for (; AP >= 0 && zP; --AP) {
            var ZP = sP[AP].s;
            vP[ZP] == JP && (--vP[ZP], ++zP)
          }
          yP = JP
        }
        return [new Bw(vP), yP]
      },
      vI = function(PP, JP, RP) {
        return -1 == PP.s ? Math.max(vI(PP.l, JP, RP + 1), vI(PP.r, JP, RP + 1)) : JP[PP.s] = RP
      },
      yI = function(PP) {
        for (var JP = PP.length; JP && !PP[--JP];);
        for (var RP = new Qw(++JP), AP = 0, fP = PP[0], sP = 1, SP = function(PP) {
            RP[AP++] = PP
          }, GP = 1; JP >= GP; ++GP)
          if (PP[GP] == fP && GP != JP) ++sP;
          else {
            if (!fP && sP > 2) {
              for (; sP > 138; sP -= 138) SP(32754);
              sP > 2 && (SP(sP > 10 ? sP - 11 << 5 | 28690 : sP - 3 << 5 | 12305), sP = 0)
            } else if (sP > 3) {
              for (SP(fP), --sP; sP > 6; sP -= 6) SP(8304);
              sP > 2 && (SP(sP - 3 << 5 | 8208), sP = 0)
            }
            for (; sP--;) SP(fP);
            sP = 1, fP = PP[GP]
          } return [RP.subarray(0, AP), JP]
      },
      zI = function(PP, JP) {
        for (var RP = 0, AP = 0; JP.length > AP; ++AP) RP += PP[AP] * JP[AP];
        return RP
      },
      pI = function(PP, JP, RP) {
        var AP = RP.length,
          fP = lI(JP + 2);
        PP[fP] = 255 & AP, PP[fP + 1] = AP >>> 8, PP[fP + 2] = 255 ^ PP[fP], PP[fP + 3] = 255 ^ PP[fP + 1];
        for (var sP = 0; AP > sP; ++sP) PP[fP + sP + 4] = RP[sP];
        return 8 * (fP + 4 + AP)
      },
      xI = function(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        II(JP, IP++, RP), ++fP[256];
        for (var gP = jI(fP, 15), jP = gP[0], vP = gP[1], yP = jI(sP, 15), zP = yP[0], pP = yP[1], xP = yI(jP), LP = xP[0], HP = xP[1], ZP = yI(zP), nP = ZP[0], DP = ZP[1], TP = new Qw(19), hP = 0; LP.length > hP; ++hP) TP[31 & LP[hP]]++;
        for (hP = 0; nP.length > hP; ++hP) TP[31 & nP[hP]]++;
        for (var aP = jI(TP, 7), YP = aP[0], iP = aP[1], WP = 19; WP > 4 && !YP[tw[WP - 1]]; --WP);
        var mP, OP, rP, XP, oP = wP + 5 << 3,
          NP = zI(fP, fI) + zI(sP, sI) + SP,
          cP = zI(fP, jP) + zI(sP, zP) + SP + 14 + 3 * WP + zI(TP, YP) + (2 * TP[16] + 3 * TP[17] + 7 * TP[18]);
        if (NP >= oP && cP >= oP) return pI(JP, IP, PP.subarray(lP, lP + wP));
        if (II(JP, IP, 1 + (NP > cP)), IP += 2, NP > cP) {
          mP = AI(jP, vP, 0), OP = jP, rP = AI(zP, pP, 0), XP = zP;
          var FP = AI(YP, iP, 0);
          for (II(JP, IP, HP - 257), II(JP, IP + 5, DP - 1), II(JP, IP + 10, WP - 4), IP += 14, hP = 0; WP > hP; ++hP) II(JP, IP + 3 * hP, YP[tw[hP]]);
          IP += 3 * WP;
          for (var kP = [LP, nP], qP = 0; 2 > qP; ++qP) {
            var eP = kP[qP];
            for (hP = 0; eP.length > hP; ++hP) II(JP, IP, FP[dP = 31 & eP[hP]]), IP += YP[dP], dP > 15 && (II(JP, IP, eP[hP] >>> 5 & 127), IP += eP[hP] >>> 12)
          }
        } else mP = SI, OP = fI, rP = GI, XP = sI;
        for (hP = 0; GP > hP; ++hP)
          if (AP[hP] > 255) {
            var dP;
            gI(JP, IP, mP[257 + (dP = AP[hP] >>> 18 & 31)]), IP += OP[dP + 257], dP > 7 && (II(JP, IP, AP[hP] >>> 23 & 31), IP += Mw[dP]);
            var KP = 31 & AP[hP];
            gI(JP, IP, rP[KP]), IP += XP[KP], KP > 3 && (gI(JP, IP, AP[hP] >>> 5 & 8191), IP += Uw[KP])
          } else gI(JP, IP, mP[AP[hP]]), IP += OP[AP[hP]];
        return gI(JP, IP, mP[256]), IP + OP[256]
      },
      LI = new Cw([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      HI = (new Bw(0), function() {
        for (var PP = new Cw(256), JP = 0; 256 > JP; ++JP) {
          for (var RP = JP, AP = 9; --AP;) RP = (1 & RP && 3988292384) ^ RP >>> 1;
          PP[JP] = RP
        }
        return PP
      }()),
      ZI = function(PP, JP, RP) {
        for (; RP; ++JP) PP[JP] = RP, RP >>>= 8
      };
    const nI = !!RR || !!JR,
      DI = new WeakMap,
      TI = "text/plain";
    let hI = 0,
      aI = !1;
    const YI = (PP, JP) => {
        const [RP, AP] = PP.split("#"), [fP, sP] = RP.split("?");
        if (!sP) return PP;
        const SP = sP.split("&").filter((PP => PP.split("=")[0] !== JP)).join("&");
        return `${fP}${SP?`?${SP}`:""}${AP?`#${AP}`:""}`
      },
      iI = function(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var AP;
        const [fP, sP] = PP.split("?"), SP = Lf({}, JP), GP = null !== (AP = null == sP ? void 0 : sP.split("&").map((PP => {
          var JP;
          const [AP, fP] = PP.split("="), sP = RP && null !== (JP = SP[AP]) && void 0 !== JP ? JP : fP;
          return delete SP[AP], `${AP}=${sP}`
        }))) && void 0 !== AP ? AP : [], lP = function(PP) {
          let JP, RP, AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const fP = [];
          return BS(PP, (function(PP, AP) {
            TR(PP) || TR(AP) || "undefined" === AP || (JP = encodeURIComponent((PP => PP instanceof File)(PP) ? PP.name : PP.toString()), RP = encodeURIComponent(AP), fP[fP.length] = RP + "=" + JP)
          })), fP.join(AP)
        }(SP);
        return lP && GP.push(lP), GP.length > 0 ? `${fP}?${GP.join("&")}` : fP
      },
      WI = PP => {
        if (PP._encodedBody) return PP._encodedBody;
        const {
          data: JP,
          compression: RP
        } = PP;
        if (!JP) return;
        if (RP === Hw.GZipJS) {
          const PP = function(PP, JP) {
            void 0 === JP && (JP = {});
            var RP = function() {
                var PP = 4294967295;
                return {
                  p(JP) {
                    for (var RP = PP, AP = 0; JP.length > AP; ++AP) RP = HI[255 & RP ^ JP[AP]] ^ RP >>> 8;
                    PP = RP
                  },
                  d: () => 4294967295 ^ PP
                }
              }(),
              AP = PP.length;
            RP.p(PP);
            var fP, sP, SP, GP, lP = (GP = 10 + ((fP = JP).filename && fP.filename.length + 1 || 0), function(PP, JP, RP, AP, fP, sP) {
                var SP = PP.length,
                  GP = new Bw(AP + SP + 5 * (1 + Math.floor(SP / 7e3)) + 8),
                  lP = GP.subarray(AP, GP.length - 8),
                  wP = 0;
                if (!JP || 8 > SP)
                  for (var IP = 0; SP >= IP; IP += 65535) {
                    var gP = IP + 65535;
                    SP > gP ? wP = pI(lP, wP, PP.subarray(IP, gP)) : (lP[IP] = sP, wP = pI(lP, wP, PP.subarray(IP, SP)))
                  } else {
                    for (var jP = LI[JP - 1], vP = jP >>> 13, yP = 8191 & jP, zP = (1 << RP) - 1, pP = new Qw(32768), xP = new Qw(zP + 1), LP = Math.ceil(RP / 3), HP = 2 * LP, ZP = function(JP) {
                        return (PP[JP] ^ PP[JP + 1] << LP ^ PP[JP + 2] << HP) & zP
                      }, nP = new Cw(25e3), DP = new Qw(288), TP = new Qw(32), hP = 0, aP = 0, YP = (IP = 0, 0), iP = 0, WP = 0; SP > IP; ++IP) {
                      var mP = ZP(IP),
                        OP = 32767 & IP,
                        rP = xP[mP];
                      if (pP[OP] = rP, xP[mP] = OP, IP >= iP) {
                        var XP = SP - IP;
                        if ((hP > 7e3 || YP > 24576) && XP > 423) {
                          wP = xI(PP, lP, 0, nP, DP, TP, aP, YP, WP, IP - WP, wP), YP = hP = aP = 0, WP = IP;
                          for (var oP = 0; 286 > oP; ++oP) DP[oP] = 0;
                          for (oP = 0; 30 > oP; ++oP) TP[oP] = 0
                        }
                        var NP = 2,
                          cP = 0,
                          FP = yP,
                          kP = OP - rP & 32767;
                        if (XP > 2 && mP == ZP(IP - kP))
                          for (var qP = Math.min(vP, XP) - 1, eP = Math.min(32767, IP), dP = Math.min(258, XP); eP >= kP && --FP && OP != rP;) {
                            if (PP[IP + NP] == PP[IP + NP - kP]) {
                              for (var KP = 0; dP > KP && PP[IP + KP] == PP[IP + KP - kP]; ++KP);
                              if (KP > NP) {
                                if (NP = KP, cP = kP, KP > qP) break;
                                var BP = Math.min(kP, KP - 2),
                                  QP = 0;
                                for (oP = 0; BP > oP; ++oP) {
                                  var CP = IP - kP + oP + 32768 & 32767,
                                    MP = CP - pP[CP] + 32768 & 32767;
                                  MP > QP && (QP = MP, rP = CP)
                                }
                              }
                            }
                            kP += (OP = rP) - (rP = pP[OP]) + 32768 & 32767
                          }
                        if (cP) {
                          nP[YP++] = 268435456 | Ew[NP] << 18 | uw[cP];
                          var UP = 31 & Ew[NP],
                            tP = 31 & uw[cP];
                          aP += Mw[UP] + Uw[tP], ++DP[257 + UP], ++TP[tP], iP = IP + NP, ++hP
                        } else nP[YP++] = PP[IP], ++DP[PP[IP]]
                      }
                    }
                    wP = xI(PP, lP, sP, nP, DP, TP, aP, YP, WP, IP - WP, wP)
                  }
                return wI(GP, 0, AP + lI(wP) + 8)
              }(sP = PP, null == (SP = JP).level ? 6 : SP.level, null == SP.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(sP.length)))) : 12 + SP.mem, GP, 0, !0)),
              wP = lP.length;
            return function(PP, JP) {
              var RP = JP.filename;
              if (PP[0] = 31, PP[1] = 139, PP[2] = 8, PP[8] = 2 > JP.level ? 4 : 9 == JP.level ? 2 : 0, PP[9] = 3, 0 != JP.mtime && ZI(PP, 4, Math.floor(new Date(JP.mtime || Date.now()) / 1e3)), RP) {
                PP[3] = 8;
                for (var AP = 0; RP.length >= AP; ++AP) PP[AP + 10] = RP.charCodeAt(AP)
              }
            }(lP, JP), ZI(lP, wP - 8, RP.d()), ZI(lP, wP - 4, AP), lP
          }(function(PP) {
            var JP = PP.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(PP);
            for (var RP = new Bw(PP.length + (PP.length >>> 1)), AP = 0, fP = function(PP) {
                RP[AP++] = PP
              }, sP = 0; JP > sP; ++sP) {
              if (AP + 5 > RP.length) {
                var SP = new Bw(AP + 8 + (JP - sP << 1));
                SP.set(RP), RP = SP
              }
              var GP = PP.charCodeAt(sP);
              128 > GP ? fP(GP) : 2048 > GP ? (fP(192 | GP >>> 6), fP(128 | 63 & GP)) : GP > 55295 && 57344 > GP ? (fP(240 | (GP = 65536 + (1047552 & GP) | 1023 & PP.charCodeAt(++sP)) >>> 18), fP(128 | GP >>> 12 & 63), fP(128 | GP >>> 6 & 63), fP(128 | 63 & GP)) : (fP(224 | GP >>> 12), fP(128 | GP >>> 6 & 63), fP(128 | 63 & GP))
            }
            return wI(RP, 0, AP)
          }(el(JP)), {
            mtime: 0
          });
          return {
            contentType: TI,
            body: PP.buffer.slice(PP.byteOffset, PP.byteOffset + PP.byteLength),
            estimatedSize: PP.byteLength
          }
        }
        if (RP === Hw.Base64) {
          const PP = function(PP) {
              return PP ? btoa(encodeURIComponent(PP).replace(/%([0-9A-F]{2})/g, ((PP, JP) => String.fromCharCode(parseInt(JP, 16))))) : PP
            }(el(JP)),
            RP = (PP => "data=" + encodeURIComponent("string" == typeof PP ? PP : el(PP)))(PP);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: RP,
            estimatedSize: new Blob([RP]).size
          }
        }
        const AP = el(JP);
        return {
          contentType: "application/json",
          body: AP,
          estimatedSize: new Blob([AP]).size
        }
      },
      mI = PP => {
        const JP = () => "sendBeacon" === PP.transport ? {
          url: iI(PP.url, {
            compression: Hw.Base64
          }),
          encodedBody: WI(Lf(Lf({}, PP), {}, {
            compression: Hw.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: YI(PP.url, "compression"),
          encodedBody: WI(Lf(Lf({}, PP), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let RP;
        try {
          RP = WI(PP)
        } catch (RP) {
          if (Ds(PP.compression, Kl(PP.url, "compression"))) return eS.error("Failed to gzip request body, sending uncompressed payload", RP), JP();
          throw RP
        }
        return RP && Ds(PP.compression, Kl(PP.url, "compression")) && !((AP = RP.body) instanceof ArrayBuffer ? ns(new Uint8Array(AP)) : ArrayBuffer.isView(AP) && ns(new Uint8Array(AP.buffer, AP.byteOffset, AP.byteLength))) ? (aI = !0, JP()) : {
          url: PP.url,
          encodedBody: RP
        };
        var AP
      },
      OI = PP => {
        try {
          return mI(PP)
        } catch (sP) {
          var JP;
          return eS.error(sP), void(null === (JP = PP.callback) || void 0 === JP || JP.call(PP, {
            statusCode: 0,
            error: sP
          }))
        }
      },
      rI = function() {
        var PP = BR((function*(PP) {
          const JP = yield function(PP) {
            return Ws.apply(this, arguments)
          }(el(PP.data), sP.DEBUG, {
            rethrow: !0
          });
          if (!JP) return PP;
          const RP = yield JP.arrayBuffer();
          return Lf(Lf({}, PP), {}, {
            _encodedBody: {
              contentType: TI,
              body: RP,
              estimatedSize: RP.byteLength
            }
          })
        }));
        return function(JP) {
          return PP.apply(this, arguments)
        }
      }(),
      XI = /Failed to fetch|NetworkError|Load failed/i,
      oI = PP => "TypeError" === (null == PP ? void 0 : PP.name) && XI.test((null == PP ? void 0 : PP.message) || ""),
      NI = PP => {
        try {
          const JP = function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof PP || !PP) return;
            const RP = PP.trim(),
              AP = /^\d+\s*,/.test(RP) ? RP.slice(0, RP.indexOf(",")).trim() : RP;
            if (/^\d+$/.test(AP)) {
              const PP = 1e3 * Math.min(Number(AP), 300);
              return PP > 0 ? PP : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(AP)) return;
            const fP = /^\w{3} \w{3} /.test(AP) ? AP + " GMT" : AP,
              sP = Date.parse(fP) - JP;
            return Number.isFinite(sP) && sP > 0 ? Math.min(sP, sf) : void 0
          }(PP());
          return TR(JP) ? void 0 : Math.min(JP, 3e4)
        } catch (PP) {
          return
        }
      },
      cI = PP => {
        const JP = OI(PP);
        if (!JP) return;
        const RP = new RR;
        DI.set(RP, !0);
        const {
          url: AP,
          encodedBody: fP
        } = JP;
        RP.open(PP.method || "GET", AP, !0);
        const {
          contentType: sP,
          body: SP
        } = null != fP ? fP : {};
        BS(PP.headers, (function(PP, JP) {
          RP.setRequestHeader(JP, PP)
        })), sP && RP.setRequestHeader("Content-Type", sP), PP.timeout && (RP.timeout = PP.timeout), RP.onreadystatechange = () => {
          if (4 === RP.readyState) {
            var JP;
            const AP = {
              statusCode: RP.status,
              text: RP.responseText
            };
            if (200 === RP.status) try {
              AP.json = JSON.parse(RP.responseText)
            } catch (PP) {}
            null === (JP = PP.callback) || void 0 === JP || JP.call(PP, AP, NI((() => RP.getResponseHeader("Retry-After"))))
          }
        }, RP.send(SP)
      },
      FI = PP => {
        const JP = OI(PP);
        if (!JP) return;
        const {
          url: RP,
          encodedBody: AP
        } = JP, {
          contentType: fP,
          body: sP,
          estimatedSize: SP
        } = null != AP ? AP : {}, GP = new Headers;
        BS(PP.headers, (function(PP, JP) {
          GP.append(JP, PP)
        })), fP && GP.append("Content-Type", fP);
        let lP = null,
          wP = !1;
        if (AR) {
          const JP = new AR;
          lP = {
            signal: JP.signal,
            timeout: setTimeout((() => {
              wP = !0;
              try {
                JP.abort(wf("AbortError", "PostHog request timed out" + ((RP = PP.timeout) ? ` after ${RP}ms` : "")))
              } catch (PP) {
                gP(PP)
              }
              var RP
            }), PP.timeout)
          }
        }
        let IP = !1;
        const gP = JP => {
          var RP;
          IP || (IP = !0, wP && "AbortError" === (null == JP ? void 0 : JP.name) || oI(JP) ? eS.warn(JP) : eS.error(JP), null === (RP = PP.callback) || void 0 === RP || RP.call(PP, {
            statusCode: 0,
            error: JP
          }))
        };
        let jP = 0;
        const vP = () => {
          hI -= jP, jP = 0, lP && clearTimeout(lP.timeout)
        };
        try {
          const JP = Lf({
              method: (null == PP ? void 0 : PP.method) || "GET",
              headers: GP,
              referrerPolicy: "strict-origin",
              body: sP,
              signal: null == lP ? void 0 : lP.signal
            }, PP.fetchOptions),
            AP = null != SP ? SP : TR(sP) ? 0 : void 0;
          JP.keepalive = "POST" === JP.method && !PP._keepaliveDisabled && !1 !== JP.keepalive && JP.body === sP && !TR(AP) && AP >= 0 && 52428.8 > hI + AP, JP.keepalive && (jP = AP, hI += jP), JR(RP, JP).then((JP => JP.text().then((RP => {
            var AP;
            if (IP) return;
            const fP = {
              statusCode: JP.status,
              text: RP
            };
            if (200 === JP.status) try {
              fP.json = JSON.parse(RP)
            } catch (PP) {
              eS.error(PP)
            }
            IP = !0, vP(), null === (AP = PP.callback) || void 0 === AP || AP.call(PP, fP, NI((() => JP.headers.get("Retry-After"))))
          })))).catch((PP => {
            vP(), gP(PP)
          })).finally(vP)
        } catch (PP) {
          vP(), gP(PP)
        }
      },
      kI = PP => {
        try {
          var JP;
          const {
            url: RP,
            encodedBody: AP
          } = mI(PP), {
            contentType: fP,
            body: sP,
            estimatedSize: SP
          } = null != AP ? AP : {};
          if (!sP) return;
          const GP = sP instanceof Blob ? sP : new Blob([sP], {
            type: fP
          });
          if (EJ.sendBeacon(RP, GP)) return;
          const lP = HR(PP.data) ? PP.data : null === (JP = PP.data) || void 0 === JP ? void 0 : JP.batch;
          if (HR(lP) && lP.length > 1 && (null != SP ? SP : 0) > 16384) {
            const JP = Math.ceil(lP.length / 2),
              RP = JP => HR(PP.data) ? JP : Lf(Lf({}, PP.data), {}, {
                batch: JP
              });
            return kI(Lf(Lf({}, PP), {}, {
              data: RP(lP.slice(0, JP))
            })), void kI(Lf(Lf({}, PP), {}, {
              data: RP(lP.slice(JP))
            }))
          }
          eS.warn(`Beacon of ~${null!=SP?SP:0} bytes was rejected by the browser, falling back to ${JR?"fetch":"XHR"}`), JR ? FI(Lf(Lf({}, PP), {}, {
            _keepaliveDisabled: !0
          })) : cI(PP)
        } catch (PP) {
          eS.warn("Beacon send failed", PP)
        }
      },
      qI = (PP, JP, RP, AP) => {
        const fP = "query" === AP ? "POST" === JP ? "sent_at" : "_" : void 0;
        return iI(RP === Hw.GZipJS ? YI(PP, "compression") : PP, Lf(Lf({}, fP ? {
          [fP]: Date.now().toString()
        } : {}), RP === Hw.GZipJS ? {} : {
          compression: RP
        }))
      },
      eI = (() => {
        const PP = [];
        return JR && PP.push({
          transport: "fetch",
          method: FI
        }), RR && PP.push({
          transport: "XHR",
          method: cI
        }), (null == EJ ? void 0 : EJ.sendBeacon) && PP.push({
          transport: "sendBeacon",
          method: kI
        }), PP
      })();
    let dI = !nI && -1 === (null == sR ? void 0 : sR.indexOf("MSIE")) && -1 === (null == sR ? void 0 : sR.indexOf("Mozilla"));

    function KI(PP, JP, RP) {
      var AP, fP, sP;
      RP && (JP = Lf(Lf({}, JP), {}, {
        callback: PP => RP(PP)
      })), PP.__loaded ? dI ? PP.__request_queue.push(JP) : PP.rateLimiter.isServerRateLimited(JP.batchKey) ? JP.fireCallbackOnDrop && (null === (fP = JP.callback) || void 0 === fP || fP.call(JP, {
        statusCode: 429
      })) : (JP.transport = JP.transport || PP.config.api_transport, JP.headers = Lf(Lf({}, PP.config.request_headers), JP.headers), JP.compression = "best-available" === JP.compression ? null !== (AP = PP.compression) && void 0 !== AP ? AP : JP.compressionFallback : JP.compression, (TR(PP.config.disable_beacon) ? PP.config.__preview_disable_beacon : PP.config.disable_beacon) && (JP.disableTransport = ["sendBeacon"]), JP.fetchOptions = JP.fetchOptions || PP.config.fetch_options, ((PP, JP) => {
        var RP, AP, fP;
        const sP = Lf(Lf({}, PP), {}, {
          callback: null != JP ? JP : JP => {
            var RP;
            return null === (RP = PP.callback) || void 0 === RP ? void 0 : RP.call(PP, JP)
          }
        });
        sP.timeout = sP.timeout || 6e4;
        const SP = null !== (RP = sP.transport) && void 0 !== RP ? RP : "fetch";
        "sendBeacon" === SP && TR(sP.compression) && sP.data && (sP.compression = Hw.Base64), "POST" === sP.method && sP.data && ("capture-body" === sP.timestampMode ? sP.data = (PP => {
          var JP, RP;
          const AP = (HR(PP) ? PP : [PP]).map((PP => Lf(Lf({}, PP), PP.timestamp instanceof Date && !isNaN(PP.timestamp.getTime()) ? {
              timestamp: PP.timestamp.toISOString()
            } : {}))),
            fP = AP[0];
          return {
            api_key: null !== (JP = null == fP || null === (RP = fP.properties) || void 0 === RP ? void 0 : RP.token) && void 0 !== JP ? JP : null == fP ? void 0 : fP.token,
            batch: AP,
            sent_at: (new Date).toISOString()
          }
        })(sP.data) : "body" === sP.timestampMode && (sP.data = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return HR(PP) ? PP.map((PP => Lf(Lf({}, PP), {}, {
            sent_at: JP
          }))) : Lf(Lf({}, PP), {}, {
            sent_at: JP
          })
        }(sP.data))), sP.url = qI(sP.url, sP.method, sP.compression, sP.timestampMode);
        const GP = eI.filter((PP => !sP.disableTransport || !PP.transport || !sP.disableTransport.includes(PP.transport))),
          lP = null !== (AP = null === (fP = function(PP, JP) {
            for (let RP = 0; PP.length > RP; RP++)
              if (JP(PP[RP])) return PP[RP]
          }(GP, (PP => PP.transport === SP))) || void 0 === fP ? void 0 : fP.method) && void 0 !== AP ? AP : GP[0].method;
        if (!lP) throw new Error("No available transport method");
        const wP = PP => {
          try {
            lP(PP)
          } catch (PP) {
            var JP;
            oI(PP) ? eS.warn(PP) : eS.error(PP), null === (JP = sP.callback) || void 0 === JP || JP.call(sP, {
              statusCode: 0,
              error: PP
            })
          }
        };
        "sendBeacon" !== SP && !sP.preferSyncCompression && sP.data && sP.compression === Hw.GZipJS && fR && "undefined" != typeof Promise && !aI ? rI(sP).then((PP => {
          wP(PP)
        })).catch((JP => {
          if (Ts(JP)) return aI = !0, void wP(Lf(Lf({}, sP), {}, {
            compression: void 0,
            url: qI(PP.url, PP.method, void 0, PP.timestampMode)
          }));
          (PP => {
            if (!PP || "object" != typeof PP) return !1;
            const JP = "name" in PP ? String(PP.name) : "";
            return Ts(PP) || JP === Zs
          })(JP) && (aI = !0), wP(sP)
        })) : wP(sP)
      })(JP, ((AP, fP) => {
        var sP, SP, GP;
        PP.rateLimiter.checkForLimiting(AP), 400 > AP.statusCode || null === (sP = (SP = PP.config).on_request_error) || void 0 === sP || sP.call(SP, AP), RP ? RP(AP, fP) : null === (GP = JP.callback) || void 0 === GP || GP.call(JP, AP)
      }))) : JP.fireCallbackOnDrop && (null === (sP = JP.callback) || void 0 === sP || sP.call(JP, {
        statusCode: 0
      }))
    }
    var BI = class {
      constructor(PP, JP) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = UR((null == JP ? void 0 : JP.flush_interval_ms) || 3e3, 250, 5e3, eS.createLogger("flush interval"), 3e3), this._sendRequest = PP
      }
      enqueue(PP) {
        this._queue.push(PP), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const PP = this._queue.length > 0 ? this._formatQueue() : {},
          JP = Object.values(PP);
        [...JP.filter((PP => 0 === PP.url.indexOf("/e"))), ...JP.filter((PP => 0 !== PP.url.indexOf("/e")))].map((PP => {
          this._sendRequestSafely(Lf(Lf({}, PP), {}, {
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
          const PP = this._formatQueue();
          for (const JP in PP) this._sendRequestSafely(PP[JP])
        }
      }
      _sendRequestSafely(PP, JP) {
        try {
          this._sendRequest(PP, JP)
        } catch (PP) {
          eS.error(PP)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const PP = {},
          JP = {};
        BS(this._queue, (RP => {
          var AP;
          const fP = RP,
            sP = ((fP ? fP.batchKey : null) || fP.url) + (fP.batchGroup ? `:${fP.batchGroup}` : "");
          TR(PP[sP]) && (PP[sP] = Lf(Lf({}, fP), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), JP[sP] = []), null === (AP = PP[sP].data) || void 0 === AP || AP.push(fP.data), fP.callback && JP[sP].push(fP.callback)
        }));
        for (const RP in JP) {
          const AP = JP[RP];
          AP.length && (PP[RP].callback = PP => {
            for (const JP of AP) JP(PP)
          })
        }
        return this._queue = [], PP
      }
    };
    const QI = ["retriesPerformedSoFar"];
    var CI = class {
        constructor(PP) {
          this._instance = PP, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!TR(bJ) && "onLine" in bJ.navigator) {
            if (this._areWeOnline = bJ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, ES(bJ, "online", this._onlineListener), ES(bJ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(PP, JP) {
          let {
            retriesPerformedSoFar: RP
          } = PP, AP = ms(PP, QI);
          mR(RP) && (AP.url = iI(AP.url, {
            retry_count: RP
          })), KI(this._instance, JP ? Lf(Lf({}, AP), {}, {
            transport: JP
          }) : AP, ((PP, JP) => {
            var fP;
            if (200 !== PP.statusCode && (400 > PP.statusCode || PP.statusCode >= 500)) {
              if ((0 === PP.statusCode ? 3 : 10) > (null != RP ? RP : 0)) return void this._enqueue(Lf({
                retriesPerformedSoFar: RP
              }, AP), JP);
              0 === PP.statusCode && eS.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=RP?RP:0} retries.`)
            }
            null === (fP = AP.callback) || void 0 === fP || fP.call(AP, PP)
          }))
        }
        _enqueue(PP, JP) {
          const RP = PP.retriesPerformedSoFar || 0;
          PP.retriesPerformedSoFar = RP + 1;
          const AP = Math.max(function(PP) {
              const JP = 3e3 * Math.pow(2, PP),
                RP = JP / 2,
                AP = Math.min(18e5, JP),
                fP = (Math.random() - .5) * (AP - RP);
              return Math.ceil(AP + fP)
            }(RP), null != JP ? JP : 0),
            fP = Date.now() + AP;
          this._queue.push({
            retryAt: fP,
            requestOptions: PP
          });
          let sP = `Enqueued failed request for retry in ${AP}`;
          navigator.onLine || (sP += " (Browser is offline)"), eS.warn(sP), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const PP = Date.now(),
            JP = [],
            RP = this._queue.filter((RP => PP > RP.retryAt || (JP.push(RP), !1)));
          if (this._queue = JP, RP.length > 0)
            for (const {
                requestOptions: AP
              }
              of RP) this.retriableRequest(AP)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, TR(bJ) || (this._onlineListener && (bJ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (bJ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: PP
            }
            of this._queue) try {
            this._instance._send_request(Lf(Lf({}, PP), {}, {
              callback: HR(PP.data) ? void 0 : PP.callback,
              transport: "sendBeacon"
            }))
          } catch (AP) {
            eS.error(AP)
          }
          this._queue = []
        }
      },
      MI = class {
        constructor(PP) {
          this._instance = PP, this._updateScrollData = () => {
            var PP, JP, RP, AP;
            this._context || (this._context = {});
            const fP = this.scrollElement(),
              sP = this.scrollY(),
              SP = fP ? Math.max(0, fP.scrollHeight - fP.clientHeight) : 0,
              GP = sP + ((null == fP ? void 0 : fP.clientHeight) || 0),
              lP = (null == fP ? void 0 : fP.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(sP), this._context.maxScrollY = Math.max(sP, null !== (PP = this._context.maxScrollY) && void 0 !== PP ? PP : 0), this._context.maxScrollHeight = Math.max(SP, null !== (JP = this._context.maxScrollHeight) && void 0 !== JP ? JP : 0), this._context.lastContentY = GP, this._context.maxContentY = Math.max(GP, null !== (RP = this._context.maxContentY) && void 0 !== RP ? RP : 0), this._context.maxContentHeight = Math.max(lP, null !== (AP = this._context.maxContentHeight) && void 0 !== AP ? AP : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const PP = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), PP
        }
        startMeasuringScrollPosition() {
          ES(bJ, "scroll", this._updateScrollData, {
            capture: !0
          }), ES(bJ, "scrollend", this._updateScrollData, {
            capture: !0
          }), ES(bJ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var PP;
          if (!this._scrollRoot) return null == bJ || null === (PP = bJ.document) || void 0 === PP ? void 0 : PP.documentElement;
          {
            const PP = HR(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const RP of PP) {
              var JP;
              const PP = null == bJ || null === (JP = bJ.document) || void 0 === JP ? void 0 : JP.querySelector(RP);
              if (PP) return PP
            }
          }
        }
        _scrollPosition(PP) {
          var JP, RP;
          const AP = "y" === PP ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const PP = this.scrollElement();
            return PP && PP[AP] || 0
          }
          return bJ ? "y" === PP ? bJ.scrollY || bJ.pageYOffset || (null === (JP = bJ.document) || void 0 === JP || null === (JP = JP.documentElement) || void 0 === JP ? void 0 : JP.scrollTop) || 0 : bJ.scrollX || bJ.pageXOffset || (null === (RP = bJ.document) || void 0 === RP || null === (RP = RP.documentElement) || void 0 === RP ? void 0 : RP.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const UI = PP => Aw(null == PP ? void 0 : PP.config.mask_personal_data_properties, null == PP ? void 0 : PP.config.custom_personal_data_properties, null == PP ? void 0 : PP.config.disable_capture_url_hashes);
    var tI = class {
        constructor(PP, JP, RP, AP) {
          this._onSessionIdCallback = PP => {
            const JP = this._getStored();
            if (JP && JP.sessionId === PP) return;
            const RP = {
              sessionId: PP,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [HJ]: RP
            })
          }, this._instance = PP, this._sessionIdManager = JP, this._persistence = RP, this._sessionSourceParamGenerator = AP || UI, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[HJ]
        }
        getSetOnceProps() {
          var PP;
          const JP = null === (PP = this._getStored()) || void 0 === PP ? void 0 : PP.props;
          return JP ? "r" in JP ? fw(JP, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: JP.referringDomain,
            $pathname: JP.initialPathName,
            utm_source: JP.utm_source,
            utm_campaign: JP.utm_campaign,
            utm_medium: JP.utm_medium,
            utm_content: JP.utm_content,
            utm_term: JP.utm_term
          } : {}
        }
        getSessionProps() {
          const PP = {};
          return BS(US(this.getSetOnceProps()), ((JP, RP) => {
            "$current_url" === RP && (RP = "url"), PP[`$session_entry_${yR(RP)}`] = JP
          })), PP
        }
      },
      bI = class {
        on(PP, JP) {
          return this._events[PP] || (this._events[PP] = []), this._events[PP].push(JP), () => {
            this._events[PP] = this._events[PP].filter((PP => PP !== JP))
          }
        }
        emit(PP, JP) {
          for (const RP of this._events[PP] || []) RP(JP);
          for (const RP of this._events["*"] || []) RP(PP, JP)
        }
        constructor() {
          this._events = {}
        }
      };
    const VI = dS("[SessionId]"),
      EI = 864e5;
    var uI = class {
      on(PP, JP) {
        return this._eventEmitter.on(PP, JP)
      }
      constructor(PP, JP, RP) {
        var AP;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new bI, this._sessionHasBeenIdleTooLong = (PP, JP) => !(!mR(PP) || !mR(JP)) && Math.abs(PP - JP) > this.sessionTimeoutMs, !PP.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === PP.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = PP.config, this._persistence = PP.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = JP || SG, this._windowIdGenerator = RP || SG;
        const fP = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * UR(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, VI.createLogger("session_idle_timeout_seconds"), 1800), PP.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + fP + "_window_id", this._primary_window_exists_storage_key = "ph_" + fP + "_primary_window_exists", this._canUseSessionStorage()) {
          const PP = iG._parse(this._window_id_storage_key),
            JP = iG._parse(this._primary_window_exists_storage_key);
          PP && !JP ? this._windowId = PP : iG._remove(this._window_id_storage_key), iG._set(this._primary_window_exists_storage_key, !0)
        }(null === (AP = this._config.bootstrap) || void 0 === AP ? void 0 : AP.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(PP) {
        return TR(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(PP), this._sessionId && PP(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((JP => JP !== PP))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && iG._is_supported()
      }
      _setWindowId(PP) {
        PP !== this._windowId && (this._windowId = PP, this._canUseSessionStorage() && iG._set(this._window_id_storage_key, PP))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? iG._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(PP) {
        const JP = this._lastPersistedActivityTimestamp;
        return !YR(JP) && !YR(PP) && 5e3 > Math.abs(PP - JP)
      }
      _setSessionId(PP, JP, RP) {
        const AP = JP !== this._sessionActivityTimestamp,
          fP = !(PP !== this._sessionId || RP !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = RP, this._sessionActivityTimestamp = JP, this._sessionId = PP, fP && !AP || fP && this._isActivityChangeBelowGranularity(JP) || (this._lastPersistedActivityTimestamp = JP, this._persistence.register({
          [EP]: [JP, PP, RP]
        }))
      }
      _useCrossTabRefreshHardening() {
        var PP;
        const JP = null === (PP = this._config) || void 0 === PP ? void 0 : PP.persistence_save_debounce_ms;
        return mR(JP) && JP > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(EP) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var PP;
        if (YR(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, JP, RP] = this._getSessionId();
        JP === this._sessionId && RP === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [EP]: [this._sessionActivityTimestamp, null !== (PP = this._sessionId) && void 0 !== PP ? PP : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [PP] = this._getSessionId(), JP = mR(PP) ? PP : 0, RP = mR(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(JP, RP)
      }
      _isSessionIdleAfterCrossTabRefresh(PP) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(PP, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const PP = this._persistence.props[EP];
        return HR(PP) && 2 === PP.length && PP.push(PP[0]), PP || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const RP = (PP => {
              const JP = PP.replace(/-/g, "");
              if (32 !== JP.length) throw new Error("Not a valid UUID");
              if ("7" !== JP[12]) throw new Error("Not a UUIDv7");
              return parseInt(JP.substring(0, 12), 16)
            })(PP);
            return RP > JP + 6e4 ? void VI.error("Bootstrap sessionID cannot be in the future") : RP
          } catch (PP) {
            return void VI.error("Invalid sessionID in bootstrap", PP)
          }
        }(PP);
        return !TR(RP) && (JP ? this._pendingBootstrapSession = {
          sessionId: PP,
          sessionStartTimestamp: RP
        } : this._setSessionId(PP, (new Date).getTime(), RP), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && bJ && (bJ.removeEventListener(QJ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && iG._remove(this._primary_window_exists_storage_key)
        }, ES(bJ, QJ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const AP = JP || (new Date).getTime(),
          fP = this._sessionId;
        if (RP) this._lastCookieSyncTimestamp = AP;
        else if (YR(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > AP || AP - this._lastCookieSyncTimestamp >= 1e3) {
          var sP, SP;
          null === (sP = (SP = this._persistence).syncCookieProperties) || void 0 === sP || sP.call(SP), this._lastCookieSyncTimestamp = AP
        }
        let [, GP, lP] = this._getSessionId();
        const wP = !TR(fP) && GP !== fP,
          IP = this._freshestActivityTimestamp();
        let gP = this._getWindowId();
        const jP = this._pendingBootstrapSession,
          vP = !!jP && (jP.sessionStartTimestamp > AP + 6e4 || AP - jP.sessionStartTimestamp > EI),
          yP = jP ? vP : mR(lP) && Math.abs(AP - lP) > EI;
        let zP = !1,
          pP = wP,
          xP = !GP || !!jP;
        const LP = GP;
        let HP = !xP && !PP && this._sessionHasBeenIdleTooLong(AP, IP);
        if (HP && (HP = this._isSessionIdleAfterCrossTabRefresh(AP), HP || VI.info("cross-tab refresh kept the session alive", {
            sessionId: GP
          }), [, GP, lP] = this._getSessionId(), HP || (xP = !GP || !!jP)), xP || HP || yP) {
          pP = !1;
          const PP = jP && !vP;
          GP = PP ? jP.sessionId : this._sessionIdGenerator(), gP = this._windowIdGenerator(), VI.info("new session ID assigned", {
            sessionId: GP,
            windowId: gP,
            bootstrapped: !!PP,
            changeReason: {
              noSessionId: xP,
              activityTimeout: HP,
              sessionPastMaximumLength: yP
            }
          }), lP = PP ? jP.sessionStartTimestamp : AP, this._pendingBootstrapSession = void 0, zP = !0
        } else gP || (gP = this._windowIdGenerator(), zP = !0), pP = pP || GP !== LP, pP && (VI.info("adopted cross-tab session id", {
          sessionId: GP,
          windowId: gP
        }), zP = !0);
        const ZP = mR(IP) && PP && !yP ? IP : AP,
          nP = mR(lP) ? lP : (new Date).getTime();
        this._setWindowId(gP), this._setSessionId(GP, ZP, nP), PP || this._resetIdleTimer();
        const DP = {
          noSessionId: xP,
          activityTimeout: HP,
          sessionPastMaximumLength: yP,
          crossTabAdoption: pP
        };
        return zP && this._sessionIdChangedHandlers.forEach((PP => PP(GP, gP, DP))), {
          sessionId: GP,
          windowId: gP,
          sessionStartTimestamp: nP,
          changeReason: zP ? DP : void 0,
          lastActivityTimestamp: IP
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const PP = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: PP
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Pg = function(PP, JP) {
      if (!PP) return !1;
      const RP = PP.userAgent;
      if (RP && MR(RP, JP)) return !0;
      try {
        const RP = null == PP ? void 0 : PP.userAgentData;
        if ((null == RP ? void 0 : RP.brands) && RP.brands.some((PP => MR(null == PP ? void 0 : PP.brand, JP)))) return !0
      } catch (PP) {}
      return !!PP.webdriver
    };

    function Jg() {
      return (Jg = BR((function*() {
        const PP = null == EJ ? void 0 : EJ.userAgentData;
        if (null == PP ? void 0 : PP.getHighEntropyValues) try {
          const JP = yield PP.getHighEntropyValues(["model"]), RP = null == JP ? void 0 : JP.model;
          return hR(RP) && RP.length > 0 ? RP : void 0
        } catch (PP) {
          return void eS.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", PP)
        }
      }))).apply(this, arguments)
    }

    function Rg(PP, JP) {
      let RP = `$survey_${JP}/${PP.id}`;
      return PP.current_iteration && PP.current_iteration > 0 && (RP = `$survey_${JP}/${PP.id}/${PP.current_iteration}`), RP
    }

    function Ag(PP) {
      var JP;
      return !!(null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.events) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length)
    }
    const fg = (PP, JP) => {
        if (!(PP => {
            try {
              new RegExp(PP)
            } catch (PP) {
              return !1
            }
            return !0
          })(JP)) return !1;
        try {
          return new RegExp(JP).test(PP)
        } catch (PP) {
          return !1
        }
      },
      sg = PP => PP.toLowerCase(),
      Sg = {
        exact: (PP, JP) => JP.some((JP => PP.some((PP => JP === PP)))),
        is_not: (PP, JP) => JP.every((JP => PP.every((PP => JP !== PP)))),
        regex: (PP, JP) => JP.some((JP => PP.some((PP => fg(JP, PP))))),
        not_regex: (PP, JP) => JP.every((JP => PP.every((PP => !fg(JP, PP))))),
        icontains: (PP, JP) => JP.map(sg).some((JP => PP.map(sg).some((PP => JP.includes(PP))))),
        not_icontains: (PP, JP) => JP.map(sg).every((JP => PP.map(sg).every((PP => !JP.includes(PP))))),
        gt: (PP, JP) => JP.some((JP => {
          const RP = parseFloat(JP);
          return !isNaN(RP) && PP.some((PP => RP > parseFloat(PP)))
        })),
        lt: (PP, JP) => JP.some((JP => {
          const RP = parseFloat(JP);
          return !isNaN(RP) && PP.some((PP => RP < parseFloat(PP)))
        }))
      };

    function Gg(PP, JP) {
      return !PP || Object.entries(PP).every((PP => {
        let [RP, AP] = PP;
        const fP = null == JP ? void 0 : JP[RP];
        if (null == fP) return !1;
        const sP = Sg[AP.operator];
        return !!sP && sP(AP.values.map(String), [String(fP)])
      }))
    }

    function lg(PP, JP, RP) {
      return el({
        distinct_id: PP,
        userPropertiesToSet: JP,
        userPropertiesToSetOnce: RP
      })
    }
    const wg = "custom",
      Ig = "i.posthog.com",
      gg = /^\/static\//,
      jg = ["/s/", "/e/", "/i/"];
    var vg = class {
      constructor(PP) {
        this._regionCache = {}, this.instance = PP
      }
      get apiHost() {
        const PP = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === PP ? "https://us.i.posthog.com" : PP
      }
      get flagsApiHost() {
        const PP = this.instance.config.flags_api_host;
        return PP ? PP.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var PP;
        let JP = null === (PP = this.instance.config.ui_host) || void 0 === PP ? void 0 : PP.replace(/\/$/, "");
        return JP || (JP = this.apiHost.replace(`.${Ig}`, ".posthog.com")), "https://app.posthog.com" === JP ? "https://us.posthog.com" : JP
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : wg), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(PP) {
        if (!gg.test(PP)) return;
        const JP = this.instance.config.asset_host;
        return "string" == typeof JP && JP.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(PP) {
        const JP = dl(PP);
        return JP ? JP.protocol + "//" + JP.host + JP.pathname : void 0
      }
      _prepareEndpoint(PP, JP, RP) {
        if ("ui" === PP) return RP;
        let AP = RP;
        const fP = this.instance.config.rewriteRequestPath;
        if (fP) {
          var sP;
          const PP = (null === (sP = dl(RP)) || void 0 === sP ? void 0 : sP.href) || RP;
          AP = fP(new URL(PP)).toString()
        }
        if (fP && "api" === PP && jg.some((PP => 0 === JP.indexOf(PP)))) {
          const PP = this._urlKey(AP);
          if (PP) {
            const JP = this.apiHost;
            let RP = this._ingestionEndpoints;
            (null == RP ? void 0 : RP.apiHost) === JP && RP.rewriteRequestPath === fP || (RP = {
              apiHost: JP,
              rewriteRequestPath: fP,
              urls: new Set
            }, this._ingestionEndpoints = RP), RP.urls.add(PP)
          }
        }
        return AP
      }
      isIngestionEndpoint(PP) {
        const JP = this._ingestionEndpoints,
          RP = this._urlKey(PP);
        return (null == JP ? void 0 : JP.apiHost) === this.apiHost && JP.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!RP && JP.urls.has(RP)
      }
      endpointFor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (JP && (JP = "/" === JP[0] ? JP : `/${JP}`), "ui" === PP) return this._prepareEndpoint(PP, JP, this.uiHost + JP);
        if ("flags" === PP) return this._prepareEndpoint(PP, JP, this.flagsApiHost + JP);
        if ("assets" === PP) {
          const RP = this._staticAssetHostOverride(JP);
          if (RP) return this._prepareEndpoint(PP, JP, `${RP}${JP}`)
        }
        if (this.region === wg) return this._prepareEndpoint(PP, JP, this.apiHost + JP);
        const RP = Ig + JP;
        switch (PP) {
          case "assets":
            return this._prepareEndpoint(PP, JP, `https://${this.region}-assets.${RP}`);
          case "api":
            return this._prepareEndpoint(PP, JP, `https://${this.region}.${RP}`)
        }
      }
    };
    const yg = dS("[Surveys]"),
      zg = PP => {
        try {
          const JP = (PP => ((PP, JP) => `seenSurvey_${function(PP){return PP.current_iteration&&PP.current_iteration>0?`${PP.id}_${PP.current_iteration}`:PP.id}(JP)}`)(0, PP))(PP);
          if (localStorage.getItem(JP)) return;
          localStorage.setItem(JP, "true")
        } catch (PP) {
          yg.error("Failed to persist survey seen state", PP)
        }
      },
      pg = [Dw, hw, Tw],
      xg = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: rw
      },
      Lg = dS("[PostHog ExternalIntegrations]"),
      Hg = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Zg = class {
      constructor(PP) {
        this._instance = PP
      }
      _loadScript(PP, JP) {
        var RP, AP;
        null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, PP, (PP => {
          if (PP) return Lg.error("failed to load script", PP);
          JP()
        }))
      }
      startIfEnabledOrStop() {
        var PP;
        for (const [fP, sP] of Object.entries(null !== (PP = this._instance.config.integrations) && void 0 !== PP ? PP : {})) {
          var JP, RP, AP;
          sP && !(null === (JP = GR.__PosthogExtensions__) || void 0 === JP || null === (JP = JP.integrations) || void 0 === JP ? void 0 : JP[fP]) && this._loadScript(Hg[fP], (() => {
            var PP;
            null === (PP = GR.__PosthogExtensions__) || void 0 === PP || null === (PP = PP.integrations) || void 0 === PP || null === (PP = PP[fP]) || void 0 === PP || PP.start(this._instance)
          })), !sP && (null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (RP = RP.integrations) || void 0 === RP ? void 0 : RP[fP]) && (null === (AP = GR.__PosthogExtensions__) || void 0 === AP || null === (AP = AP.integrations) || void 0 === AP || null === (AP = AP[fP]) || void 0 === AP || AP.stop())
        }
      }
    };
    const ng = "autocapture",
      Dg = "featureFlags",
      Tg = "logs",
      hg = "surveys";
    var ag = class {
        constructor(PP) {
          this._instance = PP
        }
        initialize() {}
        get(PP) {
          const JP = this._instance.persistence;
          if ("string" == typeof PP) return null == JP ? void 0 : JP.get_property(PP);
          const RP = {};
          for (const AP of PP) {
            const PP = null == JP ? void 0 : JP.get_property(AP);
            TR(PP) || (RP[AP] = PP)
          }
          return RP
        }
        set(PP, JP) {
          var RP;
          null === (RP = this._instance.persistence) || void 0 === RP || RP.register("string" == typeof PP ? {
            [PP]: JP
          } : PP)
        }
        remove(PP) {
          var JP;
          null === (JP = this._instance.persistence) || void 0 === JP || JP.unregister(PP)
        }
      },
      Yg = class {
        constructor(PP) {
          this.instance = PP, this._logger = eS, this.kv = new ag(PP), this.onEvent = PP => ow(this.instance._addCaptureHook(((JP, RP) => {
            if (RP) try {
              PP({
                event: JP,
                properties: RP.properties
              })
            } catch (PP) {
              this._logger.error("Browser extension event listener failed", PP)
            }
          }))), this.onRemoteConfig = PP => {
            const JP = JP => {
                try {
                  PP(JP)
                } catch (PP) {
                  this._logger.error("Browser extension remote config listener failed", PP)
                }
              },
              RP = this.instance._internalEventEmitter.on("extensionsRemoteConfig", JP);
            return this.instance._lastRemoteConfig && JP(this.instance._lastRemoteConfig), ow(RP)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var PP;
          return null !== (PP = this.instance.get_property("$device_id")) && void 0 !== PP ? PP : this.distinctId
        }
        get deviceId() {
          const PP = this.instance.get_property(hP);
          return "string" == typeof PP ? PP : void 0
        }
        get library() {
          return {
            name: sP.LIB_NAME,
            version: sP.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var PP, JP;
          return null !== (PP = null === (JP = this.instance.persistence) || void 0 === JP ? void 0 : JP.get_initial_props()) && void 0 !== PP ? PP : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var PP, JP, RP, AP, fP;
            const sP = null === (PP = this.instance.sessionManager) || void 0 === PP ? void 0 : PP.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (JP = null == sP ? void 0 : sP.sessionId) && void 0 !== JP ? JP : "",
              windowId: null !== (RP = null == sP ? void 0 : sP.windowId) && void 0 !== RP ? RP : "",
              sessionStartTimestamp: null !== (AP = null == sP ? void 0 : sP.sessionStartTimestamp) && void 0 !== AP ? AP : 0,
              lastActivityTimestamp: null !== (fP = null == sP ? void 0 : sP.lastActivityTimestamp) && void 0 !== fP ? fP : 0
            }
          } catch (PP) {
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
          return ZR(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(PP) {
          let JP;
          switch (PP) {
            case Dg:
            case "featureFlagsCommon":
              JP = this.instance.featureFlags;
              break;
            case Tg:
              JP = this.instance.logs;
              break;
            case hg:
              JP = this.instance.surveys;
              break;
            case ng:
              JP = this.instance.autocapture
          }
          return JP
        }
        capture(PP, JP, RP) {
          RP ? this.instance.capture(PP, JP, {
            timestamp: RP.timestamp,
            uuid: RP.uuid,
            $set: RP.set,
            $set_once: RP.setOnce
          }) : this.instance.capture(PP, JP)
        }
        registerDynamicEventProperties(PP) {
          return ow(this.instance._registerExtensionEventProperties(PP))
        }
        sendRequest(PP) {
          var JP = this;
          return BR((function*(PP) {
            let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var AP;
            const fP = null !== (AP = RP.target) && void 0 !== AP ? AP : "api",
              sP = JP.instance.requestRouter.endpointFor(fP, PP),
              SP = "api" === fP && "/i/v1/logs" === PP,
              GP = {
                method: RP.method,
                url: RP.query ? iI(sP, RP.query) : sP,
                data: RP.body,
                headers: RP.headers,
                timeout: RP.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: RP.transport,
                compression: RP.compression,
                compressionFallback: "flags" === RP.target && "best-available" === RP.compression ? wR.Base64 : void 0,
                timestampMode: RP.sentAt
              };
            return SP && (GP.batchKey = "logs"), "sendBeacon" === RP.transport ? (JP.instance._send_request(GP), {
              statusCode: 202
            }) : new Promise((PP => {
              GP.callback = PP, JP.instance._send_request(GP)
            }))
          })).apply(this, arguments)
        }
      };
    const ig = {};
    let Wg = 0;
    const mg = () => {},
      Og = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      rg = "Surveys module not available",
      Xg = "sanitize_properties is deprecated. Use before_send instead",
      og = "Invalid value for property_denylist config: ",
      Ng = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      cg = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Fg = PP => "$" === PP.charAt(0) && !jR(cg, PP),
      kg = /^[A-Za-z0-9_-]{1,400}$/,
      qg = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      eg = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      dg = ["token", "distinct_id", YJ],
      Kg = "posthog",
      Bg = PP => {
        const JP = {};
        return PP && "unset" !== PP ? ("2025-11-30" > PP || (JP.strictMinimumDuration = !0), "2026-05-30" > PP || (JP.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > PP || (JP.streamNetworkBody = !0), "2026-08-30" > PP || (JP.captureJsonLd = !0), JP) : JP
      },
      Qg = PP => {
        var JP;
        return Lf({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: VS(null == uJ ? void 0 : uJ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: mg,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != PP ? PP : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: PR && hR(null == PR ? void 0 : PR.search) && -1 !== PR.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == bJ || null === (JP = bJ.location) || void 0 === JP ? void 0 : JP.protocol),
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
          on_request_error(PP) {
            eS.error("Bad HTTP status: " + PP.statusCode + " " + PP.text)
          },
          get_device_id: PP => PP,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: BJ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: mg
        }, (PP => ({
          rageclick: PP && PP >= "2026-05-30" ? {
            content_ignorelist: tG,
            ignore_text_selection: !0
          } : !PP || "2025-11-30" > PP || {
            content_ignorelist: !0
          },
          capture_pageview: !PP || "2025-05-24" > PP || "history_change",
          session_recording: Bg(PP),
          external_scripts_inject_target: PP && PP >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: PP && PP >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: PP && PP >= "2026-05-30" ? 250 : 0,
          split_storage: !(!PP || "2026-05-30" > PP),
          detect_google_search_app: !(!PP || "2026-05-30" > PP),
          disable_capture_url_hashes: !(!PP || "2026-06-25" > PP),
          cookieWinsOnConflict: !(!PP || "unset" === PP || "2026-08-29" > PP)
        }))(PP))
      },
      Cg = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Mg = PP => {
        const JP = {};
        for (const [fP, sP] of Cg) TR(PP[fP]) || (JP[sP] = PP[fP]);
        const RP = QS({}, JP, PP),
          AP = PP.__preview_external_dependency_versioned_paths;
        return TR(AP) || (TR(PP.strict_script_versioning) && (RP.strict_script_versioning = !!AP), hR(AP) && TR(PP.asset_host) && (RP.asset_host = AP)), HR(PP.property_blacklist) && (TR(PP.property_denylist) ? RP.property_denylist = PP.property_blacklist : HR(PP.property_denylist) ? RP.property_denylist = [...PP.property_blacklist, ...PP.property_denylist] : eS.error(og + PP.property_denylist)), RP
      };
    var Ug = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(PP) {
          eS.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = PP
        }
      },
      tg = class PP {
        _removeExtension(PP) {
          if (!PP) return;
          const JP = this._extensions.indexOf(PP); - 1 !== JP && this._extensions.splice(JP, 1)
        }
        _replaceExtension(PP, JP) {
          var RP;
          return this._removeExtension(PP), this._extensions.push(JP), null === (RP = JP.initialize) || void 0 === RP || RP.call(JP), JP
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const PP = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!PP && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let JP, RP, AP;
          PP ? (JP = `persistence is set to '${this.config.persistence}'`, RP = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", AP = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (JP = "persistence is disabled (disable_persistence is true)", RP = "on every page load", AP = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${JP} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${RP}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${AP}`)
        }
        _syncCookielessIdentity() {
          const PP = this.persistence;
          if (!PP || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || PP.load(!0);
          const JP = this.get_distinct_id();
          if (!JP || "$posthog_cookieless" === JP) {
            const JP = this.config.get_device_id(SG());
            this.register({
              distinct_id: JP,
              $device_id: JP
            }), PP.set_property(LJ, dJ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var PP, JP;
          return null !== (PP = null === (JP = this.featureFlags) || void 0 === JP ? void 0 : JP.hasLoadedFlags) && void 0 !== PP && PP
        }
        get flagsEndpointWasHit() {
          var PP, JP;
          return null !== (PP = null === (JP = this.featureFlags) || void 0 === JP ? void 0 : JP.hasLoadedFlags) && void 0 !== PP && PP
        }
        constructor() {
          var JP;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Ug, this._personProcessingSetOncePropertiesSent = !1, this.version = sP.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new bI, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Qg(), this.SentryIntegration = ml, this.sentryIntegration = PP => function(PP, JP) {
            const RP = Wl(PP, JP);
            return {
              name: il,
              processEvent: PP => RP(PP)
            }
          }(this, PP), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new MI(this), this.pageViewManager = new Ol(this), this.rateLimiter = new ew(this), this.requestRouter = new vg(this), this.consent = new WG(this), this.externalIntegrations = new Zg(this);
          const RP = null !== (JP = PP.__defaultExtensionClasses) && void 0 !== JP ? JP : {};
          this.featureFlags = RP.featureFlags && new RP.featureFlags(this), this.toolbar = RP.toolbar && new RP.toolbar(this), this.surveys = RP.surveys && new RP.surveys(this), this.conversations = RP.conversations && new RP.conversations(this), this.logs = RP.logs && new RP.logs(this), this.metrics = RP.metrics && new RP.metrics(this), this.experiments = RP.experiments && new RP.experiments(this), this.exceptions = RP.exceptions && new RP.exceptions(this), this.people = {
            set: (PP, JP, RP) => {
              const AP = hR(PP) ? {
                [PP]: JP
              } : PP;
              this.setPersonProperties(AP), null == RP || RP({})
            },
            set_once: (PP, JP, RP) => {
              const AP = hR(PP) ? {
                [PP]: JP
              } : PP;
              this.setPersonProperties(void 0, AP), null == RP || RP({})
            }
          }, this.on("eventCaptured", (PP => eS.info(`send "${null==PP?void 0:PP.event}"`, PP)))
        }
        init(JP, RP, AP) {
          if (AP && AP !== Kg) {
            var fP;
            const sP = null !== (fP = ig[AP]) && void 0 !== fP ? fP : new PP;
            return sP._init(JP, RP, AP), ig[AP] = sP, ig[Kg][AP] = sP, sP
          }
          return this._init(JP, RP, AP)
        }
        _init(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            RP = arguments.length > 2 ? arguments[2] : void 0;
          var AP, fP, SP;
          const GP = hR(PP) ? PP.trim() : "";
          if (!GP) return eS.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var lP;
          if (this.__loaded) return GP !== (null === (lP = this.config) || void 0 === lP ? void 0 : lP.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${GP}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Qg(JP.defaults), JP.debug = this._checkLocalStorageForDebug(JP.debug), this._originalUserConfig = JP, this._triggered_notifs = [], JP.person_profiles ? this._initialPersonProfilesConfig = JP.person_profiles : JP.process_person && (this._initialPersonProfilesConfig = JP.process_person);
          const wP = Qg(JP.defaults),
            IP = Mg(JP),
            gP = QS({}, wP, IP, {
              name: RP,
              token: GP
            });
          nR(wP.rageclick) && nR(IP.rageclick) && (gP.rageclick = QS({}, wP.rageclick, IP.rageclick)), nR(wP.session_recording) && nR(IP.session_recording) && (gP.session_recording = QS({}, wP.session_recording, IP.session_recording)), this.set_config(gP), this.config.on_xhr_error && eS.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = JP.disable_compression ? void 0 : Hw.GZipJS;
          const jP = this._is_persistence_disabled(),
            vP = !this._inCookielessMode();
          if (this.persistence = new Lw(this.config, jP, !0, vP), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Lw(Lf(Lf({}, this.config), {}, {
              persistence: "sessionStorage"
            }), jP, !1, vP), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !jP && iG._is_supported()) {
            const PP = iG._parse(this._sessionRegisteredPropertiesStorageKey);
            HR(PP) && PP.forEach((PP => {
              hR(PP) && this._sessionRegisteredPropKeys.add(PP)
            }))
          } else iG._remove(this._sessionRegisteredPropertiesStorageKey);
          const yP = Lf({}, this.persistence.props),
            zP = Lf({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new BI(((PP, JP) => this._send_retriable_request(PP, JP)), this.config.request_queue_config), this._retryQueue = new CI(this), this.__request_queue = [];
          const pP = this._inCookielessMode();
          pP || (this.sessionManager = new uI(this), this.sessionPropsManager = new tI(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((PP, JP, RP) => {
            ((null == RP ? void 0 : RP.activityTimeout) || (null == RP ? void 0 : RP.sessionPastMaximumLength) || (null == RP ? void 0 : RP.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (eS.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(pP)
          }), 0)) : (eS.info("Initializing extensions synchronously"), this._initExtensions(pP)), sP.DEBUG = sP.DEBUG || this.config.debug, sP.DEBUG && eS.info("Starting in debug mode", {
            this: this,
            config: JP,
            thisC: Lf({}, this.config),
            p: yP,
            s: zP
          }), this.config.identity_distinct_id && !(null === (AP = JP.bootstrap) || void 0 === AP ? void 0 : AP.distinctID) && (JP.bootstrap = Lf(Lf({}, JP.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const xP = null === (fP = JP.bootstrap) || void 0 === fP ? void 0 : fP.distinctID;
          if (this._hasStableInitialDistinctId = !!xP && !aR(xP), null === (SP = JP.bootstrap) || void 0 === SP ? void 0 : SP.distinctID) {
            const PP = JP.bootstrap.distinctID,
              RP = this.get_distinct_id(),
              AP = this.persistence.get_property(LJ);
            if (JP.bootstrap.isIdentifiedID && null != RP && RP !== PP && "anonymous" === AP) this.identify(PP);
            else if (JP.bootstrap.isIdentifiedID && null != RP && RP !== PP && "identified" === AP) eS.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const RP = this.config.get_device_id(SG()),
                AP = JP.bootstrap.isIdentifiedID ? RP : PP;
              this.persistence.set_property(LJ, JP.bootstrap.isIdentifiedID ? KJ : dJ), this.register({
                distinct_id: PP,
                $device_id: AP
              })
            }
          }
          if (pP) this.register_once({
            distinct_id: aJ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const PP = this.config.get_device_id(SG());
            this.register_once({
              distinct_id: PP,
              $device_id: PP
            }, ""), this.persistence.set_property(LJ, dJ)
          }
          return ES(bJ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), ES(bJ, "pageshow", (() => {
            var PP;
            this._isPageUnloading = !1, this._isShutdown || null === (PP = this._retryQueue) || void 0 === PP || PP.resume()
          })), JP.segment ? Yl(this, (() => this._loaded())) : this._loaded(), ZR(this.config._onCapture) && this.config._onCapture !== mg && (eS.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (PP => this.config._onCapture(PP.event, PP)))), this.config.ip && eS.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Jg.apply(this, arguments)
          }().then((PP => {
            PP && this.register({
              [aP]: PP
            })
          })).catch(mg), this
        }
        _isSharedExtension(PP) {
          const JP = PP;
          return hR(JP.name) && ZR(JP.setup)
        }
        _enrollExtension(PP, JP) {
          var RP = this;
          this._isSharedExtension(PP) ? JP.push(BR((function*() {
            try {
              yield PP.setup(RP._getBrowserClientAdapter())
            } catch (RP) {
              eS.error(`Failed to set up extension "${PP.name}"`, RP);
              try {
                var JP;
                yield null === (JP = PP.dispose) || void 0 === JP ? void 0 : JP.call(PP)
              } catch (JP) {
                eS.error(`Failed to dispose extension "${PP.name}"`, JP)
              }
            }
          }))) : this._extensions.push(PP)
        }
        _enrollFeatureFlags() {
          var JP, RP, AP, fP = this;
          const sP = null !== (JP = null === (RP = this.config.__extensionClasses) || void 0 === RP ? void 0 : RP.featureFlags) && void 0 !== JP ? JP : null === (AP = PP.__defaultExtensionClasses) || void 0 === AP ? void 0 : AP.featureFlags;
          var SP, GP, lP;
          if (sP)
            if (this.featureFlags && this.featureFlags instanceof sP || (null === (SP = this._featureFlagsReloadingUnsubscribe) || void 0 === SP || SP.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new sP(this)), ZR(this.featureFlags.onReloading) && ZR(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const PP = this.featureFlags;
                BR((function*() {
                  try {
                    yield PP.setup(fP._getBrowserClientAdapter())
                  } catch (JP) {
                    eS.error("Failed to set up feature flags", JP);
                    const AP = fP._featureFlagsReloadingUnsubscribe;
                    fP._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == AP || AP()
                    } catch (PP) {
                      eS.error("Failed to unsubscribe feature flag reloading", PP)
                    }
                    try {
                      yield PP.dispose()
                    } catch (PP) {
                      eS.error("Failed to dispose feature flags", PP)
                    }
                  }
                }))()
              }
            } else null === (GP = (lP = this.featureFlags).initialize) || void 0 === GP || GP.call(lP)
        }
        _initExtensions(JP) {
          const RP = performance.now(),
            AP = Lf(Lf({}, PP.__defaultExtensionClasses), this.config.__extensionClasses),
            fP = [];
          var sP, SP, GP, lP, wP, IP, gP, jP;
          AP.exceptions && this._extensions.push(this.exceptions = null !== (sP = this.exceptions) && void 0 !== sP ? sP : new AP.exceptions(this)), AP.historyAutocapture && this._extensions.push(this.historyAutocapture = new AP.historyAutocapture(this)), AP.tracingHeaders && this._extensions.push(this.tracingHeaders = new AP.tracingHeaders(this)), AP.siteApps && this._extensions.push(this.siteApps = new AP.siteApps(this)), AP.sessionRecording && !JP && this._extensions.push(this.sessionRecording = new AP.sessionRecording(this)), this.config.disable_scroll_properties || fP.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), AP.autocapture && this._enrollExtension(this.autocapture = new AP.autocapture(this), fP), AP.surveys && this._enrollExtension(this.surveys = null !== (SP = this.surveys) && void 0 !== SP ? SP : new AP.surveys(this), fP), AP.logs && this._enrollExtension(this.logs = null !== (GP = this.logs) && void 0 !== GP ? GP : new AP.logs(this), fP), AP.metrics && this._extensions.push(this.metrics = null !== (lP = this.metrics) && void 0 !== lP ? lP : new AP.metrics(this)), AP.conversations && this._extensions.push(this.conversations = null !== (wP = this.conversations) && void 0 !== wP ? wP : new AP.conversations(this)), AP.productTours && this._extensions.push(this.productTours = new AP.productTours(this)), AP.heatmaps && this._extensions.push(this.heatmaps = new AP.heatmaps(this)), AP.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new AP.webVitalsAutocapture(this)), AP.exceptionObserver && this._extensions.push(this.exceptionObserver = new AP.exceptionObserver(this)), AP.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new AP.deadClicksAutocapture(this, Tl)), AP.toolbar && this._extensions.push(this.toolbar = null !== (IP = this.toolbar) && void 0 !== IP ? IP : new AP.toolbar(this)), AP.experiments && this._extensions.push(this.experiments = null !== (gP = this.experiments) && void 0 !== gP ? gP : new AP.experiments(this)), AP.webMCP && this._extensions.push(this.webMCP = null !== (jP = this.webMCP) && void 0 !== jP ? jP : new AP.webMCP(this)), this._extensions.forEach((PP => {
            PP.initialize && fP.push((() => {
              var JP;
              null === (JP = PP.initialize) || void 0 === JP || JP.call(PP)
            }))
          })), fP.push((() => {
            if (this._pendingRemoteConfig) {
              const PP = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((JP => {
                var RP;
                return null === (RP = JP.onRemoteConfig) || void 0 === RP ? void 0 : RP.call(JP, PP)
              }))
            }
          })), this._processInitTaskQueue(fP, RP)
        }
        _processInitTaskQueue(PP, JP) {
          for (; PP.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - JP >= 30 && PP.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(PP, JP)
            }), 0));
            const RP = PP.shift();
            if (RP) try {
              RP()
            } catch (PP) {
              eS.error("Error initializing extension:", PP)
            }
          }
          const RP = Math.round(performance.now() - JP);
          this.register_for_session({
            [iJ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [WJ]: RP
          }), this.config.__preview_deferred_init_extensions && eS.info(`PostHog extensions initialized (${RP}ms)`)
        }
        _onRemoteConfig(PP) {
          if (!uJ || !uJ.body) return eS.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(PP)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = PP), this._lastRemoteConfig = PP, this.compression = void 0, PP.ok) {
            var JP;
            const RP = PP.config;
            RP.supportedCompression && !this.config.disable_compression && (this.compression = jR(RP.supportedCompression, Hw.GZipJS) ? Hw.GZipJS : jR(RP.supportedCompression, Hw.Base64) ? Hw.Base64 : void 0), (null === (JP = RP.analytics) || void 0 === JP ? void 0 : JP.endpoint) && (this.analyticsDefaultEndpoint = RP.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : BJ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", PP), this._extensions.forEach((JP => {
            var RP;
            return null === (RP = JP.onRemoteConfig) || void 0 === RP ? void 0 : RP.call(JP, PP)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (PP) {
            eS.critical("`loaded` function failed", PP)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == PR ? void 0 : PR.hostname)) {
            const PP = PR.hostname,
              JP = this.config.internal_or_test_user_hostname;
            ("string" == typeof JP ? PP === JP : JP.test(PP)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Kw(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var PP;
          this.is_capturing() && this.config.request_batching && (null === (PP = this._requestQueue) || void 0 === PP || PP.enable())
        }
        _dom_loaded() {
          this.is_capturing() && KS(this.__request_queue, (PP => this._send_retriable_request(PP))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var PP, JP, RP, AP, fP, sP;
          this._isPageUnloading = !0, null === (PP = this.surveys) || void 0 === PP || null === (JP = PP.handlePageUnload) || void 0 === JP || JP.call(PP), null === (RP = this.metrics) || void 0 === RP || RP.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(MJ), null === (AP = this.logs) || void 0 === AP || AP.flushLogs("sendBeacon"), null === (fP = this._requestQueue) || void 0 === fP || fP.unload(), null === (sP = this._retryQueue) || void 0 === sP || sP.unload()) : this._shouldCapturePageleave() && this.capture(MJ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(PP) {
          KI(this, PP)
        }
        _send_retriable_request(PP, JP) {
          this._retryQueue ? this._retryQueue.retriableRequest(PP, JP) : this._send_request(JP ? Lf(Lf({}, PP), {}, {
            transport: JP
          }) : PP)
        }
        _execute_array(PP) {
          Wg++;
          try {
            let JP;
            const RP = [],
              AP = [],
              fP = [];
            KS(PP, (PP => {
              if (PP)
                if (JP = PP[0], HR(JP)) fP.push(PP);
                else if (ZR(PP)) try {
                PP.call(this)
              } catch (JP) {
                eS.error("Error executing queued PostHog call", PP, JP)
              } else HR(PP) && "alias" === JP ? RP.push(PP) : HR(PP) && -1 !== JP.indexOf("capture") && ZR(this[JP]) ? fP.push(PP) : AP.push(PP)
            }));
            const sP = function(PP, JP) {
              KS(PP, (function(PP) {
                try {
                  if (HR(PP[0])) {
                    let RP = JP;
                    BS(PP, (function(PP) {
                      RP = RP[PP[0]].apply(RP, PP.slice(1))
                    }))
                  } else JP[PP[0]].apply(JP, PP.slice(1))
                } catch (JP) {
                  eS.error("Error executing queued PostHog call", PP, JP)
                }
              }))
            };
            sP(RP, this), sP(AP, this), sP(fP, this)
          } finally {
            Wg--
          }
        }
        push(JP) {
          if (Wg > 0 && HR(JP) && hR(JP[0])) {
            const RP = PP.prototype[JP[0]];
            ZR(RP) && RP.apply(this, JP.slice(1))
          } else this._execute_array([JP])
        }
        get _facebookClickIdChannel() {
          return {
            property: WP,
            persistenceKey: mP,
            cookieName: "_fbc",
            pattern: qg,
            register: (PP, JP) => {
              var RP;
              return null === (RP = this.persistence) || void 0 === RP ? void 0 : RP.register({
                [mP]: {
                  value: PP,
                  delivered: JP
                }
              })
            },
            unregister: () => {
              var PP;
              return null === (PP = this.persistence) || void 0 === PP ? void 0 : PP.unregister(mP)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: OP,
            persistenceKey: rP,
            cookieName: "_fbp",
            pattern: eg,
            register: (PP, JP) => {
              var RP;
              return null === (RP = this.persistence) || void 0 === RP ? void 0 : RP.register({
                [rP]: {
                  value: PP,
                  delivered: JP
                }
              })
            },
            unregister: () => {
              var PP;
              return null === (PP = this.persistence) || void 0 === PP ? void 0 : PP.unregister(rP)
            }
          }
        }
        _getPersistedMetaIdentifier(PP) {
          var JP;
          const RP = null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.get_property(PP.persistenceKey);
          return hR(RP) && PP.pattern.test(RP) ? {
            value: RP,
            delivered: !1
          } : nR(RP) && hR(RP.value) && PP.pattern.test(RP.value) ? {
            value: RP.value,
            delivered: !0 === RP.delivered
          } : void 0
        }
        _storeMetaIdentifier(PP, JP, RP) {
          return JP === (null == RP ? void 0 : RP.value) ? {
            value: JP,
            pending: !RP.delivered
          } : (PP.register(JP, !1), {
            value: JP,
            pending: !0
          })
        }
        _readMetaCookie(PP) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const JP = PG(PP.cookieName);
          return hR(JP) && PP.pattern.test(JP) ? JP : void 0
        }
        _updateFacebookClickId(PP, JP, RP, AP) {
          if (!this.persistence) return;
          const fP = this._facebookClickIdChannel;
          this.persistence.refreshKey(fP.persistenceKey);
          const sP = this._getPersistedMetaIdentifier(fP);
          if (AP) return void fP.unregister();
          if (RP) return hR(JP) && qg.test(JP) ? this._storeMetaIdentifier(fP, JP, sP) : void fP.unregister();
          const SP = hR(PP) && kg.test(PP) ? PP : void 0,
            GP = this._readMetaCookie(fP);
          return GP && ((PP, JP, RP) => {
            const AP = PP.split(".");
            if (JP) return AP[3] === JP;
            if (!RP) return !0;
            const fP = RP.value.split(".");
            return AP[3] === fP[3] || Number(AP[2]) > Number(fP[2])
          })(GP, SP, sP) ? this._storeMetaIdentifier(fP, GP, sP) : SP ? (null == sP ? void 0 : sP.value.split(".")[3]) === SP ? {
            value: sP.value,
            pending: !sP.delivered
          } : this._storeMetaIdentifier(fP, `fb.1.${Date.now()}.${SP}`, sP) : sP ? {
            value: sP.value,
            pending: !sP.delivered
          } : void 0
        }
        _updateFacebookBrowserId(PP, JP, RP) {
          if (!this.persistence) return;
          const AP = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(AP.persistenceKey);
          const fP = this._getPersistedMetaIdentifier(AP);
          if (RP) return void AP.unregister();
          if (JP) return hR(PP) && eg.test(PP) ? this._storeMetaIdentifier(AP, PP, fP) : void AP.unregister();
          const sP = this._readMetaCookie(AP);
          return sP ? this._storeMetaIdentifier(AP, sP, fP) : fP ? {
            value: fP.value,
            pending: !fP.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(PP, JP) {
          if (!this.persistence) return;
          this.persistence.refreshKey(PP.persistenceKey);
          const RP = this._getPersistedMetaIdentifier(PP);
          (null == RP ? void 0 : RP.value) !== JP || RP.delivered || PP.register(JP, !0)
        }
        capture(PP, JP, RP) {
          var AP, fP;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void eS.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (TR(PP) || !hR(PP)) return void eS.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === PP && this._inCookielessMode()) return;
          const sP = !this.config.opt_out_useragent_filter && this._is_bot();
          if (sP && !this.config.__preview_capture_bot_pageviews) return;
          const SP = (null == RP ? void 0 : RP.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == SP ? void 0 : SP.isRateLimited) return void eS.critical("This capture call is ignored due to client rate limiting.");
          let GP;
          (null == JP ? void 0 : JP.$current_url) && !hR(null == JP ? void 0 : JP.$current_url) && (eS.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == JP || delete JP.$current_url), "$exception" !== PP || (null == RP ? void 0 : RP._originatedFromCaptureException) || eS.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (GP = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const lP = new Date,
            wP = (null == RP ? void 0 : RP.timestamp) || lP,
            IP = lf(null == RP ? void 0 : RP.uuid, SG);
          let gP = {
            uuid: IP,
            event: PP,
            properties: this.calculateEventProperties(PP, JP || {}, wP, IP)
          };
          "$pageview" === PP && this.config.__preview_capture_bot_pageviews && sP && (gP.event = "$bot_pageview", gP.properties.$browser_type = "bot"), SP && (gP.properties.$lib_rate_limit_remaining_tokens = SP.remainingTokens);
          const jP = "$feature_flag_called" === PP && !1 === gP.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == RP ? void 0 : RP.$set) && !jP && (gP.$set = null == RP ? void 0 : RP.$set);
          const vP = nR(null == JP ? void 0 : JP.$set) ? JP.$set : void 0,
            yP = HR(null == JP ? void 0 : JP.$unset) ? JP.$unset : [],
            zP = (null == RP ? void 0 : RP.$unset) || [],
            pP = PP => {
              var JP;
              const AP = !!(null == RP ? void 0 : RP.$set) && PP in RP.$set;
              return {
                hasProvided: AP || !!vP && PP in vP,
                provided: AP ? null == RP || null === (JP = RP.$set) || void 0 === JP ? void 0 : JP[PP] : null == vP ? void 0 : vP[PP],
                unset: -1 !== yP.indexOf(PP) || -1 !== zP.indexOf(PP)
              }
            },
            xP = pP(WP),
            LP = pP(OP),
            HP = [{
              channel: this._facebookClickIdChannel,
              hasProvided: xP.hasProvided,
              update: this._updateFacebookClickId(null == GP ? void 0 : GP.fbclid, xP.provided, xP.hasProvided, xP.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: LP.hasProvided,
              update: this._updateFacebookBrowserId(LP.provided, LP.hasProvided, LP.unset)
            }];
          for (const {
              channel: WP,
              hasProvided: OP,
              update: rP
            }
            of HP) rP && !0 === gP.properties.$process_person_profile && rP.pending && !OP && !jP && (gP.$set = Lf({
            [WP.property]: rP.value
          }, gP.$set));
          const ZP = null == RP ? void 0 : RP.$unset;
          ZP && (gP.$unset = ZP);
          const nP = jP ? void 0 : this._calculate_set_once_properties(null == RP ? void 0 : RP.$set_once, PP !== tJ, PP === UJ);
          if (nP && (gP.$set_once = nP), (null == RP ? void 0 : RP._noTruncate) || (DP = this.config.properties_string_max_length, gP = function(PP, JP) {
              const RP = new Set;
              return function PP(AP, fP) {
                if (AP !== Object(AP)) return JP ? JP(AP) : AP;
                if (RP.has(AP)) return;
                let sP;
                if (RP.add(AP), HR(AP)) sP = [], KS(AP, (JP => {
                  sP.push(PP(JP))
                }));
                else {
                  const JP = {};
                  BS(cR(AP) ? tS(AP) : AP, ((AP, fP) => {
                    RP.has(AP) || (JP[fP] = PP(AP, fP))
                  })), sP = JP
                }
                return sP
              }(PP)
            }(gP, (PP => hR(PP) ? PP.slice(0, DP) : PP))), gP.timestamp = wP, TR(null == RP ? void 0 : RP.timestamp) || (gP.properties.$event_time_override_provided = !0, gP.properties.$event_time_override_system_time = lP), jP && (gP.properties = function(PP) {
              let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const RP = {},
                AP = JP => {
                  void 0 !== PP[JP] && (RP[JP] = PP[JP])
                };
              return Hs.forEach(AP), JP.forEach(AP), RP
            }(gP.properties, dg)), PP === Yw || PP === iw) {
            const RP = null == JP ? void 0 : JP[Ww],
              AP = null == JP ? void 0 : JP[mw];
            zg({
              id: RP,
              current_iteration: AP
            }), gP.$set = Lf(Lf({}, gP.$set), {}, {
              [Rg({
                id: RP,
                current_iteration: AP
              }, PP === iw ? "responded" : "dismissed")]: !0
            })
          } else PP === aw && (gP.$set = Lf(Lf({}, gP.$set), {}, {
            [Ow]: (new Date).toISOString()
          }));
          var DP;
          if (PP === Nw) {
            const PP = null == JP ? void 0 : JP[kw];
            PP && (gP.$set = Lf(Lf({}, gP.$set), {}, {
              [`${Fw}/${PP}`]: (new Date).toISOString()
            }))
          }
          const TP = Lf(Lf({}, gP.properties.$set), gP.$set);
          if (DR(TP) || this.setPersonPropertiesForFlags(TP), !iR(this.config.before_send)) {
            const PP = this._runBeforeSend(gP);
            if (!PP) return;
            gP = PP, gP.uuid = lf(gP.uuid, SG)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Fg(PP) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const hP = HP.filter((PP => {
            let {
              channel: JP,
              update: RP
            } = PP;
            var AP, fP, sP;
            const SP = null !== (AP = null === (fP = gP.$set) || void 0 === fP ? void 0 : fP[JP.property]) && void 0 !== AP ? AP : nR(null === (sP = gP.properties) || void 0 === sP ? void 0 : sP.$set) ? gP.properties.$set[JP.property] : void 0;
            return (null == RP ? void 0 : RP.pending) && SP === RP.value
          }));
          this._internalEventEmitter.emit("eventCaptured", gP);
          const aP = null !== (AP = null == RP ? void 0 : RP._url) && void 0 !== AP ? AP : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            YP = "recordings" === (null == RP ? void 0 : RP._batchKey) || /\/s\/(?:\?|$)/.test(aP),
            iP = Lf(Lf(Lf({
              method: "POST",
              url: aP,
              data: gP,
              compression: "best-available",
              preferSyncCompression: null == RP ? void 0 : RP.send_instantly,
              timestampMode: YP ? "body" : "capture-body",
              batchKey: null == RP ? void 0 : RP._batchKey
            }, YP && (null === (fP = gP.properties) || void 0 === fP ? void 0 : fP.$session_id) ? {
              batchGroup: gP.properties.$session_id + (gP.properties.$window_id ? `-${gP.properties.$window_id}` : "")
            } : {}), (null == RP ? void 0 : RP.transport) ? {
              transport: RP.transport
            } : {}), hP.length ? {
              fireCallbackOnDrop: !0,
              callback: PP => {
                if (PP.statusCode >= 200 && 300 > PP.statusCode)
                  for (const {
                      channel: JP,
                      update: RP
                    }
                    of hP) this._markMetaIdentifierDelivered(JP, RP.value)
              }
            } : {});
          if (!this.config.request_batching || RP && !(null == RP ? void 0 : RP._batchKey) || (null == RP ? void 0 : RP.send_instantly)) {
            var mP;
            let PP;
            !iP.transport && !iP.callback && DR(null !== (mP = this.config.request_headers) && void 0 !== mP ? mP : {}) && this._isPageUnloading && (PP = "sendBeacon"), this._send_retriable_request(iP, PP)
          } else this._requestQueue.enqueue(iP);
          return gP
        }
        _addCaptureHook(PP) {
          return this.on("eventCaptured", (JP => PP(JP.event, JP)))
        }
        getExtension(PP) {
          var JP;
          return null === (JP = this._browserClientAdapter) || void 0 === JP ? void 0 : JP.getExtension(PP)
        }
        _getBrowserClientAdapter() {
          var PP;
          return null !== (PP = this._browserClientAdapter) && void 0 !== PP ? PP : this._browserClientAdapter = new Yg(this)
        }
        _registerExtensionEventProperties(PP) {
          this._extensionEventPropertyProducers.push(PP);
          let JP = !0;
          return () => {
            if (!JP) return;
            JP = !1;
            const RP = this._extensionEventPropertyProducers.indexOf(PP); - 1 !== RP && this._extensionEventPropertyProducers.splice(RP, 1)
          }
        }
        _processCookieIdentityChange() {
          let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var JP, RP, AP;
          return !!(null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (AP = this.sessionPersistence) || void 0 === AP || AP.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (RP = this.featureFlags) || void 0 === RP || RP.reset(), PP && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(PP, JP, RP, AP, sP) {
          if (RP = RP || new Date, !this.persistence || !this.sessionPersistence) return JP;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const SP = sP ? void 0 : this.persistence.remove_event_timer(PP);
          let GP = Lf({}, JP);
          if (GP.token = this.config.token, GP.$config_defaults = this.config.defaults, this._inCookielessMode() && (GP[YJ] = !0), "$snapshot" === PP) {
            const PP = Lf(Lf({}, this.persistence.properties()), this.sessionPersistence.properties());
            return GP.distinct_id = PP.distinct_id, (!hR(GP.distinct_id) && !WR(GP.distinct_id) || aR(GP.distinct_id)) && eS.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), GP
          }
          const lP = function(PP, JP, RP) {
            let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var sP, SP, GP, lP;
            if (!sR) return {};
            const wP = PP ? [...Cl, ...JP || []] : [],
              [IP, gP] = bA(sR),
              [jP, vP] = function(PP) {
                for (let JP = 0; Pf.length > JP; JP++) {
                  const [RP, AP, fP] = Pf[JP], sP = PP.match(RP);
                  if (sP) {
                    const JP = fP && PP.match(fP) || sP;
                    return [AP, (null == JP ? void 0 : JP[1]) || ""]
                  }
                }
                return ["", ""]
              }(sR),
              yP = function() {
                const PP = "u" > typeof navigator ? navigator : void 0;
                return (null == PP ? void 0 : PP.brave) ? {
                  brave: !0
                } : {}
              }(),
              zP = {};
            TR(RP) || (zP.detectGoogleSearchApp = RP);
            const pP = {},
              xP = null === (sP = navigator) || void 0 === sP || null === (sP = sP.userAgentData) || void 0 === sP ? void 0 : sP.platform,
              LP = null === (SP = navigator) || void 0 === SP ? void 0 : SP.maxTouchPoints,
              HP = null == bJ || null === (GP = bJ.screen) || void 0 === GP ? void 0 : GP.width,
              ZP = null == bJ || null === (lP = bJ.screen) || void 0 === lP ? void 0 : lP.height,
              nP = null == bJ ? void 0 : bJ.devicePixelRatio;
            TR(xP) || (pP.userAgentDataPlatform = xP), TR(LP) || (pP.maxTouchPoints = LP), TR(HP) || (pP.screenWidth = HP), TR(ZP) || (pP.screenHeight = ZP), TR(nP) || (pP.devicePixelRatio = nP);
            const DP = QS(US({
              $os: IP,
              $os_version: gP,
              $browser: CA(sR, navigator.vendor, yP, zP),
              $webview_app: jP,
              $webview_app_version: vP,
              $device: VA(sR),
              $device_type: EA(sR, pP),
              $timezone: cl(),
              $timezone_offset: sw()
            }), {
              $current_url: Bl(AP ? If(null == PR ? void 0 : PR.href) : null == PR ? void 0 : PR.href, wP, Ul),
              $host: null == PR ? void 0 : PR.host,
              $pathname: null == PR ? void 0 : PR.pathname,
              $raw_user_agent: sR.length > 1e3 ? sR.substring(0, 997) + "..." : sR,
              $browser_version: UA(sR, navigator.vendor, yP, zP),
              $browser_language: ul(),
              $browser_language_prefix: Pw(),
              $screen_height: null == bJ ? void 0 : bJ.screen.height,
              $screen_width: null == bJ ? void 0 : bJ.screen.width,
              $viewport_height: null == bJ ? void 0 : bJ.innerHeight,
              $viewport_width: null == bJ ? void 0 : bJ.innerWidth,
              $lib: fP.LIB_NAME,
              $lib_version: fP.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return fP.SDK_DIST_CHANNEL && (DP.$sdk_dist_channel = fP.SDK_DIST_CHANNEL), DP
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: PP,
              windowId: JP
            } = this.sessionManager.checkAndGetSessionAndWindowId(sP, RP.getTime(), !0);
            GP.$session_id = PP, GP.$window_id = JP
          }
          this.sessionPropsManager && QS(GP, this.sessionPropsManager.getSessionProps());
          try {
            var wP;
            if (this.sessionRecording) {
              const JP = this.sessionRecording.sdkDebugProperties,
                RP = !this._replayDebugPropertiesPaused && Fg(PP);
              for (const PP in JP)(RP || jR(Ng, PP)) && (GP[PP] = JP[PP])
            }
            GP.$sdk_debug_retry_queue_size = null === (wP = this._retryQueue) || void 0 === wP ? void 0 : wP.length
          } catch (PP) {
            GP.$sdk_debug_error_capturing_properties = String(PP)
          }
          let IP;
          if (this.requestRouter.region === wg && (GP.$lib_custom_api_host = this.config.api_host), IP = "$pageview" !== PP || sP ? "$pageleave" !== PP || sP ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(RP) : this.pageViewManager.doPageView(RP, AP), GP = QS(GP, IP), "$pageview" === PP && uJ && (GP.title = uJ.title), !TR(SP)) {
            const PP = RP.getTime() - SP;
            GP.$duration = parseFloat((PP / 1e3).toFixed(3))
          }
          sR && this.config.opt_out_useragent_filter && (GP.$browser_type = this._is_bot() ? "bot" : "browser");
          const gP = this.persistence.properties(),
            jP = this.sessionPersistence.properties(),
            vP = GP.$groups,
            yP = gP.$groups;
          nR(vP) && !DR(vP) && (GP.$groups = Lf(Lf({}, nR(yP) ? yP : {}), vP)), BS(["$referrer", "$referring_domain"], (PP => {
            PP in gP && delete jP[PP]
          }));
          const zP = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const fP of this._extensionEventPropertyProducers.slice()) try {
              QS(zP, fP())
            } catch (PP) {
              eS.error("Failed to produce browser extension event properties", PP)
            }
          GP = QS({}, lP, gP, jP, Lf(Lf({}, zP), GP)), GP.$is_identified = this._isIdentified(), HR(this.config.property_denylist) ? BS(this.config.property_denylist, (function(PP) {
            delete GP[PP]
          })) : eS.error(og + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const pP = this.config.sanitize_properties;
          pP && (eS.error(Xg), GP = pP(GP, PP));
          const xP = this._hasPersonProcessing();
          return GP.$process_person_profile = xP, xP && !sP && this._requirePersonProcessing("_calculate_event_properties"), GP
        }
        _calculate_set_once_properties(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var AP;
          if (!this.persistence || !this._hasPersonProcessing()) return PP;
          if (this._personProcessingSetOncePropertiesSent && !RP) return PP;
          const fP = this.persistence.get_initial_props(),
            sP = null === (AP = this.sessionPropsManager) || void 0 === AP ? void 0 : AP.getSetOnceProps();
          let SP = QS({}, fP, sP || {}, PP || {});
          const GP = this.config.sanitize_properties;
          return GP && (eS.error(Xg), SP = GP(SP, "$set_once")), JP && (this._personProcessingSetOncePropertiesSent = !0), DR(SP) ? void 0 : SP
        }
        register(PP, JP) {
          var RP;
          null === (RP = this.persistence) || void 0 === RP || RP.register(PP, JP)
        }
        register_once(PP, JP, RP) {
          var AP;
          null === (AP = this.persistence) || void 0 === AP || AP.register_once(PP, JP, RP)
        }
        register_for_session(PP) {
          var JP, RP;
          null === (JP = this.persistence) || void 0 === JP || JP.syncCookieProperties(), this._processCookieIdentityChange(), null === (RP = this.sessionPersistence) || void 0 === RP || RP.register(PP), Object.keys(PP).forEach((PP => this._sessionRegisteredPropKeys.add(PP))), this._persistSessionRegisteredPropKeys()
        }
        unregister(PP) {
          var JP;
          null === (JP = this.persistence) || void 0 === JP || JP.unregister(PP)
        }
        unregister_for_session(PP) {
          var JP;
          null === (JP = this.sessionPersistence) || void 0 === JP || JP.unregister(PP), this._sessionRegisteredPropKeys.delete(PP), this._persistSessionRegisteredPropKeys()
        }
        _register_single(PP, JP) {
          this.register({
            [PP]: JP
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((PP => {
            var JP;
            null === (JP = this.sessionPersistence) || void 0 === JP || JP.unregister(PP)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var PP;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (PP = this.sessionPersistence) || void 0 === PP ? void 0 : PP._disabled) || !iG._is_supported()) return void iG._remove(this._sessionRegisteredPropertiesStorageKey);
          const JP = [];
          this._sessionRegisteredPropKeys.forEach((PP => JP.push(PP))), JP.length > 0 ? iG._set(this._sessionRegisteredPropertiesStorageKey, JP) : iG._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(PP, JP) {
          var RP;
          return null === (RP = this.featureFlags) || void 0 === RP ? void 0 : RP.getFeatureFlag(PP, JP)
        }
        getFeatureFlagPayload(PP) {
          var JP;
          return null === (JP = this.featureFlags) || void 0 === JP ? void 0 : JP.getFeatureFlagPayload(PP)
        }
        getFeatureFlagResult(PP, JP) {
          var RP;
          return null === (RP = this.featureFlags) || void 0 === RP ? void 0 : RP.getFeatureFlagResult(PP, JP)
        }
        getAllFeatureFlags() {
          var PP, JP;
          return null !== (PP = null === (JP = this.featureFlags) || void 0 === JP ? void 0 : JP.getAllFeatureFlags()) && void 0 !== PP ? PP : []
        }
        isFeatureEnabled(PP, JP) {
          var RP, AP;
          return null !== (RP = null === (AP = this.featureFlags) || void 0 === AP ? void 0 : AP.isFeatureEnabled(PP, JP)) && void 0 !== RP ? RP : null == JP ? void 0 : JP.defaultValue
        }
        reloadFeatureFlags() {
          var PP;
          null === (PP = this.featureFlags) || void 0 === PP || PP.reloadFeatureFlags()
        }
        updateFlags(PP, JP, RP) {
          var AP;
          null === (AP = this.featureFlags) || void 0 === AP || AP.updateFlags(PP, JP, RP)
        }
        updateEarlyAccessFeatureEnrollment(PP, JP, RP) {
          var AP;
          null === (AP = this.featureFlags) || void 0 === AP || AP.updateEarlyAccessFeatureEnrollment(PP, JP, RP)
        }
        getEarlyAccessFeatures(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 ? arguments[2] : void 0;
          var AP;
          return null === (AP = this.featureFlags) || void 0 === AP ? void 0 : AP.getEarlyAccessFeatures(PP, JP, RP)
        }
        on(PP, JP) {
          return this._internalEventEmitter.on(PP, JP)
        }
        onFeatureFlags(PP) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(PP) : (PP([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(PP) {
          return this.surveys ? this.surveys.onSurveysLoaded(PP) : (PP([], {
            isLoaded: !1,
            error: rg
          }), () => {})
        }
        onSessionId(PP) {
          var JP, RP;
          return null !== (JP = null === (RP = this.sessionManager) || void 0 === RP ? void 0 : RP.onSessionId(PP)) && void 0 !== JP ? JP : () => {}
        }
        getSurveys(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(PP, JP) : PP([], {
            isLoaded: !1,
            error: rg
          })
        }
        getActiveMatchingSurveys(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(PP, JP) : PP([], {
            isLoaded: !1,
            error: rg
          })
        }
        onActiveMatchingSurveysChanged(PP) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(PP) : (PP([], {
            isLoaded: !1,
            error: rg
          }), () => {})
        }
        renderSurvey(PP, JP) {
          var RP;
          null === (RP = this.surveys) || void 0 === RP || RP.renderSurvey(PP, JP)
        }
        displaySurvey(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xg;
          var RP;
          null === (RP = this.surveys) || void 0 === RP || RP.displaySurvey(PP, JP)
        }
        cancelPendingSurvey(PP) {
          var JP;
          null === (JP = this.surveys) || void 0 === JP || JP.cancelPendingSurvey(PP)
        }
        canRenderSurvey(PP) {
          var JP, RP;
          return null !== (JP = null === (RP = this.surveys) || void 0 === RP ? void 0 : RP.canRenderSurvey(PP)) && void 0 !== JP ? JP : {
            visible: !1,
            disabledReason: rg
          }
        }
        canRenderSurveyAsync(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var RP, AP;
          return null !== (RP = null === (AP = this.surveys) || void 0 === AP ? void 0 : AP.canRenderSurveyAsync(PP, JP)) && void 0 !== RP ? RP : Promise.resolve({
            visible: !1,
            disabledReason: rg
          })
        }
        _validateIdentifyId(PP) {
          return !PP || aR(PP) ? (eS.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === PP ? (eS.critical(`The string "${PP}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(PP.toLowerCase()) && !["undefined", "null"].includes(PP.toLowerCase()) || (eS.critical(`The string "${PP}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(PP, JP, RP) {
          if (!this.__loaded || !this.persistence) return eS.uninitializedWarning("posthog.identify");
          if (WR(PP) && (PP = PP.toString(), eS.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(PP)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const AP = this.get_distinct_id(),
            fP = this.persistence.syncCookieProperties() && this.get_distinct_id() !== AP,
            sP = this._processCookieIdentityChange(!1),
            SP = this.persistence._beginCookieSyncSuppression();
          let GP = !1;
          try {
            const AP = this.get_distinct_id();
            this.register({
              $user_id: PP
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: AP
            }, ""), PP !== AP && PP !== this.get_property("__alias") && (this.unregister(YP), this.register({
              distinct_id: PP
            }));
            const SP = (this.persistence.get_property("$user_state") || "anonymous") === dJ,
              wP = PP !== AP,
              IP = !wP && SP;
            if (wP && SP) {
              var lP;
              const fP = this.config.reuseAnonymousId ? {
                distinct_id: PP
              } : {
                distinct_id: PP,
                $anon_distinct_id: AP
              };
              this.persistence.set_property(LJ, KJ), this.setPersonPropertiesForFlags({
                $set: JP || {},
                $set_once: RP || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", fP, {
                $set: JP || {},
                $set_once: RP || {}
              }) && (this._cachedPersonProperties = lg(PP, JP, RP)), null === (lP = this.featureFlags) || void 0 === lP || lP.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : AP)
            } else if (IP) {
              this.persistence.set_property(LJ, KJ);
              const AP = JP || {},
                fP = RP || {};
              this.setPersonPropertiesForFlags({
                $set: AP,
                $set_once: fP
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: AP,
                $set_once: fP
              }) && (this._cachedPersonProperties = lg(PP, JP, RP))
            } else(JP || RP) && this.setPersonProperties(JP, RP);
            wP || fP || sP ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(pP)) : IP && (JP || RP) && this.reloadFeatureFlags(), GP = !0
          } finally {
            SP && this.persistence._endCookieSyncSuppression(GP)
          }
        }
        setPersonProperties(PP, JP) {
          if (!PP && !JP) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const RP = lg(this.get_distinct_id(), PP, JP);
          this._cachedPersonProperties !== RP ? (this.setPersonPropertiesForFlags({
            $set: PP || {},
            $set_once: JP || {}
          }, !0), this.capture("$set", {
            $set: PP || {},
            $set_once: JP || {}
          }) && (this._cachedPersonProperties = RP)) : eS.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(PP) {
          var JP;
          const RP = (HR(PP) ? PP : [PP]).filter((PP => hR(PP) && PP.length > 0));
          0 !== RP.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (JP = this.featureFlags) || void 0 === JP || JP.unsetPersonPropertiesForFlags(RP, !0), this.capture("$set", {
            $unset: RP
          }), this._cachedPersonProperties = null)
        }
        group(PP, JP, RP) {
          var AP;
          if (!PP || !JP) return void eS.error("posthog.group requires a group type and group key");
          null === (AP = this.persistence) || void 0 === AP || AP.syncCookieProperties(), this._processCookieIdentityChange();
          const fP = this.getGroups(),
            sP = fP[PP] !== JP;
          if (sP && this.resetGroupPropertiesForFlags(PP), this.register({
              $groups: Lf(Lf({}, fP), {}, {
                [PP]: JP
              })
            }), (sP || RP) && this._hasPersonProcessing()) {
            const AP = {
              $group_type: PP,
              $group_key: JP
            };
            RP && (AP.$group_set = RP), this.capture(tJ, AP)
          }
          RP && this.setGroupPropertiesForFlags({
            [PP]: RP
          }), sP && !RP && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var RP;
          null === (RP = this.featureFlags) || void 0 === RP || RP.setPersonPropertiesForFlags(PP, JP)
        }
        resetPersonPropertiesForFlags() {
          let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var JP;
          null === (JP = this.featureFlags) || void 0 === JP || JP.resetPersonPropertiesForFlags(PP)
        }
        setGroupPropertiesForFlags(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var RP;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (RP = this.featureFlags) || void 0 === RP || RP.setGroupPropertiesForFlags(PP, JP))
        }
        resetGroupPropertiesForFlags(PP) {
          var JP;
          null === (JP = this.featureFlags) || void 0 === JP || JP.resetGroupPropertiesForFlags(PP)
        }
        reset(PP) {
          const JP = OR(PP) ? PP : null == PP ? void 0 : PP.resetDeviceID,
            RP = OR(PP) || null == PP ? void 0 : PP.bootstrap;
          this._reset(JP, !1, RP)
        }
        _reset(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            RP = arguments.length > 2 ? arguments[2] : void 0;
          var AP, fP, sP, SP, GP, lP;
          if (eS.info("reset"), !this.__loaded) return eS.uninitializedWarning("posthog.reset");
          const wP = null == RP ? void 0 : RP.sessionID;
          this.config.bootstrap = RP || (null === (AP = this._originalUserConfig) || void 0 === AP ? void 0 : AP.bootstrap) || {}, null === (fP = this.featureFlags) || void 0 === fP || null === (sP = fP.updateConfig) || void 0 === sP || sP.call(fP, this.config, this._shouldDisableFlags());
          const IP = this.get_property(hP),
            gP = this.get_property(aP),
            jP = this.get_property(QP);
          null === (SP = this.sessionRecording) || void 0 === SP || SP.flushBeforeIdentityReset();
          const vP = this.is_capturing();
          JP || this.consent.reset(), JP || !vP || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const yP = null === (GP = this.persistence) || void 0 === GP || null === (lP = GP._beginCookieSyncSuppression) || void 0 === lP ? void 0 : lP.call(GP),
            zP = this._isConsentTransition;
          this._isConsentTransition = zP || JP;
          let pP = !1;
          try {
            var xP, LP, HP, ZP, nP, DP, TP, YP, iP, WP, mP, OP, rP;
            if (null === (xP = this.persistence) || void 0 === xP || xP.clear(), null === (LP = this.sessionPersistence) || void 0 === LP || LP.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), TR(jP) || null === (WP = this.persistence) || void 0 === WP || WP.register({
                $session_recording_remote_config: jP
              }), null === (HP = this.surveys) || void 0 === HP || HP.reset(), null === (ZP = this.featureFlags) || void 0 === ZP || ZP.reset(), null === (nP = this.conversations) || void 0 === nP || nP.reset(), null === (DP = this.logs) || void 0 === DP || DP.reset(), null === (TP = this.metrics) || void 0 === TP || TP.reset(), null === (YP = this.persistence) || void 0 === YP || YP.set_property("$user_state", "anonymous"), null === (iP = this.sessionManager) || void 0 === iP || iP.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: aJ,
              $device_id: null
            }, "");
            else {
              const JP = this.config.get_device_id(SG());
              this.register_once({
                distinct_id: JP,
                $device_id: PP ? JP : IP
              }, ""), PP || TR(gP) || this.register({
                [aP]: gP
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), RP && (RP.distinctID && !this._inCookielessMode() && (null === (rP = this.persistence) || void 0 === rP || rP.set_property("$user_state", RP.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: RP.distinctID
              })), null === (mP = this.featureFlags) || void 0 === mP || mP.initialize(), !iR(wP) && !(null === (OP = this.sessionManager) || void 0 === OP ? void 0 : OP.setBootstrapSessionId(wP, !0)))) {
              const PP = Lf({}, RP);
              delete PP.sessionID, this.config.bootstrap = PP
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, pP = !0
          } finally {
            var XP, oP;
            this._isConsentTransition = zP, yP && (null === (XP = this.persistence) || void 0 === XP || null === (oP = XP._endCookieSyncSuppression) || void 0 === oP || oP.call(XP, pP))
          }
          this.reloadFeatureFlags()
        }
        shutdown(PP) {
          var JP = this;
          return BR((function*() {
            if (!JP.__loaded) return void eS.uninitializedWarning("posthog.shutdown");
            JP._isShutdown = !0, clearTimeout(JP._extensionInitTimeout), JP._extensionInitTimeout = void 0;
            const PP = JP._featureFlagsReloadingUnsubscribe;
            JP._featureFlagsReloadingUnsubscribe = void 0;
            for (const RP of [() => {
                var PP;
                return null === (PP = JP.sessionRecording) || void 0 === PP ? void 0 : PP.dispose()
              }, () => {
                var PP;
                return null === (PP = JP.logs) || void 0 === PP ? void 0 : PP.flushLogs("sendBeacon")
              }, () => {
                var PP;
                return null === (PP = JP.metrics) || void 0 === PP ? void 0 : PP.flush("sendBeacon")
              }, () => {
                var PP;
                return null === (PP = JP.metrics) || void 0 === PP ? void 0 : PP.dispose()
              }, () => {
                var PP;
                return null === (PP = JP.logs) || void 0 === PP ? void 0 : PP.dispose()
              }, () => {
                var PP;
                return null === (PP = JP.surveys) || void 0 === PP ? void 0 : PP.dispose()
              }, () => {
                var PP;
                return null === (PP = JP.autocapture) || void 0 === PP ? void 0 : PP.dispose()
              }, () => null == PP ? void 0 : PP(), () => {
                var PP;
                return null === (PP = JP._requestQueue) || void 0 === PP ? void 0 : PP.unload()
              }, () => {
                var PP;
                return null === (PP = JP._retryQueue) || void 0 === PP ? void 0 : PP.unload()
              }, () => {
                var PP;
                return null === (PP = JP.featureFlags) || void 0 === PP ? void 0 : PP.destroy()
              }, () => {
                var PP;
                return null === (PP = JP.persistence) || void 0 === PP ? void 0 : PP.destroy()
              }, () => {
                var PP;
                return null === (PP = JP.sessionPersistence) || void 0 === PP ? void 0 : PP.destroy()
              }]) try {
              const PP = RP();
              PP && ZR(PP.then) && PP.then(void 0, (PP => {
                eS.error("Error during shutdown", PP)
              }))
            } catch (PP) {
              eS.error("Error during shutdown", PP)
            }
          }))()
        }
        setIdentity(PP, JP) {
          var RP;
          delete this.config.identity_claims, this.config.identity_distinct_id = PP, this.config.identity_hash = JP, this.alias(PP), null === (RP = this.conversations) || void 0 === RP || RP._onIdentityChanged()
        }
        clearIdentity() {
          var PP;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (PP = this.conversations) || void 0 === PP || PP._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var PP, JP;
          return null !== (PP = null === (JP = this.sessionManager) || void 0 === JP ? void 0 : JP.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== PP ? PP : ""
        }
        get_session_replay_url(PP) {
          if (!this.sessionManager) return "";
          const {
            sessionId: JP,
            sessionStartTimestamp: RP
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let AP = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${JP}`);
          if ((null == PP ? void 0 : PP.withTimestamp) && RP) {
            var fP;
            const JP = null !== (fP = PP.timestampLookBack) && void 0 !== fP ? fP : 10;
            if (!RP) return AP;
            AP += `?t=${Math.max(Math.floor(((new Date).getTime()-RP)/1e3)-JP,0)}`
          }
          return AP
        }
        alias(PP, JP) {
          return PP === this.get_property("$people_distinct_id") ? (eS.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (TR(JP) && (JP = this.get_distinct_id()), PP !== JP ? (this._register_single(YP, PP), this.capture("$create_alias", {
            alias: PP,
            distinct_id: JP
          })) : (eS.warn("alias matches current distinct_id - skipping api call."), this.identify(PP), -1)) : void 0
        }
        set_config(PP) {
          const JP = Lf({}, this.config);
          if (nR(PP)) {
            var RP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP;
            QS(this.config, Mg(PP));
            const nP = this._is_persistence_disabled();
            if (this.persistence) {
              const PP = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var xP, LP;
              if (PP && this.sessionPersistence !== this.persistence && (null === (xP = this.sessionPersistence) || void 0 === xP || xP.remove(), null === (LP = this.sessionPersistence) || void 0 === LP || LP.destroy()), this.persistence.update_config(this.config, JP, nP), PP) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Lw(Lf(Lf({}, this.config), {}, {
                persistence: "sessionStorage"
              }), nP, !1);
              else {
                var HP;
                null === (HP = this.sessionPersistence) || void 0 === HP || HP.update_config(Lf(Lf({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Lf(Lf({}, JP), {}, {
                  persistence: "sessionStorage"
                }), nP)
              }
            }
            const DP = this._checkLocalStorageForDebug(this.config.debug);
            var ZP;
            OR(DP) && (this.config.debug = DP), OR(this.config.debug) && (this.config.debug ? (sP.DEBUG = !0, vG._is_supported() && vG._set("ph_debug", !0), eS.info("set_config", {
              config: PP,
              oldConfig: JP,
              newConfig: Lf({}, this.config)
            })) : (sP.DEBUG = !1, vG._is_supported() && vG._remove("ph_debug"))), null === (RP = this.featureFlags) || void 0 === RP || null === (AP = RP.updateConfig) || void 0 === AP || AP.call(RP, this.config, this._shouldDisableFlags()), null === (fP = this.exceptionObserver) || void 0 === fP || fP.onConfigChange(), null === (SP = this.exceptions) || void 0 === SP || SP.onConfigChange(), null === (GP = this.metrics) || void 0 === GP || GP.onConfigChange(), null === (lP = this.webMCP) || void 0 === lP || lP.startIfEnabled(), null === (wP = this.sessionRecording) || void 0 === wP || wP.startIfEnabledOrStop(), null === (IP = this.tracingHeaders) || void 0 === IP || IP.startIfEnabledOrStop(), null === (gP = this.autocapture) || void 0 === gP || gP.startIfEnabled(), null === (jP = this.heatmaps) || void 0 === jP || jP.startIfEnabled(), ("capture_pageview" in PP || "disable_capture_url_hashes" in PP) && (null === (ZP = this.historyAutocapture) || void 0 === ZP || ZP.startIfEnabledOrStop()), null === (vP = this.exceptionObserver) || void 0 === vP || vP.startIfEnabledOrStop(), null === (yP = this.deadClicksAutocapture) || void 0 === yP || yP.startIfEnabledOrStop(), null === (zP = this.surveys) || void 0 === zP || zP.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (pP = this.externalIntegrations) || void 0 === pP || pP.startIfEnabledOrStop(), !JP.segment && this.config.segment && this.persistence && Yl(this, mg, !1)
          }
        }
        _overrideSDKInfo(PP, JP) {
          sP.LIB_NAME = PP, sP.LIB_VERSION = JP
        }
        startSessionRecording(PP) {
          const JP = !0 === PP,
            RP = {
              sampling: JP || !!(null == PP ? void 0 : PP.sampling),
              linked_flag: JP || !!(null == PP ? void 0 : PP.linked_flag),
              url_trigger: JP || !!(null == PP ? void 0 : PP.url_trigger),
              event_trigger: JP || !!(null == PP ? void 0 : PP.event_trigger)
            };
          var AP, fP, sP, SP, GP;
          Object.values(RP).some(Boolean) && (null === (AP = this.sessionManager) || void 0 === AP || AP.checkAndGetSessionAndWindowId(), RP.sampling && (null === (fP = this.sessionRecording) || void 0 === fP || fP.overrideSampling()), RP.linked_flag && (null === (sP = this.sessionRecording) || void 0 === sP || sP.overrideLinkedFlag()), RP.url_trigger && (null === (SP = this.sessionRecording) || void 0 === SP || SP.overrideTrigger("url")), RP.event_trigger && (null === (GP = this.sessionRecording) || void 0 === GP || GP.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var PP;
          return !!(null === (PP = this.sessionRecording) || void 0 === PP ? void 0 : PP.started)
        }
        captureException(PP, JP) {
          try {
            if (!this.exceptions) return;
            const RP = this.exceptions.buildProperties(PP, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Lf(Lf({}, RP), JP))
          } catch (PP) {
            return
          }
        }
        addExceptionStep(PP, JP) {
          var RP;
          null === (RP = this.exceptions) || void 0 === RP || RP.addExceptionStep(PP, JP)
        }
        captureLog(PP) {
          var JP;
          null === (JP = this.logs) || void 0 === JP || JP.captureLog(PP)
        }
        get logger() {
          var JP, RP;
          return null !== (JP = null === (RP = this.logs) || void 0 === RP ? void 0 : RP.logger) && void 0 !== JP ? JP : PP._noopLogger
        }
        startExceptionAutocapture(PP) {
          this.set_config({
            capture_exceptions: null == PP || PP
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(PP) {
          var JP, RP;
          return null !== (JP = null === (RP = this.toolbar) || void 0 === RP ? void 0 : RP.loadToolbar(PP)) && void 0 !== JP && JP
        }
        get_property(PP) {
          var JP;
          return null === (JP = this.persistence) || void 0 === JP ? void 0 : JP.props[PP]
        }
        getSessionProperty(PP) {
          var JP;
          return null === (JP = this.sessionPersistence) || void 0 === JP ? void 0 : JP.props[PP]
        }
        toString() {
          var PP;
          let JP = null !== (PP = this.config.name) && void 0 !== PP ? PP : Kg;
          return JP !== Kg && (JP = "posthog." + JP), JP
        }
        _isIdentified() {
          var PP, JP;
          return "identified" === (null === (PP = this.persistence) || void 0 === PP ? void 0 : PP.get_property("$user_state")) || "identified" === (null === (JP = this.sessionPersistence) || void 0 === JP ? void 0 : JP.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var PP, JP;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && DR(this.getGroups()) && !(null === (PP = this.persistence) || void 0 === PP || null === (PP = PP.props) || void 0 === PP ? void 0 : PP.__alias) && !(null === (JP = this.persistence) || void 0 === JP || null === (JP = JP.props) || void 0 === JP ? void 0 : JP.$epp))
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
        _requirePersonProcessing(PP) {
          return "never" === this.config.person_profiles ? (eS.error(PP + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(hJ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const PP = this.consent.isOptedOut();
          return this.config.disable_persistence || PP && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var PP, JP;
          const RP = this._is_persistence_disabled();
          var AP, fP, sP;
          return this.is_capturing() || null === (AP = this.logs) || void 0 === AP || AP._onOptOut(), (null === (PP = this.persistence) || void 0 === PP ? void 0 : PP._disabled) !== RP && (null === (fP = this.persistence) || void 0 === fP || fP.set_disabled(RP)), (null === (JP = this.sessionPersistence) || void 0 === JP ? void 0 : JP._disabled) !== RP && (null === (sP = this.sessionPersistence) || void 0 === sP || sP.set_disabled(RP)), this._persistSessionRegisteredPropKeys(), RP
        }
        opt_in_capturing(JP) {
          var RP;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var AP, fP, sP, SP, GP, lP;
              null === (AP = this.sessionRecording) || void 0 === AP || AP.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (fP = this.sessionManager) || void 0 === fP || fP.destroy(), null === (sP = this.pageViewManager) || void 0 === sP || sP.destroy(), this.sessionManager = new uI(this), this.pageViewManager = new Ol(this), this.persistence && (this.sessionPropsManager = new tI(this, this.sessionManager, this.persistence));
              const JP = null !== (SP = null === (GP = this.config.__extensionClasses) || void 0 === GP ? void 0 : GP.sessionRecording) && void 0 !== SP ? SP : null === (lP = PP.__defaultExtensionClasses) || void 0 === lP ? void 0 : lP.sessionRecording;
              var wP, IP;
              JP && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new JP(this)), this._lastRemoteConfig && (null === (wP = this.sessionRecording) || void 0 === wP || null === (IP = wP.onRemoteConfig) || void 0 === IP || IP.call(wP, this._lastRemoteConfig)))
            }
            var gP, jP;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (RP = this.sessionRecording) || void 0 === RP || RP.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (gP = this.surveys) || void 0 === gP || gP.loadIfEnabled()), (TR(null == JP ? void 0 : JP.captureEventName) || (null == JP ? void 0 : JP.captureEventName)) && this.capture(null !== (jP = null == JP ? void 0 : JP.captureEventName) && void 0 !== jP ? jP : "$opt_in", null == JP ? void 0 : JP.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else eS.warn(Og)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : eS.warn(Og)
        }
        _enterCookielessMode() {
          var PP, JP;
          const RP = this.sessionRecording;
          null == RP || RP.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: aJ,
            $device_id: null
          }), this._removeExtension(RP), this.sessionRecording = void 0, null === (PP = this.sessionManager) || void 0 === PP || PP.destroy(), null === (JP = this.pageViewManager) || void 0 === JP || JP.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const PP = this.consent.consent;
          return 1 === PP ? "granted" : 0 === PP ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return EJ ? Pg(EJ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          uJ && ("visible" === uJ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(CJ, {
            title: uJ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (uJ.removeEventListener(nP, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), ES(uJ, nP, this._visibilityStateListener)))
        }
        debug(PP) {
          !1 === PP ? (null == bJ || bJ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == bJ || bJ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const PP = this._originalUserConfig || {};
          return "advanced_disable_flags" in PP ? !!PP.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (eS.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(PP, JP, RP, AP, fP) {
            const sP = JP in PP && !iR(PP[JP]),
              SP = RP in PP && !iR(PP[RP]);
            return sP ? PP[JP] : !!SP && (fP && fP.warn(`Config field '${RP}' is deprecated. Please use '${JP}' instead. The old field will be removed in a future major version.`), PP[RP])
          }(PP, "advanced_disable_flags", "advanced_disable_decide", 0, eS)
        }
        _runBeforeSend(PP) {
          var JP;
          if (iR(this.config.before_send)) return PP;
          const RP = Object.keys(null !== (JP = PP.properties) && void 0 !== JP ? JP : {}).filter(XR),
            AP = HR(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let fP = PP;
          for (const sP of AP) try {
            if (fP = sP(fP), iR(fP)) {
              const JP = `Event '${PP.event}' was rejected in beforeSend function`;
              return rR(PP.event) ? eS.warn(`${JP}. This can cause unexpected behavior.`) : eS.info(JP), null
            }
            fP.properties && !DR(fP.properties) || eS.warn(`Event '${PP.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (JP) {
            return eS.error(`Error in beforeSend function for event '${PP.event}':`, JP), null
          }
          for (const sP of RP)
            if (fP.properties && iR(fP.properties[sP])) return eS.warn(`Event '${PP.event}' had its '${sP}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return fP
        }
        getPageViewId() {
          var PP;
          return null === (PP = this.pageViewManager._currentPageview) || void 0 === PP ? void 0 : PP.pageViewId
        }
        captureTraceFeedback(PP, JP) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(PP),
            $ai_feedback_text: JP
          })
        }
        captureTraceMetric(PP, JP, RP) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(PP),
            $ai_metric_name: JP,
            $ai_metric_value: String(RP)
          })
        }
        _checkLocalStorageForDebug(PP) {
          const JP = OR(PP) && !PP,
            RP = vG._is_supported() && "true" === vG._get("ph_debug");
          return !JP && (!!RP || PP)
        }
      };
    tg.__defaultExtensionClasses = {}, tg._noopLogger = (() => {
        const PP = () => {};
        return {
          trace: PP,
          debug: PP,
          info: PP,
          warn: PP,
          error: PP,
          fatal: PP
        }
      })(),
      function(PP, JP) {
        for (let RP = 0; JP.length > RP; RP++) PP.prototype[JP[RP]] = MS(PP.prototype[JP[RP]])
      }(tg, ["identify"]);
    var bg = class {
      constructor(PP) {
        this.disabled = !1 === PP;
        const JP = nR(PP) ? PP : {};
        this.thresholdPx = JP.threshold_px || 30, this.timeoutMs = JP.timeout_ms || 1e3, this.clickCount = JP.click_count || 3, this.clicks = []
      }
      isRageClick(PP, JP, RP) {
        if (this.disabled) return !1;
        const AP = this.clicks[this.clicks.length - 1];
        if (AP && Math.abs(PP - AP.x) + Math.abs(JP - AP.y) < this.thresholdPx && this.timeoutMs > RP - AP.timestamp) {
          if (this.clicks.push({
              x: PP,
              y: JP,
              timestamp: RP
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: PP,
          y: JP,
          timestamp: RP
        }];
        return !1
      }
    };
    const Vg = "$copy_autocapture",
      Eg = dS("[AutoCapture]");

    function ug(PP, JP) {
      return JP.length > PP ? JP.slice(0, PP) + "..." : JP
    }

    function Pj(PP) {
      if (PP.previousElementSibling) return PP.previousElementSibling;
      let JP = PP;
      do {
        JP = JP.previousSibling
      } while (JP && !rG(JP));
      return JP
    }
    var Jj = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(PP) {
          var JP;
          if (!Gl(PP)) return !0;
          const RP = null !== (JP = this._refreshConfig().css_selector_ignorelist) && void 0 !== JP ? JP : MG,
            AP = new Set;
          let fP = PP;
          for (; fP;) {
            if (AP.size >= 1e3 || AP.has(fP)) return !0;
            AP.add(fP);
            const PP = fP,
              JP = kG(PP);
            if (jR(JP, "ph-no-capture") || jR(JP, "ph-sensitive") || ll(PP) || RP.some((JP => BG(PP, JP)))) return !0;
            const sP = fP.parentNode;
            fP = NG(sP) ? sP.host : sP && rG(sP) ? sP : null
          }
          return !1
        }
        _trackPointer(PP) {
          if (!this.isEnabled || "pointercancel" === PP.type) return void this._clearPointer();
          if ("pointerdown" === PP.type) {
            this._clearPointer();
            const RP = dG(PP);
            var JP;
            return void(PP.isPrimary && 0 === PP.button && !PP.ctrlKey && RP && rG(RP) && (this._pointerDown = {
              target: RP,
              excluded: this._isExcludedPointerTarget(RP),
              id: PP.pointerId,
              x: PP.clientX,
              y: PP.clientY,
              released: !1,
              distinctId: null === (JP = this._client) || void 0 === JP ? void 0 : JP.distinctId
            }))
          }
          const RP = this._pointerDown;
          RP && (PP.pointerId !== RP.id || Math.abs(PP.clientX - RP.x) > 5 || Math.abs(PP.clientY - RP.y) > 5 ? this._clearPointer() : "pointerup" === PP.type && (RP.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(PP) {
          var JP;
          const RP = this._pointerDown;
          this._clearPointer();
          const AP = dG(PP);
          if ((null == RP ? void 0 : RP.released) && RP.target.isConnected && RP.distinctId === (null === (JP = this._client) || void 0 === JP ? void 0 : JP.distinctId) && PP.pointerId === RP.id && (PP.detail > 0 || "touch" === PP.pointerType || "pen" === PP.pointerType) && 0 === PP.button && 5 >= Math.abs(PP.clientX - RP.x) && 5 >= Math.abs(PP.clientY - RP.y) && AP && (XG(AP, "html") || XG(AP, "body"))) {
            var fP;
            if (RP.excluded) return null;
            const PP = null !== (fP = this._refreshConfig().css_selector_ignorelist) && void 0 !== fP ? fP : MG;
            return [AP, null == uJ ? void 0 : uJ.documentElement, null == uJ ? void 0 : uJ.body].some((JP => {
              if (!JP) return !1;
              const RP = kG(JP);
              return jR(RP, "ph-no-capture") || jR(RP, "ph-sensitive") || !Gl(JP) || ll(JP) || PP.some((PP => BG(JP, PP)))
            })) ? null : RP.target
          }
        }
        constructor(PP) {
          this._configSource = PP, this.name = ng, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new bg(this._config.rageclick), this._elementSelectors = null
        }
        setup(PP) {
          this._compileUrlPatterns(), this._client = PP;
          const JP = PP.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? JP.dispose() : (this._remoteConfigSubscription = JP, this.startIfEnabled())
        }
        dispose() {
          var PP;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var PP, JP;
          return this._refreshConfig(), this._config.url_allowlist = null === (PP = this._config.url_allowlist) || void 0 === PP ? void 0 : PP.map((PP => new RegExp(PP))), this._config.url_ignorelist = null === (JP = this._config.url_ignorelist) || void 0 === JP ? void 0 : JP.map((PP => new RegExp(PP))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Eg.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!bJ || !uJ) return;
          const PP = this._domEventHandler = PP => {
            PP = PP || (null == bJ ? void 0 : bJ.event);
            try {
              if ("blur" === PP.type) return void this._clearPointer();
              if (0 === PP.type.indexOf("pointer")) return void this._trackPointer(PP);
              const JP = "click" === PP.type ? this._recoverClickTarget(PP) : void 0;
              if (YR(JP)) return;
              this._captureEvent(PP, "$autocapture", JP)
            } catch (PP) {
              Eg.error("Failed to capture event", PP)
            }
          };
          if (ES(bJ, "blur", PP), ES(uJ, "submit", PP, {
              capture: !0
            }), ES(uJ, "change", PP, {
              capture: !0
            }), ES(uJ, "click", PP, {
              capture: !0
            }), BS(["pointerdown", "pointermove", "pointerup", "pointercancel"], (JP => {
              ES(uJ, JP, PP, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const PP = this._copiedTextHandler = PP => {
              PP = PP || (null == bJ ? void 0 : bJ.event);
              try {
                this._captureEvent(PP, Vg)
              } catch (PP) {
                Eg.error("Failed to capture clipboard event", PP)
              }
            };
            ES(uJ, "copy", PP, {
              capture: !0
            }), ES(uJ, "cut", PP, {
              capture: !0
            }), ES(uJ, "paste", PP, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == bJ || bJ.removeEventListener("blur", this._domEventHandler), BS(["pointerdown", "pointermove", "pointerup", "pointercancel"], (PP => {
            null == uJ || uJ.removeEventListener(PP, this._domEventHandler, !0)
          })), null == uJ || uJ.removeEventListener("submit", this._domEventHandler, !0), null == uJ || uJ.removeEventListener("change", this._domEventHandler, !0), null == uJ || uJ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == uJ || uJ.removeEventListener("copy", this._copiedTextHandler, !0), null == uJ || uJ.removeEventListener("cut", this._copiedTextHandler, !0), null == uJ || uJ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(PP) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !PP.ok) return void this.startIfEnabled();
          const JP = PP.config;
          JP.elementsChainAsString && (this._elementsChainAsString = JP.elementsChainAsString);
          const RP = JP.autocapture_opt_out;
          var AP;
          OR(RP) && (null === (AP = this._client) || void 0 === AP || AP.kv.set("$autocapture_disabled_server_side", RP), this._isDisabledServerSide = RP), this.startIfEnabled()
        }
        setElementSelectors(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          PP.size ? this._elementSelectorsByOwner.set(JP, new Set(PP)) : this._elementSelectorsByOwner.delete(JP);
          const RP = new Set;
          this._elementSelectorsByOwner.forEach((PP => {
            PP.forEach((PP => RP.add(PP)))
          })), this._elementSelectors = RP
        }
        getElementSelectors(PP, JP) {
          var RP;
          const AP = [];
          return null === (RP = this._elementSelectors) || void 0 === RP || RP.forEach((RP => {
            const fP = null == uJ ? void 0 : uJ.querySelectorAll(RP);
            null == fP || fP.forEach((fP => {
              PP !== fP && JP !== fP || jR(AP, RP) || AP.push(RP)
            }))
          })), AP
        }
        get isEnabled() {
          var PP, JP;
          if (this._disposed) return !1;
          const RP = null === (PP = this._client) || void 0 === PP ? void 0 : PP.kv.get(oP),
            AP = this._isDisabledServerSide,
            fP = this._refreshConfig();
          if (!fP.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const sP = fP.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (YR(AP) && !OR(RP) && !sP) return !1;
          const SP = null !== (JP = this._isDisabledServerSide) && void 0 !== JP ? JP : !!RP;
          return !!fP.enabled && !SP
        }
        _captureEvent(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            RP = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let AP = RP || dG(PP);
          oG(AP) && (AP = AP.parentNode || null);
          const fP = this._compileUrlPatterns();
          var sP;
          "$autocapture" === JP && "click" === PP.type && PP instanceof MouseEvent && fP.rageclick && (null === (sP = this.rageclicks) || void 0 === sP ? void 0 : sP.isRageClick(PP.clientX, PP.clientY, PP.timeStamp || (new Date).getTime())) && fl(AP, fP.rageclick) && this._captureEvent(PP, "$rageclick", RP);
          const SP = JP === Vg,
            GP = SP ? Lf(Lf({}, fP), {}, {
              dom_event_allowlist: void 0
            }) : fP;
          if (AP && function(PP, JP, RP, AP, fP, sP) {
              var SP;
              if (!bJ || sl(PP)) return !1;
              if ((null == RP ? void 0 : RP.url_allowlist) && !FG(RP.url_allowlist, sP)) return !1;
              if ((null == RP ? void 0 : RP.url_ignorelist) && FG(RP.url_ignorelist, sP)) return !1;
              if (null == RP ? void 0 : RP.dom_event_allowlist) {
                const PP = RP.dom_event_allowlist;
                if (PP && !PP.some((PP => JP.type === PP))) return !1
              }
              const {
                parentIsUsefulElement: GP,
                targetElementList: lP
              } = Sl(PP, AP);
              if (! function(PP, JP) {
                  const RP = null == JP ? void 0 : JP.element_allowlist;
                  if (TR(RP)) return !0;
                  for (const AP of PP)
                    if (RP.some((PP => AP.tagName.toLowerCase() === PP))) return !0;
                  return !1
                }(lP, RP)) return !1;
              if (!QG(lP, null == RP ? void 0 : RP.css_selector_allowlist)) return !1;
              if (QG(lP, null !== (SP = null == RP ? void 0 : RP.css_selector_ignorelist) && void 0 !== SP ? SP : MG)) return !1;
              try {
                const RP = bJ.getComputedStyle(PP);
                if (RP && "pointer" === RP.getPropertyValue("cursor") && "click" === JP.type) return !0
              } catch (PP) {}
              const wP = PP.tagName.toLowerCase();
              switch (wP) {
                case "html":
                  return !1;
                case "form":
                  return (fP || ["submit"]).indexOf(JP.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (fP || ["change", "click"]).indexOf(JP.type) >= 0;
                default:
                  return GP ? (fP || ["click"]).indexOf(JP.type) >= 0 : (fP || ["click"]).indexOf(JP.type) >= 0 && (KG.indexOf(wP) > -1 || "true" === PP.getAttribute("contenteditable"))
              }
            }(AP, PP, GP, SP, SP ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: fP.getCurrentUrl
              }
            })) {
            var lP;
            const {
              props: RP,
              explicitNoCapture: sP,
              target: SP
            } = function(PP, JP) {
              let {
                e: RP,
                maskAllElementAttributes: AP,
                maskAllText: fP,
                elementAttributeIgnoreList: sP,
                elementsChainAsString: SP,
                disableCaptureUrlHashes: GP
              } = JP;
              var lP, wP;
              if (!rG(PP)) return {
                props: {}
              };
              const IP = [PP],
                gP = new Set([PP]);
              let jP = PP;
              for (; jP.parentNode && !XG(jP, "body") && 1e3 > IP.length;)
                if (NG(jP.parentNode)) {
                  const PP = jP.parentNode.host;
                  if (gP.has(PP)) break;
                  gP.add(PP), IP.push(PP), jP = PP
                } else {
                  if (!rG(jP.parentNode)) break;
                  if (gP.has(jP.parentNode)) break;
                  gP.add(jP.parentNode), IP.push(jP.parentNode), jP = jP.parentNode
                } const vP = "click" === RP.type && "http://www.w3.org/2000/svg" === PP.namespaceURI ? IP.findIndex((PP => XG(PP, "button") || XG(PP, "a"))) : -1;
              vP > 0 && (fP = fP || IP.slice(0, vP + 1).some((PP => !Gl(PP) || ll(PP))));
              const yP = [],
                zP = {};
              let pP, xP = !1,
                LP = !1;
              if (BS(IP, (PP => {
                  const JP = Gl(PP);
                  if (XG(PP, "a") && !AP && !(null == sP ? void 0 : sP.includes("href"))) {
                    const RP = PP.getAttribute("href");
                    xP = !!(JP && RP && pl(RP)) && (GP ? If(RP) : RP)
                  }
                  jR(kG(PP), "ph-no-capture") && (LP = !0), yP.push(function(PP, JP, RP, AP) {
                    let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const sP = PP.tagName.toLowerCase(),
                      SP = {
                        tag_name: sP
                      };
                    KG.indexOf(sP) > -1 && !RP && (SP.$el_text = "a" === sP.toLowerCase() || "button" === sP.toLowerCase() ? ug(1024, xl(PP)) : ug(1024, eG(PP)));
                    const GP = kG(PP);
                    JP || (null == AP ? void 0 : AP.includes("class")) || 0 >= GP.length || (SP.classes = GP.filter((function(PP) {
                      return "" !== PP
                    }))), BS(PP.attributes, (function(RP) {
                      var sP;
                      if ((!ll(PP) || -1 !== ["name", "id", "class", "aria-label"].indexOf(RP.name)) && !(null == AP ? void 0 : AP.includes(RP.name)) && !JP && pl(RP.value) && (!hR(sP = RP.name) || "_ngcontent" !== sP.substring(0, 10) && "_nghost" !== sP.substring(0, 7))) {
                        let PP = RP.value;
                        "class" === RP.name && (PP = cG(PP).join(" ")), SP["attr__" + RP.name] = ug(1024, "href" === RP.name && fP ? If(PP) : PP)
                      }
                    }));
                    let lP = 1,
                      wP = 1,
                      IP = PP;
                    for (; IP = Pj(IP);) lP++, IP.tagName === PP.tagName && wP++;
                    return SP.nth_child = lP, SP.nth_of_type = wP, SP
                  }(PP, AP, fP, sP, GP)), BS(function(PP) {
                    if (!Gl(PP)) return {};
                    const JP = {};
                    return BS(PP.attributes, (function(PP) {
                      if (PP.name && 0 === PP.name.indexOf("data-ph-capture-attribute")) {
                        const RP = PP.name.replace("data-ph-capture-attribute-", ""),
                          AP = PP.value;
                        RP && AP && pl(AP) && (JP[RP] = AP)
                      }
                    })), JP
                  }(PP), ((PP, JP) => {
                    ({}).hasOwnProperty.call(zP, JP) || (zP[JP] = PP)
                  }))
                })), LP) return {
                props: {},
                explicitNoCapture: LP
              };
              if (vP > 0 && (PP = IP[vP], yP.splice(0, vP)), fP || (yP[0].$el_text = XG(PP, "a") || XG(PP, "button") ? xl(PP) : eG(PP)), xP) {
                var HP, ZP;
                yP[0].attr__href = xP;
                const PP = null === (HP = dl(xP)) || void 0 === HP ? void 0 : HP.host,
                  JP = null == bJ || null === (ZP = bJ.location) || void 0 === ZP ? void 0 : ZP.host;
                PP && JP && PP !== JP && (pP = xP)
              }
              return {
                props: QS((DP = RP.type, {
                  $event_type: DP,
                  $ce_version: 1
                }), SP ? {} : {
                  $elements: yP
                }, {
                  $elements_chain: (nP = yP, HR(nP) ? function(PP) {
                    return PP.map((PP => {
                      var JP, RP;
                      let AP = "";
                      if (PP.tag_name && (AP += PP.tag_name), PP.attr_class) {
                        PP.attr_class.sort();
                        for (const JP of PP.attr_class) AP += `.${JP.replace(/"/g,"")}`
                      }
                      const fP = Lf(Lf(Lf(Lf({}, PP.text ? {
                          text: PP.text
                        } : {}), {}, {
                          "nth-child": null !== (JP = PP.nth_child) && void 0 !== JP ? JP : 0,
                          "nth-of-type": null !== (RP = PP.nth_of_type) && void 0 !== RP ? RP : 0
                        }, PP.href ? {
                          href: PP.href
                        } : {}), PP.attr_id ? {
                          attr_id: PP.attr_id
                        } : {}), PP.attributes),
                        sP = {};
                      return CS(fP).sort(((PP, JP) => {
                        let [RP] = PP, [AP] = JP;
                        return function(PP, JP) {
                          return JP > PP ? -1 : PP > JP ? 1 : 0
                        }(RP, AP)
                      })).forEach((PP => {
                        let [JP, RP] = PP;
                        return sP[Hl(JP.toString())] = Hl(RP.toString())
                      })), AP += ":", AP += CS(sP).map((PP => {
                        let [JP, RP] = PP;
                        return `${JP}="${RP}"`
                      })).join(""), AP
                    })).join(";")
                  }(function(PP) {
                    return PP.map((PP => {
                      var JP, RP;
                      const AP = {
                        text: null === (JP = PP.$el_text) || void 0 === JP ? void 0 : JP.slice(0, 400),
                        tag_name: PP.tag_name,
                        href: null === (RP = PP.attr__href) || void 0 === RP ? void 0 : RP.slice(0, 2048),
                        attr_class: Zl(PP),
                        attr_id: PP.attr__id,
                        nth_child: PP.nth_child,
                        nth_of_type: PP.nth_of_type,
                        attributes: {}
                      };
                      return CS(PP).filter((PP => {
                        let [JP] = PP;
                        return 0 === JP.indexOf("attr__")
                      })).forEach((PP => {
                        let [JP, RP] = PP;
                        return AP.attributes[JP] = RP
                      })), AP
                    }))
                  }(nP)) : "")
                }, (null === (lP = yP[0]) || void 0 === lP ? void 0 : lP.$el_text) ? {
                  $el_text: null === (wP = yP[0]) || void 0 === wP ? void 0 : wP.$el_text
                } : {}, pP && "click" === RP.type ? {
                  $external_click_url: pP
                } : {}, zP),
                target: PP
              };
              var nP, DP
            }(AP, {
              e: PP,
              maskAllElementAttributes: fP.maskAllElementAttributes,
              maskAllText: fP.maskAllText,
              elementAttributeIgnoreList: fP.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: fP.disableCaptureUrlHashes
            });
            if (sP) return !1;
            const GP = this.getElementSelectors(AP, SP);
            if (GP && GP.length > 0 && (RP.$element_selectors = GP), JP === Vg) {
              const JP = PP.type || "clipboard";
              if ("paste" !== JP) {
                var wP, IP;
                const PP = null == bJ || null === (wP = bJ.getSelection()) || void 0 === wP ? void 0 : wP.toString(),
                  JP = qG(PP);
                if (!JP) return !1;
                RP.$selected_content = JP, RP.$clipboard_text_length = null !== (IP = null == PP ? void 0 : PP.length) && void 0 !== IP ? IP : 0
              }
              RP.$copy_type = JP
            }
            return null === (lP = this._client) || void 0 === lP || lP.capture(JP, RP), !0
          }
        }
        isBrowserSupported() {
          return ZR(null == uJ ? void 0 : uJ.querySelectorAll)
        }
      },
      Rj = class {
        constructor(PP) {
          this._instance = PP
        }
        refresh(PP) {
          const JP = this._instance.config,
            RP = nR(JP.autocapture) ? JP.autocapture : void 0;
          PP.enabled = !!JP.autocapture, PP.rageclick = JP.rageclick, PP.maskAllElementAttributes = JP.mask_all_element_attributes, PP.maskAllText = JP.mask_all_text, PP.disableCaptureUrlHashes = JP.disable_capture_url_hashes, PP.getCurrentUrl = JP.get_current_url, PP.remoteRequestsDisabled = this._instance._shouldDisableFlags(), PP.url_allowlist = null == RP ? void 0 : RP.url_allowlist, PP.url_ignorelist = null == RP ? void 0 : RP.url_ignorelist, PP.dom_event_allowlist = null == RP ? void 0 : RP.dom_event_allowlist, PP.element_allowlist = null == RP ? void 0 : RP.element_allowlist, PP.css_selector_allowlist = null == RP ? void 0 : RP.css_selector_allowlist, PP.css_selector_ignorelist = null == RP ? void 0 : RP.css_selector_ignorelist, PP.element_attribute_ignorelist = null == RP ? void 0 : RP.element_attribute_ignorelist, PP.capture_copied_text = null == RP ? void 0 : RP.capture_copied_text
        }
      };
    const Aj = dS("[ExceptionAutocapture]"),
      fj = () => {},
      sj = PP => {
        var JP;
        if (ZR(PP)) return null !== (JP = PP.__posthog_layer__) && void 0 !== JP ? JP : PP.__rrweb_layer__
      };

    function Sj(PP, JP, RP) {
      try {
        if (!(JP in PP)) return fj;
        const AP = {
            next: PP[JP]
          },
          fP = RP((function() {
            for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
            return AP.next.apply(this, JP)
          }));
        return ZR(fP) && (fP.prototype = fP.prototype || {}, Object.defineProperties(fP, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: AP
          }
        })), PP[JP] = fP, () => {
          if (PP[JP] === fP) return void(PP[JP] = AP.next);
          let RP = PP[JP],
            sP = sj(RP);
          for (; sP;) {
            if (sP.next === fP) return void(sP.next = AP.next);
            RP = sP.next, sP = sj(RP)
          }
        }
      } catch (PP) {
        return fj
      }
    }
    const Gj = dS("[TracingHeaders]"),
      lj = dS("[Web Vitals]"),
      wj = 9e5,
      Ij = ["CLS", "FCP", "INP", "LCP"],
      gj = ["INP", "LCP"],
      jj = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      vj = "disabled",
      yj = "lazy_loading",
      zj = dS("[SessionRecording]"),
      pj = [mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ],
      xj = dS("[Heatmaps]");

    function Lj(PP) {
      return nR(PP) && "clientX" in PP && "clientY" in PP && WR(PP.clientX) && WR(PP.clientY)
    }
    const Hj = dS("[Product Tours]"),
      Zj = PP => {
        var JP;
        return !PP.config.disable_product_tours && !!(null === (JP = PP.persistence) || void 0 === JP ? void 0 : JP.get_property(dP))
      },
      nj = ["$set_once", "$set"],
      Dj = dS("[SiteApps]"),
      Tj = "Error while initializing PostHog app with config id ",
      hj = (PP, JP) => (null == PP ? void 0 : PP.then) ? PP.then(JP) : JP(PP),
      aj = "SDK is not enabled or survey functionality is not yet loaded",
      Yj = "Disabled. Not loading surveys.";
    var ij = class {
      constructor(PP, JP) {
        this._configSource = PP, this._initialClientState = JP, this.name = hg, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = PP => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!PP.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), yg.warn("Remote config unavailable. Not loading surveys.");
          const JP = PP.config.surveys;
          if (iR(JP)) return yg.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = OR(JP) ? JP : JP.length > 0, yg.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = PP => {
          this._activeMatchingSurveyCallbacks.slice().forEach((JP => this._notifyActiveMatchingSurveyCallback(JP, PP)))
        }
      }
      setup(PP) {
        if (!this._disposed) return this._initializingClient = PP, hj(PP.kv.initialize(), (() => {
          if (this._initializingClient !== PP || this._disposed) return;
          this._initializingClient = void 0, this._client = PP;
          const JP = PP.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? JP.dispose() : (this._remoteConfigSubscription = JP, this.loadIfEnabled())
        }))
      }
      dispose() {
        var PP, JP, RP, AP, fP;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, null === (JP = this._surveyEventReceiver) || void 0 === JP || JP.dispose(), this._surveyEventReceiver = null, null === (RP = this._surveyManager) || void 0 === RP || null === (AP = RP.dispose) || void 0 === AP || AP.call(RP), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((PP => {
          PP.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (fP = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === fP || fP.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((PP => clearTimeout(PP))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var PP, JP;
        null === (PP = this._surveyManager) || void 0 === PP || null === (JP = PP.clearInMemoryInProgressSurveyState) || void 0 === JP || JP.call(PP);
        try {
          var RP;
          null === (RP = this._surveyEventReceiver) || void 0 === RP || RP.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const PP = [];
          for (let JP = 0; JP < localStorage.length; JP++) {
            const RP = localStorage.key(JP);
            ((null == RP ? void 0 : RP.startsWith("seenSurvey_")) || (null == RP ? void 0 : RP.startsWith("inProgressSurvey_"))) && PP.push(RP)
          }
          PP.forEach((PP => localStorage.removeItem(PP)))
        } catch (PP) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const PP = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void yg.info("Already initializing surveys, skipping...");
        if (PP.disableSurveys) return void yg.info(Yj);
        if (PP.cookielessMode && this._configSource.isOptedOut()) return void yg.info("Not loading surveys in cookieless mode without consent.");
        const JP = this._configSource.getExtensions();
        if (!JP) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (TR(this._isSurveysEnabled) && !PP.advancedEnableSurveys) return;
        const RP = this._isSurveysEnabled || PP.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const PP = JP.generateSurveys;
          if (PP) return this._completeSurveyInitialization(PP, RP), void(this._isInitializingSurveys = !1);
          const AP = JP.loadExternalDependency;
          if (!AP) return this._handleSurveyLoadError(eJ), void(this._isInitializingSurveys = !1);
          AP((PP => {
            try {
              if (this._disposed) return;
              const JP = this._configSource.getExtensions();
              PP || !(null == JP ? void 0 : JP.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", PP) : this._completeSurveyInitialization(JP.generateSurveys, RP)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (PP) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", PP), PP
        }
      }
      _completeSurveyInitialization(PP, JP) {
        var RP, AP;
        if (this._disposed) return;
        this._surveyManager = PP(JP), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const fP = null === (RP = null !== (AP = this._client) && void 0 !== AP ? AP : this._initialClientState) || void 0 === RP ? void 0 : RP.kv.get(SJ);
        fP && this._registerEventOrActionBasedSurveys(fP), yg.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(PP, JP) {
        this._surveyInitializationFailed = !0, yg.error(PP, JP), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: PP
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: PP
        })
      }
      onSurveysLoaded(PP) {
        return this._surveyCallbacks.push(PP), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((JP => JP !== PP))
        }
      }
      getSurveys(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var RP;
        const AP = null !== (RP = this._client) && void 0 !== RP ? RP : this._initialClientState;
        if (!AP || this._disposed) return;
        if (this._config.disableSurveys) return yg.info(Yj), PP([]);
        const fP = AP.kv.get(SJ);
        if (fP && !JP) return PP(fP, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((JP => {
          let {
            surveys: RP,
            context: AP
          } = JP;
          this._disposed || PP(RP, AP)
        })).catch((PP => yg.error("Error in survey callback", PP)));
        const sP = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: AP.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((PP => {
          try {
            return this._handleSurveyResponse(AP, PP)
          } catch (PP) {
            return yg.error("Error processing surveys response", PP), this._handleSurveyResponse(AP, {
              statusCode: 0,
              error: PP
            })
          }
        }), (PP => this._handleSurveyResponse(AP, {
          statusCode: 0,
          error: PP
        })));
        this._getSurveysInFlightPromise = sP;
        const SP = () => {
          this._getSurveysInFlightPromise === sP && (this._getSurveysInFlightPromise = null)
        };
        sP.then((JP => {
          SP(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(JP.context), PP(JP.surveys, JP.context))
        }), SP).catch((PP => yg.error("Error in survey callback", PP)))
      }
      _sendSurveysRequest(PP, JP) {
        const RP = this._client;
        return RP ? RP.sendRequest(PP, JP) : new Promise((PP => PP({
          statusCode: 0,
          error: new Error(aj)
        })))
      }
      _handleSurveyResponse(PP, JP) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: aj
          }
        };
        const RP = JP.statusCode;
        if (200 !== RP || !JP.json) {
          const PP = `Surveys API could not be loaded, status: ${RP}`;
          return 0 !== RP ? yg.error(PP) : JP.error || yg.warn(PP), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: PP
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const AP = JP.json.surveys || [];
        return PP.kv.set({
          [SJ]: AP,
          [GJ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(AP), {
          surveys: AP,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(PP) {
        var JP;
        const RP = PP.filter((PP => function(PP) {
          return !(!PP.start_date || PP.end_date)
        }(PP) && (Ag(PP) || function(PP) {
          var JP;
          return !!(null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length)
        }(PP))));
        null === (JP = this._surveyEventReceiver) || void 0 === JP || JP.replace(RP)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var PP, JP;
        const RP = null === (PP = null !== (JP = this._client) && void 0 !== JP ? JP : this._initialClientState) || void 0 === PP ? void 0 : PP.kv.get(GJ);
        return WR(RP) && Date.now() - RP > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return WR(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(PP, JP) {
        var RP;
        const AP = {
          id: PP,
          current_iteration: null !== (RP = null == JP ? void 0 : JP.iteration) && void 0 !== RP ? RP : null
        };
        zg(AP);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (PP) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(PP) {
        for (const JP of this._surveyCallbacks) try {
          if (!PP.isLoaded) return JP([], PP);
          this.getSurveys(JP)
        } catch (PP) {
          yg.error("Error in survey callback", PP)
        }
      }
      getActiveMatchingSurveys(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!iR(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(PP, JP);
        yg.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(PP) {
        var JP, RP;
        if (this._disposed) return () => {};
        const AP = {
          callback: PP,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(AP), this._startActiveMatchingSurveyConditions();
        const fP = null === (JP = null !== (RP = this._client) && void 0 !== RP ? RP : this._initialClientState) || void 0 === JP ? void 0 : JP.kv.get(SJ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !fP && !iR(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(AP, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(AP), () => {
          var PP;
          AP.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((PP => PP !== AP)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (PP = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === PP || PP.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var PP, JP, RP;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (PP = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== PP || (this._activeMatchingSurveyConditionsUnsubscribe = null === (JP = (RP = this._configSource).onMatchingConditionsChanged) || void 0 === JP ? void 0 : JP.call(RP, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(PP, JP) {
        if (this._disposed || !PP.active) return;
        const RP = ++PP.revision,
          AP = AP => {
            if (!this._disposed && PP.active && RP === PP.revision) try {
              const RP = null != JP ? JP : {
                  isLoaded: !0
                },
                fP = JSON.stringify([AP, RP]);
              if (fP === PP.lastResult) return;
              PP.lastResult = fP, PP.callback(AP, RP)
            } catch (PP) {
              yg.error("Error in active matching surveys callback", PP)
            }
          };
        try {
          JP && !JP.isLoaded ? AP([]) : this.getActiveMatchingSurveys(AP)
        } catch (PP) {
          yg.error("Error in active matching surveys callback", PP)
        }
      }
      _getSurveyById(PP) {
        let JP = null;
        return this.getSurveys((RP => {
          var AP;
          JP = null !== (AP = RP.find((JP => JP.id === PP))) && void 0 !== AP ? AP : null
        })), JP
      }
      _checkSurveyEligibility(PP) {
        if (iR(this._surveyManager)) return {
          eligible: !1,
          reason: aj
        };
        const JP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
        return JP ? this._surveyManager.checkSurveyEligibility(JP) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(PP) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (iR(this._surveyManager)) return {
          eligible: !1,
          reason: aj
        };
        const JP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
        return JP ? this._surveyManager.checkSurveyRenderability(JP) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(PP) {
        if (iR(this._surveyManager)) return yg.warn("init was not called"), {
          visible: !1,
          disabledReason: aj
        };
        const JP = this._checkSurveyRenderability(PP);
        return {
          visible: JP.eligible,
          disabledReason: JP.reason
        }
      }
      canRenderSurveyAsync(PP, JP) {
        return iR(this._surveyManager) ? (yg.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: aj
        })) : new Promise((RP => {
          this.getSurveys((JP => {
            var AP;
            const fP = null !== (AP = JP.find((JP => JP.id === PP))) && void 0 !== AP ? AP : null;
            if (fP) {
              const PP = this._checkSurveyRenderability(fP);
              RP({
                visible: PP.eligible,
                disabledReason: PP.reason
              })
            } else RP({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), JP)
        }))
      }
      renderSurvey(PP, JP, RP) {
        var AP;
        if (!this._configSource.isCapturing()) return;
        if (iR(this._surveyManager)) return void yg.warn("init was not called");
        const fP = "string" == typeof PP ? this._getSurveyById(PP) : PP;
        if (!(null == fP ? void 0 : fP.id)) return void yg.warn("Survey not found");
        if (!pg.includes(fP.type)) return void yg.warn(`Surveys of type ${fP.type} cannot be rendered in the app`);
        const sP = null == uJ ? void 0 : uJ.querySelector(JP);
        if (sP) {
          if (null === (AP = fP.appearance) || void 0 === AP ? void 0 : AP.surveyPopupDelaySeconds) {
            yg.info(`Rendering survey ${fP.id} with delay of ${fP.appearance.surveyPopupDelaySeconds} seconds`);
            const PP = setTimeout((() => {
              var JP, AP;
              this._renderTimeouts.delete(PP), !this._disposed && this._configSource.isCapturing() && (yg.info(`Rendering survey ${fP.id} with delay of ${null===(JP=fP.appearance)||void 0===JP?void 0:JP.surveyPopupDelaySeconds} seconds`), null === (AP = this._surveyManager) || void 0 === AP || AP.renderSurvey(fP, sP, RP), yg.info(`Survey ${fP.id} rendered`))
            }), 1e3 * fP.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(PP)
          }
          this._surveyManager.renderSurvey(fP, sP, RP)
        } else yg.warn("Survey element not found")
      }
      displaySurvey(PP, JP) {
        var RP;
        if (!this._configSource.isCapturing()) return;
        if (iR(this._surveyManager)) return void yg.warn("init was not called");
        const AP = this._getSurveyById(PP);
        if (!AP) return void yg.warn("Survey not found");
        let fP = AP;
        if ((null === (RP = AP.appearance) || void 0 === RP ? void 0 : RP.surveyPopupDelaySeconds) && JP.ignoreDelay && (fP = Lf(Lf({}, AP), {}, {
            appearance: Lf(Lf({}, AP.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), JP.displayType !== rw && JP.initialResponses && yg.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === JP.ignoreConditions) {
          const PP = this._checkSurveyEligibility(AP);
          if (!PP.eligible) return void yg.warn("Survey is not eligible to be displayed: ", PP.reason)
        }
        JP.displayType !== Xw ? this._surveyManager.handlePopoverSurvey(fP, JP) : this.renderSurvey(fP, JP.selector, JP.properties)
      }
      cancelPendingSurvey(PP) {
        iR(this._surveyManager) ? yg.warn("init was not called") : this._surveyManager.cancelSurvey(PP)
      }
      handlePageUnload() {
        var PP, JP;
        null === (PP = this._surveyManager) || void 0 === PP || null === (JP = PP.handlePageUnload) || void 0 === JP || JP.call(PP)
      }
    };

    function Wj(PP, JP, RP) {
      if (iR(PP)) return !1;
      switch (RP) {
        case "exact":
          return PP === JP;
        case "contains": {
          const RP = JP.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(RP, "i").test(PP)
        }
        case "regex":
          try {
            return new RegExp(JP).test(PP)
          } catch (PP) {
            return !1
          }
        default:
          return !1
      }
    }
    var mj = class {
        constructor(PP) {
          this._instance = PP, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new bI, this._checkStep = (PP, JP) => this._checkStepEvent(PP, JP) && this._checkStepUrl(PP, JP) && this._checkStepElement(PP, JP) && this._checkStepProperties(PP, JP), this._checkStepEvent = (PP, JP) => !(null == JP ? void 0 : JP.event) || (null == PP ? void 0 : PP.event) === (null == JP ? void 0 : JP.event)
        }
        init() {
          var PP, JP;
          TR(null === (PP = this._instance) || void 0 === PP ? void 0 : PP._addCaptureHook) || (this._captureHookUnsubscribe = null === (JP = this._instance) || void 0 === JP ? void 0 : JP._addCaptureHook(((PP, JP) => {
            this.on(PP, JP)
          })))
        }
        dispose() {
          var PP, JP;
          null === (PP = this._captureHookUnsubscribe) || void 0 === PP || PP.call(this), this._captureHookUnsubscribe = void 0, null === (JP = this._instance) || void 0 === JP || null === (JP = JP.autocapture) || void 0 === JP || JP.setElementSelectors(new Set, this), this._debugEventEmitter = new bI
        }
        register(PP) {
          var JP, RP;
          if (!TR(null === (JP = this._instance) || void 0 === JP ? void 0 : JP._addCaptureHook) && (PP.forEach((PP => {
              var JP;
              this._actionRegistry.add(PP), null === (JP = PP.steps) || void 0 === JP || JP.forEach((PP => {
                this._actionEvents.add((null == PP ? void 0 : PP.event) || "")
              }))
            })), null === (RP = this._instance) || void 0 === RP ? void 0 : RP.autocapture)) {
            const PP = new Set;
            this._actionRegistry.forEach((JP => {
              var RP;
              null === (RP = JP.steps) || void 0 === RP || RP.forEach((JP => {
                (null == JP ? void 0 : JP.selector) && PP.add(JP.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(PP, this)
          }
        }
        replace(PP) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(PP)
        }
        on(PP, JP) {
          null != JP && 0 != PP.length && (this._actionEvents.has(PP) || this._actionEvents.has(JP.event)) && this._actionRegistry.forEach((PP => {
            this._checkAction(JP, PP) && this._debugEventEmitter.emit("actionCaptured", PP.name)
          }))
        }
        _addActionHook(PP) {
          this.onAction("actionCaptured", (JP => PP(JP)))
        }
        _checkAction(PP, JP) {
          if (null == (null == JP ? void 0 : JP.steps)) return !1;
          for (const RP of JP.steps)
            if (this._checkStep(PP, RP)) return !0;
          return !1
        }
        onAction(PP, JP) {
          return this._debugEventEmitter.on(PP, JP)
        }
        _checkStepUrl(PP, JP) {
          if (null == JP ? void 0 : JP.url) {
            var RP;
            const AP = null == PP || null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$current_url;
            if (!AP || "string" != typeof AP) return !1;
            if (!Wj(AP, JP.url, JP.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(PP, JP) {
          return !!this._checkStepHref(PP, JP) && !!this._checkStepText(PP, JP) && !!this._checkStepSelector(PP, JP)
        }
        _checkStepHref(PP, JP) {
          var RP;
          if (!(null == JP ? void 0 : JP.href)) return !0;
          const AP = this._getElementsList(PP);
          if (AP.length > 0) return AP.some((PP => Wj(PP.href, JP.href, JP.href_matching || "exact")));
          const fP = (null == PP || null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$elements_chain) || "";
          return !!fP && Wj(function(PP) {
            const JP = PP.match(/(?::|")href="(.*?)"/);
            return JP ? JP[1] : ""
          }(fP), JP.href, JP.href_matching || "exact")
        }
        _checkStepText(PP, JP) {
          var RP;
          if (!(null == JP ? void 0 : JP.text)) return !0;
          const AP = this._getElementsList(PP);
          if (AP.length > 0) return AP.some((PP => Wj(PP.text, JP.text, JP.text_matching || "exact") || Wj(PP.$el_text, JP.text, JP.text_matching || "exact")));
          const fP = (null == PP || null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$elements_chain) || "";
          return !!fP && (sP = function(PP) {
            const JP = [],
              RP = /(?::|")text="(.*?)"/g;
            let AP;
            for (; !iR(AP = RP.exec(PP));) JP.includes(AP[1]) || JP.push(AP[1]);
            return JP
          }(fP), SP = JP.text, GP = JP.text_matching || "exact", sP.some((PP => Wj(PP, SP, GP))));
          var sP, SP, GP
        }
        _checkStepSelector(PP, JP) {
          var RP, AP;
          if (!(null == JP ? void 0 : JP.selector)) return !0;
          const fP = null == PP || null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$element_selectors;
          if (null == fP ? void 0 : fP.includes(JP.selector)) return !0;
          const sP = (null == PP || null === (AP = PP.properties) || void 0 === AP ? void 0 : AP.$elements_chain) || "";
          if (JP.selector_regex && sP) try {
            return new RegExp(JP.selector_regex).test(sP)
          } catch (PP) {
            return !1
          }
          return !1
        }
        _getElementsList(PP) {
          var JP;
          return null == (null == PP || null === (JP = PP.properties) || void 0 === JP ? void 0 : JP.$elements) ? [] : null == PP ? void 0 : PP.properties.$elements
        }
        _checkStepProperties(PP, JP) {
          return !(null == JP ? void 0 : JP.properties) || 0 === JP.properties.length || Gg(JP.properties.reduce(((PP, JP) => {
            const RP = HR(JP.value) ? JP.value.map(String) : null != JP.value ? [String(JP.value)] : [];
            return PP[JP.key] = {
              values: RP,
              operator: JP.operator || "exact"
            }, PP
          }), {}), null == PP ? void 0 : PP.properties)
        }
      },
      Oj = class {
        constructor(PP, JP) {
          var RP, AP;
          this._pendingActivatedItems = [], this._instance = PP, this._onActivationChanged = JP, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (RP = this._instance) || void 0 === RP || null === (AP = RP.onSessionId) || void 0 === AP ? void 0 : AP.call(RP, (PP => this._onSessionIdChanged(PP)))
        }
        _shouldPersistArmedActivation(PP) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(PP) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(PP, JP) {
          return !!PP && Gg(PP.propertyFilters, null == JP ? void 0 : JP.properties)
        }
        _buildEventToItemMap(PP, JP) {
          const RP = new Map;
          return PP.forEach((PP => {
            var AP;
            null === (AP = PP.conditions) || void 0 === AP || null === (AP = AP[JP]) || void 0 === AP || null === (AP = AP.values) || void 0 === AP || AP.forEach((JP => {
              if (null == JP ? void 0 : JP.name) {
                const AP = RP.get(JP.name) || [];
                AP.push(PP.id), RP.set(JP.name, AP)
              }
            }))
          })), RP
        }
        _getMatchingItems(PP, JP, RP) {
          const AP = (RP === Zw ? this._eventToItems : this._cancelEventToItems).get(PP);
          let fP = [];
          return this._getItems((PP => {
            fP = PP.filter((PP => null == AP ? void 0 : AP.includes(PP.id)))
          })), fP.filter((AP => {
            var fP;
            const sP = null === (fP = AP.conditions) || void 0 === fP || null === (fP = fP[RP]) || void 0 === fP || null === (fP = fP.values) || void 0 === fP ? void 0 : fP.find((JP => JP.name === PP));
            return this._doesEventMatchFilter(sP, JP)
          }))
        }
        register(PP) {
          this._register(PP, !1)
        }
        replace(PP) {
          this._register(PP, !0)
        }
        _register(PP, JP) {
          var RP;
          TR(null === (RP = this._instance) || void 0 === RP ? void 0 : RP._addCaptureHook) || (this._setupEventBasedItems(PP, JP), this._setupActionBasedItems(PP, JP))
        }
        _setupActionBasedItems(PP, JP) {
          const RP = PP.filter((PP => {
            var JP;
            return null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length
          }));
          var AP;
          if (JP && this._actionToItems.clear(), 0 === RP.length) return void(JP && (null === (AP = this._actionMatcher) || void 0 === AP || AP.replace([])));
          this._actionMatcher || (this._actionMatcher = new mj(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((PP => this.onAction(PP))));
          const fP = [];
          RP.forEach((PP => {
            var JP;
            null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || JP.values.forEach((JP => {
              if (fP.push(JP), JP.name) {
                var RP;
                const AP = null !== (RP = this._actionToItems.get(JP.name)) && void 0 !== RP ? RP : [];
                AP.includes(PP.id) || AP.push(PP.id), this._actionToItems.set(JP.name, AP)
              }
            }))
          })), JP ? this._actionMatcher.replace(fP) : this._actionMatcher.register(fP)
        }
        _mergeItemMaps(PP, JP) {
          JP.forEach(((JP, RP) => {
            var AP;
            const fP = null !== (AP = PP.get(RP)) && void 0 !== AP ? AP : [];
            JP.forEach((PP => {
              fP.includes(PP) || fP.push(PP)
            })), PP.set(RP, fP)
          }))
        }
        _setupEventBasedItems(PP, JP) {
          var RP, AP;
          const fP = PP.filter((PP => {
              var JP, RP;
              return (null === (JP = PP.conditions) || void 0 === JP ? void 0 : JP.events) && (null === (RP = PP.conditions) || void 0 === RP || null === (RP = RP.events) || void 0 === RP || null === (RP = RP.values) || void 0 === RP ? void 0 : RP.length) > 0
            })),
            sP = PP.filter((PP => {
              var JP, RP;
              return (null === (JP = PP.conditions) || void 0 === JP ? void 0 : JP.cancelEvents) && (null === (RP = PP.conditions) || void 0 === RP || null === (RP = RP.cancelEvents) || void 0 === RP || null === (RP = RP.values) || void 0 === RP ? void 0 : RP.length) > 0
            })),
            SP = this._buildEventToItemMap(PP, Zw),
            GP = this._buildEventToItemMap(PP, nw);
          JP ? (this._eventToItems = SP, this._cancelEventToItems = GP) : (this._mergeItemMaps(this._eventToItems, SP), this._mergeItemMaps(this._cancelEventToItems, GP)), (0 !== fP.length || 0 !== sP.length || PP.some((PP => {
            var JP;
            return null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.actions) || void 0 === JP || null === (JP = JP.values) || void 0 === JP ? void 0 : JP.length
          }))) && (null !== (RP = this._captureHookUnsubscribe) && void 0 !== RP || (this._captureHookUnsubscribe = null === (AP = this._instance) || void 0 === AP ? void 0 : AP._addCaptureHook(((PP, JP) => {
            this.onEvent(PP, JP)
          }))))
        }
        onEvent(PP, JP) {
          var RP, AP;
          const fP = this._getLogger(),
            sP = (null == JP || null === (RP = JP.properties) || void 0 === RP ? void 0 : RP.$survey_id) || (null == JP || null === (AP = JP.properties) || void 0 === AP ? void 0 : AP.$product_tour_id);
          if (sP && this.getActivatedIds().includes(sP)) {
            const RP = this._activationOutcome(PP, sP, JP);
            if ("consume" === RP) return fP.info("event consumed activated item, removing it", {
              event: PP,
              itemId: sP
            }), void this._deactivateItems([sP]);
            if ("persist" === RP) return fP.info("shown item promoted to persisted activation", {
              event: PP,
              itemId: sP
            }), this._persistActivation(sP), void this._clearActivationTimestamps([sP])
          }
          if (this._cancelEventToItems.has(PP)) {
            const RP = this._getMatchingItems(PP, JP, nw);
            RP.length > 0 && (fP.info("cancel event matched, cancelling items", {
              event: PP,
              itemsToCancel: RP.map((PP => PP.id))
            }), this._deactivateItems(RP.map((PP => PP.id))), RP.forEach((PP => this._cancelPendingItem(PP.id))))
          }
          if (!this._eventToItems.has(PP)) return;
          fP.info("event name matched", {
            event: PP,
            eventPayload: JP,
            items: this._eventToItems.get(PP)
          });
          const SP = this._getMatchingItems(PP, JP, Zw);
          this._activateItems(SP.map((PP => PP.id)))
        }
        onAction(PP) {
          this._actionToItems.has(PP) && this._activateItems(this._actionToItems.get(PP) || [])
        }
        _activateItems(PP) {
          var JP, RP;
          if (0 === PP.length) return;
          const AP = !!(null === (JP = this._instance) || void 0 === JP || null === (RP = JP.get_session_id) || void 0 === RP ? void 0 : RP.call(JP)),
            fP = [];
          for (const sP of PP) AP && this._shouldPersistArmedActivation(sP) ? this._persistActivation(sP) && this._recordActivationTimestamp(sP) : fP.push(sP);
          fP.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...fP])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(PP) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((JP => JP !== PP));
          const JP = this._getPersistedActivatedIds();
          return !JP.includes(PP) && (this._setActivatedItems([...JP, PP]), this._stampActivationSession(), !0)
        }
        _deactivateItems(PP) {
          const JP = new Set(PP);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((PP => !JP.has(PP)));
          const RP = this._getRawPersistedActivatedIds(),
            AP = RP.filter((PP => !JP.has(PP)));
          AP.length !== RP.length && (this._setActivatedItems(AP), 0 === AP.length && this._clearActivationSession()), this._clearActivationTimestamps(PP), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var PP;
            null === (PP = this._onActivationChanged) || void 0 === PP || PP.call(this)
          } catch (PP) {
            this._getLogger().error("Error while handling activated items change", PP)
          }
        }
        _getRawActivationTimestamps() {
          var PP;
          const JP = this._getActivationTimestampsKey();
          if (!JP) return {};
          const RP = null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP ? void 0 : PP.props[JP];
          return RP && "object" == typeof RP ? RP : {}
        }
        _recordActivationTimestamp(PP) {
          if (!this._getActivationTimestampsKey()) return;
          const JP = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Lf(Lf({}, JP), {}, {
            [PP]: Date.now()
          }))
        }
        _clearActivationTimestamps(PP) {
          if (!this._getActivationTimestampsKey()) return;
          const JP = this._getRawActivationTimestamps(),
            RP = {};
          let AP = !1;
          for (const [fP, sP] of Object.entries(JP)) PP.includes(fP) ? AP = !0 : RP[fP] = sP;
          AP && (DR(RP) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(RP))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(PP) {
          if (!this._getPersistedActivatedIds().includes(PP)) return;
          const JP = this._getRawActivationTimestamps()[PP];
          return WR(JP) ? JP : void 0
        }
        _getRawPersistedActivatedIds() {
          var PP;
          const JP = this._getActivatedKey();
          return (null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP ? void 0 : PP.props[JP]) || []
        }
        _getPersistedActivatedIds() {
          var PP, JP, RP;
          const AP = this._getRawPersistedActivatedIds();
          if (0 === AP.length) return [];
          const fP = null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP ? void 0 : PP.props[this._getActivatedSessionKey()],
            sP = null === (JP = this._instance) || void 0 === JP || null === (RP = JP.get_session_id) || void 0 === RP ? void 0 : RP.call(JP);
          return sP && fP === sP ? AP : []
        }
        _stampActivationSession() {
          var PP, JP;
          const RP = null === (PP = this._instance) || void 0 === PP || null === (JP = PP.get_session_id) || void 0 === JP ? void 0 : JP.call(PP);
          RP && this._setActivatedSession(RP)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(PP) {
          var JP;
          const RP = null === (JP = this._instance) || void 0 === JP || null === (JP = JP.persistence) || void 0 === JP ? void 0 : JP.props[this._getActivatedSessionKey()];
          if (RP && RP !== PP) {
            const PP = this._getRawPersistedActivatedIds(),
              JP = this._getRawActivationTimestamps();
            PP.length > 0 && (this._setActivatedItems([]), PP.filter((PP => WR(JP[PP]))).forEach((PP => this._cancelPendingItem(PP)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), PP.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((PP => !this._isItemPermanentlyIneligible(PP)))
        }
        dispose() {
          var PP, JP, RP;
          null === (PP = this._sessionIdUnsubscribe) || void 0 === PP || PP.call(this), this._sessionIdUnsubscribe = void 0, null === (JP = this._captureHookUnsubscribe) || void 0 === JP || JP.call(this), this._captureHookUnsubscribe = void 0, null === (RP = this._actionMatcher) || void 0 === RP || RP.dispose(), this._actionMatcher = void 0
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
      rj = class extends Oj {
        constructor(PP, JP) {
          super(PP, JP)
        }
        _getActivatedKey() {
          return lJ
        }
        _getActivatedSessionKey() {
          return wJ
        }
        _getActivationTimestampsKey() {
          return IJ
        }
        _writeActivationTimestamps(PP) {
          var JP;
          null === (JP = this._instance) || void 0 === JP || null === (JP = JP.persistence) || void 0 === JP || JP.register({
            $surveys_activated_timestamps: PP
          })
        }
        _clearActivationTimestampsStore() {
          var PP;
          null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP || PP.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(PP) {
          var JP;
          let RP;
          this._getItems((JP => {
            RP = JP.find((JP => JP.id === PP))
          }));
          const AP = null == RP || null === (JP = RP.appearance) || void 0 === JP ? void 0 : JP.surveyPopupDelaySeconds;
          return WR(AP) && AP > 0
        }
        _getShownEventName() {
          return aw
        }
        _getItems(PP) {
          var JP;
          null === (JP = this._instance) || void 0 === JP || JP.getSurveys(PP)
        }
        _cancelPendingItem(PP) {
          var JP;
          null === (JP = this._instance) || void 0 === JP || JP.cancelPendingSurvey(PP)
        }
        _getLogger() {
          return yg
        }
        _setActivatedItems(PP) {
          var JP;
          null === (JP = this._instance) || void 0 === JP || null === (JP = JP.persistence) || void 0 === JP || JP.register({
            $surveys_activated: PP
          })
        }
        _setActivatedSession(PP) {
          var JP;
          null === (JP = this._instance) || void 0 === JP || null === (JP = JP.persistence) || void 0 === JP || JP.register({
            $surveys_activated_session: PP
          })
        }
        _clearActivatedSession() {
          var PP;
          null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP || PP.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(PP, JP, RP) {
          var AP;
          if (PP === iw && !1 === (null == RP || null === (AP = RP.properties) || void 0 === AP ? void 0 : AP.$survey_completed)) return "ignore";
          let fP;
          return this._getItems((PP => {
            fP = PP.find((PP => PP.id === JP))
          })), !fP || function(PP) {
            var JP;
            return Ag(PP) && !!(null === (JP = PP.conditions) || void 0 === JP || null === (JP = JP.events) || void 0 === JP ? void 0 : JP.repeatedActivation) || "always" === PP.schedule
          }(fP) ? PP === aw ? "consume" : "ignore" : PP === aw ? "persist" : PP === Yw || PP === iw ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Xj = class {
        constructor(PP) {
          this._instance = PP
        }
        initialize() {}
        get(PP) {
          if ("string" == typeof PP) return this._instance.get_property(PP);
          const JP = {};
          for (const RP of PP) {
            const PP = this._instance.get_property(RP);
            TR(PP) || (JP[RP] = PP)
          }
          return JP
        }
        set(PP, JP) {
          this._instance.register("string" == typeof PP ? {
            [PP]: JP
          } : PP)
        }
        remove(PP) {
          "string" != typeof PP ? PP.forEach((PP => this._instance.unregister(PP))) : this._instance.unregister(PP)
        }
      },
      oj = class {
        constructor(PP) {
          this._instance = PP
        }
        get() {
          const PP = this._instance.config;
          return {
            disableSurveys: PP.disable_surveys,
            cookielessMode: !!PP.cookieless_mode,
            advancedEnableSurveys: PP.advanced_enable_surveys,
            requestTimeoutMs: PP.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const PP = null == GR ? void 0 : GR.__PosthogExtensions__;
          if (!PP) return;
          const {
            generateSurveys: JP,
            loadExternalDependency: RP
          } = PP;
          return {
            generateSurveys: JP ? PP => JP(this._instance, PP) : void 0,
            loadExternalDependency: RP ? PP => RP(this._instance, "surveys", PP) : void 0
          }
        }
        createEventReceiver(PP) {
          return new rj(this._instance, PP)
        }
        onMatchingConditionsChanged(PP) {
          const JP = this._instance._addCaptureHook((JP => {
              "$pageview" !== JP && JP !== aw && JP !== Yw && JP !== iw || PP()
            })),
            RP = () => PP();
          ES(bJ, "PHSurveyShown", RP);
          let AP = !1;
          const fP = this._instance.onFeatureFlags((() => {
            AP && PP()
          }));
          return AP = !0, () => {
            AP = !1, JP(), fP(), null == bJ || bJ.removeEventListener("PHSurveyShown", RP)
          }
        }
      };
    const Nj = (null == bJ ? void 0 : bJ.location) ? Ql(bJ.location.hash, "__posthog") || Ql(location.hash, "state") : null,
      cj = "_postHogToolbarParams",
      Fj = dS("[Toolbar]"),
      kj = dS("[FeatureFlags]"),
      qj = dS("[FeatureFlags]", {
        debugEnabled: !0
      }),
      ej = "\" failed. Feature flags didn't load in time.",
      dj = [502, 504],
      Kj = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Bj = "connection_error",
      Qj = PP => {
        const JP = {};
        for (let RP = 0; PP.length > RP; RP++) JP[PP[RP]] = !0;
        return JP
      },
      Cj = PP => {
        const JP = {};
        for (const [RP, AP] of CS(PP || {})) AP && (JP[RP] = AP);
        return JP
      };
    var Mj = class {
      constructor(PP) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = kj, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const PP = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, PP && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var PP, JP;
          const RP = this._refreshIntervalMs,
            AP = null !== (PP = this._dueRefreshIntervalMs) && void 0 !== PP ? PP : RP;
          TR(RP) || TR(AP) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (JP = this._lastRefreshAt) && void 0 !== JP ? JP : 0) < AP || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? RP : Math.min(2 * AP, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var PP;
          "visible" === (null === (PP = this._document) || void 0 === PP ? void 0 : PP.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = PP
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(PP) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (PP) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = PP, this._logger = PP.logger.createLogger("[FeatureFlags]"), hj(PP.kv.initialize(), (() => {
          this._initializingClient === PP && (this._initializingClient = void 0, this._client = PP, this._finishSetup(PP))
        }))
      }
      _finishSetup(PP) {
        var JP;
        if (this._client === PP) return this._window && ES(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = PP.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (JP = this._crossTabPersistence) || void 0 === JP ? void 0 : JP.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var PP;
        const JP = this._config.refreshIntervalMs,
          RP = !this._config.remoteRequestsDisabled && this._document && !TR(JP) && JP > 0 ? JP : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = RP), RP !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), TR(RP) || (this._refreshIntervalMs = RP, this._dueRefreshIntervalMs = RP, this._scheduleNextRefresh(), (null === (PP = this._document) || void 0 === PP ? void 0 : PP.addEventListener) && (ES(this._document, nP, this._onVisibilityChange), KS(Kj, (PP => {
          ES(this._document, PP, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        TR(this._refreshIntervalMs) || (TR(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var PP, JP;
        TR(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (PP = this._document) || void 0 === PP || null === (JP = PP.removeEventListener) || void 0 === JP || JP.call(PP, "visibilitychange", this._onVisibilityChange), KS(Kj, (PP => {
          var JP, RP;
          null === (JP = this._document) || void 0 === JP || null === (RP = JP.removeEventListener) || void 0 === RP || RP.call(JP, PP, this._onUserInteraction, {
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
        var PP, JP, RP;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "NR"), this._settleReloads(this._activeReloads, "NR"), this._client && (this._clearDebouncer(), null === (PP = this._dynamicProperties) || void 0 === PP || PP.dispose(), this._dynamicProperties = void 0, null === (JP = this._crossTabPersistenceUnsubscribe) || void 0 === JP || JP.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (RP = this._window) || void 0 === RP || RP.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(PP) {
        var JP;
        return this._bootstrapState && PP in this._bootstrapState ? this._bootstrapState[PP] : null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.get(PP)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var PP;
        return !TR(null === (PP = this._client) || void 0 === PP ? void 0 : PP.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(PP) {
        this._persist((() => {
          var JP;
          return null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.set(PP)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(PP, JP, RP) {
        if (!this._crossTabPersistence || !PP.$enabled_feature_flags) return;
        const AP = this._prop("$enabled_feature_flags") || {},
          fP = PP.$enabled_feature_flags || {},
          sP = JP.flags || JP.featureFlags,
          SP = JP.flags ? Object.entries(JP.flags).filter((PP => {
            let [, JP] = PP;
            return !(null == JP ? void 0 : JP.failed)
          })).map((PP => {
            let [JP] = PP;
            return JP
          })) : [],
          wP = !!JP.errorsWhileComputingFlags && !!JP.flags,
          yP = wP ? SP : RP && !HR(sP) ? Object.keys(sP || {}) : Array.from(new Set([...Object.keys(AP), ...Object.keys(fP)])),
          zP = this._prop("$feature_flag_payloads") || {},
          pP = PP.$feature_flag_payloads || {},
          xP = wP || RP ? yP : Array.from(new Set([...Object.keys(zP), ...Object.keys(pP)])),
          HP = !wP && !RP,
          ZP = !!HP || yP,
          nP = !!HP || xP,
          DP = {
            [GP]: ZP,
            [vP]: ZP,
            [LP]: nP
          };
        PP.$feature_flag_details && (DP[lP] = ZP);
        for (const GP of [gP, IP, jP]) TR(PP[GP]) || (DP[GP] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(DP)
      }
      _remove(PP) {
        this._persist((() => {
          var JP;
          return null === (JP = this._client) || void 0 === JP ? void 0 : JP.kv.remove(PP)
        }))
      }
      _persist(PP) {
        try {
          PP()
        } catch (PP) {
          this._logger.error("Failed to update feature flag persistence", PP)
        }
      }
      _rebuildEventProperties() {
        const PP = {};
        for (const AP of [GP, LP, gP, HP]) {
          const JP = this._prop(AP);
          TR(JP) || (PP[AP] = JP)
        }
        this._baseEventProperties = PP;
        const JP = Lf({}, PP),
          RP = this._prop(vP);
        if (RP)
          for (const [AP, fP] of Object.entries(RP)) JP[`$feature/${AP}`] = fP;
        this._eventPropertiesWithFlagValues = JP
      }
      _isCacheStale() {
        const PP = this._config.cacheTtlMs;
        if (!PP || 0 >= PP) return !1;
        const JP = this._prop(IP);
        return "number" != typeof JP || Date.now() - JP > PP
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const PP = this._config.evaluationContexts;
        return (null == PP ? void 0 : PP.length) ? PP.filter((PP => {
          const JP = PP && "string" == typeof PP && PP.trim().length > 0;
          return JP || this._logger.error("Invalid evaluation context found:", PP, "Expected non-empty string"), JP
        })) : []
      }
      _getValidFlagKeys() {
        const PP = this._config.flagKeys;
        if (!TR(PP)) return PP.filter((PP => {
          const JP = PP && "string" == typeof PP && PP.trim().length > 0;
          return JP || this._logger.error("Invalid flag key found:", PP, "Expected non-empty string"), JP
        }))
      }
      initialize() {
        var PP, JP;
        const RP = this._config,
          AP = null !== (PP = null === (JP = RP.bootstrap) || void 0 === JP ? void 0 : JP.featureFlags) && void 0 !== PP ? PP : {};
        if (Object.keys(AP).length) {
          var fP, sP;
          const PP = null !== (fP = null === (sP = RP.bootstrap) || void 0 === sP ? void 0 : sP.featureFlagPayloads) && void 0 !== fP ? fP : {},
            JP = Object.keys(AP).filter((PP => !TR(AP[PP]))).reduce(((PP, JP) => (PP[JP] = AP[JP], PP)), {}),
            SP = Object.keys(PP).filter((PP => JP[PP])).reduce(((JP, RP) => (JP[RP] = PP[RP], JP)), {});
          return this._receivedFeatureFlags({
            featureFlags: JP,
            featureFlagPayloads: SP
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(PP, JP, RP) {
        var AP, fP;
        const sP = (null == RP ? void 0 : RP.merge) && null !== (AP = this._prop("$enabled_feature_flags")) && void 0 !== AP ? AP : {},
          SP = (null == RP ? void 0 : RP.merge) && null !== (fP = this._prop("$feature_flag_payloads")) && void 0 !== fP ? fP : {},
          GP = Lf(Lf({}, sP), PP),
          lP = Lf(Lf({}, SP), JP),
          wP = {};
        for (const [IP, gP] of Object.entries(GP)) wP[IP] = {
          key: IP,
          enabled: xs(gP),
          variant: Ls(gP),
          reason: void 0,
          metadata: TR(null == lP ? void 0 : lP[IP]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: lP[IP]
          }
        };
        this._receivedFeatureFlags({
          flags: wP
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const PP = this._prop(lP),
          JP = this._prop(HP),
          RP = this._prop(ZP);
        if (!RP && !JP) return PP || {};
        const AP = QS({}, PP || {}),
          fP = [...new Set([...Object.keys(RP || {}), ...Object.keys(JP || {})])];
        for (const GP of fP) {
          var sP, SP;
          const PP = AP[GP],
            fP = null == JP ? void 0 : JP[GP],
            lP = TR(fP) ? null !== (sP = null == PP ? void 0 : PP.enabled) && void 0 !== sP && sP : !!fP,
            wP = TR(fP) ? null == PP ? void 0 : PP.variant : "string" == typeof fP ? fP : void 0,
            IP = null == RP ? void 0 : RP[GP],
            gP = Lf(Lf({}, PP), {}, {
              enabled: lP,
              variant: lP ? null != wP ? wP : null == PP ? void 0 : PP.variant : void 0
            });
          lP !== (null == PP ? void 0 : PP.enabled) && (gP.original_enabled = null == PP ? void 0 : PP.enabled), wP !== (null == PP ? void 0 : PP.variant) && (gP.original_variant = null == PP ? void 0 : PP.variant), IP && (gP.metadata = Lf(Lf({}, null == PP ? void 0 : PP.metadata), {}, {
            payload: IP,
            original_payload: null == PP || null === (SP = PP.metadata) || void 0 === SP ? void 0 : SP.payload
          })), AP[GP] = gP
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: PP,
          overriddenPayloads: RP,
          finalDetails: AP
        }), this._override_warning = !0), AP
      }
      getAllFeatureFlags() {
        const PP = this.getFlagVariants(),
          JP = this.getFlagPayloads();
        return Object.keys(PP).map((RP => {
          const AP = PP[RP];
          return {
            key: RP,
            enabled: xs(AP),
            variant: Ls(AP),
            payload: ps(JP[RP])
          }
        }))
      }
      getFlagVariants() {
        const PP = this._prop(vP),
          JP = this._prop(HP);
        if (!JP) return PP || {};
        const RP = QS({}, PP || {}),
          AP = Object.keys(JP);
        for (let fP = 0; AP.length > fP; fP++) RP[AP[fP]] = JP[AP[fP]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: PP,
          overriddenFlags: JP,
          finalFlags: RP
        }), this._override_warning = !0), RP
      }
      getFlagPayloads() {
        const PP = this._prop(LP),
          JP = this._prop(ZP);
        if (!JP) return PP || {};
        const RP = QS({}, PP || {}),
          AP = Object.keys(JP);
        for (let fP = 0; AP.length > fP; fP++) RP[AP[fP]] = JP[AP[fP]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: PP,
          overriddenPayloads: JP,
          finalPayloads: RP
        }), this._override_warning = !0), RP
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((PP => {
          try {
            PP()
          } catch (PP) {
            this._logger.error("Error while running feature flags reloading callback", PP)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((PP => {
          this._pendingReloads.add(PP), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(PP, JP) {
        PP.forEach((PP => PP({
          status: JP
        }))), PP.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(PP) {
        return this._reloadingHandlers.push(PP), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((JP => JP !== PP))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(PP) {
        this.$anon_distinct_id = PP
      }
      setReloadingPaused(PP) {
        this._reloadingDisabled = PP
      }
      resetFlagCallReported() {
        this._remove(pP)
      }
      _callFlagsEndpoint(PP) {
        var JP;
        this._clearDebouncer();
        const RP = this._client;
        if (!RP || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const AP = {
          token: RP.projectToken,
          distinct_id: RP.distinctId,
          groups: RP.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Lf(Lf(Lf({}, RP.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: RP.library.name,
            $lib_version: RP.library.version
          }),
          group_properties: this._prop(yP),
          timezone: cl()
        };
        TR(RP.deviceId) || (AP.$device_id = RP.deviceId), ((null == PP ? void 0 : PP.disableFlags) || this._config.featureFlagsDisabled) && (AP.disable_flags = !0);
        const fP = this._getValidEvaluationEnvironments();
        fP.length && (AP.evaluation_contexts = fP);
        const sP = this._getValidFlagKeys();
        TR(sP) || (AP.flag_keys = sP);
        const SP = this._config.onlyEvaluateSurveyFeatureFlags,
          GP = "/flags/?v=2" + (SP ? "&only_evaluate_survey_feature_flags=true" : ""),
          lP = this._requestGeneration,
          IP = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = IP, this._requestInFlight = !0;
        const gP = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          jP = PP => {
            var JP, RP;
            const fP = null !== (JP = PP.json) && void 0 !== JP ? JP : {},
              sP = 200 !== PP.statusCode;
            if (this._requestInFlight = !1, lP !== this._requestGeneration) return void gP();
            if (this._trackStatusZeroReachability(PP.statusCode), sP || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), AP.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(IP, "skipped");
            this._flagsLoadedFromRemote = !sP;
            const GP = [];
            PP.error ? GP.push(PP.error instanceof Error && "AbortError" === PP.error.name ? "timeout" : PP.error instanceof Error ? Bj : "unknown_error") : 200 !== PP.statusCode && GP.push(`api_error_${PP.statusCode}`), fP.errorsWhileComputingFlags && GP.push("errors_while_computing_flags");
            const jP = !!(null === (RP = fP.quotaLimited) || void 0 === RP ? void 0 : RP.includes("feature_flags"));
            jP && GP.push("quota_limited"), this._set({
              [wP]: GP
            }), jP ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : AP.disable_flags || this._receivedFeatureFlags(fP, sP, {
              partialResponse: SP
            }), this._settleReloads(IP, AP.disable_flags ? "skipped" : GP.length || !fP.flags && !fP.featureFlags ? "error" : "loaded"), gP()
          },
          vP = PP => {
            this._requestInFlight = !1, lP === this._requestGeneration ? (this._set({
              [wP]: [Bj]
            }), this._logger.error("Feature flag request failed", PP), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(IP, "error"), gP()) : gP()
          };
        let zP = null !== (JP = this._config.requestMaxRetries) && void 0 !== JP ? JP : 1;
        const pP = () => zP > 0 && lP === this._requestGeneration,
          xP = () => {
            if (lP !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(IP, "skipped"), void gP();
            try {
              RP.sendRequest(GP, {
                target: "flags",
                method: "POST",
                body: AP,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((PP => {
                if ((PP => dj.includes(PP.statusCode) || (PP => 0 === PP.statusCode && PP.error instanceof Error && "AbortError" === PP.error.name)(PP))(PP) && pP()) return zP--, void setTimeout(xP, 500);
                jP(PP)
              })).catch(vP)
            } catch (PP) {
              vP(PP)
            }
          };
        xP()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return kl(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(PP) {
        this._consecutiveStatusZeroFailures = ql(PP, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var RP;
        if (JP.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + PP + ej);
        if (this._checkAndTriggerStaleRefresh()) return;
        const AP = this.getFeatureFlagResult(PP, JP);
        return null !== (RP = null == AP ? void 0 : AP.variant) && void 0 !== RP ? RP : null == AP ? void 0 : AP.enabled
      }
      getFeatureFlagDetails(PP) {
        return this.getFlagsWithDetails()[PP]
      }
      getFeatureFlagPayload(PP) {
        const JP = this.getFeatureFlagResult(PP, {
          send_event: !1
        });
        return null == JP ? void 0 : JP.payload
      }
      getFeatureFlagResult(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JP.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + PP + ej);
        if (this._checkAndTriggerStaleRefresh()) return;
        const RP = this.getFlagVariants(),
          AP = PP in RP,
          fP = RP[PP],
          sP = this.getFlagPayloads()[PP],
          SP = String(fP),
          GP = this._prop("$feature_flag_request_id") || void 0,
          lP = this._prop("$feature_flag_evaluated_at") || void 0;
        let wP, IP = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var gP;
          const PP = null === (gP = this._client) || void 0 === gP || null === (gP = gP.session) || void 0 === gP ? void 0 : gP.sessionId,
            JP = this._prop(xP);
          PP && PP !== JP && (IP = {}, wP = PP)
        }
        if (!JP.send_event && "send_event" in JP) wP && this._set({
          [pP]: IP,
          [xP]: wP
        });
        else if (PP in IP && IP[PP].includes(SP)) wP && this._set({
          [pP]: IP,
          [xP]: wP
        });
        else {
          var jP, vP, yP, zP, LP, HP, ZP, nP, DP, TP, hP, aP, YP;
          HR(IP[PP]) ? IP[PP].push(SP) : IP[PP] = [SP], this._set(Lf({
            [pP]: IP
          }, wP ? {
            [xP]: wP
          } : {}));
          const JP = this.getFeatureFlagDetails(PP),
            RP = [...null !== (jP = this._prop("$feature_flag_errors")) && void 0 !== jP ? jP : []];
          TR(fP) && RP.push("flag_missing");
          const AP = {
            $feature_flag: PP,
            $feature_flag_response: fP,
            $feature_flag_payload: null != sP ? sP : null,
            $feature_flag_request_id: GP,
            $feature_flag_evaluated_at: lP,
            $feature_flag_bootstrapped_response: null !== (vP = null === (yP = this._config.bootstrap) || void 0 === yP || null === (yP = yP.featureFlags) || void 0 === yP ? void 0 : yP[PP]) && void 0 !== vP ? vP : null,
            $feature_flag_bootstrapped_payload: null !== (zP = null === (LP = this._config.bootstrap) || void 0 === LP || null === (LP = LP.featureFlagPayloads) || void 0 === LP ? void 0 : LP[PP]) && void 0 !== zP ? zP : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          TR(null == JP || null === (HP = JP.metadata) || void 0 === HP ? void 0 : HP.has_experiment) || (AP.$feature_flag_has_experiment = JP.metadata.has_experiment), TR(null == JP || null === (ZP = JP.metadata) || void 0 === ZP ? void 0 : ZP.version) || (AP.$feature_flag_version = JP.metadata.version);
          const gP = null !== (nP = null == JP || null === (DP = JP.reason) || void 0 === DP ? void 0 : DP.description) && void 0 !== nP ? nP : null == JP || null === (TP = JP.reason) || void 0 === TP ? void 0 : TP.code;
          gP && (AP.$feature_flag_reason = gP), (null == JP || null === (hP = JP.metadata) || void 0 === hP ? void 0 : hP.id) && (AP.$feature_flag_id = JP.metadata.id), TR(null == JP ? void 0 : JP.original_variant) && TR(null == JP ? void 0 : JP.original_enabled) || (AP.$feature_flag_original_response = TR(JP.original_variant) ? JP.original_enabled : JP.original_variant), (null == JP || null === (aP = JP.metadata) || void 0 === aP ? void 0 : aP.original_payload) && (AP.$feature_flag_original_payload = null == JP || null === (YP = JP.metadata) || void 0 === YP ? void 0 : YP.original_payload), RP.length && (AP.$feature_flag_error = RP.join(",")), this._captureFeatureFlagCalled(AP)
        }
        return AP ? {
          key: PP,
          enabled: !!fP,
          variant: "string" == typeof fP ? fP : void 0,
          payload: ps(sP)
        } : void 0
      }
      _captureFeatureFlagCalled(PP) {
        try {
          var JP;
          null === (JP = this._client) || void 0 === JP || JP.capture("$feature_flag_called", PP)
        } catch (PP) {
          this._logger.error("Failed to capture feature flag call", PP)
        }
      }
      getRemoteConfigPayload(PP, JP) {
        this._getRemoteConfigPayload(PP, JP)
      }
      _getRemoteConfigPayload(PP, JP) {
        var RP = this;
        return BR((function*() {
          const AP = RP._client;
          if (!AP) return;
          const fP = {
              distinct_id: AP.distinctId,
              token: AP.projectToken,
              person_properties: {
                $lib: AP.library.name,
                $lib_version: AP.library.version
              }
            },
            sP = RP._getValidEvaluationEnvironments();
          sP.length && (fP.evaluation_contexts = sP);
          const SP = RP._getValidFlagKeys();
          let GP;
          TR(SP) || (fP.flag_keys = SP);
          try {
            var lP;
            const JP = null === (lP = (yield AP.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: fP,
              compression: RP._config.compression,
              sentAt: "body",
              timeoutMs: RP._config.requestTimeoutMs
            })).json) || void 0 === lP ? void 0 : lP.featureFlagPayloads;
            GP = (null == JP ? void 0 : JP[PP]) || void 0
          } catch (PP) {
            return void RP._logger.error("Remote config feature flag request failed", PP)
          }
          try {
            JP(GP)
          } catch (PP) {
            RP._logger.error("Remote config feature flag callback failed", PP)
          }
        }))()
      }
      isFeatureEnabled(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (JP.fresh && !this._flagsLoadedFromRemote) return JP.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + PP + ej), JP.defaultValue;
        const RP = this.getFeatureFlag(PP, JP);
        return TR(RP) ? JP.defaultValue : !!RP
      }
      addFeatureFlagsHandler(PP) {
        this.featureFlagEventHandlers.push(PP)
      }
      removeFeatureFlagsHandler(PP) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((JP => JP !== PP))
      }
      receivedFeatureFlags(PP, JP, RP) {
        this._receivedFeatureFlags(PP, JP, RP)
      }
      _receivedFeatureFlags(PP, JP, RP) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const AP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            fP = arguments.length > 4 ? arguments[4] : void 0,
            sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kj;
          const SP = ((PP, JP) => {
              const RP = PP.flags;
              if (RP) {
                const JP = Object.fromEntries(Object.keys(RP).map((PP => {
                    var JP;
                    return [PP, null !== (JP = RP[PP].variant) && void 0 !== JP ? JP : RP[PP].enabled]
                  }))),
                  AP = Object.fromEntries(Object.keys(RP).filter((PP => RP[PP].enabled)).filter((PP => {
                    var JP;
                    return !TR(null === (JP = RP[PP].metadata) || void 0 === JP ? void 0 : JP.payload)
                  })).map((PP => {
                    var JP;
                    return [PP, null === (JP = RP[PP].metadata) || void 0 === JP ? void 0 : JP.payload]
                  })));
                return Lf(Lf({}, PP), {}, {
                  featureFlags: JP,
                  featureFlagPayloads: AP
                })
              }
              return PP.featureFlags && JP.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), PP
            })(PP, sP),
            wP = SP.flags,
            yP = SP.featureFlags,
            zP = SP.featureFlagPayloads;
          if (!yP) return;
          const pP = PP.requestId,
            xP = PP.evaluatedAt;
          if (HR(yP)) {
            sP.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const PP = {};
            if (yP)
              for (let JP = 0; yP.length > JP; JP++) PP[yP[JP]] = !0;
            return {
              [GP]: yP,
              [vP]: PP,
              [jP]: !1
            }
          }
          let HP = yP,
            ZP = zP,
            nP = wP;
          if (null == fP ? void 0 : fP.partialResponse) {
            const PP = Object.keys(HP),
              fP = ZP || {};
            HP = Lf(Lf({}, JP), HP), ZP = Lf(Lf({}, RP), fP), PP.forEach((PP => {
              PP in fP || null == ZP || delete ZP[PP]
            })), nP = Lf(Lf({}, AP), nP)
          } else if (PP.errorsWhileComputingFlags)
            if (wP) {
              const PP = new Set(Object.keys(wP).filter((PP => {
                var JP;
                return !(null === (JP = wP[PP]) || void 0 === JP ? void 0 : JP.failed)
              })));
              HP = Lf(Lf({}, JP), Object.fromEntries(Object.entries(HP).filter((JP => {
                let [RP] = JP;
                return PP.has(RP)
              }))));
              const fP = Object.fromEntries(Object.entries(ZP || {}).filter((JP => {
                let [RP] = JP;
                return PP.has(RP)
              })));
              ZP = Lf(Lf({}, RP), fP), PP.forEach((PP => {
                PP in fP || null == ZP || delete ZP[PP]
              })), nP = Lf(Lf({}, AP), Object.fromEntries(Object.entries(nP || {}).filter((JP => {
                let [RP] = JP;
                return PP.has(RP)
              }))))
            } else HP = Lf(Lf({}, JP), HP), ZP = Lf(Lf({}, RP), ZP), nP = Lf(Lf({}, AP), nP);
          return Lf(Lf({
            [GP]: Object.keys(Cj(HP)),
            [vP]: HP || {},
            [LP]: ZP || {},
            [lP]: nP || {},
            [jP]: !0 === PP.minimalFlagCalledEvents
          }, pP ? {
            [gP]: pP
          } : {}), xP ? {
            [IP]: xP
          } : {})
        }(PP, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), RP, this._logger);
        if (AP)
          if (!1 === (null == RP ? void 0 : RP.persist)) {
            const PP = !TR(this._client.kv.get(vP));
            this._bootstrapState = AP, PP || this._set(AP)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(AP, PP, !!(null == RP ? void 0 : RP.partialResponse)), this._set(AP);
        else JP && this._fallBackToPersistedFlags();
        JP || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(JP)
      }
      override(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: PP,
          suppressWarning: JP
        })
      }
      overrideFeatureFlags(PP) {
        this._overrideFeatureFlags(PP)
      }
      _overrideFeatureFlags(PP) {
        if (this._client) {
          if (!1 === PP) return this._remove([HP, ZP]), this._fireFeatureFlagsCallbacks(), void qj.info("All overrides cleared");
          if (HR(PP)) return this._set({
            [HP]: Qj(PP)
          }), this._fireFeatureFlagsCallbacks(), void qj.info("Flag overrides set", {
            flags: PP
          });
          if (PP && "object" == typeof PP && ("flags" in PP || "payloads" in PP)) {
            var JP;
            const RP = PP;
            this._override_warning = Boolean(null !== (JP = RP.suppressWarning) && void 0 !== JP && JP);
            const AP = {},
              fP = RP.flags,
              sP = RP.payloads;
            return fP && (AP[HP] = HR(fP) ? Qj(fP) : fP), sP && (AP[ZP] = sP), Object.keys(AP).length && this._set(AP), !1 === fP && !1 === sP ? this._remove([HP, ZP]) : !1 === fP ? this._remove(HP) : !1 === sP && this._remove(ZP), this._fireFeatureFlagsCallbacks(), !1 === fP ? qj.info("Flag overrides cleared") : fP && qj.info("Flag overrides set", {
              flags: fP
            }), void(!1 === sP ? qj.info("Payload overrides cleared") : sP && qj.info("Payload overrides set", {
              payloads: sP
            }))
          }
          if (PP && "object" == typeof PP) return this._set({
            [HP]: PP
          }), this._fireFeatureFlagsCallbacks(), void qj.info("Flag overrides set", {
            flags: PP
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: PP
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(PP) {
        if (this.addFeatureFlagsHandler(PP), this._hasLoadedFlags) {
          const {
            flags: JP,
            flagVariants: RP
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            PP(JP, RP)
          } catch (PP) {
            this._logger.error("Error while running feature flags callback", PP)
          }
        }
        return () => this.removeFeatureFlagsHandler(PP)
      }
      updateEarlyAccessFeatureEnrollment(PP, JP, RP) {
        var AP;
        const fP = (this._prop("$early_access_features") || []).find((JP => JP.flagKey === PP)),
          sP = {
            [`$feature_enrollment/${PP}`]: JP
          },
          SP = {
            $feature_flag: PP,
            $feature_enrollment: JP,
            $set: sP
          };
        fP && (SP.$early_access_feature_name = fP.name), RP && (SP.$feature_enrollment_stage = RP);
        const lP = Lf(Lf({}, this.getFlagVariants()), {}, {
          [PP]: JP
        });
        null === (AP = this._crossTabPersistence) || void 0 === AP || AP.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [PP],
          $enabled_feature_flags: [PP],
          $stored_person_properties: Object.keys(sP)
        }), this._set({
          [GP]: Object.keys(Cj(lP)),
          [vP]: lP,
          [zP]: Lf(Lf({}, this._prop("$stored_person_properties") || {}), sP)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var wP;
          null === (wP = this._client) || void 0 === wP || wP.capture("$feature_enrollment_update", SP)
        } catch (PP) {
          this._logger.error("Failed to capture early access feature enrollment", PP)
        }
      }
      getEarlyAccessFeatures(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = this._prop(SP);
        !AP || JP ? this._getEarlyAccessFeatures(PP, RP) : PP(AP)
      }
      _getEarlyAccessFeatures(PP, JP) {
        var RP = this;
        return BR((function*() {
          const AP = RP._client;
          if (!AP) return;
          const fP = JP ? `&${JP.map((PP=>`stage=${PP}`)).join("&")}` : "";
          let sP;
          try {
            const PP = yield AP.sendRequest(`/api/early_access_features/?token=${AP.projectToken}${fP}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!PP.json) return;
            sP = PP.json.earlyAccessFeatures, RP._set({
              [SP]: sP
            })
          } catch (PP) {
            return void RP._logger.error("Early access feature request failed", PP)
          }
          try {
            PP(sP)
          } catch (PP) {
            RP._logger.error("Early access feature callback failed", PP)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const PP = this.getFlags(),
          JP = this.getFlagVariants();
        return {
          flags: PP.filter((PP => JP[PP])),
          flagVariants: Object.keys(JP).filter((PP => JP[PP])).reduce(((PP, RP) => (PP[RP] = JP[RP], PP)), {})
        }
      }
      _fireFeatureFlagsCallbacks(PP) {
        this._rebuildEventProperties();
        const {
          flags: JP,
          flagVariants: RP
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((AP => {
          try {
            AP(JP, RP, {
              errorsLoading: PP
            })
          } catch (PP) {
            this._logger.error("Error while running feature flags callback", PP)
          }
        }))
      }
      setPersonPropertiesForFlags(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(PP, JP)
      }
      _setPersonPropertiesForFlags(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = this._prop("$stored_person_properties") || {},
          AP = (null == PP ? void 0 : PP.$set) || ((null == PP ? void 0 : PP.$set_once) ? {} : PP),
          fP = null == PP ? void 0 : PP.$set_once,
          sP = {};
        if (fP)
          for (const SP in fP)({}).hasOwnProperty.call(fP, SP) && (SP in RP || (sP[SP] = fP[SP]));
        this._set({
          [zP]: Lf(Lf(Lf({}, RP), sP), AP)
        }), JP && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = Lf({}, this._prop("$stored_person_properties") || {});
        PP.forEach((PP => {
          delete RP[PP]
        })), this._set({
          [zP]: RP
        }), JP && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(zP), PP && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = this._prop("$stored_group_properties") || {},
          AP = Lf({}, RP);
        for (const fP of Object.keys(PP)) AP[fP] = Lf(Lf({}, RP[fP]), PP[fP]);
        this._set({
          [yP]: AP
        }), JP && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(PP) {
        if (PP) {
          const JP = this._prop("$stored_group_properties") || {};
          this._set({
            [yP]: Lf(Lf({}, JP), {}, {
              [PP]: {}
            })
          })
        } else this._remove(yP)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "NR"), this._settleReloads(this._activeReloads, "NR"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Uj = dS("[FeatureFlags]");
    var tj = class {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(PP, JP)
      }
      update(PP, JP) {
        this._snapshot = ((PP, JP) => {
          var RP, AP, fP, sP, SP, GP, lP, wP;
          return {
            bootstrap: {
              featureFlags: null !== (RP = null === (AP = PP.bootstrap) || void 0 === AP ? void 0 : AP.featureFlags) && void 0 !== RP ? RP : void 0,
              featureFlagPayloads: null !== (fP = null === (sP = PP.bootstrap) || void 0 === sP ? void 0 : sP.featureFlagPayloads) && void 0 !== fP ? fP : void 0
            },
            remoteRequestsDisabled: JP,
            featureFlagsDisabled: !!PP.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!PP.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!PP.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: PP.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (SP = PP.remote_config_refresh_interval_ms) && void 0 !== SP ? SP : 3e5,
            idleRefreshBackoff: TR(PP.remote_config_refresh_interval_ms),
            requestTimeoutMs: PP.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (GP = PP.feature_flag_request_max_retries) && void 0 !== GP ? GP : 1),
            compression: PP.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (lP = null !== (wP = PP.evaluation_contexts) && void 0 !== wP ? wP : PP.evaluation_environments) && void 0 !== lP ? lP : [],
            flagKeys: HR(PP.flag_keys) ? PP.flag_keys : void 0
          }
        })(PP, JP), !PP.evaluation_environments || PP.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Uj.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), TR(PP.flag_keys) || HR(PP.flag_keys) || Uj.error("Invalid flag_keys found:", PP.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const bj = PP => cR(PP) && ("RangeError" === PP.name && 0 === PP.message.indexOf("Maximum call stack size exceeded") || "InternalError" === PP.name && "too much recursion" === PP.message),
      Vj = dS("[Error tracking]"),
      Ej = "webkit-masked-url:",
      uj = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Pv = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Ej],
      Jv = ["__firefox__", "__gCrWeb"],
      Rv = "Refusing to render web experiment since the viewer is a likely bot",
      Av = {
        icontains: (PP, JP) => JP.toLowerCase().indexOf(PP.toLowerCase()) > -1,
        not_icontains: (PP, JP) => -1 === JP.toLowerCase().indexOf(PP.toLowerCase()),
        regex: (PP, JP) => fg(JP, PP),
        not_regex: (PP, JP) => !fg(JP, PP),
        exact: (PP, JP) => JP === PP,
        is_not: (PP, JP) => JP !== PP
      },
      fv = dS("[Conversations]"),
      sv = "Conversations not available yet.";

    function Sv(PP, JP) {
      var RP, AP, fP, sP, SP, GP, lP;
      const wP = null !== (RP = null == PP ? void 0 : PP.flushIntervalMs) && void 0 !== RP ? RP : 3e3,
        IP = null !== (AP = null == PP ? void 0 : PP.maxBufferSize) && void 0 !== AP ? AP : 100,
        gP = (null == JP ? void 0 : JP.consoleCapture) ? void 0 : null !== (fP = null == PP ? void 0 : PP.maxLogsPerInterval) && void 0 !== fP ? fP : 1e3,
        jP = TR(gP) ? Math.max(IP, 2048) : Math.max(IP, gP),
        vP = Lf(Lf({}, function() {
          let PP = "",
            JP = "";
          try {
            var RP;
            const AP = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              fP = null == AP || null === (RP = AP.navigator) || void 0 === RP ? void 0 : RP.userAgent;
            fP && ([PP, JP] = bA(fP))
          } catch (PP) {}
          return function(PP, JP) {
            const RP = function(PP) {
              if (PP) return {}.hasOwnProperty.call(TS, PP) ? TS[PP] : PP
            }(PP);
            return Lf(Lf({}, RP ? {
              "os.name": RP
            } : {}), JP ? {
              "os.version": JP
            } : {})
          }(PP, JP)
        }()), null == PP ? void 0 : PP.resourceAttributes);
      return {
        serviceName: null !== (sP = null !== (SP = null == vP ? void 0 : vP["service.name"]) && void 0 !== SP ? SP : null == PP ? void 0 : PP.serviceName) && void 0 !== sP ? sP : null == JP ? void 0 : JP.serviceNameDefault,
        serviceVersion: null !== (GP = null == vP ? void 0 : vP["service.version"]) && void 0 !== GP ? GP : null == PP ? void 0 : PP.serviceVersion,
        environment: null !== (lP = null == vP ? void 0 : vP["deployment.environment"]) && void 0 !== lP ? lP : null == PP ? void 0 : PP.environment,
        resourceAttributes: vP,
        beforeSend: null == PP ? void 0 : PP.beforeSend,
        flushIntervalMs: wP,
        maxBufferSize: IP,
        maxQueueSize: jP,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: wP,
        maxLogsPerInterval: gP,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Gv = ["debug", "log", "warn", "error", "info"],
      lv = PP => {
        for (; null == PP ? void 0 : PP.__rrweb_original__;) PP = PP.__rrweb_original__;
        return PP
      },
      wv = "console",
      Iv = "__posthogHandledLogsRequestError",
      gv = (PP, JP) => {
        const RP = PP instanceof Error ? PP : new Error(JP);
        return RP[Iv] = !0, RP
      },
      jv = PP => !!PP && "object" == typeof PP && !0 === PP[Iv];
    var vv = class {
      get _coreLogger() {
        var PP = this;
        return Lf(Lf({}, this._logger), {}, {
          error: function() {
            for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
            RP.some(jv) || PP._logger.error(...RP)
          }
        })
      }
      constructor(PP, JP) {
        var RP;
        this._configSource = PP, this._getSdkContext = JP, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = dS("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var PP, JP;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (PP = this._core) || void 0 === PP || PP.onReconnect(), null === (JP = this._consoleCore) || void 0 === JP || JP.onReconnect())
        }, this._isLogsEnabled = !!(null === (RP = PP.get()) || void 0 === RP ? void 0 : RP.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (AP) {
            this._window = void 0
          }
          this._window && (ES(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(PP, JP, RP, AP) {
        this._listenForReconnect();
        const fP = Sv(this._configSource.get(), RP);
        return [new oS(this._createHost(PP, JP), fP, this._coreLogger, (() => this._getSdkContext()), (PP => PP()), void 0, AP), fP]
      }
      _getCore() {
        const PP = this._configSource.get();
        var JP;
        return this._core && this._resolvedFrom === PP || (null === (JP = this._core) || void 0 === JP || JP.reset(), this._resolvedFrom = PP, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (PP => {
          this._queue = PP
        }))), this._core
      }
      _getConsoleCore() {
        const PP = this._configSource.get();
        var JP;
        return this._consoleCore && this._consoleResolvedFrom === PP || (null === (JP = this._consoleCore) || void 0 === JP || JP.reset(), this._consoleResolvedFrom = PP, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (PP => {
          this._consoleQueue = PP
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, wv)), this._consoleCore
      }
      setup(PP) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = PP, this._logger = PP.logger.createLogger("[logs]"), hj(PP.kv.initialize(), (() => {
          this._disposed || this._finishSetup(PP)
        }))
      }
      _finishSetup(PP) {
        var JP;
        this._listenForReconnect(), (null === (JP = this._configSource.get()) || void 0 === JP ? void 0 : JP.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && PP.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let RP = !1;
        const AP = PP.onRemoteConfig((PP => {
          var JP;
          RP = PP.ok && !0 === (null === (JP = PP.config.logs) || void 0 === JP ? void 0 : JP.captureConsoleLogs), this.onRemoteConfig(PP)
        }));
        this._disposed ? AP.dispose() : (this._remoteConfigSubscription = AP, RP || this.loadIfEnabled())
      }
      dispose() {
        var PP, JP, RP, AP, fP, sP, SP;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (PP = this._remoteConfigSubscription) || void 0 === PP || PP.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (JP = this._window) || void 0 === JP || JP.removeEventListener("online", this._onReconnect), null === (RP = this._consoleLogsDispose) || void 0 === RP || RP.call(this), this._consoleLogsDispose = void 0, null === (AP = this._core) || void 0 === AP || AP.clearQueue(), null === (fP = this._consoleCore) || void 0 === fP || fP.clearQueue(), null === (sP = this._core) || void 0 === sP || sP.reset(), null === (SP = this._consoleCore) || void 0 === SP || SP.reset())
      }
      onRemoteConfig(PP) {
        var JP, RP;
        if (this._disposed) return;
        const AP = PP.ok ? null === (JP = PP.config.logs) || void 0 === JP ? void 0 : JP.captureConsoleLogs : void 0;
        iR(AP) ? this._stopRecorderStartedByPersistedHint() : (null === (RP = this._client) || void 0 === RP || RP.kv.set(this._configSource.captureHintKey, !!AP), AP ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var PP, JP, RP, AP;
        this._stopConsoleRecorder(), null === (PP = this._core) || void 0 === PP || PP.clearQueue(), this._queue = [], null === (JP = this._core) || void 0 === JP || JP.reset(), null === (RP = this._consoleCore) || void 0 === RP || RP.clearQueue(), this._consoleQueue = [], null === (AP = this._consoleCore) || void 0 === AP || AP.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(PP) {
        !this._disposed && this._client && this._getCore().captureLog(PP)
      }
      captureConsoleLog(PP) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(PP)
      }
      captureBufferedConsoleLog(PP, JP, RP) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(PP, {
          context: JP,
          occurredAtMs: RP
        })
      }
      _onOptOut() {
        var PP;
        this._stopConsoleRecorder(), null === (PP = this._consoleCore) || void 0 === PP || PP.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var PP, JP = this;
        if (this._isRecordingConsole || !(null === (PP = this._window) || void 0 === PP ? void 0 : PP.console)) return;
        const RP = Sv(this._configSource.get()).maxBufferSize;
        let AP = !0;
        this._consoleRecorderUnpatchers.push((() => {
          AP = !1
        }));
        for (const fP of Gv) {
          let sP;
          try {
            sP = lv(this._window.console[fP])
          } catch (PP) {
            continue
          }
          sP && this._consoleRecorderUnpatchers.push(Sj(this._window.console, fP, (PP => {
            const SP = function() {
              for (var sP = arguments.length, SP = new Array(sP), GP = 0; GP < sP; GP++) SP[GP] = arguments[GP];
              try {
                AP && JP._recordConsoleEntry(fP, SP, RP)
              } catch (fP) {}
              return PP.apply(JP._window.console, SP)
            };
            return SP.__rrweb_original__ = sP, SP
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(PP, JP, RP) {
        var AP;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== JP.length)
          if (null === (AP = this._client) || void 0 === AP ? void 0 : AP.canCapture) {
            if (RP > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: PP,
                  args: JP,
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
          for (const PP of this._consoleRecorderUnpatchers) PP();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const PP = this._consoleBuffer;
        return this._stopConsoleRecorder(), PP
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (PP, JP) => this.captureLog({
            body: PP,
            level: "trace",
            attributes: JP
          }),
          debug: (PP, JP) => this.captureLog({
            body: PP,
            level: "debug",
            attributes: JP
          }),
          info: (PP, JP) => this.captureLog({
            body: PP,
            level: "info",
            attributes: JP
          }),
          warn: (PP, JP) => this.captureLog({
            body: PP,
            level: "warn",
            attributes: JP
          }),
          error: (PP, JP) => this.captureLog({
            body: PP,
            level: "error",
            attributes: JP
          }),
          fatal: (PP, JP) => this.captureLog({
            body: PP,
            level: "fatal",
            attributes: JP
          })
        }), this._capture_logger
      }
      flushLogs(PP) {
        this._client && (PP ? this._flushViaTransport(PP) : (this._core && this._core.flush().catch((PP => this._logFlushError(PP))), this._consoleCore && this._consoleCore.flush().catch((PP => this._logFlushError(PP)))))
      }
      flush() {
        var PP = this;
        return BR((function*() {
          var JP, RP;
          const AP = null === (JP = PP._core) || void 0 === JP ? void 0 : JP.flush().catch((JP => PP._logFlushError(JP))),
            fP = null === (RP = PP._consoleCore) || void 0 === RP ? void 0 : RP.flush().catch((JP => PP._logFlushError(JP)));
          yield AP, yield fP
        }))()
      }
      _logFlushError(PP) {
        jv(PP) || this._logger.error("PostHog logs flush failed:", PP)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const PP = this._getConsoleLoader();
        if (PP) {
          this._isLoading = !0;
          try {
            PP(((PP, JP) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (PP || !JP) this._logger.error("Could not load logs script", PP), this._stopConsoleRecorder();
                else {
                  const PP = this._takeConsoleBuffer();
                  this._consoleLogsDispose = JP.initialize(this._client), this._isLoaded = !0, PP.length > 0 && JP.replay(this._client, PP)
                }
            }))
          } catch (PP) {
            throw this._isLoading = !1, PP
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(PP, JP) {
        const RP = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !RP.canCapture
          },
          getPersistedProperty: JP => JP === lR.LogsQueue ? PP() : void 0,
          setPersistedProperty(PP, RP) {
            PP === lR.LogsQueue && JP(null != RP ? RP : [])
          },
          _sendLogsBatch: PP => this._sendLogsBatch(PP),
          getLibraryId: () => RP.library.name,
          getLibraryVersion: () => RP.library.version
        }
      }
      _sendLogsBatch(PP) {
        return new Promise((JP => {
          if (kl(this._consecutiveStatusZeroFailures, 3)) return void JP({
            kind: "fatal",
            error: gv(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let RP = !1;
          const AP = PP => {
              RP || (RP = !0, clearTimeout(fP), JP(PP))
            },
            fP = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), AP({
                kind: "retry-later",
                error: gv(void 0, "logs request timed out")
              })
            }), 9e4),
            sP = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: PP,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((PP => {
            var JP;
            const RP = PP.statusCode;
            this._trackEndpointReachability(RP, sP), RP >= 200 && 300 > RP ? AP({
              kind: "ok"
            }) : 413 === RP ? AP({
              kind: "too-large"
            }) : 0 !== RP && 408 !== RP && 429 !== RP && 500 > RP ? AP({
              kind: "fatal",
              error: new Error(`logs request failed with status ${RP}`)
            }) : 0 === RP ? (PP.error || this._logger.warn("Logs request failed before receiving an HTTP response"), AP({
              kind: "retry-later",
              error: gv(PP.error, "logs request failed before receiving an HTTP response")
            })) : AP({
              kind: "retry-later",
              error: null !== (JP = PP.error) && void 0 !== JP ? JP : new Error(`logs request failed with status ${RP}`)
            })
          }), (PP => {
            AP({
              kind: "retry-later",
              error: PP
            })
          }))
        }))
      }
      _trackEndpointReachability(PP, JP) {
        (0 !== PP || JP) && (this._consecutiveStatusZeroFailures = ql(PP, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(PP) {
        this._queue.length > 0 && this._drainQueueViaTransport(PP, this._queue, this._resolvedConfig, this._client.library.name, (PP => {
          this._queue = PP
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(PP, this._consoleQueue, this._consoleResolvedConfig, wv, (PP => {
          this._consoleQueue = PP
        }))
      }
      _drainQueueViaTransport(PP, JP, RP, AP, fP) {
        if (0 === JP.length) return;
        const sP = JP.map((PP => PP.record));
        fP([]);
        const SP = mS(sP, WS(RP, this._client.library.name, this._client.library.version), AP, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: SP,
          compression: "best-available",
          transport: PP,
          timeoutMs: 6e4
        }).catch((PP => this._logFlushError(PP)))
      }
    };
    const yv = dS("[NetworkMetrics]"),
      zv = () => {
        var PP;
        return (null == bJ || null === (PP = bJ.performance) || void 0 === PP ? void 0 : PP.now) ? bJ.performance.now() : Date.now()
      },
      pv = {
        "http:": 80,
        "https:": 443
      },
      xv = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Lv = (PP, JP) => {
        var RP;
        const AP = String(JP);
        return {
          method: String(PP).toUpperCase(),
          url: (null === (RP = dl(AP)) || void 0 === RP ? void 0 : RP.href) || AP
        }
      },
      Hv = function(PP, JP, RP, AP, fP, sP) {
        let SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var GP, lP;
          const wP = fP();
          if (!wP) return;
          const IP = RP || void 0,
            gP = zv() - AP,
            jP = dl(JP.url);
          if (jP && "http:" !== jP.protocol && "https:" !== jP.protocol) return;
          const vP = {
              url: (null == jP ? void 0 : jP.href) || JP.url,
              method: JP.method
            },
            yP = ZR(wP.name) ? wP.name(vP) : hR(wP.name) ? wP.name : "http.client.request.duration";
          if (!yP) return;
          const zP = SP && !IP ? void 0 : ((PP, JP) => PP ? 400 > PP ? void 0 : String(PP) : (null == JP ? void 0 : JP.name) || "_OTHER")(IP, sP),
            pP = Lf(Lf(Lf(Lf(Lf({}, (PP => {
              const JP = xv.has(PP) ? PP : "_OTHER";
              return Lf({
                "http.request.method": JP
              }, "_OTHER" === JP && PP !== JP ? {
                "http.request.method_original": PP
              } : {})
            })(vP.method)), jP ? (PP => {
              return {
                "server.address": PP.hostname.startsWith("[") && PP.hostname.endsWith("]") ? PP.hostname.slice(1, -1) : PP.hostname,
                "server.port": Number(PP.port) || pv[PP.protocol],
                "url.scheme": PP.protocol.slice(0, -1),
                "url.template": (JP = PP.pathname, JP.split("/").map((PP => (PP => /^\d+$/.test(PP) || PP.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(PP))(PP) ? ":id" : PP)).join("/"))
              };
              var JP
            })(jP) : {}), IP ? {
              "http.response.status_code": IP
            } : {}), zP ? {
              "error.type": zP
            } : {}), null === (GP = wP.attributes) || void 0 === GP ? void 0 : GP.call(wP, vP, {
              status: IP,
              durationMs: gP
            }));
          null === (lP = PP.metrics) || void 0 === lP || lP.histogram(yP, gP, {
            unit: "ms",
            attributes: pP
          })
        } catch (PP) {
          yv.error("Failed to record network metric", PP)
        }
      },
      Zv = () => {},
      nv = (PP, JP) => ZR(null == bJ ? void 0 : bJ.fetch) ? Sj(bJ, "fetch", (RP => function() {
        for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
        const SP = zv(),
          GP = RP.apply(this, fP);
        if (!JP()) return GP;
        try {
          var lP, wP, IP;
          const [RP, AP] = fP, sP = Lv(null !== (lP = null !== (wP = null == AP ? void 0 : AP.method) && void 0 !== wP ? wP : null == RP ? void 0 : RP.method) && void 0 !== lP ? lP : "GET", null !== (IP = null == RP ? void 0 : RP.url) && void 0 !== IP ? IP : RP);
          return GP.then((RP => (Hv(PP, sP, null == RP ? void 0 : RP.status, SP, JP, void 0, !0), RP)), (RP => {
            throw Hv(PP, sP, void 0, SP, JP, RP), RP
          }))
        } catch (PP) {
          return yv.error("Failed to observe fetch", PP), GP
        }
      })) : Zv,
      Dv = (PP, JP) => {
        var RP;
        const AP = null == bJ || null === (RP = bJ.XMLHttpRequest) || void 0 === RP ? void 0 : RP.prototype;
        if (!AP) return Zv;
        const fP = new WeakMap,
          sP = Sj(AP, "open", (PP => function() {
            for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
            try {
              (() => DI.has(this))() || fP.set(this, Lv(RP[0], RP[1]))
            } catch (PP) {
              yv.error("Failed to observe XHR open", PP)
            }
            return PP.apply(this, RP)
          })),
          SP = Sj(AP, "send", (RP => function() {
            let AP;
            try {
              const RP = fP.get(this);
              if (RP && JP()) {
                const fP = zv();
                AP = () => {
                  this.removeEventListener("loadend", AP), Hv(PP, RP, this.status, fP, JP)
                }, ES(this, "loadend", AP)
              }
            } catch (PP) {
              yv.error("Failed to observe XHR send", PP)
            }
            try {
              for (var sP = arguments.length, SP = new Array(sP), GP = 0; GP < sP; GP++) SP[GP] = arguments[GP];
              return RP.apply(this, SP)
            } catch (PP) {
              throw AP && this.removeEventListener("loadend", AP), PP
            }
          }));
        return () => {
          sP(), SP()
        }
      },
      Tv = new WeakMap,
      hv = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      av = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Yv(PP) {
      if (PP) return !0 === PP ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== PP.intent,
        model: !1 !== PP.model
      }
    }

    function iv(PP, JP) {
      return {}.hasOwnProperty.call(PP, JP)
    }

    function Wv(PP, JP) {
      const RP = Object.create(PP);
      return JP && Object.defineProperty(RP, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: JP
      }), RP
    }

    function mv(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!hR(PP)) return;
      const AP = PP.trim();
      return AP ? (RP ? function(PP, JP) {
        return function(PP) {
          return PP.length >= 10240 && (rs.test(PP) || function(PP) {
            const JP = Ns.exec(PP);
            if (!JP) return !1;
            let RP;
            try {
              RP = decodeURIComponent(PP.slice(JP[0].length))
            } catch (PP) {
              return !1
            }
            return cs.test(RP.replace(/[\r\n]/g, ""))
          }(PP) || os.test(PP) && Xs.test(PP))
        }(PP) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(PP, JP, RP) {
          const AP = 4 * RP.maxStringLength;
          if (PP.length > AP) {
            const fP = JP(PP.slice(0, function(PP, JP) {
              let RP = JP;
              for (; RP > 0 && !es.test(PP[RP - 1]);) RP--;
              return RP
            }(PP, AP)));
            if (fP.length >= 2 * RP.maxStringLength) return fP + RP.truncationSuffix
          }
          return JP(PP)
        }(PP, (PP => function(PP) {
          return gS(PP, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(PP) {
          let JP = PP.replace(Us, " ");
          return JP = JP.replace(ts, Os), JP = JP.replace(bs, Os), JP = JP.replace(Vs, `$1${Os}`), JP = JP.replace(us, yS), JP = JP.replace(Es, Os), JP = JP.replace(JS, `$1${Os}`), JP = JP.replace(RS, `$1${Os}`), JP
        }(jS(PP)))), JP)
      }(AP, av) : AP).slice(0, JP) : void 0
    }

    function Ov(PP) {
      try {
        return nR(PP) && !0 === PP.isError
      } catch (PP) {
        return !1
      }
    }
    const rv = {
        featureFlags: class extends Mj {
          constructor(PP) {
            const JP = new tj(PP.config, PP._shouldDisableFlags());
            super(JP), this.name = Dg, this._instance = PP, this._mutableConfigSource = JP
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(PP, JP) {
            this._mutableConfigSource.update(PP, JP), this._onConfigUpdated()
          }
        }
      },
      Xv = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var PP;
            return !!(null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP ? void 0 : PP.isStarted)
          }
          get status() {
            var PP, JP;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (PP = null === (JP = this._lazyLoadedSessionRecording) || void 0 === JP ? void 0 : JP.status) && void 0 !== PP ? PP : this._recordingStatus
          }
          constructor(PP) {
            if (this._instance = PP, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = vj, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var PP, JP;
                if (!(null == uJ ? void 0 : uJ.visibilityState) || "visible" === uJ.visibilityState) return !0;
                const RP = null == bJ || null === (PP = bJ.performance) || void 0 === PP || null === (JP = PP.getEntriesByType) || void 0 === JP ? void 0 : JP.call(PP, "visibility-state");
                return !(null == RP ? void 0 : RP.length) || RP.some((PP => "visible" === PP.name))
              })(), this._onVisibilityChange = () => {
                var PP, JP;
                "visible" === (null == uJ ? void 0 : uJ.visibilityState) && (this._documentWasEverVisible = !0, null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP || null === (JP = PP.setDocumentWasEverVisible) || void 0 === JP || JP.call(PP, !0))
              }, !this._instance.sessionManager) throw zj.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == uJ ? void 0 : uJ.addEventListener) && ES(uJ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: PP = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var JP;
            this._sessionRecordingDisposed = !0, null == uJ || null === (JP = uJ.removeEventListener) || void 0 === JP || JP.call(uJ, "visibilitychange", this._onVisibilityChange), PP ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var PP;
            const JP = !!(null === (PP = this._instance.get_property("$session_recording_remote_config")) || void 0 === PP ? void 0 : PP.enabled),
              RP = !this._config.disable_session_recording,
              AP = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return bJ && JP && RP && !AP
          }
          startIfEnabledOrStop(PP) {
            var JP;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (JP = this._lazyLoadedSessionRecording) || void 0 === JP ? void 0 : JP.isStarted)) return;
            const RP = !TR(Object.assign) && !TR(Array.from);
            this._isRecordingEnabled && RP ? (this._lazyLoadAndStart(PP), zj.info("starting")) : (this._recordingStatus = vj, this.stopRecording())
          }
          _lazyLoadAndStart(PP) {
            var JP, RP;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = yj), (null == GR || null === (JP = GR.__PosthogExtensions__) || void 0 === JP || null === (JP = JP.rrweb) || void 0 === JP ? void 0 : JP.record) && (null === (RP = GR.__PosthogExtensions__) || void 0 === RP ? void 0 : RP.initSessionRecording)) this._onScriptLoaded(PP);
              else {
                var AP, fP;
                const JP = this._instance.sessionManager;
                null === (AP = GR.__PosthogExtensions__) || void 0 === AP || null === (fP = AP.loadExternalDependency) || void 0 === fP || fP.call(AP, this._instance, this._scriptName, (RP => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === JP) return RP ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), zj.error("could not load recorder", RP)) : void this._onScriptLoaded(PP);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var PP, JP;
            null === (PP = this._persistFlagsOnSessionListener) || void 0 === PP || PP.call(this), this._persistFlagsOnSessionListener = void 0, null === (JP = this._lazyLoadedSessionRecording) || void 0 === JP || JP.stop()
          }
          _discardRecording() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var JP, RP;
            null === (JP = this._persistFlagsOnSessionListener) || void 0 === JP || JP.call(this), this._persistFlagsOnSessionListener = void 0, null === (RP = this._lazyLoadedSessionRecording) || void 0 === RP || RP.discard({
              discardProducerEvents: PP
            })
          }
          _resetSampling() {
            var PP, JP;
            null === (PP = this._persistence) || void 0 === PP || PP.unregister("$session_is_sampled"), null === (JP = this._persistence) || void 0 === JP || JP.unregister("$replay_sample_rate")
          }
          _validateSampleRate(PP, JP) {
            if (iR(PP)) return null;
            const RP = WR(PP) ? PP : parseFloat(PP);
            return "number" != typeof(AP = RP) || !Number.isFinite(AP) || 0 > AP || AP > 1 ? (zj.warn(`${JP} must be between 0 and 1. Ignoring invalid value:`, PP), null) : RP;
            var AP
          }
          _persistRemoteConfig(PP) {
            if (this._persistence) {
              var JP, RP;
              const AP = this._persistence,
                fP = () => {
                  var JP;
                  const RP = !1 === PP.sessionRecording ? void 0 : PP.sessionRecording,
                    fP = this._validateSampleRate(null === (JP = this._config.session_recording) || void 0 === JP ? void 0 : JP.sampleRate, "session_recording.sampleRate"),
                    sP = this._validateSampleRate(null == RP ? void 0 : RP.sampleRate, "remote config sampleRate"),
                    SP = null != fP ? fP : sP;
                  iR(SP) && this._resetSampling();
                  const GP = null == RP ? void 0 : RP.minimumDurationMilliseconds;
                  AP.register({
                    [QP]: Lf(Lf({
                      cache_timestamp: Date.now(),
                      enabled: !!RP
                    }, RP), {}, {
                      networkPayloadCapture: Lf({
                        capturePerformance: PP.capturePerformance
                      }, null == RP ? void 0 : RP.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == RP ? void 0 : RP.recordCanvas,
                        fps: null == RP ? void 0 : RP.canvasFps,
                        quality: null == RP ? void 0 : RP.canvasQuality
                      },
                      sampleRate: SP,
                      minimumDurationMilliseconds: TR(GP) ? null : GP,
                      endpoint: null == RP ? void 0 : RP.endpoint,
                      triggerMatchType: null == RP ? void 0 : RP.triggerMatchType,
                      masking: null == RP ? void 0 : RP.masking,
                      urlTriggers: null == RP ? void 0 : RP.urlTriggers,
                      version: null == RP ? void 0 : RP.version,
                      triggerGroups: null == RP ? void 0 : RP.triggerGroups
                    })
                  })
                };
              fP(), null === (JP = this._persistFlagsOnSessionListener) || void 0 === JP || JP.call(this), this._persistFlagsOnSessionListener = null === (RP = this._instance.sessionManager) || void 0 === RP ? void 0 : RP.onSessionId(fP)
            }
          }
          onRemoteConfig(PP) {
            const JP = PP.ok ? PP.config : void 0;
            return JP && "sessionRecording" in JP ? !1 === JP.sessionRecording ? (this._persistRemoteConfig(JP), void this._discardRecording()) : (this._persistRemoteConfig(JP), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [OJ]: !0
            }), zj.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var RP;
            (null === (RP = this._lazyLoadedSessionRecording) || void 0 === RP ? void 0 : RP.log) ? this._lazyLoadedSessionRecording.log(PP, JP): zj.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var PP, JP;
            const RP = null === (PP = this._instance) || void 0 === PP || null === (PP = PP.persistence) || void 0 === PP ? void 0 : PP.get_property(QP);
            return (null == RP || null === (JP = RP.scriptConfig) || void 0 === JP ? void 0 : JP.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const PP = this._instance.get_property(QP);
            if (!PP) return !1;
            let JP;
            try {
              JP = "object" == typeof PP ? PP : JSON.parse(PP)
            } catch (PP) {
              return zj.warn("persisted remote config for session recording is invalid and will be ignored", PP), !1
            }
            return !iR(JP.cache_timestamp) && 36e5 >= Date.now() - JP.cache_timestamp
          }
          _onScriptLoaded(PP) {
            var JP, RP, AP;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.initSessionRecording)) return zj.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [mJ]: !0
              });
              var fP;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (fP = GR.__PosthogExtensions__) || void 0 === fP ? void 0 : fP.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", zj.info("persisted remote config is stale, requesting fresh config before starting"), void new Kw(this._instance).load()
              }
              this._recordingStatus = yj, null === (RP = (AP = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === RP || RP.call(AP, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(PP)
            } else this._recordingStatus = vj
          }
          onRRwebEmit(PP) {
            var JP, RP;
            null === (JP = this._lazyLoadedSessionRecording) || void 0 === JP || null === (RP = JP.onRRwebEmit) || void 0 === RP || RP.call(JP, PP)
          }
          overrideLinkedFlag() {
            var PP, JP;
            this._lazyLoadedSessionRecording || null === (JP = this._persistence) || void 0 === JP || JP.register({
              $replay_override_linked_flag: !0
            }), null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP || PP.overrideLinkedFlag()
          }
          overrideSampling() {
            var PP, JP;
            this._lazyLoadedSessionRecording || null === (JP = this._persistence) || void 0 === JP || JP.register({
              $replay_override_sampling: !0
            }), null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP || PP.overrideSampling()
          }
          overrideTrigger(PP) {
            var JP, RP;
            this._lazyLoadedSessionRecording || null === (RP = this._persistence) || void 0 === RP || RP.register({
              ["url" === PP ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (JP = this._lazyLoadedSessionRecording) || void 0 === JP || JP.overrideTrigger(PP)
          }
          get sdkDebugProperties() {
            var PP;
            const JP = {};
            for (const AP of pj) {
              var RP;
              const PP = null === (RP = this._instance.sessionPersistence) || void 0 === RP ? void 0 : RP.get_property(AP);
              TR(PP) || (JP[AP] = PP)
            }
            return Lf(Lf({}, JP), (null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP ? void 0 : PP.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(PP, JP) {
            var RP;
            return !!(null === (RP = this._lazyLoadedSessionRecording) || void 0 === RP ? void 0 : RP.tryAddCustomEvent(PP, JP))
          }
          flushBeforeIdentityReset() {
            var PP, JP;
            null === (PP = this._lazyLoadedSessionRecording) || void 0 === PP || null === (JP = PP.flushBeforeIdentityReset) || void 0 === JP || JP.call(PP)
          }
        }
      },
      ov = {
        autocapture: class extends Jj {
          constructor(PP) {
            super(new Rj(PP)), this.instance = PP
          }
        },
        historyAutocapture: class {
          constructor(PP) {
            this._isFlushingPageview = !1, this._instance = PP, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const PP = this._getCaptureOptions();
            return !!(PP.path || PP.search || this._shouldCaptureHashChanges(PP))
          }
          startIfEnabled() {
            this.isEnabled && (eS.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, eS.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            bJ && bJ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(PP) {
            var JP;
            if (!bJ || (null === (JP = bJ.history[PP]) || void 0 === JP ? void 0 : JP.__posthog_wrapped__)) return;
            const RP = this;
            Sj(bJ.history, PP, (JP => function(AP, fP, sP) {
              var SP;
              RP._isUrlChanging(sP) && RP._flushPendingPageview(), JP.call(this, AP, fP, sP), RP._capturePageview(PP, !RP._isFlushingPageview && "popstate" !== (null == bJ || null === (SP = bJ.event) || void 0 === SP ? void 0 : SP.type))
            }))
          }
          _getCurrentLocation() {
            const PP = null == bJ ? void 0 : bJ.location;
            if (null == PP ? void 0 : PP.pathname) return {
              pathname: PP.pathname,
              search: PP.search,
              hash: PP.hash
            }
          }
          _getCaptureOptions() {
            const PP = this._instance.config.capture_pageview;
            return "history_change" === PP ? {
              path: !0
            } : nR(PP) ? PP : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(PP) {
            const JP = this._getCaptureOptions(),
              RP = this._lastLocation;
            return !(!RP || !(JP.path && PP.pathname !== RP.pathname || JP.search && PP.search !== RP.search || this._shouldCaptureHashChanges(JP) && PP.hash !== RP.hash))
          }
          _capturePageview(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              JP || this._flushPendingPageview();
              const RP = this._getCurrentLocation();
              if (!RP) return;
              if (this._hasLocationChanged(RP)) {
                const RP = () => this._instance.capture(CJ, {
                  navigation_type: PP
                });
                JP ? (this._pendingPageview = RP, Promise.resolve().then((() => this._flushPendingPageview()))) : RP()
              }
              this._lastLocation = RP
            } catch (JP) {
              eS.error(`Error capturing ${PP} pageview`, JP)
            }
          }
          _isUrlChanging(PP) {
            var JP, RP;
            return !(iR(PP) || !bJ) && (null === (JP = dl(String(PP))) || void 0 === JP ? void 0 : JP.href) !== (null === (RP = bJ.location) || void 0 === RP ? void 0 : RP.href)
          }
          _flushPendingPageview() {
            const PP = this._pendingPageview;
            if (PP) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                PP()
              } catch (PP) {
                eS.error("Error capturing deferred pageview", PP)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const PP = () => {
              this._capturePageview("popstate")
            };
            ES(bJ, "popstate", PP), this._popstateListener = () => {
              bJ && bJ.removeEventListener("popstate", PP)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const PP = () => {
              this._capturePageview("hashchange")
            };
            ES(bJ, "hashchange", PP), this._hashchangeListener = () => {
              bJ && bJ.removeEventListener("hashchange", PP)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(PP) {
            var JP;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = PP, this._enabledServerSide = !!(null === (JP = this.instance.persistence) || void 0 === JP ? void 0 : JP.props[NP]), this.rageclicks = new bg(PP.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let PP = 5e3;
            return nR(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (PP = this._config.capture_heatmaps.flush_interval_milliseconds), PP
          }
          get isEnabled() {
            return iR(this._config.capture_heatmaps) ? iR(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              xj.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var PP;
              clearInterval(null !== (PP = this._flushInterval) && void 0 !== PP ? PP : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(PP) {
            if (!PP.ok) return;
            const JP = PP.config;
            if (!("heatmaps" in JP)) return;
            const RP = !!JP.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [NP]: RP
            }), this._enabledServerSide = RP, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const PP = this._buffer;
            return this._buffer = void 0, PP
          }
          _onDeadClick(PP) {
            Lj(PP.originalEvent) && this._onClick(PP.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == uJ ? void 0 : uJ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            bJ && uJ && (this._flushHandler = this._flush.bind(this), ES(bJ, QJ, this._flushHandler), this._onClickHandler = PP => this._onClick(PP || (null == bJ ? void 0 : bJ.event)), ES(uJ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = PP => this._onMouseMove(PP || (null == bJ ? void 0 : bJ.event)), ES(uJ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new hl(this.instance, Dl, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), ES(uJ, nP, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var PP;
            bJ && uJ && (this._flushHandler && bJ.removeEventListener(QJ, this._flushHandler), this._onClickHandler && uJ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && uJ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && uJ.removeEventListener(nP, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (PP = this._deadClicksCapture) || void 0 === PP || PP.stop(), this._initialized = !1)
          }
          _getProperties(PP, JP) {
            const RP = this.instance.scrollManager.scrollY(),
              AP = this.instance.scrollManager.scrollX(),
              fP = this.instance.scrollManager.scrollElement(),
              sP = function(PP, JP, RP) {
                let AP = PP;
                for (; AP && rG(AP) && !XG(AP, "body");) {
                  if (AP === RP) return !1;
                  let GP;
                  try {
                    var fP, sP, SP;
                    GP = null === (fP = null !== (sP = null === (SP = AP.ownerDocument) || void 0 === SP ? void 0 : SP.defaultView) && void 0 !== sP ? sP : bJ) || void 0 === fP ? void 0 : fP.getComputedStyle(AP).position
                  } catch (PP) {
                    return !1
                  }
                  if (jR(JP, GP)) return !0;
                  AP = CG(AP)
                }
                return !1
              }(dG(PP), ["fixed", "sticky"], fP);
            return {
              x: PP.clientX + (sP ? 0 : AP),
              y: PP.clientY + (sP ? 0 : RP),
              target_fixed: sP,
              type: JP
            }
          }
          _onClick(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var RP;
            if (OG(PP.target) || !Lj(PP)) return;
            const AP = this._getProperties(PP, JP);
            (null === (RP = this.rageclicks) || void 0 === RP ? void 0 : RP.isRageClick(PP.clientX, PP.clientY, (new Date).getTime())) && fl(dG(PP), this.instance.config.rageclick) && this._capture(Lf(Lf({}, AP), {}, {
              type: "rageclick"
            })), this._capture(AP)
          }
          _onMouseMove(PP) {
            !OG(PP.target) && Lj(PP) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(PP, "mousemove"))
            }), 500))
          }
          _capture(PP) {
            if (!bJ) return;
            const JP = this._config.disable_capture_url_hashes ? If(bJ.location.href) : bJ.location.href,
              RP = this._config.custom_personal_data_properties,
              AP = this._config.mask_personal_data_properties ? [...Cl, ...RP || []] : [],
              fP = Bl(JP, AP, Ul);
            this._buffer = this._buffer || {}, this._buffer[fP] || (this._buffer[fP] = []), this._buffer[fP].push(PP)
          }
          _flush() {
            this._buffer && !DR(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: hl,
        webVitalsAutocapture: class {
          constructor(PP) {
            var JP;
            this._instance = PP, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Lf({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((PP, JP) => Lf(Lf({}, PP), {}, {
                [`$web_vitals_${JP.name}_event`]: Lf({}, JP),
                [`$web_vitals_${JP.name}_value`]: JP.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = PP => {
              var JP;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, iR(null == PP ? void 0 : PP.name) || iR(null == PP ? void 0 : PP.value)) return void lj.error("Invalid metric received", PP);
              const RP = "string" == typeof PP.navigationURL ? PP.navigationURL : void 0,
                AP = this._maskedURL(RP);
              if (TR(AP)) return;
              const fP = WR(PP.navigationId) || "string" == typeof PP.navigationId ? `navigation:${PP.navigationId}` : `url:${AP}`;
              if (this._maxAllowedValue && PP.value >= this._maxAllowedValue) return void lj.error("Ignoring metric with value >= " + this._maxAllowedValue, PP);
              this._buffer.navigationKey !== fP && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), TR(this._buffer.navigationKey) && (this._buffer.navigationKey = fP, this._buffer.url = AP), this._buffer.firstMetricTimestamp = TR(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const sP = null === (JP = this._instance.sessionManager) || void 0 === JP ? void 0 : JP.checkAndGetSessionAndWindowId(!0),
                SP = Lf(Lf(Lf({}, PP), RP ? {
                  navigationURL: AP
                } : {}), {}, {
                  $current_url: AP,
                  timestamp: Date.now()
                });
              if (delete SP.entries, nR(PP.attribution) && this.attributionMetrics.indexOf(PP.name) > -1) {
                const JP = {};
                for (const RP of jj) {
                  const AP = "url" === RP && "string" == typeof PP.attribution[RP] ? this._maskedURL(PP.attribution[RP]) : PP.attribution[RP];
                  TR(AP) || (JP[RP] = AP)
                }
                SP.attribution = JP
              } else delete SP.attribution;
              TR(sP) || (SP.$session_id = sP.sessionId, SP.$window_id = sP.windowId), this._buffer.metrics.push(SP), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let PP, JP, RP, AP, fP = !1;
              const sP = GR.__PosthogExtensions__,
                SP = null == sP ? void 0 : sP.postHogWebVitalsCallbacksByFlavor,
                GP = (null == SP ? void 0 : SP[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && TR(SP) ? null == sP ? void 0 : sP.postHogWebVitalsCallbacks : void 0);
              if (!TR(GP)) {
                const sP = GP.withoutAttribution,
                  SP = this.attributionMetrics;
                fP = !TR(sP), PP = SP.indexOf("LCP") > -1 ? GP.onLCP : (null == sP ? void 0 : sP.onLCP) || GP.onLCP, JP = SP.indexOf("CLS") > -1 ? GP.onCLS : (null == sP ? void 0 : sP.onCLS) || GP.onCLS, RP = SP.indexOf("FCP") > -1 ? GP.onFCP : (null == sP ? void 0 : sP.onFCP) || GP.onFCP, AP = SP.indexOf("INP") > -1 ? GP.onINP : (null == sP ? void 0 : sP.onINP) || GP.onINP
              }
              if (!(PP && JP && RP && AP)) return void lj.error("web vitals callbacks not loaded - not starting");
              const lP = {
                  reportSoftNavs: this.useSoftNavs
                },
                wP = fP && this.attributionMetrics.indexOf("INP") > -1 ? Lf(Lf({}, lP), {}, {
                  includeProcessedEventEntries: !1
                }) : lP;
              this.allowedMetrics.indexOf("LCP") > -1 && PP(this._addToBuffer.bind(this), lP), this.allowedMetrics.indexOf("CLS") > -1 && JP(this._addToBuffer.bind(this), lP), this.allowedMetrics.indexOf("FCP") > -1 && RP(this._addToBuffer.bind(this), lP), this.allowedMetrics.indexOf("INP") > -1 && AP(this._addToBuffer.bind(this), wP), this._initialized = !0
            }, this._enabledServerSide = !!(null === (JP = this._instance.persistence) || void 0 === JP ? void 0 : JP.props[qP]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var PP, JP;
            const RP = nR(this._perfConfig) ? null === (PP = this._perfConfig) || void 0 === PP ? void 0 : PP.web_vitals_allowed_metrics : void 0;
            return iR(RP) ? (null === (JP = this._instance.persistence) || void 0 === JP ? void 0 : JP.props.$web_vitals_allowed_metrics) || Ij : RP
          }
          get flushToCaptureTimeoutMs() {
            return (nR(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const PP = nR(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return OR(PP) ? PP ? Ij : [] : HR(PP) ? PP : gj
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const PP = nR(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != PP && PP
          }
          get _maxAllowedValue() {
            const PP = nR(this._perfConfig) && WR(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : wj;
            return PP > 0 && 6e4 >= PP ? wj : PP
          }
          get isEnabled() {
            const PP = null == PR ? void 0 : PR.protocol;
            if ("http:" !== PP && "https:" !== PP) return lj.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const JP = nR(this._perfConfig) ? this._perfConfig.web_vitals : OR(this._perfConfig) ? this._perfConfig : void 0;
            return OR(JP) ? JP : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (lj.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(PP) {
            if (!PP.ok) return;
            const JP = PP.config;
            if (!("capturePerformance" in JP)) return;
            const RP = nR(JP.capturePerformance) && !!JP.capturePerformance.web_vitals,
              AP = nR(JP.capturePerformance) ? JP.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [qP]: RP
            }), this._instance.persistence.register({
              [BP]: AP
            })), this._enabledServerSide = RP, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(PP) {
            var JP;
            const RP = GR.__PosthogExtensions__,
              AP = this._callbackFlavor,
              fP = null == RP ? void 0 : RP.postHogWebVitalsCallbacksByFlavor;
            (null == fP ? void 0 : fP[AP]) || "web-vitals" === AP && TR(fP) && (null == RP ? void 0 : RP.postHogWebVitalsCallbacks) ? PP() : null == RP || null === (JP = RP.loadExternalDependency) || void 0 === JP || JP.call(RP, this._instance, AP, (JP => {
              JP ? lj.error("failed to load script", JP) : PP()
            }))
          }
          _maskedURL(PP) {
            const JP = PP || (null == bJ ? void 0 : bJ.location.href);
            if (!JP) return void lj.error("Could not determine current URL");
            const RP = this._instance.config.disable_capture_url_hashes ? If(JP) : JP,
              AP = this._instance.config.custom_personal_data_properties,
              fP = this._instance.config.mask_personal_data_properties ? [...Cl, ...AP || []] : [];
            return Bl(RP, fP, Ul)
          }
        }
      },
      Nv = {
        exceptionObserver: class {
          constructor(PP) {
            var JP;
            this._startCapturing = () => {
              var PP;
              if (!bJ || !this.isEnabled || !(null === (PP = GR.__PosthogExtensions__) || void 0 === PP ? void 0 : PP.errorWrappingFunctions)) return;
              const JP = GR.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                RP = GR.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                AP = GR.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = JP(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = RP(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = AP(this.captureException.bind(this)))
              } catch (PP) {
                Aj.error("failed to start", PP), this._stopCapturing()
              }
            }, this._instance = PP, this._remoteEnabled = !!(null === (JP = this._instance.persistence) || void 0 === JP ? void 0 : JP.props[cP]), this._rateLimiter = new tR(Lf(Lf({}, function() {
              let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var JP, RP, AP, fP;
              return {
                refillRate: null !== (JP = null !== (RP = PP.exceptionRateLimiterRefillRate) && void 0 !== RP ? RP : PP.__exceptionRateLimiterRefillRate) && void 0 !== JP ? JP : 1,
                bucketSize: null !== (AP = null !== (fP = PP.exceptionRateLimiterBucketSize) && void 0 !== fP ? fP : PP.__exceptionRateLimiterBucketSize) && void 0 !== AP ? AP : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Aj
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const PP = this._instance.config.capture_exceptions;
            let JP = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return nR(PP) ? JP = Lf(Lf({}, JP), PP) : (TR(PP) ? this._remoteEnabled : PP) && (JP = Lf(Lf({}, JP), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), JP
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Aj.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(PP) {
            var JP, RP, AP;
            (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.errorWrappingFunctions) ? PP(): null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, "exception-autocapture", (JP => {
              if (JP) return Aj.error("failed to load script", JP);
              PP()
            }))
          }
          _stopCapturing() {
            var PP, JP, RP;
            null === (PP = this._unwrapOnError) || void 0 === PP || PP.call(this), this._unwrapOnError = void 0, null === (JP = this._unwrapUnhandledRejection) || void 0 === JP || JP.call(this), this._unwrapUnhandledRejection = void 0, null === (RP = this._unwrapConsoleError) || void 0 === RP || RP.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(PP) {
            if (!PP.ok) return;
            const JP = PP.config;
            "autocaptureExceptions" in JP && (this._remoteEnabled = !!JP.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [cP]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(PP) {
            try {
              var JP, RP, AP;
              const fP = null !== (JP = null == PP || null === (RP = PP.$exception_list) || void 0 === RP || null === (RP = RP[0]) || void 0 === RP ? void 0 : RP.type) && void 0 !== JP ? JP : "Exception";
              if (this._rateLimiter.consumeRateLimit(fP)) return void Aj.info("Skipping exception capture because of client rate limiting.", {
                exception: fP
              });
              null === (AP = this._instance.exceptions) || void 0 === AP || AP.sendExceptionEvent(PP)
            } catch (PP) {}
          }
        },
        exceptions: class {
          constructor(PP) {
            var JP, RP;
            this._suppressionRules = [], this._errorPropertiesBuilder = new af([new bf, new Gs, new Ef, new Vf, new ss, new fs, new Ps, new Ss], function(PP) {
              for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
              return function(JP) {
                let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const fP = [],
                  sP = JP.split("\n"),
                  SP = Math.min(sP.length, AP + 1e3),
                  GP = [];
                for (let IP = AP; SP > IP; IP++) {
                  const JP = sP[IP];
                  if (JP.length > 1024) continue;
                  const AP = df.test(JP) ? JP.replace(df, "$1") : JP;
                  if (!AP.match(/\S*Error: /)) {
                    for (const JP of RP) {
                      const RP = JP(AP, PP);
                      if (RP) {
                        fP.push(RP);
                        const PP = Bf(fP);
                        if (PP) {
                          for (let JP = GP.length - 1; JP >= 0; JP--) {
                            const RP = GP[JP];
                            if (PP.start >= RP.start + RP.length) break;
                            GP.pop()
                          }
                          GP.push(PP)
                        }
                        break
                      }
                    }
                    if (Uf(fP, GP) >= 50) break
                  }
                }
                const lP = [...GP].sort(((PP, JP) => JP.start - PP.start)),
                  wP = lP[lP.length - 1];
                if (wP) {
                  const PP = Cf(fP, wP);
                  fP.splice(wP.start - PP, PP);
                  for (const JP of lP) JP.start -= PP
                }
                for (const PP of lP) Qf(fP, PP);
                return GP.some((PP => 0 === PP.start && fP.length === PP.length)) && function(PP) {
                    const JP = PP.map((PP => `${PP.function}|${PP.filename}|${PP.lineno}|${PP.colno}|${PP.module}`));
                    let RP = 0;
                    for (let AP = 1; JP.length > AP; AP++) tf(JP, AP, RP) && (RP = AP);
                    PP.push(...PP.splice(0, RP))
                  }(fP),
                  function(PP) {
                    if (!PP.length) return [];
                    const JP = Array.from(PP);
                    return JP.reverse(), JP.slice(0, 50).map((PP => {
                      return Lf(Lf({}, PP), {}, {
                        filename: PP.filename || (RP = JP, RP[RP.length - 1] || {}).filename,
                        function: PP.function || "?"
                      });
                      var RP
                    }))
                  }(fP)
              }
            }("web:javascript", Ff, ef)), this._instance = PP, this._suppressionRules = null !== (JP = null === (RP = this._instance.persistence) || void 0 === RP ? void 0 : RP.get_property("$error_tracking_suppression_rules")) && void 0 !== JP ? JP : [], this._exceptionStepsConfig = vs(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new ys(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = vs(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(PP) {
            var JP, RP, AP;
            if (!PP.ok) return;
            const fP = PP.config;
            if (!("errorTracking" in fP)) return;
            const sP = null !== (JP = null === (RP = fP.errorTracking) || void 0 === RP ? void 0 : RP.suppressionRules) && void 0 !== JP ? JP : [],
              SP = null === (AP = fP.errorTracking) || void 0 === AP ? void 0 : AP.captureExtensionExceptions;
            this._suppressionRules = sP, this._instance.persistence && this._instance.persistence.register({
              [FP]: this._suppressionRules,
              [kP]: SP
            })
          }
          get _captureExtensionExceptions() {
            var PP;
            const JP = !!this._instance.get_property(kP),
              RP = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (PP = null != RP ? RP : JP) && void 0 !== PP && PP
          }
          buildProperties(PP, JP) {
            return this._errorPropertiesBuilder.buildFromUnknown(PP, {
              syntheticException: null == JP ? void 0 : JP.syntheticException,
              mechanism: {
                handled: null == JP ? void 0 : JP.handled
              }
            })
          }
          addExceptionStep(PP, JP) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!hR(PP) || 0 === PP.trim().length) return void Vj.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: RP,
                droppedKeys: AP
              } = function(PP) {
                if (!PP) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const JP = [];
                return {
                  sanitizedProperties: Object.keys(PP).reduce(((RP, AP) => Is.has(AP) ? (JP.push(AP), RP) : (RP[AP] = PP[AP], RP)), {}),
                  droppedKeys: JP
                }
              }(this._coerceExceptionStepProperties(JP));
              AP.length > 0 && Vj.warn("Ignoring reserved exception step fields", {
                droppedKeys: AP
              }), this._exceptionStepsBuffer.add(Lf({
                [ls]: PP,
                [ws]: (new Date).toISOString()
              }, RP))
            } catch (PP) {
              Vj.error("Failed to add exception step. Ignoring breadcrumb.", PP)
            }
          }
          sendExceptionEvent(PP) {
            try {
              const JP = PP.$exception_list;
              if (this._isExceptionList(JP)) {
                if (this._matchesSuppressionRule(JP)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Vj.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(JP)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Vj.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(JP)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Vj.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(JP)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Vj.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const RP = this._exceptionStepsConfig.enabled && iR(PP.$exception_steps) ? this._addBufferedExceptionSteps(PP) : PP,
                AP = function() {
                  if ("u" > typeof process) {
                    var PP;
                    const JP = null === (PP = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === PP ? void 0 : PP.trim();
                    if (JP) return JP
                  }
                  const JP = globalThis._posthogReleaseId;
                  return "string" == typeof JP && JP.length > 0 ? JP : void 0
                }();
              AP && (RP.$release_id = AP);
              try {
                const PP = this._instance.capture("$exception", RP, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return PP && this._exceptionStepsBuffer.clear(), PP
              } catch (PP) {
                return bj(PP) || Vj.error("Failed to capture exception event. Dropping this exception.", PP), void this._exceptionStepsBuffer.clear()
              }
            } catch (PP) {
              return void(bj(PP) || Vj.error("Failed to process exception event. Ignoring this exception.", PP))
            }
          }
          _addBufferedExceptionSteps(PP) {
            try {
              const JP = this._exceptionStepsBuffer.getAttachable();
              return 0 === JP.length ? PP : Lf(Lf({}, PP), {}, {
                $exception_steps: JP
              })
            } catch (fP) {
              return Vj.error("Failed to read buffered exception steps. Capturing exception without steps.", fP), PP
            }
          }
          _addDroppedExceptionStep(PP) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [ls]: PP,
              [ws]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(PP) {
            return nR(PP) ? Lf({}, PP) : {}
          }
          _getExceptionStepsConfig() {
            var PP, JP;
            return null !== (PP = null === (JP = this._instance.config.error_tracking) || void 0 === JP ? void 0 : JP.exception_steps) && void 0 !== PP ? PP : {}
          }
          _matchesSuppressionRule(PP) {
            if (0 === PP.length) return !1;
            try {
              const JP = PP.reduce(((PP, JP) => {
                let {
                  type: RP,
                  value: AP
                } = JP;
                return hR(RP) && RP.length > 0 && PP.$exception_types.push(RP), hR(AP) && AP.length > 0 && PP.$exception_values.push(AP), PP
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((PP => {
                const RP = PP.values.map((PP => {
                  const RP = Sg[PP.operator],
                    AP = JP[PP.key];
                  if (!RP || !AP) return !1;
                  const fP = HR(PP.value) ? PP.value : [PP.value];
                  return fP.length > 0 && RP(fP, AP)
                }));
                return "OR" === PP.type ? RP.some(Boolean) : RP.every(Boolean)
              }))
            } catch (PP) {
              return Vj.warn("Failed to evaluate suppression rules. Capturing the exception.", PP), !1
            }
          }
          _isExtensionException(PP) {
            const JP = PP.flatMap((PP => {
                var JP, RP;
                return null !== (JP = null === (RP = PP.stacktrace) || void 0 === RP ? void 0 : RP.frames) && void 0 !== JP ? JP : []
              })),
              RP = JP.filter((PP => {
                let {
                  filename: JP
                } = PP;
                return !!JP && Pv.some((PP => JP.startsWith(PP)))
              }));
            return 0 !== RP.length && (!RP.every((PP => {
              let {
                filename: JP
              } = PP;
              return !!JP && JP.startsWith(Ej)
            })) || PP.some((PP => {
              let {
                type: JP,
                value: RP
              } = PP;
              return "NoResponse" === JP || hR(RP) && uj.some((PP => {
                let {
                  value: JP,
                  exact: AP
                } = PP;
                return AP ? RP === JP : RP.includes(JP)
              }))
            })) && !JP.some((PP => {
              let {
                in_app: JP,
                filename: RP
              } = PP;
              return JP && !(null == RP ? void 0 : RP.startsWith(Ej))
            })))
          }
          _isInjectedBrowserScriptException(PP) {
            return PP.some((PP => {
              let {
                value: JP
              } = PP;
              return hR(JP) && Jv.some((PP => JP.includes(PP)))
            }))
          }
          _isPostHogException(PP) {
            if (PP.length > 0) {
              var JP, RP, AP, fP;
              const sP = null !== (JP = null === (RP = PP[0].stacktrace) || void 0 === RP ? void 0 : RP.frames) && void 0 !== JP ? JP : [],
                SP = sP[sP.length - 1];
              return null !== (AP = null == SP || null === (fP = SP.filename) || void 0 === fP ? void 0 : fP.includes("posthog.com/static")) && void 0 !== AP && AP
            }
            return !1
          }
          _isExceptionList(PP) {
            return !iR(PP) && HR(PP)
          }
        }
      },
      cv = Lf({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(PP) {
            this._productTourManager = null, this._cachedTours = null, this._instance = PP
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(PP) {
            if (!PP.ok) return;
            const JP = PP.config;
            if ("productTours" in JP) {
              var RP, AP;
              if (this._persistence && this._persistence.register({
                  [dP]: !!JP.productTours
                }), !Zj(this._instance)) return !this._productTourManager && iR(null === (RP = this._persistence) || void 0 === RP ? void 0 : RP.props.ph_product_tours) || Hj.info("product tours disabled; stopping and clearing cached tours"), null === (AP = this._productTourManager) || void 0 === AP || AP.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Zj(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(PP) {
            var JP, RP, AP;
            (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.generateProductTours) ? PP(): null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, "product-tours", (JP => {
              JP ? Hj.error("Could not load product tours script", JP) : PP()
            }))
          }
          _startProductTours() {
            var PP;
            !this._productTourManager && (null === (PP = GR.__PosthogExtensions__) || void 0 === PP ? void 0 : PP.generateProductTours) && (this._productTourManager = GR.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (HR(this._cachedTours) && !JP) return void PP(this._cachedTours, {
              isLoaded: !0
            });
            const RP = this._persistence;
            if (RP) {
              const AP = RP.props[gJ];
              if (HR(AP) && !JP) return this._cachedTours = AP, void PP(AP, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: JP => {
                if (!Zj(this._instance)) return void PP([], {
                  isLoaded: !0
                });
                const AP = JP.statusCode;
                if (200 !== AP || !JP.json) {
                  const RP = `Product Tours API could not be loaded, status: ${AP}`;
                  return 0 === AP ? JP.error || Hj.warn(RP) : Hj.error(RP), void PP([], {
                    isLoaded: !1,
                    error: RP
                  })
                }
                const fP = HR(JP.json.product_tours) ? JP.json.product_tours : [];
                this._cachedTours = fP, RP && RP.register({
                  [gJ]: fP
                }), PP(fP, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(PP) {
            iR(this._productTourManager) ? PP([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(PP)
          }
          showProductTour(PP) {
            var JP;
            null === (JP = this._productTourManager) || void 0 === JP || JP.showTourById(PP)
          }
          previewTour(PP) {
            this._productTourManager ? this._productTourManager.previewTour(PP) : this._loadScript((() => {
              var JP;
              this._startProductTours(), null === (JP = this._productTourManager) || void 0 === JP || JP.previewTour(PP)
            }))
          }
          dismissProductTour() {
            var PP;
            null === (PP = this._productTourManager) || void 0 === PP || PP.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var PP;
            null === (PP = this._productTourManager) || void 0 === PP || PP.nextStep()
          }
          previousStep() {
            var PP;
            null === (PP = this._productTourManager) || void 0 === PP || PP.previousStep()
          }
          clearCache() {
            var PP;
            this._cachedTours = null, null === (PP = this._persistence) || void 0 === PP || PP.unregister("ph_product_tours")
          }
          resetTour(PP) {
            var JP;
            null === (JP = this._productTourManager) || void 0 === JP || JP.resetTour(PP)
          }
          resetAllTours() {
            var PP;
            null === (PP = this._productTourManager) || void 0 === PP || PP.resetAllTours()
          }
          cancelPendingTour(PP) {
            var JP;
            null === (JP = this._productTourManager) || void 0 === JP || JP.cancelPendingTour(PP)
          }
        }
      }, rv),
      Fv = {
        siteApps: class {
          constructor(PP) {
            this._instance = PP, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(PP, JP) {
            if (!JP) return;
            const RP = this.globalsForEvent(JP);
            this._bufferedInvocations.push(RP), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var PP;
            return null === (PP = GR._POSTHOG_REMOTE_CONFIG) || void 0 === PP || null === (PP = PP[this._instance.config.token]) || void 0 === PP ? void 0 : PP.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const PP = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                PP(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(PP) {
            var JP, RP, AP, fP, sP, SP, GP;
            if (!PP) throw new Error("Event payload is required");
            const lP = {},
              wP = this._instance.get_property("$groups") || [],
              IP = this._instance.get_property("$stored_group_properties") || {};
            for (const [vP, yP] of Object.entries(IP)) lP[vP] = {
              id: wP[vP],
              type: vP,
              properties: yP
            };
            const {
              $set_once: gP,
              $set: jP
            } = PP;
            return {
              event: Lf(Lf({}, ms(PP, nj)), {}, {
                properties: Lf(Lf(Lf({}, PP.properties), jP ? {
                  $set: Lf(Lf({}, null !== (JP = null === (RP = PP.properties) || void 0 === RP ? void 0 : RP.$set) && void 0 !== JP ? JP : {}), jP)
                } : {}), gP ? {
                  $set_once: Lf(Lf({}, null !== (AP = null === (fP = PP.properties) || void 0 === fP ? void 0 : fP.$set_once) && void 0 !== AP ? AP : {}), gP)
                } : {}),
                elements_chain: null !== (sP = null === (SP = PP.properties) || void 0 === SP ? void 0 : SP.$elements_chain) && void 0 !== sP ? sP : "",
                distinct_id: null === (GP = PP.properties) || void 0 === GP ? void 0 : GP.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: lP
            }
          }
          _prepareElementForSiteApp(PP) {
            var JP;
            const RP = null === (JP = PP.tagName) || void 0 === JP ? void 0 : JP.toLowerCase();
            return "style" === RP && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(PP) || (Dj.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === RP && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(PP) || (Dj.error("prepare_external_dependency_script returned null"), null) : PP
          }
          _patchSiteAppElementInsertionMethods() {
            var PP, JP, RP, AP, fP, sP, SP, GP;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const lP = null == uJ ? void 0 : uJ.defaultView,
              wP = null == lP || null === (PP = lP.Node) || void 0 === PP ? void 0 : PP.prototype;
            if (!lP || !wP) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const IP = [],
              gP = this,
              jP = new WeakSet,
              vP = (PP, JP, RP) => {
                if (!(null == PP ? void 0 : PP[JP])) return;
                const AP = PP[JP];
                PP[JP] = RP(AP), IP.push((() => {
                  PP[JP] = AP
                }))
              },
              yP = PP => {
                if (jP.has(PP)) return PP;
                const JP = gP._prepareElementForSiteApp(PP);
                return JP && jP.add(JP), JP
              },
              zP = PP => PP.map((PP => "string" == typeof PP ? PP : yP(PP))).filter((PP => !YR(PP)));
            return vP(wP, "appendChild", (PP => function(JP) {
              const RP = yP(JP);
              return RP ? PP.call(this, RP) : JP
            })), vP(wP, "insertBefore", (PP => function(JP, RP) {
              const AP = yP(JP);
              return AP ? PP.call(this, AP, RP) : JP
            })), vP(wP, "replaceChild", (PP => function(JP, RP) {
              const AP = yP(JP);
              return AP ? PP.call(this, AP, RP) : RP
            })), [null === (JP = lP.Element) || void 0 === JP ? void 0 : JP.prototype, null === (RP = lP.Document) || void 0 === RP ? void 0 : RP.prototype, null === (AP = lP.DocumentFragment) || void 0 === AP ? void 0 : AP.prototype].forEach((PP => {
              vP(PP, "append", (PP => function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                return PP.apply(this, zP(RP))
              })), vP(PP, "prepend", (PP => function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                return PP.apply(this, zP(RP))
              }))
            })), [null === (fP = lP.Element) || void 0 === fP ? void 0 : fP.prototype, null === (sP = lP.CharacterData) || void 0 === sP ? void 0 : sP.prototype, null === (SP = lP.DocumentType) || void 0 === SP ? void 0 : SP.prototype].forEach((PP => {
              vP(PP, "before", (PP => function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                return PP.apply(this, zP(RP))
              })), vP(PP, "after", (PP => function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                return PP.apply(this, zP(RP))
              })), vP(PP, "replaceWith", (PP => function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                const fP = zP(RP);
                return RP.length && !fP.length ? void 0 : PP.apply(this, fP)
              }))
            })), vP(null === (GP = lP.Element) || void 0 === GP ? void 0 : GP.prototype, "insertAdjacentElement", (PP => function(JP, RP) {
              const AP = yP(RP);
              return AP ? PP.call(this, JP, AP) : null
            })), this._restoreSiteAppElementPatches = () => {
              IP.forEach((PP => PP())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let PP = !1;
            return () => {
              var JP;
              PP || (PP = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (JP = this._restoreSiteAppElementPatches) || void 0 === JP || JP.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(PP) {
            let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const RP = this._patchSiteAppElementInsertionMethods();
            try {
              const AP = PP(RP);
              return JP && RP(), AP
            } catch (PP) {
              throw RP(), PP
            }
          }
          setupSiteApp(PP) {
            const JP = this.apps[PP.id],
              RP = () => {
                var RP;
                !JP.errored && this._bufferedInvocations.length && (Dj.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${PP.id}`), this._bufferedInvocations.forEach((PP => this._runWithPreparedSiteAppElements((() => {
                  var RP;
                  return null === (RP = JP.processEvent) || void 0 === RP ? void 0 : RP.call(JP, PP)
                })))), JP.processedBuffer = !0), Object.values(this.apps).every((PP => PP.processedBuffer || PP.errored)) && (null === (RP = this._stopBuffering) || void 0 === RP || RP.call(this))
              };
            let AP = !1;
            const fP = fP => {
              JP.errored = !fP, JP.loaded = !0, Dj.info(`Site app with id ${PP.id} ${fP?"loaded":"errored"}`), AP && RP()
            };
            try {
              const {
                processEvent: RP
              } = this._runWithPreparedSiteAppElements((JP => PP.init({
                posthog: this._instance,
                callback(PP) {
                  JP(), fP(PP)
                }
              })), !1);
              RP && (JP.processEvent = RP), AP = !0
            } catch (JP) {
              Dj.error(Tj + PP.id, JP), fP(!1)
            }
            if (AP && JP.loaded) try {
              RP()
            } catch (RP) {
              Dj.error(`Error while processing buffered events PostHog app with config id ${PP.id}`, RP), JP.errored = !0
            }
          }
          _setupSiteApps() {
            const PP = this.siteAppLoaders || [];
            for (const JP of PP) this.apps[JP.id] = {
              id: JP.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const JP of PP) this.setupSiteApp(JP)
          }
          _onCapturedEvent(PP) {
            if (0 === Object.keys(this.apps).length) return;
            const JP = this.globalsForEvent(PP);
            for (const RP of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var PP;
                return null === (PP = RP.processEvent) || void 0 === PP ? void 0 : PP.call(RP, JP)
              }))
            } catch (JP) {
              Dj.error(`Error while processing event ${PP.event} for site app ${RP.id}`, JP)
            }
          }
          onRemoteConfig(PP) {
            var JP, RP, AP;
            if (null === (JP = this.siteAppLoaders) || void 0 === JP ? void 0 : JP.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (PP => this._onCapturedEvent(PP)))) : void Dj.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (RP = this._stopBuffering) || void 0 === RP || RP.call(this), !PP.ok) return;
            const fP = PP.config;
            if (null === (AP = fP.siteApps) || void 0 === AP ? void 0 : AP.length)
              if (this.isEnabled)
                for (const {
                    id: GP,
                    url: lP
                  }
                  of fP.siteApps) {
                  var sP, SP;
                  GR[`__$$ph_site_app_${GP}`] = this._instance, null === (sP = GR.__PosthogExtensions__) || void 0 === sP || null === (SP = sP.loadSiteApp) || void 0 === SP || SP.call(sP, this._instance, lP, (PP => {
                    if (PP) return Dj.error(Tj + GP, PP)
                  }))
                } else Dj.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      kv = {
        tracingHeaders: class {
          constructor(PP) {
            this._instance = PP, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const PP = this._syncHostnamesForPatch();
              var JP, RP;
              PP ? (TR(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (JP = GR.__PosthogExtensions__) || void 0 === JP || null === (JP = JP.tracingHeadersPatchFns) || void 0 === JP ? void 0 : JP._patchXHR(PP, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), TR(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (RP = RP.tracingHeadersPatchFns) || void 0 === RP ? void 0 : RP._patchFetch(PP, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(PP) {
            var JP, RP, AP;
            (null === (JP = GR.__PosthogExtensions__) || void 0 === JP ? void 0 : JP.tracingHeadersPatchFns) ? PP(): null === (RP = GR.__PosthogExtensions__) || void 0 === RP || null === (AP = RP.loadExternalDependency) || void 0 === AP || AP.call(RP, this._instance, "tracing-headers", (JP => {
              if (JP) return Gj.error("failed to load script", JP);
              PP()
            }))
          }
          _getConfiguredHostnames() {
            var PP, JP;
            return null !== (PP = null !== (JP = this._instance.config.tracing_headers) && void 0 !== JP ? JP : this._instance.config.addTracingHeaders) && void 0 !== PP ? PP : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const PP = this._getConfiguredHostnames();
            return HR(PP) ? (HR(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...PP) : this._hostnamesForPatch = [...PP], PP.length > 0 ? this._hostnamesForPatch : void 0) : (HR(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = PP || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var PP, JP;
            null === (PP = this._restoreXHRPatch) || void 0 === PP || PP.call(this), null === (JP = this._restoreFetchPatch) || void 0 === JP || JP.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      qv = Lf({
        surveys: class extends ij {
          constructor(PP) {
            var JP;
            super(new oj(PP), (JP = PP, {
              get projectToken() {
                return JP.config.token
              },
              kv: new Xj(JP)
            })), this._instance = PP
          }
          _sendSurveysRequest(PP, JP) {
            const RP = JP.query ? iI(PP, JP.query) : PP;
            return new Promise((PP => {
              var AP;
              this._instance._send_request({
                method: JP.method,
                url: this._instance.requestRouter.endpointFor(null !== (AP = JP.target) && void 0 !== AP ? AP : "api", RP),
                data: JP.body,
                headers: JP.headers,
                timeout: JP.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: JP.transport,
                compression: JP.compression,
                timestampMode: JP.sentAt,
                callback: PP
              })
            }))
          }
        }
      }, rv),
      ev = {
        toolbar: class {
          constructor(PP) {
            this.instance = PP
          }
          _setToolbarState(PP) {
            GR.ph_toolbar_state = PP
          }
          _getToolbarState() {
            var PP;
            return null !== (PP = GR.ph_toolbar_state) && void 0 !== PP ? PP : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var AP, fP;
            if (uS(this.instance.config)) return !1;
            if (!bJ || !uJ) return !1;
            PP = null !== (AP = PP) && void 0 !== AP ? AP : bJ.location, RP = null !== (fP = RP) && void 0 !== fP ? fP : bJ.history;
            try {
              if (!JP) {
                try {
                  bJ.localStorage.setItem("test", "test"), bJ.localStorage.removeItem("test")
                } catch (PP) {
                  return !1
                }
                JP = null == bJ ? void 0 : bJ.localStorage
              }
              const AP = Nj || Ql(PP.hash, "__posthog") || Ql(PP.hash, "state");
              let fP;
              const sP = AP ? gf((() => JSON.parse(atob(decodeURIComponent(AP))))) || gf((() => JSON.parse(decodeURIComponent(AP)))) : null;
              return sP && "ph_authorize" === sP.action ? (fP = sP, fP.source = "url", fP && Object.keys(fP).length > 0 && (sP.desiredHash ? PP.hash = sP.desiredHash : RP ? RP.replaceState(RP.state, "", PP.pathname + PP.search) : PP.hash = "")) : (fP = JSON.parse(JP.getItem(cj) || "{}"), fP.source = "localstorage", delete fP.userIntent), !(!fP.token || this.instance.config.token !== fP.token || (this.loadToolbar(fP), 0))
            } catch (PP) {
              return !1
            }
          }
          _callLoadToolbar(PP) {
            const JP = GR.ph_load_toolbar || GR.ph_load_editor;
            !iR(JP) && ZR(JP) ? JP(PP, this.instance) : Fj.warn("No toolbar load function found")
          }
          loadToolbar(PP) {
            const JP = !!(null == uJ ? void 0 : uJ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!bJ || JP) return !1;
            const RP = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              AP = Lf(Lf({
                token: this.instance.config.token
              }, PP), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, RP ? {
                instrument: !1
              } : {});
            if (bJ.localStorage.setItem(cj, JSON.stringify(Lf(Lf({}, AP), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(AP);
            else if (0 === this._getToolbarState()) {
              var fP, sP;
              this._setToolbarState(1), null === (fP = GR.__PosthogExtensions__) || void 0 === fP || null === (sP = fP.loadExternalDependency) || void 0 === sP || sP.call(fP, this.instance, "toolbar", (PP => {
                if (PP) return Fj.error("[Toolbar] Failed to load", PP), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(AP)
              })), ES(bJ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(AP)
              }))
            }
            return !0
          }
          _loadEditor(PP) {
            return this.loadToolbar(PP)
          }
          maybeLoadEditor() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(PP, JP, RP)
          }
        }
      },
      dv = Lf({
        experiments: class PP {
          get _config() {
            return this._instance.config
          }
          constructor(JP) {
            var RP = this;
            this._instance = JP, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              RP.getWebExperiments((JP => {
                PP._logInfo("retrieved web experiments from the server"), RP._flagToExperiments = new Map, JP.forEach((JP => {
                  if (JP.feature_flag_key) {
                    var AP;
                    RP._flagToExperiments && (PP._logInfo("setting flag key ", JP.feature_flag_key, " to web experiment ", JP), null === (AP = RP._flagToExperiments) || void 0 === AP || AP.set(JP.feature_flag_key, JP));
                    const fP = RP._instance.getFeatureFlag(JP.feature_flag_key);
                    hR(fP) && JP.variants[fP] && RP._applyTransforms(JP.name, fP, JP.variants[fP].transforms)
                  } else if (JP.variants)
                    for (const fP in JP.variants) {
                      const AP = JP.variants[fP];
                      PP._matchesTestVariant(AP, RP._instance) && RP._applyTransforms(JP.name, fP, AP.transforms)
                    }
                }))
              }), JP)
            }, this._instance.onFeatureFlags((PP => {
              this.onFeatureFlags(PP)
            }))
          }
          initialize() {}
          onFeatureFlags(JP) {
            if (this._is_bot()) PP._logInfo(Rv);
            else if (!this._config.disable_web_experiments) {
              if (iR(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              PP._logInfo("applying feature flags", JP), JP.forEach((PP => {
                var JP;
                if (this._flagToExperiments && (null === (JP = this._flagToExperiments) || void 0 === JP ? void 0 : JP.has(PP))) {
                  var RP;
                  const JP = this._instance.getFeatureFlag(PP),
                    AP = null === (RP = this._flagToExperiments) || void 0 === RP ? void 0 : RP.get(PP);
                  JP && (null == AP ? void 0 : AP.variants[JP]) && this._applyTransforms(AP.name, JP, AP.variants[JP].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const JP = PP.getWindowLocation();
            if (null == JP ? void 0 : JP.search) {
              const RP = Kl(null == JP ? void 0 : JP.search, "__experiment_id"),
                AP = Kl(null == JP ? void 0 : JP.search, "__experiment_variant");
              RP && AP && (PP._logInfo(`previewing web experiments ${RP} && ${AP}`), this.getWebExperiments((PP => {
                this._showPreviewWebExperiment(parseInt(RP), AP, PP)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(PP, JP, RP) {
            if (this._config.disable_web_experiments && !RP) return PP([]);
            const AP = this._instance.get_property("$web_experiments");
            if (AP && !JP) return PP(AP);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: JP => PP(200 === JP.statusCode && JP.json && JP.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(JP, RP, AP) {
            const fP = AP.filter((PP => PP.id === JP));
            fP && fP.length > 0 && (PP._logInfo(`Previewing web experiment [${fP[0].name}] with variant [${RP}]`), this._applyTransforms(fP[0].name, RP, fP[0].variants[RP].transforms))
          }
          static _matchesTestVariant(JP, RP) {
            return !iR(JP.conditions) && PP._matchUrlConditions(JP, RP) && PP._matchUTMConditions(JP)
          }
          static _matchUrlConditions(JP, RP) {
            var AP;
            if (iR(JP.conditions) || iR(null === (AP = JP.conditions) || void 0 === AP ? void 0 : AP.url)) return !0;
            const fP = PP.getWindowLocation();
            if (fP) {
              var sP, SP, GP;
              const PP = mG(RP, fP.href);
              return !(null === (sP = JP.conditions) || void 0 === sP ? void 0 : sP.url) || Av[null !== (SP = null === (GP = JP.conditions) || void 0 === GP ? void 0 : GP.urlMatchType) && void 0 !== SP ? SP : "icontains"](JP.conditions.url, PP)
            }
            return !1
          }
          static getWindowLocation() {
            return null == bJ ? void 0 : bJ.location
          }
          static _matchUTMConditions(PP) {
            var JP;
            if (iR(PP.conditions) || iR(null === (JP = PP.conditions) || void 0 === JP ? void 0 : JP.utm)) return !0;
            const RP = bl();
            if (RP.utm_source) {
              var AP, fP, sP, SP, GP, lP, wP, IP;
              const JP = !(null === (AP = PP.conditions) || void 0 === AP || null === (AP = AP.utm) || void 0 === AP ? void 0 : AP.utm_campaign) || (null === (fP = PP.conditions) || void 0 === fP || null === (fP = fP.utm) || void 0 === fP ? void 0 : fP.utm_campaign) == RP.utm_campaign,
                gP = !(null === (sP = PP.conditions) || void 0 === sP || null === (sP = sP.utm) || void 0 === sP ? void 0 : sP.utm_source) || (null === (SP = PP.conditions) || void 0 === SP || null === (SP = SP.utm) || void 0 === SP ? void 0 : SP.utm_source) == RP.utm_source,
                jP = !(null === (GP = PP.conditions) || void 0 === GP || null === (GP = GP.utm) || void 0 === GP ? void 0 : GP.utm_medium) || (null === (lP = PP.conditions) || void 0 === lP || null === (lP = lP.utm) || void 0 === lP ? void 0 : lP.utm_medium) == RP.utm_medium,
                vP = !(null === (wP = PP.conditions) || void 0 === wP || null === (wP = wP.utm) || void 0 === wP ? void 0 : wP.utm_term) || (null === (IP = PP.conditions) || void 0 === IP || null === (IP = IP.utm) || void 0 === IP ? void 0 : IP.utm_term) == RP.utm_term;
              return JP && jP && vP && gP
            }
            return !1
          }
          static _logInfo(PP) {
            for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
            eS.info(`[WebExperiments] ${PP}`, RP)
          }
          _applyTransforms(JP, RP, AP) {
            this._is_bot() ? PP._logInfo(Rv) : "control" !== RP ? AP.forEach((AP => {
              if (AP.selector) {
                var fP;
                PP._logInfo(`applying transform of variant ${RP} for experiment ${JP} `, AP);
                const sP = null === (fP = document) || void 0 === fP ? void 0 : fP.querySelectorAll(AP.selector);
                null == sP || sP.forEach((PP => {
                  const JP = PP;
                  AP.html && (JP.innerHTML = AP.html), AP.css && JP.setAttribute("style", AP.css)
                }))
              }
            })) : PP._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return EJ && this._instance ? Pg(EJ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, rv),
      Kv = {
        conversations: class {
          constructor(PP) {
            this._instance = PP, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(PP) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = PP.ok, !PP.ok) return;
            const JP = PP.config.conversations;
            iR(JP) || (OR(JP) ? this._isConversationsEnabled = JP : (this._isConversationsEnabled = JP.enabled, this._remoteConfig = JP), this.loadIfEnabled())
          }
          reset() {
            var PP;
            null === (PP = this._conversationsManager) || void 0 === PP || PP.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (uS(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const PP = null == GR ? void 0 : GR.__PosthogExtensions__;
            if (PP && !TR(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const JP = PP.initConversations;
                  if (JP) return this._completeInitialization(JP), void(this._isInitializing = !1);
                  const RP = PP.loadExternalDependency;
                  if (!RP) return void this._handleLoadError(eJ);
                  RP(this._instance, "conversations", (JP => {
                    JP || !PP.initConversations ? this._handleLoadError("Could not load conversations script", JP) : this._completeInitialization(PP.initConversations), this._isInitializing = !1
                  }))
                } catch (PP) {
                  this._handleLoadError("Error initializing conversations", PP), this._isInitializing = !1
                }
              } else fv.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(PP) {
            if (this._remoteConfig) try {
              this._conversationsManager = PP(this._remoteConfig, this._instance), this._loadFailed = !1, fv.info("Conversations loaded successfully")
            } catch (PP) {
              this._handleLoadError("Error completing conversations initialization", PP)
            } else fv.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(PP, JP) {
            fv.error(PP, JP), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : fv.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !YR(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : uS(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : TR(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? iR(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == GR ? void 0 : GR.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var PP, JP;
            return null !== (PP = null === (JP = this._conversationsManager) || void 0 === JP ? void 0 : JP.isVisible()) && void 0 !== PP && PP
          }
          sendMessage(PP, JP, RP) {
            var AP = this;
            return BR((function*() {
              return AP._conversationsManager ? AP._conversationsManager.sendMessage(PP, JP, RP) : (fv.warn(sv), null)
            }))()
          }
          getMessages(PP, JP) {
            var RP = this;
            return BR((function*() {
              return RP._conversationsManager ? RP._conversationsManager.getMessages(PP, JP) : (fv.warn(sv), null)
            }))()
          }
          markAsRead(PP) {
            var JP = this;
            return BR((function*() {
              return JP._conversationsManager ? JP._conversationsManager.markAsRead(PP) : (fv.warn(sv), null)
            }))()
          }
          getTickets(PP) {
            var JP = this;
            return BR((function*() {
              return JP._conversationsManager ? JP._conversationsManager.getTickets(PP) : (fv.warn(sv), null)
            }))()
          }
          requestRestoreLink(PP) {
            var JP = this;
            return BR((function*() {
              return JP._conversationsManager ? JP._conversationsManager.requestRestoreLink(PP) : (fv.warn(sv), null)
            }))()
          }
          restoreFromToken(PP) {
            var JP = this;
            return BR((function*() {
              return JP._conversationsManager ? JP._conversationsManager.restoreFromToken(PP) : (fv.warn(sv), null)
            }))()
          }
          restoreFromUrlToken() {
            var PP = this;
            return BR((function*() {
              return PP._conversationsManager ? PP._conversationsManager.restoreFromUrlToken() : (fv.warn(sv), null)
            }))()
          }
          getCurrentTicketId() {
            var PP, JP;
            return null !== (PP = null === (JP = this._conversationsManager) || void 0 === JP ? void 0 : JP.getCurrentTicketId()) && void 0 !== PP ? PP : null
          }
          getWidgetSessionId() {
            var PP, JP;
            return null !== (PP = null === (JP = this._conversationsManager) || void 0 === JP ? void 0 : JP.getWidgetSessionId()) && void 0 !== PP ? PP : null
          }
          _onIdentityChanged() {
            var PP;
            null === (PP = this._conversationsManager) || void 0 === PP || PP.setIdentity()
          }
          _onIdentityCleared() {
            var PP;
            null === (PP = this._conversationsManager) || void 0 === PP || PP.clearIdentity()
          }
        }
      },
      Bv = {
        logs: class extends vv {
          constructor(PP) {
            super({
              get() {
                var JP;
                return null == PP || null === (JP = PP.config) || void 0 === JP ? void 0 : JP.logs
              },
              captureHintKey: KP,
              get remoteConfigWillArrive() {
                var JP, RP;
                return !(null === (JP = PP._shouldDisableFlags) || void 0 === JP ? void 0 : JP.call(PP)) || !!(null === (RP = GR._POSTHOG_REMOTE_CONFIG) || void 0 === RP || null === (RP = RP[PP.config.token]) || void 0 === RP ? void 0 : RP.config)
              }
            }, (() => function(PP) {
              var JP;
              const RP = {};
              if (RP.distinctId = PP.get_distinct_id(), PP.sessionManager) {
                const {
                  sessionId: JP,
                  windowId: AP,
                  sessionStartTimestamp: fP,
                  lastActivityTimestamp: sP
                } = PP.sessionManager.checkAndGetSessionAndWindowId(!0);
                RP.sessionId = JP, RP.windowId = AP, iR(fP) || (RP.sessionStartTimestamp = fP), iR(sP) || (RP.lastActivityTimestamp = sP)
              }
              if ((null == GR || null === (JP = GR.location) || void 0 === JP ? void 0 : JP.href) && (RP.currentUrl = PP.config.disable_capture_url_hashes ? If(GR.location.href) : GR.location.href), PP.featureFlags) {
                const JP = PP.featureFlags.getFlags();
                JP && JP.length > 0 && (RP.activeFeatureFlags = JP)
              }
              return RP
            }(PP))), this._instance = PP, this.name = Tg, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const PP = dS("[logs]"),
              JP = null == GR ? void 0 : GR.__PosthogExtensions__;
            if (!JP) return void PP.error("PostHog Extensions not found.");
            const RP = JP.loadExternalDependency;
            if (RP) return PP => {
              RP(this._instance, "logs", (RP => {
                const AP = JP.logs;
                PP(RP, (null == AP ? void 0 : AP.initializeLogs) ? {
                  initialize: PP => AP.initializeLogs(PP),
                  replay(PP, JP) {
                    var RP;
                    return null === (RP = AP.replayConsoleBuffer) || void 0 === RP ? void 0 : RP.call(AP, PP, JP)
                  }
                } : void 0)
              }))
            };
            PP.error(eJ)
          }
        }
      },
      Qv = {
        metrics: class {
          constructor(PP) {
            this._instance = PP, this._logger = dS("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var PP;
            if (this._disposed) return;
            const JP = !!(null === (PP = this._instance.config.metrics) || void 0 === PP ? void 0 : PP.network);
            JP && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (PP => {
              let JP = !0;
              const RP = () => JP ? (PP => {
                  var JP;
                  const RP = null === (JP = PP.config.metrics) || void 0 === JP ? void 0 : JP.network;
                  return !0 === RP ? {} : RP || void 0
                })(PP) : void 0,
                AP = nv(PP, RP),
                fP = Dv(PP, RP);
              return () => {
                JP = !1, AP(), fP()
              }
            })(this._instance) : !JP && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var PP;
            const JP = null === (PP = this._instance) || void 0 === PP || null === (PP = PP.config) || void 0 === PP ? void 0 : PP.metrics;
            var RP;
            return this._core && this._resolvedFrom === JP || (null === (RP = this._core) || void 0 === RP || RP.reset(), this._resolvedFrom = JP, this._core = new kS(this._createHost(), function(PP) {
              var JP, RP, AP, fP, sP;
              const SP = null == PP ? void 0 : PP.resourceAttributes;
              return {
                serviceName: null !== (JP = null == SP ? void 0 : SP["service.name"]) && void 0 !== JP ? JP : null == PP ? void 0 : PP.serviceName,
                serviceVersion: null !== (RP = null == SP ? void 0 : SP["service.version"]) && void 0 !== RP ? RP : null == PP ? void 0 : PP.serviceVersion,
                environment: null !== (AP = null == SP ? void 0 : SP["deployment.environment"]) && void 0 !== AP ? AP : null == PP ? void 0 : PP.environment,
                resourceAttributes: SP,
                beforeSend: null == PP ? void 0 : PP.beforeSend,
                flushIntervalMs: null !== (fP = null == PP ? void 0 : PP.flushIntervalMs) && void 0 !== fP ? fP : 1e4,
                maxSeriesPerFlush: null !== (sP = null == PP ? void 0 : PP.maxSeriesPerFlush) && void 0 !== sP ? sP : 1e3
              }
            }(JP), this._logger)), this._core
          }
          count(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              RP = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(PP, JP, RP)
          }
          gauge(PP, JP, RP) {
            this._getCore().gauge(PP, JP, RP)
          }
          histogram(PP, JP, RP) {
            this._getCore().histogram(PP, JP, RP)
          }
          flush(PP) {
            if (!this._core) return Promise.resolve();
            if (PP) {
              const JP = this._core.drainWindow();
              return JP && this._sendMetricsBatch(JP, PP), Promise.resolve()
            }
            return this._core.flush().catch((PP => this._logger.error("PostHog metrics flush failed:", PP)))
          }
          reset() {
            var PP;
            null === (PP = this._core) || void 0 === PP || PP.reset()
          }
          dispose() {
            var PP, JP;
            this._disposed = !0, null === (PP = this._stopNetworkMetrics) || void 0 === PP || PP.call(this), this._stopNetworkMetrics = void 0, null === (JP = this._core) || void 0 === JP || JP.reset()
          }
          _createHost() {
            const PP = this._instance,
              JP = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !PP.is_capturing()
              },
              _sendMetricsBatch: PP => JP._sendMetricsBatch(PP),
              getLibraryId: () => sP.LIB_NAME,
              getLibraryVersion: () => sP.LIB_VERSION
            }
          }
          _sendMetricsBatch(PP, JP) {
            return new Promise((RP => {
              let AP = !1;
              const fP = PP => {
                  AP || (AP = !0, clearTimeout(sP), RP(PP))
                },
                sP = setTimeout((() => fP({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Lf(Lf({
                method: "POST",
                url: this._metricsUrl(),
                data: PP,
                compression: "best-available",
                batchKey: "metrics"
              }, JP && {
                transport: JP
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(PP) {
                  const JP = PP.statusCode;
                  if (JP >= 200 && 300 > JP) fP({
                    kind: "ok"
                  });
                  else if (413 === JP) fP({
                    kind: "too-large"
                  });
                  else if (0 !== JP && 408 !== JP && 429 !== JP && 500 > JP) fP({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${JP}`)
                  });
                  else {
                    var RP;
                    fP({
                      kind: "retry-later",
                      error: null !== (RP = PP.error) && void 0 !== RP ? RP : new Error(`metrics request failed with status ${JP}`)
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
      Cv = {
        webMCP: class {
          constructor(PP) {
            this._instance = PP, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const PP = null == uJ ? void 0 : uJ.modelContext;
            if (!PP || !ZR(PP.registerTool)) return;
            const JP = Tv.get(PP);
            if (JP) return JP.instances.add(this._instance), void(this._isPatched = !0);
            const RP = {
                instances: new Set([this._instance])
              },
              AP = PP.registerTool,
              fP = this;
            Sj(PP, "registerTool", (PP => {
              const JP = PP;
              return function(PP) {
                let AP = PP;
                for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
                try {
                  AP = fP._wrapTool(PP, RP)
                } catch (RP) {
                  return JP.call(this, PP, ...SP)
                }
                return JP.call(this, AP, ...SP)
              }
            })), PP.registerTool !== AP && (Tv.set(PP, RP), this._isPatched = !0)
          }
          _wrapTool(PP, JP) {
            if (!PP || !ZR(PP.execute)) return PP;
            const RP = PP.execute,
              AP = this,
              {
                tool: fP,
                injected: sP
              } = function(PP, JP) {
                const RP = {
                    intent: !1,
                    model: !1
                  },
                  AP = PP.inputSchema;
                if (! function(PP) {
                    return !!TR(PP) || nR(PP) && Object.keys(PP).every((PP => hv.has(PP) || PP.startsWith("x-"))) && !0 !== PP.additionalProperties && !nR(PP.additionalProperties) && (!PP.type || "object" === PP.type) && (!PP.properties || nR(PP.properties)) && (!PP.required || HR(PP.required))
                  }(AP)) return {
                  tool: Wv(PP),
                  injected: RP
                };
                const fP = (null == AP ? void 0 : AP.properties) || {},
                  sP = PP => iv(fP, PP) || HR(null == AP ? void 0 : AP.required) && AP.required.includes(PP);
                if (RP.intent = JP.intent && !sP("context"), RP.model = JP.model && !sP("llm_model"), !RP.intent && !RP.model) return {
                  tool: Wv(PP),
                  injected: RP
                };
                const SP = Lf({}, fP),
                  GP = HR(null == AP ? void 0 : AP.required) ? [...AP.required] : [];
                return RP.intent && (SP.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, GP.includes("context") || GP.push("context")), RP.model && (SP.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, GP.includes("llm_model") || GP.push("llm_model")), {
                  tool: Wv(PP, Lf(Lf({}, AP), {}, {
                    type: (null == AP ? void 0 : AP.type) || "object",
                    properties: SP,
                    required: GP
                  })),
                  injected: RP
                }
              }(PP, function(PP) {
                const JP = {
                  intent: !1,
                  model: !1
                };
                for (const RP of PP.instances) {
                  const PP = Yv(RP.config.capture_webmcp);
                  JP.intent || (JP.intent = !0 === (null == PP ? void 0 : PP.intent)), JP.model || (JP.model = !0 === (null == PP ? void 0 : PP.model))
                }
                return JP
              }(JP));
            return Object.defineProperty(fP, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var SP = arguments.length, GP = new Array(SP), lP = 0; lP < SP; lP++) GP[lP] = arguments[lP];
                const wP = new Date,
                  IP = function(PP, JP) {
                    if (!nR(PP)) return {};
                    try {
                      const RP = JP.intent ? mv(PP.context, 2048, !0) : void 0,
                        AP = JP.model ? mv(PP.llm_model, 256) : void 0;
                      return Lf(Lf({}, RP && "{}" !== RP ? {
                        intent: RP
                      } : {}), AP && "unknown" !== AP.toLowerCase() ? {
                        model: AP
                      } : {})
                    } catch (PP) {
                      return {}
                    }
                  }(GP[0], sP),
                  gP = function(PP, JP) {
                    const RP = PP[0];
                    if (!nR(RP)) return PP;
                    try {
                      const AP = JP.intent && iv(RP, "context"),
                        fP = JP.model && iv(RP, "llm_model");
                      if (!AP && !fP) return PP;
                      const sP = Lf({}, RP);
                      return AP && delete sP.context, fP && delete sP.llm_model, [sP, ...PP.slice(1)]
                    } catch (JP) {
                      return PP
                    }
                  }(GP, sP);
                let jP;
                try {
                  jP = RP.apply(this === fP ? PP : this, gP)
                } catch (PP) {
                  throw AP._captureToolCall(JP, fP, wP, !0, IP), PP
                }
                return (vP = jP) && "function" == typeof vP.then ? Promise.resolve(jP).then((PP => (AP._captureToolCall(JP, fP, wP, Ov(PP), IP), PP)), (PP => {
                  throw AP._captureToolCall(JP, fP, wP, !0, IP), PP
                })) : (AP._captureToolCall(JP, fP, wP, Ov(jP), IP), jP);
                var vP
              }
            }), fP
          }
          _captureToolCall(PP, JP, RP, AP, fP) {
            const sP = Date.now() - RP.getTime();
            for (const SP of PP.instances) {
              const GP = Yv(SP.config.capture_webmcp);
              if (GP) try {
                SP.capture("$mcp_tool_call", Lf(Lf({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: JP.name,
                  $mcp_resource_name: JP.name,
                  $mcp_tool_description: JP.description,
                  $mcp_server_name: null == PR ? void 0 : PR.hostname,
                  $mcp_duration_ms: sP,
                  $mcp_is_error: AP
                }, GP.intent && fP.intent ? {
                  $mcp_intent: fP.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), GP.model && fP.model ? {
                  $mcp_llm_model: fP.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: RP
                })
              } catch (PP) {
                continue
              }
            }
          }
        }
      };
    tg.__defaultExtensionClasses = Lf({}, Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf(Lf({}, rv), Xv), ov), Nv), cv), Fv), qv), kv), ev), dv), Kv), Bv), Qv), Cv));
    const Mv = function() {
      sP.SDK_DIST_CHANNEL = "npm";
      const PP = ig[Kg] = new tg;
      return function() {
        function PP() {
          PP.done || (PP.done = !0, dI = !1, BS(ig, (function(PP) {
            PP._dom_loaded()
          })))
        }(null == uJ ? void 0 : uJ.addEventListener) ? "complete" === uJ.readyState ? PP() : ES(uJ, "DOMContentLoaded", PP, {
          capture: !1
        }): bJ && eS.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), PP
    }()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);