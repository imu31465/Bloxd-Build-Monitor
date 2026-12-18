export const id = 338;
export const ids = [338];
export const modules = {
  42525: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => us,
      h: () => BL
    });
    const Me = "0.9.4",
      qe = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Me
      };
    var ye = qe;
    const Ye = "$early_access_features",
      te = "$active_feature_flags",
      le = "$feature_flag_details",
      se = "$feature_flag_errors",
      Qe = "$feature_flag_evaluated_at",
      xe = "$feature_flag_request_id",
      Re = "$minimal_flag_called_events",
      Le = "$enabled_feature_flags",
      me = "$stored_group_properties",
      he = "$stored_person_properties",
      ue = "$flag_call_reported",
      He = "$flag_call_reported_session_id",
      Xe = "$feature_flag_payloads",
      de = "$override_feature_flags",
      Ve = "$override_feature_flag_payloads",
      Fe = "visibilitychange",
      Se = "$people_distinct_id",
      Ze = "distinct_id",
      je = "$device_id",
      Ke = "$device_model",
      ze = "__alias",
      We = "__cmpns",
      ke = "$fbc",
      De = "$fbc_persistence",
      Je = "$fbp",
      ve = "$fbp_persistence",
      pe = "__timers",
      Ae = "$autocapture_disabled_server_side",
      ne = "$heatmaps_enabled_server_side",
      Ue = "$exception_capture_enabled_server_side",
      we = "$error_tracking_suppression_rules",
      Ee = "$error_tracking_capture_extension_exceptions",
      Te = "$web_vitals_enabled_server_side",
      oe = "$dead_clicks_enabled_server_side",
      ge = "$product_tours_enabled_server_side",
      Ge = "$logs_capture_enabled_server_side",
      re = "$web_vitals_allowed_metrics",
      Be = "$session_recording_remote_config",
      Ce = "$session_recording_enabled_server_side",
      fe = "$replay_sample_rate",
      Ie = "$replay_override_sampling",
      ie = "$replay_override_linked_flag",
      Oe = "$replay_override_url_trigger",
      ce = "$replay_override_event_trigger",
      ae = "$sesid",
      be = "$session_is_sampled",
      eP = "$session_past_minimum_duration",
      PP = "$session_recording_url_trigger_activated_session",
      NP = "$session_recording_event_trigger_activated_session",
      MP = "$debug_first_full_snapshot_timestamp",
      qP = "$sess_rec_flush_size",
      yP = "$groups",
      YP = "$surveys",
      tP = "$surveys_loaded_at",
      lP = "$surveys_activated",
      sP = "$surveys_activated_session",
      QP = "$surveys_activated_timestamps",
      xP = "ph_product_tours",
      RP = "$product_tours_activated",
      LP = "$product_tours_activated_session",
      mP = "$conversations_widget_session_id",
      hP = "$conversations_ticket_id",
      uP = "$conversations_widget_state",
      HP = "$conversations_user_traits",
      XP = "$user_state",
      dP = "$client_session_props",
      VP = "$capture_rate_limit",
      FP = "$initial_campaign_params",
      SP = "$initial_referrer_info",
      ZP = "$initial_person_info",
      jP = "$epp",
      KP = "$posthog_cookieless",
      zP = "$cookieless_mode",
      WP = "$sdk_debug_extensions_init_method",
      kP = "$sdk_debug_extensions_init_time_ms",
      DP = "$sdk_debug_recording_script_not_loaded",
      JP = "$sdk_debug_replay_stale_config",
      vP = "$sdk_debug_replay_event_trigger_status",
      pP = "$sdk_debug_replay_linked_flag_trigger_status",
      AP = "$sdk_debug_replay_matched_recording_trigger_groups",
      nP = "$sdk_debug_replay_pending_trigger_conditions",
      UP = "$sdk_debug_replay_remote_trigger_matching_config",
      wP = "$sdk_debug_replay_trigger_groups_count",
      EP = "$sdk_debug_replay_url_trigger_status",
      TP = "$session_recording_start_reason",
      oP = "PostHog loadExternalDependency extension not found.",
      gP = "anonymous",
      GP = "identified",
      rP = "identified_only",
      BP = "beforeunload",
      CP = "$pageview",
      fP = "$pageleave",
      IP = "$identify",
      iP = "$groupidentify",
      OP = "u" > typeof window ? window : void 0,
      cP = "u" > typeof globalThis ? globalThis : OP,
      aP = null == cP ? void 0 : cP.navigator,
      bP = null == cP ? void 0 : cP.document,
      eN = null == cP ? void 0 : cP.location,
      PN = null == cP ? void 0 : cP.fetch,
      NN = (null == cP ? void 0 : cP.XMLHttpRequest) && "withCredentials" in new cP.XMLHttpRequest ? cP.XMLHttpRequest : void 0,
      MN = null == cP ? void 0 : cP.AbortController,
      qN = null == cP ? void 0 : cP.CompressionStream,
      yN = null == aP ? void 0 : aP.userAgent,
      YN = "undefined" != typeof globalThis ? globalThis : OP;
    YN && "undefined" == typeof self && (YN.self = YN), YN && "undefined" == typeof File && (YN.File = function() {});
    const tN = null != OP ? OP : {};
    var lN = function(ee) {
        return ee.AnonymousId = "anonymous_id", ee.DistinctId = "distinct_id", ee.Props = "props", ee.EnablePersonProcessing = "enable_person_processing", ee.PersonMode = "person_mode", ee.FeatureFlagDetails = "feature_flag_details", ee.FeatureFlags = "feature_flags", ee.FeatureFlagPayloads = "feature_flag_payloads", ee.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ee.BootstrapFeatureFlags = "bootstrap_feature_flags", ee.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ee.OverrideFeatureFlags = "override_feature_flags", ee.Queue = "queue", ee.AiQueue = "ai_queue", ee.AiCaptureQueue = "ai_capture_queue", ee.LogsQueue = "logs_queue", ee.OptedOut = "opted_out", ee.SessionId = "session_id", ee.SessionStartTimestamp = "session_start_timestamp", ee.SessionLastTimestamp = "session_timestamp", ee.PersonProperties = "person_properties", ee.GroupProperties = "group_properties", ee.InstalledAppBuild = "installed_app_build", ee.InstalledAppVersion = "installed_app_version", ee.SessionReplay = "session_replay", ee.PushRegistered = "push_registered", ee.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ee.SurveyLastSeenDate = "survey_last_seen_date", ee.SurveysInProgress = "surveys_in_progress", ee.SurveysSeen = "surveys_seen", ee.Surveys = "surveys", ee.RemoteConfig = "remote_config", ee.FlagsEndpointWasHit = "flags_endpoint_was_hit", ee.DeviceId = "device_id", ee
      }({}),
      sN = function(ee) {
        return ee.GZipJS = "gzip-js", ee.Base64 = "base64", ee
      }({});
    const QN = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      xN = ["token"];

    function RN(ee, Pe) {
      return -1 !== ee.indexOf(Pe)
    }
    const LN = function(ee) {
        return ee.trim()
      },
      mN = function(ee) {
        return ee.replace(/^\$/, "")
      };

    function hN(ee) {
      var Pe;
      const Ne = [];
      return null !== (Pe = JSON.stringify(ee, (function(ee, Pe) {
        if ("bigint" == typeof Pe) return Pe.toString();
        if ("function" != typeof Pe && "symbol" != typeof Pe) {
          if (Pe instanceof Error) return {
            name: Pe.name,
            message: Pe.message,
            stack: Pe.stack
          };
          if (Pe && "object" == typeof Pe) {
            for (; Ne.length > 0 && Ne[Ne.length - 1] !== this;) Ne.pop();
            if (Ne.includes(Pe)) return "[Circular]";
            Ne.push(Pe)
          }
          return Pe
        }
      }))) && void 0 !== Pe ? Pe : "null"
    }
    const uN = Object.prototype,
      HN = uN.hasOwnProperty,
      XN = uN.toString,
      dN = Array.isArray || function(ee) {
        return "[object Array]" === XN.call(ee)
      },
      VN = ee => "function" == typeof ee,
      FN = ee => ee === Object(ee) && !dN(ee),
      SN = ee => {
        if (FN(ee)) {
          for (const Pe in ee)
            if (HN.call(ee, Pe)) return !1;
          return !0
        }
        return !1
      },
      ZN = ee => void 0 === ee,
      jN = ee => "[object String]" == XN.call(ee),
      KN = ee => jN(ee) && 0 === ee.trim().length,
      zN = ee => null === ee,
      WN = ee => ZN(ee) || zN(ee),
      kN = ee => "[object Number]" == XN.call(ee) && ee == ee,
      DN = ee => kN(ee) && ee > 0,
      JN = ee => "[object Boolean]" === XN.call(ee),
      vN = ee => RN(QN, ee),
      pN = ee => RN(xN, ee);

    function AN(ee) {
      return null === ee || "object" != typeof ee
    }

    function nN(ee, Pe) {
      return {}.toString.call(ee) === `[object ${Pe}]`
    }

    function UN(ee) {
      switch ({}.toString.call(ee)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return EN(ee, Error)
      }
    }

    function wN(ee) {
      return "u" > typeof Event && EN(ee, Event)
    }

    function EN(ee, Pe) {
      try {
        return ee instanceof Pe
      } catch (ee) {
        return !1
      }
    }
    const TN = [!0, "true", 1, "1", "yes"],
      oN = ee => RN(TN, ee),
      gN = [!1, "false", 0, "0", "no"];

    function GN(ee, Pe, Ne, Me, qe, ye, Ye) {
      try {
        var te = ee[ye](Ye),
          le = te.value
      } catch (ee) {
        return void Ne(ee)
      }
      te.done ? Pe(le) : Promise.resolve(le).then(Me, qe)
    }

    function rN(ee) {
      return function() {
        var Pe = this,
          Ne = arguments;
        return new Promise((function(Me, qe) {
          var ye = ee.apply(Pe, Ne);

          function Ye(ee) {
            GN(ye, Me, qe, Ye, te, "next", ee)
          }

          function te(ee) {
            GN(ye, Me, qe, Ye, te, "throw", ee)
          }
          Ye(void 0)
        }))
      }
    }
    const BN = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      CN = new Map,
      fN = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ee) return !1;
        const Ne = function(ee, Pe) {
            let Ne = "";
            for (let Me = 0; Pe.length > Me; Me++) {
              const ee = Pe[Me];
              Ne += ee.length + ":" + ee
            }
            return ee.length + ":" + ee + "|" + Pe.length + ":" + Ne
          }(ee, Pe),
          Me = CN.get(Ne);
        if (void 0 !== Me) return Me;
        const qe = ee.toLowerCase(),
          ye = BN.concat(Pe).some((ee => -1 !== qe.indexOf(ee.toLowerCase())));
        return 256 > CN.size || CN.clear(), CN.set(Ne, ye), ye
      };

    function IN(ee, Pe, Ne, Me, qe) {
      return Pe > Ne && (Me.warn("min cannot be greater than max."), Pe = Ne), kN(ee) ? ee > Ne ? (Me.warn(" cannot be  greater than max: " + Ne + ". Using max value instead."), Ne) : Pe > ee ? (Me.warn(" cannot be less than min: " + Pe + ". Using min value instead."), Pe) : ee : (Me.warn(" must be a number. using max or fallback. max: " + Ne + ", fallback: " + qe), IN(null != qe ? qe : Ne, Pe, Ne, Me))
    }
    var iN = class {
      constructor(ee) {
        this._buckets = {}, this._onBucketRateLimited = ee._onBucketRateLimited, this._bucketSize = IN(ee.bucketSize, 0, 100, ee._logger), this._refillRate = IN(ee.refillRate, 0, this._bucketSize, ee._logger), this._refillInterval = IN(ee.refillInterval, 0, 864e5, ee._logger)
      }
      _applyRefill(ee, Pe) {
        const Ne = Math.floor((Pe - ee.lastAccess) / this._refillInterval);
        Ne > 0 && (ee.tokens = Math.min(ee.tokens + Ne * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + Ne * this._refillInterval)
      }
      consumeRateLimit(ee) {
        var Pe;
        const Ne = Date.now(),
          Me = String(ee);
        let qe = this._buckets[Me];
        return qe ? this._applyRefill(qe, Ne) : (qe = {
          tokens: this._bucketSize,
          lastAccess: Ne
        }, this._buckets[Me] = qe), 0 === qe.tokens || (qe.tokens--, 0 === qe.tokens && (null === (Pe = this._onBucketRateLimited) || void 0 === Pe || Pe.call(this, ee)), 0 === qe.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const ON = "Mobile",
      cN = "Android",
      aN = "Tablet",
      bN = "Android Tablet",
      eM = "iPad",
      PM = "Apple Watch",
      NM = "Safari",
      MM = "BlackBerry",
      qM = "Samsung Internet",
      yM = "Chrome",
      YM = "Chrome iOS",
      tM = "Internet Explorer",
      lM = "Internet Explorer Mobile",
      sM = "Opera",
      QM = "Microsoft Edge",
      xM = "Firefox",
      RM = "Firefox iOS",
      LM = "Nintendo",
      mM = "PlayStation",
      hM = "Xbox",
      uM = "Android Mobile",
      HM = "Mobile Safari",
      XM = "Windows",
      dM = "Windows Phone",
      VM = "Nokia",
      FM = "Ouya",
      SM = "Generic " + ON.toLowerCase(),
      ZM = "Generic " + aN.toLowerCase(),
      jM = "Konqueror",
      KM = "Oculus Browser",
      zM = "Vivaldi",
      WM = "Yandex",
      kM = "Whale",
      DM = "DuckDuckGo",
      JM = "Pale Moon",
      vM = "Waterfox",
      pM = "Brave",
      AM = "Claude",
      nM = "Codex",
      UM = "ChatGPT",
      wM = "Google Search App",
      EM = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      TM = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      oM = new RegExp(hM, "i"),
      gM = new RegExp("PlayStation \\w+", "i"),
      GM = new RegExp("Nintendo \\w+", "i"),
      rM = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      BM = {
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
      CM = function(ee, Pe, Ne, Me) {
        Pe = Pe || "";
        const qe = function(ee) {
          return (null == ee ? void 0 : ee.brave) ? pM : null
        }(Ne);
        return qe || ((null == Me ? void 0 : Me.detectGoogleSearchApp) && RN(ee, "GSA/") ? wM : RN(ee, " OPR/") && RN(ee, "Mini") ? "Opera Mini" : RN(ee, " OPR/") ? sM : rM.test(ee) ? MM : RN(ee, "IEMobile") || RN(ee, "WPDesktop") ? lM : RN(ee, "OculusBrowser") ? KM : RN(ee, "SamsungBrowser") ? qM : RN(ee, "Edge") || RN(ee, "Edg/") ? QM : RN(ee, "Vivaldi/") ? zM : RN(ee, "YaBrowser/") ? WM : RN(ee, "Whale/") ? kM : RN(ee, "DuckDuckGo/") || RN(ee, "Ddg/") ? DM : RN(ee, "Claude/") ? AM : RN(ee, "Codex/") ? nM : RN(ee, "ChatGPT/") ? UM : RN(ee, "FBIOS") ? "Facebook Mobile" : RN(ee, "UCWEB") || RN(ee, "UCBrowser") ? "UC Browser" : RN(ee, "CriOS") ? YM : RN(ee, "CrMo") || RN(ee, yM) ? yM : RN(ee, cN) && RN(ee, NM) ? uM : RN(ee, "FxiOS") ? RM : RN(ee.toLowerCase(), jM.toLowerCase()) ? jM : RN(ee, "Brave/") ? pM : ((ee, Pe) => Pe && RN(Pe, "Apple") || function(ee) {
          return RN(ee, NM) && !RN(ee, yM) && !RN(ee, cN)
        }(ee))(ee, Pe) ? RN(ee, ON) ? HM : NM : RN(ee, "PaleMoon/") ? JM : RN(ee, "Waterfox/") ? vM : RN(ee, xM) ? xM : RN(ee, "MSIE") || RN(ee, "Trident/") ? tM : RN(ee, "Gecko") ? xM : "")
      },
      fM = {
        [lM]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [QM]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [yM]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [YM]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [NM]: [EM],
        [HM]: [EM],
        [sM]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [xM]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [RM]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [jM]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [MM]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), EM],
        [uM]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [qM]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [KM]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [zM]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [WM]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [kM]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [pM]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [AM]: [TM],
        [nM]: [TM],
        [UM]: [TM],
        [DM]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [JM]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [vM]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [wM]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [tM]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      IM = function(ee, Pe, Ne, Me) {
        const qe = CM(ee, Pe, Ne, Me),
          ye = fM[qe];
        if (ZN(ye)) return null;
        for (let Ye = 0; ye.length > Ye; Ye++) {
          const Pe = ee.match(ye[Ye]);
          if (Pe) return parseFloat(Pe[Pe.length - 2])
        }
        return null
      },
      iM = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ee => [hM, ee && ee[1] || ""]],
        [new RegExp(LM, "i"), [LM, ""]],
        [new RegExp(mM, "i"), [mM, ""]],
        [rM, [MM, ""]],
        [new RegExp(XM, "i"), (ee, Pe) => {
          if (/Phone/.test(Pe) || /WPDesktop/.test(Pe)) return [dM, ""];
          if (new RegExp(ON).test(Pe) && !/IEMobile\b/.test(Pe)) return ["Windows Mobile", ""];
          const Ne = /Windows NT ([0-9.]+)/i.exec(Pe);
          if (Ne && Ne[1]) {
            let ee = BM[Ne[1]] || "";
            return /arm/i.test(Pe) && (ee = "RT"), [XM, ee]
          }
          return [XM, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ee => ee && ee[3] ? ["iOS", [ee[3], ee[4], ee[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ee => {
          let Pe = "";
          return ee && ee.length >= 3 && (Pe = ZN(ee[2]) ? ee[3] : ee[2]), ["watchOS", Pe]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ee => ee && ee[2] ? [cN, [ee[2], ee[3], ee[4] || "0"].join(".")] : [cN, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ee => {
          const Pe = ["Mac OS X", ""];
          return ee && ee[1] && (Pe[1] = [ee[1], ee[2], ee[3] || "0"].join(".")), Pe
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      OM = function(ee) {
        for (let Pe = 0; iM.length > Pe; Pe++) {
          const [Ne, Me] = iM[Pe], qe = Ne.exec(ee), ye = qe && (VN(Me) ? Me(qe, ee) : Me);
          if (ye) return ye
        }
        return ["", ""]
      },
      cM = function(ee) {
        return GM.test(ee) ? LM : gM.test(ee) ? mM : oM.test(ee) ? hM : new RegExp(FM, "i").test(ee) ? FM : new RegExp("(Windows Phone|WPDesktop)", "i").test(ee) ? dM : /iPad/.test(ee) ? eM : /iPod/.test(ee) ? "iPod Touch" : /iPhone/.test(ee) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ee) ? PM : rM.test(ee) ? MM : /(kobo)\s(ereader|touch)/i.test(ee) ? "Kobo" : new RegExp(VM, "i").test(ee) ? VM : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ee) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ee) ? "Kindle Fire" : /(Android|ZTE)/i.test(ee) ? new RegExp(ON).test(ee) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ee) || /pixel[\daxl ]{1,6}/i.test(ee) && !/pixel c/i.test(ee) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ee) || /lmy47v/i.test(ee) && !/QTAQZ3/i.test(ee) ? cN : bN : new RegExp("(pda|Mobile)", "i").test(ee) ? SM : new RegExp(aN, "i").test(ee) && !new RegExp("Tablet pc", "i").test(ee) ? ZM : ""
      },
      aM = function(ee, Pe) {
        var Ne;
        const Me = cM(ee);
        return Me === eM || Me === bN || "Kobo" === Me || "Kindle Fire" === Me || Me === ZM ? aN : Me === LM || Me === hM || Me === mM || Me === FM ? "Console" : Me === PM ? "Wearable" : Me ? ON : "Android" === (null == Pe ? void 0 : Pe.userAgentDataPlatform) && (null !== (Ne = null == Pe ? void 0 : Pe.maxTouchPoints) && void 0 !== Ne ? Ne : 0) > 0 ? 600 > Math.min(null !== (qe = null == Pe ? void 0 : Pe.screenWidth) && void 0 !== qe ? qe : 0, null !== (ye = null == Pe ? void 0 : Pe.screenHeight) && void 0 !== ye ? ye : 0) / (null !== (Ye = null == Pe ? void 0 : Pe.devicePixelRatio) && void 0 !== Ye ? Ye : 1) ? ON : aN : "Desktop";
        var qe, ye, Ye
      },
      bM = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      eq = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", bM],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", bM],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", bM],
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
      Pq = "[Truncated]",
      Nq = "[Unserializable]";

    function Mq(ee) {
      let Pe = "";
      for (let Ne = 0; ee.length > Ne; Ne++) {
        const Me = ee.charCodeAt(Ne);
        if (55296 > Me || Me > 56319) Pe += 56320 > Me || Me > 57343 ? ee[Ne] : "\ufffd";
        else {
          const Me = ee.charCodeAt(Ne + 1);
          56320 > Me || Me > 57343 ? Pe += "\ufffd" : (Pe += ee[Ne] + ee[Ne + 1], Ne++)
        }
      }
      return Pe
    }

    function qq(ee, Pe) {
      if (!Pe) return ee;
      let Ne = [];
      try {
        Ne = Object.keys(Pe)
      } catch (ee) {
        Ne = []
      }
      for (const Me of Ne) {
        let Ne;
        try {
          Ne = Pe[Me]
        } catch (ee) {
          Ne = Nq
        }
        Object.defineProperty(ee, Me, {
          value: Ne,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ee
    }
    Date, Date;
    const yq = 3e5;
    var Yq = class {
      record(ee) {
        if ("too-large" === ee.kind) return;
        if ("retry-later" !== ee.kind) return void this.reset();
        if (!ee.retryAfterMs) return;
        const Pe = this.isOpen(),
          Ne = Date.now(),
          Me = Math.min(ee.retryAfterMs, yq);
        if (!Pe) return this._installedAt = Ne, void(this._until = Ne + Me);
        this._until = Math.max(this._until, Math.min(Ne + Me, this._installedAt + yq))
      }
      remainingMs() {
        const ee = Date.now();
        if (this._installedAt - 5e3 > ee) return this.reset(), 0;
        const Pe = Math.min(yq, Math.max(0, this._until - ee));
        return 0 === Pe && this.reset(), Pe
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
    const tq = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function lq(ee, Pe) {
      return "string" == typeof(Ne = ee) && tq.test(Ne) ? ee : Pe();
      var Ne
    }

    function sq(ee, Pe) {
      const Ne = new Error(Pe);
      try {
        Object.defineProperty(Ne, "name", {
          value: ee,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ee) {}
      return Ne
    }

    function Qq(ee) {
      return ee ? ee.split("#")[0] : ee
    }

    function xq(ee) {
      try {
        return ee()
      } catch (ee) {
        return
      }
    }

    function Rq(ee, Pe) {
      const Ne = setTimeout(ee, Pe);
      return null != Ne && Ne.unref && (null == Ne || Ne.unref()), Ne
    }

    function Lq(ee, Pe, Ne) {
      return mq.apply(this, arguments)
    }

    function mq() {
      return (mq = rN((function*(ee, Pe, Ne) {
        let Me;
        try {
          return yield Promise.race([ee, new Promise(((ee, qe) => {
            Me = Rq((() => {
              try {
                null == Ne || Ne(), ee()
              } catch (ee) {
                qe(ee)
              }
            }), Pe)
          }))])
        } finally {
          clearTimeout(Me)
        }
      }))).apply(this, arguments)
    }

    function hq(ee) {
      return hq = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, hq(ee)
    }

    function uq(ee, Pe, Ne) {
      return (Pe = function(ee) {
        var Pe = function(ee) {
          if ("object" != hq(ee) || !ee) return ee;
          var Pe = ee[Symbol.toPrimitive];
          if (void 0 !== Pe) {
            var Ne = Pe.call(ee, "string");
            if ("object" != hq(Ne)) return Ne;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ee)
        }(ee);
        return "symbol" == hq(Pe) ? Pe : Pe + ""
      }(Pe)) in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function Hq(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function Xq(ee) {
      for (var Pe = 1; arguments.length > Pe; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? Hq(Object(Ne), !0).forEach((function(Pe) {
          uq(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : Hq(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }
    let dq, Vq, Fq, Sq;

    function Zq(ee) {
      var Pe;
      const Ne = globalThis._posthogChunkIds,
        Me = globalThis._debugIds;
      if (!Ne && !Me) return;
      const qe = Ne ? Object.keys(Ne) : [],
        ye = Me ? Object.keys(Me) : [];
      if (Sq && jq(Ne, qe, Vq) && jq(Me, ye, Fq)) return Sq;
      Vq = Ne ? Xq({}, Ne) : void 0, Fq = Me ? Xq({}, Me) : void 0, Sq = {}, null !== (Pe = dq) && void 0 !== Pe || (dq = {});
      const Ye = (Pe, Ne) => {
        for (const qe of Pe) {
          const Pe = Ne[qe];
          if (!Pe) continue;
          const ye = null == dq ? void 0 : dq[qe];
          if (ye) {
            Sq[ye] = Pe;
            continue
          }
          const Ye = ee(qe);
          for (let ee = Ye.length - 1; ee >= 0; ee--) {
            var Me;
            const Ne = null === (Me = Ye[ee]) || void 0 === Me ? void 0 : Me.filename;
            if (Ne) {
              Sq[Ne] = Pe, dq[qe] = Ne;
              break
            }
          }
        }
      };
      return Me && Ye(ye, Me), Ne && Ye(qe, Ne), Sq
    }

    function jq(ee, Pe, Ne) {
      return ee && Ne ? Pe.length === Object.keys(Ne).length && Pe.every((Pe => ee[Pe] === Ne[Pe])) : ee === Ne
    }
    var Kq = class {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ee, this.stackParser = Pe, this.modifiers = Ne
      }
      buildFromUnknown(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ne = Pe && Pe.mechanism || {
            handled: !0,
            type: "generic"
          },
          Me = this.buildCoercingContext(Ne, Pe, 0).apply(ee),
          qe = this.buildParsingContext(Pe),
          ye = this.parseStacktrace(Me, qe);
        return {
          $exception_list: this.convertToExceptionList(ye, Ne),
          $exception_level: "error"
        }
      }
      modifyFrames(ee) {
        var Pe = this;
        return rN((function*() {
          for (const Ne of ee) Ne.stacktrace && Ne.stacktrace.frames && dN(Ne.stacktrace.frames) && (Ne.stacktrace.frames = yield Pe.applyModifiers(Ne.stacktrace.frames));
          return ee
        }))()
      }
      coerceFallback(ee) {
        var Pe;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Pe = ee.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ee, Pe) {
        var Ne;
        let Me, qe;
        if (null != ee.cause && (Me = this.parseStacktrace(ee.cause, Pe)), "" != ee.stack && null != ee.stack) try {
          qe = this.applyChunkIds(this.stackParser(ee.stack, ee.synthetic ? Pe.skipFirstLines : 0), Pe.chunkIdMap)
        } catch (ee) {}
        return Xq(Xq({}, ee), {}, {
          cause: Me,
          stack: qe,
          errors: null === (Ne = ee.errors) || void 0 === Ne ? void 0 : Ne.map((ee => this.parseStacktrace(ee, Pe)))
        })
      }
      applyChunkIds(ee, Pe) {
        return ee.map((ee => (ee.filename && Pe && (ee.chunk_id = Pe[ee.filename]), ee)))
      }
      applyCoercers(ee, Pe) {
        for (const Ne of this.coercers)
          if (Ne.match(ee)) return Ne.coerce(ee, Pe);
        return this.coerceFallback(Pe)
      }
      applyModifiers(ee) {
        var Pe = this;
        return rN((function*() {
          let Ne = ee;
          for (const ee of Pe.modifiers) Ne = yield ee(Ne);
          return Ne
        }))()
      }
      convertToExceptionList(ee, Pe) {
        const Ne = [],
          Me = (ee, qe, ye) => {
            var Ye;
            const te = Ne.length,
              le = void 0 === qe ? Xq(Xq({
                type: "string" == typeof Pe.type && Pe.type.length > 0 ? Pe.type : "generic"
              }, "boolean" == typeof Pe.handled ? {
                handled: Pe.handled
              } : void 0 === Pe.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Pe.synthetic ? Pe.synthetic : ee.synthetic,
                exception_id: te
              }) : {
                type: "chained",
                source: ye,
                synthetic: ee.synthetic,
                exception_id: te,
                parent_id: qe
              },
              se = {
                type: ee.type,
                value: ee.value,
                mechanism: le
              };
            ee.stack && (se.stacktrace = {
              type: "raw",
              frames: ee.stack
            }), Ne.push(se), ee.cause && Me(ee.cause, te, "cause");
            for (const Pe of null !== (Ye = ee.errors) && void 0 !== Ye ? Ye : []) Me(Pe, te, "member")
          };
        return Me(ee), Ne
      }
      buildParsingContext(ee) {
        var Pe;
        return {
          chunkIdMap: Zq(this.stackParser),
          skipFirstLines: null !== (Pe = ee.skipFirstLines) && void 0 !== Pe ? Pe : 1
        }
      }
      getAggregateErrors(ee) {
        try {
          if (UN(ee)) {
            let Ne = Object.getPrototypeOf(ee);
            for (let Me = 0; Ne && 100 > Me; Me++) {
              var Pe;
              const Me = null === (Pe = Object.getOwnPropertyDescriptor(Ne, "constructor")) || void 0 === Pe ? void 0 : Pe.value;
              if ("function" == typeof Me && "AggregateError" === Me.name) {
                const Pe = ee.errors;
                return dN(Pe) ? Pe : void 0
              }
              Ne = Object.getPrototypeOf(Ne)
            }
          }
        } catch (ee) {}
      }
      buildCoercingContext(ee, Pe) {
        var Ne = this;
        let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          qe = 0,
          ye = 0,
          Ye = !1;
        const te = new Set,
          le = [],
          se = {},
          Qe = function(ee, Pe) {
            let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Qe = xe(Pe, Me),
              Re = Qe.apply;
            if (Qe.apply = Pe => {
                le.push(ee);
                try {
                  return Re(Pe)
                } finally {
                  le.pop()
                }
              }, Me > 4 || Me > 0 && -1 !== le.indexOf(ee)) return Ne.coerceFallback(Qe);
            const Le = "object" == typeof ee && null !== ee || "function" == typeof ee;
            if (0 === Me && qe >= 50 || Le && te.has(ee)) return;
            Le && te.add(ee), 0 === Me && qe++;
            const me = Ne.getAggregateErrors(ee);
            let he, ue;
            Ye || (Ye = !!me);
            try {
              if (he = Ne.applyCoercers(ee, Qe), !he) throw se
            } catch (ee) {
              if (ee === se) return void(0 === Me && qe--);
              if (!Ye) throw ee;
              he = Ne.coerceFallback(Qe)
            }
            if (!me || qe >= 50) return he;
            try {
              ue = me.length
            } catch (ee) {
              return he
            }
            if (!Number.isInteger(ue) || 0 > ue || ue > 4294967295) return he;
            const He = [];
            for (let Ye = 0; 50 > qe && 1e3 > ye && ue > Ye; Ye++) {
              let Me;
              ye++;
              try {
                Me = Qe.next(me[Ye])
              } catch (ee) {
                qe++, Me = Ne.coerceFallback(xe(Pe + 1))
              }
              Me && He.push(Me)
            }
            return Xq(Xq({}, he), {}, {
              errors: He
            })
          },
          xe = function(Ne) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Xq(Xq({}, Pe), {}, {
              syntheticException: 0 == Ne ? Pe.syntheticException : void 0,
              mechanism: 0 == Ne ? ee : {},
              apply(ee) {
                const Pe = Qe(ee, Ne, Me + 1);
                if (!Pe) throw se;
                return Pe
              },
              next: ee => Qe(ee, Ne + 1)
            })
          },
          Re = xe(Me);
        return Xq(Xq({}, Re), {}, {
          apply: ee => {
            var Pe;
            return null !== (Pe = Qe(ee, Me)) && void 0 !== Pe ? Pe : this.coerceFallback(Re)
          }
        })
      }
    };
    const zq = /^([a-z][a-z0-9.+-]+):/i,
      Wq = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function kq(ee) {
      if (!ee || "<anonymous>" === ee) return !1;
      const Pe = zq.exec(ee);
      return !Pe || Wq.includes(Pe[1].toLowerCase())
    }

    function Dq(ee, Pe, Ne, Me, qe) {
      const ye = {
        platform: ee,
        filename: Pe,
        function: "<anonymous>" === Ne ? "?" : Ne,
        in_app: kq(Pe)
      };
      return ZN(Me) || (ye.lineno = Me), ZN(qe) || (ye.colno = qe), ye
    }
    const Jq = (ee, Pe) => {
        const Ne = -1 !== ee.indexOf("safari-extension"),
          Me = -1 !== ee.indexOf("safari-web-extension");
        return Ne || Me ? [-1 !== ee.indexOf("@") ? ee.split("@")[0] : "?", Ne ? `safari-extension:${Pe}` : `safari-web-extension:${Pe}`] : [ee, Pe]
      },
      vq = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      pq = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Aq = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      nq = (ee, Pe) => {
        const Ne = vq.exec(ee);
        if (Ne) {
          const [, ee, Me, qe] = Ne;
          return Dq(Pe, ee, "?", +Me, +qe)
        }
        const Me = pq.exec(ee);
        if (Me) {
          if (Me[2] && 0 === Me[2].indexOf("eval")) {
            const ee = Aq.exec(Me[2]);
            ee && (Me[2] = ee[1], Me[3] = ee[2], Me[4] = ee[3])
          }
          const [ee, Ne] = Jq(Me[1] || "?", Me[2]);
          return Dq(Pe, Ne, ee, Me[3] ? +Me[3] : void 0, Me[4] ? +Me[4] : void 0)
        }
      },
      Uq = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      wq = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Eq = (ee, Pe) => {
        const Ne = Uq.exec(ee);
        if (Ne) {
          if (Ne[3] && Ne[3].indexOf(" > eval") > -1) {
            const ee = wq.exec(Ne[3]);
            ee && (Ne[1] = Ne[1] || "eval", Ne[3] = ee[1], Ne[4] = ee[2], Ne[5] = "")
          }
          let ee = Ne[3],
            Me = Ne[1] || "?";
          return [Me, ee] = Jq(Me, ee), Dq(Pe, ee, Me, Ne[4] ? +Ne[4] : void 0, Ne[5] ? +Ne[5] : void 0)
        }
      },
      Tq = /\(error: (.*)\)/;

    function oq(ee, Pe) {
      return ee.filename === Pe.filename && ee.function === Pe.function && ee.module === Pe.module && ee.lineno === Pe.lineno && ee.colno === Pe.colno
    }

    function gq(ee) {
      for (let Pe = 1; 10 >= Pe; Pe++) {
        const Ne = ee.length - 2 * Pe;
        if (0 > Ne) break;
        let Me = !0;
        for (let qe = 0; Pe > qe; qe++)
          if (!oq(ee[Ne + qe], ee[Ne + Pe + qe])) {
            Me = !1;
            break
          } if (Me) {
          for (let Me = 0; Pe > Me; Me++) ee[Ne + Me] = ee[Ne + Pe + Me];
          return ee.length = Ne + Pe, {
            start: Ne,
            length: Pe
          }
        }
      }
    }

    function Gq(ee, Pe) {
      const Ne = Pe.start + Pe.length,
        Me = Bq(ee, Pe);
      Me && ee.splice(Ne + Me === ee.length ? Ne : Pe.start, Me)
    }

    function rq(ee, Pe) {
      let Ne = Pe.start;
      for (; Ne > 0 && oq(ee[Ne - 1], ee[Ne - 1 + Pe.length]);) Ne--;
      return Pe.start - Ne
    }

    function Bq(ee, Pe) {
      const Ne = Pe.start + Pe.length;
      let Me = Ne;
      for (; ee.length > Me && oq(ee[Me], ee[Me - Pe.length]);) Me++;
      return Me - Ne
    }

    function Cq(ee, Pe) {
      const Ne = Pe[0];
      let Me = ee.length - (Ne ? rq(ee, Ne) : 0);
      for (const qe of Pe) Me -= Bq(ee, qe);
      return Me
    }

    function fq(ee, Pe, Ne) {
      for (let Me = 0; ee.length > Me; Me++) {
        const qe = ee[(Pe + Me) % ee.length],
          ye = ee[(Ne + Me) % ee.length];
        if (qe !== ye) return ye > qe
      }
      return !1
    }
    var Iq = class {
        match(ee) {
          return this.isDOMException(ee) || this.isDOMError(ee)
        }
        coerce(ee, Pe) {
          const Ne = jN(ee.stack);
          return {
            type: this.getType(ee),
            value: this.getValue(ee),
            stack: Ne ? ee.stack : void 0,
            cause: ee.cause ? Pe.next(ee.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ee) {
          return this.isDOMError(ee) ? "DOMError" : "DOMException"
        }
        getValue(ee) {
          const Pe = ee.name || (this.isDOMError(ee) ? "DOMError" : "DOMException");
          return ee.message ? `${Pe}: ${ee.message}` : Pe
        }
        isDOMException(ee) {
          return nN(ee, "DOMException")
        }
        isDOMError(ee) {
          return nN(ee, "DOMError")
        }
      },
      iq = class {
        match(ee) {
          return UN(ee)
        }
        coerce(ee, Pe) {
          var Ne;
          const Me = this.getStack(ee),
            qe = void 0 === Me ? null === (Ne = Pe.syntheticException) || void 0 === Ne ? void 0 : Ne.stack : void 0,
            ye = !!qe;
          return {
            type: this.getType(ee),
            value: this.getMessage(ee, Pe),
            stack: null != Me ? Me : qe,
            cause: ee.cause ? Pe.next(ee.cause) : void 0,
            synthetic: ye
          }
        }
        getType(ee) {
          return ee.name || ee.constructor.name
        }
        getMessage(ee, Pe) {
          const Ne = ee.message;
          return String(Ne.error && "string" == typeof Ne.error.message ? Ne.error.message : Ne)
        }
        getStack(ee) {
          try {
            const Pe = ee.stacktrace;
            if ("string" == typeof Pe && Pe.length > 0) return Pe;
            const Ne = ee.stack;
            return "string" == typeof Ne && Ne.length > 0 ? Ne : void 0
          } catch (ee) {
            return
          }
        }
      },
      Oq = class {
        match(ee) {
          return !!nN(ee, "ErrorEvent") && (null != ee.error || this._hasUsableMessage(ee))
        }
        coerce(ee, Pe) {
          var Ne;
          if (null != ee.error) return Pe.apply(ee.error);
          const Me = Pe.apply(ee.message);
          return Xq(Xq({}, Me), {}, {
            stack: null !== (Ne = this._buildLocationStack(ee)) && void 0 !== Ne ? Ne : Me.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ee) {
          return jN(ee.message) && ee.message.length > 0
        }
        _buildLocationStack(ee) {
          var Pe, Ne;
          const Me = ee,
            qe = null !== (Pe = Me.lineno) && void 0 !== Pe ? Pe : 0,
            ye = null !== (Ne = Me.colno) && void 0 !== Ne ? Ne : 0;
          if (jN(Me.filename) && 0 !== Me.filename.length && 0 !== qe) return `Error\n    at ${Me.filename}:${qe}:${ye}`
        }
      };
    const cq = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var aq = class {
      match(ee) {
        return "string" == typeof ee
      }
      coerce(ee, Pe) {
        var Ne;
        const [Me, qe] = this.getInfos(ee);
        return {
          type: null != Me ? Me : "Error",
          value: null != qe ? qe : ee,
          stack: null === (Ne = Pe.syntheticException) || void 0 === Ne ? void 0 : Ne.stack,
          synthetic: !0
        }
      }
      getInfos(ee) {
        let Pe = "Error",
          Ne = ee;
        const Me = ee.match(cq);
        return Me && (Pe = Me[1], Ne = Me[2]), [Pe, Ne]
      }
    };
    const bq = ["fatal", "error", "warning", "log", "info", "debug"];

    function ey(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Ne = Object.keys(ee);
      if (Ne.sort(), !Ne.length) return "[object has no keys]";
      for (let Me = Ne.length; Me > 0; Me--) {
        const ee = Ne.slice(0, Me).join(", ");
        if (Pe >= ee.length) return Me === Ne.length ? ee : ee.length > Pe ? `${ee.slice(0,Pe)}...` : ee
      }
      return ""
    }
    var Py = class {
        match(ee) {
          return "object" == typeof ee && null !== ee
        }
        coerce(ee, Pe) {
          var Ne, Me;
          const qe = this.getErrorPropertyFromObject(ee);
          return qe ? Pe.apply(qe) : {
            type: this.getType(ee),
            value: this.getValue(ee),
            stack: null !== (Ne = this.getStack(ee)) && void 0 !== Ne ? Ne : null === (Me = Pe.syntheticException) || void 0 === Me ? void 0 : Me.stack,
            level: this.isSeverityLevel(ee.level) ? ee.level : "error",
            synthetic: !0
          }
        }
        getType(ee) {
          if (wN(ee)) return ee.constructor.name;
          const Pe = "name" in ee ? ee.name : void 0;
          return jN(Pe) && !KN(Pe) ? Pe : "Error"
        }
        getValue(ee) {
          if ("name" in ee && "string" == typeof ee.name) {
            let Pe = `'${ee.name}' captured as exception`;
            return "message" in ee && "string" == typeof ee.message && (Pe += ` with message: '${ee.message}'`), Pe
          }
          if ("message" in ee && "string" == typeof ee.message) return ee.message;
          const Pe = this.getObjectClassName(ee);
          return `${Pe&&"Object"!==Pe?`'${Pe}'`:"Object"} captured as exception with keys: ${ey(ee)}`
        }
        isSeverityLevel(ee) {
          return jN(ee) && !KN(ee) && bq.indexOf(ee) >= 0
        }
        getStack(ee) {
          try {
            return jN(ee.stacktrace) && ee.stacktrace.length > 0 ? ee.stacktrace : jN(ee.stack) && ee.stack.length > 0 ? ee.stack : void 0
          } catch (ee) {
            return
          }
        }
        getErrorPropertyFromObject(ee) {
          for (const Pe in ee)
            if ({}.hasOwnProperty.call(ee, Pe)) {
              const Ne = ee[Pe];
              if (UN(Ne)) return Ne
            }
        }
        getObjectClassName(ee) {
          try {
            const Pe = Object.getPrototypeOf(ee);
            return Pe ? Pe.constructor.name : void 0
          } catch (ee) {
            return
          }
        }
      },
      Ny = class {
        match(ee) {
          return wN(ee)
        }
        coerce(ee, Pe) {
          var Ne;
          const Me = ee.constructor.name;
          return {
            type: Me,
            value: `${Me} captured as exception with keys: ${ey(ee)}`,
            stack: null === (Ne = Pe.syntheticException) || void 0 === Ne ? void 0 : Ne.stack,
            synthetic: !0
          }
        }
      },
      My = class {
        match(ee) {
          return AN(ee)
        }
        coerce(ee, Pe) {
          var Ne;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ee)}`,
            stack: null === (Ne = Pe.syntheticException) || void 0 === Ne ? void 0 : Ne.stack,
            synthetic: !0
          }
        }
      },
      qy = class {
        match(ee) {
          return nN(ee, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ee)
        }
        isCustomEventWrappingRejection(ee) {
          if (!wN(ee)) return !1;
          try {
            const Pe = ee.detail;
            return null != Pe && "object" == typeof Pe && "reason" in Pe
          } catch (ee) {
            return !1
          }
        }
        coerce(ee, Pe) {
          var Ne;
          const Me = this.getUnhandledRejectionReason(ee);
          return AN(Me) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Me)}`,
            stack: null === (Ne = Pe.syntheticException) || void 0 === Ne ? void 0 : Ne.stack,
            synthetic: !0
          } : Pe.apply(Me)
        }
        getUnhandledRejectionReason(ee) {
          try {
            if ("reason" in ee) return ee.reason;
            if ("detail" in ee && null != ee.detail && "object" == typeof ee.detail && "reason" in ee.detail) return ee.detail.reason
          } catch (ee) {}
          return ee
        }
      };
    const yy = "$message",
      Yy = "$timestamp",
      ty = new Set([yy, Yy]),
      ly = {
        enabled: !0,
        max_bytes: 32768
      };

    function sy(ee) {
      var Pe;
      return ee ? {
        enabled: null !== (Pe = ee.enabled) && void 0 !== Pe ? Pe : ly.enabled,
        max_bytes: xy(ee.max_bytes, ly.max_bytes)
      } : Xq({}, ly)
    }
    var Qy = class {
      constructor(ee) {
        this._entries = [], this._totalBytes = 0, this._config = sy(ee)
      }
      setConfig(ee) {
        this._config = sy(ee), this._trimToMaxBytes()
      }
      add(ee) {
        const Pe = function(ee) {
          let Pe;
          try {
            Pe = hN(ee)
          } catch (ee) {
            return
          }
          try {
            const ee = JSON.parse(Pe);
            if (!FN(ee)) return;
            const Ne = ee,
              Me = Ne[yy],
              qe = Ne[Yy];
            if (!jN(Me) || 0 === Me.trim().length) return;
            if (!jN(qe) && !kN(qe)) return;
            return {
              step: Ne,
              json: Pe
            }
          } catch (ee) {
            return
          }
        }(ee);
        if (!Pe) return;
        const Ne = function(ee) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ee).length;
          const Pe = encodeURIComponent(ee);
          let Ne = 0;
          for (let Me = 0; Pe.length > Me; Me++) "%" === Pe[Me] ? (Ne += 1, Me += 2) : Ne += 1;
          return Ne
        }(Pe.json);
        Ne > this._config.max_bytes || (this._entries.push({
          step: Pe.step,
          bytes: Ne
        }), this._totalBytes += Ne, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ee => ee.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ee = this._entries.shift();
          ee && (this._totalBytes -= ee.bytes)
        }
      }
    };

    function xy(ee, Pe) {
      if (!kN(ee) || 1 / 0 === ee || -1 / 0 === ee) return Pe;
      const Ne = Math.floor(ee);
      return 0 > Ne ? Pe : Ne
    }
    const Ry = ee => {
      if ("string" != typeof ee) return ee;
      try {
        return JSON.parse(ee)
      } catch (qe) {
        return ee
      }
    };

    function Ly(ee) {
      return "string" == typeof ee || ee
    }

    function my(ee) {
      return "string" == typeof ee ? ee : void 0
    }
    const hy = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      uy = "NativeGzipValidationError",
      Hy = ee => ee.length >= 2 && 31 === ee[0] && 139 === ee[1],
      Xy = (ee, Pe) => ee === sN.GZipJS || Pe === sN.GZipJS || "gzip" === Pe,
      dy = ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : "");
    let Vy;
    const Fy = ee => {
        throw sq(uy, `Native gzip produced invalid output: ${ee}`)
      },
      Sy = (Zy = rN((function*(ee, Pe) {
        18 > ee.size && Fy("too-short");
        const Ne = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
        Hy(Ne) && 8 === Ne[2] || Fy("invalid-header");
        const Me = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
        Me.getUint32(0, !0) !== (ee => {
          const Pe = (() => {
            if (Vy) return Vy;
            Vy = [];
            for (let ee = 0; 256 > ee; ee++) {
              let Pe = ee;
              for (let ee = 0; 8 > ee; ee++) Pe = 1 & Pe ? 3988292384 ^ Pe >>> 1 : Pe >>> 1;
              Vy[ee] = Pe >>> 0
            }
            return Vy
          })();
          let Ne = 4294967295;
          for (let Me = 0; ee.length > Me; Me++) Ne = Pe[255 & (Ne ^ ee[Me])] ^ Ne >>> 8;
          return (4294967295 ^ Ne) >>> 0
        })(Pe) && Fy("invalid-crc");
        const qe = Pe.length >>> 0;
        Me.getUint32(4, !0) !== qe && Fy("invalid-size")
      })), function(ee, Pe) {
        return Zy.apply(this, arguments)
      });
    var Zy;

    function jy() {
      return jy = rN((function*(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Pe = (new TextEncoder).encode(ee),
            Ne = new globalThis.CompressionStream("gzip"),
            qe = Ne.writable.getWriter(),
            ye = qe.write(Pe).then((() => qe.close())).catch((Me = rN((function*(ee) {
              try {
                yield qe.abort(ee)
              } catch (ee) {}
              throw ee
            })), function(ee) {
              return Me.apply(this, arguments)
            })),
            Ye = new Response(Ne.readable).blob(),
            [te] = yield Promise.all([Ye, ye]);
          return yield Sy(te, Pe), te
        } catch (ee) {
          if (null == Ne ? void 0 : Ne.rethrow) throw ee;
          return Pe && console.error("Failed to gzip compress data", ee), null
        }
        var Me
      })), jy.apply(this, arguments)
    }

    function Ky(ee, Pe) {
      if (null == ee) return {};
      var Ne, Me, qe = function(ee, Pe) {
        if (null == ee) return {};
        var Ne = {};
        for (var Me in ee)
          if ({}.hasOwnProperty.call(ee, Me)) {
            if (Pe.includes(Me)) continue;
            Ne[Me] = ee[Me]
          } return Ne
      }(ee, Pe);
      if (Object.getOwnPropertySymbols) {
        var ye = Object.getOwnPropertySymbols(ee);
        for (Me = 0; ye.length > Me; Me++) Pe.includes(Ne = ye[Me]) || {}.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
      }
      return qe
    }
    const zy = "[redacted]",
      Wy = /^[A-Za-z0-9+/\n\r]+=*$/,
      ky = /^[A-Za-z0-9_-]+={0,2}$/,
      Dy = /[-_]/,
      Jy = /^data:[^,\s]*;base64,/i,
      vy = /^[A-Za-z0-9+/_-]+={0,2}$/,
      py = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Ay = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      ny = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Uy = /[\s<>"]/,
      wy = new RegExp(ny.source, "i"),
      Ey = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Ty = new RegExp(`^${Ey.source}`, "i"),
      oy = new RegExp(Ey.source, "gi"),
      gy = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Gy = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      ry = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      By = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Cy = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      fy = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Iy = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      iy = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Oy = /\d+/g,
      cy = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      ay = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function by(ee) {
      return function(ee) {
        return Ay.test(ee)
      }(ee) || gy.test(ee) || Gy.test(ee)
    }

    function eY(ee) {
      return ee.split("&", 129).length > 128
    }

    function PY(ee, Pe, Ne) {
      return by(ee) || Pe.includes(";") && function(ee) {
        return ee.split(";").some((ee => by(ee.split("=", 1)[0])))
      }(Pe) ? zy : wy.test(Pe) ? Ne ? tY(Pe, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : zy : Pe
    }

    function NY(ee, Pe) {
      const Ne = new URLSearchParams;
      let Me = !1,
        qe = !1;
      for (const [ye, Ye] of new URLSearchParams(ee)) {
        const ee = lY(ye),
          te = lY(Ye);
        Me || (Me = ee !== ye || te !== Ye);
        const le = PY(ee, te, Pe);
        Me || (Me = le !== te), qe = by(ee) || le !== te, Ne.append(ee, le)
      }
      return {
        changed: Me,
        lastFieldSensitive: qe,
        serialized: Ne.toString()
      }
    }

    function MY(ee, Pe) {
      if (!ee.includes("=")) return {
        value: qY(ee, Pe),
        lastFieldSensitive: !1
      };
      const Ne = NY(ee, Pe);
      return {
        value: Ne.changed ? Ne.serialized : ee,
        lastFieldSensitive: Ne.lastFieldSensitive
      }
    }

    function qY(ee, Pe) {
      return Pe ? tY(ee, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : wy.test(ee) ? zy : ee
    }

    function yY(ee, Pe, Ne) {
      return "#" === ee ? !Pe.fragment && (Pe.fragment = !0) : "?" === ee && (Pe.fragment ? "=" !== Ne && !Pe.fragmentQuery && (Pe.fragmentQuery = !0) : !Pe.query && (Pe.query = !0))
    }

    function YY(ee, Pe) {
      var Ne;
      if (ee.length > 8192 && Ty.test(ee)) return zy;
      const {
        address: Me,
        suffix: qe
      } = Pe.stripPunctuation ? function(ee) {
        let Pe = ee.length;
        for (; Pe > 0 && ".,;:!?)]}'".includes(ee[Pe - 1]);) Pe--;
        return {
          address: ee.slice(0, Pe),
          suffix: ee.slice(Pe)
        }
      }(ee) : {
        address: ee,
        suffix: ""
      };
      let ye;
      try {
        ye = new URL(Me)
      } catch (ee) {
        return zy + qe
      }
      const Ye = ye.search.slice(1),
        te = "" !== ye.hash,
        le = function(ee) {
          const Pe = ee.slice(1),
            Ne = Pe.indexOf("?");
          return 0 > Ne ? {
            head: Pe,
            tail: null
          } : {
            head: Pe.slice(0, Ne),
            tail: Pe.slice(Ne + 1)
          }
        }(ye.hash);
      if (eY(Ye) || eY(le.head) || eY(null !== (Ne = le.tail) && void 0 !== Ne ? Ne : "")) return zy + qe;
      let se = !1;
      (ye.username || ye.password) && (ye.username = zy, ye.password = "", se = !0);
      const Qe = NY(Ye, Pe.allowNestedUrls);
      Qe.changed && (ye.search = Qe.serialized, se = !0);
      const xe = MY(le.head, Pe.allowNestedUrls),
        Re = null === le.tail ? null : (Le = le.tail, xe.lastFieldSensitive ? {
          value: "" === Le ? "" : zy,
          lastFieldSensitive: !0
        } : MY(Le, Pe.allowNestedUrls));
      var Le;
      const me = null === Re ? xe.value : `${xe.value}?${Re.value}`;
      me !== ye.hash.slice(1) && (ye.hash = me, se = !0);
      const he = te ? null != Re ? Re : xe : Qe;
      return (se ? lY(ye.toString()) : Me) + (he.lastFieldSensitive ? "" : qe)
    }

    function tY(ee, Pe) {
      return ee.replace(ny, (Ne => function(ee, Pe) {
        const Ne = function(ee) {
          if (!ee.includes("://")) return [];
          const Pe = [...ee.matchAll(oy)].map((ee => ee.index)),
            Ne = [],
            Me = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let qe = 0,
            ye = !1,
            Ye = "";
          for (let te = 0; ee.length > te && Pe.length > qe; te++) {
            Pe[qe] === te && (te > 0 && "=" !== Ye && Ne.push(te), qe++);
            const le = ee[te];
            yY(le, Me, Ye) ? (Ye = le, ye = !0) : ye && "=&".includes(le) && (Ye = le)
          }
          return Ne
        }(ee);
        if (0 === Ne.length) return YY(ee, Pe);
        let Me = "",
          qe = 0;
        for (const ye of Ne) Me += YY(ee.slice(qe, ye), Xq(Xq({}, Pe), {}, {
          stripPunctuation: !1
        })), qe = ye;
        return Me + YY(ee.slice(qe), Pe)
      }(Ne, Xq(Xq({}, Pe), {}, {
        stripPunctuation: Pe.stripPunctuation && Ne.length !== ee.length
      }))))
    }

    function lY(ee) {
      return ee.replace(py, zy)
    }

    function sY(ee) {
      let Pe = 0,
        Ne = !1;
      for (let Me = ee.length - 1; Me >= 0; Me--) {
        let qe = ee.charCodeAt(Me) - 48;
        if (0 > qe || qe > 9) return !1;
        Ne && (qe *= 2, qe > 9 && (qe -= 9)), Pe += qe, Ne = !Ne
      }
      return Pe % 10 == 0
    }

    function QY(ee) {
      const Pe = [];
      for (let ye = Oy.exec(ee); null !== ye; ye = Oy.exec(ee)) Pe.push({
        digits: ye[0],
        start: ye.index,
        end: ye.index + ye[0].length
      });
      let Ne = "",
        Me = 0,
        qe = 0;
      for (; Pe.length > qe;) {
        let ye = "",
          Ye = -1;
        for (let ee = qe; Pe.length > ee && (ye += Pe[ee].digits, 19 >= ye.length); ee++) ye.length >= 13 && sY(ye) && (Ye = ee);
        0 > Ye ? qe++ : (Ne += ee.slice(Me, Pe[qe].start) + zy, Me = Pe[Ye].end, qe = Ye + 1)
      }
      return Ne + ee.slice(Me)
    }
    const xY = {}.propertyIsEnumerable;

    function RY(ee, Pe) {
      try {
        return hY(ee, Pe, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ee) {
        return []
      }
    }

    function LY(ee, Pe, Ne, Me) {
      if (0 >= Ne.remainingNodes) return {
        stringValue: Pq
      };
      if (Ne.remainingNodes--, JN(ee)) return {
        boolValue: ee
      };
      if ("bigint" == typeof ee) return function(ee, Pe) {
        const Ne = ee.toString(),
          Me = BigInt("9223372036854775808");
        return ee >= Me || -Me > ee ? (null == Pe || Pe.debug(`Attribute ${Ne} is outside the int64 range; encoding it as a string`), {
          stringValue: Ne
        }) : {
          intValue: Ne
        }
      }(ee, Pe);
      if ("number" == typeof ee) {
        if (!Number.isFinite(ee)) return {
          stringValue: String(ee)
        };
        if (Number.isInteger(ee)) {
          if (Number.isSafeInteger(ee)) return {
            intValue: String(ee)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ee)
          };
          const Ne = BigInt(ee).toString();
          return ee >= 0x8000000000000000 || -0x8000000000000000 > ee ? (null == Pe || Pe.debug(`Attribute ${Ne} is outside the int64 range; encoding it as a string`), {
            stringValue: Ne
          }) : {
            intValue: Ne
          }
        }
        return {
          doubleValue: ee
        }
      }
      if ("string" == typeof ee) return {
        stringValue: Mq(ee)
      };
      if ("function" == typeof ee) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ee) return {
        stringValue: String(ee)
      };
      if ("object" == typeof ee && null !== ee) {
        if (Ne.ancestors.has(ee)) return {
          stringValue: "[Circular]"
        };
        if (Me >= 20) return {
          stringValue: Pq
        };
        if (ee instanceof Date) {
          const Pe = ee.getTime(),
            Ne = Number.isFinite(Pe) ? ee.toISOString() : String(ee);
          return {
            stringValue: "string" == typeof Ne ? Mq(Ne) : String(Ne)
          }
        }
        Ne.ancestors.add(ee);
        try {
          try {
            const qe = ee.toJSON;
            if ("function" == typeof qe) return LY(qe.call(ee), Pe, Ne, Me + 1)
          } catch (ee) {}
          return dN(ee) ? {
            arrayValue: {
              values: mY(ee, Pe, Ne, Me + 1)
            }
          } : {
            kvlistValue: {
              values: hY(ee, Pe, Ne, Me + 1)
            }
          }
        } finally {
          Ne.ancestors.delete(ee)
        }
      }
      return {
        stringValue: Mq(String(ee))
      }
    }

    function mY(ee, Pe, Ne, Me) {
      const qe = [],
        ye = Math.min(ee.length, 1e3);
      let Ye = 0;
      for (; ye > Ye && Ne.remainingNodes > 0; Ye++) try {
        const ye = Ye in ee ? ee[Ye] : void 0;
        if (WN(ye)) continue;
        qe.push(LY(ye, Pe, Ne, Me))
      } catch (ee) {
        qe.push({
          stringValue: Nq
        })
      }
      return ee.length > Ye && qe.push({
        stringValue: Pq
      }), qe
    }

    function hY(ee, Pe, Ne, Me) {
      const qe = [];
      for (const ye in ee)
        if (xY.call(ee, ye)) {
          if (!ye) {
            null == Pe || Pe.debug("Dropping an attribute with an empty key");
            continue
          }
          if (qe.length >= 1e3 || 0 >= Ne.remainingNodes) {
            null == Pe || Pe.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Ye = ee[ye];
            if (zN(Ye) || ZN(Ye)) continue;
            qe.push({
              key: Mq(ye),
              value: LY(Ye, Pe, Ne, Me)
            })
          } catch (ee) {
            qe.push({
              key: Mq(ye),
              value: {
                stringValue: Nq
              }
            })
          }
        } return qe
    }

    function uY(ee, Pe, Ne) {
      return Xq(Xq(Xq(Xq({}, qq({}, ee.resourceAttributes)), {}, {
        "service.name": ee.serviceName || "unknown_service"
      }, ee.environment && {
        "deployment.environment": ee.environment
      }), ee.serviceVersion && {
        "service.version": ee.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Pe,
        "telemetry.sdk.version": Ne
      })
    }
    const HY = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function XY(ee, Pe) {
      const Ne = qq({}, ee),
        Me = {};
      for (const qe of HY)({}).hasOwnProperty.call(Ne, qe) && (Me[qe] = Ne[qe], delete Ne[qe]);
      return [...RY(Ne, Pe), ...RY(Me, Pe)]
    }
    const dY = {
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
      VY = {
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
      FY = VY.info;

    function SY(ee) {
      try {
        return Mq(String(ee))
      } catch (ee) {
        return Nq
      }
    }

    function ZY(ee, Pe, Ne, Me) {
      const qe = ee.level || "info",
        {
          text: ye,
          number: Ye
        } = VY[qe] || FY,
        te = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ee) + "000000"
        }(kN(Me) ? Me : void 0),
        le = {};
      Pe.distinctId && (le.posthogDistinctId = Pe.distinctId), Pe.sessionId && (le.sessionId = Pe.sessionId), Pe.windowId && (le["window.id"] = Pe.windowId), WN(Pe.sessionStartTimestamp) || (le.sessionStartTimestamp = String(Pe.sessionStartTimestamp)), WN(Pe.lastActivityTimestamp) || (le.lastActivityTimestamp = String(Pe.lastActivityTimestamp)), Pe.currentUrl && (le["url.full"] = Pe.currentUrl), Pe.screenName && (le["screen.name"] = Pe.screenName), Pe.appState && (le["app.state"] = Pe.appState), Pe.activeFeatureFlags && Pe.activeFeatureFlags.length > 0 && (le.feature_flags = Pe.activeFeatureFlags);
      const se = Xq({}, le),
        Qe = ee.attributes;
      if (Qe) {
        let ee = [];
        try {
          ee = Object.keys(Qe)
        } catch (Pe) {
          ee = []
        }
        for (const Ne of ee) {
          let ee;
          try {
            ee = Qe[Ne]
          } catch (Pe) {
            ee = Nq
          }
          Object.defineProperty(se, Ne, {
            value: ee,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const xe = {
        timeUnixNano: te,
        observedTimeUnixNano: te,
        severityNumber: Ye,
        severityText: ye,
        body: {
          stringValue: SY(ee.body)
        },
        attributes: RY(se, Ne)
      };
      return ee.trace_id && (xe.traceId = ee.trace_id), ee.span_id && (xe.spanId = ee.span_id), ZN(ee.trace_flags) || (xe.flags = ee.trace_flags), xe
    }

    function jY(ee, Pe, Ne) {
      return uY(ee, Pe, Ne)
    }

    function KY(ee, Pe, Ne, Me) {
      return {
        resourceLogs: [{
          resource: {
            attributes: XY(Pe)
          },
          scopeLogs: [{
            scope: {
              name: Ne,
              version: Me
            },
            logRecords: ee
          }]
        }]
      }
    }
    var zY = class {
      constructor(ee) {
        this._onFire = ee, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ee) {
        this.clear(), this._firesAt = Date.now() + ee, this._timer = Rq((() => {
          this._timer = void 0, this._onFire()
        }), ee)
      }
      armNoEarlierThan(ee) {
        this._timer && Date.now() + ee <= this._firesAt || this.arm(ee)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function WY() {
      return .75 + .5 * Math.random()
    }

    function kY(ee, Pe, Ne, Me) {
      const qe = Math.min(Math.max(0, Pe - 1), 6),
        ye = ee * Math.pow(2, qe);
      return Math.round((void 0 === Me ? ye : Math.min(ye, Math.max(Me, ee))) * Ne)
    }
    var DY = class {
      constructor(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Ye = arguments.length > 6 ? arguments[6] : void 0;
        var te;
        this._instance = ee, this._config = Pe, this._logger = Ne, this._getContext = Me, this._onReady = qe, this._waitForStoragePersist = ye, this._scopeName = Ye, this._flushTimer = new zY((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Yq, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Pe.maxBufferSize, this._maxQueueSize = Math.max(null !== (te = Pe.maxQueueSize) && void 0 !== te ? te : Pe.maxBufferSize, Pe.maxBufferSize), this._flushIntervalMs = Pe.flushIntervalMs, this._maxBatchRecordsPerPost = Pe.maxBatchRecordsPerPost, this._rateCapWindowMs = Pe.rateCapWindowMs, this._maxLogsPerInterval = Pe.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(lN.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ee, Pe) {
        var Ne;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ee ? void 0 : ee.body)) return;
        const Me = this._runBeforeSend(ee);
        if (null === Me) return;
        if (!Me.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const qe = {
          record: ZY(Me, null !== (Ne = null == Pe ? void 0 : Pe.context) && void 0 !== Ne ? Ne : this._getContext(), this._logger, null == Pe ? void 0 : Pe.occurredAtMs)
        };
        this._onReady((() => this._enqueue(qe)))
      }
      _runBeforeSend(ee) {
        const Pe = this._config.beforeSend;
        if (!Pe) return ee;
        const Ne = dN(Pe) ? Pe : [Pe];
        let Me = ee;
        for (const qe of Ne) try {
          const ee = qe(Me);
          if (!ee) return this._logger.info("Log was rejected in beforeSend function"), null;
          Me = ee
        } catch (ee) {
          return this._logger.error("Error in beforeSend function for log:", ee), null
        }
        return Me
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ee = Date.now(),
          Pe = ee - this._intervalWindowStart;
        return this._rateCapWindowMs > Pe && Pe >= 0 || (this._intervalWindowStart = ee, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ee = this;
        return rN((function*() {
          if (!ee._instance.isDisabled) return ee._flushPromise || (ee._flushPromise = ee._flushInner().finally((() => {
            ee._flushPromise = null
          }))), ee._flushPromise
        }))()
      }
      _flushInner() {
        var ee = this;
        return rN((function*() {
          var Pe;
          ee._flushTimer.clear();
          let Ne = null !== (Pe = ee._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Pe ? Pe : [];
          if (0 === Ne.length) return;
          const Me = Ne.length;
          let qe = 0;
          for (; Ne.length > 0 && Me > qe;) {
            var ye, Ye;
            const Pe = ee._queueGeneration;
            ee._evictedSinceAdvance = 0;
            const Me = Math.min(Ne.length, ee._maxBatchRecordsPerPost),
              te = Ne.slice(0, Me),
              le = KY(te.map((ee => ee.record)), ee._buildResourceAttributes(), null !== (ye = ee._scopeName) && void 0 !== ye ? ye : ee._instance.getLibraryId(), ee._instance.getLibraryVersion()),
              se = yield ee._instance._sendLogsBatch(le);
            if (ee._queueGeneration !== Pe) return;
            if ("too-large" === se.kind && te.length > 1) ee._maxBatchRecordsPerPost = Math.max(1, Math.floor(te.length / 2)), ee._logger.warn(`Logs batch of size ${te.length} was too large for the ingestion endpoint, reducing batch size to ${ee._maxBatchRecordsPerPost}`);
            else {
              if (ee._retryAfter.record(se), ee._flushTimer.pending && ee._flushTimer.arm(Math.max(ee._flushIntervalMs, ee._retryAfter.remainingMs())), "retry-later" === se.kind) throw se.error;
              if ("too-large" === se.kind ? ee._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === se.kind && ee._config.maxBatchRecordsPerPost > ee._maxBatchRecordsPerPost && (ee._maxBatchRecordsPerPost = Math.min(ee._config.maxBatchRecordsPerPost, ee._maxBatchRecordsPerPost + 1)), yield ee._persistQueueAdvance(te.length), Ne = null !== (Ye = ee._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Ye ? Ye : [], qe += te.length, "fatal" === se.kind) throw se.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ee) {
        var Pe = this;
        return rN((function*() {
          var Ne;
          const Me = Math.max(0, ee - Pe._evictedSinceAdvance),
            qe = null !== (Ne = Pe._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Ne ? Ne : [];
          Pe._instance.setPersistedProperty(lN.LogsQueue, qe.slice(Me)), yield Pe._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return jY(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ee) {
        var Pe;
        if (this._instance.optedOut) return;
        const Ne = null !== (Pe = this._instance.getPersistedProperty(lN.LogsQueue)) && void 0 !== Pe ? Pe : [];
        this._maxQueueSize > Ne.length || (Ne.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Ne.push(ee), this._instance.setPersistedProperty(lN.LogsQueue, Ne), this._maxBufferSize > Ne.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(kY(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ee = this._instance.getPersistedProperty(lN.LogsQueue);
        return !!ee && ee.length > 0
      }
      shutdown(ee) {
        var Pe = this;
        return rN((function*() {
          Pe._flushTimer.clear();
          const Ne = Pe.flush().catch((() => {}));
          void 0 !== ee ? yield Lq(Ne, ee): yield Ne
        }))()
      }
      flushWithTimeout(ee) {
        var Pe = this;
        return rN((function*() {
          const Ne = Pe.flush();
          yield Lq(Ne, ee, (() => {
            Ne.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ee => {
          this._consecutiveFlushFailures++, this._flushJitter = WY(), this._logger.error("PostHog logs flush failed:", ee)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const JY = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function vY(ee) {
      return String(ee) + "000000"
    }

    function pY(ee, Pe, Ne, Me) {
      let qe = "";
      return Me && (qe = Object.keys(Me).sort().map((ee => `${JSON.stringify(ee)}:${JSON.stringify(Me[ee])}`)).join(",")), `${ee}\0${Pe}\0${null!=Ne?Ne:""}\0${qe}`
    }
    var AY = class {
      constructor(ee, Pe, Ne) {
        this._instance = ee, this._config = Pe, this._logger = Ne, this._series = new Map, this._flushTimer = new zY((() => this.flush().catch((ee => {
          this._logger.error("Metrics flush failed:", ee)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Yq, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ee,
          type: "count",
          value: Pe,
          unit: null == Ne ? void 0 : Ne.unit,
          attributes: null == Ne ? void 0 : Ne.attributes
        })
      }
      gauge(ee, Pe, Ne) {
        this._capture({
          name: ee,
          type: "gauge",
          value: Pe,
          unit: null == Ne ? void 0 : Ne.unit,
          attributes: null == Ne ? void 0 : Ne.attributes
        })
      }
      histogram(ee, Pe, Ne) {
        this._capture({
          name: ee,
          type: "histogram",
          value: Pe,
          unit: null == Ne ? void 0 : Ne.unit,
          attributes: null == Ne ? void 0 : Ne.attributes
        })
      }
      flush() {
        var ee = this;
        const Pe = this._flushPromise,
          Ne = function() {
            var Ne = rN((function*() {
              Pe && (yield Pe.catch((() => {}))), yield ee._doFlush()
            }));
            return function() {
              return Ne.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Ne && (this._flushPromise = null)
          }));
        return this._flushPromise = Ne, Ne
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ee = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ee)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ee) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Pe = this._runBeforeSend(ee);
        if (null === Pe) return;
        if (!Pe.name || "string" != typeof Pe.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Pe.value || !Number.isFinite(Pe.value)) return void this._logger.warn(`Dropping metric '${Pe.name}': value must be a finite number`);
        if ("count" === Pe.type && 0 > Pe.value) return void this._logger.warn(`Dropping count '${Pe.name}': counters are monotonic, value must be >= 0`);
        let Ne, Me;
        try {
          Ne = Pe.attributes ? Xq({}, Pe.attributes) : void 0, Me = pY(Pe.type, Pe.name, Pe.unit, Ne)
        } catch (ee) {
          return void this._logger.warn(`Dropping metric '${Pe.name}': attributes could not be serialized`, ee)
        }
        let qe = this._series.get(Me);
        if (!qe) {
          if (!this._admitNewSeries()) return;
          qe = {
            name: Pe.name,
            type: Pe.type,
            unit: Pe.unit,
            attributes: Ne,
            windowStartMs: Date.now()
          }, this._series.set(Me, qe)
        }
        const ye = this._typeByName.get(Pe.name);
        void 0 === ye ? this._typeByName.set(Pe.name, Pe.type) : ye === Pe.type || this._typeCollisionWarned.has(Pe.name) || (this._typeCollisionWarned.add(Pe.name), this._logger.warn(`Metric name '${Pe.name}' is already used as a ${ye}; recording it as a ${Pe.type} too will blend both series in charts. Use a distinct name.`)), this._fold(qe, Pe.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ee, Pe) {
        switch (ee.type) {
          case "count":
            var Ne;
            ee.total = (null !== (Ne = ee.total) && void 0 !== Ne ? Ne : 0) + Pe;
            break;
          case "gauge":
            ee.last = Pe;
            break;
          case "histogram": {
            ee.hist || (ee.hist = {
              count: 0,
              sum: 0,
              min: Pe,
              max: Pe,
              bucketCounts: new Array(JY.length + 1).fill(0)
            });
            const Ne = ee.hist;
            Ne.count += 1, Ne.sum += Pe, Ne.min = Math.min(Ne.min, Pe), Ne.max = Math.max(Ne.max, Pe), Ne.bucketCounts[function(ee, Pe) {
              for (let Ne = 0; Pe.length > Ne; Ne++)
                if (Pe[Ne] >= ee) return Ne;
              return Pe.length
            }(Pe, JY)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ee) {
        const Pe = this._config.beforeSend;
        if (!Pe) return ee;
        const Ne = dN(Pe) ? Pe : [Pe];
        let Me = ee;
        for (const qe of Ne) try {
          const ee = qe(Me);
          if (!ee) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Me = ee
        } catch (ee) {
          return this._logger.error("Error in beforeSend function for metric:", ee), null
        }
        return Me
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(kY(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ee = this;
        return rN((function*() {
          if (ee._flushTimer.clear(), 0 === ee._series.size) return;
          const Pe = ee._series;
          ee._series = new Map, ee._seriesCapWarned = !1, ee._typeByName = new Map, ee._typeCollisionWarned = new Set;
          const Ne = ee._generation,
            Me = yield ee._instance._sendMetricsBatch(ee._buildPayload(Pe));
          if (Ne === ee._generation) switch (ee._retryAfter.record(Me), "retry-later" === Me.kind ? (ee._consecutiveFlushFailures++, ee._flushJitter = WY()) : (ee._consecutiveFlushFailures = 0, ee._flushJitter = 1), ee._flushTimer.pending && ee._flushTimer.arm(ee._nextFlushDelay()), Me.kind) {
            case "ok":
              return;
            case "retry-later":
              return ee._mergeWindowBack(Pe), void ee._flushTimer.armNoEarlierThan(ee._nextFlushDelay());
            case "too-large":
              return void ee._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ee._logger.error("Failed to send metrics batch:", Me.error)
          }
        }))()
      }
      _buildPayload(ee) {
        return Pe = this._buildMetrics(ee), Ne = function(ee, Pe, Ne) {
          return uY(ee, Pe, Ne)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Me = this._instance.getLibraryId(), qe = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: XY(Ne)
            },
            scopeMetrics: [{
              scope: {
                name: Me,
                version: qe
              },
              metrics: Pe
            }]
          }]
        };
        var Pe, Ne, Me, qe
      }
      _buildMetrics(ee) {
        const Pe = vY(Date.now()),
          Ne = new Map;
        for (const Ye of ee.values()) {
          var Me;
          const ee = pY(Ye.type, Ye.name, Ye.unit, void 0);
          let te = Ne.get(ee);
          te || (te = Xq({
            name: Ye.name
          }, Ye.unit && {
            unit: Ye.unit
          }), "count" === Ye.type ? te.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Ye.type ? te.gauge = {
            dataPoints: []
          } : te.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Ne.set(ee, te));
          const le = RY(null !== (Me = Ye.attributes) && void 0 !== Me ? Me : {}, this._logger),
            se = vY(Ye.windowStartMs);
          if ("count" === Ye.type) {
            var qe;
            const ee = {
              attributes: le,
              startTimeUnixNano: se,
              timeUnixNano: Pe,
              asDouble: null !== (qe = Ye.total) && void 0 !== qe ? qe : 0
            };
            te.sum.dataPoints.push(ee)
          } else if ("gauge" === Ye.type) {
            var ye;
            const ee = {
              attributes: le,
              timeUnixNano: Pe,
              asDouble: null !== (ye = Ye.last) && void 0 !== ye ? ye : 0
            };
            te.gauge.dataPoints.push(ee)
          } else Ye.hist && te.histogram.dataPoints.push({
            attributes: le,
            startTimeUnixNano: se,
            timeUnixNano: Pe,
            count: Ye.hist.count,
            sum: Ye.hist.sum,
            min: Ye.hist.min,
            max: Ye.hist.max,
            bucketCounts: Ye.hist.bucketCounts,
            explicitBounds: JY
          })
        }
        return Array.from(Ne.values())
      }
      _mergeWindowBack(ee) {
        for (const [Me, qe] of ee) {
          const ee = this._series.get(Me);
          if (ee) switch (ee.windowStartMs = Math.min(ee.windowStartMs, qe.windowStartMs), ee.type) {
            case "count":
              var Pe, Ne;
              ee.total = (null !== (Pe = ee.total) && void 0 !== Pe ? Pe : 0) + (null !== (Ne = qe.total) && void 0 !== Ne ? Ne : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (qe.hist)
                if (ee.hist) {
                  ee.hist.count += qe.hist.count, ee.hist.sum += qe.hist.sum, ee.hist.min = Math.min(ee.hist.min, qe.hist.min), ee.hist.max = Math.max(ee.hist.max, qe.hist.max);
                  for (let Pe = 0; ee.hist.bucketCounts.length > Pe; Pe++) ee.hist.bucketCounts[Pe] += qe.hist.bucketCounts[Pe]
                } else ee.hist = qe.hist
          } else this._admitNewSeries() && this._series.set(Me, qe)
        }
      }
    };
    const nY = function(ee) {
        let {
          debugEnabled: Pe
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ne = {
          _log(Ne) {
            let Me;
            try {
              Me = typeof window > "u" ? void 0 : window
            } catch (ee) {
              return
            }
            for (var ye = arguments.length, Ye = new Array(ye > 1 ? ye - 1 : 0), te = 1; te < ye; te++) Ye[te - 1] = arguments[te];
            Me && (qe.DEBUG || Me.POSTHOG_DEBUG || Pe) && !ZN(Me.console) && Me.console && ("__rrweb_original__" in Me.console[Ne] ? Me.console[Ne].__rrweb_original__ : Me.console[Ne])(ee, ...Ye)
          },
          debug() {
            for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
            Ne._log("debug", ...Pe)
          },
          info() {
            for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
            Ne._log("log", ...Pe)
          },
          warn() {
            for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
            Ne._log("warn", ...Pe)
          },
          error() {
            for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
            Ne._log("error", ...Pe)
          },
          critical() {
            for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
            console.error(ee, ...Ne)
          },
          uninitializedWarning(ee) {
            Ne.error(`You must initialize PostHog before calling ${ee}`)
          },
          createLogger: (Pe, Ne) => nY(`${ee} ${Pe}`, Ne)
        };
        return Ne
      },
      UY = nY("[PostHog.js]"),
      wY = UY.createLogger;

    function EY(ee, Pe) {
      dN(ee) && ee.forEach(Pe)
    }

    function TY(ee, Pe) {
      if (!WN(ee))
        if (dN(ee)) ee.forEach(Pe);
        else if ((ee => ee instanceof FormData)(ee)) ee.forEach(((ee, Ne) => Pe(ee, Ne)));
      else
        for (const Ne in ee) HN.call(ee, Ne) && Pe(ee[Ne], Ne)
    }
    const oY = function(ee) {
      for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
      for (const qe of Ne)
        for (const Pe in qe) void 0 !== qe[Pe] && (ee[Pe] = qe[Pe]);
      return ee
    };

    function gY(ee) {
      const Pe = Object.keys(ee);
      let Ne = Pe.length;
      const Me = new Array(Ne);
      for (; Ne--;) Me[Ne] = [Pe[Ne], ee[Pe[Ne]]];
      return Me
    }
    const GY = function(ee) {
        return function() {
          try {
            for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
            return ee.apply(this, Ne)
          } catch (ee) {
            UY.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), UY.critical(ee)
          }
        }
      },
      rY = function(ee) {
        const Pe = {};
        return TY(ee, (function(ee, Ne) {
          (jN(ee) && ee.length > 0 || kN(ee)) && (Pe[Ne] = ee)
        })), Pe
      };

    function BY(ee) {
      const Pe = Xq({}, ee);
      for (const Ne of ["name", "message", "stack", "cause", "errors"]) try {
        Ne in ee && (Pe[Ne] = ee[Ne])
      } catch (ee) {}
      return Pe
    }
    const CY = ["herokuapp.com", "vercel.app", "netlify.app"];

    function fY(ee) {
      const Pe = null == ee ? void 0 : ee.hostname;
      if (!jN(Pe)) return !1;
      const Ne = Pe.split(".").slice(-2).join(".");
      for (const Me of CY)
        if (Ne === Me) return !1;
      return !0
    }

    function IY(ee, Pe, Ne, Me) {
      const {
        capture: qe = !1,
        passive: ye = !0
      } = null != Me ? Me : {};
      null == ee || ee.addEventListener(Pe, Ne, {
        capture: qe,
        passive: ye
      })
    }

    function iY(ee) {
      return "ph_toolbar_internal" === ee.name
    }
    const OY = ee => {
      if (bP) {
        try {
          const Pe = ee + "=",
            Ne = bP.cookie.split(";").filter((ee => ee.length));
          for (let ee = 0; Ne.length > ee; ee++) {
            let Me = Ne[ee];
            for (;
              " " == Me.charAt(0);) Me = Me.substring(1, Me.length);
            if (0 === Me.indexOf(Pe)) return decodeURIComponent(Me.substring(Pe.length, Me.length))
          }
        } catch (ee) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ee) {
      return 0 > ee ? Math.ceil(ee) : Math.floor(ee)
    }), Number.isInteger || (Number.isInteger = function(ee) {
      return kN(ee) && isFinite(ee) && Math.floor(ee) === ee
    });
    var cY = class ee {
        constructor(ee) {
          if (this.bytes = ee, 16 !== ee.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Pe, Ne, Me, qe) {
          if (!Number.isInteger(Pe) || !Number.isInteger(Ne) || !Number.isInteger(Me) || !Number.isInteger(qe) || 0 > Pe || 0 > Ne || 0 > Me || 0 > qe || Pe > 0xffffffffffff || Ne > 4095 || Me > 1073741823 || qe > 4294967295) throw new RangeError("invalid field value");
          const ye = new Uint8Array(16);
          return ye[0] = Pe / Math.pow(2, 40), ye[1] = Pe / Math.pow(2, 32), ye[2] = Pe / Math.pow(2, 24), ye[3] = Pe / Math.pow(2, 16), ye[4] = Pe / 256, ye[5] = Pe, ye[6] = 112 | Ne >>> 8, ye[7] = Ne, ye[8] = 128 | Me >>> 24, ye[9] = Me >>> 16, ye[10] = Me >>> 8, ye[11] = Me, ye[12] = qe >>> 24, ye[13] = qe >>> 16, ye[14] = qe >>> 8, ye[15] = qe, new ee(ye)
        }
        toString() {
          let ee = "";
          for (let Pe = 0; this.bytes.length > Pe; Pe++) ee = ee + (this.bytes[Pe] >>> 4).toString(16) + (15 & this.bytes[Pe]).toString(16), 3 !== Pe && 5 !== Pe && 7 !== Pe && 9 !== Pe || (ee += "-");
          if (36 !== ee.length) throw new Error("Invalid UUIDv7 was generated");
          return ee
        }
        clone() {
          return new ee(this.bytes.slice(0))
        }
        equals(ee) {
          return 0 === this.compareTo(ee)
        }
        compareTo(ee) {
          for (let Pe = 0; 16 > Pe; Pe++) {
            const Ne = this.bytes[Pe] - ee.bytes[Pe];
            if (0 !== Ne) return Math.sign(Ne)
          }
          return 0
        }
      },
      aY = class {
        generate() {
          const ee = this.generateOrAbort();
          if (!ZN(ee)) return ee;
          {
            this._timestamp = 0;
            const ee = this.generateOrAbort();
            if (ZN(ee)) throw new Error("Could not generate UUID after timestamp reset");
            return ee
          }
        }
        generateOrAbort() {
          const ee = (() => {
            const ee = Date.now();
            return kN(ee) && isFinite(ee) ? Math.min(Math.max(Math.floor(ee), 0), 0xffffffffffff) : 0
          })();
          if (ee > this._timestamp) this._timestamp = ee, this._resetCounter();
          else {
            if (this._timestamp >= ee + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return cY.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new et
        }
      };
    let bY = ee => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Pe = 0; ee.length > Pe; Pe++) ee[Pe] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ee
    };
    OP && !ZN(OP.crypto) && crypto.getRandomValues && (bY = ee => crypto.getRandomValues(ee));
    var et = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (bY(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Pt;
    const Nt = () => Mt().toString(),
      Mt = () => (Pt || (Pt = new aY)).generate();
    let qt = "";
    const yt = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Yt = null;
    const tt = {
      _is_supported() {
        if (!zN(Yt)) return Yt;
        if (Yt = !1, bP) try {
          const ee = `__ph_cookie_support_${Nt()}`;
          tt._set(ee, "xyz"), Yt = '"xyz"' === OY(ee), tt._remove(ee)
        } catch (Me) {
          Yt = !1
        }
        return Yt
      },
      _error(ee) {
        UY.error("cookieStore error: " + ee)
      },
      _get: OY,
      _parse(ee) {
        let Pe;
        try {
          Pe = JSON.parse(tt._get(ee)) || {}
        } catch (ee) {}
        return Pe
      },
      _set(ee, Pe, Ne, Me, qe) {
        if (!bP) return !1;
        try {
          let ye = "",
            Ye = "";
          const te = function(ee, Pe) {
            if (Pe) {
              let Pe = function(ee) {
                let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bP;
                if (qt) return qt;
                if (!Pe) return "";
                if (["localhost", "127.0.0.1"].includes(ee)) return "";
                const Ne = ee.split(".");
                let Me = Math.min(Ne.length, 8);
                const qe = "dmn_chk_" + Nt();
                for (; !qt && Me--;) {
                  const ee = Ne.slice(Me).join("."),
                    ye = qe + "=1;domain=." + ee + ";path=/";
                  Pe.cookie = ye + ";max-age=3", Pe.cookie.includes(qe) && (Pe.cookie = ye + ";max-age=0", qt = ee)
                }
                return qt
              }(ee);
              if (!Pe) {
                const Ne = (ee => {
                  const Pe = ee.match(yt);
                  return Pe ? Pe[0] : ""
                })(ee);
                Ne !== Pe && UY.info("Warning: cookie subdomain discovery mismatch", Ne, Pe), Pe = Ne
              }
              return Pe ? "; domain=." + Pe : ""
            }
            return ""
          }(bP.location.hostname, Me);
          if (Ne) {
            const ee = new Date;
            ee.setTime(ee.getTime() + 864e5 * Ne), ye = "; expires=" + ee.toUTCString()
          }
          qe && (Ye = "; secure");
          const le = ee + "=" + encodeURIComponent(JSON.stringify(Pe)) + ye + "; SameSite=Lax; path=/" + te + Ye;
          return le.length > 3686.4 && UY.warn("cookieStore warning: large cookie, len=" + le.length), bP.cookie = le, !0
        } catch (ee) {
          return !1
        }
      },
      _remove(ee, Pe) {
        if ((null == bP ? void 0 : bP.cookie) && (!Pe || !zN(OY(ee)))) try {
          tt._set(ee, "", -1, Pe)
        } catch (ee) {
          return
        }
      }
    };
    let lt = null;
    const st = {
        _is_supported() {
          if (!zN(lt)) return lt;
          let ee = !0;
          if (ZN(OP)) ee = !1;
          else try {
            const Pe = "__mplssupport__";
            st._set(Pe, "xyz"), '"xyz"' !== st._get(Pe) && (ee = !1), st._remove(Pe)
          } catch (qe) {
            ee = !1
          }
          return ee || UY.error("localStorage unsupported; falling back to cookie store"), lt = ee, ee
        },
        _error(ee) {
          UY.error("localStorage error: " + ee)
        },
        _get(ee) {
          try {
            return null == OP ? void 0 : OP.localStorage.getItem(ee)
          } catch (ee) {
            st._error(ee)
          }
          return null
        },
        _parse(ee) {
          try {
            return JSON.parse(st._get(ee)) || {}
          } catch (ee) {}
          return null
        },
        _set(ee, Pe) {
          try {
            return null == OP || OP.localStorage.setItem(ee, JSON.stringify(Pe)), !0
          } catch (ee) {
            st._error(ee)
          }
          return !1
        },
        _remove(ee) {
          try {
            null == OP || OP.localStorage.removeItem(ee)
          } catch (ee) {
            st._error(ee)
          }
        }
      },
      Qt = [he, te, Le, le, Xe, xe, Qe, se, ue],
      xt = [je, Ze, ae, be, jP, ZP, De, XP],
      Rt = ee => ee + "_cpm",
      Lt = ["__proto__", "constructor", "prototype"],
      mt = ee => {
        if (!FN(ee)) return {};
        const Pe = {};
        return Object.keys(ee).forEach((Ne => {
          -1 === Lt.indexOf(Ne) && (Pe[Ne] = ee[Ne])
        })), Pe
      },
      ht = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Ne = {};
        return [...xt, ...Pe].forEach((Pe => {
          const Me = ee[Pe];
          ZN(Me) || zN(Me) || "" === Me || (Ne[Pe] = Me)
        })), Ne
      },
      ut = ee => {
        let Pe = 5381,
          Ne = 2166136261;
        for (let Me = 0; ee.length > Me; Me++) {
          const qe = ee.charCodeAt(Me);
          Pe = 33 * Pe ^ qe, Ne = Math.imul(Ne ^ qe, 16777619)
        }
        return ee.length.toString(36) + "." + (Pe >>> 0).toString(36) + "." + (Ne >>> 0).toString(36)
      },
      Ht = (ee, Pe) => ({
        p: Pe,
        f: ut(JSON.stringify(ee))
      }),
      Xt = (ee, Pe) => {
        if (!Pe) return {
          properties: [],
          isValid: !1
        };
        try {
          const Ne = tt._parse(Rt(ee)),
            Me = (null == Ne ? void 0 : Ne.f) === ut(Pe) && dN(Ne.p);
          return {
            properties: Me ? Ne.p : [],
            isValid: Me
          }
        } catch (ee) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      dt = (ee, Pe) => Pe + "|" + (tt._get(Rt(ee)) || ""),
      Vt = {},
      Ft = {
        _is_supported: () => !0,
        _error(ee) {
          UY.error("memoryStorage error: " + ee)
        },
        _get: ee => ee in Vt ? Vt[ee] : null,
        _parse: ee => ee in Vt ? Vt[ee] : null,
        _set: (ee, Pe) => (Vt[ee] = Pe, !0),
        _remove(ee) {
          delete Vt[ee]
        }
      };
    let St = null;
    const Zt = {
      _is_supported() {
        if (!zN(St)) return St;
        if (St = !0, ZN(OP)) St = !1;
        else try {
          const ee = "__support__";
          Zt._set(ee, "xyz"), '"xyz"' !== Zt._get(ee) && (St = !1), Zt._remove(ee)
        } catch (Me) {
          St = !1
        }
        return St
      },
      _error(ee) {
        UY.error("sessionStorage error: ", ee)
      },
      _get(ee) {
        try {
          return null == OP ? void 0 : OP.sessionStorage.getItem(ee)
        } catch (ee) {
          Zt._error(ee)
        }
        return null
      },
      _parse(ee) {
        try {
          return JSON.parse(Zt._get(ee)) || null
        } catch (ee) {}
        return null
      },
      _set(ee, Pe) {
        try {
          return null == OP || OP.sessionStorage.setItem(ee, JSON.stringify(Pe)), !0
        } catch (ee) {
          Zt._error(ee)
        }
        return !1
      },
      _remove(ee) {
        try {
          null == OP || OP.sessionStorage.removeItem(ee)
        } catch (ee) {
          Zt._error(ee)
        }
      }
    };
    var jt = class {
      constructor(ee) {
        this._instance = ee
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
      optInOut(ee) {
        this.Kqe._set(this._storageKey, ee ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Kqe._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ee,
          opt_out_capturing_cookie_prefix: Pe,
          consent_persistence_name: Ne
        } = this._instance.config;
        return Ne || (Pe ? Pe + ee : "__ph_opt_in_out_" + ee)
      }
      get _storedConsent() {
        const ee = this.Kqe._get(this._storageKey);
        return oN(ee) ? 1 : RN(gN, ee) ? 0 : -1
      }
      get Kqe() {
        const ee = this._config.opt_out_capturing_persistence_type,
          Pe = "localStorage" === ee ? st : tt,
          Ne = Pe._is_supported() ? Pe : Ft;
        if (!this._persistentStore || this._persistentStore !== Ne) {
          this._persistentStore = Ne;
          const Pe = "localStorage" === ee ? tt : st;
          Pe._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(oN(Pe._get(this._storageKey))), Pe._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == aP ? void 0 : aP.doNotTrack, null == aP ? void 0 : aP.msDoNotTrack, tN.doNotTrack, null == aP ? void 0 : aP.globalPrivacyControl].some((ee => oN(ee)))
      }
    };

    function Kt(ee, Pe) {
      var Ne;
      const Me = null == ee || null === (Ne = ee.config) || void 0 === Ne ? void 0 : Ne.get_current_url;
      if (!VN(Me)) return Pe;
      try {
        const ee = Me(Pe);
        return jN(ee) && ee ? ee : Pe
      } catch (ee) {
        return UY.error("Error in get_current_url, falling back to window.location.href", ee), Pe
      }
    }

    function zt(ee) {
      var Pe;
      return ee instanceof Element && ("__POSTHOG_TOOLBAR__" === ee.id || !!(null === (Pe = ee.closest) || void 0 === Pe ? void 0 : Pe.call(ee, ".toolbar-global-fade-container")))
    }

    function Wt(ee) {
      return !!ee && 1 === ee.nodeType
    }

    function kt(ee, Pe) {
      return !!ee && !!ee.tagName && ee.tagName.toLowerCase() === Pe.toLowerCase()
    }

    function Dt(ee) {
      return !!ee && 3 === ee.nodeType
    }

    function Jt(ee) {
      return !!ee && 11 === ee.nodeType && Wt(ee.host)
    }

    function vt(ee) {
      return ee ? LN(ee).split(/\s+/) : []
    }

    function pt(ee, Pe) {
      const Ne = function(ee) {
        var Pe;
        const Ne = null == OP || null === (Pe = OP.location) || void 0 === Pe ? void 0 : Pe.href;
        return ZN(Ne) ? void 0 : Kt(ee, Ne)
      }(Pe);
      return !!(Ne && ee && ee.some((ee => Ne.match(ee))))
    }

    function At(ee) {
      let Pe = "";
      switch (typeof ee.className) {
        case "string":
          Pe = ee.className;
          break;
        case "object":
          Pe = (ee.className && "baseVal" in ee.className ? ee.className.baseVal : null) || ee.getAttribute("class") || "";
          break;
        default:
          Pe = ""
      }
      return vt(Pe)
    }

    function nt(ee) {
      return WN(ee) ? null : LN(ee).split(/(\s+)/).filter((ee => Ll(ee))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Ut(ee) {
      let Pe = "";
      return ql(ee) && !yl(ee) && ee.childNodes && ee.childNodes.length && TY(ee.childNodes, (function(ee) {
        var Ne;
        Dt(ee) && ee.textContent && (Pe += null !== (Ne = nt(ee.textContent)) && void 0 !== Ne ? Ne : "")
      })), LN(Pe)
    }

    function wt(ee) {
      var Pe;
      return ZN(ee.target) ? ee.srcElement || null : (null === (Pe = ee.target) || void 0 === Pe ? void 0 : Pe.shadowRoot) ? ee.composedPath()[0] || null : ee.target || null
    }
    const Et = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Tt(ee, Pe) {
      const Ne = ee.matches || ee.matchesSelector || ee.msMatchesSelector || ee.mozMatchesSelector || ee.webkitMatchesSelector || ee.oMatchesSelector;
      try {
        return !!Ne && Ne.call(ee, Pe)
      } catch (ee) {
        return !1
      }
    }

    function ot(ee, Pe) {
      if (ZN(Pe)) return !0;
      for (const Ne of ee)
        if (Pe.some((ee => Tt(Ne, ee)))) return !0;
      return !1
    }

    function gt(ee) {
      const Pe = ee.parentNode;
      return !(!Pe || !Wt(Pe)) && Pe
    }
    const Gt = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      rt = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Bt = [...rt, "+", "-", "\u2212", "\u2013"],
      Ct = Bt.length + 10,
      ft = ["button", "a", "input", "select", "textarea", "label"],
      It = ["button", "link", "tab", "menuitem", "option"],
      it = (ee, Pe) => /[a-z0-9]/i.test(Pe) ? RN(Bt, Pe) ? new RegExp(`\\b${Pe}\\b`).test(ee) : ee.includes(Pe) : ee === Pe,
      Ot = ee => RN(ft, ee.tagName.toLowerCase()) || RN(It, (ee.getAttribute("role") || "").toLowerCase());

    function ct(ee) {
      let Pe = "",
        Ne = "";
      const Me = ee => {
        Wt(ee) && ql(ee) && !yl(ee) && (Pe += ` ${Ut(ee)}`, Ne = Ne || ee.getAttribute("aria-label") || "", TY(ee.childNodes, Me))
      };
      Me(ee), Pe = LN(Pe.replace(/\s+/g, " "));
      const qe = (Ll(Pe) ? Pe : "").toLowerCase(),
        ye = ee.getAttribute("aria-label") || (qe ? "" : Ne);
      return {
        safeText: qe,
        ariaLabel: LN(ye).toLowerCase()
      }
    }
    const bt = [".ph-no-rageclick", ".ph-no-capture"],
      el = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Pl(ee, Pe) {
      if (!OP || Nl(ee)) return !1;
      let Ne, Me, qe;
      var ye, Ye;
      if (JN(Pe) ? (Ne = !!Pe && bt, Me = void 0, qe = !1) : (Ne = null !== (ye = null == Pe ? void 0 : Pe.css_selector_ignorelist) && void 0 !== ye ? ye : bt, Me = null == Pe ? void 0 : Pe.content_ignorelist, qe = null !== (Ye = null == Pe ? void 0 : Pe.ignore_text_selection) && void 0 !== Ye && Ye), !1 === Ne) return !1;
      if (qe && function(ee) {
          return !(!ee || !Wt(ee)) && (!!kt(ee, "textarea") || (kt(ee, "input") ? RN(el, (ee.getAttribute("type") || "").toLowerCase()) : function(ee) {
            var Pe;
            if (ee.isContentEditable) return !0;
            const Ne = null === (Pe = ee.getAttribute) || void 0 === Pe ? void 0 : Pe.call(ee, "contenteditable");
            return "true" === Ne || "" === Ne
          }(ee)))
        }(ee)) return !1;
      const {
        targetElementList: te
      } = Ml(ee, !1);
      return !(Me && function(ee, Pe) {
        let Ne, {
          safeText: Me,
          ariaLabel: qe
        } = Pe;
        if (!0 === ee) Ne = rt;
        else {
          if (!dN(ee)) return !1;
          if (ee.length > Ct) return UY.error(`[PostHog] content_ignorelist array cannot exceed ${Ct} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Ne = ee.map((ee => ee.toLowerCase()))
        }
        return Ne.some((ee => it(Me, ee) || it(qe, ee)))
      }(Me, function(ee, Pe) {
        for (const Ne of Pe)
          if (Ot(Ne)) return ct(Ne);
        for (const Ne of Pe) {
          try {
            if ("pointer" !== (null == OP ? void 0 : OP.getComputedStyle(Ne).getPropertyValue("cursor"))) break
          } catch (ee) {
            break
          }
          const Pe = ct(Ne);
          if (Pe.safeText || Pe.ariaLabel) return Pe
        }
        return ct(ee)
      }(ee, te)) || ot(te, Ne))
    }
    const Nl = ee => !ee || kt(ee, "html") || !Wt(ee),
      Ml = (ee, Pe) => {
        if (!OP || Nl(ee)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Ne = !1;
        const Me = [ee];
        let qe = ee;
        for (; qe.parentNode && !kt(qe, "body");) {
          if (Jt(qe.parentNode)) {
            Me.push(qe.parentNode.host), qe = qe.parentNode.host;
            continue
          }
          const ye = gt(qe);
          if (!ye) break;
          if (Pe || Et.indexOf(ye.tagName.toLowerCase()) > -1) Ne = !0;
          else try {
            const ee = OP.getComputedStyle(ye);
            ee && "pointer" === ee.getPropertyValue("cursor") && (Ne = !0)
          } catch (ee) {}
          Me.push(ye), qe = ye
        }
        return {
          parentIsUsefulElement: Ne,
          targetElementList: Me
        }
      };

    function ql(ee) {
      const Pe = new Set;
      let Ne = 0;
      for (let ye = ee; ye.parentNode && !kt(ye, "body"); ye = ye.parentNode) {
        if (Ne++ >= 1e3 || Pe.has(ye)) return !1;
        Pe.add(ye);
        const ee = At(ye);
        if (RN(ee, "ph-sensitive") || RN(ee, "ph-no-capture")) return !1
      }
      if (RN(At(ee), "ph-include")) return !0;
      const Me = ee.type || "";
      if (jN(Me)) switch (Me.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const qe = ee.name || ee.id || "";
      return !jN(qe) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(qe.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function yl(ee) {
      return !!(kt(ee, "input") && !["button", "checkbox", "submit", "reset"].includes(ee.type) || kt(ee, "select") || kt(ee, "textarea") || "true" === ee.getAttribute("contenteditable"))
    }
    const Yl = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      tl = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      ll = [16, 15, 14, 13],
      sl = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Ql = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      xl = /[0-9A-Za-z_]/;

    function Rl(ee) {
      let Pe = 0,
        Ne = !1;
      for (let Me = ee.length - 1; Me >= 0; Me--) {
        let qe = ee.charCodeAt(Me) - 48;
        Ne && (qe *= 2, qe > 9 && (qe -= 9)), Pe += qe, Ne = !Ne
      }
      return Pe % 10 == 0
    }

    function Ll(ee) {
      let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (WN(ee)) return !1;
      if (jN(ee)) {
        if (ee = LN(ee), Pe ? Yl.test((ee || "").replace(/[- ]/g, "")) : function(ee) {
            let Pe;
            for (tl.lastIndex = 0; Pe = tl.exec(ee);) {
              const ee = Pe[2];
              if (!ee) continue;
              const Ne = ee.replace(/[- ]/g, "");
              for (let Pe = 0; Ne.length > Pe; Pe++)
                for (const ee of ll) {
                  const Me = Pe + ee;
                  if (Ne.length >= Me) {
                    const ee = Ne.slice(Pe, Me);
                    if (Yl.test(ee) && Rl(ee)) return !0
                  }
                }
            }
            return !1
          }(ee)) return !1;
        if (Pe ? sl.test(ee) : function(ee) {
            let Pe;
            for (Ql.lastIndex = 0; Pe = Ql.exec(ee);) {
              const ee = Pe[1],
                Ne = Pe[3];
              if (!(ee && Ne && xl.test(ee) && xl.test(Ne))) return !0
            }
            return !1
          }(ee)) return !1
      }
      return !0
    }

    function ml(ee) {
      let Pe = Ut(ee);
      return Pe = `${Pe} ${hl(ee)}`.trim(), Ll(Pe) ? Pe : ""
    }

    function hl(ee) {
      let Pe = "";
      return ee && ee.childNodes && ee.childNodes.length && TY(ee.childNodes, (function(ee) {
        var Ne;
        if (ee && "span" === (null === (Ne = ee.tagName) || void 0 === Ne ? void 0 : Ne.toLowerCase())) try {
          const Ne = Ut(ee);
          Pe = `${Pe} ${Ne}`.trim(), ee.childNodes && ee.childNodes.length && (Pe = `${Pe} ${hl(ee)}`.trim())
        } catch (ee) {
          UY.error("[AutoCapture]", ee)
        }
      })), Pe
    }

    function ul(ee) {
      return ee.replace(/"|\\"/g, '\\"')
    }

    function Hl(ee) {
      const Pe = ee.attr__class;
      if (Pe) return dN(Pe) ? Pe : vt(Pe)
    }
    const Xl = wY("[Dead Clicks]"),
      dl = () => !0,
      Vl = ee => {
        var Pe;
        const Ne = !!(null === (Pe = ee.instance.persistence) || void 0 === Pe ? void 0 : Pe.get_property(oe)),
          Me = ee.instance.config.capture_dead_clicks;
        return JN(Me) ? Me : !!FN(Me) || Ne
      };
    var Fl = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ee, Pe, Ne) {
        this.instance = ee, this.isEnabled = Pe, this.onCapture = Ne, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ee) {
        if (!ee.ok) return;
        const Pe = ee.config;
        "captureDeadClicks" in Pe && (this.instance.persistence && this.instance.persistence.register({
          [oe]: Pe.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ee) {
        var Pe, Ne, Me;
        (null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.initDeadClicksAutocapture) ? ee(): null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Me = Ne.loadExternalDependency) || void 0 === Me || Me.call(Ne, this.instance, "dead-clicks-autocapture", (Pe => {
          Pe ? Xl.error("failed to load script", Pe) : ee()
        }))
      }
      _start() {
        var ee;
        if (bP) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ee = tN.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.initDeadClicksAutocapture)) {
            const ee = FN(this.instance.config.capture_dead_clicks) ? Xq({}, this.instance.config.capture_dead_clicks) : {};
            ee.__onCapture = this.onCapture, this.onCapture && (ee.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = tN.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ee), this._lazyLoadedDeadClicksAutocapture.start(bP), Xl.info("starting...")
          }
        } else Xl.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Xl.info("stopping..."))
      }
    };
    const Sl = wY("[SegmentIntegration]");

    function Zl(ee, Pe) {
      let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Me = ee.config.segment;
      if (!Me) return Pe();
      const {
        analytics: qe,
        filterProperties: ye
      } = (ee => VN(ee.register))(Ye = Me) ? {
        analytics: Ye
      } : Ye;
      var Ye;
      ! function(ee, Pe, Ne, Me) {
        const qe = Pe => {
            const qe = () => Pe.anonymousId() || Nt();
            ee.config.get_device_id = qe, Me && Pe.id() && (ee.register({
              distinct_id: Pe.id(),
              $device_id: qe()
            }), ee.persistence.set_property(XP, GP)), Ne(Me ? void 0 : Pe.anonymousId() || void 0)
          },
          ye = Pe.user();
        "then" in ye && VN(ye.then) ? ye.then(qe) : qe(ye)
      }(ee, qe, (Ne => {
        qe.register(function(ee, Pe) {
          let {
            filterProperties: Ne
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Sl.warn("This browser does not have Promise support, and can not use the segment integration");
          const Me = (Me, qe) => {
            if (!qe) return Me;
            const ye = !!Pe && Me.event.anonymousId === Pe && !Me.event.userId;
            ye || Me.event.userId || Me.event.anonymousId === ee.get_distinct_id() || (Sl.info("No userId set, resetting PostHog"), ee.reset()), ye || (Pe = void 0), Me.event.userId && Me.event.userId !== ee.get_distinct_id() && (Sl.info("UserId set, identifying with PostHog"), ee.identify(Me.event.userId));
            let Ye = ee.calculateEventProperties(qe, Me.event.properties);
            if (!WN(Ne)) {
              const ee = Me.event.properties || {},
                Pe = {};
              for (const Ne of Object.keys(Ye)) HN.call(ee, Ne) || (Pe[Ne] = Ye[Ne]);
              const qe = ((ee, Pe) => {
                const Ne = dN(ee) ? ee : [ee];
                let Me = Xq({}, Pe);
                for (const qe of Ne) try {
                  if (Me = qe(Me), WN(Me)) return null
                } catch (ee) {
                  return Sl.error("Error in Segment filterProperties:", ee), null
                }
                return Me
              })(Ne, Pe);
              if (WN(qe)) return Me;
              Ye = qe
            }
            return Me.event.properties = Object.assign({}, Ye, Me.event.properties), Me
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ee => Me(ee, ee.event.event),
            page: ee => Me(ee, CP),
            identify: ee => Me(ee, IP),
            screen: ee => Me(ee, "$screen")
          }
        }(ee, Ne, {
          filterProperties: ye
        })).then((() => {
          Pe()
        }), (ee => {
          Sl.error("Failed to register the Segment integration", ee), Pe()
        }))
      }), Ne)
    }
    const jl = "posthog-js";

    function Kl(ee) {
      let {
        organization: Pe,
        projectId: Ne,
        prefix: Me,
        severityAllowList: qe = ["error"],
        sendExceptionsToPostHog: ye = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Ye => {
        var te, le, se, Qe, xe;
        if ("*" !== qe && !qe.includes(Ye.level) || !ee.__loaded) return Ye;
        Ye.tags || (Ye.tags = {});
        const Re = ee.requestRouter.endpointFor("ui", `/project/${ee.config.token}/person/${ee.get_distinct_id()}`);
        Ye.tags["PostHog Person URL"] = Re, ee.sessionRecordingStarted() && (Ye.tags["PostHog Recording URL"] = ee.get_session_replay_url({
          withTimestamp: !0
        }));
        const Le = (null === (te = Ye.exception) || void 0 === te ? void 0 : te.values) || [],
          me = Le.map((ee => Xq(Xq({}, ee), {}, {
            stacktrace: ee.stacktrace ? Xq(Xq({}, ee.stacktrace), {}, {
              type: "raw",
              frames: (ee.stacktrace.frames || []).map((ee => Xq(Xq({}, ee), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          he = {
            $exception_message: (null === (le = Le[0]) || void 0 === le ? void 0 : le.value) || Ye.message,
            $exception_type: null === (se = Le[0]) || void 0 === se ? void 0 : se.type,
            $exception_level: Ye.level,
            $exception_list: me,
            $sentry_event_id: Ye.event_id,
            $sentry_exception: Ye.exception,
            $sentry_exception_message: (null === (Qe = Le[0]) || void 0 === Qe ? void 0 : Qe.value) || Ye.message,
            $sentry_exception_type: null === (xe = Le[0]) || void 0 === xe ? void 0 : xe.type,
            $sentry_tags: Ye.tags
          };
        var ue;
        return Pe && Ne && (he.$sentry_url = (Me || "https://sentry.io/organizations/") + Pe + "/issues/?project=" + Ne + "&query=" + Ye.event_id), ye && (null === (ue = ee.exceptions) || void 0 === ue || ue.sendExceptionEvent(he)), Ye
      }
    }
    var zl = class {
        constructor(ee, Pe, Ne, Me, qe, ye) {
          this.name = jl, this.setupOnce = function(Ye) {
            Ye(Kl(ee, {
              organization: Pe,
              projectId: Ne,
              prefix: Me,
              severityAllowList: qe,
              sendExceptionsToPostHog: null == ye || ye
            }))
          }
        }
      },
      Wl = class {
        constructor(ee) {
          this._onSessionIdChange = (ee, Pe, Ne) => {
            Ne && (Ne.noSessionId || Ne.activityTimeout || Ne.sessionPastMaximumLength || Ne.crossTabAdoption) && (UY.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ee,
              changeReason: Ne
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ee, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ee;
          this._unsubscribeSessionId = null === (ee = this._instance.sessionManager) || void 0 === ee ? void 0 : ee.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ee;
          null === (ee = this._unsubscribeSessionId) || void 0 === ee || ee.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ee, Pe) {
          var Ne;
          const Me = this._previousPageViewProperties(ee, Pe);
          return this._currentPageview = {
            pathname: null !== (Ne = null == OP ? void 0 : OP.location.pathname) && void 0 !== Ne ? Ne : "",
            pageViewId: Pe,
            timestamp: ee
          }, this._instance.scrollManager.resetContext(), Me
        }
        doPageLeave(ee) {
          var Pe;
          return this._previousPageViewProperties(ee, null === (Pe = this._currentPageview) || void 0 === Pe ? void 0 : Pe.pageViewId)
        }
        doEvent() {
          var ee;
          return {
            $pageview_id: null === (ee = this._currentPageview) || void 0 === ee ? void 0 : ee.pageViewId
          }
        }
        _previousPageViewProperties(ee, Pe) {
          const Ne = this._currentPageview;
          if (!Ne) return {
            $pageview_id: Pe
          };
          let Me = {
            $pageview_id: Pe,
            $prev_pageview_id: Ne.pageViewId
          };
          const qe = this._instance.scrollManager.getContext();
          if (qe && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ee,
              lastScrollY: Pe,
              maxScrollY: Ne,
              maxContentHeight: ye,
              lastContentY: Ye,
              maxContentY: te
            } = qe;
            if (!(ZN(ee) || ZN(Pe) || ZN(Ne) || ZN(ye) || ZN(Ye) || ZN(te))) {
              ee = Math.ceil(ee), Pe = Math.ceil(Pe), Ne = Math.ceil(Ne), ye = Math.ceil(ye), Ye = Math.ceil(Ye), te = Math.ceil(te);
              const qe = ee > 1 ? IN(Pe / ee, 0, 1, UY) : 1,
                le = ee > 1 ? IN(Ne / ee, 0, 1, UY) : 1,
                se = ye > 1 ? IN(Ye / ye, 0, 1, UY) : 1,
                Qe = ye > 1 ? IN(te / ye, 0, 1, UY) : 1;
              Me = oY(Me, {
                $prev_pageview_last_scroll: Pe,
                $prev_pageview_last_scroll_percentage: qe,
                $prev_pageview_max_scroll: Ne,
                $prev_pageview_max_scroll_percentage: le,
                $prev_pageview_last_content: Ye,
                $prev_pageview_last_content_percentage: se,
                $prev_pageview_max_content: te,
                $prev_pageview_max_content_percentage: Qe
              })
            }
          }
          return Ne.pathname && (Me.$prev_pageview_pathname = Ne.pathname), Ne.timestamp && (Me.$prev_pageview_duration = (ee.getTime() - Ne.timestamp.getTime()) / 1e3), Me
        }
      };
    const kl = ["flags", "surveys"],
      Dl = {
        [Se]: {
          exposure: "hidden"
        },
        [ze]: {
          exposure: "hidden"
        },
        [We]: {
          exposure: "hidden"
        },
        [pe]: {
          exposure: "hidden"
        },
        [De]: {
          exposure: "hidden"
        },
        [ve]: {
          exposure: "hidden"
        },
        [Ae]: {
          exposure: "event"
        },
        [ne]: {
          exposure: "hidden"
        },
        [Ge]: {
          exposure: "hidden"
        },
        [Ue]: {
          exposure: "event"
        },
        [we]: {
          exposure: "hidden"
        },
        [Ee]: {
          exposure: "event"
        },
        [Te]: {
          exposure: "event"
        },
        [oe]: {
          exposure: "event"
        },
        [ge]: {
          exposure: "hidden"
        },
        [re]: {
          exposure: "event"
        },
        [Be]: {
          exposure: "hidden"
        },
        [Ce]: {
          exposure: "hidden"
        },
        [ae]: {
          exposure: "hidden"
        },
        [be]: {
          exposure: "event"
        },
        [fe]: {
          exposure: "event",
          shouldSkipFromEventProperties: ee => zN(ee)
        },
        [eP]: {
          exposure: "event"
        },
        [PP]: {
          exposure: "event"
        },
        [NP]: {
          exposure: "event"
        },
        [MP]: {
          exposure: "event"
        },
        [qP]: {
          exposure: "hidden"
        },
        [Le]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [te]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ye]: {
          exposure: "hidden"
        },
        [le]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Xe]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [xe]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Re]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [de]: {
          exposure: "hidden"
        },
        [Ve]: {
          exposure: "hidden"
        },
        [he]: {
          exposure: "hidden"
        },
        [me]: {
          exposure: "hidden"
        },
        [YP]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [tP]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [lP]: {
          exposure: "event"
        },
        [sP]: {
          exposure: "hidden"
        },
        [QP]: {
          exposure: "hidden"
        },
        [xP]: {
          exposure: "hidden"
        },
        [RP]: {
          exposure: "hidden"
        },
        [LP]: {
          exposure: "hidden"
        },
        [mP]: {
          exposure: "event"
        },
        [hP]: {
          exposure: "event"
        },
        [uP]: {
          exposure: "event"
        },
        [HP]: {
          exposure: "event"
        },
        [ue]: {
          exposure: "hidden"
        },
        [He]: {
          exposure: "hidden"
        },
        [yP]: {
          exposure: "event"
        },
        [se]: {
          exposure: "hidden"
        },
        [Qe]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [XP]: {
          exposure: "hidden"
        },
        [dP]: {
          exposure: "hidden"
        },
        [VP]: {
          exposure: "hidden"
        },
        [FP]: {
          exposure: "hidden"
        },
        [SP]: {
          exposure: "hidden"
        },
        [ZP]: {
          exposure: "hidden"
        },
        [jP]: {
          exposure: "hidden"
        },
        [Ie]: {
          exposure: "event"
        },
        [ie]: {
          exposure: "event"
        },
        [Oe]: {
          exposure: "event"
        },
        [ce]: {
          exposure: "event"
        },
        [WP]: {
          exposure: "event"
        },
        [kP]: {
          exposure: "event"
        },
        [DP]: {
          exposure: "hidden"
        },
        [JP]: {
          exposure: "hidden"
        },
        [vP]: {
          exposure: "hidden"
        },
        [pP]: {
          exposure: "hidden"
        },
        [AP]: {
          exposure: "hidden"
        },
        [nP]: {
          exposure: "hidden"
        },
        [UP]: {
          exposure: "hidden"
        },
        [wP]: {
          exposure: "hidden"
        },
        [EP]: {
          exposure: "hidden"
        },
        [TP]: {
          exposure: "event"
        }
      },
      Jl = [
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
      vl = ee => {
        const Pe = Dl[ee];
        if (Pe) return Pe;
        for (const [Ne, Me] of Jl)
          if (0 === ee.indexOf(Ne)) return Me
      };

    function pl() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Me) {
        return
      }
    }
    const Al = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Me) {
          return !1
        }
      },
      nl = (ee, Pe) => ee >= Pe && Al(),
      Ul = (ee, Pe, Ne, Me) => {
        if (0 === ee) {
          if (Al()) {
            const ee = Pe + 1;
            return ee === Ne && Me(), ee
          }
          return Pe
        }
        return 0
      },
      wl = (ee, Pe) => {
        try {
          let Ne;
          return JSON.stringify(ee, ((ee, Pe) => {
            var Me;
            return UN(Pe) ? (null !== (Me = Ne) && void 0 !== Me || (Ne = new WeakMap), Ne.has(Pe) || Ne.set(Pe, BY(Pe)), Ne.get(Pe)) : "bigint" == typeof Pe ? Pe.toString() : Pe
          }), Pe)
        } catch (Pe) {
          return hN(ee)
        }
      },
      El = ee => {
        const Pe = null == bP ? void 0 : bP.createElement("a");
        return ZN(Pe) ? null : (Pe.href = ee, Pe)
      },
      Tl = function(ee, Pe) {
        const Ne = ((ee.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Me;
        for (let qe = 0; Ne.length > qe; qe++) {
          const ee = Ne[qe].split("=");
          if (ee[0] === Pe) {
            Me = ee;
            break
          }
        }
        if (!dN(Me) || 2 > Me.length) return "";
        {
          let ee = Me[1];
          try {
            ee = decodeURIComponent(ee)
          } catch (Pe) {
            UY.error("Skipping decoding for malformed query param: " + ee)
          }
          return ee.replace(/\+/g, " ")
        }
      },
      ol = function(ee, Pe, Ne) {
        if (!ee || !Pe || !Pe.length) return ee;
        const Me = ee.split("#"),
          qe = Me[1],
          ye = (Me[0] || "").split("?"),
          Ye = ye[1],
          te = ye[0],
          le = (Ye || "").split("&"),
          se = [];
        for (let xe = 0; le.length > xe; xe++) {
          const ee = le[xe].split("=");
          dN(ee) && (Pe.includes(ee[0]) ? se.push(ee[0] + "=" + Ne) : se.push(le[xe]))
        }
        let Qe = te;
        return null != Ye && (Qe += "?" + se.join("&")), null != qe && (Qe += "#" + qe), Qe
      },
      gl = function(ee, Pe) {
        const Ne = ee.match(new RegExp(Pe + "=([^&]*)"));
        return Ne ? Ne[1] : null
      },
      Gl = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      rl = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Gl],
      Bl = "<masked>",
      Cl = ["li_fat_id"];

    function fl(ee, Pe, Ne) {
      if (!bP) return {};
      const Me = Pe ? [...Gl, ...Ne || []] : [],
        qe = Il(ol(bP.URL, Me, Bl), ee),
        ye = function() {
          const ee = {};
          return TY(Cl, (function(Pe) {
            const Ne = OY(Pe);
            ee[Pe] = Ne || null
          })), ee
        }();
      return oY(ye, qe)
    }

    function Il(ee, Pe) {
      const Ne = rl.concat(Pe || []),
        Me = {};
      return TY(Ne, (function(Pe) {
        const Ne = Tl(ee, Pe);
        Me[Pe] = Ne || null
      })), Me
    }

    function il(ee) {
      const Pe = function(ee) {
          return ee ? 0 === ee.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ee.search("https?://(.*)bing.com") ? "bing" : 0 === ee.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ee.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ee),
        Ne = "yahoo" != Pe ? "q" : "p",
        Me = {};
      if (!zN(Pe)) {
        Me.$search_engine = Pe;
        const ee = bP ? Tl(bP.referrer, Ne) : "";
        ee.length && (Me.ph_keyword = ee)
      }
      return Me
    }

    function Ol() {
      return navigator.language || navigator.userLanguage
    }

    function cl() {
      const ee = Ol();
      return "string" == typeof ee ? ee.split("-")[0] : void 0
    }
    const al = "$direct";

    function bl() {
      return (null == bP ? void 0 : bP.referrer) || al
    }

    function es(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Me = ee ? [...Gl, ...Pe || []] : [],
        qe = Ne ? Qq(null == eN ? void 0 : eN.href) : null == eN ? void 0 : eN.href,
        ye = null == qe ? void 0 : qe.substring(0, 1e3);
      return {
        r: bl().substring(0, 1e3),
        u: ye ? ol(ye, Me, Bl) : void 0
      }
    }

    function Ps(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Ne;
      const {
        r: Me,
        u: qe
      } = ee, ye = Pe ? Qq(qe) : qe, Ye = {
        $referrer: Me,
        $referring_domain: null == Me ? void 0 : Me == al ? al : null === (Ne = El(Me)) || void 0 === Ne ? void 0 : Ne.host
      };
      if (ye) {
        Ye.$current_url = ye;
        const ee = El(ye);
        Ye.$host = null == ee ? void 0 : ee.host, Ye.$pathname = null == ee ? void 0 : ee.pathname;
        const Pe = Il(ye);
        oY(Ye, Pe)
      }
      if (Me) {
        const ee = il(Me);
        oY(Ye, ee)
      }
      return Ye
    }

    function Ns() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Me) {
        return
      }
    }
    const Ms = {
        flags: Qe,
        surveys: tP
      },
      qs = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      ys = ee => `${ee}_cookie_identity_change_pending`,
      Ys = ee => {
        let Pe = "",
          Ne = 0;
        for (const Me of ee) {
          const ee = encodeURIComponent(JSON.stringify(Me).slice(1, -1)).length;
          if (Ne + ee > 1e3) break;
          Pe += Me, Ne += ee
        }
        return Pe
      },
      ts = "main",
      ls = [Le, te, le, Xe, xe, Qe, Re, he],
      ss = ee => -1 !== ls.indexOf(ee),
      Qs = [De, ve],
      xs = ee => -1 !== Qs.indexOf(ee),
      Rs = (ee, Pe) => {
        try {
          return JSON.stringify(ee) === JSON.stringify(Pe)
        } catch (ye) {
          return ee === Pe
        }
      },
      Ls = ee => {
        if (!ee) return {};
        const Pe = JSON.parse(ee);
        return FN(Pe) ? Pe : {}
      },
      ms = (ee, Pe) => {
        TY(ee, ((Ne, Me) => {
          const qe = vl(Me);
          qe && "event" !== qe.exposure || {}.hasOwnProperty.call(Pe, Me) || delete ee[Me]
        }))
      };
    var hs = class {
      constructor(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ee.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ee, this._ownsSplitStorage = Ne, this.props = {}, this._campaign_params_url = void 0, this._name = (ee => {
            let Pe = "";
            return ee.token && (Pe = ee.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ee.persistence_name ? "ph_" + ee.persistence_name : "ph_" + Pe + "_posthog"
          })(ee), this._disabled = ee.disable_persistence || !!Pe, this.Kqe = this._buildStorage(ee), this._splitStorage = this._resolveSplitStorage(ee), this.load(Me), this._markLoadedCrossTabFeatureFlagChangesPending(), ee.debug && UY.info("Persistence loaded", ee.persistence, Xq({}, this.props)), this.update_config(ee, ee, Pe), this.save(), OP) {
          const ee = () => this.flush();
          IY(OP, "beforeunload", ee, {
            capture: !1
          }), IY(OP, "pagehide", ee, {
            capture: !1
          }), this._onStorage = ee => {
            if (this._splitStorageEligible && (!ee.storageArea || ee.storageArea === (null == OP ? void 0 : OP.localStorage)) && ee.key)
              if (ee.key !== this._name) {
                if (this._splitStorage) {
                  const Pe = kl.find((Pe => ee.key === this._groupEntryName(Pe)));
                  Pe && this._syncCrossTabFeatureFlagProperties(ee.key, Pe)
                }
              } else this._syncCrossTabFeatureFlagProperties(ee.key, ts)
          }, IY(OP, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ee) {
        Object.entries(ee).forEach((ee => {
          let [Pe, Ne] = ee;
          const Me = this._pendingCrossTabFeatureFlagChanges.get(Pe);
          if (!ss(Pe) || !0 === Me) return;
          if (!0 === Ne) return void this._setCrossTabFeatureFlagChangesPending(Pe, !0);
          const qe = new Set(Me || []);
          Ne.forEach((ee => qe.add(ee))), qe.size && this._setCrossTabFeatureFlagChangesPending(Pe, qe)
        }))
      }
      onCrossTabFeatureFlagChange(ee) {
        return this._crossTabFeatureFlagHandlers.add(ee), () => this._crossTabFeatureFlagHandlers.delete(ee)
      }
      destroy() {
        this._onStorage && OP && (OP.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ee, Pe) {
        let Ne, Me, qe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Me = st._get(ee), zN(Me)) {
            const ee = this._slotWriteState(Pe);
            return ee.storageValue = null, Pe !== ts && (ee.persisted = !1), !1
          }
          Ne = Ls(Me)
        } catch (ee) {
          return !1
        }
        const ye = Pe === ts ? Ne : st._parse(this._name);
        if (ye && this._hasCrossTabFeatureFlagIdentityMismatch(ye)) return !1;
        const Ye = this._mergeCrossTabFeatureFlagProperties(Ne, Pe, qe);
        return Pe === ts && this._splitStorage && !Rs(this._partitionProps().main, Ne) || this._rememberCrossTabStorageFingerprint(Ne, Pe, !0, Me), Ye
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ee) {
        const Pe = this.props[Ze],
          Ne = ee[Ze];
        return !ZN(Pe) && !ZN(Ne) && Pe !== Ne
      }
      _rememberCrossTabStorageFingerprint(ee, Pe, Ne, Me) {
        const qe = this._slotWriteState(Pe);
        qe.storageValue = Me, Pe !== ts && (qe.persisted = Ne);
        try {
          qe.fingerprint = this._entryFingerprint(ee, Pe)
        } catch (ee) {
          qe.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ee, Pe, Ne) {
        let Me = !1;
        return ls.forEach((Ne => {
          var qe;
          const ye = null === (qe = vl(Ne)) || void 0 === qe ? void 0 : qe.storageGroup;
          if (Pe === ts && this._splitStorage && ye || Pe !== ts && ye !== Pe) return;
          const Ye = Ne in ee,
            te = this._mergePendingCrossTabFeatureFlagChanges(Ne, Ye ? ee[Ne] : void 0),
            le = this._pendingCrossTabFeatureFlagChanges.has(Ne) ? Ne in this.props : Ye;
          le === Ne in this.props && Rs(te, this.props[Ne]) || (le ? this._setProp(Ne, te, !1) : this._deleteProp(Ne, !1), Me = !0)
        })), Me && Ne && this._crossTabFeatureFlagHandlers.forEach((ee => ee())), Me
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ee = st._get(this._name),
            Pe = this._slotWriteState(ts);
          let Ne, Me = !1,
            qe = !1;
          if (ee !== Pe.storageValue)
            if (zN(ee)) Pe.storageValue = null;
            else {
              if (Ne = Ls(ee), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Ne), this._crossTabFeatureFlagIdentityMismatch) return !1;
              qe = this._mergeCrossTabFeatureFlagProperties(Ne, ts, !1), !this._splitStorage || Rs(this._partitionProps().main, Ne) ? this._rememberCrossTabStorageFingerprint(Ne, ts, !0, ee) : Pe.storageValue = ee, Me = !0
            } return this._splitStorage && kl.forEach((ee => {
            const Pe = st._get(this._groupEntryName(ee)),
              ye = this._slotWriteState(ee),
              Ye = Ne || {},
              te = Me && ls.some((Pe => {
                var Ne;
                return (null === (Ne = vl(Pe)) || void 0 === Ne ? void 0 : Ne.storageGroup) === ee && Pe in Ye
              }));
            if (Pe === ye.storageValue && !te) return;
            if (zN(Pe)) return ye.storageValue = null, ye.persisted = !1, void(te && (qe = this._mergeCrossTabFeatureFlagProperties(Ye, ee, !1) || qe));
            const le = Ls(Pe);
            qe = this._mergeCrossTabFeatureFlagProperties(le, ee, !1) || qe, this._rememberCrossTabStorageFingerprint(le, ee, !0, Pe)
          })), qe
        } catch (Me) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ee, Pe) {
        this._pendingCrossTabFeatureFlagChanges.set(ee, Pe);
        const Ne = vl(ee);
        (null == Ne ? void 0 : Ne.volatile) || (this._slotWriteState((this._splitStorage ? null == Ne ? void 0 : Ne.storageGroup : void 0) || ts).fingerprint = void 0, this._markGroupDirty(ee))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ls.forEach((ee => this._pendingCrossTabFeatureFlagChanges.set(ee, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ee = st._get(this._name),
            Pe = Ls(ee);
          this._slotWriteState(ts).storageValue = ee, ls.forEach((ee => {
            var Ne;
            const Me = this._splitStorage ? null === (Ne = vl(ee)) || void 0 === Ne ? void 0 : Ne.storageGroup : void 0,
              qe = Me ? st._get(this._groupEntryName(Me)) : null;
            if (Me) {
              const ee = this._slotWriteState(Me);
              ee.storageValue = qe, ee.persisted = !zN(qe)
            }
            const ye = Me && !zN(qe) ? Ls(qe) : Pe;
            ee in this.props ? this._markPendingCrossTabFeatureFlagChanges(ee, ye[ee], this.props[ee]) : ee in ye && this._setCrossTabFeatureFlagChangesPending(ee, !0)
          }))
        } catch (Me) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ee, Pe) {
        const Ne = this._pendingCrossTabFeatureFlagChanges.get(ee);
        if (!Ne) return Pe;
        if (!0 === Ne) return this.props[ee];
        if ("$active_feature_flags" === ee) {
          const Me = new Set(dN(Pe) ? Pe : []),
            qe = new Set(dN(this.props[ee]) ? this.props[ee] : []);
          return Ne.forEach((ee => qe.has(ee) ? Me.add(ee) : Me.delete(ee))), Array.from(Me)
        }
        const Me = FN(Pe) ? Xq({}, Pe) : {},
          qe = FN(this.props[ee]) ? this.props[ee] : {};
        return Ne.forEach((ee => {
          ee in qe ? Me[ee] = qe[ee] : delete Me[ee]
        })), Me
      }
      _markPendingCrossTabFeatureFlagChanges(ee, Pe, Ne) {
        if (!ss(ee)) return;
        const Me = this._pendingCrossTabFeatureFlagChanges.get(ee);
        if (!0 === Me) return;
        let qe = Pe;
        if (this._splitStorageEligible) try {
          var ye;
          const Pe = this._splitStorage ? null === (ye = vl(ee)) || void 0 === ye ? void 0 : ye.storageGroup : void 0,
            Ne = Pe ? this._groupEntryName(Pe) : this._name;
          qe = Ls(st._get(Ne))[ee]
        } catch (ee) {}
        const Ye = new Set(Me || []);
        if ("$active_feature_flags" === ee) {
          if (!ZN(Pe) && !dN(Pe) || !ZN(qe) && !dN(qe) || !dN(Ne)) return void this._setCrossTabFeatureFlagChangesPending(ee, !0);
          const Me = new Set(Pe || []),
            ye = new Set(qe || []),
            te = new Set(Ne);
          new Set([...Me, ...te]).forEach((ee => {
            Me.has(ee) !== te.has(ee) && Ye.add(ee)
          })), Ye.forEach((ee => {
            ye.has(ee) === te.has(ee) && Ye.delete(ee)
          }))
        } else {
          if (!FN(Ne)) return void(Rs(qe, Ne) ? this._pendingCrossTabFeatureFlagChanges.delete(ee) : this._setCrossTabFeatureFlagChangesPending(ee, !0));
          {
            if (!ZN(Pe) && !FN(Pe) || ZN(Pe) && SN(Ne) && ZN(qe)) return void this._setCrossTabFeatureFlagChangesPending(ee, !0);
            const Me = FN(Pe) ? Pe : {},
              ye = FN(qe) ? qe : {};
            new Set([...Object.keys(Me), ...Object.keys(Ne)]).forEach((ee => {
              ee in Me == ee in Ne && Rs(Me[ee], Ne[ee]) || Ye.add(ee)
            })), Ye.forEach((ee => {
              ee in ye == ee in Ne && Rs(ye[ee], Ne[ee]) && Ye.delete(ee)
            }))
          }
        }
        Ye.size ? this._setCrossTabFeatureFlagChangesPending(ee, Ye) : this._pendingCrossTabFeatureFlagChanges.delete(ee)
      }
      _saveDebounceMs() {
        var ee;
        const Pe = null === (ee = this._config) || void 0 === ee ? void 0 : ee.persistence_save_debounce_ms;
        return kN(Pe) && Pe > 0 ? Pe : 0
      }
      _rememberCurrentCookieProperties(ee) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ee) try {
            const Pe = ht(ee, this._config.cookie_persisted_properties || []),
              Ne = Ht(Pe, this._config.cookie_persisted_properties || []),
              Me = JSON.stringify(Pe) + "|" + JSON.stringify(Ne),
              qe = tt._get(this._name) || void 0;
            qe && dt(this._name, qe) === Me && (this._lastSeenCookiePropertiesFingerprint = Me, this._lastSeenMainCookieValue = qe)
          } catch (ee) {} else try {
            const ee = tt._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ee ? dt(this._name, ee) : void 0, this._lastSeenMainCookieValue = ee
          } catch (ee) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ee) {
        let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Ne || this._cookieSyncSuppressed || !ee.cookieWinsOnConflict || "localstorage+cookie" !== ee.persistence.toLowerCase()) return !1;
        try {
          Pe = tt._get(this._name) || void 0
        } catch (ee) {}
        if (!Pe || Pe === this._lastSeenMainCookieValue) return !1;
        const Me = dt(this._name, Pe);
        let qe;
        try {
          qe = mt(JSON.parse(Pe))
        } catch (ee) {
          return !1
        }
        if ((tt._get(this._name) || void 0) !== Pe) return !1;
        this._lastSeenCookiePropertiesFingerprint = Me, this._lastSeenMainCookieValue = Pe;
        const ye = Xt(this._name, Pe),
          Ye = [...xt, ...ye.properties],
          Re = {};
        if (Object.keys(qe).forEach((ee => {
            const Pe = qe[ee];
            (ZN(Pe) || zN(Pe) || "" === Pe || "$user_state" === ee && "anonymous" !== Pe && "identified" !== Pe) && (Re[ee] = !0, delete qe[ee])
          })), SN(qe)) return !1;
        const He = "distinct_id" in qe || "anonymous" === qe.$user_state || "identified" === qe.$user_state,
          de = this.props,
          Ve = de[Ze],
          Fe = de[XP],
          Se = oY({}, de);
        [...xt, ...ee.cookie_persisted_properties || []].forEach((ee => {
          if (-1 !== Ye.indexOf(ee) && !(ee in qe) && !Re[ee] && (He || "distinct_id" !== ee && "$user_state" !== ee)) {
            const Pe = Se[ee];
            (ye.isValid || -1 === xt.indexOf(ee) || !1 !== Pe && 0 !== Pe) && delete Se[ee]
          }
        })), this.props = oY(Se, qe), ls.forEach((ee => {
          const Pe = ee in this.props;
          ee in de === Pe && Rs(de[ee], this.props[ee]) || (Pe ? this._markPendingCrossTabFeatureFlagChanges(ee, de[ee], this.props[ee]) : this._setCrossTabFeatureFlagChangesPending(ee, !0))
        })), !He || "$user_state" in qe || "$user_state" in this.props || this._setProp(XP, gP);
        const je = this.props[Ze],
          Ke = this.props[XP];
        return !He || je === Ve && Ke === Fe || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Zt._set(ys(this._name), !0), this._deleteProp(he), this._deleteProp(te), this._deleteProp(Le), this._deleteProp(le), this._deleteProp(Xe), this._deleteProp(xe), this._deleteProp(Qe), this._deleteProp(se), this._deleteProp(ue), "anonymous" !== Ke || "identified" !== Fe && "anonymous" !== qe.$user_state && (ZN(Ve) || je === Ve) || (ms(this.props, qe), this._deleteProp(me)), "identified" === Ke ? this.props.$user_id = je : delete this.props.$user_id, this._deleteProp(ze)), !0
      }
      consumeCookieIdentityChange() {
        const ee = ys(this._name),
          Pe = this._cookieIdentityChangePending || !!Zt._get(ee);
        return this._cookieIdentityChangePending = !1, Pe && Zt._remove(ee), Pe
      }
      _beginCookieSyncSuppression() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ee || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (ZN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[ts], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ee ? this._publishSuppressedCookieSnapshot() : ZN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ee) {
        -1 === qs.indexOf(ee.persistence.toLowerCase()) && (UY.critical("Unknown persistence type " + ee.persistence + "; falling back to localStorage+cookie"), ee.persistence = "localStorage+cookie");
        const Pe = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Me = [...xt, ...ee];
          return Xq(Xq({}, st), {}, {
            _parse(ee) {
              try {
                let ye, Ye = {};
                try {
                  ye = tt._get(ee) || void 0, Ye = ye ? mt(JSON.parse(ye)) : {}
                } catch (ee) {}
                const te = JSON.parse(st._get(ee) || "{}");
                let le;
                if (Pe) {
                  const Pe = Xt(ee, ye),
                    Ne = [...xt, ...Pe.properties],
                    se = {};
                  Object.keys(Ye).forEach((ee => {
                    const Pe = Ye[ee];
                    zN(Pe) || "" === Pe || "$user_state" === ee && "anonymous" !== Pe && "identified" !== Pe || (se[ee] = Pe)
                  }));
                  const Qe = "distinct_id" in se || "anonymous" === se.$user_state || "identified" === se.$user_state;
                  if (Object.keys(se).length > 0) {
                    var qe;
                    const ee = te[Ze],
                      ye = null !== (qe = te.$user_state) && void 0 !== qe ? qe : gP;
                    Me.forEach((ee => {
                      if (-1 !== Ne.indexOf(ee) && !(ee in Ye) && (Qe || "distinct_id" !== ee && "$user_state" !== ee)) {
                        const Ne = te[ee];
                        (Pe.isValid || -1 === xt.indexOf(ee) || !1 !== Ne && 0 !== Ne) && delete te[ee]
                      }
                    })), !Qe || "$user_state" in Ye || "$user_state" in te || (te[XP] = gP), !Qe || ("distinct_id" in se ? se[Ze] : te[Ze]) === ee && ("$user_state" in se ? se[XP] : te[XP]) === ye || (Qt.forEach((ee => delete te[ee])), "identified" === se.$user_state && "distinct_id" in se ? te.$user_id = se[Ze] : delete te.$user_id, "identified" !== se.$user_state && (delete te[yP], delete te[me]), delete te.__alias)
                  }
                  le = oY(te, se)
                } else le = oY(Ye, te);
                return Ne() || st._set(ee, le), le
              } catch (ee) {}
              return null
            },
            _set(Ne, Me, qe, ye, Ye, te) {
              const le = st._set(Ne, Me, void 0, void 0, te);
              try {
                const se = ht(Me, ee);
                if (Object.keys(se).length) {
                  if (Pe) {
                    const Pe = Rt(Ne),
                      Qe = Ht(se, ee);
                    if (tt._set(Pe, Qe, qe, ye, Ye, te), tt._get(Pe) !== JSON.stringify(Qe)) {
                      tt._remove(Pe, ye);
                      const ee = ht(Me);
                      return tt._set(Ne, ee, qe, ye, Ye, te), le
                    }
                  }
                  tt._set(Ne, se, qe, ye, Ye, te)
                }
              } catch (ee) {
                st._error(ee)
              }
              return le
            },
            _remove(ee, Pe) {
              try {
                null == OP || OP.localStorage.removeItem(ee), tt._remove(ee, Pe), tt._remove(Rt(ee), Pe)
              } catch (ee) {
                st._error(ee)
              }
            }
          })
        }(ee.cookie_persisted_properties || [], ee.cookieWinsOnConflict, (() => !!this._disabled));
        let Ne, Me = !1,
          qe = !1;
        const ye = ee.persistence.toLowerCase();
        return "localstorage" === ye && st._is_supported() ? (Ne = st, qe = !0) : "localstorage+cookie" === ye && Pe._is_supported() ? (Ne = Pe, qe = !0, Me = !0) : "sessionstorage" === ye && Zt._is_supported() ? Ne = Zt : "memory" === ye ? Ne = Ft : "cookie" === ye && tt._is_supported() ? (Ne = tt, Me = !0) : Pe._is_supported() ? (Ne = Pe, qe = !0, Me = !0) : tt._is_supported() ? (Ne = tt, Me = !0) : Ne = Ft, this._splitStorageEligible = qe, this._storesIdentityInCookie = Me, Ne
      }
      _groupEntryName(ee) {
        return `${this._name}__${ee}`
      }
      _resolveSplitStorage(ee) {
        return this._splitStorageEligible && !!ee.split_storage
      }
      properties() {
        const ee = {};
        return TY(this.props, ((Pe, Ne) => {
          const Me = vl(Ne);
          if (!Me || "event" === Me.exposure) {
            var qe;
            if (null == Me || null === (qe = Me.shouldSkipFromEventProperties) || void 0 === qe ? void 0 : qe.call(Me, Pe)) return;
            ee[Ne] = Pe
          }
        })), ee
      }
      load() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ee) return;
        const Pe = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Ne = Pe ? st._parse(this._name) : null;
        let Me = {};
        if (Pe) try {
          Me = mt(tt._parse(this._name)), TY(Me, ((ee, Pe) => {
            (ZN(ee) || zN(ee) || "" === ee) && delete Me[Pe]
          }))
        } catch (ee) {}
        const qe = this.Kqe._parse(this._name);
        if (qe && (this.props = oY({}, qe)), this._splitStorage && this._loadGroupEntries(), Pe && qe) {
          var ye, Ye;
          const ee = null == Ne ? void 0 : Ne[Ze],
            Pe = null !== (ye = null == Ne ? void 0 : Ne.$user_state) && void 0 !== ye ? ye : gP,
            te = qe[Ze],
            le = null !== (Ye = qe.$user_state) && void 0 !== Ye ? Ye : gP;
          if (te !== ee || le !== Pe) {
            this._cookieIdentityChangePending = !0, this._disabled || Zt._set(ys(this._name), !0);
            const Ne = oY({}, this.props);
            Qt.forEach((ee => delete Ne[ee])), "anonymous" !== le || "identified" !== Pe && "anonymous" !== Me.$user_state && (ZN(ee) || te === ee) || (ms(Ne, Me), delete Ne[me]), this.props = Ne;
            const qe = new Set;
            Qt.forEach((ee => {
              var Pe;
              const Ne = null === (Pe = vl(ee)) || void 0 === Pe ? void 0 : Pe.storageGroup;
              Ne && qe.add(Ne)
            })), qe.forEach((ee => {
              if (this._disabled) return;
              const Pe = {};
              TY(this.props, ((Ne, Me) => {
                var qe;
                (null === (qe = vl(Me)) || void 0 === qe ? void 0 : qe.storageGroup) === ee && (Pe[Me] = Ne)
              })), SN(Pe) ? (st._remove(this._groupEntryName(ee)), this._slotState[ee] = {}) : st._set(this._groupEntryName(ee), Pe) && (this._slotState[ee] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Pe, ee)
              })
            }))
          }
        }
        Zt._get(ys(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ee of kl) {
          const Pe = st._parse(this._groupEntryName(ee));
          if (Pe && !SN(Pe)) {
            const Ne = this._slotWriteState(ee);
            Ne.persisted = !0, this._mainCarriesGroupKey(ee) || (Ne.fingerprint = this._entryFingerprint(Pe, ee)), this._groupEntryIsStale(ee, Pe) || oY(this.props, Pe)
          }
        }
      }
      _mainCarriesGroupKey(ee) {
        return Object.keys(this.props).some((Pe => {
          var Ne;
          return (null === (Ne = vl(Pe)) || void 0 === Ne ? void 0 : Ne.storageGroup) === ee
        }))
      }
      _groupEntryIsStale(ee, Pe) {
        const Ne = Ms[ee];
        if (!Ne) return !1;
        const Me = Pe[Ne],
          qe = this.props[Ne];
        return kN(Me) && kN(qe) && qe > Me
      }
      refreshKey(ee) {
        var Pe;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ee)) return;
        const Ne = this._splitStorage ? null === (Pe = vl(ee)) || void 0 === Pe ? void 0 : Pe.storageGroup : void 0,
          Me = Ne ? st._parse(this._groupEntryName(Ne)) : this.Kqe._parse(this._name);
        if (Me && ee in Me) this._setProp(ee, Me[ee], !1);
        else {
          if (Ne) {
            const Pe = this.Kqe._parse(this._name);
            if (Pe && ee in Pe) return void this._setProp(ee, Pe[ee], !1)
          }
          this._deleteProp(ee, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ee = this._saveDebounceMs();
        ee > 0 ? ZN(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ee)) : this._writeNow()
      }
      flush() {
        ZN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ee) return;
        ee || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Qs.forEach((ee => this.refreshKey(ee))));
        const Pe = !ee && !this._storageMigrationInProgress;
        Pe || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Ne = !!Pe && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && UY.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Ne && this._crossTabFeatureFlagHandlers.forEach((ee => ee())));
        const Me = this._writeEntry(this.Kqe, this._name, this.props, ts);
        "written" === Me && this._rememberCurrentCookieProperties(this.props), "failed" !== Me && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Ne && this._crossTabFeatureFlagHandlers.forEach((ee => ee()))
      }
      _writeNowSplit() {
        const {
          main: ee,
          groups: Pe
        } = this._partitionProps(), Ne = this._writeEntry(this.Kqe, this._name, ee, ts);
        "written" === Ne && this._rememberCurrentCookieProperties(ee), "failed" !== Ne && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ls.forEach((ee => {
          var Pe;
          (null === (Pe = vl(ee)) || void 0 === Pe ? void 0 : Pe.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ee)
        })));
        for (const qe of kl) {
          var Me;
          const ee = Pe[qe];
          if (SN(ee) && !(null === (Me = this._slotState[qe]) || void 0 === Me ? void 0 : Me.persisted)) {
            ls.forEach((ee => {
              var Pe;
              (null === (Pe = vl(ee)) || void 0 === Pe ? void 0 : Pe.storageGroup) === qe && this._pendingCrossTabFeatureFlagChanges.delete(ee)
            }));
            continue
          }
          const Ne = this._writeEntry(st, this._groupEntryName(qe), ee, qe);
          "failed" !== Ne && ls.forEach((ee => {
            const Pe = vl(ee);
            (null == Pe ? void 0 : Pe.storageGroup) !== qe || "written" !== Ne && Pe.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ee)
          }))
        }
      }
      _partitionProps() {
        const ee = {},
          Pe = {
            flags: {},
            surveys: {}
          };
        return TY(this.props, ((Ne, Me) => {
          var qe;
          const ye = null === (qe = vl(Me)) || void 0 === qe ? void 0 : qe.storageGroup;
          ye ? Pe[ye][Me] = Ne : ee[Me] = Ne
        })), {
          main: ee,
          groups: Pe
        }
      }
      _entryFingerprint(ee, Pe) {
        if (Pe === ts) return JSON.stringify(ee) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Ne = {};
        return TY(ee, ((ee, Pe) => {
          var Me;
          Ne[Pe] = (null === (Me = vl(Pe)) || void 0 === Me ? void 0 : Me.volatile) ? "__volatile__" : ee
        })), JSON.stringify(Ne)
      }
      _writeEntry(ee, Pe, Ne, Me) {
        const qe = this._slotWriteState(Me);
        if (Me !== ts && !qe.rD && !ZN(qe.fingerprint)) return "skipped";
        let ye;
        try {
          if (ye = this._entryFingerprint(Ne, Me), ye === qe.fingerprint) return qe.rD = !1, "skipped"
        } catch (ee) {
          ye = void 0
        }
        return ee._set(Pe, Ne, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (qe.rD = !1, Me !== ts && (qe.persisted = !0), ZN(ye) || (qe.fingerprint = ye), this._splitStorageEligible && (qe.storageValue = st._get(Pe)), "written") : (this._config.debug && UY.warn(`failed to persist storage entry "${Pe}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ee = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), ZN(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Kqe._remove(this._name, !1), this.Kqe._remove(this._name, !0), !ee && this._ownsSplitStorage)
          for (const Pe of kl) st._remove(this._groupEntryName(Pe));
        ee ? delete this._slotState[ts] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ee, Pe, Ne) {
        if (FN(ee)) {
          this.syncCookieProperties(), ZN(Pe) && (Pe = "None"), this._expire_days = ZN(Ne) ? this._default_expiry : Ne;
          let Me = !1;
          if (TY(ee, ((ee, Ne) => {
              this.props.hasOwnProperty(Ne) && this.props[Ne] !== Pe || (this._setProp(Ne, ee), Me = !0)
            })), Me) return this.save(), !0
        }
        return !1
      }
      register(ee, Pe) {
        if (FN(ee)) {
          this.syncCookieProperties(), this._expire_days = ZN(Pe) ? this._default_expiry : Pe;
          let Ne = !1;
          if (TY(ee, ((Pe, Me) => {
              ee.hasOwnProperty(Me) && (this.props[Me] !== Pe || FN(Pe) || dN(Pe)) && (this._setProp(Me, Pe), Ne = !0)
            })), Ne) return this.save(), !0
        }
        return !1
      }
      unregister(ee) {
        this.syncCookieProperties();
        const Pe = "string" == typeof ee ? [ee] : ee;
        let Ne = !1;
        for (const Me of Pe) Me in this.props && (this._deleteProp(Me), Ne = !0);
        Ne && this.save()
      }
      update_campaign_params() {
        const ee = null == bP ? void 0 : bP.URL;
        if (ee === this._campaign_params_url) return;
        const Pe = fl(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Ne = !SN(rY(Pe));
        return Ne && this.register(Pe), this._campaign_params_url = ee, Ne ? Pe : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ee = null == bP ? void 0 : bP.referrer;
          return ee ? il(ee) : {}
        }())
      }
      update_referrer_info() {
        var ee;
        this.register_once({
          $referrer: bl(),
          $referring_domain: (null == bP ? void 0 : bP.referrer) && (null === (ee = El(bP.referrer)) || void 0 === ee ? void 0 : ee.host) || al
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ee = es(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [ZP]: this._storesIdentityInCookie ? {
            r: Ys(ee.r),
            u: ee.u ? Ys(ee.u) : void 0
          } : ee
        }, void 0)
      }
      get_initial_props() {
        const ee = {};
        TY([SP, FP], (Pe => {
          const Ne = this.props[Pe];
          Ne && TY(Ne, (function(Pe, Ne) {
            ee["$initial_" + mN(Ne)] = Pe
          }))
        }));
        const Pe = this.props[ZP];
        if (Pe) {
          const Ne = function(ee) {
            const Pe = Ps(ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Ne = {};
            return TY(Pe, (function(ee, Pe) {
              Ne[`$initial_${mN(Pe)}`] = ee
            })), Ne
          }(Pe, this._config.disable_capture_url_hashes);
          oY(ee, Ne)
        }
        return ee
      }
      safe_merge(ee) {
        return TY(this.props, (function(Pe, Ne) {
          Ne in ee || (ee[Ne] = Pe)
        })), ee
      }
      update_config(ee, Pe, Ne) {
        const Me = ee.persistence !== Pe.persistence,
          qe = !((ee, Pe) => {
            if (ee.length !== Pe.length) return !1;
            const Ne = [...ee].sort(),
              Me = [...Pe].sort();
            return Ne.every(((ee, Pe) => ee === Me[Pe]))
          })(ee.cookie_persisted_properties || [], Pe.cookie_persisted_properties || []),
          ye = Me || qe,
          Ye = ee.cookieWinsOnConflict !== Pe.cookieWinsOnConflict,
          te = ee.disable_persistence || !!Ne,
          le = !!this._disabled && !te;
        te || this._syncCookieProperties(Pe, le), this._config = ee, !te && (Me || qe || Ye) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Xq(Xq({}, ee), {}, {
          cookie_persisted_properties: Pe.cookie_persisted_properties
        }), le));
        const se = ye || Ye ? this._buildStorage(ee) : this.Kqe;
        this._truncateExistingPersonInfoForCookie();
        const Qe = this._resolveSplitStorage(ee),
          xe = ye || Qe !== this._splitStorage,
          Re = !te && (xe || ee.cross_subdomain_cookie !== this._cross_subdomain || ee.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(le);
        this._storageMigrationInProgress = xe;
        try {
          if (this._default_expiry = this._expire_days = ee.cookie_expiration, this.set_disabled(te), this.set_cross_subdomain(ee.cross_subdomain_cookie), this.set_secure(ee.secure_cookie), xe) {
            const ee = this.props;
            this.clear(), this.Kqe = se, this._splitStorage = Qe, this.props = ee, this.save()
          } else Ye && (this.Kqe = se, te || (delete this._slotState[ts], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Re && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ee = this.props[ZP];
        if (!this._storesIdentityInCookie || !FN(ee) || "string" != typeof ee.r) return;
        const Pe = Ys(ee.r),
          Ne = "string" == typeof ee.u ? Ys(ee.u) : ee.u;
        Pe === ee.r && Ne === ee.u || this._setProp(ZP, Xq(Xq({}, ee), {}, {
          r: Pe,
          u: Ne
        }))
      }
      set_disabled(ee) {
        this._disabled = ee, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ee) {
        ee !== this._cross_subdomain && (this._cross_subdomain = ee, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ee) {
        ee !== this._secure && (this._secure = ee, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ee, Pe) {
        const Ne = this.props.__timers || {};
        Ne[ee] = Pe, this._setProp(pe, Ne), this.save()
      }
      remove_event_timer(ee) {
        const Pe = this.props.__timers || {},
          Ne = Pe[ee];
        return ZN(Ne) || (delete Pe[ee], this._setProp(pe, Pe), this.save()), Ne
      }
      get_property(ee) {
        return this.props[ee]
      }
      set_property(ee, Pe) {
        this._setProp(ee, Pe), this.save()
      }
      _setProp(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Me;
        const qe = this.props[ee];
        this.props[ee] = Pe, Ne && ("distinct_id" !== ee && "$user_state" !== ee || qe === Pe || (this._localIdentityChangePending = !0), xs(ee) && !Rs(qe, Pe) && this._metaIdentifierChangePending.add(ee), this._markPendingCrossTabFeatureFlagChanges(ee, qe, Pe), (null === (Me = vl(ee)) || void 0 === Me ? void 0 : Me.volatile) || this._markGroupDirty(ee))
      }
      _deleteProp(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ee], Pe && (ss(ee) && this._setCrossTabFeatureFlagChangesPending(ee, !0), xs(ee) && this._metaIdentifierChangePending.add(ee), this._markGroupDirty(ee))
      }
      _markGroupDirty(ee) {
        var Pe;
        const Ne = null === (Pe = vl(ee)) || void 0 === Pe ? void 0 : Pe.storageGroup;
        Ne && (this._slotWriteState(Ne).rD = !0)
      }
      _slotWriteState(ee) {
        return this._slotState[ee] || (this._slotState[ee] = {})
      }
    };
    const us = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Hs = "events",
      Xs = "cancelEvents",
      ds = "popover",
      Vs = "api",
      Fs = "widget",
      Ss = "survey shown",
      Zs = "survey dismissed",
      Ks = "survey sent",
      zs = "$survey_id",
      Ws = "$survey_iteration",
      ks = "$survey_last_seen_date",
      Ds = "popover",
      vs = "inline";

    function ps(ee) {
      let Pe = !0;
      return {
        dispose() {
          if (Pe) {
            Pe = !1;
            const Ne = ee();
            Ne && VN(Ne.then) && Ne.then(void 0, (() => {}))
          }
        }
      }
    }
    const As = "product tour shown",
      ns = "$product_tour_last_seen_date",
      Us = "$product_tour_type",
      ws = wY("[RateLimiter]");
    var Es = class {
      constructor(ee) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ee => {
          const Pe = ee.text;
          if (Pe && Pe.length) try {
            (JSON.parse(Pe).quota_limited || []).forEach((ee => {
              ws.info(`${ee||"events"} is quota limited.`), this.serverLimits[ee] = (new Date).getTime() + 6e4
            }))
          } catch (ee) {
            return void ws.warn(`could not rate limit - continuing. Error: "${null==ee?void 0:ee.message}"`, {
              text: Pe
            })
          }
        }, this.instance = ee, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ee;
        return (null === (ee = this.instance.config.rate_limiting) || void 0 === ee ? void 0 : ee.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ee;
        return Math.max((null === (ee = this.instance.config.rate_limiting) || void 0 === ee ? void 0 : ee.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Pe, Ne, Me;
        const {
          captureEventsBurstLimit: qe,
          captureEventsPerSecond: ye
        } = this, Ye = (new Date).getTime(), te = null !== (Pe = null === (Ne = this.instance.persistence) || void 0 === Ne ? void 0 : Ne.get_property("$capture_rate_limit")) && void 0 !== Pe ? Pe : {
          tokens: qe,
          last: Ye
        };
        te.tokens += (Ye - te.last) / 1e3 * ye, te.last = Ye, te.tokens > qe && (te.tokens = qe);
        const le = 1 > te.tokens;
        if (le || ee || (te.tokens = Math.max(0, te.tokens - 1)), le && !ee) {
          const ee = (kN(te.dropped) ? te.dropped : 0) + 1;
          te.dropped = ee, !this.lastEventRateLimited && this._captureWarning(ee) && (te.dropped = 0)
        }
        return this.lastEventRateLimited = le, null === (Me = this.instance.persistence) || void 0 === Me || Me.set_property("$capture_rate_limit", te), {
          isRateLimited: le,
          remainingTokens: te.tokens
        }
      }
      _isPropertyAllowed(ee) {
        const Pe = this.instance.config.property_denylist;
        return !dN(Pe) || !Pe.includes(ee)
      }
      _triggeringPage() {
        var ee;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == eN ? void 0 : eN.pathname)) return `${null!==(ee=eN.origin)&&void 0!==ee?ee:""}${eN.pathname}`
      }
      _captureWarning(ee) {
        var Pe, Ne;
        const {
          captureEventsBurstLimit: Me,
          captureEventsPerSecond: qe
        } = this, ye = this._triggeringPage(), Ye = this._isPropertyAllowed("$session_id") ? null === (Pe = (Ne = this.instance).get_session_id) || void 0 === Pe ? void 0 : Pe.call(Ne) : void 0, te = [`${ee} event(s) dropped since the last warning`, ye ? `triggered on ${ye}` : void 0, Ye ? `session ${Ye}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${te}. Config is set to ${qe} events per second and ${Me} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ee) {
        const Pe = this.serverLimits[ee || "events"] || !1;
        return !1 !== Pe && (new Date).getTime() < Pe
      }
    };
    const Ts = wY("[RemoteConfig]");
    var os = class {
      constructor(ee) {
        this._instance = ee
      }
      get remoteConfig() {
        var ee;
        return null === (ee = tN._POSTHOG_REMOTE_CONFIG) || void 0 === ee || null === (ee = ee[this._instance.config.token]) || void 0 === ee ? void 0 : ee.config
      }
      _loadRemoteConfigJs(ee) {
        var Pe, Ne, Me;
        (null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.loadExternalDependency) ? null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Me = Ne.loadExternalDependency) || void 0 === Me || Me.call(Ne, this._instance, "remote-config", (() => ee(this.remoteConfig))): ee()
      }
      _loadRemoteConfigJSON(ee) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ee
        })
      }
      load() {
        try {
          if (this.remoteConfig) return Ts.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Ts.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ee => {
            if (!ee) return Ts.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ee => {
              this._onRemoteConfig(ee.json, ee)
            }));
            this._onRemoteConfig(ee)
          }))
        } catch (Me) {
          Ts.error("Error loading remote config", Me), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ee, Pe) {
        !ee && Pe && (0 === Pe.statusCode ? Pe.error || Ts.warn("Failed to fetch remote config from PostHog.") : Ts.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ee ? {
            ok: !0,
            config: ee
          } : {
            ok: !1
          })
        } catch (ee) {
          Ts.error("Error applying remote config", ee)
        }
        if (!1 !== (null == ee ? void 0 : ee.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Ne;
          null === (Ne = this._instance.featureFlags) || void 0 === Ne || Ne.ensureFlagsLoaded()
        } catch (ee) {
          Ts.error("Error loading feature flags", ee)
        }
      }
    };
    var gs = Uint8Array,
      Gs = Uint16Array,
      rs = Uint32Array,
      Bs = new gs([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Cs = new gs([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      fs = new gs([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Is = function(ee, Pe) {
        for (var Ne = new Gs(31), Me = 0; 31 > Me; ++Me) Ne[Me] = Pe += 1 << ee[Me - 1];
        var qe = new rs(Ne[30]);
        for (Me = 1; 30 > Me; ++Me)
          for (var ye = Ne[Me]; Ne[Me + 1] > ye; ++ye) qe[ye] = ye - Ne[Me] << 5 | Me;
        return [Ne, qe]
      },
      is = Is(Bs, 2),
      Os = is[1];
    is[0][28] = 258, Os[258] = 28;
    for (var cs = Is(Cs, 0)[1], as = new Gs(32768), bs = 0; 32768 > bs; ++bs) {
      var eQ = (43690 & bs) >>> 1 | (21845 & bs) << 1;
      as[bs] = ((65280 & (eQ = (61680 & (eQ = (52428 & eQ) >>> 2 | (13107 & eQ) << 2)) >>> 4 | (3855 & eQ) << 4)) >>> 8 | (255 & eQ) << 8) >>> 1
    }
    var PQ = function(ee, Pe, Ne) {
        for (var Me = ee.length, qe = 0, ye = new Gs(Pe); Me > qe; ++qe) ++ye[ee[qe] - 1];
        var Ye, te = new Gs(Pe);
        for (qe = 0; Pe > qe; ++qe) te[qe] = te[qe - 1] + ye[qe - 1] << 1;
        if (Ne) {
          Ye = new Gs(1 << Pe);
          var le = 15 - Pe;
          for (qe = 0; Me > qe; ++qe)
            if (ee[qe])
              for (var se = qe << 4 | ee[qe], Qe = Pe - ee[qe], xe = te[ee[qe] - 1]++ << Qe, Re = xe | (1 << Qe) - 1; Re >= xe; ++xe) Ye[as[xe] >>> le] = se
        } else
          for (Ye = new Gs(Me), qe = 0; Me > qe; ++qe) Ye[qe] = as[te[ee[qe] - 1]++] >>> 15 - ee[qe];
        return Ye
      },
      NQ = new gs(288);
    for (bs = 0; 144 > bs; ++bs) NQ[bs] = 8;
    for (bs = 144; 256 > bs; ++bs) NQ[bs] = 9;
    for (bs = 256; 280 > bs; ++bs) NQ[bs] = 7;
    for (bs = 280; 288 > bs; ++bs) NQ[bs] = 8;
    var MQ = new gs(32);
    for (bs = 0; 32 > bs; ++bs) MQ[bs] = 5;
    var qQ = PQ(NQ, 9, 0),
      yQ = PQ(MQ, 5, 0),
      YQ = function(ee) {
        return (ee / 8 | 0) + (7 & ee && 1)
      },
      tQ = function(ee, Pe, Ne) {
        (null == Pe || 0 > Pe) && (Pe = 0), (null == Ne || Ne > ee.length) && (Ne = ee.length);
        var Me = new(ee instanceof Gs ? Gs : ee instanceof rs ? rs : gs)(Ne - Pe);
        return Me.set(ee.subarray(Pe, Ne)), Me
      },
      lQ = function(ee, Pe, Ne) {
        var Me = Pe / 8 | 0;
        ee[Me] |= Ne <<= 7 & Pe, ee[Me + 1] |= Ne >>> 8
      },
      sQ = function(ee, Pe, Ne) {
        var Me = Pe / 8 | 0;
        ee[Me] |= Ne <<= 7 & Pe, ee[Me + 1] |= Ne >>> 8, ee[Me + 2] |= Ne >>> 16
      },
      QQ = function(ee, Pe) {
        for (var Ne = [], Me = 0; ee.length > Me; ++Me) ee[Me] && Ne.push({
          s: Me,
          f: ee[Me]
        });
        var qe = Ne.length,
          ye = Ne.slice();
        if (!qe) return [new gs(0), 0];
        if (1 == qe) {
          var Ye = new gs(Ne[0].s + 1);
          return Ye[Ne[0].s] = 1, [Ye, 1]
        }
        Ne.sort((function(ee, Pe) {
          return ee.f - Pe.f
        })), Ne.push({
          s: -1,
          f: 25001
        });
        var te = Ne[0],
          le = Ne[1],
          se = 0,
          Qe = 1,
          xe = 2;
        for (Ne[0] = {
            s: -1,
            f: te.f + le.f,
            l: te,
            r: le
          }; Qe != qe - 1;) te = Ne[Ne[xe].f > Ne[se].f ? se++ : xe++], le = Ne[se != Qe && Ne[xe].f > Ne[se].f ? se++ : xe++], Ne[Qe++] = {
          s: -1,
          f: te.f + le.f,
          l: te,
          r: le
        };
        var Re = ye[0].s;
        for (Me = 1; qe > Me; ++Me) ye[Me].s > Re && (Re = ye[Me].s);
        var Le = new Gs(Re + 1),
          me = xQ(Ne[Qe - 1], Le, 0);
        if (me > Pe) {
          Me = 0;
          var he = 0,
            ue = me - Pe,
            He = 1 << ue;
          for (ye.sort((function(ee, Pe) {
              return Le[Pe.s] - Le[ee.s] || ee.f - Pe.f
            })); qe > Me; ++Me) {
            var Xe = ye[Me].s;
            if (Pe >= Le[Xe]) break;
            he += He - (1 << me - Le[Xe]), Le[Xe] = Pe
          }
          for (he >>>= ue; he > 0;) {
            var de = ye[Me].s;
            Pe > Le[de] ? he -= 1 << Pe - Le[de]++ - 1 : ++Me
          }
          for (; Me >= 0 && he; --Me) {
            var Ve = ye[Me].s;
            Le[Ve] == Pe && (--Le[Ve], ++he)
          }
          me = Pe
        }
        return [new gs(Le), me]
      },
      xQ = function(ee, Pe, Ne) {
        return -1 == ee.s ? Math.max(xQ(ee.l, Pe, Ne + 1), xQ(ee.r, Pe, Ne + 1)) : Pe[ee.s] = Ne
      },
      RQ = function(ee) {
        for (var Pe = ee.length; Pe && !ee[--Pe];);
        for (var Ne = new Gs(++Pe), Me = 0, qe = ee[0], ye = 1, Ye = function(ee) {
            Ne[Me++] = ee
          }, te = 1; Pe >= te; ++te)
          if (ee[te] == qe && te != Pe) ++ye;
          else {
            if (!qe && ye > 2) {
              for (; ye > 138; ye -= 138) Ye(32754);
              ye > 2 && (Ye(ye > 10 ? ye - 11 << 5 | 28690 : ye - 3 << 5 | 12305), ye = 0)
            } else if (ye > 3) {
              for (Ye(qe), --ye; ye > 6; ye -= 6) Ye(8304);
              ye > 2 && (Ye(ye - 3 << 5 | 8208), ye = 0)
            }
            for (; ye--;) Ye(qe);
            ye = 1, qe = ee[te]
          } return [Ne.subarray(0, Me), Pe]
      },
      LQ = function(ee, Pe) {
        for (var Ne = 0, Me = 0; Pe.length > Me; ++Me) Ne += ee[Me] * Pe[Me];
        return Ne
      },
      mQ = function(ee, Pe, Ne) {
        var Me = Ne.length,
          qe = YQ(Pe + 2);
        ee[qe] = 255 & Me, ee[qe + 1] = Me >>> 8, ee[qe + 2] = 255 ^ ee[qe], ee[qe + 3] = 255 ^ ee[qe + 1];
        for (var ye = 0; Me > ye; ++ye) ee[qe + ye + 4] = Ne[ye];
        return 8 * (qe + 4 + Me)
      },
      hQ = function(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
        lQ(Pe, Qe++, Ne), ++qe[256];
        for (var xe = QQ(qe, 15), Re = xe[0], Le = xe[1], me = QQ(ye, 15), he = me[0], ue = me[1], He = RQ(Re), Xe = He[0], de = He[1], Ve = RQ(he), Fe = Ve[0], Se = Ve[1], Ze = new Gs(19), je = 0; Xe.length > je; ++je) Ze[31 & Xe[je]]++;
        for (je = 0; Fe.length > je; ++je) Ze[31 & Fe[je]]++;
        for (var Ke = QQ(Ze, 7), ze = Ke[0], We = Ke[1], ke = 19; ke > 4 && !ze[fs[ke - 1]]; --ke);
        var De, Je, ve, pe, Ae = se + 5 << 3,
          ne = LQ(qe, NQ) + LQ(ye, MQ) + Ye,
          Ue = LQ(qe, Re) + LQ(ye, he) + Ye + 14 + 3 * ke + LQ(Ze, ze) + (2 * Ze[16] + 3 * Ze[17] + 7 * Ze[18]);
        if (ne >= Ae && Ue >= Ae) return mQ(Pe, Qe, ee.subarray(le, le + se));
        if (lQ(Pe, Qe, 1 + (ne > Ue)), Qe += 2, ne > Ue) {
          De = PQ(Re, Le, 0), Je = Re, ve = PQ(he, ue, 0), pe = he;
          var we = PQ(ze, We, 0);
          for (lQ(Pe, Qe, de - 257), lQ(Pe, Qe + 5, Se - 1), lQ(Pe, Qe + 10, ke - 4), Qe += 14, je = 0; ke > je; ++je) lQ(Pe, Qe + 3 * je, ze[fs[je]]);
          Qe += 3 * ke;
          for (var Ee = [Xe, Fe], Te = 0; 2 > Te; ++Te) {
            var oe = Ee[Te];
            for (je = 0; oe.length > je; ++je) lQ(Pe, Qe, we[ge = 31 & oe[je]]), Qe += ze[ge], ge > 15 && (lQ(Pe, Qe, oe[je] >>> 5 & 127), Qe += oe[je] >>> 12)
          }
        } else De = qQ, Je = NQ, ve = yQ, pe = MQ;
        for (je = 0; te > je; ++je)
          if (Me[je] > 255) {
            var ge;
            sQ(Pe, Qe, De[257 + (ge = Me[je] >>> 18 & 31)]), Qe += Je[ge + 257], ge > 7 && (lQ(Pe, Qe, Me[je] >>> 23 & 31), Qe += Bs[ge]);
            var Ge = 31 & Me[je];
            sQ(Pe, Qe, ve[Ge]), Qe += pe[Ge], Ge > 3 && (sQ(Pe, Qe, Me[je] >>> 5 & 8191), Qe += Cs[Ge])
          } else sQ(Pe, Qe, De[Me[je]]), Qe += Je[Me[je]];
        return sQ(Pe, Qe, De[256]), Qe + Je[256]
      },
      uQ = new rs([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      HQ = (new gs(0), function() {
        for (var ee = new rs(256), Pe = 0; 256 > Pe; ++Pe) {
          for (var Ne = Pe, Me = 9; --Me;) Ne = (1 & Ne && 3988292384) ^ Ne >>> 1;
          ee[Pe] = Ne
        }
        return ee
      }()),
      XQ = function(ee, Pe, Ne) {
        for (; Ne; ++Pe) ee[Pe] = Ne, Ne >>>= 8
      };
    const dQ = !!NN || !!PN,
      VQ = new WeakMap,
      FQ = "text/plain";
    let SQ = 0,
      ZQ = !1;
    const jQ = (ee, Pe) => {
        const [Ne, Me] = ee.split("#"), [qe, ye] = Ne.split("?");
        if (!ye) return ee;
        const Ye = ye.split("&").filter((ee => ee.split("=")[0] !== Pe)).join("&");
        return `${qe}${Ye?`?${Ye}`:""}${Me?`#${Me}`:""}`
      },
      KQ = function(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Me;
        const [qe, ye] = ee.split("?"), Ye = Xq({}, Pe), te = null !== (Me = null == ye ? void 0 : ye.split("&").map((ee => {
          var Pe;
          const [Me, qe] = ee.split("="), ye = Ne && null !== (Pe = Ye[Me]) && void 0 !== Pe ? Pe : qe;
          return delete Ye[Me], `${Me}=${ye}`
        }))) && void 0 !== Me ? Me : [], le = function(ee) {
          let Pe, Ne, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const qe = [];
          return TY(ee, (function(ee, Me) {
            ZN(ee) || ZN(Me) || "undefined" === Me || (Pe = encodeURIComponent((ee => ee instanceof File)(ee) ? ee.name : ee.toString()), Ne = encodeURIComponent(Me), qe[qe.length] = Ne + "=" + Pe)
          })), qe.join(Me)
        }(Ye);
        return le && te.push(le), te.length > 0 ? `${qe}?${te.join("&")}` : qe
      },
      zQ = ee => {
        if (ee._encodedBody) return ee._encodedBody;
        const {
          data: Pe,
          compression: Ne
        } = ee;
        if (!Pe) return;
        if (Ne === us.GZipJS) {
          const ee = function(ee, Pe) {
            void 0 === Pe && (Pe = {});
            var Ne = function() {
                var ee = 4294967295;
                return {
                  p(Pe) {
                    for (var Ne = ee, Me = 0; Pe.length > Me; ++Me) Ne = HQ[255 & Ne ^ Pe[Me]] ^ Ne >>> 8;
                    ee = Ne
                  },
                  d: () => 4294967295 ^ ee
                }
              }(),
              Me = ee.length;
            Ne.p(ee);
            var qe, ye, Ye, te, le = (te = 10 + ((qe = Pe).filename && qe.filename.length + 1 || 0), function(ee, Pe, Ne, Me, qe, ye) {
                var Ye = ee.length,
                  te = new gs(Me + Ye + 5 * (1 + Math.floor(Ye / 7e3)) + 8),
                  le = te.subarray(Me, te.length - 8),
                  se = 0;
                if (!Pe || 8 > Ye)
                  for (var Qe = 0; Ye >= Qe; Qe += 65535) {
                    var xe = Qe + 65535;
                    Ye > xe ? se = mQ(le, se, ee.subarray(Qe, xe)) : (le[Qe] = ye, se = mQ(le, se, ee.subarray(Qe, Ye)))
                  } else {
                    for (var Re = uQ[Pe - 1], Le = Re >>> 13, me = 8191 & Re, he = (1 << Ne) - 1, ue = new Gs(32768), He = new Gs(he + 1), Xe = Math.ceil(Ne / 3), de = 2 * Xe, Ve = function(Pe) {
                        return (ee[Pe] ^ ee[Pe + 1] << Xe ^ ee[Pe + 2] << de) & he
                      }, Fe = new rs(25e3), Se = new Gs(288), Ze = new Gs(32), je = 0, Ke = 0, ze = (Qe = 0, 0), We = 0, ke = 0; Ye > Qe; ++Qe) {
                      var De = Ve(Qe),
                        Je = 32767 & Qe,
                        ve = He[De];
                      if (ue[Je] = ve, He[De] = Je, Qe >= We) {
                        var pe = Ye - Qe;
                        if ((je > 7e3 || ze > 24576) && pe > 423) {
                          se = hQ(ee, le, 0, Fe, Se, Ze, Ke, ze, ke, Qe - ke, se), ze = je = Ke = 0, ke = Qe;
                          for (var Ae = 0; 286 > Ae; ++Ae) Se[Ae] = 0;
                          for (Ae = 0; 30 > Ae; ++Ae) Ze[Ae] = 0
                        }
                        var ne = 2,
                          Ue = 0,
                          we = me,
                          Ee = Je - ve & 32767;
                        if (pe > 2 && De == Ve(Qe - Ee))
                          for (var Te = Math.min(Le, pe) - 1, oe = Math.min(32767, Qe), ge = Math.min(258, pe); oe >= Ee && --we && Je != ve;) {
                            if (ee[Qe + ne] == ee[Qe + ne - Ee]) {
                              for (var Ge = 0; ge > Ge && ee[Qe + Ge] == ee[Qe + Ge - Ee]; ++Ge);
                              if (Ge > ne) {
                                if (ne = Ge, Ue = Ee, Ge > Te) break;
                                var re = Math.min(Ee, Ge - 2),
                                  Be = 0;
                                for (Ae = 0; re > Ae; ++Ae) {
                                  var Ce = Qe - Ee + Ae + 32768 & 32767,
                                    fe = Ce - ue[Ce] + 32768 & 32767;
                                  fe > Be && (Be = fe, ve = Ce)
                                }
                              }
                            }
                            Ee += (Je = ve) - (ve = ue[Je]) + 32768 & 32767
                          }
                        if (Ue) {
                          Fe[ze++] = 268435456 | Os[ne] << 18 | cs[Ue];
                          var Ie = 31 & Os[ne],
                            ie = 31 & cs[Ue];
                          Ke += Bs[Ie] + Cs[ie], ++Se[257 + Ie], ++Ze[ie], We = Qe + ne, ++je
                        } else Fe[ze++] = ee[Qe], ++Se[ee[Qe]]
                      }
                    }
                    se = hQ(ee, le, ye, Fe, Se, Ze, Ke, ze, ke, Qe - ke, se)
                  }
                return tQ(te, 0, Me + YQ(se) + 8)
              }(ye = ee, null == (Ye = Pe).level ? 6 : Ye.level, null == Ye.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(ye.length)))) : 12 + Ye.mem, te, 0, !0)),
              se = le.length;
            return function(ee, Pe) {
              var Ne = Pe.filename;
              if (ee[0] = 31, ee[1] = 139, ee[2] = 8, ee[8] = 2 > Pe.level ? 4 : 9 == Pe.level ? 2 : 0, ee[9] = 3, 0 != Pe.mtime && XQ(ee, 4, Math.floor(new Date(Pe.mtime || Date.now()) / 1e3)), Ne) {
                ee[3] = 8;
                for (var Me = 0; Ne.length >= Me; ++Me) ee[Me + 10] = Ne.charCodeAt(Me)
              }
            }(le, Pe), XQ(le, se - 8, Ne.d()), XQ(le, se - 4, Me), le
          }(function(ee) {
            var Pe = ee.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ee);
            for (var Ne = new gs(ee.length + (ee.length >>> 1)), Me = 0, qe = function(ee) {
                Ne[Me++] = ee
              }, ye = 0; Pe > ye; ++ye) {
              if (Me + 5 > Ne.length) {
                var Ye = new gs(Me + 8 + (Pe - ye << 1));
                Ye.set(Ne), Ne = Ye
              }
              var te = ee.charCodeAt(ye);
              128 > te ? qe(te) : 2048 > te ? (qe(192 | te >>> 6), qe(128 | 63 & te)) : te > 55295 && 57344 > te ? (qe(240 | (te = 65536 + (1047552 & te) | 1023 & ee.charCodeAt(++ye)) >>> 18), qe(128 | te >>> 12 & 63), qe(128 | te >>> 6 & 63), qe(128 | 63 & te)) : (qe(224 | te >>> 12), qe(128 | te >>> 6 & 63), qe(128 | 63 & te))
            }
            return tQ(Ne, 0, Me)
          }(wl(Pe)), {
            mtime: 0
          });
          return {
            contentType: FQ,
            body: ee.buffer.slice(ee.byteOffset, ee.byteOffset + ee.byteLength),
            estimatedSize: ee.byteLength
          }
        }
        if (Ne === us.Base64) {
          const ee = function(ee) {
              return ee ? btoa(encodeURIComponent(ee).replace(/%([0-9A-F]{2})/g, ((ee, Pe) => String.fromCharCode(parseInt(Pe, 16))))) : ee
            }(wl(Pe)),
            Ne = (ee => "data=" + encodeURIComponent("string" == typeof ee ? ee : wl(ee)))(ee);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Ne,
            estimatedSize: new Blob([Ne]).size
          }
        }
        const Me = wl(Pe);
        return {
          contentType: "application/json",
          body: Me,
          estimatedSize: new Blob([Me]).size
        }
      },
      WQ = ee => {
        const Pe = () => "sendBeacon" === ee.transport ? {
          url: KQ(ee.url, {
            compression: us.Base64
          }),
          encodedBody: zQ(Xq(Xq({}, ee), {}, {
            compression: us.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: jQ(ee.url, "compression"),
          encodedBody: zQ(Xq(Xq({}, ee), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Ne;
        try {
          Ne = zQ(ee)
        } catch (Ne) {
          if (Xy(ee.compression, Tl(ee.url, "compression"))) return UY.error("Failed to gzip request body, sending uncompressed payload", Ne), Pe();
          throw Ne
        }
        return Ne && Xy(ee.compression, Tl(ee.url, "compression")) && !((Me = Ne.body) instanceof ArrayBuffer ? Hy(new Uint8Array(Me)) : ArrayBuffer.isView(Me) && Hy(new Uint8Array(Me.buffer, Me.byteOffset, Me.byteLength))) ? (ZQ = !0, Pe()) : {
          url: ee.url,
          encodedBody: Ne
        };
        var Me
      },
      kQ = ee => {
        try {
          return WQ(ee)
        } catch (ye) {
          var Pe;
          return UY.error(ye), void(null === (Pe = ee.callback) || void 0 === Pe || Pe.call(ee, {
            statusCode: 0,
            error: ye
          }))
        }
      },
      DQ = function() {
        var ee = rN((function*(ee) {
          const Pe = yield function(ee) {
            return jy.apply(this, arguments)
          }(wl(ee.data), ye.DEBUG, {
            rethrow: !0
          });
          if (!Pe) return ee;
          const Ne = yield Pe.arrayBuffer();
          return Xq(Xq({}, ee), {}, {
            _encodedBody: {
              contentType: FQ,
              body: Ne,
              estimatedSize: Ne.byteLength
            }
          })
        }));
        return function(Pe) {
          return ee.apply(this, arguments)
        }
      }(),
      JQ = /Failed to fetch|NetworkError|Load failed/i,
      vQ = ee => "TypeError" === (null == ee ? void 0 : ee.name) && JQ.test((null == ee ? void 0 : ee.message) || ""),
      pQ = ee => {
        try {
          const Pe = function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ee || !ee) return;
            const Ne = ee.trim(),
              Me = /^\d+\s*,/.test(Ne) ? Ne.slice(0, Ne.indexOf(",")).trim() : Ne;
            if (/^\d+$/.test(Me)) {
              const ee = 1e3 * Math.min(Number(Me), 300);
              return ee > 0 ? ee : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Me)) return;
            const qe = /^\w{3} \w{3} /.test(Me) ? Me + " GMT" : Me,
              ye = Date.parse(qe) - Pe;
            return Number.isFinite(ye) && ye > 0 ? Math.min(ye, yq) : void 0
          }(ee());
          return ZN(Pe) ? void 0 : Math.min(Pe, 3e4)
        } catch (ee) {
          return
        }
      },
      AQ = ee => {
        const Pe = kQ(ee);
        if (!Pe) return;
        const Ne = new NN;
        VQ.set(Ne, !0);
        const {
          url: Me,
          encodedBody: qe
        } = Pe;
        Ne.open(ee.method || "GET", Me, !0);
        const {
          contentType: ye,
          body: Ye
        } = null != qe ? qe : {};
        TY(ee.headers, (function(ee, Pe) {
          Ne.setRequestHeader(Pe, ee)
        })), ye && Ne.setRequestHeader("Content-Type", ye), ee.timeout && (Ne.timeout = ee.timeout), Ne.onreadystatechange = () => {
          if (4 === Ne.readyState) {
            var Pe;
            const Me = {
              statusCode: Ne.status,
              text: Ne.responseText
            };
            if (200 === Ne.status) try {
              Me.json = JSON.parse(Ne.responseText)
            } catch (ee) {}
            null === (Pe = ee.callback) || void 0 === Pe || Pe.call(ee, Me, pQ((() => Ne.getResponseHeader("Retry-After"))))
          }
        }, Ne.send(Ye)
      },
      nQ = ee => {
        const Pe = kQ(ee);
        if (!Pe) return;
        const {
          url: Ne,
          encodedBody: Me
        } = Pe, {
          contentType: qe,
          body: ye,
          estimatedSize: Ye
        } = null != Me ? Me : {}, te = new Headers;
        TY(ee.headers, (function(ee, Pe) {
          te.append(Pe, ee)
        })), qe && te.append("Content-Type", qe);
        let le = null,
          se = !1;
        if (MN) {
          const Pe = new MN;
          le = {
            signal: Pe.signal,
            timeout: setTimeout((() => {
              se = !0;
              try {
                Pe.abort(sq("AbortError", "PostHog request timed out" + ((Ne = ee.timeout) ? ` after ${Ne}ms` : "")))
              } catch (ee) {
                xe(ee)
              }
              var Ne
            }), ee.timeout)
          }
        }
        let Qe = !1;
        const xe = Pe => {
          var Ne;
          Qe || (Qe = !0, se && "AbortError" === (null == Pe ? void 0 : Pe.name) || vQ(Pe) ? UY.warn(Pe) : UY.error(Pe), null === (Ne = ee.callback) || void 0 === Ne || Ne.call(ee, {
            statusCode: 0,
            error: Pe
          }))
        };
        let Re = 0;
        const Le = () => {
          SQ -= Re, Re = 0, le && clearTimeout(le.timeout)
        };
        try {
          const Pe = Xq({
              method: (null == ee ? void 0 : ee.method) || "GET",
              headers: te,
              referrerPolicy: "strict-origin",
              body: ye,
              signal: null == le ? void 0 : le.signal
            }, ee.fetchOptions),
            Me = null != Ye ? Ye : ZN(ye) ? 0 : void 0;
          Pe.keepalive = "POST" === Pe.method && !ee._keepaliveDisabled && !1 !== Pe.keepalive && Pe.body === ye && !ZN(Me) && Me >= 0 && 52428.8 > SQ + Me, Pe.keepalive && (Re = Me, SQ += Re), PN(Ne, Pe).then((Pe => Pe.text().then((Ne => {
            var Me;
            if (Qe) return;
            const qe = {
              statusCode: Pe.status,
              text: Ne
            };
            if (200 === Pe.status) try {
              qe.json = JSON.parse(Ne)
            } catch (ee) {
              UY.error(ee)
            }
            Qe = !0, Le(), null === (Me = ee.callback) || void 0 === Me || Me.call(ee, qe, pQ((() => Pe.headers.get("Retry-After"))))
          })))).catch((ee => {
            Le(), xe(ee)
          })).finally(Le)
        } catch (ee) {
          Le(), xe(ee)
        }
      },
      UQ = ee => {
        try {
          var Pe;
          const {
            url: Ne,
            encodedBody: Me
          } = WQ(ee), {
            contentType: qe,
            body: ye,
            estimatedSize: Ye
          } = null != Me ? Me : {};
          if (!ye) return;
          const te = ye instanceof Blob ? ye : new Blob([ye], {
            type: qe
          });
          if (aP.sendBeacon(Ne, te)) return;
          const le = dN(ee.data) ? ee.data : null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.batch;
          if (dN(le) && le.length > 1 && (null != Ye ? Ye : 0) > 16384) {
            const Pe = Math.ceil(le.length / 2),
              Ne = Pe => dN(ee.data) ? Pe : Xq(Xq({}, ee.data), {}, {
                batch: Pe
              });
            return UQ(Xq(Xq({}, ee), {}, {
              data: Ne(le.slice(0, Pe))
            })), void UQ(Xq(Xq({}, ee), {}, {
              data: Ne(le.slice(Pe))
            }))
          }
          UY.warn(`Beacon of ~${null!=Ye?Ye:0} bytes was rejected by the browser, falling back to ${PN?"fetch":"XHR"}`), PN ? nQ(Xq(Xq({}, ee), {}, {
            _keepaliveDisabled: !0
          })) : AQ(ee)
        } catch (ee) {
          UY.warn("Beacon send failed", ee)
        }
      },
      wQ = (ee, Pe, Ne, Me) => {
        const qe = "query" === Me ? "POST" === Pe ? "sent_at" : "_" : void 0;
        return KQ(Ne === us.GZipJS ? jQ(ee, "compression") : ee, Xq(Xq({}, qe ? {
          [qe]: Date.now().toString()
        } : {}), Ne === us.GZipJS ? {} : {
          compression: Ne
        }))
      },
      EQ = (() => {
        const ee = [];
        return PN && ee.push({
          transport: "fetch",
          method: nQ
        }), NN && ee.push({
          transport: "XHR",
          method: AQ
        }), (null == aP ? void 0 : aP.sendBeacon) && ee.push({
          transport: "sendBeacon",
          method: UQ
        }), ee
      })();
    let TQ = !dQ && -1 === (null == yN ? void 0 : yN.indexOf("MSIE")) && -1 === (null == yN ? void 0 : yN.indexOf("Mozilla"));

    function oQ(ee, Pe, Ne) {
      var Me, qe, ye;
      Ne && (Pe = Xq(Xq({}, Pe), {}, {
        callback: ee => Ne(ee)
      })), ee.__loaded ? TQ ? ee.__request_queue.push(Pe) : ee.rateLimiter.isServerRateLimited(Pe.batchKey) ? Pe.fireCallbackOnDrop && (null === (qe = Pe.callback) || void 0 === qe || qe.call(Pe, {
        statusCode: 429
      })) : (Pe.transport = Pe.transport || ee.config.api_transport, Pe.headers = Xq(Xq({}, ee.config.request_headers), Pe.headers), Pe.compression = "best-available" === Pe.compression ? null !== (Me = ee.compression) && void 0 !== Me ? Me : Pe.compressionFallback : Pe.compression, (ZN(ee.config.disable_beacon) ? ee.config.__preview_disable_beacon : ee.config.disable_beacon) && (Pe.disableTransport = ["sendBeacon"]), Pe.fetchOptions = Pe.fetchOptions || ee.config.fetch_options, ((ee, Pe) => {
        var Ne, Me, qe;
        const ye = Xq(Xq({}, ee), {}, {
          callback: null != Pe ? Pe : Pe => {
            var Ne;
            return null === (Ne = ee.callback) || void 0 === Ne ? void 0 : Ne.call(ee, Pe)
          }
        });
        ye.timeout = ye.timeout || 6e4;
        const Ye = null !== (Ne = ye.transport) && void 0 !== Ne ? Ne : "fetch";
        "sendBeacon" === Ye && ZN(ye.compression) && ye.data && (ye.compression = us.Base64), "POST" === ye.method && ye.data && ("capture-body" === ye.timestampMode ? ye.data = (ee => {
          var Pe, Ne;
          const Me = (dN(ee) ? ee : [ee]).map((ee => Xq(Xq({}, ee), ee.timestamp instanceof Date && !isNaN(ee.timestamp.getTime()) ? {
              timestamp: ee.timestamp.toISOString()
            } : {}))),
            qe = Me[0];
          return {
            api_key: null !== (Pe = null == qe || null === (Ne = qe.properties) || void 0 === Ne ? void 0 : Ne.token) && void 0 !== Pe ? Pe : null == qe ? void 0 : qe.token,
            batch: Me,
            sent_at: (new Date).toISOString()
          }
        })(ye.data) : "body" === ye.timestampMode && (ye.data = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return dN(ee) ? ee.map((ee => Xq(Xq({}, ee), {}, {
            sent_at: Pe
          }))) : Xq(Xq({}, ee), {}, {
            sent_at: Pe
          })
        }(ye.data))), ye.url = wQ(ye.url, ye.method, ye.compression, ye.timestampMode);
        const te = EQ.filter((ee => !ye.disableTransport || !ee.transport || !ye.disableTransport.includes(ee.transport))),
          le = null !== (Me = null === (qe = function(ee, Pe) {
            for (let Ne = 0; ee.length > Ne; Ne++)
              if (Pe(ee[Ne])) return ee[Ne]
          }(te, (ee => ee.transport === Ye))) || void 0 === qe ? void 0 : qe.method) && void 0 !== Me ? Me : te[0].method;
        if (!le) throw new Error("No available transport method");
        const se = ee => {
          try {
            le(ee)
          } catch (ee) {
            var Pe;
            vQ(ee) ? UY.warn(ee) : UY.error(ee), null === (Pe = ye.callback) || void 0 === Pe || Pe.call(ye, {
              statusCode: 0,
              error: ee
            })
          }
        };
        "sendBeacon" !== Ye && !ye.preferSyncCompression && ye.data && ye.compression === us.GZipJS && qN && "undefined" != typeof Promise && !ZQ ? DQ(ye).then((ee => {
          se(ee)
        })).catch((Pe => {
          if (dy(Pe)) return ZQ = !0, void se(Xq(Xq({}, ye), {}, {
            compression: void 0,
            url: wQ(ee.url, ee.method, void 0, ee.timestampMode)
          }));
          (ee => {
            if (!ee || "object" != typeof ee) return !1;
            const Pe = "name" in ee ? String(ee.name) : "";
            return dy(ee) || Pe === uy
          })(Pe) && (ZQ = !0), se(ye)
        })) : se(ye)
      })(Pe, ((Me, qe) => {
        var ye, Ye, te;
        ee.rateLimiter.checkForLimiting(Me), 400 > Me.statusCode || null === (ye = (Ye = ee.config).on_request_error) || void 0 === ye || ye.call(Ye, Me), Ne ? Ne(Me, qe) : null === (te = Pe.callback) || void 0 === te || te.call(Pe, Me)
      }))) : Pe.fireCallbackOnDrop && (null === (ye = Pe.callback) || void 0 === ye || ye.call(Pe, {
        statusCode: 0
      }))
    }
    var gQ = class {
      constructor(ee, Pe) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = IN((null == Pe ? void 0 : Pe.flush_interval_ms) || 3e3, 250, 5e3, UY.createLogger("flush interval"), 3e3), this._sendRequest = ee
      }
      enqueue(ee) {
        this._queue.push(ee), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ee = this._queue.length > 0 ? this._formatQueue() : {},
          Pe = Object.values(ee);
        [...Pe.filter((ee => 0 === ee.url.indexOf("/e"))), ...Pe.filter((ee => 0 !== ee.url.indexOf("/e")))].map((ee => {
          this._sendRequestSafely(Xq(Xq({}, ee), {}, {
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
          const ee = this._formatQueue();
          for (const Pe in ee) this._sendRequestSafely(ee[Pe])
        }
      }
      _sendRequestSafely(ee, Pe) {
        try {
          this._sendRequest(ee, Pe)
        } catch (ee) {
          UY.error(ee)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ee = {},
          Pe = {};
        TY(this._queue, (Ne => {
          var Me;
          const qe = Ne,
            ye = ((qe ? qe.batchKey : null) || qe.url) + (qe.batchGroup ? `:${qe.batchGroup}` : "");
          ZN(ee[ye]) && (ee[ye] = Xq(Xq({}, qe), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Pe[ye] = []), null === (Me = ee[ye].data) || void 0 === Me || Me.push(qe.data), qe.callback && Pe[ye].push(qe.callback)
        }));
        for (const Ne in Pe) {
          const Me = Pe[Ne];
          Me.length && (ee[Ne].callback = ee => {
            for (const Pe of Me) Pe(ee)
          })
        }
        return this._queue = [], ee
      }
    };
    const GQ = ["retriesPerformedSoFar"];
    var rQ = class {
        constructor(ee) {
          this._instance = ee, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!ZN(OP) && "onLine" in OP.navigator) {
            if (this._areWeOnline = OP.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, IY(OP, "online", this._onlineListener), IY(OP, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ee, Pe) {
          let {
            retriesPerformedSoFar: Ne
          } = ee, Me = Ky(ee, GQ);
          DN(Ne) && (Me.url = KQ(Me.url, {
            retry_count: Ne
          })), oQ(this._instance, Pe ? Xq(Xq({}, Me), {}, {
            transport: Pe
          }) : Me, ((ee, Pe) => {
            var qe;
            if (200 !== ee.statusCode && (400 > ee.statusCode || ee.statusCode >= 500)) {
              if ((0 === ee.statusCode ? 3 : 10) > (null != Ne ? Ne : 0)) return void this._enqueue(Xq({
                retriesPerformedSoFar: Ne
              }, Me), Pe);
              0 === ee.statusCode && UY.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Ne?Ne:0} retries.`)
            }
            null === (qe = Me.callback) || void 0 === qe || qe.call(Me, ee)
          }))
        }
        _enqueue(ee, Pe) {
          const Ne = ee.retriesPerformedSoFar || 0;
          ee.retriesPerformedSoFar = Ne + 1;
          const Me = Math.max(function(ee) {
              const Pe = 3e3 * Math.pow(2, ee),
                Ne = Pe / 2,
                Me = Math.min(18e5, Pe),
                qe = (Math.random() - .5) * (Me - Ne);
              return Math.ceil(Me + qe)
            }(Ne), null != Pe ? Pe : 0),
            qe = Date.now() + Me;
          this._queue.push({
            retryAt: qe,
            requestOptions: ee
          });
          let ye = `Enqueued failed request for retry in ${Me}`;
          navigator.onLine || (ye += " (Browser is offline)"), UY.warn(ye), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ee = Date.now(),
            Pe = [],
            Ne = this._queue.filter((Ne => ee > Ne.retryAt || (Pe.push(Ne), !1)));
          if (this._queue = Pe, Ne.length > 0)
            for (const {
                requestOptions: Me
              }
              of Ne) this.retriableRequest(Me)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, ZN(OP) || (this._onlineListener && (OP.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (OP.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ee
            }
            of this._queue) try {
            this._instance._send_request(Xq(Xq({}, ee), {}, {
              callback: dN(ee.data) ? void 0 : ee.callback,
              transport: "sendBeacon"
            }))
          } catch (Me) {
            UY.error(Me)
          }
          this._queue = []
        }
      },
      BQ = class {
        constructor(ee) {
          this._instance = ee, this._updateScrollData = () => {
            var ee, Pe, Ne, Me;
            this._context || (this._context = {});
            const qe = this.scrollElement(),
              ye = this.scrollY(),
              Ye = qe ? Math.max(0, qe.scrollHeight - qe.clientHeight) : 0,
              te = ye + ((null == qe ? void 0 : qe.clientHeight) || 0),
              le = (null == qe ? void 0 : qe.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(ye), this._context.maxScrollY = Math.max(ye, null !== (ee = this._context.maxScrollY) && void 0 !== ee ? ee : 0), this._context.maxScrollHeight = Math.max(Ye, null !== (Pe = this._context.maxScrollHeight) && void 0 !== Pe ? Pe : 0), this._context.lastContentY = te, this._context.maxContentY = Math.max(te, null !== (Ne = this._context.maxContentY) && void 0 !== Ne ? Ne : 0), this._context.maxContentHeight = Math.max(le, null !== (Me = this._context.maxContentHeight) && void 0 !== Me ? Me : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ee = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ee
        }
        startMeasuringScrollPosition() {
          IY(OP, "scroll", this._updateScrollData, {
            capture: !0
          }), IY(OP, "scrollend", this._updateScrollData, {
            capture: !0
          }), IY(OP, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ee;
          if (!this._scrollRoot) return null == OP || null === (ee = OP.document) || void 0 === ee ? void 0 : ee.documentElement;
          {
            const ee = dN(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Ne of ee) {
              var Pe;
              const ee = null == OP || null === (Pe = OP.document) || void 0 === Pe ? void 0 : Pe.querySelector(Ne);
              if (ee) return ee
            }
          }
        }
        _scrollPosition(ee) {
          var Pe, Ne;
          const Me = "y" === ee ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ee = this.scrollElement();
            return ee && ee[Me] || 0
          }
          return OP ? "y" === ee ? OP.scrollY || OP.pageYOffset || (null === (Pe = OP.document) || void 0 === Pe || null === (Pe = Pe.documentElement) || void 0 === Pe ? void 0 : Pe.scrollTop) || 0 : OP.scrollX || OP.pageXOffset || (null === (Ne = OP.document) || void 0 === Ne || null === (Ne = Ne.documentElement) || void 0 === Ne ? void 0 : Ne.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const CQ = ee => es(null == ee ? void 0 : ee.config.mask_personal_data_properties, null == ee ? void 0 : ee.config.custom_personal_data_properties, null == ee ? void 0 : ee.config.disable_capture_url_hashes);
    var fQ = class {
        constructor(ee, Pe, Ne, Me) {
          this._onSessionIdCallback = ee => {
            const Pe = this._getStored();
            if (Pe && Pe.sessionId === ee) return;
            const Ne = {
              sessionId: ee,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [dP]: Ne
            })
          }, this._instance = ee, this._sessionIdManager = Pe, this._persistence = Ne, this._sessionSourceParamGenerator = Me || CQ, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[dP]
        }
        getSetOnceProps() {
          var ee;
          const Pe = null === (ee = this._getStored()) || void 0 === ee ? void 0 : ee.props;
          return Pe ? "r" in Pe ? Ps(Pe, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Pe.referringDomain,
            $pathname: Pe.initialPathName,
            utm_source: Pe.utm_source,
            utm_campaign: Pe.utm_campaign,
            utm_medium: Pe.utm_medium,
            utm_content: Pe.utm_content,
            utm_term: Pe.utm_term
          } : {}
        }
        getSessionProps() {
          const ee = {};
          return TY(rY(this.getSetOnceProps()), ((Pe, Ne) => {
            "$current_url" === Ne && (Ne = "url"), ee[`$session_entry_${mN(Ne)}`] = Pe
          })), ee
        }
      },
      IQ = class {
        on(ee, Pe) {
          return this._events[ee] || (this._events[ee] = []), this._events[ee].push(Pe), () => {
            this._events[ee] = this._events[ee].filter((ee => ee !== Pe))
          }
        }
        emit(ee, Pe) {
          for (const Ne of this._events[ee] || []) Ne(Pe);
          for (const Ne of this._events["*"] || []) Ne(ee, Pe)
        }
        constructor() {
          this._events = {}
        }
      };
    const iQ = wY("[SessionId]"),
      OQ = 864e5;
    var cQ = class {
      on(ee, Pe) {
        return this._eventEmitter.on(ee, Pe)
      }
      constructor(ee, Pe, Ne) {
        var Me;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new IQ, this._sessionHasBeenIdleTooLong = (ee, Pe) => !(!DN(ee) || !DN(Pe)) && Math.abs(ee - Pe) > this.sessionTimeoutMs, !ee.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ee.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ee.config, this._persistence = ee.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Pe || Nt, this._windowIdGenerator = Ne || Nt;
        const qe = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * IN(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, iQ.createLogger("session_idle_timeout_seconds"), 1800), ee.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + qe + "_window_id", this._primary_window_exists_storage_key = "ph_" + qe + "_primary_window_exists", this._canUseSessionStorage()) {
          const ee = Zt._parse(this._window_id_storage_key),
            Pe = Zt._parse(this._primary_window_exists_storage_key);
          ee && !Pe ? this._windowId = ee : Zt._remove(this._window_id_storage_key), Zt._set(this._primary_window_exists_storage_key, !0)
        }(null === (Me = this._config.bootstrap) || void 0 === Me ? void 0 : Me.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ee) {
        return ZN(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ee), this._sessionId && ee(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Pe => Pe !== ee))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Zt._is_supported()
      }
      _setWindowId(ee) {
        ee !== this._windowId && (this._windowId = ee, this._canUseSessionStorage() && Zt._set(this._window_id_storage_key, ee))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Zt._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ee) {
        const Pe = this._lastPersistedActivityTimestamp;
        return !zN(Pe) && !zN(ee) && 5e3 > Math.abs(ee - Pe)
      }
      _setSessionId(ee, Pe, Ne) {
        const Me = Pe !== this._sessionActivityTimestamp,
          qe = !(ee !== this._sessionId || Ne !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Ne, this._sessionActivityTimestamp = Pe, this._sessionId = ee, qe && !Me || qe && this._isActivityChangeBelowGranularity(Pe) || (this._lastPersistedActivityTimestamp = Pe, this._persistence.register({
          [ae]: [Pe, ee, Ne]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ee;
        const Pe = null === (ee = this._config) || void 0 === ee ? void 0 : ee.persistence_save_debounce_ms;
        return DN(Pe) && Pe > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(ae) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ee;
        if (zN(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Pe, Ne] = this._getSessionId();
        Pe === this._sessionId && Ne === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [ae]: [this._sessionActivityTimestamp, null !== (ee = this._sessionId) && void 0 !== ee ? ee : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ee] = this._getSessionId(), Pe = DN(ee) ? ee : 0, Ne = DN(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Pe, Ne)
      }
      _isSessionIdleAfterCrossTabRefresh(ee) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ee, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ee = this._persistence.props[ae];
        return dN(ee) && 2 === ee.length && ee.push(ee[0]), ee || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Ne = (ee => {
              const Pe = ee.replace(/-/g, "");
              if (32 !== Pe.length) throw new Error("Not a valid UUID");
              if ("7" !== Pe[12]) throw new Error("Not a UUIDv7");
              return parseInt(Pe.substring(0, 12), 16)
            })(ee);
            return Ne > Pe + 6e4 ? void iQ.error("Bootstrap sessionID cannot be in the future") : Ne
          } catch (ee) {
            return void iQ.error("Invalid sessionID in bootstrap", ee)
          }
        }(ee);
        return !ZN(Ne) && (Pe ? this._pendingBootstrapSession = {
          sessionId: ee,
          sessionStartTimestamp: Ne
        } : this._setSessionId(ee, (new Date).getTime(), Ne), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && OP && (OP.removeEventListener(BP, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Zt._remove(this._primary_window_exists_storage_key)
        }, IY(OP, BP, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Me = Pe || (new Date).getTime(),
          qe = this._sessionId;
        if (Ne) this._lastCookieSyncTimestamp = Me;
        else if (zN(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Me || Me - this._lastCookieSyncTimestamp >= 1e3) {
          var ye, Ye;
          null === (ye = (Ye = this._persistence).syncCookieProperties) || void 0 === ye || ye.call(Ye), this._lastCookieSyncTimestamp = Me
        }
        let [, te, le] = this._getSessionId();
        const se = !ZN(qe) && te !== qe,
          Qe = this._freshestActivityTimestamp();
        let xe = this._getWindowId();
        const Re = this._pendingBootstrapSession,
          Le = !!Re && (Re.sessionStartTimestamp > Me + 6e4 || Me - Re.sessionStartTimestamp > OQ),
          me = Re ? Le : DN(le) && Math.abs(Me - le) > OQ;
        let he = !1,
          ue = se,
          He = !te || !!Re;
        const Xe = te;
        let de = !He && !ee && this._sessionHasBeenIdleTooLong(Me, Qe);
        if (de && (de = this._isSessionIdleAfterCrossTabRefresh(Me), de || iQ.info("cross-tab refresh kept the session alive", {
            sessionId: te
          }), [, te, le] = this._getSessionId(), de || (He = !te || !!Re)), He || de || me) {
          ue = !1;
          const ee = Re && !Le;
          te = ee ? Re.sessionId : this._sessionIdGenerator(), xe = this._windowIdGenerator(), iQ.info("new session ID assigned", {
            sessionId: te,
            windowId: xe,
            bootstrapped: !!ee,
            changeReason: {
              noSessionId: He,
              activityTimeout: de,
              sessionPastMaximumLength: me
            }
          }), le = ee ? Re.sessionStartTimestamp : Me, this._pendingBootstrapSession = void 0, he = !0
        } else xe || (xe = this._windowIdGenerator(), he = !0), ue = ue || te !== Xe, ue && (iQ.info("adopted cross-tab session id", {
          sessionId: te,
          windowId: xe
        }), he = !0);
        const Ve = DN(Qe) && ee && !me ? Qe : Me,
          Fe = DN(le) ? le : (new Date).getTime();
        this._setWindowId(xe), this._setSessionId(te, Ve, Fe), ee || this._resetIdleTimer();
        const Se = {
          noSessionId: He,
          activityTimeout: de,
          sessionPastMaximumLength: me,
          crossTabAdoption: ue
        };
        return he && this._sessionIdChangedHandlers.forEach((ee => ee(te, xe, Se))), {
          sessionId: te,
          windowId: xe,
          sessionStartTimestamp: Fe,
          changeReason: he ? Se : void 0,
          lastActivityTimestamp: Qe
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ee = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ee
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const aQ = function(ee, Pe) {
      if (!ee) return !1;
      const Ne = ee.userAgent;
      if (Ne && fN(Ne, Pe)) return !0;
      try {
        const Ne = null == ee ? void 0 : ee.userAgentData;
        if ((null == Ne ? void 0 : Ne.brands) && Ne.brands.some((ee => fN(null == ee ? void 0 : ee.brand, Pe)))) return !0
      } catch (ee) {}
      return !!ee.webdriver
    };

    function bQ() {
      return (bQ = rN((function*() {
        const ee = null == aP ? void 0 : aP.userAgentData;
        if (null == ee ? void 0 : ee.getHighEntropyValues) try {
          const Pe = yield ee.getHighEntropyValues(["model"]), Ne = null == Pe ? void 0 : Pe.model;
          return jN(Ne) && Ne.length > 0 ? Ne : void 0
        } catch (ee) {
          return void UY.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ee)
        }
      }))).apply(this, arguments)
    }

    function ex(ee, Pe) {
      let Ne = `$survey_${Pe}/${ee.id}`;
      return ee.current_iteration && ee.current_iteration > 0 && (Ne = `$survey_${Pe}/${ee.id}/${ee.current_iteration}`), Ne
    }

    function Px(ee) {
      var Pe;
      return !!(null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.events) || void 0 === Pe || null === (Pe = Pe.values) || void 0 === Pe ? void 0 : Pe.length)
    }
    const Nx = (ee, Pe) => {
        if (!(ee => {
            try {
              new RegExp(ee)
            } catch (ee) {
              return !1
            }
            return !0
          })(Pe)) return !1;
        try {
          return new RegExp(Pe).test(ee)
        } catch (ee) {
          return !1
        }
      },
      Mx = ee => ee.toLowerCase(),
      qx = {
        exact: (ee, Pe) => Pe.some((Pe => ee.some((ee => Pe === ee)))),
        is_not: (ee, Pe) => Pe.every((Pe => ee.every((ee => Pe !== ee)))),
        regex: (ee, Pe) => Pe.some((Pe => ee.some((ee => Nx(Pe, ee))))),
        not_regex: (ee, Pe) => Pe.every((Pe => ee.every((ee => !Nx(Pe, ee))))),
        icontains: (ee, Pe) => Pe.map(Mx).some((Pe => ee.map(Mx).some((ee => Pe.includes(ee))))),
        not_icontains: (ee, Pe) => Pe.map(Mx).every((Pe => ee.map(Mx).every((ee => !Pe.includes(ee))))),
        gt: (ee, Pe) => Pe.some((Pe => {
          const Ne = parseFloat(Pe);
          return !isNaN(Ne) && ee.some((ee => Ne > parseFloat(ee)))
        })),
        lt: (ee, Pe) => Pe.some((Pe => {
          const Ne = parseFloat(Pe);
          return !isNaN(Ne) && ee.some((ee => Ne < parseFloat(ee)))
        }))
      };

    function yx(ee, Pe) {
      return !ee || Object.entries(ee).every((ee => {
        let [Ne, Me] = ee;
        const qe = null == Pe ? void 0 : Pe[Ne];
        if (null == qe) return !1;
        const ye = qx[Me.operator];
        return !!ye && ye(Me.values.map(String), [String(qe)])
      }))
    }

    function Yx(ee, Pe, Ne) {
      return wl({
        distinct_id: ee,
        userPropertiesToSet: Pe,
        userPropertiesToSetOnce: Ne
      })
    }
    const tx = "custom",
      lx = "i.posthog.com",
      sx = /^\/static\//,
      Qx = ["/s/", "/e/", "/i/"];
    var xx = class {
      constructor(ee) {
        this._regionCache = {}, this.instance = ee
      }
      get apiHost() {
        const ee = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ee ? "https://us.i.posthog.com" : ee
      }
      get flagsApiHost() {
        const ee = this.instance.config.flags_api_host;
        return ee ? ee.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ee;
        let Pe = null === (ee = this.instance.config.ui_host) || void 0 === ee ? void 0 : ee.replace(/\/$/, "");
        return Pe || (Pe = this.apiHost.replace(`.${lx}`, ".posthog.com")), "https://app.posthog.com" === Pe ? "https://us.posthog.com" : Pe
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : tx), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ee) {
        if (!sx.test(ee)) return;
        const Pe = this.instance.config.asset_host;
        return "string" == typeof Pe && Pe.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ee) {
        const Pe = El(ee);
        return Pe ? Pe.protocol + "//" + Pe.host + Pe.pathname : void 0
      }
      _prepareEndpoint(ee, Pe, Ne) {
        if ("ui" === ee) return Ne;
        let Me = Ne;
        const qe = this.instance.config.rewriteRequestPath;
        if (qe) {
          var ye;
          const ee = (null === (ye = El(Ne)) || void 0 === ye ? void 0 : ye.href) || Ne;
          Me = qe(new URL(ee)).toString()
        }
        if (qe && "api" === ee && Qx.some((ee => 0 === Pe.indexOf(ee)))) {
          const ee = this._urlKey(Me);
          if (ee) {
            const Pe = this.apiHost;
            let Ne = this._ingestionEndpoints;
            (null == Ne ? void 0 : Ne.apiHost) === Pe && Ne.rewriteRequestPath === qe || (Ne = {
              apiHost: Pe,
              rewriteRequestPath: qe,
              urls: new Set
            }, this._ingestionEndpoints = Ne), Ne.urls.add(ee)
          }
        }
        return Me
      }
      isIngestionEndpoint(ee) {
        const Pe = this._ingestionEndpoints,
          Ne = this._urlKey(ee);
        return (null == Pe ? void 0 : Pe.apiHost) === this.apiHost && Pe.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Ne && Pe.urls.has(Ne)
      }
      endpointFor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Pe && (Pe = "/" === Pe[0] ? Pe : `/${Pe}`), "ui" === ee) return this._prepareEndpoint(ee, Pe, this.uiHost + Pe);
        if ("flags" === ee) return this._prepareEndpoint(ee, Pe, this.flagsApiHost + Pe);
        if ("assets" === ee) {
          const Ne = this._staticAssetHostOverride(Pe);
          if (Ne) return this._prepareEndpoint(ee, Pe, `${Ne}${Pe}`)
        }
        if (this.region === tx) return this._prepareEndpoint(ee, Pe, this.apiHost + Pe);
        const Ne = lx + Pe;
        switch (ee) {
          case "assets":
            return this._prepareEndpoint(ee, Pe, `https://${this.region}-assets.${Ne}`);
          case "api":
            return this._prepareEndpoint(ee, Pe, `https://${this.region}.${Ne}`)
        }
      }
    };
    const Rx = wY("[Surveys]"),
      Lx = ee => {
        try {
          const Pe = (ee => ((ee, Pe) => `seenSurvey_${function(ee){return ee.current_iteration&&ee.current_iteration>0?`${ee.id}_${ee.current_iteration}`:ee.id}(Pe)}`)(0, ee))(ee);
          if (localStorage.getItem(Pe)) return;
          localStorage.setItem(Pe, "true")
        } catch (ee) {
          Rx.error("Failed to persist survey seen state", ee)
        }
      },
      mx = [ds, Fs, Vs],
      hx = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Ds
      },
      ux = wY("[PostHog ExternalIntegrations]"),
      Hx = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Xx = class {
      constructor(ee) {
        this._instance = ee
      }
      _loadScript(ee, Pe) {
        var Ne, Me;
        null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Me = Ne.loadExternalDependency) || void 0 === Me || Me.call(Ne, this._instance, ee, (ee => {
          if (ee) return ux.error("failed to load script", ee);
          Pe()
        }))
      }
      startIfEnabledOrStop() {
        var ee;
        for (const [qe, ye] of Object.entries(null !== (ee = this._instance.config.integrations) && void 0 !== ee ? ee : {})) {
          var Pe, Ne, Me;
          ye && !(null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe || null === (Pe = Pe.integrations) || void 0 === Pe ? void 0 : Pe[qe]) && this._loadScript(Hx[qe], (() => {
            var ee;
            null === (ee = tN.__PosthogExtensions__) || void 0 === ee || null === (ee = ee.integrations) || void 0 === ee || null === (ee = ee[qe]) || void 0 === ee || ee.start(this._instance)
          })), !ye && (null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Ne = Ne.integrations) || void 0 === Ne ? void 0 : Ne[qe]) && (null === (Me = tN.__PosthogExtensions__) || void 0 === Me || null === (Me = Me.integrations) || void 0 === Me || null === (Me = Me[qe]) || void 0 === Me || Me.stop())
        }
      }
    };
    const dx = "autocapture",
      Vx = "featureFlags",
      Fx = "logs",
      Sx = "surveys";
    var Zx = class {
        constructor(ee) {
          this._instance = ee
        }
        initialize() {}
        get(ee) {
          const Pe = this._instance.persistence;
          if ("string" == typeof ee) return null == Pe ? void 0 : Pe.get_property(ee);
          const Ne = {};
          for (const Me of ee) {
            const ee = null == Pe ? void 0 : Pe.get_property(Me);
            ZN(ee) || (Ne[Me] = ee)
          }
          return Ne
        }
        set(ee, Pe) {
          var Ne;
          null === (Ne = this._instance.persistence) || void 0 === Ne || Ne.register("string" == typeof ee ? {
            [ee]: Pe
          } : ee)
        }
        remove(ee) {
          var Pe;
          null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.unregister(ee)
        }
      },
      jx = class {
        constructor(ee) {
          this.instance = ee, this._logger = UY, this.kv = new Zx(ee), this.onEvent = ee => ps(this.instance._addCaptureHook(((Pe, Ne) => {
            if (Ne) try {
              ee({
                event: Pe,
                properties: Ne.properties
              })
            } catch (ee) {
              this._logger.error("Browser extension event listener failed", ee)
            }
          }))), this.onRemoteConfig = ee => {
            const Pe = Pe => {
                try {
                  ee(Pe)
                } catch (ee) {
                  this._logger.error("Browser extension remote config listener failed", ee)
                }
              },
              Ne = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Pe);
            return this.instance._lastRemoteConfig && Pe(this.instance._lastRemoteConfig), ps(Ne)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ee;
          return null !== (ee = this.instance.get_property("$device_id")) && void 0 !== ee ? ee : this.distinctId
        }
        get deviceId() {
          const ee = this.instance.get_property(je);
          return "string" == typeof ee ? ee : void 0
        }
        get library() {
          return {
            name: ye.LIB_NAME,
            version: ye.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.instance.persistence) || void 0 === Pe ? void 0 : Pe.get_initial_props()) && void 0 !== ee ? ee : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ee, Pe, Ne, Me, qe;
            const ye = null === (ee = this.instance.sessionManager) || void 0 === ee ? void 0 : ee.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Pe = null == ye ? void 0 : ye.sessionId) && void 0 !== Pe ? Pe : "",
              windowId: null !== (Ne = null == ye ? void 0 : ye.windowId) && void 0 !== Ne ? Ne : "",
              sessionStartTimestamp: null !== (Me = null == ye ? void 0 : ye.sessionStartTimestamp) && void 0 !== Me ? Me : 0,
              lastActivityTimestamp: null !== (qe = null == ye ? void 0 : ye.lastActivityTimestamp) && void 0 !== qe ? qe : 0
            }
          } catch (ee) {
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
          return VN(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ee) {
          let Pe;
          switch (ee) {
            case Vx:
            case "featureFlagsCommon":
              Pe = this.instance.featureFlags;
              break;
            case Fx:
              Pe = this.instance.logs;
              break;
            case Sx:
              Pe = this.instance.surveys;
              break;
            case dx:
              Pe = this.instance.autocapture
          }
          return Pe
        }
        capture(ee, Pe, Ne) {
          Ne ? this.instance.capture(ee, Pe, {
            timestamp: Ne.timestamp,
            uuid: Ne.uuid,
            $set: Ne.set,
            $set_once: Ne.setOnce
          }) : this.instance.capture(ee, Pe)
        }
        registerDynamicEventProperties(ee) {
          return ps(this.instance._registerExtensionEventProperties(ee))
        }
        sendRequest(ee) {
          var Pe = this;
          return rN((function*(ee) {
            let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Me;
            const qe = null !== (Me = Ne.target) && void 0 !== Me ? Me : "api",
              ye = Pe.instance.requestRouter.endpointFor(qe, ee),
              Ye = "api" === qe && "/i/v1/logs" === ee,
              te = {
                method: Ne.method,
                url: Ne.query ? KQ(ye, Ne.query) : ye,
                data: Ne.body,
                headers: Ne.headers,
                timeout: Ne.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Ne.transport,
                compression: Ne.compression,
                compressionFallback: "flags" === Ne.target && "best-available" === Ne.compression ? sN.Base64 : void 0,
                timestampMode: Ne.sentAt
              };
            return Ye && (te.batchKey = "logs"), "sendBeacon" === Ne.transport ? (Pe.instance._send_request(te), {
              statusCode: 202
            }) : new Promise((ee => {
              te.callback = ee, Pe.instance._send_request(te)
            }))
          })).apply(this, arguments)
        }
      };
    const Kx = {};
    let zx = 0;
    const Wx = () => {},
      kx = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Dx = "Surveys module not available",
      Jx = "sanitize_properties is deprecated. Use before_send instead",
      vx = "Invalid value for property_denylist config: ",
      px = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Ax = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      nx = ee => "$" === ee.charAt(0) && !RN(Ax, ee),
      Ux = /^[A-Za-z0-9_-]{1,400}$/,
      wx = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Ex = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Tx = ["token", "distinct_id", zP],
      ox = "posthog",
      gx = ee => {
        const Pe = {};
        return ee && "unset" !== ee ? ("2025-11-30" > ee || (Pe.strictMinimumDuration = !0), "2026-05-30" > ee || (Pe.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ee || (Pe.streamNetworkBody = !0), "2026-08-30" > ee || (Pe.captureJsonLd = !0), Pe) : Pe
      },
      Gx = ee => {
        var Pe;
        return Xq({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: fY(null == bP ? void 0 : bP.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Wx,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ee ? ee : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: eN && jN(null == eN ? void 0 : eN.search) && -1 !== eN.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == OP || null === (Pe = OP.location) || void 0 === Pe ? void 0 : Pe.protocol),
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
          on_request_error(ee) {
            UY.error("Bad HTTP status: " + ee.statusCode + " " + ee.text)
          },
          get_device_id: ee => ee,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: rP,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Wx
        }, (ee => ({
          rageclick: ee && ee >= "2026-05-30" ? {
            content_ignorelist: Bt,
            ignore_text_selection: !0
          } : !ee || "2025-11-30" > ee || {
            content_ignorelist: !0
          },
          capture_pageview: !ee || "2025-05-24" > ee || "history_change",
          session_recording: gx(ee),
          external_scripts_inject_target: ee && ee >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ee && ee >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ee && ee >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ee || "2026-05-30" > ee),
          detect_google_search_app: !(!ee || "2026-05-30" > ee),
          disable_capture_url_hashes: !(!ee || "2026-06-25" > ee),
          cookieWinsOnConflict: !(!ee || "unset" === ee || "2026-08-29" > ee)
        }))(ee))
      },
      rx = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Bx = ee => {
        const Pe = {};
        for (const [qe, ye] of rx) ZN(ee[qe]) || (Pe[ye] = ee[qe]);
        const Ne = oY({}, Pe, ee),
          Me = ee.__preview_external_dependency_versioned_paths;
        return ZN(Me) || (ZN(ee.strict_script_versioning) && (Ne.strict_script_versioning = !!Me), jN(Me) && ZN(ee.asset_host) && (Ne.asset_host = Me)), dN(ee.property_blacklist) && (ZN(ee.property_denylist) ? Ne.property_denylist = ee.property_blacklist : dN(ee.property_denylist) ? Ne.property_denylist = [...ee.property_blacklist, ...ee.property_denylist] : UY.error(vx + ee.property_denylist)), Ne
      };
    var Cx = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ee) {
          UY.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ee
        }
      },
      fx = class ee {
        _removeExtension(ee) {
          if (!ee) return;
          const Pe = this._extensions.indexOf(ee); - 1 !== Pe && this._extensions.splice(Pe, 1)
        }
        _replaceExtension(ee, Pe) {
          var Ne;
          return this._removeExtension(ee), this._extensions.push(Pe), null === (Ne = Pe.initialize) || void 0 === Ne || Ne.call(Pe), Pe
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ee = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ee && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Pe, Ne, Me;
          ee ? (Pe = `persistence is set to '${this.config.persistence}'`, Ne = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Me = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Pe = "persistence is disabled (disable_persistence is true)", Ne = "on every page load", Me = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Pe} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Ne}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Me}`)
        }
        _syncCookielessIdentity() {
          const ee = this.persistence;
          if (!ee || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ee.load(!0);
          const Pe = this.get_distinct_id();
          if (!Pe || "$posthog_cookieless" === Pe) {
            const Pe = this.config.get_device_id(Nt());
            this.register({
              distinct_id: Pe,
              $device_id: Pe
            }), ee.set_property(XP, gP)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.hasLoadedFlags) && void 0 !== ee && ee
        }
        get flagsEndpointWasHit() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.hasLoadedFlags) && void 0 !== ee && ee
        }
        constructor() {
          var Pe;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Cx, this._personProcessingSetOncePropertiesSent = !1, this.version = ye.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new IQ, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Gx(), this.SentryIntegration = zl, this.sentryIntegration = ee => function(ee, Pe) {
            const Ne = Kl(ee, Pe);
            return {
              name: jl,
              processEvent: ee => Ne(ee)
            }
          }(this, ee), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new BQ(this), this.pageViewManager = new Wl(this), this.rateLimiter = new Es(this), this.requestRouter = new xx(this), this.consent = new jt(this), this.externalIntegrations = new Xx(this);
          const Ne = null !== (Pe = ee.__defaultExtensionClasses) && void 0 !== Pe ? Pe : {};
          this.featureFlags = Ne.featureFlags && new Ne.featureFlags(this), this.toolbar = Ne.toolbar && new Ne.toolbar(this), this.surveys = Ne.surveys && new Ne.surveys(this), this.conversations = Ne.conversations && new Ne.conversations(this), this.logs = Ne.logs && new Ne.logs(this), this.metrics = Ne.metrics && new Ne.metrics(this), this.experiments = Ne.experiments && new Ne.experiments(this), this.exceptions = Ne.exceptions && new Ne.exceptions(this), this.people = {
            set: (ee, Pe, Ne) => {
              const Me = jN(ee) ? {
                [ee]: Pe
              } : ee;
              this.setPersonProperties(Me), null == Ne || Ne({})
            },
            set_once: (ee, Pe, Ne) => {
              const Me = jN(ee) ? {
                [ee]: Pe
              } : ee;
              this.setPersonProperties(void 0, Me), null == Ne || Ne({})
            }
          }, this.on("eventCaptured", (ee => UY.info(`send "${null==ee?void 0:ee.event}"`, ee)))
        }
        init(Pe, Ne, Me) {
          if (Me && Me !== ox) {
            var qe;
            const ye = null !== (qe = Kx[Me]) && void 0 !== qe ? qe : new ee;
            return ye._init(Pe, Ne, Me), Kx[Me] = ye, Kx[ox][Me] = ye, ye
          }
          return this._init(Pe, Ne, Me)
        }
        _init(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          var Me, qe, Ye;
          const te = jN(ee) ? ee.trim() : "";
          if (!te) return UY.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var le;
          if (this.__loaded) return te !== (null === (le = this.config) || void 0 === le ? void 0 : le.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${te}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Gx(Pe.defaults), Pe.debug = this._checkLocalStorageForDebug(Pe.debug), this._originalUserConfig = Pe, this._triggered_notifs = [], Pe.person_profiles ? this._initialPersonProfilesConfig = Pe.person_profiles : Pe.process_person && (this._initialPersonProfilesConfig = Pe.process_person);
          const se = Gx(Pe.defaults),
            Qe = Bx(Pe),
            xe = oY({}, se, Qe, {
              name: Ne,
              token: te
            });
          FN(se.rageclick) && FN(Qe.rageclick) && (xe.rageclick = oY({}, se.rageclick, Qe.rageclick)), FN(se.session_recording) && FN(Qe.session_recording) && (xe.session_recording = oY({}, se.session_recording, Qe.session_recording)), this.set_config(xe), this.config.on_xhr_error && UY.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Pe.disable_compression ? void 0 : us.GZipJS;
          const Re = this._is_persistence_disabled(),
            Le = !this._inCookielessMode();
          if (this.persistence = new hs(this.config, Re, !0, Le), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new hs(Xq(Xq({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Re, !1, Le), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Re && Zt._is_supported()) {
            const ee = Zt._parse(this._sessionRegisteredPropertiesStorageKey);
            dN(ee) && ee.forEach((ee => {
              jN(ee) && this._sessionRegisteredPropKeys.add(ee)
            }))
          } else Zt._remove(this._sessionRegisteredPropertiesStorageKey);
          const me = Xq({}, this.persistence.props),
            he = Xq({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new gQ(((ee, Pe) => this._send_retriable_request(ee, Pe)), this.config.request_queue_config), this._retryQueue = new rQ(this), this.__request_queue = [];
          const ue = this._inCookielessMode();
          ue || (this.sessionManager = new cQ(this), this.sessionPropsManager = new fQ(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ee, Pe, Ne) => {
            ((null == Ne ? void 0 : Ne.activityTimeout) || (null == Ne ? void 0 : Ne.sessionPastMaximumLength) || (null == Ne ? void 0 : Ne.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (UY.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(ue)
          }), 0)) : (UY.info("Initializing extensions synchronously"), this._initExtensions(ue)), ye.DEBUG = ye.DEBUG || this.config.debug, ye.DEBUG && UY.info("Starting in debug mode", {
            this: this,
            config: Pe,
            thisC: Xq({}, this.config),
            p: me,
            s: he
          }), this.config.identity_distinct_id && !(null === (Me = Pe.bootstrap) || void 0 === Me ? void 0 : Me.distinctID) && (Pe.bootstrap = Xq(Xq({}, Pe.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const He = null === (qe = Pe.bootstrap) || void 0 === qe ? void 0 : qe.distinctID;
          if (this._hasStableInitialDistinctId = !!He && !KN(He), null === (Ye = Pe.bootstrap) || void 0 === Ye ? void 0 : Ye.distinctID) {
            const ee = Pe.bootstrap.distinctID,
              Ne = this.get_distinct_id(),
              Me = this.persistence.get_property(XP);
            if (Pe.bootstrap.isIdentifiedID && null != Ne && Ne !== ee && "anonymous" === Me) this.identify(ee);
            else if (Pe.bootstrap.isIdentifiedID && null != Ne && Ne !== ee && "identified" === Me) UY.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Ne = this.config.get_device_id(Nt()),
                Me = Pe.bootstrap.isIdentifiedID ? Ne : ee;
              this.persistence.set_property(XP, Pe.bootstrap.isIdentifiedID ? GP : gP), this.register({
                distinct_id: ee,
                $device_id: Me
              })
            }
          }
          if (ue) this.register_once({
            distinct_id: KP,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ee = this.config.get_device_id(Nt());
            this.register_once({
              distinct_id: ee,
              $device_id: ee
            }, ""), this.persistence.set_property(XP, gP)
          }
          return IY(OP, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), IY(OP, "pageshow", (() => {
            var ee;
            this._isPageUnloading = !1, this._isShutdown || null === (ee = this._retryQueue) || void 0 === ee || ee.resume()
          })), Pe.segment ? Zl(this, (() => this._loaded())) : this._loaded(), VN(this.config._onCapture) && this.config._onCapture !== Wx && (UY.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ee => this.config._onCapture(ee.event, ee)))), this.config.ip && UY.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return bQ.apply(this, arguments)
          }().then((ee => {
            ee && this.register({
              [Ke]: ee
            })
          })).catch(Wx), this
        }
        _isSharedExtension(ee) {
          const Pe = ee;
          return jN(Pe.name) && VN(Pe.setup)
        }
        _enrollExtension(ee, Pe) {
          var Ne = this;
          this._isSharedExtension(ee) ? Pe.push(rN((function*() {
            try {
              yield ee.setup(Ne._getBrowserClientAdapter())
            } catch (Ne) {
              UY.error(`Failed to set up extension "${ee.name}"`, Ne);
              try {
                var Pe;
                yield null === (Pe = ee.dispose) || void 0 === Pe ? void 0 : Pe.call(ee)
              } catch (Pe) {
                UY.error(`Failed to dispose extension "${ee.name}"`, Pe)
              }
            }
          }))) : this._extensions.push(ee)
        }
        _enrollFeatureFlags() {
          var Pe, Ne, Me, qe = this;
          const ye = null !== (Pe = null === (Ne = this.config.__extensionClasses) || void 0 === Ne ? void 0 : Ne.featureFlags) && void 0 !== Pe ? Pe : null === (Me = ee.__defaultExtensionClasses) || void 0 === Me ? void 0 : Me.featureFlags;
          var Ye, te, le;
          if (ye)
            if (this.featureFlags && this.featureFlags instanceof ye || (null === (Ye = this._featureFlagsReloadingUnsubscribe) || void 0 === Ye || Ye.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new ye(this)), VN(this.featureFlags.onReloading) && VN(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ee = this.featureFlags;
                rN((function*() {
                  try {
                    yield ee.setup(qe._getBrowserClientAdapter())
                  } catch (Pe) {
                    UY.error("Failed to set up feature flags", Pe);
                    const Me = qe._featureFlagsReloadingUnsubscribe;
                    qe._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Me || Me()
                    } catch (ee) {
                      UY.error("Failed to unsubscribe feature flag reloading", ee)
                    }
                    try {
                      yield ee.dispose()
                    } catch (ee) {
                      UY.error("Failed to dispose feature flags", ee)
                    }
                  }
                }))()
              }
            } else null === (te = (le = this.featureFlags).initialize) || void 0 === te || te.call(le)
        }
        _initExtensions(Pe) {
          const Ne = performance.now(),
            Me = Xq(Xq({}, ee.__defaultExtensionClasses), this.config.__extensionClasses),
            qe = [];
          var ye, Ye, te, le, se, Qe, xe, Re;
          Me.exceptions && this._extensions.push(this.exceptions = null !== (ye = this.exceptions) && void 0 !== ye ? ye : new Me.exceptions(this)), Me.historyAutocapture && this._extensions.push(this.historyAutocapture = new Me.historyAutocapture(this)), Me.tracingHeaders && this._extensions.push(this.tracingHeaders = new Me.tracingHeaders(this)), Me.siteApps && this._extensions.push(this.siteApps = new Me.siteApps(this)), Me.sessionRecording && !Pe && this._extensions.push(this.sessionRecording = new Me.sessionRecording(this)), this.config.disable_scroll_properties || qe.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Me.autocapture && this._enrollExtension(this.autocapture = new Me.autocapture(this), qe), Me.surveys && this._enrollExtension(this.surveys = null !== (Ye = this.surveys) && void 0 !== Ye ? Ye : new Me.surveys(this), qe), Me.logs && this._enrollExtension(this.logs = null !== (te = this.logs) && void 0 !== te ? te : new Me.logs(this), qe), Me.metrics && this._extensions.push(this.metrics = null !== (le = this.metrics) && void 0 !== le ? le : new Me.metrics(this)), Me.conversations && this._extensions.push(this.conversations = null !== (se = this.conversations) && void 0 !== se ? se : new Me.conversations(this)), Me.productTours && this._extensions.push(this.productTours = new Me.productTours(this)), Me.heatmaps && this._extensions.push(this.heatmaps = new Me.heatmaps(this)), Me.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Me.webVitalsAutocapture(this)), Me.exceptionObserver && this._extensions.push(this.exceptionObserver = new Me.exceptionObserver(this)), Me.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Me.deadClicksAutocapture(this, Vl)), Me.toolbar && this._extensions.push(this.toolbar = null !== (Qe = this.toolbar) && void 0 !== Qe ? Qe : new Me.toolbar(this)), Me.experiments && this._extensions.push(this.experiments = null !== (xe = this.experiments) && void 0 !== xe ? xe : new Me.experiments(this)), Me.webMCP && this._extensions.push(this.webMCP = null !== (Re = this.webMCP) && void 0 !== Re ? Re : new Me.webMCP(this)), this._extensions.forEach((ee => {
            ee.initialize && qe.push((() => {
              var Pe;
              null === (Pe = ee.initialize) || void 0 === Pe || Pe.call(ee)
            }))
          })), qe.push((() => {
            if (this._pendingRemoteConfig) {
              const ee = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Pe => {
                var Ne;
                return null === (Ne = Pe.onRemoteConfig) || void 0 === Ne ? void 0 : Ne.call(Pe, ee)
              }))
            }
          })), this._processInitTaskQueue(qe, Ne)
        }
        _processInitTaskQueue(ee, Pe) {
          for (; ee.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Pe >= 30 && ee.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ee, Pe)
            }), 0));
            const Ne = ee.shift();
            if (Ne) try {
              Ne()
            } catch (ee) {
              UY.error("Error initializing extension:", ee)
            }
          }
          const Ne = Math.round(performance.now() - Pe);
          this.register_for_session({
            [WP]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [kP]: Ne
          }), this.config.__preview_deferred_init_extensions && UY.info(`PostHog extensions initialized (${Ne}ms)`)
        }
        _onRemoteConfig(ee) {
          if (!bP || !bP.body) return UY.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ee)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ee), this._lastRemoteConfig = ee, this.compression = void 0, ee.ok) {
            var Pe;
            const Ne = ee.config;
            Ne.supportedCompression && !this.config.disable_compression && (this.compression = RN(Ne.supportedCompression, us.GZipJS) ? us.GZipJS : RN(Ne.supportedCompression, us.Base64) ? us.Base64 : void 0), (null === (Pe = Ne.analytics) || void 0 === Pe ? void 0 : Pe.endpoint) && (this.analyticsDefaultEndpoint = Ne.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : rP
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ee), this._extensions.forEach((Pe => {
            var Ne;
            return null === (Ne = Pe.onRemoteConfig) || void 0 === Ne ? void 0 : Ne.call(Pe, ee)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ee) {
            UY.critical("`loaded` function failed", ee)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == eN ? void 0 : eN.hostname)) {
            const ee = eN.hostname,
              Pe = this.config.internal_or_test_user_hostname;
            ("string" == typeof Pe ? ee === Pe : Pe.test(ee)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new os(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ee;
          this.is_capturing() && this.config.request_batching && (null === (ee = this._requestQueue) || void 0 === ee || ee.enable())
        }
        _dom_loaded() {
          this.is_capturing() && EY(this.__request_queue, (ee => this._send_retriable_request(ee))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ee, Pe, Ne, Me, qe, ye;
          this._isPageUnloading = !0, null === (ee = this.surveys) || void 0 === ee || null === (Pe = ee.handlePageUnload) || void 0 === Pe || Pe.call(ee), null === (Ne = this.metrics) || void 0 === Ne || Ne.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(fP), null === (Me = this.logs) || void 0 === Me || Me.flushLogs("sendBeacon"), null === (qe = this._requestQueue) || void 0 === qe || qe.unload(), null === (ye = this._retryQueue) || void 0 === ye || ye.unload()) : this._shouldCapturePageleave() && this.capture(fP, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ee) {
          oQ(this, ee)
        }
        _send_retriable_request(ee, Pe) {
          this._retryQueue ? this._retryQueue.retriableRequest(ee, Pe) : this._send_request(Pe ? Xq(Xq({}, ee), {}, {
            transport: Pe
          }) : ee)
        }
        _execute_array(ee) {
          zx++;
          try {
            let Pe;
            const Ne = [],
              Me = [],
              qe = [];
            EY(ee, (ee => {
              if (ee)
                if (Pe = ee[0], dN(Pe)) qe.push(ee);
                else if (VN(ee)) try {
                ee.call(this)
              } catch (Pe) {
                UY.error("Error executing queued PostHog call", ee, Pe)
              } else dN(ee) && "alias" === Pe ? Ne.push(ee) : dN(ee) && -1 !== Pe.indexOf("capture") && VN(this[Pe]) ? qe.push(ee) : Me.push(ee)
            }));
            const ye = function(ee, Pe) {
              EY(ee, (function(ee) {
                try {
                  if (dN(ee[0])) {
                    let Ne = Pe;
                    TY(ee, (function(ee) {
                      Ne = Ne[ee[0]].apply(Ne, ee.slice(1))
                    }))
                  } else Pe[ee[0]].apply(Pe, ee.slice(1))
                } catch (Pe) {
                  UY.error("Error executing queued PostHog call", ee, Pe)
                }
              }))
            };
            ye(Ne, this), ye(Me, this), ye(qe, this)
          } finally {
            zx--
          }
        }
        push(Pe) {
          if (zx > 0 && dN(Pe) && jN(Pe[0])) {
            const Ne = ee.prototype[Pe[0]];
            VN(Ne) && Ne.apply(this, Pe.slice(1))
          } else this._execute_array([Pe])
        }
        get _facebookClickIdChannel() {
          return {
            property: ke,
            persistenceKey: De,
            cookieName: "_fbc",
            pattern: wx,
            register: (ee, Pe) => {
              var Ne;
              return null === (Ne = this.persistence) || void 0 === Ne ? void 0 : Ne.register({
                [De]: {
                  value: ee,
                  delivered: Pe
                }
              })
            },
            unregister: () => {
              var ee;
              return null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.unregister(De)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Je,
            persistenceKey: ve,
            cookieName: "_fbp",
            pattern: Ex,
            register: (ee, Pe) => {
              var Ne;
              return null === (Ne = this.persistence) || void 0 === Ne ? void 0 : Ne.register({
                [ve]: {
                  value: ee,
                  delivered: Pe
                }
              })
            },
            unregister: () => {
              var ee;
              return null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.unregister(ve)
            }
          }
        }
        _getPersistedMetaIdentifier(ee) {
          var Pe;
          const Ne = null === (Pe = this.persistence) || void 0 === Pe ? void 0 : Pe.get_property(ee.persistenceKey);
          return jN(Ne) && ee.pattern.test(Ne) ? {
            value: Ne,
            delivered: !1
          } : FN(Ne) && jN(Ne.value) && ee.pattern.test(Ne.value) ? {
            value: Ne.value,
            delivered: !0 === Ne.delivered
          } : void 0
        }
        _storeMetaIdentifier(ee, Pe, Ne) {
          return Pe === (null == Ne ? void 0 : Ne.value) ? {
            value: Pe,
            pending: !Ne.delivered
          } : (ee.register(Pe, !1), {
            value: Pe,
            pending: !0
          })
        }
        _readMetaCookie(ee) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Pe = OY(ee.cookieName);
          return jN(Pe) && ee.pattern.test(Pe) ? Pe : void 0
        }
        _updateFacebookClickId(ee, Pe, Ne, Me) {
          if (!this.persistence) return;
          const qe = this._facebookClickIdChannel;
          this.persistence.refreshKey(qe.persistenceKey);
          const ye = this._getPersistedMetaIdentifier(qe);
          if (Me) return void qe.unregister();
          if (Ne) return jN(Pe) && wx.test(Pe) ? this._storeMetaIdentifier(qe, Pe, ye) : void qe.unregister();
          const Ye = jN(ee) && Ux.test(ee) ? ee : void 0,
            te = this._readMetaCookie(qe);
          return te && ((ee, Pe, Ne) => {
            const Me = ee.split(".");
            if (Pe) return Me[3] === Pe;
            if (!Ne) return !0;
            const qe = Ne.value.split(".");
            return Me[3] === qe[3] || Number(Me[2]) > Number(qe[2])
          })(te, Ye, ye) ? this._storeMetaIdentifier(qe, te, ye) : Ye ? (null == ye ? void 0 : ye.value.split(".")[3]) === Ye ? {
            value: ye.value,
            pending: !ye.delivered
          } : this._storeMetaIdentifier(qe, `fb.1.${Date.now()}.${Ye}`, ye) : ye ? {
            value: ye.value,
            pending: !ye.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ee, Pe, Ne) {
          if (!this.persistence) return;
          const Me = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Me.persistenceKey);
          const qe = this._getPersistedMetaIdentifier(Me);
          if (Ne) return void Me.unregister();
          if (Pe) return jN(ee) && Ex.test(ee) ? this._storeMetaIdentifier(Me, ee, qe) : void Me.unregister();
          const ye = this._readMetaCookie(Me);
          return ye ? this._storeMetaIdentifier(Me, ye, qe) : qe ? {
            value: qe.value,
            pending: !qe.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ee, Pe) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ee.persistenceKey);
          const Ne = this._getPersistedMetaIdentifier(ee);
          (null == Ne ? void 0 : Ne.value) !== Pe || Ne.delivered || ee.register(Pe, !0)
        }
        capture(ee, Pe, Ne) {
          var Me, qe;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void UY.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (ZN(ee) || !jN(ee)) return void UY.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ee && this._inCookielessMode()) return;
          const ye = !this.config.opt_out_useragent_filter && this._is_bot();
          if (ye && !this.config.__preview_capture_bot_pageviews) return;
          const Ye = (null == Ne ? void 0 : Ne.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Ye ? void 0 : Ye.isRateLimited) return void UY.critical("This capture call is ignored due to client rate limiting.");
          let te;
          (null == Pe ? void 0 : Pe.$current_url) && !jN(null == Pe ? void 0 : Pe.$current_url) && (UY.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Pe || delete Pe.$current_url), "$exception" !== ee || (null == Ne ? void 0 : Ne._originatedFromCaptureException) || UY.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (te = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const le = new Date,
            se = (null == Ne ? void 0 : Ne.timestamp) || le,
            Qe = lq(null == Ne ? void 0 : Ne.uuid, Nt);
          let xe = {
            uuid: Qe,
            event: ee,
            properties: this.calculateEventProperties(ee, Pe || {}, se, Qe)
          };
          "$pageview" === ee && this.config.__preview_capture_bot_pageviews && ye && (xe.event = "$bot_pageview", xe.properties.$browser_type = "bot"), Ye && (xe.properties.$lib_rate_limit_remaining_tokens = Ye.remainingTokens);
          const Re = "$feature_flag_called" === ee && !1 === xe.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Ne ? void 0 : Ne.$set) && !Re && (xe.$set = null == Ne ? void 0 : Ne.$set);
          const Le = FN(null == Pe ? void 0 : Pe.$set) ? Pe.$set : void 0,
            me = dN(null == Pe ? void 0 : Pe.$unset) ? Pe.$unset : [],
            he = (null == Ne ? void 0 : Ne.$unset) || [],
            ue = ee => {
              var Pe;
              const Me = !!(null == Ne ? void 0 : Ne.$set) && ee in Ne.$set;
              return {
                hasProvided: Me || !!Le && ee in Le,
                provided: Me ? null == Ne || null === (Pe = Ne.$set) || void 0 === Pe ? void 0 : Pe[ee] : null == Le ? void 0 : Le[ee],
                unset: -1 !== me.indexOf(ee) || -1 !== he.indexOf(ee)
              }
            },
            He = ue(ke),
            Xe = ue(Je),
            de = [{
              channel: this._facebookClickIdChannel,
              hasProvided: He.hasProvided,
              update: this._updateFacebookClickId(null == te ? void 0 : te.fbclid, He.provided, He.hasProvided, He.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Xe.hasProvided,
              update: this._updateFacebookBrowserId(Xe.provided, Xe.hasProvided, Xe.unset)
            }];
          for (const {
              channel: ke,
              hasProvided: Je,
              update: ve
            }
            of de) ve && !0 === xe.properties.$process_person_profile && ve.pending && !Je && !Re && (xe.$set = Xq({
            [ke.property]: ve.value
          }, xe.$set));
          const Ve = null == Ne ? void 0 : Ne.$unset;
          Ve && (xe.$unset = Ve);
          const Fe = Re ? void 0 : this._calculate_set_once_properties(null == Ne ? void 0 : Ne.$set_once, ee !== iP, ee === IP);
          if (Fe && (xe.$set_once = Fe), (null == Ne ? void 0 : Ne._noTruncate) || (Se = this.config.properties_string_max_length, xe = function(ee, Pe) {
              const Ne = new Set;
              return function ee(Me, qe) {
                if (Me !== Object(Me)) return Pe ? Pe(Me) : Me;
                if (Ne.has(Me)) return;
                let ye;
                if (Ne.add(Me), dN(Me)) ye = [], EY(Me, (Pe => {
                  ye.push(ee(Pe))
                }));
                else {
                  const Pe = {};
                  TY(UN(Me) ? BY(Me) : Me, ((Me, qe) => {
                    Ne.has(Me) || (Pe[qe] = ee(Me, qe))
                  })), ye = Pe
                }
                return ye
              }(ee)
            }(xe, (ee => jN(ee) ? ee.slice(0, Se) : ee))), xe.timestamp = se, ZN(null == Ne ? void 0 : Ne.timestamp) || (xe.properties.$event_time_override_provided = !0, xe.properties.$event_time_override_system_time = le), Re && (xe.properties = function(ee) {
              let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Ne = {},
                Me = Pe => {
                  void 0 !== ee[Pe] && (Ne[Pe] = ee[Pe])
                };
              return hy.forEach(Me), Pe.forEach(Me), Ne
            }(xe.properties, Tx)), ee === Zs || ee === Ks) {
            const Ne = null == Pe ? void 0 : Pe[zs],
              Me = null == Pe ? void 0 : Pe[Ws];
            Lx({
              id: Ne,
              current_iteration: Me
            }), xe.$set = Xq(Xq({}, xe.$set), {}, {
              [ex({
                id: Ne,
                current_iteration: Me
              }, ee === Ks ? "responded" : "dismissed")]: !0
            })
          } else ee === Ss && (xe.$set = Xq(Xq({}, xe.$set), {}, {
            [ks]: (new Date).toISOString()
          }));
          var Se;
          if (ee === As) {
            const ee = null == Pe ? void 0 : Pe[Us];
            ee && (xe.$set = Xq(Xq({}, xe.$set), {}, {
              [`${ns}/${ee}`]: (new Date).toISOString()
            }))
          }
          const Ze = Xq(Xq({}, xe.properties.$set), xe.$set);
          if (SN(Ze) || this.setPersonPropertiesForFlags(Ze), !WN(this.config.before_send)) {
            const ee = this._runBeforeSend(xe);
            if (!ee) return;
            xe = ee, xe.uuid = lq(xe.uuid, Nt)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && nx(ee) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const je = de.filter((ee => {
            let {
              channel: Pe,
              update: Ne
            } = ee;
            var Me, qe, ye;
            const Ye = null !== (Me = null === (qe = xe.$set) || void 0 === qe ? void 0 : qe[Pe.property]) && void 0 !== Me ? Me : FN(null === (ye = xe.properties) || void 0 === ye ? void 0 : ye.$set) ? xe.properties.$set[Pe.property] : void 0;
            return (null == Ne ? void 0 : Ne.pending) && Ye === Ne.value
          }));
          this._internalEventEmitter.emit("eventCaptured", xe);
          const Ke = null !== (Me = null == Ne ? void 0 : Ne._url) && void 0 !== Me ? Me : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ze = "recordings" === (null == Ne ? void 0 : Ne._batchKey) || /\/s\/(?:\?|$)/.test(Ke),
            We = Xq(Xq(Xq({
              method: "POST",
              url: Ke,
              data: xe,
              compression: "best-available",
              preferSyncCompression: null == Ne ? void 0 : Ne.send_instantly,
              timestampMode: ze ? "body" : "capture-body",
              batchKey: null == Ne ? void 0 : Ne._batchKey
            }, ze && (null === (qe = xe.properties) || void 0 === qe ? void 0 : qe.$session_id) ? {
              batchGroup: xe.properties.$session_id + (xe.properties.$window_id ? `-${xe.properties.$window_id}` : "")
            } : {}), (null == Ne ? void 0 : Ne.transport) ? {
              transport: Ne.transport
            } : {}), je.length ? {
              fireCallbackOnDrop: !0,
              callback: ee => {
                if (ee.statusCode >= 200 && 300 > ee.statusCode)
                  for (const {
                      channel: Pe,
                      update: Ne
                    }
                    of je) this._markMetaIdentifierDelivered(Pe, Ne.value)
              }
            } : {});
          if (!this.config.request_batching || Ne && !(null == Ne ? void 0 : Ne._batchKey) || (null == Ne ? void 0 : Ne.send_instantly)) {
            var De;
            let ee;
            !We.transport && !We.callback && SN(null !== (De = this.config.request_headers) && void 0 !== De ? De : {}) && this._isPageUnloading && (ee = "sendBeacon"), this._send_retriable_request(We, ee)
          } else this._requestQueue.enqueue(We);
          return xe
        }
        _addCaptureHook(ee) {
          return this.on("eventCaptured", (Pe => ee(Pe.event, Pe)))
        }
        getExtension(ee) {
          var Pe;
          return null === (Pe = this._browserClientAdapter) || void 0 === Pe ? void 0 : Pe.getExtension(ee)
        }
        _getBrowserClientAdapter() {
          var ee;
          return null !== (ee = this._browserClientAdapter) && void 0 !== ee ? ee : this._browserClientAdapter = new jx(this)
        }
        _registerExtensionEventProperties(ee) {
          this._extensionEventPropertyProducers.push(ee);
          let Pe = !0;
          return () => {
            if (!Pe) return;
            Pe = !1;
            const Ne = this._extensionEventPropertyProducers.indexOf(ee); - 1 !== Ne && this._extensionEventPropertyProducers.splice(Ne, 1)
          }
        }
        _processCookieIdentityChange() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Pe, Ne, Me;
          return !!(null === (Pe = this.persistence) || void 0 === Pe ? void 0 : Pe.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Me = this.sessionPersistence) || void 0 === Me || Me.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Ne = this.featureFlags) || void 0 === Ne || Ne.reset(), ee && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ee, Pe, Ne, Me, ye) {
          if (Ne = Ne || new Date, !this.persistence || !this.sessionPersistence) return Pe;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Ye = ye ? void 0 : this.persistence.remove_event_timer(ee);
          let te = Xq({}, Pe);
          if (te.token = this.config.token, te.$config_defaults = this.config.defaults, this._inCookielessMode() && (te[zP] = !0), "$snapshot" === ee) {
            const ee = Xq(Xq({}, this.persistence.properties()), this.sessionPersistence.properties());
            return te.distinct_id = ee.distinct_id, (!jN(te.distinct_id) && !kN(te.distinct_id) || KN(te.distinct_id)) && UY.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), te
          }
          const le = function(ee, Pe, Ne) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var ye, Ye, te, le;
            if (!yN) return {};
            const se = ee ? [...Gl, ...Pe || []] : [],
              [Qe, xe] = OM(yN),
              [Re, Le] = function(ee) {
                for (let Pe = 0; eq.length > Pe; Pe++) {
                  const [Ne, Me, qe] = eq[Pe], ye = ee.match(Ne);
                  if (ye) {
                    const Pe = qe && ee.match(qe) || ye;
                    return [Me, (null == Pe ? void 0 : Pe[1]) || ""]
                  }
                }
                return ["", ""]
              }(yN),
              me = function() {
                const ee = "u" > typeof navigator ? navigator : void 0;
                return (null == ee ? void 0 : ee.brave) ? {
                  brave: !0
                } : {}
              }(),
              he = {};
            ZN(Ne) || (he.detectGoogleSearchApp = Ne);
            const ue = {},
              He = null === (ye = navigator) || void 0 === ye || null === (ye = ye.userAgentData) || void 0 === ye ? void 0 : ye.platform,
              Xe = null === (Ye = navigator) || void 0 === Ye ? void 0 : Ye.maxTouchPoints,
              de = null == OP || null === (te = OP.screen) || void 0 === te ? void 0 : te.width,
              Ve = null == OP || null === (le = OP.screen) || void 0 === le ? void 0 : le.height,
              Fe = null == OP ? void 0 : OP.devicePixelRatio;
            ZN(He) || (ue.userAgentDataPlatform = He), ZN(Xe) || (ue.maxTouchPoints = Xe), ZN(de) || (ue.screenWidth = de), ZN(Ve) || (ue.screenHeight = Ve), ZN(Fe) || (ue.devicePixelRatio = Fe);
            const Se = oY(rY({
              $os: Qe,
              $os_version: xe,
              $browser: CM(yN, navigator.vendor, me, he),
              $webview_app: Re,
              $webview_app_version: Le,
              $device: cM(yN),
              $device_type: aM(yN, ue),
              $timezone: pl(),
              $timezone_offset: Ns()
            }), {
              $current_url: ol(Me ? Qq(null == eN ? void 0 : eN.href) : null == eN ? void 0 : eN.href, se, Bl),
              $host: null == eN ? void 0 : eN.host,
              $pathname: null == eN ? void 0 : eN.pathname,
              $raw_user_agent: yN.length > 1e3 ? yN.substring(0, 997) + "..." : yN,
              $browser_version: IM(yN, navigator.vendor, me, he),
              $browser_language: Ol(),
              $browser_language_prefix: cl(),
              $screen_height: null == OP ? void 0 : OP.screen.height,
              $screen_width: null == OP ? void 0 : OP.screen.width,
              $viewport_height: null == OP ? void 0 : OP.innerHeight,
              $viewport_width: null == OP ? void 0 : OP.innerWidth,
              $lib: qe.LIB_NAME,
              $lib_version: qe.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return qe.SDK_DIST_CHANNEL && (Se.$sdk_dist_channel = qe.SDK_DIST_CHANNEL), Se
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ee,
              windowId: Pe
            } = this.sessionManager.checkAndGetSessionAndWindowId(ye, Ne.getTime(), !0);
            te.$session_id = ee, te.$window_id = Pe
          }
          this.sessionPropsManager && oY(te, this.sessionPropsManager.getSessionProps());
          try {
            var se;
            if (this.sessionRecording) {
              const Pe = this.sessionRecording.sdkDebugProperties,
                Ne = !this._replayDebugPropertiesPaused && nx(ee);
              for (const ee in Pe)(Ne || RN(px, ee)) && (te[ee] = Pe[ee])
            }
            te.$sdk_debug_retry_queue_size = null === (se = this._retryQueue) || void 0 === se ? void 0 : se.length
          } catch (ee) {
            te.$sdk_debug_error_capturing_properties = String(ee)
          }
          let Qe;
          if (this.requestRouter.region === tx && (te.$lib_custom_api_host = this.config.api_host), Qe = "$pageview" !== ee || ye ? "$pageleave" !== ee || ye ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Ne) : this.pageViewManager.doPageView(Ne, Me), te = oY(te, Qe), "$pageview" === ee && bP && (te.title = bP.title), !ZN(Ye)) {
            const ee = Ne.getTime() - Ye;
            te.$duration = parseFloat((ee / 1e3).toFixed(3))
          }
          yN && this.config.opt_out_useragent_filter && (te.$browser_type = this._is_bot() ? "bot" : "browser");
          const xe = this.persistence.properties(),
            Re = this.sessionPersistence.properties(),
            Le = te.$groups,
            me = xe.$groups;
          FN(Le) && !SN(Le) && (te.$groups = Xq(Xq({}, FN(me) ? me : {}), Le)), TY(["$referrer", "$referring_domain"], (ee => {
            ee in xe && delete Re[ee]
          }));
          const he = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const qe of this._extensionEventPropertyProducers.slice()) try {
              oY(he, qe())
            } catch (ee) {
              UY.error("Failed to produce browser extension event properties", ee)
            }
          te = oY({}, le, xe, Re, Xq(Xq({}, he), te)), te.$is_identified = this._isIdentified(), dN(this.config.property_denylist) ? TY(this.config.property_denylist, (function(ee) {
            delete te[ee]
          })) : UY.error(vx + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const ue = this.config.sanitize_properties;
          ue && (UY.error(Jx), te = ue(te, ee));
          const He = this._hasPersonProcessing();
          return te.$process_person_profile = He, He && !ye && this._requirePersonProcessing("_calculate_event_properties"), te
        }
        _calculate_set_once_properties(ee) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Me;
          if (!this.persistence || !this._hasPersonProcessing()) return ee;
          if (this._personProcessingSetOncePropertiesSent && !Ne) return ee;
          const qe = this.persistence.get_initial_props(),
            ye = null === (Me = this.sessionPropsManager) || void 0 === Me ? void 0 : Me.getSetOnceProps();
          let Ye = oY({}, qe, ye || {}, ee || {});
          const te = this.config.sanitize_properties;
          return te && (UY.error(Jx), Ye = te(Ye, "$set_once")), Pe && (this._personProcessingSetOncePropertiesSent = !0), SN(Ye) ? void 0 : Ye
        }
        register(ee, Pe) {
          var Ne;
          null === (Ne = this.persistence) || void 0 === Ne || Ne.register(ee, Pe)
        }
        register_once(ee, Pe, Ne) {
          var Me;
          null === (Me = this.persistence) || void 0 === Me || Me.register_once(ee, Pe, Ne)
        }
        register_for_session(ee) {
          var Pe, Ne;
          null === (Pe = this.persistence) || void 0 === Pe || Pe.syncCookieProperties(), this._processCookieIdentityChange(), null === (Ne = this.sessionPersistence) || void 0 === Ne || Ne.register(ee), Object.keys(ee).forEach((ee => this._sessionRegisteredPropKeys.add(ee))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ee) {
          var Pe;
          null === (Pe = this.persistence) || void 0 === Pe || Pe.unregister(ee)
        }
        unregister_for_session(ee) {
          var Pe;
          null === (Pe = this.sessionPersistence) || void 0 === Pe || Pe.unregister(ee), this._sessionRegisteredPropKeys.delete(ee), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ee, Pe) {
          this.register({
            [ee]: Pe
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ee => {
            var Pe;
            null === (Pe = this.sessionPersistence) || void 0 === Pe || Pe.unregister(ee)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ee;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ee = this.sessionPersistence) || void 0 === ee ? void 0 : ee._disabled) || !Zt._is_supported()) return void Zt._remove(this._sessionRegisteredPropertiesStorageKey);
          const Pe = [];
          this._sessionRegisteredPropKeys.forEach((ee => Pe.push(ee))), Pe.length > 0 ? Zt._set(this._sessionRegisteredPropertiesStorageKey, Pe) : Zt._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ee, Pe) {
          var Ne;
          return null === (Ne = this.featureFlags) || void 0 === Ne ? void 0 : Ne.getFeatureFlag(ee, Pe)
        }
        getFeatureFlagPayload(ee) {
          var Pe;
          return null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.getFeatureFlagPayload(ee)
        }
        getFeatureFlagResult(ee, Pe) {
          var Ne;
          return null === (Ne = this.featureFlags) || void 0 === Ne ? void 0 : Ne.getFeatureFlagResult(ee, Pe)
        }
        getAllFeatureFlags() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.getAllFeatureFlags()) && void 0 !== ee ? ee : []
        }
        isFeatureEnabled(ee, Pe) {
          var Ne, Me;
          return null !== (Ne = null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.isFeatureEnabled(ee, Pe)) && void 0 !== Ne ? Ne : null == Pe ? void 0 : Pe.defaultValue
        }
        reloadFeatureFlags() {
          var ee;
          null === (ee = this.featureFlags) || void 0 === ee || ee.reloadFeatureFlags()
        }
        updateFlags(ee, Pe, Ne) {
          var Me;
          null === (Me = this.featureFlags) || void 0 === Me || Me.updateFlags(ee, Pe, Ne)
        }
        updateEarlyAccessFeatureEnrollment(ee, Pe, Ne) {
          var Me;
          null === (Me = this.featureFlags) || void 0 === Me || Me.updateEarlyAccessFeatureEnrollment(ee, Pe, Ne)
        }
        getEarlyAccessFeatures(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          var Me;
          return null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.getEarlyAccessFeatures(ee, Pe, Ne)
        }
        on(ee, Pe) {
          return this._internalEventEmitter.on(ee, Pe)
        }
        onFeatureFlags(ee) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ee) : (ee([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ee) {
          return this.surveys ? this.surveys.onSurveysLoaded(ee) : (ee([], {
            isLoaded: !1,
            error: Dx
          }), () => {})
        }
        onSessionId(ee) {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = this.sessionManager) || void 0 === Ne ? void 0 : Ne.onSessionId(ee)) && void 0 !== Pe ? Pe : () => {}
        }
        getSurveys(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ee, Pe) : ee([], {
            isLoaded: !1,
            error: Dx
          })
        }
        getActiveMatchingSurveys(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ee, Pe) : ee([], {
            isLoaded: !1,
            error: Dx
          })
        }
        onActiveMatchingSurveysChanged(ee) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ee) : (ee([], {
            isLoaded: !1,
            error: Dx
          }), () => {})
        }
        renderSurvey(ee, Pe) {
          var Ne;
          null === (Ne = this.surveys) || void 0 === Ne || Ne.renderSurvey(ee, Pe)
        }
        displaySurvey(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hx;
          var Ne;
          null === (Ne = this.surveys) || void 0 === Ne || Ne.displaySurvey(ee, Pe)
        }
        cancelPendingSurvey(ee) {
          var Pe;
          null === (Pe = this.surveys) || void 0 === Pe || Pe.cancelPendingSurvey(ee)
        }
        canRenderSurvey(ee) {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = this.surveys) || void 0 === Ne ? void 0 : Ne.canRenderSurvey(ee)) && void 0 !== Pe ? Pe : {
            visible: !1,
            disabledReason: Dx
          }
        }
        canRenderSurveyAsync(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Ne, Me;
          return null !== (Ne = null === (Me = this.surveys) || void 0 === Me ? void 0 : Me.canRenderSurveyAsync(ee, Pe)) && void 0 !== Ne ? Ne : Promise.resolve({
            visible: !1,
            disabledReason: Dx
          })
        }
        _validateIdentifyId(ee) {
          return !ee || KN(ee) ? (UY.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ee ? (UY.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ee.toLowerCase()) && !["undefined", "null"].includes(ee.toLowerCase()) || (UY.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ee, Pe, Ne) {
          if (!this.__loaded || !this.persistence) return UY.uninitializedWarning("posthog.identify");
          if (kN(ee) && (ee = ee.toString(), UY.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ee)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Me = this.get_distinct_id(),
            qe = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Me,
            ye = this._processCookieIdentityChange(!1),
            Ye = this.persistence._beginCookieSyncSuppression();
          let te = !1;
          try {
            const Me = this.get_distinct_id();
            this.register({
              $user_id: ee
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Me
            }, ""), ee !== Me && ee !== this.get_property("__alias") && (this.unregister(ze), this.register({
              distinct_id: ee
            }));
            const Ye = (this.persistence.get_property("$user_state") || "anonymous") === gP,
              se = ee !== Me,
              Qe = !se && Ye;
            if (se && Ye) {
              var le;
              const qe = this.config.reuseAnonymousId ? {
                distinct_id: ee
              } : {
                distinct_id: ee,
                $anon_distinct_id: Me
              };
              this.persistence.set_property(XP, GP), this.setPersonPropertiesForFlags({
                $set: Pe || {},
                $set_once: Ne || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", qe, {
                $set: Pe || {},
                $set_once: Ne || {}
              }) && (this._cachedPersonProperties = Yx(ee, Pe, Ne)), null === (le = this.featureFlags) || void 0 === le || le.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Me)
            } else if (Qe) {
              this.persistence.set_property(XP, GP);
              const Me = Pe || {},
                qe = Ne || {};
              this.setPersonPropertiesForFlags({
                $set: Me,
                $set_once: qe
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Me,
                $set_once: qe
              }) && (this._cachedPersonProperties = Yx(ee, Pe, Ne))
            } else(Pe || Ne) && this.setPersonProperties(Pe, Ne);
            se || qe || ye ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(ue)) : Qe && (Pe || Ne) && this.reloadFeatureFlags(), te = !0
          } finally {
            Ye && this.persistence._endCookieSyncSuppression(te)
          }
        }
        setPersonProperties(ee, Pe) {
          if (!ee && !Pe) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Ne = Yx(this.get_distinct_id(), ee, Pe);
          this._cachedPersonProperties !== Ne ? (this.setPersonPropertiesForFlags({
            $set: ee || {},
            $set_once: Pe || {}
          }, !0), this.capture("$set", {
            $set: ee || {},
            $set_once: Pe || {}
          }) && (this._cachedPersonProperties = Ne)) : UY.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ee) {
          var Pe;
          const Ne = (dN(ee) ? ee : [ee]).filter((ee => jN(ee) && ee.length > 0));
          0 !== Ne.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Pe = this.featureFlags) || void 0 === Pe || Pe.unsetPersonPropertiesForFlags(Ne, !0), this.capture("$set", {
            $unset: Ne
          }), this._cachedPersonProperties = null)
        }
        group(ee, Pe, Ne) {
          var Me;
          if (!ee || !Pe) return void UY.error("posthog.group requires a group type and group key");
          null === (Me = this.persistence) || void 0 === Me || Me.syncCookieProperties(), this._processCookieIdentityChange();
          const qe = this.getGroups(),
            ye = qe[ee] !== Pe;
          if (ye && this.resetGroupPropertiesForFlags(ee), this.register({
              $groups: Xq(Xq({}, qe), {}, {
                [ee]: Pe
              })
            }), (ye || Ne) && this._hasPersonProcessing()) {
            const Me = {
              $group_type: ee,
              $group_key: Pe
            };
            Ne && (Me.$group_set = Ne), this.capture(iP, Me)
          }
          Ne && this.setGroupPropertiesForFlags({
            [ee]: Ne
          }), ye && !Ne && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ee) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ne;
          null === (Ne = this.featureFlags) || void 0 === Ne || Ne.setPersonPropertiesForFlags(ee, Pe)
        }
        resetPersonPropertiesForFlags() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Pe;
          null === (Pe = this.featureFlags) || void 0 === Pe || Pe.resetPersonPropertiesForFlags(ee)
        }
        setGroupPropertiesForFlags(ee) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ne;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Ne = this.featureFlags) || void 0 === Ne || Ne.setGroupPropertiesForFlags(ee, Pe))
        }
        resetGroupPropertiesForFlags(ee) {
          var Pe;
          null === (Pe = this.featureFlags) || void 0 === Pe || Pe.resetGroupPropertiesForFlags(ee)
        }
        reset(ee) {
          const Pe = JN(ee) ? ee : null == ee ? void 0 : ee.resetDeviceID,
            Ne = JN(ee) || null == ee ? void 0 : ee.bootstrap;
          this._reset(Pe, !1, Ne)
        }
        _reset(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          var Me, qe, ye, Ye, te, le;
          if (UY.info("reset"), !this.__loaded) return UY.uninitializedWarning("posthog.reset");
          const se = null == Ne ? void 0 : Ne.sessionID;
          this.config.bootstrap = Ne || (null === (Me = this._originalUserConfig) || void 0 === Me ? void 0 : Me.bootstrap) || {}, null === (qe = this.featureFlags) || void 0 === qe || null === (ye = qe.updateConfig) || void 0 === ye || ye.call(qe, this.config, this._shouldDisableFlags());
          const Qe = this.get_property(je),
            xe = this.get_property(Ke),
            Re = this.get_property(Be);
          null === (Ye = this.sessionRecording) || void 0 === Ye || Ye.flushBeforeIdentityReset();
          const Le = this.is_capturing();
          Pe || this.consent.reset(), Pe || !Le || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const me = null === (te = this.persistence) || void 0 === te || null === (le = te._beginCookieSyncSuppression) || void 0 === le ? void 0 : le.call(te),
            he = this._isConsentTransition;
          this._isConsentTransition = he || Pe;
          let ue = !1;
          try {
            var He, Xe, de, Ve, Fe, Se, Ze, ze, We, ke, De, Je, ve;
            if (null === (He = this.persistence) || void 0 === He || He.clear(), null === (Xe = this.sessionPersistence) || void 0 === Xe || Xe.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), ZN(Re) || null === (ke = this.persistence) || void 0 === ke || ke.register({
                $session_recording_remote_config: Re
              }), null === (de = this.surveys) || void 0 === de || de.reset(), null === (Ve = this.featureFlags) || void 0 === Ve || Ve.reset(), null === (Fe = this.conversations) || void 0 === Fe || Fe.reset(), null === (Se = this.logs) || void 0 === Se || Se.reset(), null === (Ze = this.metrics) || void 0 === Ze || Ze.reset(), null === (ze = this.persistence) || void 0 === ze || ze.set_property("$user_state", "anonymous"), null === (We = this.sessionManager) || void 0 === We || We.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: KP,
              $device_id: null
            }, "");
            else {
              const Pe = this.config.get_device_id(Nt());
              this.register_once({
                distinct_id: Pe,
                $device_id: ee ? Pe : Qe
              }, ""), ee || ZN(xe) || this.register({
                [Ke]: xe
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Ne && (Ne.distinctID && !this._inCookielessMode() && (null === (ve = this.persistence) || void 0 === ve || ve.set_property("$user_state", Ne.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Ne.distinctID
              })), null === (De = this.featureFlags) || void 0 === De || De.initialize(), !WN(se) && !(null === (Je = this.sessionManager) || void 0 === Je ? void 0 : Je.setBootstrapSessionId(se, !0)))) {
              const ee = Xq({}, Ne);
              delete ee.sessionID, this.config.bootstrap = ee
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, ue = !0
          } finally {
            var pe, Ae;
            this._isConsentTransition = he, me && (null === (pe = this.persistence) || void 0 === pe || null === (Ae = pe._endCookieSyncSuppression) || void 0 === Ae || Ae.call(pe, ue))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ee) {
          var Pe = this;
          return rN((function*() {
            if (!Pe.__loaded) return void UY.uninitializedWarning("posthog.shutdown");
            Pe._isShutdown = !0, clearTimeout(Pe._extensionInitTimeout), Pe._extensionInitTimeout = void 0;
            const ee = Pe._featureFlagsReloadingUnsubscribe;
            Pe._featureFlagsReloadingUnsubscribe = void 0;
            for (const Ne of [() => {
                var ee;
                return null === (ee = Pe.sessionRecording) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Pe.logs) || void 0 === ee ? void 0 : ee.flushLogs("sendBeacon")
              }, () => {
                var ee;
                return null === (ee = Pe.metrics) || void 0 === ee ? void 0 : ee.flush("sendBeacon")
              }, () => {
                var ee;
                return null === (ee = Pe.metrics) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Pe.logs) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Pe.surveys) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Pe.autocapture) || void 0 === ee ? void 0 : ee.dispose()
              }, () => null == ee ? void 0 : ee(), () => {
                var ee;
                return null === (ee = Pe._requestQueue) || void 0 === ee ? void 0 : ee.unload()
              }, () => {
                var ee;
                return null === (ee = Pe._retryQueue) || void 0 === ee ? void 0 : ee.unload()
              }, () => {
                var ee;
                return null === (ee = Pe.featureFlags) || void 0 === ee ? void 0 : ee.destroy()
              }, () => {
                var ee;
                return null === (ee = Pe.persistence) || void 0 === ee ? void 0 : ee.destroy()
              }, () => {
                var ee;
                return null === (ee = Pe.sessionPersistence) || void 0 === ee ? void 0 : ee.destroy()
              }]) try {
              const ee = Ne();
              ee && VN(ee.then) && ee.then(void 0, (ee => {
                UY.error("Error during shutdown", ee)
              }))
            } catch (ee) {
              UY.error("Error during shutdown", ee)
            }
          }))()
        }
        setIdentity(ee, Pe) {
          var Ne;
          delete this.config.identity_claims, this.config.identity_distinct_id = ee, this.config.identity_hash = Pe, this.alias(ee), null === (Ne = this.conversations) || void 0 === Ne || Ne._onIdentityChanged()
        }
        clearIdentity() {
          var ee;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ee = this.conversations) || void 0 === ee || ee._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ee, Pe;
          return null !== (ee = null === (Pe = this.sessionManager) || void 0 === Pe ? void 0 : Pe.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ee ? ee : ""
        }
        get_session_replay_url(ee) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Pe,
            sessionStartTimestamp: Ne
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Me = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Pe}`);
          if ((null == ee ? void 0 : ee.withTimestamp) && Ne) {
            var qe;
            const Pe = null !== (qe = ee.timestampLookBack) && void 0 !== qe ? qe : 10;
            if (!Ne) return Me;
            Me += `?t=${Math.max(Math.floor(((new Date).getTime()-Ne)/1e3)-Pe,0)}`
          }
          return Me
        }
        alias(ee, Pe) {
          return ee === this.get_property("$people_distinct_id") ? (UY.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (ZN(Pe) && (Pe = this.get_distinct_id()), ee !== Pe ? (this._register_single(ze, ee), this.capture("$create_alias", {
            alias: ee,
            distinct_id: Pe
          })) : (UY.warn("alias matches current distinct_id - skipping api call."), this.identify(ee), -1)) : void 0
        }
        set_config(ee) {
          const Pe = Xq({}, this.config);
          if (FN(ee)) {
            var Ne, Me, qe, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue;
            oY(this.config, Bx(ee));
            const Fe = this._is_persistence_disabled();
            if (this.persistence) {
              const ee = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var He, Xe;
              if (ee && this.sessionPersistence !== this.persistence && (null === (He = this.sessionPersistence) || void 0 === He || He.remove(), null === (Xe = this.sessionPersistence) || void 0 === Xe || Xe.destroy()), this.persistence.update_config(this.config, Pe, Fe), ee) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new hs(Xq(Xq({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Fe, !1);
              else {
                var de;
                null === (de = this.sessionPersistence) || void 0 === de || de.update_config(Xq(Xq({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Xq(Xq({}, Pe), {}, {
                  persistence: "sessionStorage"
                }), Fe)
              }
            }
            const Se = this._checkLocalStorageForDebug(this.config.debug);
            var Ve;
            JN(Se) && (this.config.debug = Se), JN(this.config.debug) && (this.config.debug ? (ye.DEBUG = !0, st._is_supported() && st._set("ph_debug", !0), UY.info("set_config", {
              config: ee,
              oldConfig: Pe,
              newConfig: Xq({}, this.config)
            })) : (ye.DEBUG = !1, st._is_supported() && st._remove("ph_debug"))), null === (Ne = this.featureFlags) || void 0 === Ne || null === (Me = Ne.updateConfig) || void 0 === Me || Me.call(Ne, this.config, this._shouldDisableFlags()), null === (qe = this.exceptionObserver) || void 0 === qe || qe.onConfigChange(), null === (Ye = this.exceptions) || void 0 === Ye || Ye.onConfigChange(), null === (te = this.metrics) || void 0 === te || te.onConfigChange(), null === (le = this.webMCP) || void 0 === le || le.startIfEnabled(), null === (se = this.sessionRecording) || void 0 === se || se.startIfEnabledOrStop(), null === (Qe = this.tracingHeaders) || void 0 === Qe || Qe.startIfEnabledOrStop(), null === (xe = this.autocapture) || void 0 === xe || xe.startIfEnabled(), null === (Re = this.heatmaps) || void 0 === Re || Re.startIfEnabled(), ("capture_pageview" in ee || "disable_capture_url_hashes" in ee) && (null === (Ve = this.historyAutocapture) || void 0 === Ve || Ve.startIfEnabledOrStop()), null === (Le = this.exceptionObserver) || void 0 === Le || Le.startIfEnabledOrStop(), null === (me = this.deadClicksAutocapture) || void 0 === me || me.startIfEnabledOrStop(), null === (he = this.surveys) || void 0 === he || he.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (ue = this.externalIntegrations) || void 0 === ue || ue.startIfEnabledOrStop(), !Pe.segment && this.config.segment && this.persistence && Zl(this, Wx, !1)
          }
        }
        _overrideSDKInfo(ee, Pe) {
          ye.LIB_NAME = ee, ye.LIB_VERSION = Pe
        }
        startSessionRecording(ee) {
          const Pe = !0 === ee,
            Ne = {
              sampling: Pe || !!(null == ee ? void 0 : ee.sampling),
              linked_flag: Pe || !!(null == ee ? void 0 : ee.linked_flag),
              url_trigger: Pe || !!(null == ee ? void 0 : ee.url_trigger),
              event_trigger: Pe || !!(null == ee ? void 0 : ee.event_trigger)
            };
          var Me, qe, ye, Ye, te;
          Object.values(Ne).some(Boolean) && (null === (Me = this.sessionManager) || void 0 === Me || Me.checkAndGetSessionAndWindowId(), Ne.sampling && (null === (qe = this.sessionRecording) || void 0 === qe || qe.overrideSampling()), Ne.linked_flag && (null === (ye = this.sessionRecording) || void 0 === ye || ye.overrideLinkedFlag()), Ne.url_trigger && (null === (Ye = this.sessionRecording) || void 0 === Ye || Ye.overrideTrigger("url")), Ne.event_trigger && (null === (te = this.sessionRecording) || void 0 === te || te.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ee;
          return !!(null === (ee = this.sessionRecording) || void 0 === ee ? void 0 : ee.started)
        }
        captureException(ee, Pe) {
          try {
            if (!this.exceptions) return;
            const Ne = this.exceptions.buildProperties(ee, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Xq(Xq({}, Ne), Pe))
          } catch (ee) {
            return
          }
        }
        addExceptionStep(ee, Pe) {
          var Ne;
          null === (Ne = this.exceptions) || void 0 === Ne || Ne.addExceptionStep(ee, Pe)
        }
        captureLog(ee) {
          var Pe;
          null === (Pe = this.logs) || void 0 === Pe || Pe.captureLog(ee)
        }
        get logger() {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = this.logs) || void 0 === Ne ? void 0 : Ne.logger) && void 0 !== Pe ? Pe : ee._noopLogger
        }
        startExceptionAutocapture(ee) {
          this.set_config({
            capture_exceptions: null == ee || ee
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ee) {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = this.toolbar) || void 0 === Ne ? void 0 : Ne.loadToolbar(ee)) && void 0 !== Pe && Pe
        }
        get_property(ee) {
          var Pe;
          return null === (Pe = this.persistence) || void 0 === Pe ? void 0 : Pe.props[ee]
        }
        getSessionProperty(ee) {
          var Pe;
          return null === (Pe = this.sessionPersistence) || void 0 === Pe ? void 0 : Pe.props[ee]
        }
        toString() {
          var ee;
          let Pe = null !== (ee = this.config.name) && void 0 !== ee ? ee : ox;
          return Pe !== ox && (Pe = "posthog." + Pe), Pe
        }
        _isIdentified() {
          var ee, Pe;
          return "identified" === (null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.get_property("$user_state")) || "identified" === (null === (Pe = this.sessionPersistence) || void 0 === Pe ? void 0 : Pe.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ee, Pe;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && SN(this.getGroups()) && !(null === (ee = this.persistence) || void 0 === ee || null === (ee = ee.props) || void 0 === ee ? void 0 : ee.__alias) && !(null === (Pe = this.persistence) || void 0 === Pe || null === (Pe = Pe.props) || void 0 === Pe ? void 0 : Pe.$epp))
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
        _requirePersonProcessing(ee) {
          return "never" === this.config.person_profiles ? (UY.error(ee + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(jP, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ee = this.consent.isOptedOut();
          return this.config.disable_persistence || ee && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ee, Pe;
          const Ne = this._is_persistence_disabled();
          var Me, qe, ye;
          return this.is_capturing() || null === (Me = this.logs) || void 0 === Me || Me._onOptOut(), (null === (ee = this.persistence) || void 0 === ee ? void 0 : ee._disabled) !== Ne && (null === (qe = this.persistence) || void 0 === qe || qe.set_disabled(Ne)), (null === (Pe = this.sessionPersistence) || void 0 === Pe ? void 0 : Pe._disabled) !== Ne && (null === (ye = this.sessionPersistence) || void 0 === ye || ye.set_disabled(Ne)), this._persistSessionRegisteredPropKeys(), Ne
        }
        opt_in_capturing(Pe) {
          var Ne;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Me, qe, ye, Ye, te, le;
              null === (Me = this.sessionRecording) || void 0 === Me || Me.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (qe = this.sessionManager) || void 0 === qe || qe.destroy(), null === (ye = this.pageViewManager) || void 0 === ye || ye.destroy(), this.sessionManager = new cQ(this), this.pageViewManager = new Wl(this), this.persistence && (this.sessionPropsManager = new fQ(this, this.sessionManager, this.persistence));
              const Pe = null !== (Ye = null === (te = this.config.__extensionClasses) || void 0 === te ? void 0 : te.sessionRecording) && void 0 !== Ye ? Ye : null === (le = ee.__defaultExtensionClasses) || void 0 === le ? void 0 : le.sessionRecording;
              var se, Qe;
              Pe && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Pe(this)), this._lastRemoteConfig && (null === (se = this.sessionRecording) || void 0 === se || null === (Qe = se.onRemoteConfig) || void 0 === Qe || Qe.call(se, this._lastRemoteConfig)))
            }
            var xe, Re;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Ne = this.sessionRecording) || void 0 === Ne || Ne.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (xe = this.surveys) || void 0 === xe || xe.loadIfEnabled()), (ZN(null == Pe ? void 0 : Pe.captureEventName) || (null == Pe ? void 0 : Pe.captureEventName)) && this.capture(null !== (Re = null == Pe ? void 0 : Pe.captureEventName) && void 0 !== Re ? Re : "$opt_in", null == Pe ? void 0 : Pe.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else UY.warn(kx)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : UY.warn(kx)
        }
        _enterCookielessMode() {
          var ee, Pe;
          const Ne = this.sessionRecording;
          null == Ne || Ne.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: KP,
            $device_id: null
          }), this._removeExtension(Ne), this.sessionRecording = void 0, null === (ee = this.sessionManager) || void 0 === ee || ee.destroy(), null === (Pe = this.pageViewManager) || void 0 === Pe || Pe.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ee = this.consent.consent;
          return 1 === ee ? "granted" : 0 === ee ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return aP ? aQ(aP, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          bP && ("visible" === bP.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(CP, {
            title: bP.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (bP.removeEventListener(Fe, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), IY(bP, Fe, this._visibilityStateListener)))
        }
        debug(ee) {
          !1 === ee ? (null == OP || OP.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == OP || OP.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ee = this._originalUserConfig || {};
          return "advanced_disable_flags" in ee ? !!ee.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (UY.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ee, Pe, Ne, Me, qe) {
            const ye = Pe in ee && !WN(ee[Pe]),
              Ye = Ne in ee && !WN(ee[Ne]);
            return ye ? ee[Pe] : !!Ye && (qe && qe.warn(`Config field '${Ne}' is deprecated. Please use '${Pe}' instead. The old field will be removed in a future major version.`), ee[Ne])
          }(ee, "advanced_disable_flags", "advanced_disable_decide", 0, UY)
        }
        _runBeforeSend(ee) {
          var Pe;
          if (WN(this.config.before_send)) return ee;
          const Ne = Object.keys(null !== (Pe = ee.properties) && void 0 !== Pe ? Pe : {}).filter(pN),
            Me = dN(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let qe = ee;
          for (const ye of Me) try {
            if (qe = ye(qe), WN(qe)) {
              const Pe = `Event '${ee.event}' was rejected in beforeSend function`;
              return vN(ee.event) ? UY.warn(`${Pe}. This can cause unexpected behavior.`) : UY.info(Pe), null
            }
            qe.properties && !SN(qe.properties) || UY.warn(`Event '${ee.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Pe) {
            return UY.error(`Error in beforeSend function for event '${ee.event}':`, Pe), null
          }
          for (const ye of Ne)
            if (qe.properties && WN(qe.properties[ye])) return UY.warn(`Event '${ee.event}' had its '${ye}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return qe
        }
        getPageViewId() {
          var ee;
          return null === (ee = this.pageViewManager._currentPageview) || void 0 === ee ? void 0 : ee.pageViewId
        }
        captureTraceFeedback(ee, Pe) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ee),
            $ai_feedback_text: Pe
          })
        }
        captureTraceMetric(ee, Pe, Ne) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ee),
            $ai_metric_name: Pe,
            $ai_metric_value: String(Ne)
          })
        }
        _checkLocalStorageForDebug(ee) {
          const Pe = JN(ee) && !ee,
            Ne = st._is_supported() && "true" === st._get("ph_debug");
          return !Pe && (!!Ne || ee)
        }
      };
    fx.__defaultExtensionClasses = {}, fx._noopLogger = (() => {
        const ee = () => {};
        return {
          trace: ee,
          debug: ee,
          info: ee,
          warn: ee,
          error: ee,
          fatal: ee
        }
      })(),
      function(ee, Pe) {
        for (let Ne = 0; Pe.length > Ne; Ne++) ee.prototype[Pe[Ne]] = GY(ee.prototype[Pe[Ne]])
      }(fx, ["identify"]);
    var Ix = class {
      constructor(ee) {
        this.disabled = !1 === ee;
        const Pe = FN(ee) ? ee : {};
        this.thresholdPx = Pe.threshold_px || 30, this.timeoutMs = Pe.timeout_ms || 1e3, this.clickCount = Pe.click_count || 3, this.clicks = []
      }
      isRageClick(ee, Pe, Ne) {
        if (this.disabled) return !1;
        const Me = this.clicks[this.clicks.length - 1];
        if (Me && Math.abs(ee - Me.x) + Math.abs(Pe - Me.y) < this.thresholdPx && this.timeoutMs > Ne - Me.timestamp) {
          if (this.clicks.push({
              x: ee,
              y: Pe,
              timestamp: Ne
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ee,
          y: Pe,
          timestamp: Ne
        }];
        return !1
      }
    };
    const ix = "$copy_autocapture",
      Ox = wY("[AutoCapture]");

    function cx(ee, Pe) {
      return Pe.length > ee ? Pe.slice(0, ee) + "..." : Pe
    }

    function ax(ee) {
      if (ee.previousElementSibling) return ee.previousElementSibling;
      let Pe = ee;
      do {
        Pe = Pe.previousSibling
      } while (Pe && !Wt(Pe));
      return Pe
    }
    var bx = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ee) {
          var Pe;
          if (!ql(ee)) return !0;
          const Ne = null !== (Pe = this._refreshConfig().css_selector_ignorelist) && void 0 !== Pe ? Pe : Gt,
            Me = new Set;
          let qe = ee;
          for (; qe;) {
            if (Me.size >= 1e3 || Me.has(qe)) return !0;
            Me.add(qe);
            const ee = qe,
              Pe = At(ee);
            if (RN(Pe, "ph-no-capture") || RN(Pe, "ph-sensitive") || yl(ee) || Ne.some((Pe => Tt(ee, Pe)))) return !0;
            const ye = qe.parentNode;
            qe = Jt(ye) ? ye.host : ye && Wt(ye) ? ye : null
          }
          return !1
        }
        _trackPointer(ee) {
          if (!this.isEnabled || "pointercancel" === ee.type) return void this._clearPointer();
          if ("pointerdown" === ee.type) {
            this._clearPointer();
            const Ne = wt(ee);
            var Pe;
            return void(ee.isPrimary && 0 === ee.button && !ee.ctrlKey && Ne && Wt(Ne) && (this._pointerDown = {
              target: Ne,
              excluded: this._isExcludedPointerTarget(Ne),
              id: ee.pointerId,
              x: ee.clientX,
              y: ee.clientY,
              released: !1,
              distinctId: null === (Pe = this._client) || void 0 === Pe ? void 0 : Pe.distinctId
            }))
          }
          const Ne = this._pointerDown;
          Ne && (ee.pointerId !== Ne.id || Math.abs(ee.clientX - Ne.x) > 5 || Math.abs(ee.clientY - Ne.y) > 5 ? this._clearPointer() : "pointerup" === ee.type && (Ne.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ee) {
          var Pe;
          const Ne = this._pointerDown;
          this._clearPointer();
          const Me = wt(ee);
          if ((null == Ne ? void 0 : Ne.released) && Ne.target.isConnected && Ne.distinctId === (null === (Pe = this._client) || void 0 === Pe ? void 0 : Pe.distinctId) && ee.pointerId === Ne.id && (ee.detail > 0 || "touch" === ee.pointerType || "pen" === ee.pointerType) && 0 === ee.button && 5 >= Math.abs(ee.clientX - Ne.x) && 5 >= Math.abs(ee.clientY - Ne.y) && Me && (kt(Me, "html") || kt(Me, "body"))) {
            var qe;
            if (Ne.excluded) return null;
            const ee = null !== (qe = this._refreshConfig().css_selector_ignorelist) && void 0 !== qe ? qe : Gt;
            return [Me, null == bP ? void 0 : bP.documentElement, null == bP ? void 0 : bP.body].some((Pe => {
              if (!Pe) return !1;
              const Ne = At(Pe);
              return RN(Ne, "ph-no-capture") || RN(Ne, "ph-sensitive") || !ql(Pe) || yl(Pe) || ee.some((ee => Tt(Pe, ee)))
            })) ? null : Ne.target
          }
        }
        constructor(ee) {
          this._configSource = ee, this.name = dx, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ix(this._config.rageclick), this._elementSelectors = null
        }
        setup(ee) {
          this._compileUrlPatterns(), this._client = ee;
          const Pe = ee.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Pe.dispose() : (this._remoteConfigSubscription = Pe, this.startIfEnabled())
        }
        dispose() {
          var ee;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ee, Pe;
          return this._refreshConfig(), this._config.url_allowlist = null === (ee = this._config.url_allowlist) || void 0 === ee ? void 0 : ee.map((ee => new RegExp(ee))), this._config.url_ignorelist = null === (Pe = this._config.url_ignorelist) || void 0 === Pe ? void 0 : Pe.map((ee => new RegExp(ee))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Ox.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!OP || !bP) return;
          const ee = this._domEventHandler = ee => {
            ee = ee || (null == OP ? void 0 : OP.event);
            try {
              if ("blur" === ee.type) return void this._clearPointer();
              if (0 === ee.type.indexOf("pointer")) return void this._trackPointer(ee);
              const Pe = "click" === ee.type ? this._recoverClickTarget(ee) : void 0;
              if (zN(Pe)) return;
              this._captureEvent(ee, "$autocapture", Pe)
            } catch (ee) {
              Ox.error("Failed to capture event", ee)
            }
          };
          if (IY(OP, "blur", ee), IY(bP, "submit", ee, {
              capture: !0
            }), IY(bP, "change", ee, {
              capture: !0
            }), IY(bP, "click", ee, {
              capture: !0
            }), TY(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Pe => {
              IY(bP, Pe, ee, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ee = this._copiedTextHandler = ee => {
              ee = ee || (null == OP ? void 0 : OP.event);
              try {
                this._captureEvent(ee, ix)
              } catch (ee) {
                Ox.error("Failed to capture clipboard event", ee)
              }
            };
            IY(bP, "copy", ee, {
              capture: !0
            }), IY(bP, "cut", ee, {
              capture: !0
            }), IY(bP, "paste", ee, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == OP || OP.removeEventListener("blur", this._domEventHandler), TY(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ee => {
            null == bP || bP.removeEventListener(ee, this._domEventHandler, !0)
          })), null == bP || bP.removeEventListener("submit", this._domEventHandler, !0), null == bP || bP.removeEventListener("change", this._domEventHandler, !0), null == bP || bP.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == bP || bP.removeEventListener("copy", this._copiedTextHandler, !0), null == bP || bP.removeEventListener("cut", this._copiedTextHandler, !0), null == bP || bP.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ee) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ee.ok) return void this.startIfEnabled();
          const Pe = ee.config;
          Pe.elementsChainAsString && (this._elementsChainAsString = Pe.elementsChainAsString);
          const Ne = Pe.autocapture_opt_out;
          var Me;
          JN(Ne) && (null === (Me = this._client) || void 0 === Me || Me.kv.set("$autocapture_disabled_server_side", Ne), this._isDisabledServerSide = Ne), this.startIfEnabled()
        }
        setElementSelectors(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ee.size ? this._elementSelectorsByOwner.set(Pe, new Set(ee)) : this._elementSelectorsByOwner.delete(Pe);
          const Ne = new Set;
          this._elementSelectorsByOwner.forEach((ee => {
            ee.forEach((ee => Ne.add(ee)))
          })), this._elementSelectors = Ne
        }
        getElementSelectors(ee, Pe) {
          var Ne;
          const Me = [];
          return null === (Ne = this._elementSelectors) || void 0 === Ne || Ne.forEach((Ne => {
            const qe = null == bP ? void 0 : bP.querySelectorAll(Ne);
            null == qe || qe.forEach((qe => {
              ee !== qe && Pe !== qe || RN(Me, Ne) || Me.push(Ne)
            }))
          })), Me
        }
        get isEnabled() {
          var ee, Pe;
          if (this._disposed) return !1;
          const Ne = null === (ee = this._client) || void 0 === ee ? void 0 : ee.kv.get(Ae),
            Me = this._isDisabledServerSide,
            qe = this._refreshConfig();
          if (!qe.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const ye = qe.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (zN(Me) && !JN(Ne) && !ye) return !1;
          const Ye = null !== (Pe = this._isDisabledServerSide) && void 0 !== Pe ? Pe : !!Ne;
          return !!qe.enabled && !Ye
        }
        _captureEvent(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Me = Ne || wt(ee);
          Dt(Me) && (Me = Me.parentNode || null);
          const qe = this._compileUrlPatterns();
          var ye;
          "$autocapture" === Pe && "click" === ee.type && ee instanceof MouseEvent && qe.rageclick && (null === (ye = this.rageclicks) || void 0 === ye ? void 0 : ye.isRageClick(ee.clientX, ee.clientY, ee.timeStamp || (new Date).getTime())) && Pl(Me, qe.rageclick) && this._captureEvent(ee, "$rageclick", Ne);
          const Ye = Pe === ix,
            te = Ye ? Xq(Xq({}, qe), {}, {
              dom_event_allowlist: void 0
            }) : qe;
          if (Me && function(ee, Pe, Ne, Me, qe, ye) {
              var Ye;
              if (!OP || Nl(ee)) return !1;
              if ((null == Ne ? void 0 : Ne.url_allowlist) && !pt(Ne.url_allowlist, ye)) return !1;
              if ((null == Ne ? void 0 : Ne.url_ignorelist) && pt(Ne.url_ignorelist, ye)) return !1;
              if (null == Ne ? void 0 : Ne.dom_event_allowlist) {
                const ee = Ne.dom_event_allowlist;
                if (ee && !ee.some((ee => Pe.type === ee))) return !1
              }
              const {
                parentIsUsefulElement: te,
                targetElementList: le
              } = Ml(ee, Me);
              if (! function(ee, Pe) {
                  const Ne = null == Pe ? void 0 : Pe.element_allowlist;
                  if (ZN(Ne)) return !0;
                  for (const Me of ee)
                    if (Ne.some((ee => Me.tagName.toLowerCase() === ee))) return !0;
                  return !1
                }(le, Ne)) return !1;
              if (!ot(le, null == Ne ? void 0 : Ne.css_selector_allowlist)) return !1;
              if (ot(le, null !== (Ye = null == Ne ? void 0 : Ne.css_selector_ignorelist) && void 0 !== Ye ? Ye : Gt)) return !1;
              try {
                const Ne = OP.getComputedStyle(ee);
                if (Ne && "pointer" === Ne.getPropertyValue("cursor") && "click" === Pe.type) return !0
              } catch (ee) {}
              const se = ee.tagName.toLowerCase();
              switch (se) {
                case "html":
                  return !1;
                case "form":
                  return (qe || ["submit"]).indexOf(Pe.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (qe || ["change", "click"]).indexOf(Pe.type) >= 0;
                default:
                  return te ? (qe || ["click"]).indexOf(Pe.type) >= 0 : (qe || ["click"]).indexOf(Pe.type) >= 0 && (Et.indexOf(se) > -1 || "true" === ee.getAttribute("contenteditable"))
              }
            }(Me, ee, te, Ye, Ye ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: qe.getCurrentUrl
              }
            })) {
            var le;
            const {
              props: Ne,
              explicitNoCapture: ye,
              target: Ye
            } = function(ee, Pe) {
              let {
                e: Ne,
                maskAllElementAttributes: Me,
                maskAllText: qe,
                elementAttributeIgnoreList: ye,
                elementsChainAsString: Ye,
                disableCaptureUrlHashes: te
              } = Pe;
              var le, se;
              if (!Wt(ee)) return {
                props: {}
              };
              const Qe = [ee],
                xe = new Set([ee]);
              let Re = ee;
              for (; Re.parentNode && !kt(Re, "body") && 1e3 > Qe.length;)
                if (Jt(Re.parentNode)) {
                  const ee = Re.parentNode.host;
                  if (xe.has(ee)) break;
                  xe.add(ee), Qe.push(ee), Re = ee
                } else {
                  if (!Wt(Re.parentNode)) break;
                  if (xe.has(Re.parentNode)) break;
                  xe.add(Re.parentNode), Qe.push(Re.parentNode), Re = Re.parentNode
                } const Le = "click" === Ne.type && "http://www.w3.org/2000/svg" === ee.namespaceURI ? Qe.findIndex((ee => kt(ee, "button") || kt(ee, "a"))) : -1;
              Le > 0 && (qe = qe || Qe.slice(0, Le + 1).some((ee => !ql(ee) || yl(ee))));
              const me = [],
                he = {};
              let ue, He = !1,
                Xe = !1;
              if (TY(Qe, (ee => {
                  const Pe = ql(ee);
                  if (kt(ee, "a") && !Me && !(null == ye ? void 0 : ye.includes("href"))) {
                    const Ne = ee.getAttribute("href");
                    He = !!(Pe && Ne && Ll(Ne)) && (te ? Qq(Ne) : Ne)
                  }
                  RN(At(ee), "ph-no-capture") && (Xe = !0), me.push(function(ee, Pe, Ne, Me) {
                    let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const ye = ee.tagName.toLowerCase(),
                      Ye = {
                        tag_name: ye
                      };
                    Et.indexOf(ye) > -1 && !Ne && (Ye.$el_text = "a" === ye.toLowerCase() || "button" === ye.toLowerCase() ? cx(1024, ml(ee)) : cx(1024, Ut(ee)));
                    const te = At(ee);
                    Pe || (null == Me ? void 0 : Me.includes("class")) || 0 >= te.length || (Ye.classes = te.filter((function(ee) {
                      return "" !== ee
                    }))), TY(ee.attributes, (function(Ne) {
                      var ye;
                      if ((!yl(ee) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Ne.name)) && !(null == Me ? void 0 : Me.includes(Ne.name)) && !Pe && Ll(Ne.value) && (!jN(ye = Ne.name) || "_ngcontent" !== ye.substring(0, 10) && "_nghost" !== ye.substring(0, 7))) {
                        let ee = Ne.value;
                        "class" === Ne.name && (ee = vt(ee).join(" ")), Ye["attr__" + Ne.name] = cx(1024, "href" === Ne.name && qe ? Qq(ee) : ee)
                      }
                    }));
                    let le = 1,
                      se = 1,
                      Qe = ee;
                    for (; Qe = ax(Qe);) le++, Qe.tagName === ee.tagName && se++;
                    return Ye.nth_child = le, Ye.nth_of_type = se, Ye
                  }(ee, Me, qe, ye, te)), TY(function(ee) {
                    if (!ql(ee)) return {};
                    const Pe = {};
                    return TY(ee.attributes, (function(ee) {
                      if (ee.name && 0 === ee.name.indexOf("data-ph-capture-attribute")) {
                        const Ne = ee.name.replace("data-ph-capture-attribute-", ""),
                          Me = ee.value;
                        Ne && Me && Ll(Me) && (Pe[Ne] = Me)
                      }
                    })), Pe
                  }(ee), ((ee, Pe) => {
                    ({}).hasOwnProperty.call(he, Pe) || (he[Pe] = ee)
                  }))
                })), Xe) return {
                props: {},
                explicitNoCapture: Xe
              };
              if (Le > 0 && (ee = Qe[Le], me.splice(0, Le)), qe || (me[0].$el_text = kt(ee, "a") || kt(ee, "button") ? ml(ee) : Ut(ee)), He) {
                var de, Ve;
                me[0].attr__href = He;
                const ee = null === (de = El(He)) || void 0 === de ? void 0 : de.host,
                  Pe = null == OP || null === (Ve = OP.location) || void 0 === Ve ? void 0 : Ve.host;
                ee && Pe && ee !== Pe && (ue = He)
              }
              return {
                props: oY((Se = Ne.type, {
                  $event_type: Se,
                  $ce_version: 1
                }), Ye ? {} : {
                  $elements: me
                }, {
                  $elements_chain: (Fe = me, dN(Fe) ? function(ee) {
                    return ee.map((ee => {
                      var Pe, Ne;
                      let Me = "";
                      if (ee.tag_name && (Me += ee.tag_name), ee.attr_class) {
                        ee.attr_class.sort();
                        for (const Pe of ee.attr_class) Me += `.${Pe.replace(/"/g,"")}`
                      }
                      const qe = Xq(Xq(Xq(Xq({}, ee.text ? {
                          text: ee.text
                        } : {}), {}, {
                          "nth-child": null !== (Pe = ee.nth_child) && void 0 !== Pe ? Pe : 0,
                          "nth-of-type": null !== (Ne = ee.nth_of_type) && void 0 !== Ne ? Ne : 0
                        }, ee.href ? {
                          href: ee.href
                        } : {}), ee.attr_id ? {
                          attr_id: ee.attr_id
                        } : {}), ee.attributes),
                        ye = {};
                      return gY(qe).sort(((ee, Pe) => {
                        let [Ne] = ee, [Me] = Pe;
                        return function(ee, Pe) {
                          return Pe > ee ? -1 : ee > Pe ? 1 : 0
                        }(Ne, Me)
                      })).forEach((ee => {
                        let [Pe, Ne] = ee;
                        return ye[ul(Pe.toString())] = ul(Ne.toString())
                      })), Me += ":", Me += gY(ye).map((ee => {
                        let [Pe, Ne] = ee;
                        return `${Pe}="${Ne}"`
                      })).join(""), Me
                    })).join(";")
                  }(function(ee) {
                    return ee.map((ee => {
                      var Pe, Ne;
                      const Me = {
                        text: null === (Pe = ee.$el_text) || void 0 === Pe ? void 0 : Pe.slice(0, 400),
                        tag_name: ee.tag_name,
                        href: null === (Ne = ee.attr__href) || void 0 === Ne ? void 0 : Ne.slice(0, 2048),
                        attr_class: Hl(ee),
                        attr_id: ee.attr__id,
                        nth_child: ee.nth_child,
                        nth_of_type: ee.nth_of_type,
                        attributes: {}
                      };
                      return gY(ee).filter((ee => {
                        let [Pe] = ee;
                        return 0 === Pe.indexOf("attr__")
                      })).forEach((ee => {
                        let [Pe, Ne] = ee;
                        return Me.attributes[Pe] = Ne
                      })), Me
                    }))
                  }(Fe)) : "")
                }, (null === (le = me[0]) || void 0 === le ? void 0 : le.$el_text) ? {
                  $el_text: null === (se = me[0]) || void 0 === se ? void 0 : se.$el_text
                } : {}, ue && "click" === Ne.type ? {
                  $external_click_url: ue
                } : {}, he),
                target: ee
              };
              var Fe, Se
            }(Me, {
              e: ee,
              maskAllElementAttributes: qe.maskAllElementAttributes,
              maskAllText: qe.maskAllText,
              elementAttributeIgnoreList: qe.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: qe.disableCaptureUrlHashes
            });
            if (ye) return !1;
            const te = this.getElementSelectors(Me, Ye);
            if (te && te.length > 0 && (Ne.$element_selectors = te), Pe === ix) {
              const Pe = ee.type || "clipboard";
              if ("paste" !== Pe) {
                var se, Qe;
                const ee = null == OP || null === (se = OP.getSelection()) || void 0 === se ? void 0 : se.toString(),
                  Pe = nt(ee);
                if (!Pe) return !1;
                Ne.$selected_content = Pe, Ne.$clipboard_text_length = null !== (Qe = null == ee ? void 0 : ee.length) && void 0 !== Qe ? Qe : 0
              }
              Ne.$copy_type = Pe
            }
            return null === (le = this._client) || void 0 === le || le.capture(Pe, Ne), !0
          }
        }
        isBrowserSupported() {
          return VN(null == bP ? void 0 : bP.querySelectorAll)
        }
      },
      eR = class {
        constructor(ee) {
          this._instance = ee
        }
        refresh(ee) {
          const Pe = this._instance.config,
            Ne = FN(Pe.autocapture) ? Pe.autocapture : void 0;
          ee.enabled = !!Pe.autocapture, ee.rageclick = Pe.rageclick, ee.maskAllElementAttributes = Pe.mask_all_element_attributes, ee.maskAllText = Pe.mask_all_text, ee.disableCaptureUrlHashes = Pe.disable_capture_url_hashes, ee.getCurrentUrl = Pe.get_current_url, ee.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ee.url_allowlist = null == Ne ? void 0 : Ne.url_allowlist, ee.url_ignorelist = null == Ne ? void 0 : Ne.url_ignorelist, ee.dom_event_allowlist = null == Ne ? void 0 : Ne.dom_event_allowlist, ee.element_allowlist = null == Ne ? void 0 : Ne.element_allowlist, ee.css_selector_allowlist = null == Ne ? void 0 : Ne.css_selector_allowlist, ee.css_selector_ignorelist = null == Ne ? void 0 : Ne.css_selector_ignorelist, ee.element_attribute_ignorelist = null == Ne ? void 0 : Ne.element_attribute_ignorelist, ee.capture_copied_text = null == Ne ? void 0 : Ne.capture_copied_text
        }
      };
    const PR = wY("[ExceptionAutocapture]"),
      NR = () => {},
      MR = ee => {
        var Pe;
        if (VN(ee)) return null !== (Pe = ee.__posthog_layer__) && void 0 !== Pe ? Pe : ee.__rrweb_layer__
      };

    function qR(ee, Pe, Ne) {
      try {
        if (!(Pe in ee)) return NR;
        const Me = {
            next: ee[Pe]
          },
          qe = Ne((function() {
            for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
            return Me.next.apply(this, Pe)
          }));
        return VN(qe) && (qe.prototype = qe.prototype || {}, Object.defineProperties(qe, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Me
          }
        })), ee[Pe] = qe, () => {
          if (ee[Pe] === qe) return void(ee[Pe] = Me.next);
          let Ne = ee[Pe],
            ye = MR(Ne);
          for (; ye;) {
            if (ye.next === qe) return void(ye.next = Me.next);
            Ne = ye.next, ye = MR(Ne)
          }
        }
      } catch (ee) {
        return NR
      }
    }
    const yR = wY("[TracingHeaders]"),
      YR = wY("[Web Vitals]"),
      tR = 9e5,
      lR = ["CLS", "FCP", "INP", "LCP"],
      sR = ["INP", "LCP"],
      QR = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      xR = "disabled",
      RR = "lazy_loading",
      LR = wY("[SessionRecording]"),
      mR = [DP, JP, vP, pP, AP, nP, UP, wP, EP],
      hR = wY("[Heatmaps]");

    function uR(ee) {
      return FN(ee) && "clientX" in ee && "clientY" in ee && kN(ee.clientX) && kN(ee.clientY)
    }
    const HR = wY("[Product Tours]"),
      XR = ee => {
        var Pe;
        return !ee.config.disable_product_tours && !!(null === (Pe = ee.persistence) || void 0 === Pe ? void 0 : Pe.get_property(ge))
      },
      dR = ["$set_once", "$set"],
      VR = wY("[SiteApps]"),
      FR = "Error while initializing PostHog app with config id ",
      SR = (ee, Pe) => (null == ee ? void 0 : ee.then) ? ee.then(Pe) : Pe(ee),
      ZR = "SDK is not enabled or survey functionality is not yet loaded",
      jR = "Disabled. Not loading surveys.";
    var KR = class {
      constructor(ee, Pe) {
        this._configSource = ee, this._initialClientState = Pe, this.name = Sx, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ee => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ee.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Rx.warn("Remote config unavailable. Not loading surveys.");
          const Pe = ee.config.surveys;
          if (WN(Pe)) return Rx.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = JN(Pe) ? Pe : Pe.length > 0, Rx.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ee => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Pe => this._notifyActiveMatchingSurveyCallback(Pe, ee)))
        }
      }
      setup(ee) {
        if (!this._disposed) return this._initializingClient = ee, SR(ee.kv.initialize(), (() => {
          if (this._initializingClient !== ee || this._disposed) return;
          this._initializingClient = void 0, this._client = ee;
          const Pe = ee.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Pe.dispose() : (this._remoteConfigSubscription = Pe, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ee, Pe, Ne, Me, qe;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, null === (Pe = this._surveyEventReceiver) || void 0 === Pe || Pe.dispose(), this._surveyEventReceiver = null, null === (Ne = this._surveyManager) || void 0 === Ne || null === (Me = Ne.dispose) || void 0 === Me || Me.call(Ne), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ee => {
          ee.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (qe = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === qe || qe.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ee => clearTimeout(ee))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ee, Pe;
        null === (ee = this._surveyManager) || void 0 === ee || null === (Pe = ee.clearInMemoryInProgressSurveyState) || void 0 === Pe || Pe.call(ee);
        try {
          var Ne;
          null === (Ne = this._surveyEventReceiver) || void 0 === Ne || Ne.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ee = [];
          for (let Pe = 0; Pe < localStorage.length; Pe++) {
            const Ne = localStorage.key(Pe);
            ((null == Ne ? void 0 : Ne.startsWith("seenSurvey_")) || (null == Ne ? void 0 : Ne.startsWith("inProgressSurvey_"))) && ee.push(Ne)
          }
          ee.forEach((ee => localStorage.removeItem(ee)))
        } catch (ee) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ee = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Rx.info("Already initializing surveys, skipping...");
        if (ee.disableSurveys) return void Rx.info(jR);
        if (ee.cookielessMode && this._configSource.isOptedOut()) return void Rx.info("Not loading surveys in cookieless mode without consent.");
        const Pe = this._configSource.getExtensions();
        if (!Pe) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (ZN(this._isSurveysEnabled) && !ee.advancedEnableSurveys) return;
        const Ne = this._isSurveysEnabled || ee.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ee = Pe.generateSurveys;
          if (ee) return this._completeSurveyInitialization(ee, Ne), void(this._isInitializingSurveys = !1);
          const Me = Pe.loadExternalDependency;
          if (!Me) return this._handleSurveyLoadError(oP), void(this._isInitializingSurveys = !1);
          Me((ee => {
            try {
              if (this._disposed) return;
              const Pe = this._configSource.getExtensions();
              ee || !(null == Pe ? void 0 : Pe.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ee) : this._completeSurveyInitialization(Pe.generateSurveys, Ne)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ee) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ee), ee
        }
      }
      _completeSurveyInitialization(ee, Pe) {
        var Ne, Me;
        if (this._disposed) return;
        this._surveyManager = ee(Pe), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const qe = null === (Ne = null !== (Me = this._client) && void 0 !== Me ? Me : this._initialClientState) || void 0 === Ne ? void 0 : Ne.kv.get(YP);
        qe && this._registerEventOrActionBasedSurveys(qe), Rx.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ee, Pe) {
        this._surveyInitializationFailed = !0, Rx.error(ee, Pe), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ee
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ee
        })
      }
      onSurveysLoaded(ee) {
        return this._surveyCallbacks.push(ee), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Pe => Pe !== ee))
        }
      }
      getSurveys(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ne;
        const Me = null !== (Ne = this._client) && void 0 !== Ne ? Ne : this._initialClientState;
        if (!Me || this._disposed) return;
        if (this._config.disableSurveys) return Rx.info(jR), ee([]);
        const qe = Me.kv.get(YP);
        if (qe && !Pe) return ee(qe, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Pe => {
          let {
            surveys: Ne,
            context: Me
          } = Pe;
          this._disposed || ee(Ne, Me)
        })).catch((ee => Rx.error("Error in survey callback", ee)));
        const ye = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Me.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ee => {
          try {
            return this._handleSurveyResponse(Me, ee)
          } catch (ee) {
            return Rx.error("Error processing surveys response", ee), this._handleSurveyResponse(Me, {
              statusCode: 0,
              error: ee
            })
          }
        }), (ee => this._handleSurveyResponse(Me, {
          statusCode: 0,
          error: ee
        })));
        this._getSurveysInFlightPromise = ye;
        const Ye = () => {
          this._getSurveysInFlightPromise === ye && (this._getSurveysInFlightPromise = null)
        };
        ye.then((Pe => {
          Ye(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Pe.context), ee(Pe.surveys, Pe.context))
        }), Ye).catch((ee => Rx.error("Error in survey callback", ee)))
      }
      _sendSurveysRequest(ee, Pe) {
        const Ne = this._client;
        return Ne ? Ne.sendRequest(ee, Pe) : new Promise((ee => ee({
          statusCode: 0,
          error: new Error(ZR)
        })))
      }
      _handleSurveyResponse(ee, Pe) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: ZR
          }
        };
        const Ne = Pe.statusCode;
        if (200 !== Ne || !Pe.json) {
          const ee = `Surveys API could not be loaded, status: ${Ne}`;
          return 0 !== Ne ? Rx.error(ee) : Pe.error || Rx.warn(ee), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ee
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Me = Pe.json.surveys || [];
        return ee.kv.set({
          [YP]: Me,
          [tP]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Me), {
          surveys: Me,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ee) {
        var Pe;
        const Ne = ee.filter((ee => function(ee) {
          return !(!ee.start_date || ee.end_date)
        }(ee) && (Px(ee) || function(ee) {
          var Pe;
          return !!(null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.actions) || void 0 === Pe || null === (Pe = Pe.values) || void 0 === Pe ? void 0 : Pe.length)
        }(ee))));
        null === (Pe = this._surveyEventReceiver) || void 0 === Pe || Pe.replace(Ne)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ee, Pe;
        const Ne = null === (ee = null !== (Pe = this._client) && void 0 !== Pe ? Pe : this._initialClientState) || void 0 === ee ? void 0 : ee.kv.get(tP);
        return kN(Ne) && Date.now() - Ne > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return kN(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ee, Pe) {
        var Ne;
        const Me = {
          id: ee,
          current_iteration: null !== (Ne = null == Pe ? void 0 : Pe.iteration) && void 0 !== Ne ? Ne : null
        };
        Lx(Me);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ee) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ee) {
        for (const Pe of this._surveyCallbacks) try {
          if (!ee.isLoaded) return Pe([], ee);
          this.getSurveys(Pe)
        } catch (ee) {
          Rx.error("Error in survey callback", ee)
        }
      }
      getActiveMatchingSurveys(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!WN(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ee, Pe);
        Rx.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ee) {
        var Pe, Ne;
        if (this._disposed) return () => {};
        const Me = {
          callback: ee,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Me), this._startActiveMatchingSurveyConditions();
        const qe = null === (Pe = null !== (Ne = this._client) && void 0 !== Ne ? Ne : this._initialClientState) || void 0 === Pe ? void 0 : Pe.kv.get(YP);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !qe && !WN(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Me, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Me), () => {
          var ee;
          Me.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ee => ee !== Me)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ee = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ee || ee.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ee, Pe, Ne;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ee = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ee || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Pe = (Ne = this._configSource).onMatchingConditionsChanged) || void 0 === Pe ? void 0 : Pe.call(Ne, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ee, Pe) {
        if (this._disposed || !ee.active) return;
        const Ne = ++ee.revision,
          Me = Me => {
            if (!this._disposed && ee.active && Ne === ee.revision) try {
              const Ne = null != Pe ? Pe : {
                  isLoaded: !0
                },
                qe = JSON.stringify([Me, Ne]);
              if (qe === ee.lastResult) return;
              ee.lastResult = qe, ee.callback(Me, Ne)
            } catch (ee) {
              Rx.error("Error in active matching surveys callback", ee)
            }
          };
        try {
          Pe && !Pe.isLoaded ? Me([]) : this.getActiveMatchingSurveys(Me)
        } catch (ee) {
          Rx.error("Error in active matching surveys callback", ee)
        }
      }
      _getSurveyById(ee) {
        let Pe = null;
        return this.getSurveys((Ne => {
          var Me;
          Pe = null !== (Me = Ne.find((Pe => Pe.id === ee))) && void 0 !== Me ? Me : null
        })), Pe
      }
      _checkSurveyEligibility(ee) {
        if (WN(this._surveyManager)) return {
          eligible: !1,
          reason: ZR
        };
        const Pe = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        return Pe ? this._surveyManager.checkSurveyEligibility(Pe) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ee) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (WN(this._surveyManager)) return {
          eligible: !1,
          reason: ZR
        };
        const Pe = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        return Pe ? this._surveyManager.checkSurveyRenderability(Pe) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ee) {
        if (WN(this._surveyManager)) return Rx.warn("init was not called"), {
          visible: !1,
          disabledReason: ZR
        };
        const Pe = this._checkSurveyRenderability(ee);
        return {
          visible: Pe.eligible,
          disabledReason: Pe.reason
        }
      }
      canRenderSurveyAsync(ee, Pe) {
        return WN(this._surveyManager) ? (Rx.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: ZR
        })) : new Promise((Ne => {
          this.getSurveys((Pe => {
            var Me;
            const qe = null !== (Me = Pe.find((Pe => Pe.id === ee))) && void 0 !== Me ? Me : null;
            if (qe) {
              const ee = this._checkSurveyRenderability(qe);
              Ne({
                visible: ee.eligible,
                disabledReason: ee.reason
              })
            } else Ne({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Pe)
        }))
      }
      renderSurvey(ee, Pe, Ne) {
        var Me;
        if (!this._configSource.isCapturing()) return;
        if (WN(this._surveyManager)) return void Rx.warn("init was not called");
        const qe = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        if (!(null == qe ? void 0 : qe.id)) return void Rx.warn("Survey not found");
        if (!mx.includes(qe.type)) return void Rx.warn(`Surveys of type ${qe.type} cannot be rendered in the app`);
        const ye = null == bP ? void 0 : bP.querySelector(Pe);
        if (ye) {
          if (null === (Me = qe.appearance) || void 0 === Me ? void 0 : Me.surveyPopupDelaySeconds) {
            Rx.info(`Rendering survey ${qe.id} with delay of ${qe.appearance.surveyPopupDelaySeconds} seconds`);
            const ee = setTimeout((() => {
              var Pe, Me;
              this._renderTimeouts.delete(ee), !this._disposed && this._configSource.isCapturing() && (Rx.info(`Rendering survey ${qe.id} with delay of ${null===(Pe=qe.appearance)||void 0===Pe?void 0:Pe.surveyPopupDelaySeconds} seconds`), null === (Me = this._surveyManager) || void 0 === Me || Me.renderSurvey(qe, ye, Ne), Rx.info(`Survey ${qe.id} rendered`))
            }), 1e3 * qe.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ee)
          }
          this._surveyManager.renderSurvey(qe, ye, Ne)
        } else Rx.warn("Survey element not found")
      }
      displaySurvey(ee, Pe) {
        var Ne;
        if (!this._configSource.isCapturing()) return;
        if (WN(this._surveyManager)) return void Rx.warn("init was not called");
        const Me = this._getSurveyById(ee);
        if (!Me) return void Rx.warn("Survey not found");
        let qe = Me;
        if ((null === (Ne = Me.appearance) || void 0 === Ne ? void 0 : Ne.surveyPopupDelaySeconds) && Pe.ignoreDelay && (qe = Xq(Xq({}, Me), {}, {
            appearance: Xq(Xq({}, Me.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Pe.displayType !== Ds && Pe.initialResponses && Rx.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Pe.ignoreConditions) {
          const ee = this._checkSurveyEligibility(Me);
          if (!ee.eligible) return void Rx.warn("Survey is not eligible to be displayed: ", ee.reason)
        }
        Pe.displayType !== vs ? this._surveyManager.handlePopoverSurvey(qe, Pe) : this.renderSurvey(qe, Pe.selector, Pe.properties)
      }
      cancelPendingSurvey(ee) {
        WN(this._surveyManager) ? Rx.warn("init was not called") : this._surveyManager.cancelSurvey(ee)
      }
      handlePageUnload() {
        var ee, Pe;
        null === (ee = this._surveyManager) || void 0 === ee || null === (Pe = ee.handlePageUnload) || void 0 === Pe || Pe.call(ee)
      }
    };

    function zR(ee, Pe, Ne) {
      if (WN(ee)) return !1;
      switch (Ne) {
        case "exact":
          return ee === Pe;
        case "contains": {
          const Ne = Pe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Ne, "i").test(ee)
        }
        case "regex":
          try {
            return new RegExp(Pe).test(ee)
          } catch (ee) {
            return !1
          }
        default:
          return !1
      }
    }
    var WR = class {
        constructor(ee) {
          this._instance = ee, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new IQ, this._checkStep = (ee, Pe) => this._checkStepEvent(ee, Pe) && this._checkStepUrl(ee, Pe) && this._checkStepElement(ee, Pe) && this._checkStepProperties(ee, Pe), this._checkStepEvent = (ee, Pe) => !(null == Pe ? void 0 : Pe.event) || (null == ee ? void 0 : ee.event) === (null == Pe ? void 0 : Pe.event)
        }
        init() {
          var ee, Pe;
          ZN(null === (ee = this._instance) || void 0 === ee ? void 0 : ee._addCaptureHook) || (this._captureHookUnsubscribe = null === (Pe = this._instance) || void 0 === Pe ? void 0 : Pe._addCaptureHook(((ee, Pe) => {
            this.on(ee, Pe)
          })))
        }
        dispose() {
          var ee, Pe;
          null === (ee = this._captureHookUnsubscribe) || void 0 === ee || ee.call(this), this._captureHookUnsubscribe = void 0, null === (Pe = this._instance) || void 0 === Pe || null === (Pe = Pe.autocapture) || void 0 === Pe || Pe.setElementSelectors(new Set, this), this._debugEventEmitter = new IQ
        }
        register(ee) {
          var Pe, Ne;
          if (!ZN(null === (Pe = this._instance) || void 0 === Pe ? void 0 : Pe._addCaptureHook) && (ee.forEach((ee => {
              var Pe;
              this._actionRegistry.add(ee), null === (Pe = ee.steps) || void 0 === Pe || Pe.forEach((ee => {
                this._actionEvents.add((null == ee ? void 0 : ee.event) || "")
              }))
            })), null === (Ne = this._instance) || void 0 === Ne ? void 0 : Ne.autocapture)) {
            const ee = new Set;
            this._actionRegistry.forEach((Pe => {
              var Ne;
              null === (Ne = Pe.steps) || void 0 === Ne || Ne.forEach((Pe => {
                (null == Pe ? void 0 : Pe.selector) && ee.add(Pe.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ee, this)
          }
        }
        replace(ee) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ee)
        }
        on(ee, Pe) {
          null != Pe && 0 != ee.length && (this._actionEvents.has(ee) || this._actionEvents.has(Pe.event)) && this._actionRegistry.forEach((ee => {
            this._checkAction(Pe, ee) && this._debugEventEmitter.emit("actionCaptured", ee.name)
          }))
        }
        _addActionHook(ee) {
          this.onAction("actionCaptured", (Pe => ee(Pe)))
        }
        _checkAction(ee, Pe) {
          if (null == (null == Pe ? void 0 : Pe.steps)) return !1;
          for (const Ne of Pe.steps)
            if (this._checkStep(ee, Ne)) return !0;
          return !1
        }
        onAction(ee, Pe) {
          return this._debugEventEmitter.on(ee, Pe)
        }
        _checkStepUrl(ee, Pe) {
          if (null == Pe ? void 0 : Pe.url) {
            var Ne;
            const Me = null == ee || null === (Ne = ee.properties) || void 0 === Ne ? void 0 : Ne.$current_url;
            if (!Me || "string" != typeof Me) return !1;
            if (!zR(Me, Pe.url, Pe.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ee, Pe) {
          return !!this._checkStepHref(ee, Pe) && !!this._checkStepText(ee, Pe) && !!this._checkStepSelector(ee, Pe)
        }
        _checkStepHref(ee, Pe) {
          var Ne;
          if (!(null == Pe ? void 0 : Pe.href)) return !0;
          const Me = this._getElementsList(ee);
          if (Me.length > 0) return Me.some((ee => zR(ee.href, Pe.href, Pe.href_matching || "exact")));
          const qe = (null == ee || null === (Ne = ee.properties) || void 0 === Ne ? void 0 : Ne.$elements_chain) || "";
          return !!qe && zR(function(ee) {
            const Pe = ee.match(/(?::|")href="(.*?)"/);
            return Pe ? Pe[1] : ""
          }(qe), Pe.href, Pe.href_matching || "exact")
        }
        _checkStepText(ee, Pe) {
          var Ne;
          if (!(null == Pe ? void 0 : Pe.text)) return !0;
          const Me = this._getElementsList(ee);
          if (Me.length > 0) return Me.some((ee => zR(ee.text, Pe.text, Pe.text_matching || "exact") || zR(ee.$el_text, Pe.text, Pe.text_matching || "exact")));
          const qe = (null == ee || null === (Ne = ee.properties) || void 0 === Ne ? void 0 : Ne.$elements_chain) || "";
          return !!qe && (ye = function(ee) {
            const Pe = [],
              Ne = /(?::|")text="(.*?)"/g;
            let Me;
            for (; !WN(Me = Ne.exec(ee));) Pe.includes(Me[1]) || Pe.push(Me[1]);
            return Pe
          }(qe), Ye = Pe.text, te = Pe.text_matching || "exact", ye.some((ee => zR(ee, Ye, te))));
          var ye, Ye, te
        }
        _checkStepSelector(ee, Pe) {
          var Ne, Me;
          if (!(null == Pe ? void 0 : Pe.selector)) return !0;
          const qe = null == ee || null === (Ne = ee.properties) || void 0 === Ne ? void 0 : Ne.$element_selectors;
          if (null == qe ? void 0 : qe.includes(Pe.selector)) return !0;
          const ye = (null == ee || null === (Me = ee.properties) || void 0 === Me ? void 0 : Me.$elements_chain) || "";
          if (Pe.selector_regex && ye) try {
            return new RegExp(Pe.selector_regex).test(ye)
          } catch (ee) {
            return !1
          }
          return !1
        }
        _getElementsList(ee) {
          var Pe;
          return null == (null == ee || null === (Pe = ee.properties) || void 0 === Pe ? void 0 : Pe.$elements) ? [] : null == ee ? void 0 : ee.properties.$elements
        }
        _checkStepProperties(ee, Pe) {
          return !(null == Pe ? void 0 : Pe.properties) || 0 === Pe.properties.length || yx(Pe.properties.reduce(((ee, Pe) => {
            const Ne = dN(Pe.value) ? Pe.value.map(String) : null != Pe.value ? [String(Pe.value)] : [];
            return ee[Pe.key] = {
              values: Ne,
              operator: Pe.operator || "exact"
            }, ee
          }), {}), null == ee ? void 0 : ee.properties)
        }
      },
      kR = class {
        constructor(ee, Pe) {
          var Ne, Me;
          this._pendingActivatedItems = [], this._instance = ee, this._onActivationChanged = Pe, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Ne = this._instance) || void 0 === Ne || null === (Me = Ne.onSessionId) || void 0 === Me ? void 0 : Me.call(Ne, (ee => this._onSessionIdChanged(ee)))
        }
        _shouldPersistArmedActivation(ee) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ee) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ee, Pe) {
          return !!ee && yx(ee.propertyFilters, null == Pe ? void 0 : Pe.properties)
        }
        _buildEventToItemMap(ee, Pe) {
          const Ne = new Map;
          return ee.forEach((ee => {
            var Me;
            null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me[Pe]) || void 0 === Me || null === (Me = Me.values) || void 0 === Me || Me.forEach((Pe => {
              if (null == Pe ? void 0 : Pe.name) {
                const Me = Ne.get(Pe.name) || [];
                Me.push(ee.id), Ne.set(Pe.name, Me)
              }
            }))
          })), Ne
        }
        _getMatchingItems(ee, Pe, Ne) {
          const Me = (Ne === Hs ? this._eventToItems : this._cancelEventToItems).get(ee);
          let qe = [];
          return this._getItems((ee => {
            qe = ee.filter((ee => null == Me ? void 0 : Me.includes(ee.id)))
          })), qe.filter((Me => {
            var qe;
            const ye = null === (qe = Me.conditions) || void 0 === qe || null === (qe = qe[Ne]) || void 0 === qe || null === (qe = qe.values) || void 0 === qe ? void 0 : qe.find((Pe => Pe.name === ee));
            return this._doesEventMatchFilter(ye, Pe)
          }))
        }
        register(ee) {
          this._register(ee, !1)
        }
        replace(ee) {
          this._register(ee, !0)
        }
        _register(ee, Pe) {
          var Ne;
          ZN(null === (Ne = this._instance) || void 0 === Ne ? void 0 : Ne._addCaptureHook) || (this._setupEventBasedItems(ee, Pe), this._setupActionBasedItems(ee, Pe))
        }
        _setupActionBasedItems(ee, Pe) {
          const Ne = ee.filter((ee => {
            var Pe;
            return null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.actions) || void 0 === Pe || null === (Pe = Pe.values) || void 0 === Pe ? void 0 : Pe.length
          }));
          var Me;
          if (Pe && this._actionToItems.clear(), 0 === Ne.length) return void(Pe && (null === (Me = this._actionMatcher) || void 0 === Me || Me.replace([])));
          this._actionMatcher || (this._actionMatcher = new WR(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ee => this.onAction(ee))));
          const qe = [];
          Ne.forEach((ee => {
            var Pe;
            null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.actions) || void 0 === Pe || Pe.values.forEach((Pe => {
              if (qe.push(Pe), Pe.name) {
                var Ne;
                const Me = null !== (Ne = this._actionToItems.get(Pe.name)) && void 0 !== Ne ? Ne : [];
                Me.includes(ee.id) || Me.push(ee.id), this._actionToItems.set(Pe.name, Me)
              }
            }))
          })), Pe ? this._actionMatcher.replace(qe) : this._actionMatcher.register(qe)
        }
        _mergeItemMaps(ee, Pe) {
          Pe.forEach(((Pe, Ne) => {
            var Me;
            const qe = null !== (Me = ee.get(Ne)) && void 0 !== Me ? Me : [];
            Pe.forEach((ee => {
              qe.includes(ee) || qe.push(ee)
            })), ee.set(Ne, qe)
          }))
        }
        _setupEventBasedItems(ee, Pe) {
          var Ne, Me;
          const qe = ee.filter((ee => {
              var Pe, Ne;
              return (null === (Pe = ee.conditions) || void 0 === Pe ? void 0 : Pe.events) && (null === (Ne = ee.conditions) || void 0 === Ne || null === (Ne = Ne.events) || void 0 === Ne || null === (Ne = Ne.values) || void 0 === Ne ? void 0 : Ne.length) > 0
            })),
            ye = ee.filter((ee => {
              var Pe, Ne;
              return (null === (Pe = ee.conditions) || void 0 === Pe ? void 0 : Pe.cancelEvents) && (null === (Ne = ee.conditions) || void 0 === Ne || null === (Ne = Ne.cancelEvents) || void 0 === Ne || null === (Ne = Ne.values) || void 0 === Ne ? void 0 : Ne.length) > 0
            })),
            Ye = this._buildEventToItemMap(ee, Hs),
            te = this._buildEventToItemMap(ee, Xs);
          Pe ? (this._eventToItems = Ye, this._cancelEventToItems = te) : (this._mergeItemMaps(this._eventToItems, Ye), this._mergeItemMaps(this._cancelEventToItems, te)), (0 !== qe.length || 0 !== ye.length || ee.some((ee => {
            var Pe;
            return null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.actions) || void 0 === Pe || null === (Pe = Pe.values) || void 0 === Pe ? void 0 : Pe.length
          }))) && (null !== (Ne = this._captureHookUnsubscribe) && void 0 !== Ne || (this._captureHookUnsubscribe = null === (Me = this._instance) || void 0 === Me ? void 0 : Me._addCaptureHook(((ee, Pe) => {
            this.onEvent(ee, Pe)
          }))))
        }
        onEvent(ee, Pe) {
          var Ne, Me;
          const qe = this._getLogger(),
            ye = (null == Pe || null === (Ne = Pe.properties) || void 0 === Ne ? void 0 : Ne.$survey_id) || (null == Pe || null === (Me = Pe.properties) || void 0 === Me ? void 0 : Me.$product_tour_id);
          if (ye && this.getActivatedIds().includes(ye)) {
            const Ne = this._activationOutcome(ee, ye, Pe);
            if ("consume" === Ne) return qe.info("event consumed activated item, removing it", {
              event: ee,
              itemId: ye
            }), void this._deactivateItems([ye]);
            if ("persist" === Ne) return qe.info("shown item promoted to persisted activation", {
              event: ee,
              itemId: ye
            }), this._persistActivation(ye), void this._clearActivationTimestamps([ye])
          }
          if (this._cancelEventToItems.has(ee)) {
            const Ne = this._getMatchingItems(ee, Pe, Xs);
            Ne.length > 0 && (qe.info("cancel event matched, cancelling items", {
              event: ee,
              itemsToCancel: Ne.map((ee => ee.id))
            }), this._deactivateItems(Ne.map((ee => ee.id))), Ne.forEach((ee => this._cancelPendingItem(ee.id))))
          }
          if (!this._eventToItems.has(ee)) return;
          qe.info("event name matched", {
            event: ee,
            eventPayload: Pe,
            items: this._eventToItems.get(ee)
          });
          const Ye = this._getMatchingItems(ee, Pe, Hs);
          this._activateItems(Ye.map((ee => ee.id)))
        }
        onAction(ee) {
          this._actionToItems.has(ee) && this._activateItems(this._actionToItems.get(ee) || [])
        }
        _activateItems(ee) {
          var Pe, Ne;
          if (0 === ee.length) return;
          const Me = !!(null === (Pe = this._instance) || void 0 === Pe || null === (Ne = Pe.get_session_id) || void 0 === Ne ? void 0 : Ne.call(Pe)),
            qe = [];
          for (const ye of ee) Me && this._shouldPersistArmedActivation(ye) ? this._persistActivation(ye) && this._recordActivationTimestamp(ye) : qe.push(ye);
          qe.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...qe])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ee) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Pe => Pe !== ee));
          const Pe = this._getPersistedActivatedIds();
          return !Pe.includes(ee) && (this._setActivatedItems([...Pe, ee]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ee) {
          const Pe = new Set(ee);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ee => !Pe.has(ee)));
          const Ne = this._getRawPersistedActivatedIds(),
            Me = Ne.filter((ee => !Pe.has(ee)));
          Me.length !== Ne.length && (this._setActivatedItems(Me), 0 === Me.length && this._clearActivationSession()), this._clearActivationTimestamps(ee), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ee;
            null === (ee = this._onActivationChanged) || void 0 === ee || ee.call(this)
          } catch (ee) {
            this._getLogger().error("Error while handling activated items change", ee)
          }
        }
        _getRawActivationTimestamps() {
          var ee;
          const Pe = this._getActivationTimestampsKey();
          if (!Pe) return {};
          const Ne = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[Pe];
          return Ne && "object" == typeof Ne ? Ne : {}
        }
        _recordActivationTimestamp(ee) {
          if (!this._getActivationTimestampsKey()) return;
          const Pe = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Xq(Xq({}, Pe), {}, {
            [ee]: Date.now()
          }))
        }
        _clearActivationTimestamps(ee) {
          if (!this._getActivationTimestampsKey()) return;
          const Pe = this._getRawActivationTimestamps(),
            Ne = {};
          let Me = !1;
          for (const [qe, ye] of Object.entries(Pe)) ee.includes(qe) ? Me = !0 : Ne[qe] = ye;
          Me && (SN(Ne) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Ne))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ee) {
          if (!this._getPersistedActivatedIds().includes(ee)) return;
          const Pe = this._getRawActivationTimestamps()[ee];
          return kN(Pe) ? Pe : void 0
        }
        _getRawPersistedActivatedIds() {
          var ee;
          const Pe = this._getActivatedKey();
          return (null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[Pe]) || []
        }
        _getPersistedActivatedIds() {
          var ee, Pe, Ne;
          const Me = this._getRawPersistedActivatedIds();
          if (0 === Me.length) return [];
          const qe = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[this._getActivatedSessionKey()],
            ye = null === (Pe = this._instance) || void 0 === Pe || null === (Ne = Pe.get_session_id) || void 0 === Ne ? void 0 : Ne.call(Pe);
          return ye && qe === ye ? Me : []
        }
        _stampActivationSession() {
          var ee, Pe;
          const Ne = null === (ee = this._instance) || void 0 === ee || null === (Pe = ee.get_session_id) || void 0 === Pe ? void 0 : Pe.call(ee);
          Ne && this._setActivatedSession(Ne)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ee) {
          var Pe;
          const Ne = null === (Pe = this._instance) || void 0 === Pe || null === (Pe = Pe.persistence) || void 0 === Pe ? void 0 : Pe.props[this._getActivatedSessionKey()];
          if (Ne && Ne !== ee) {
            const ee = this._getRawPersistedActivatedIds(),
              Pe = this._getRawActivationTimestamps();
            ee.length > 0 && (this._setActivatedItems([]), ee.filter((ee => kN(Pe[ee]))).forEach((ee => this._cancelPendingItem(ee)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ee.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ee => !this._isItemPermanentlyIneligible(ee)))
        }
        dispose() {
          var ee, Pe, Ne;
          null === (ee = this._sessionIdUnsubscribe) || void 0 === ee || ee.call(this), this._sessionIdUnsubscribe = void 0, null === (Pe = this._captureHookUnsubscribe) || void 0 === Pe || Pe.call(this), this._captureHookUnsubscribe = void 0, null === (Ne = this._actionMatcher) || void 0 === Ne || Ne.dispose(), this._actionMatcher = void 0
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
      DR = class extends kR {
        constructor(ee, Pe) {
          super(ee, Pe)
        }
        _getActivatedKey() {
          return lP
        }
        _getActivatedSessionKey() {
          return sP
        }
        _getActivationTimestampsKey() {
          return QP
        }
        _writeActivationTimestamps(ee) {
          var Pe;
          null === (Pe = this._instance) || void 0 === Pe || null === (Pe = Pe.persistence) || void 0 === Pe || Pe.register({
            $surveys_activated_timestamps: ee
          })
        }
        _clearActivationTimestampsStore() {
          var ee;
          null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee || ee.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ee) {
          var Pe;
          let Ne;
          this._getItems((Pe => {
            Ne = Pe.find((Pe => Pe.id === ee))
          }));
          const Me = null == Ne || null === (Pe = Ne.appearance) || void 0 === Pe ? void 0 : Pe.surveyPopupDelaySeconds;
          return kN(Me) && Me > 0
        }
        _getShownEventName() {
          return Ss
        }
        _getItems(ee) {
          var Pe;
          null === (Pe = this._instance) || void 0 === Pe || Pe.getSurveys(ee)
        }
        _cancelPendingItem(ee) {
          var Pe;
          null === (Pe = this._instance) || void 0 === Pe || Pe.cancelPendingSurvey(ee)
        }
        _getLogger() {
          return Rx
        }
        _setActivatedItems(ee) {
          var Pe;
          null === (Pe = this._instance) || void 0 === Pe || null === (Pe = Pe.persistence) || void 0 === Pe || Pe.register({
            $surveys_activated: ee
          })
        }
        _setActivatedSession(ee) {
          var Pe;
          null === (Pe = this._instance) || void 0 === Pe || null === (Pe = Pe.persistence) || void 0 === Pe || Pe.register({
            $surveys_activated_session: ee
          })
        }
        _clearActivatedSession() {
          var ee;
          null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee || ee.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ee, Pe, Ne) {
          var Me;
          if (ee === Ks && !1 === (null == Ne || null === (Me = Ne.properties) || void 0 === Me ? void 0 : Me.$survey_completed)) return "ignore";
          let qe;
          return this._getItems((ee => {
            qe = ee.find((ee => ee.id === Pe))
          })), !qe || function(ee) {
            var Pe;
            return Px(ee) && !!(null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.events) || void 0 === Pe ? void 0 : Pe.repeatedActivation) || "always" === ee.schedule
          }(qe) ? ee === Ss ? "consume" : "ignore" : ee === Ss ? "persist" : ee === Zs || ee === Ks ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      JR = class {
        constructor(ee) {
          this._instance = ee
        }
        initialize() {}
        get(ee) {
          if ("string" == typeof ee) return this._instance.get_property(ee);
          const Pe = {};
          for (const Ne of ee) {
            const ee = this._instance.get_property(Ne);
            ZN(ee) || (Pe[Ne] = ee)
          }
          return Pe
        }
        set(ee, Pe) {
          this._instance.register("string" == typeof ee ? {
            [ee]: Pe
          } : ee)
        }
        remove(ee) {
          "string" != typeof ee ? ee.forEach((ee => this._instance.unregister(ee))) : this._instance.unregister(ee)
        }
      },
      vR = class {
        constructor(ee) {
          this._instance = ee
        }
        get() {
          const ee = this._instance.config;
          return {
            disableSurveys: ee.disable_surveys,
            cookielessMode: !!ee.cookieless_mode,
            advancedEnableSurveys: ee.advanced_enable_surveys,
            requestTimeoutMs: ee.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ee = null == tN ? void 0 : tN.__PosthogExtensions__;
          if (!ee) return;
          const {
            generateSurveys: Pe,
            loadExternalDependency: Ne
          } = ee;
          return {
            generateSurveys: Pe ? ee => Pe(this._instance, ee) : void 0,
            loadExternalDependency: Ne ? ee => Ne(this._instance, "surveys", ee) : void 0
          }
        }
        createEventReceiver(ee) {
          return new DR(this._instance, ee)
        }
        onMatchingConditionsChanged(ee) {
          const Pe = this._instance._addCaptureHook((Pe => {
              "$pageview" !== Pe && Pe !== Ss && Pe !== Zs && Pe !== Ks || ee()
            })),
            Ne = () => ee();
          IY(OP, "PHSurveyShown", Ne);
          let Me = !1;
          const qe = this._instance.onFeatureFlags((() => {
            Me && ee()
          }));
          return Me = !0, () => {
            Me = !1, Pe(), qe(), null == OP || OP.removeEventListener("PHSurveyShown", Ne)
          }
        }
      };
    const pR = (null == OP ? void 0 : OP.location) ? gl(OP.location.hash, "__posthog") || gl(location.hash, "state") : null,
      AR = "_postHogToolbarParams",
      nR = wY("[Toolbar]"),
      UR = wY("[FeatureFlags]"),
      wR = wY("[FeatureFlags]", {
        debugEnabled: !0
      }),
      ER = "\" failed. Feature flags didn't load in time.",
      TR = [502, 504],
      oR = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      gR = "connection_error",
      GR = ee => {
        const Pe = {};
        for (let Ne = 0; ee.length > Ne; Ne++) Pe[ee[Ne]] = !0;
        return Pe
      },
      rR = ee => {
        const Pe = {};
        for (const [Ne, Me] of gY(ee || {})) Me && (Pe[Ne] = Me);
        return Pe
      };
    var BR = class {
      constructor(ee) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = UR, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ee = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ee && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ee, Pe;
          const Ne = this._refreshIntervalMs,
            Me = null !== (ee = this._dueRefreshIntervalMs) && void 0 !== ee ? ee : Ne;
          ZN(Ne) || ZN(Me) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Pe = this._lastRefreshAt) && void 0 !== Pe ? Pe : 0) < Me || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Ne : Math.min(2 * Me, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ee;
          "visible" === (null === (ee = this._document) || void 0 === ee ? void 0 : ee.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ee
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ee) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ee) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ee, this._logger = ee.logger.createLogger("[FeatureFlags]"), SR(ee.kv.initialize(), (() => {
          this._initializingClient === ee && (this._initializingClient = void 0, this._client = ee, this._finishSetup(ee))
        }))
      }
      _finishSetup(ee) {
        var Pe;
        if (this._client === ee) return this._window && IY(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ee.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Pe = this._crossTabPersistence) || void 0 === Pe ? void 0 : Pe.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ee;
        const Pe = this._config.refreshIntervalMs,
          Ne = !this._config.remoteRequestsDisabled && this._document && !ZN(Pe) && Pe > 0 ? Pe : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Ne), Ne !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), ZN(Ne) || (this._refreshIntervalMs = Ne, this._dueRefreshIntervalMs = Ne, this._scheduleNextRefresh(), (null === (ee = this._document) || void 0 === ee ? void 0 : ee.addEventListener) && (IY(this._document, Fe, this._onVisibilityChange), EY(oR, (ee => {
          IY(this._document, ee, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        ZN(this._refreshIntervalMs) || (ZN(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ee, Pe;
        ZN(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ee = this._document) || void 0 === ee || null === (Pe = ee.removeEventListener) || void 0 === Pe || Pe.call(ee, "visibilitychange", this._onVisibilityChange), EY(oR, (ee => {
          var Pe, Ne;
          null === (Pe = this._document) || void 0 === Pe || null === (Ne = Pe.removeEventListener) || void 0 === Ne || Ne.call(Pe, ee, this._onUserInteraction, {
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
        var ee, Pe, Ne;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "fN"), this._settleReloads(this._activeReloads, "fN"), this._client && (this._clearDebouncer(), null === (ee = this._dynamicProperties) || void 0 === ee || ee.dispose(), this._dynamicProperties = void 0, null === (Pe = this._crossTabPersistenceUnsubscribe) || void 0 === Pe || Pe.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Ne = this._window) || void 0 === Ne || Ne.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ee) {
        var Pe;
        return this._bootstrapState && ee in this._bootstrapState ? this._bootstrapState[ee] : null === (Pe = this._client) || void 0 === Pe ? void 0 : Pe.kv.get(ee)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ee;
        return !ZN(null === (ee = this._client) || void 0 === ee ? void 0 : ee.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ee) {
        this._persist((() => {
          var Pe;
          return null === (Pe = this._client) || void 0 === Pe ? void 0 : Pe.kv.set(ee)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ee, Pe, Ne) {
        if (!this._crossTabPersistence || !ee.$enabled_feature_flags) return;
        const Me = this._prop("$enabled_feature_flags") || {},
          qe = ee.$enabled_feature_flags || {},
          ye = Pe.flags || Pe.featureFlags,
          Ye = Pe.flags ? Object.entries(Pe.flags).filter((ee => {
            let [, Pe] = ee;
            return !(null == Pe ? void 0 : Pe.failed)
          })).map((ee => {
            let [Pe] = ee;
            return Pe
          })) : [],
          se = !!Pe.errorsWhileComputingFlags && !!Pe.flags,
          me = se ? Ye : Ne && !dN(ye) ? Object.keys(ye || {}) : Array.from(new Set([...Object.keys(Me), ...Object.keys(qe)])),
          he = this._prop("$feature_flag_payloads") || {},
          ue = ee.$feature_flag_payloads || {},
          He = se || Ne ? me : Array.from(new Set([...Object.keys(he), ...Object.keys(ue)])),
          de = !se && !Ne,
          Ve = !!de || me,
          Fe = !!de || He,
          Se = {
            [te]: Ve,
            [Le]: Ve,
            [Xe]: Fe
          };
        ee.$feature_flag_details && (Se[le] = Ve);
        for (const te of [xe, Qe, Re]) ZN(ee[te]) || (Se[te] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Se)
      }
      _remove(ee) {
        this._persist((() => {
          var Pe;
          return null === (Pe = this._client) || void 0 === Pe ? void 0 : Pe.kv.remove(ee)
        }))
      }
      _persist(ee) {
        try {
          ee()
        } catch (ee) {
          this._logger.error("Failed to update feature flag persistence", ee)
        }
      }
      _rebuildEventProperties() {
        const ee = {};
        for (const Me of [te, Xe, xe, de]) {
          const Pe = this._prop(Me);
          ZN(Pe) || (ee[Me] = Pe)
        }
        this._baseEventProperties = ee;
        const Pe = Xq({}, ee),
          Ne = this._prop(Le);
        if (Ne)
          for (const [Me, qe] of Object.entries(Ne)) Pe[`$feature/${Me}`] = qe;
        this._eventPropertiesWithFlagValues = Pe
      }
      _isCacheStale() {
        const ee = this._config.cacheTtlMs;
        if (!ee || 0 >= ee) return !1;
        const Pe = this._prop(Qe);
        return "number" != typeof Pe || Date.now() - Pe > ee
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ee = this._config.evaluationContexts;
        return (null == ee ? void 0 : ee.length) ? ee.filter((ee => {
          const Pe = ee && "string" == typeof ee && ee.trim().length > 0;
          return Pe || this._logger.error("Invalid evaluation context found:", ee, "Expected non-empty string"), Pe
        })) : []
      }
      _getValidFlagKeys() {
        const ee = this._config.flagKeys;
        if (!ZN(ee)) return ee.filter((ee => {
          const Pe = ee && "string" == typeof ee && ee.trim().length > 0;
          return Pe || this._logger.error("Invalid flag key found:", ee, "Expected non-empty string"), Pe
        }))
      }
      initialize() {
        var ee, Pe;
        const Ne = this._config,
          Me = null !== (ee = null === (Pe = Ne.bootstrap) || void 0 === Pe ? void 0 : Pe.featureFlags) && void 0 !== ee ? ee : {};
        if (Object.keys(Me).length) {
          var qe, ye;
          const ee = null !== (qe = null === (ye = Ne.bootstrap) || void 0 === ye ? void 0 : ye.featureFlagPayloads) && void 0 !== qe ? qe : {},
            Pe = Object.keys(Me).filter((ee => !ZN(Me[ee]))).reduce(((ee, Pe) => (ee[Pe] = Me[Pe], ee)), {}),
            Ye = Object.keys(ee).filter((ee => Pe[ee])).reduce(((Pe, Ne) => (Pe[Ne] = ee[Ne], Pe)), {});
          return this._receivedFeatureFlags({
            featureFlags: Pe,
            featureFlagPayloads: Ye
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ee, Pe, Ne) {
        var Me, qe;
        const ye = (null == Ne ? void 0 : Ne.merge) && null !== (Me = this._prop("$enabled_feature_flags")) && void 0 !== Me ? Me : {},
          Ye = (null == Ne ? void 0 : Ne.merge) && null !== (qe = this._prop("$feature_flag_payloads")) && void 0 !== qe ? qe : {},
          te = Xq(Xq({}, ye), ee),
          le = Xq(Xq({}, Ye), Pe),
          se = {};
        for (const [Qe, xe] of Object.entries(te)) se[Qe] = {
          key: Qe,
          enabled: Ly(xe),
          variant: my(xe),
          reason: void 0,
          metadata: ZN(null == le ? void 0 : le[Qe]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: le[Qe]
          }
        };
        this._receivedFeatureFlags({
          flags: se
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ee = this._prop(le),
          Pe = this._prop(de),
          Ne = this._prop(Ve);
        if (!Ne && !Pe) return ee || {};
        const Me = oY({}, ee || {}),
          qe = [...new Set([...Object.keys(Ne || {}), ...Object.keys(Pe || {})])];
        for (const te of qe) {
          var ye, Ye;
          const ee = Me[te],
            qe = null == Pe ? void 0 : Pe[te],
            le = ZN(qe) ? null !== (ye = null == ee ? void 0 : ee.enabled) && void 0 !== ye && ye : !!qe,
            se = ZN(qe) ? null == ee ? void 0 : ee.variant : "string" == typeof qe ? qe : void 0,
            Qe = null == Ne ? void 0 : Ne[te],
            xe = Xq(Xq({}, ee), {}, {
              enabled: le,
              variant: le ? null != se ? se : null == ee ? void 0 : ee.variant : void 0
            });
          le !== (null == ee ? void 0 : ee.enabled) && (xe.original_enabled = null == ee ? void 0 : ee.enabled), se !== (null == ee ? void 0 : ee.variant) && (xe.original_variant = null == ee ? void 0 : ee.variant), Qe && (xe.metadata = Xq(Xq({}, null == ee ? void 0 : ee.metadata), {}, {
            payload: Qe,
            original_payload: null == ee || null === (Ye = ee.metadata) || void 0 === Ye ? void 0 : Ye.payload
          })), Me[te] = xe
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ee,
          overriddenPayloads: Ne,
          finalDetails: Me
        }), this._override_warning = !0), Me
      }
      getAllFeatureFlags() {
        const ee = this.getFlagVariants(),
          Pe = this.getFlagPayloads();
        return Object.keys(ee).map((Ne => {
          const Me = ee[Ne];
          return {
            key: Ne,
            enabled: Ly(Me),
            variant: my(Me),
            payload: Ry(Pe[Ne])
          }
        }))
      }
      getFlagVariants() {
        const ee = this._prop(Le),
          Pe = this._prop(de);
        if (!Pe) return ee || {};
        const Ne = oY({}, ee || {}),
          Me = Object.keys(Pe);
        for (let qe = 0; Me.length > qe; qe++) Ne[Me[qe]] = Pe[Me[qe]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ee,
          overriddenFlags: Pe,
          finalFlags: Ne
        }), this._override_warning = !0), Ne
      }
      getFlagPayloads() {
        const ee = this._prop(Xe),
          Pe = this._prop(Ve);
        if (!Pe) return ee || {};
        const Ne = oY({}, ee || {}),
          Me = Object.keys(Pe);
        for (let qe = 0; Me.length > qe; qe++) Ne[Me[qe]] = Pe[Me[qe]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ee,
          overriddenPayloads: Pe,
          finalPayloads: Ne
        }), this._override_warning = !0), Ne
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ee => {
          try {
            ee()
          } catch (ee) {
            this._logger.error("Error while running feature flags reloading callback", ee)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ee => {
          this._pendingReloads.add(ee), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ee, Pe) {
        ee.forEach((ee => ee({
          status: Pe
        }))), ee.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ee) {
        return this._reloadingHandlers.push(ee), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Pe => Pe !== ee))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ee) {
        this.$anon_distinct_id = ee
      }
      setReloadingPaused(ee) {
        this._reloadingDisabled = ee
      }
      resetFlagCallReported() {
        this._remove(ue)
      }
      _callFlagsEndpoint(ee) {
        var Pe;
        this._clearDebouncer();
        const Ne = this._client;
        if (!Ne || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Me = {
          token: Ne.projectToken,
          distinct_id: Ne.distinctId,
          groups: Ne.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Xq(Xq(Xq({}, Ne.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Ne.library.name,
            $lib_version: Ne.library.version
          }),
          group_properties: this._prop(me),
          timezone: pl()
        };
        ZN(Ne.deviceId) || (Me.$device_id = Ne.deviceId), ((null == ee ? void 0 : ee.disableFlags) || this._config.featureFlagsDisabled) && (Me.disable_flags = !0);
        const qe = this._getValidEvaluationEnvironments();
        qe.length && (Me.evaluation_contexts = qe);
        const ye = this._getValidFlagKeys();
        ZN(ye) || (Me.flag_keys = ye);
        const Ye = this._config.onlyEvaluateSurveyFeatureFlags,
          te = "/flags/?v=2" + (Ye ? "&only_evaluate_survey_feature_flags=true" : ""),
          le = this._requestGeneration,
          Qe = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Qe, this._requestInFlight = !0;
        const xe = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Re = ee => {
            var Pe, Ne;
            const qe = null !== (Pe = ee.json) && void 0 !== Pe ? Pe : {},
              ye = 200 !== ee.statusCode;
            if (this._requestInFlight = !1, le !== this._requestGeneration) return void xe();
            if (this._trackStatusZeroReachability(ee.statusCode), ye || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Me.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Qe, "skipped");
            this._flagsLoadedFromRemote = !ye;
            const te = [];
            ee.error ? te.push(ee.error instanceof Error && "AbortError" === ee.error.name ? "timeout" : ee.error instanceof Error ? gR : "unknown_error") : 200 !== ee.statusCode && te.push(`api_error_${ee.statusCode}`), qe.errorsWhileComputingFlags && te.push("errors_while_computing_flags");
            const Re = !!(null === (Ne = qe.quotaLimited) || void 0 === Ne ? void 0 : Ne.includes("feature_flags"));
            Re && te.push("quota_limited"), this._set({
              [se]: te
            }), Re ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Me.disable_flags || this._receivedFeatureFlags(qe, ye, {
              partialResponse: Ye
            }), this._settleReloads(Qe, Me.disable_flags ? "skipped" : te.length || !qe.flags && !qe.featureFlags ? "error" : "loaded"), xe()
          },
          Le = ee => {
            this._requestInFlight = !1, le === this._requestGeneration ? (this._set({
              [se]: [gR]
            }), this._logger.error("Feature flag request failed", ee), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Qe, "error"), xe()) : xe()
          };
        let he = null !== (Pe = this._config.requestMaxRetries) && void 0 !== Pe ? Pe : 1;
        const ue = () => he > 0 && le === this._requestGeneration,
          He = () => {
            if (le !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Qe, "skipped"), void xe();
            try {
              Ne.sendRequest(te, {
                target: "flags",
                method: "POST",
                body: Me,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ee => {
                if ((ee => TR.includes(ee.statusCode) || (ee => 0 === ee.statusCode && ee.error instanceof Error && "AbortError" === ee.error.name)(ee))(ee) && ue()) return he--, void setTimeout(He, 500);
                Re(ee)
              })).catch(Le)
            } catch (ee) {
              Le(ee)
            }
          };
        He()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return nl(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ee) {
        this._consecutiveStatusZeroFailures = Ul(ee, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ne;
        if (Pe.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ee + ER);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Me = this.getFeatureFlagResult(ee, Pe);
        return null !== (Ne = null == Me ? void 0 : Me.variant) && void 0 !== Ne ? Ne : null == Me ? void 0 : Me.enabled
      }
      getFeatureFlagDetails(ee) {
        return this.getFlagsWithDetails()[ee]
      }
      getFeatureFlagPayload(ee) {
        const Pe = this.getFeatureFlagResult(ee, {
          send_event: !1
        });
        return null == Pe ? void 0 : Pe.payload
      }
      getFeatureFlagResult(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Pe.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ee + ER);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Ne = this.getFlagVariants(),
          Me = ee in Ne,
          qe = Ne[ee],
          ye = this.getFlagPayloads()[ee],
          Ye = String(qe),
          te = this._prop("$feature_flag_request_id") || void 0,
          le = this._prop("$feature_flag_evaluated_at") || void 0;
        let se, Qe = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var xe;
          const ee = null === (xe = this._client) || void 0 === xe || null === (xe = xe.session) || void 0 === xe ? void 0 : xe.sessionId,
            Pe = this._prop(He);
          ee && ee !== Pe && (Qe = {}, se = ee)
        }
        if (!Pe.send_event && "send_event" in Pe) se && this._set({
          [ue]: Qe,
          [He]: se
        });
        else if (ee in Qe && Qe[ee].includes(Ye)) se && this._set({
          [ue]: Qe,
          [He]: se
        });
        else {
          var Re, Le, me, he, Xe, de, Ve, Fe, Se, Ze, je, Ke, ze;
          dN(Qe[ee]) ? Qe[ee].push(Ye) : Qe[ee] = [Ye], this._set(Xq({
            [ue]: Qe
          }, se ? {
            [He]: se
          } : {}));
          const Pe = this.getFeatureFlagDetails(ee),
            Ne = [...null !== (Re = this._prop("$feature_flag_errors")) && void 0 !== Re ? Re : []];
          ZN(qe) && Ne.push("flag_missing");
          const Me = {
            $feature_flag: ee,
            $feature_flag_response: qe,
            $feature_flag_payload: null != ye ? ye : null,
            $feature_flag_request_id: te,
            $feature_flag_evaluated_at: le,
            $feature_flag_bootstrapped_response: null !== (Le = null === (me = this._config.bootstrap) || void 0 === me || null === (me = me.featureFlags) || void 0 === me ? void 0 : me[ee]) && void 0 !== Le ? Le : null,
            $feature_flag_bootstrapped_payload: null !== (he = null === (Xe = this._config.bootstrap) || void 0 === Xe || null === (Xe = Xe.featureFlagPayloads) || void 0 === Xe ? void 0 : Xe[ee]) && void 0 !== he ? he : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          ZN(null == Pe || null === (de = Pe.metadata) || void 0 === de ? void 0 : de.has_experiment) || (Me.$feature_flag_has_experiment = Pe.metadata.has_experiment), ZN(null == Pe || null === (Ve = Pe.metadata) || void 0 === Ve ? void 0 : Ve.version) || (Me.$feature_flag_version = Pe.metadata.version);
          const xe = null !== (Fe = null == Pe || null === (Se = Pe.reason) || void 0 === Se ? void 0 : Se.description) && void 0 !== Fe ? Fe : null == Pe || null === (Ze = Pe.reason) || void 0 === Ze ? void 0 : Ze.code;
          xe && (Me.$feature_flag_reason = xe), (null == Pe || null === (je = Pe.metadata) || void 0 === je ? void 0 : je.id) && (Me.$feature_flag_id = Pe.metadata.id), ZN(null == Pe ? void 0 : Pe.original_variant) && ZN(null == Pe ? void 0 : Pe.original_enabled) || (Me.$feature_flag_original_response = ZN(Pe.original_variant) ? Pe.original_enabled : Pe.original_variant), (null == Pe || null === (Ke = Pe.metadata) || void 0 === Ke ? void 0 : Ke.original_payload) && (Me.$feature_flag_original_payload = null == Pe || null === (ze = Pe.metadata) || void 0 === ze ? void 0 : ze.original_payload), Ne.length && (Me.$feature_flag_error = Ne.join(",")), this._captureFeatureFlagCalled(Me)
        }
        return Me ? {
          key: ee,
          enabled: !!qe,
          variant: "string" == typeof qe ? qe : void 0,
          payload: Ry(ye)
        } : void 0
      }
      _captureFeatureFlagCalled(ee) {
        try {
          var Pe;
          null === (Pe = this._client) || void 0 === Pe || Pe.capture("$feature_flag_called", ee)
        } catch (ee) {
          this._logger.error("Failed to capture feature flag call", ee)
        }
      }
      getRemoteConfigPayload(ee, Pe) {
        this._getRemoteConfigPayload(ee, Pe)
      }
      _getRemoteConfigPayload(ee, Pe) {
        var Ne = this;
        return rN((function*() {
          const Me = Ne._client;
          if (!Me) return;
          const qe = {
              distinct_id: Me.distinctId,
              token: Me.projectToken,
              person_properties: {
                $lib: Me.library.name,
                $lib_version: Me.library.version
              }
            },
            ye = Ne._getValidEvaluationEnvironments();
          ye.length && (qe.evaluation_contexts = ye);
          const Ye = Ne._getValidFlagKeys();
          let te;
          ZN(Ye) || (qe.flag_keys = Ye);
          try {
            var le;
            const Pe = null === (le = (yield Me.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: qe,
              compression: Ne._config.compression,
              sentAt: "body",
              timeoutMs: Ne._config.requestTimeoutMs
            })).json) || void 0 === le ? void 0 : le.featureFlagPayloads;
            te = (null == Pe ? void 0 : Pe[ee]) || void 0
          } catch (ee) {
            return void Ne._logger.error("Remote config feature flag request failed", ee)
          }
          try {
            Pe(te)
          } catch (ee) {
            Ne._logger.error("Remote config feature flag callback failed", ee)
          }
        }))()
      }
      isFeatureEnabled(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Pe.fresh && !this._flagsLoadedFromRemote) return Pe.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ee + ER), Pe.defaultValue;
        const Ne = this.getFeatureFlag(ee, Pe);
        return ZN(Ne) ? Pe.defaultValue : !!Ne
      }
      addFeatureFlagsHandler(ee) {
        this.featureFlagEventHandlers.push(ee)
      }
      removeFeatureFlagsHandler(ee) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Pe => Pe !== ee))
      }
      receivedFeatureFlags(ee, Pe, Ne) {
        this._receivedFeatureFlags(ee, Pe, Ne)
      }
      _receivedFeatureFlags(ee, Pe, Ne) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Me = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            qe = arguments.length > 4 ? arguments[4] : void 0,
            ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UR;
          const Ye = ((ee, Pe) => {
              const Ne = ee.flags;
              if (Ne) {
                const Pe = Object.fromEntries(Object.keys(Ne).map((ee => {
                    var Pe;
                    return [ee, null !== (Pe = Ne[ee].variant) && void 0 !== Pe ? Pe : Ne[ee].enabled]
                  }))),
                  Me = Object.fromEntries(Object.keys(Ne).filter((ee => Ne[ee].enabled)).filter((ee => {
                    var Pe;
                    return !ZN(null === (Pe = Ne[ee].metadata) || void 0 === Pe ? void 0 : Pe.payload)
                  })).map((ee => {
                    var Pe;
                    return [ee, null === (Pe = Ne[ee].metadata) || void 0 === Pe ? void 0 : Pe.payload]
                  })));
                return Xq(Xq({}, ee), {}, {
                  featureFlags: Pe,
                  featureFlagPayloads: Me
                })
              }
              return ee.featureFlags && Pe.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ee
            })(ee, ye),
            se = Ye.flags,
            me = Ye.featureFlags,
            he = Ye.featureFlagPayloads;
          if (!me) return;
          const ue = ee.requestId,
            He = ee.evaluatedAt;
          if (dN(me)) {
            ye.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ee = {};
            if (me)
              for (let Pe = 0; me.length > Pe; Pe++) ee[me[Pe]] = !0;
            return {
              [te]: me,
              [Le]: ee,
              [Re]: !1
            }
          }
          let de = me,
            Ve = he,
            Fe = se;
          if (null == qe ? void 0 : qe.partialResponse) {
            const ee = Object.keys(de),
              qe = Ve || {};
            de = Xq(Xq({}, Pe), de), Ve = Xq(Xq({}, Ne), qe), ee.forEach((ee => {
              ee in qe || null == Ve || delete Ve[ee]
            })), Fe = Xq(Xq({}, Me), Fe)
          } else if (ee.errorsWhileComputingFlags)
            if (se) {
              const ee = new Set(Object.keys(se).filter((ee => {
                var Pe;
                return !(null === (Pe = se[ee]) || void 0 === Pe ? void 0 : Pe.failed)
              })));
              de = Xq(Xq({}, Pe), Object.fromEntries(Object.entries(de).filter((Pe => {
                let [Ne] = Pe;
                return ee.has(Ne)
              }))));
              const qe = Object.fromEntries(Object.entries(Ve || {}).filter((Pe => {
                let [Ne] = Pe;
                return ee.has(Ne)
              })));
              Ve = Xq(Xq({}, Ne), qe), ee.forEach((ee => {
                ee in qe || null == Ve || delete Ve[ee]
              })), Fe = Xq(Xq({}, Me), Object.fromEntries(Object.entries(Fe || {}).filter((Pe => {
                let [Ne] = Pe;
                return ee.has(Ne)
              }))))
            } else de = Xq(Xq({}, Pe), de), Ve = Xq(Xq({}, Ne), Ve), Fe = Xq(Xq({}, Me), Fe);
          return Xq(Xq({
            [te]: Object.keys(rR(de)),
            [Le]: de || {},
            [Xe]: Ve || {},
            [le]: Fe || {},
            [Re]: !0 === ee.minimalFlagCalledEvents
          }, ue ? {
            [xe]: ue
          } : {}), He ? {
            [Qe]: He
          } : {})
        }(ee, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Ne, this._logger);
        if (Me)
          if (!1 === (null == Ne ? void 0 : Ne.persist)) {
            const ee = !ZN(this._client.kv.get(Le));
            this._bootstrapState = Me, ee || this._set(Me)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Me, ee, !!(null == Ne ? void 0 : Ne.partialResponse)), this._set(Me);
        else Pe && this._fallBackToPersistedFlags();
        Pe || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Pe)
      }
      override(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ee,
          suppressWarning: Pe
        })
      }
      overrideFeatureFlags(ee) {
        this._overrideFeatureFlags(ee)
      }
      _overrideFeatureFlags(ee) {
        if (this._client) {
          if (!1 === ee) return this._remove([de, Ve]), this._fireFeatureFlagsCallbacks(), void wR.info("All overrides cleared");
          if (dN(ee)) return this._set({
            [de]: GR(ee)
          }), this._fireFeatureFlagsCallbacks(), void wR.info("Flag overrides set", {
            flags: ee
          });
          if (ee && "object" == typeof ee && ("flags" in ee || "payloads" in ee)) {
            var Pe;
            const Ne = ee;
            this._override_warning = Boolean(null !== (Pe = Ne.suppressWarning) && void 0 !== Pe && Pe);
            const Me = {},
              qe = Ne.flags,
              ye = Ne.payloads;
            return qe && (Me[de] = dN(qe) ? GR(qe) : qe), ye && (Me[Ve] = ye), Object.keys(Me).length && this._set(Me), !1 === qe && !1 === ye ? this._remove([de, Ve]) : !1 === qe ? this._remove(de) : !1 === ye && this._remove(Ve), this._fireFeatureFlagsCallbacks(), !1 === qe ? wR.info("Flag overrides cleared") : qe && wR.info("Flag overrides set", {
              flags: qe
            }), void(!1 === ye ? wR.info("Payload overrides cleared") : ye && wR.info("Payload overrides set", {
              payloads: ye
            }))
          }
          if (ee && "object" == typeof ee) return this._set({
            [de]: ee
          }), this._fireFeatureFlagsCallbacks(), void wR.info("Flag overrides set", {
            flags: ee
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ee
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ee) {
        if (this.addFeatureFlagsHandler(ee), this._hasLoadedFlags) {
          const {
            flags: Pe,
            flagVariants: Ne
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ee(Pe, Ne)
          } catch (ee) {
            this._logger.error("Error while running feature flags callback", ee)
          }
        }
        return () => this.removeFeatureFlagsHandler(ee)
      }
      updateEarlyAccessFeatureEnrollment(ee, Pe, Ne) {
        var Me;
        const qe = (this._prop("$early_access_features") || []).find((Pe => Pe.flagKey === ee)),
          ye = {
            [`$feature_enrollment/${ee}`]: Pe
          },
          Ye = {
            $feature_flag: ee,
            $feature_enrollment: Pe,
            $set: ye
          };
        qe && (Ye.$early_access_feature_name = qe.name), Ne && (Ye.$feature_enrollment_stage = Ne);
        const le = Xq(Xq({}, this.getFlagVariants()), {}, {
          [ee]: Pe
        });
        null === (Me = this._crossTabPersistence) || void 0 === Me || Me.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ee],
          $enabled_feature_flags: [ee],
          $stored_person_properties: Object.keys(ye)
        }), this._set({
          [te]: Object.keys(rR(le)),
          [Le]: le,
          [he]: Xq(Xq({}, this._prop("$stored_person_properties") || {}), ye)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var se;
          null === (se = this._client) || void 0 === se || se.capture("$feature_enrollment_update", Ye)
        } catch (ee) {
          this._logger.error("Failed to capture early access feature enrollment", ee)
        }
      }
      getEarlyAccessFeatures(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        const Me = this._prop(Ye);
        !Me || Pe ? this._getEarlyAccessFeatures(ee, Ne) : ee(Me)
      }
      _getEarlyAccessFeatures(ee, Pe) {
        var Ne = this;
        return rN((function*() {
          const Me = Ne._client;
          if (!Me) return;
          const qe = Pe ? `&${Pe.map((ee=>`stage=${ee}`)).join("&")}` : "";
          let ye;
          try {
            const ee = yield Me.sendRequest(`/api/early_access_features/?token=${Me.projectToken}${qe}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ee.json) return;
            ye = ee.json.earlyAccessFeatures, Ne._set({
              [Ye]: ye
            })
          } catch (ee) {
            return void Ne._logger.error("Early access feature request failed", ee)
          }
          try {
            ee(ye)
          } catch (ee) {
            Ne._logger.error("Early access feature callback failed", ee)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ee = this.getFlags(),
          Pe = this.getFlagVariants();
        return {
          flags: ee.filter((ee => Pe[ee])),
          flagVariants: Object.keys(Pe).filter((ee => Pe[ee])).reduce(((ee, Ne) => (ee[Ne] = Pe[Ne], ee)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ee) {
        this._rebuildEventProperties();
        const {
          flags: Pe,
          flagVariants: Ne
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Me => {
          try {
            Me(Pe, Ne, {
              errorsLoading: ee
            })
          } catch (ee) {
            this._logger.error("Error while running feature flags callback", ee)
          }
        }))
      }
      setPersonPropertiesForFlags(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ee, Pe)
      }
      _setPersonPropertiesForFlags(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ne = this._prop("$stored_person_properties") || {},
          Me = (null == ee ? void 0 : ee.$set) || ((null == ee ? void 0 : ee.$set_once) ? {} : ee),
          qe = null == ee ? void 0 : ee.$set_once,
          ye = {};
        if (qe)
          for (const Ye in qe)({}).hasOwnProperty.call(qe, Ye) && (Ye in Ne || (ye[Ye] = qe[Ye]));
        this._set({
          [he]: Xq(Xq(Xq({}, Ne), ye), Me)
        }), Pe && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ne = Xq({}, this._prop("$stored_person_properties") || {});
        ee.forEach((ee => {
          delete Ne[ee]
        })), this._set({
          [he]: Ne
        }), Pe && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(he), ee && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ne = this._prop("$stored_group_properties") || {},
          Me = Xq({}, Ne);
        for (const qe of Object.keys(ee)) Me[qe] = Xq(Xq({}, Ne[qe]), ee[qe]);
        this._set({
          [me]: Me
        }), Pe && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ee) {
        if (ee) {
          const Pe = this._prop("$stored_group_properties") || {};
          this._set({
            [me]: Xq(Xq({}, Pe), {}, {
              [ee]: {}
            })
          })
        } else this._remove(me)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "fN"), this._settleReloads(this._activeReloads, "fN"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const CR = wY("[FeatureFlags]");
    var fR = class {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ee, Pe)
      }
      update(ee, Pe) {
        this._snapshot = ((ee, Pe) => {
          var Ne, Me, qe, ye, Ye, te, le, se;
          return {
            bootstrap: {
              featureFlags: null !== (Ne = null === (Me = ee.bootstrap) || void 0 === Me ? void 0 : Me.featureFlags) && void 0 !== Ne ? Ne : void 0,
              featureFlagPayloads: null !== (qe = null === (ye = ee.bootstrap) || void 0 === ye ? void 0 : ye.featureFlagPayloads) && void 0 !== qe ? qe : void 0
            },
            remoteRequestsDisabled: Pe,
            featureFlagsDisabled: !!ee.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ee.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ee.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ee.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Ye = ee.remote_config_refresh_interval_ms) && void 0 !== Ye ? Ye : 3e5,
            idleRefreshBackoff: ZN(ee.remote_config_refresh_interval_ms),
            requestTimeoutMs: ee.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (te = ee.feature_flag_request_max_retries) && void 0 !== te ? te : 1),
            compression: ee.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (le = null !== (se = ee.evaluation_contexts) && void 0 !== se ? se : ee.evaluation_environments) && void 0 !== le ? le : [],
            flagKeys: dN(ee.flag_keys) ? ee.flag_keys : void 0
          }
        })(ee, Pe), !ee.evaluation_environments || ee.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (CR.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), ZN(ee.flag_keys) || dN(ee.flag_keys) || CR.error("Invalid flag_keys found:", ee.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const IR = ee => UN(ee) && ("RangeError" === ee.name && 0 === ee.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ee.name && "too much recursion" === ee.message),
      iR = wY("[Error tracking]"),
      OR = "webkit-masked-url:",
      cR = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      aR = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", OR],
      bR = ["__firefox__", "__gCrWeb"],
      eL = "Refusing to render web experiment since the viewer is a likely bot",
      PL = {
        icontains: (ee, Pe) => Pe.toLowerCase().indexOf(ee.toLowerCase()) > -1,
        not_icontains: (ee, Pe) => -1 === Pe.toLowerCase().indexOf(ee.toLowerCase()),
        regex: (ee, Pe) => Nx(Pe, ee),
        not_regex: (ee, Pe) => !Nx(Pe, ee),
        exact: (ee, Pe) => Pe === ee,
        is_not: (ee, Pe) => Pe !== ee
      },
      NL = wY("[Conversations]"),
      ML = "Conversations not available yet.";

    function qL(ee, Pe) {
      var Ne, Me, qe, ye, Ye, te, le;
      const se = null !== (Ne = null == ee ? void 0 : ee.flushIntervalMs) && void 0 !== Ne ? Ne : 3e3,
        Qe = null !== (Me = null == ee ? void 0 : ee.maxBufferSize) && void 0 !== Me ? Me : 100,
        xe = (null == Pe ? void 0 : Pe.consoleCapture) ? void 0 : null !== (qe = null == ee ? void 0 : ee.maxLogsPerInterval) && void 0 !== qe ? qe : 1e3,
        Re = ZN(xe) ? Math.max(Qe, 2048) : Math.max(Qe, xe),
        Le = Xq(Xq({}, function() {
          let ee = "",
            Pe = "";
          try {
            var Ne;
            const Me = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              qe = null == Me || null === (Ne = Me.navigator) || void 0 === Ne ? void 0 : Ne.userAgent;
            qe && ([ee, Pe] = OM(qe))
          } catch (ee) {}
          return function(ee, Pe) {
            const Ne = function(ee) {
              if (ee) return {}.hasOwnProperty.call(dY, ee) ? dY[ee] : ee
            }(ee);
            return Xq(Xq({}, Ne ? {
              "os.name": Ne
            } : {}), Pe ? {
              "os.version": Pe
            } : {})
          }(ee, Pe)
        }()), null == ee ? void 0 : ee.resourceAttributes);
      return {
        serviceName: null !== (ye = null !== (Ye = null == Le ? void 0 : Le["service.name"]) && void 0 !== Ye ? Ye : null == ee ? void 0 : ee.serviceName) && void 0 !== ye ? ye : null == Pe ? void 0 : Pe.serviceNameDefault,
        serviceVersion: null !== (te = null == Le ? void 0 : Le["service.version"]) && void 0 !== te ? te : null == ee ? void 0 : ee.serviceVersion,
        environment: null !== (le = null == Le ? void 0 : Le["deployment.environment"]) && void 0 !== le ? le : null == ee ? void 0 : ee.environment,
        resourceAttributes: Le,
        beforeSend: null == ee ? void 0 : ee.beforeSend,
        flushIntervalMs: se,
        maxBufferSize: Qe,
        maxQueueSize: Re,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: se,
        maxLogsPerInterval: xe,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const yL = ["debug", "log", "warn", "error", "info"],
      YL = ee => {
        for (; null == ee ? void 0 : ee.__rrweb_original__;) ee = ee.__rrweb_original__;
        return ee
      },
      tL = "console",
      lL = "__posthogHandledLogsRequestError",
      sL = (ee, Pe) => {
        const Ne = ee instanceof Error ? ee : new Error(Pe);
        return Ne[lL] = !0, Ne
      },
      QL = ee => !!ee && "object" == typeof ee && !0 === ee[lL];
    var xL = class {
      get _coreLogger() {
        var ee = this;
        return Xq(Xq({}, this._logger), {}, {
          error: function() {
            for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
            Ne.some(QL) || ee._logger.error(...Ne)
          }
        })
      }
      constructor(ee, Pe) {
        var Ne;
        this._configSource = ee, this._getSdkContext = Pe, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = wY("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ee, Pe;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ee = this._core) || void 0 === ee || ee.onReconnect(), null === (Pe = this._consoleCore) || void 0 === Pe || Pe.onReconnect())
        }, this._isLogsEnabled = !!(null === (Ne = ee.get()) || void 0 === Ne ? void 0 : Ne.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Me) {
            this._window = void 0
          }
          this._window && (IY(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ee, Pe, Ne, Me) {
        this._listenForReconnect();
        const qe = qL(this._configSource.get(), Ne);
        return [new DY(this._createHost(ee, Pe), qe, this._coreLogger, (() => this._getSdkContext()), (ee => ee()), void 0, Me), qe]
      }
      _getCore() {
        const ee = this._configSource.get();
        var Pe;
        return this._core && this._resolvedFrom === ee || (null === (Pe = this._core) || void 0 === Pe || Pe.reset(), this._resolvedFrom = ee, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ee => {
          this._queue = ee
        }))), this._core
      }
      _getConsoleCore() {
        const ee = this._configSource.get();
        var Pe;
        return this._consoleCore && this._consoleResolvedFrom === ee || (null === (Pe = this._consoleCore) || void 0 === Pe || Pe.reset(), this._consoleResolvedFrom = ee, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ee => {
          this._consoleQueue = ee
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, tL)), this._consoleCore
      }
      setup(ee) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ee, this._logger = ee.logger.createLogger("[logs]"), SR(ee.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ee)
        }))
      }
      _finishSetup(ee) {
        var Pe;
        this._listenForReconnect(), (null === (Pe = this._configSource.get()) || void 0 === Pe ? void 0 : Pe.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ee.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Ne = !1;
        const Me = ee.onRemoteConfig((ee => {
          var Pe;
          Ne = ee.ok && !0 === (null === (Pe = ee.config.logs) || void 0 === Pe ? void 0 : Pe.captureConsoleLogs), this.onRemoteConfig(ee)
        }));
        this._disposed ? Me.dispose() : (this._remoteConfigSubscription = Me, Ne || this.loadIfEnabled())
      }
      dispose() {
        var ee, Pe, Ne, Me, qe, ye, Ye;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Pe = this._window) || void 0 === Pe || Pe.removeEventListener("online", this._onReconnect), null === (Ne = this._consoleLogsDispose) || void 0 === Ne || Ne.call(this), this._consoleLogsDispose = void 0, null === (Me = this._core) || void 0 === Me || Me.clearQueue(), null === (qe = this._consoleCore) || void 0 === qe || qe.clearQueue(), null === (ye = this._core) || void 0 === ye || ye.reset(), null === (Ye = this._consoleCore) || void 0 === Ye || Ye.reset())
      }
      onRemoteConfig(ee) {
        var Pe, Ne;
        if (this._disposed) return;
        const Me = ee.ok ? null === (Pe = ee.config.logs) || void 0 === Pe ? void 0 : Pe.captureConsoleLogs : void 0;
        WN(Me) ? this._stopRecorderStartedByPersistedHint() : (null === (Ne = this._client) || void 0 === Ne || Ne.kv.set(this._configSource.captureHintKey, !!Me), Me ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ee, Pe, Ne, Me;
        this._stopConsoleRecorder(), null === (ee = this._core) || void 0 === ee || ee.clearQueue(), this._queue = [], null === (Pe = this._core) || void 0 === Pe || Pe.reset(), null === (Ne = this._consoleCore) || void 0 === Ne || Ne.clearQueue(), this._consoleQueue = [], null === (Me = this._consoleCore) || void 0 === Me || Me.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ee) {
        !this._disposed && this._client && this._getCore().captureLog(ee)
      }
      captureConsoleLog(ee) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ee)
      }
      captureBufferedConsoleLog(ee, Pe, Ne) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ee, {
          context: Pe,
          occurredAtMs: Ne
        })
      }
      _onOptOut() {
        var ee;
        this._stopConsoleRecorder(), null === (ee = this._consoleCore) || void 0 === ee || ee.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ee, Pe = this;
        if (this._isRecordingConsole || !(null === (ee = this._window) || void 0 === ee ? void 0 : ee.console)) return;
        const Ne = qL(this._configSource.get()).maxBufferSize;
        let Me = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Me = !1
        }));
        for (const qe of yL) {
          let ye;
          try {
            ye = YL(this._window.console[qe])
          } catch (ee) {
            continue
          }
          ye && this._consoleRecorderUnpatchers.push(qR(this._window.console, qe, (ee => {
            const Ye = function() {
              for (var ye = arguments.length, Ye = new Array(ye), te = 0; te < ye; te++) Ye[te] = arguments[te];
              try {
                Me && Pe._recordConsoleEntry(qe, Ye, Ne)
              } catch (qe) {}
              return ee.apply(Pe._window.console, Ye)
            };
            return Ye.__rrweb_original__ = ye, Ye
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ee, Pe, Ne) {
        var Me;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Pe.length)
          if (null === (Me = this._client) || void 0 === Me ? void 0 : Me.canCapture) {
            if (Ne > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ee,
                  args: Pe,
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
          for (const ee of this._consoleRecorderUnpatchers) ee();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ee = this._consoleBuffer;
        return this._stopConsoleRecorder(), ee
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ee, Pe) => this.captureLog({
            body: ee,
            level: "trace",
            attributes: Pe
          }),
          debug: (ee, Pe) => this.captureLog({
            body: ee,
            level: "debug",
            attributes: Pe
          }),
          info: (ee, Pe) => this.captureLog({
            body: ee,
            level: "info",
            attributes: Pe
          }),
          warn: (ee, Pe) => this.captureLog({
            body: ee,
            level: "warn",
            attributes: Pe
          }),
          error: (ee, Pe) => this.captureLog({
            body: ee,
            level: "error",
            attributes: Pe
          }),
          fatal: (ee, Pe) => this.captureLog({
            body: ee,
            level: "fatal",
            attributes: Pe
          })
        }), this._capture_logger
      }
      flushLogs(ee) {
        this._client && (ee ? this._flushViaTransport(ee) : (this._core && this._core.flush().catch((ee => this._logFlushError(ee))), this._consoleCore && this._consoleCore.flush().catch((ee => this._logFlushError(ee)))))
      }
      flush() {
        var ee = this;
        return rN((function*() {
          var Pe, Ne;
          const Me = null === (Pe = ee._core) || void 0 === Pe ? void 0 : Pe.flush().catch((Pe => ee._logFlushError(Pe))),
            qe = null === (Ne = ee._consoleCore) || void 0 === Ne ? void 0 : Ne.flush().catch((Pe => ee._logFlushError(Pe)));
          yield Me, yield qe
        }))()
      }
      _logFlushError(ee) {
        QL(ee) || this._logger.error("PostHog logs flush failed:", ee)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ee = this._getConsoleLoader();
        if (ee) {
          this._isLoading = !0;
          try {
            ee(((ee, Pe) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ee || !Pe) this._logger.error("Could not load logs script", ee), this._stopConsoleRecorder();
                else {
                  const ee = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Pe.initialize(this._client), this._isLoaded = !0, ee.length > 0 && Pe.replay(this._client, ee)
                }
            }))
          } catch (ee) {
            throw this._isLoading = !1, ee
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ee, Pe) {
        const Ne = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Ne.canCapture
          },
          getPersistedProperty: Pe => Pe === lN.LogsQueue ? ee() : void 0,
          setPersistedProperty(ee, Ne) {
            ee === lN.LogsQueue && Pe(null != Ne ? Ne : [])
          },
          _sendLogsBatch: ee => this._sendLogsBatch(ee),
          getLibraryId: () => Ne.library.name,
          getLibraryVersion: () => Ne.library.version
        }
      }
      _sendLogsBatch(ee) {
        return new Promise((Pe => {
          if (nl(this._consecutiveStatusZeroFailures, 3)) return void Pe({
            kind: "fatal",
            error: sL(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Ne = !1;
          const Me = ee => {
              Ne || (Ne = !0, clearTimeout(qe), Pe(ee))
            },
            qe = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Me({
                kind: "retry-later",
                error: sL(void 0, "logs request timed out")
              })
            }), 9e4),
            ye = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ee,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ee => {
            var Pe;
            const Ne = ee.statusCode;
            this._trackEndpointReachability(Ne, ye), Ne >= 200 && 300 > Ne ? Me({
              kind: "ok"
            }) : 413 === Ne ? Me({
              kind: "too-large"
            }) : 0 !== Ne && 408 !== Ne && 429 !== Ne && 500 > Ne ? Me({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Ne}`)
            }) : 0 === Ne ? (ee.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Me({
              kind: "retry-later",
              error: sL(ee.error, "logs request failed before receiving an HTTP response")
            })) : Me({
              kind: "retry-later",
              error: null !== (Pe = ee.error) && void 0 !== Pe ? Pe : new Error(`logs request failed with status ${Ne}`)
            })
          }), (ee => {
            Me({
              kind: "retry-later",
              error: ee
            })
          }))
        }))
      }
      _trackEndpointReachability(ee, Pe) {
        (0 !== ee || Pe) && (this._consecutiveStatusZeroFailures = Ul(ee, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ee) {
        this._queue.length > 0 && this._drainQueueViaTransport(ee, this._queue, this._resolvedConfig, this._client.library.name, (ee => {
          this._queue = ee
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ee, this._consoleQueue, this._consoleResolvedConfig, tL, (ee => {
          this._consoleQueue = ee
        }))
      }
      _drainQueueViaTransport(ee, Pe, Ne, Me, qe) {
        if (0 === Pe.length) return;
        const ye = Pe.map((ee => ee.record));
        qe([]);
        const Ye = KY(ye, jY(Ne, this._client.library.name, this._client.library.version), Me, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Ye,
          compression: "best-available",
          transport: ee,
          timeoutMs: 6e4
        }).catch((ee => this._logFlushError(ee)))
      }
    };
    const RL = wY("[NetworkMetrics]"),
      LL = () => {
        var ee;
        return (null == OP || null === (ee = OP.performance) || void 0 === ee ? void 0 : ee.now) ? OP.performance.now() : Date.now()
      },
      mL = {
        "http:": 80,
        "https:": 443
      },
      hL = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      uL = (ee, Pe) => {
        var Ne;
        const Me = String(Pe);
        return {
          method: String(ee).toUpperCase(),
          url: (null === (Ne = El(Me)) || void 0 === Ne ? void 0 : Ne.href) || Me
        }
      },
      HL = function(ee, Pe, Ne, Me, qe, ye) {
        let Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var te, le;
          const se = qe();
          if (!se) return;
          const Qe = Ne || void 0,
            xe = LL() - Me,
            Re = El(Pe.url);
          if (Re && "http:" !== Re.protocol && "https:" !== Re.protocol) return;
          const Le = {
              url: (null == Re ? void 0 : Re.href) || Pe.url,
              method: Pe.method
            },
            me = VN(se.name) ? se.name(Le) : jN(se.name) ? se.name : "http.client.request.duration";
          if (!me) return;
          const he = Ye && !Qe ? void 0 : ((ee, Pe) => ee ? 400 > ee ? void 0 : String(ee) : (null == Pe ? void 0 : Pe.name) || "_OTHER")(Qe, ye),
            ue = Xq(Xq(Xq(Xq(Xq({}, (ee => {
              const Pe = hL.has(ee) ? ee : "_OTHER";
              return Xq({
                "http.request.method": Pe
              }, "_OTHER" === Pe && ee !== Pe ? {
                "http.request.method_original": ee
              } : {})
            })(Le.method)), Re ? (ee => {
              return {
                "server.address": ee.hostname.startsWith("[") && ee.hostname.endsWith("]") ? ee.hostname.slice(1, -1) : ee.hostname,
                "server.port": Number(ee.port) || mL[ee.protocol],
                "url.scheme": ee.protocol.slice(0, -1),
                "url.template": (Pe = ee.pathname, Pe.split("/").map((ee => (ee => /^\d+$/.test(ee) || ee.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ee))(ee) ? ":id" : ee)).join("/"))
              };
              var Pe
            })(Re) : {}), Qe ? {
              "http.response.status_code": Qe
            } : {}), he ? {
              "error.type": he
            } : {}), null === (te = se.attributes) || void 0 === te ? void 0 : te.call(se, Le, {
              status: Qe,
              durationMs: xe
            }));
          null === (le = ee.metrics) || void 0 === le || le.histogram(me, xe, {
            unit: "ms",
            attributes: ue
          })
        } catch (ee) {
          RL.error("Failed to record network metric", ee)
        }
      },
      XL = () => {},
      dL = (ee, Pe) => VN(null == OP ? void 0 : OP.fetch) ? qR(OP, "fetch", (Ne => function() {
        for (var Me = arguments.length, qe = new Array(Me), ye = 0; ye < Me; ye++) qe[ye] = arguments[ye];
        const Ye = LL(),
          te = Ne.apply(this, qe);
        if (!Pe()) return te;
        try {
          var le, se, Qe;
          const [Ne, Me] = qe, ye = uL(null !== (le = null !== (se = null == Me ? void 0 : Me.method) && void 0 !== se ? se : null == Ne ? void 0 : Ne.method) && void 0 !== le ? le : "GET", null !== (Qe = null == Ne ? void 0 : Ne.url) && void 0 !== Qe ? Qe : Ne);
          return te.then((Ne => (HL(ee, ye, null == Ne ? void 0 : Ne.status, Ye, Pe, void 0, !0), Ne)), (Ne => {
            throw HL(ee, ye, void 0, Ye, Pe, Ne), Ne
          }))
        } catch (ee) {
          return RL.error("Failed to observe fetch", ee), te
        }
      })) : XL,
      VL = (ee, Pe) => {
        var Ne;
        const Me = null == OP || null === (Ne = OP.XMLHttpRequest) || void 0 === Ne ? void 0 : Ne.prototype;
        if (!Me) return XL;
        const qe = new WeakMap,
          ye = qR(Me, "open", (ee => function() {
            for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
            try {
              (() => VQ.has(this))() || qe.set(this, uL(Ne[0], Ne[1]))
            } catch (ee) {
              RL.error("Failed to observe XHR open", ee)
            }
            return ee.apply(this, Ne)
          })),
          Ye = qR(Me, "send", (Ne => function() {
            let Me;
            try {
              const Ne = qe.get(this);
              if (Ne && Pe()) {
                const qe = LL();
                Me = () => {
                  this.removeEventListener("loadend", Me), HL(ee, Ne, this.status, qe, Pe)
                }, IY(this, "loadend", Me)
              }
            } catch (ee) {
              RL.error("Failed to observe XHR send", ee)
            }
            try {
              for (var ye = arguments.length, Ye = new Array(ye), te = 0; te < ye; te++) Ye[te] = arguments[te];
              return Ne.apply(this, Ye)
            } catch (ee) {
              throw Me && this.removeEventListener("loadend", Me), ee
            }
          }));
        return () => {
          ye(), Ye()
        }
      },
      FL = new WeakMap,
      SL = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      ZL = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function jL(ee) {
      if (ee) return !0 === ee ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ee.intent,
        model: !1 !== ee.model
      }
    }

    function KL(ee, Pe) {
      return {}.hasOwnProperty.call(ee, Pe)
    }

    function zL(ee, Pe) {
      const Ne = Object.create(ee);
      return Pe && Object.defineProperty(Ne, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Pe
      }), Ne
    }

    function WL(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!jN(ee)) return;
      const Me = ee.trim();
      return Me ? (Ne ? function(ee, Pe) {
        return function(ee) {
          return ee.length >= 10240 && (Wy.test(ee) || function(ee) {
            const Pe = Jy.exec(ee);
            if (!Pe) return !1;
            let Ne;
            try {
              Ne = decodeURIComponent(ee.slice(Pe[0].length))
            } catch (ee) {
              return !1
            }
            return vy.test(Ne.replace(/[\r\n]/g, ""))
          }(ee) || Dy.test(ee) && ky.test(ee))
        }(ee) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ee, Pe, Ne) {
          const Me = 4 * Ne.maxStringLength;
          if (ee.length > Me) {
            const qe = Pe(ee.slice(0, function(ee, Pe) {
              let Ne = Pe;
              for (; Ne > 0 && !Uy.test(ee[Ne - 1]);) Ne--;
              return Ne
            }(ee, Me)));
            if (qe.length >= 2 * Ne.maxStringLength) return qe + Ne.truncationSuffix
          }
          return Pe(ee)
        }(ee, (ee => function(ee) {
          return tY(ee, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ee) {
          let Pe = ee.replace(ry, " ");
          return Pe = Pe.replace(By, zy), Pe = Pe.replace(Cy, zy), Pe = Pe.replace(fy, `$1${zy}`), Pe = Pe.replace(iy, QY), Pe = Pe.replace(Iy, zy), Pe = Pe.replace(cy, `$1${zy}`), Pe = Pe.replace(ay, `$1${zy}`), Pe
        }(lY(ee)))), Pe)
      }(Me, ZL) : Me).slice(0, Pe) : void 0
    }

    function kL(ee) {
      try {
        return FN(ee) && !0 === ee.isError
      } catch (ee) {
        return !1
      }
    }
    const DL = {
        featureFlags: class extends BR {
          constructor(ee) {
            const Pe = new fR(ee.config, ee._shouldDisableFlags());
            super(Pe), this.name = Vx, this._instance = ee, this._mutableConfigSource = Pe
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ee, Pe) {
            this._mutableConfigSource.update(ee, Pe), this._onConfigUpdated()
          }
        }
      },
      JL = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ee;
            return !!(null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee ? void 0 : ee.isStarted)
          }
          get status() {
            var ee, Pe;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ee = null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe ? void 0 : Pe.status) && void 0 !== ee ? ee : this._recordingStatus
          }
          constructor(ee) {
            if (this._instance = ee, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = xR, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ee, Pe;
                if (!(null == bP ? void 0 : bP.visibilityState) || "visible" === bP.visibilityState) return !0;
                const Ne = null == OP || null === (ee = OP.performance) || void 0 === ee || null === (Pe = ee.getEntriesByType) || void 0 === Pe ? void 0 : Pe.call(ee, "visibility-state");
                return !(null == Ne ? void 0 : Ne.length) || Ne.some((ee => "visible" === ee.name))
              })(), this._onVisibilityChange = () => {
                var ee, Pe;
                "visible" === (null == bP ? void 0 : bP.visibilityState) && (this._documentWasEverVisible = !0, null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || null === (Pe = ee.setDocumentWasEverVisible) || void 0 === Pe || Pe.call(ee, !0))
              }, !this._instance.sessionManager) throw LR.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == bP ? void 0 : bP.addEventListener) && IY(bP, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ee = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Pe;
            this._sessionRecordingDisposed = !0, null == bP || null === (Pe = bP.removeEventListener) || void 0 === Pe || Pe.call(bP, "visibilitychange", this._onVisibilityChange), ee ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ee;
            const Pe = !!(null === (ee = this._instance.get_property("$session_recording_remote_config")) || void 0 === ee ? void 0 : ee.enabled),
              Ne = !this._config.disable_session_recording,
              Me = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return OP && Pe && Ne && !Me
          }
          startIfEnabledOrStop(ee) {
            var Pe;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe ? void 0 : Pe.isStarted)) return;
            const Ne = !ZN(Object.assign) && !ZN(Array.from);
            this._isRecordingEnabled && Ne ? (this._lazyLoadAndStart(ee), LR.info("starting")) : (this._recordingStatus = xR, this.stopRecording())
          }
          _lazyLoadAndStart(ee) {
            var Pe, Ne;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = RR), (null == tN || null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe || null === (Pe = Pe.rrweb) || void 0 === Pe ? void 0 : Pe.record) && (null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne ? void 0 : Ne.initSessionRecording)) this._onScriptLoaded(ee);
              else {
                var Me, qe;
                const Pe = this._instance.sessionManager;
                null === (Me = tN.__PosthogExtensions__) || void 0 === Me || null === (qe = Me.loadExternalDependency) || void 0 === qe || qe.call(Me, this._instance, this._scriptName, (Ne => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Pe) return Ne ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), LR.error("could not load recorder", Ne)) : void this._onScriptLoaded(ee);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ee, Pe;
            null === (ee = this._persistFlagsOnSessionListener) || void 0 === ee || ee.call(this), this._persistFlagsOnSessionListener = void 0, null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe || Pe.stop()
          }
          _discardRecording() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Pe, Ne;
            null === (Pe = this._persistFlagsOnSessionListener) || void 0 === Pe || Pe.call(this), this._persistFlagsOnSessionListener = void 0, null === (Ne = this._lazyLoadedSessionRecording) || void 0 === Ne || Ne.discard({
              discardProducerEvents: ee
            })
          }
          _resetSampling() {
            var ee, Pe;
            null === (ee = this._persistence) || void 0 === ee || ee.unregister("$session_is_sampled"), null === (Pe = this._persistence) || void 0 === Pe || Pe.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ee, Pe) {
            if (WN(ee)) return null;
            const Ne = kN(ee) ? ee : parseFloat(ee);
            return "number" != typeof(Me = Ne) || !Number.isFinite(Me) || 0 > Me || Me > 1 ? (LR.warn(`${Pe} must be between 0 and 1. Ignoring invalid value:`, ee), null) : Ne;
            var Me
          }
          _persistRemoteConfig(ee) {
            if (this._persistence) {
              var Pe, Ne;
              const Me = this._persistence,
                qe = () => {
                  var Pe;
                  const Ne = !1 === ee.sessionRecording ? void 0 : ee.sessionRecording,
                    qe = this._validateSampleRate(null === (Pe = this._config.session_recording) || void 0 === Pe ? void 0 : Pe.sampleRate, "session_recording.sampleRate"),
                    ye = this._validateSampleRate(null == Ne ? void 0 : Ne.sampleRate, "remote config sampleRate"),
                    Ye = null != qe ? qe : ye;
                  WN(Ye) && this._resetSampling();
                  const te = null == Ne ? void 0 : Ne.minimumDurationMilliseconds;
                  Me.register({
                    [Be]: Xq(Xq({
                      cache_timestamp: Date.now(),
                      enabled: !!Ne
                    }, Ne), {}, {
                      networkPayloadCapture: Xq({
                        capturePerformance: ee.capturePerformance
                      }, null == Ne ? void 0 : Ne.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Ne ? void 0 : Ne.recordCanvas,
                        fps: null == Ne ? void 0 : Ne.canvasFps,
                        quality: null == Ne ? void 0 : Ne.canvasQuality
                      },
                      sampleRate: Ye,
                      minimumDurationMilliseconds: ZN(te) ? null : te,
                      endpoint: null == Ne ? void 0 : Ne.endpoint,
                      triggerMatchType: null == Ne ? void 0 : Ne.triggerMatchType,
                      masking: null == Ne ? void 0 : Ne.masking,
                      urlTriggers: null == Ne ? void 0 : Ne.urlTriggers,
                      version: null == Ne ? void 0 : Ne.version,
                      triggerGroups: null == Ne ? void 0 : Ne.triggerGroups
                    })
                  })
                };
              qe(), null === (Pe = this._persistFlagsOnSessionListener) || void 0 === Pe || Pe.call(this), this._persistFlagsOnSessionListener = null === (Ne = this._instance.sessionManager) || void 0 === Ne ? void 0 : Ne.onSessionId(qe)
            }
          }
          onRemoteConfig(ee) {
            const Pe = ee.ok ? ee.config : void 0;
            return Pe && "sessionRecording" in Pe ? !1 === Pe.sessionRecording ? (this._persistRemoteConfig(Pe), void this._discardRecording()) : (this._persistRemoteConfig(Pe), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [JP]: !0
            }), LR.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Ne;
            (null === (Ne = this._lazyLoadedSessionRecording) || void 0 === Ne ? void 0 : Ne.log) ? this._lazyLoadedSessionRecording.log(ee, Pe): LR.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ee, Pe;
            const Ne = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.get_property(Be);
            return (null == Ne || null === (Pe = Ne.scriptConfig) || void 0 === Pe ? void 0 : Pe.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ee = this._instance.get_property(Be);
            if (!ee) return !1;
            let Pe;
            try {
              Pe = "object" == typeof ee ? ee : JSON.parse(ee)
            } catch (ee) {
              return LR.warn("persisted remote config for session recording is invalid and will be ignored", ee), !1
            }
            return !WN(Pe.cache_timestamp) && 36e5 >= Date.now() - Pe.cache_timestamp
          }
          _onScriptLoaded(ee) {
            var Pe, Ne, Me;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.initSessionRecording)) return LR.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [DP]: !0
              });
              var qe;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (qe = tN.__PosthogExtensions__) || void 0 === qe ? void 0 : qe.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", LR.info("persisted remote config is stale, requesting fresh config before starting"), void new os(this._instance).load()
              }
              this._recordingStatus = RR, null === (Ne = (Me = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Ne || Ne.call(Me, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ee)
            } else this._recordingStatus = xR
          }
          onRRwebEmit(ee) {
            var Pe, Ne;
            null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe || null === (Ne = Pe.onRRwebEmit) || void 0 === Ne || Ne.call(Pe, ee)
          }
          overrideLinkedFlag() {
            var ee, Pe;
            this._lazyLoadedSessionRecording || null === (Pe = this._persistence) || void 0 === Pe || Pe.register({
              $replay_override_linked_flag: !0
            }), null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || ee.overrideLinkedFlag()
          }
          overrideSampling() {
            var ee, Pe;
            this._lazyLoadedSessionRecording || null === (Pe = this._persistence) || void 0 === Pe || Pe.register({
              $replay_override_sampling: !0
            }), null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || ee.overrideSampling()
          }
          overrideTrigger(ee) {
            var Pe, Ne;
            this._lazyLoadedSessionRecording || null === (Ne = this._persistence) || void 0 === Ne || Ne.register({
              ["url" === ee ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe || Pe.overrideTrigger(ee)
          }
          get sdkDebugProperties() {
            var ee;
            const Pe = {};
            for (const Me of mR) {
              var Ne;
              const ee = null === (Ne = this._instance.sessionPersistence) || void 0 === Ne ? void 0 : Ne.get_property(Me);
              ZN(ee) || (Pe[Me] = ee)
            }
            return Xq(Xq({}, Pe), (null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee ? void 0 : ee.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ee, Pe) {
            var Ne;
            return !!(null === (Ne = this._lazyLoadedSessionRecording) || void 0 === Ne ? void 0 : Ne.tryAddCustomEvent(ee, Pe))
          }
          flushBeforeIdentityReset() {
            var ee, Pe;
            null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || null === (Pe = ee.flushBeforeIdentityReset) || void 0 === Pe || Pe.call(ee)
          }
        }
      },
      vL = {
        autocapture: class extends bx {
          constructor(ee) {
            super(new eR(ee)), this.instance = ee
          }
        },
        historyAutocapture: class {
          constructor(ee) {
            this._isFlushingPageview = !1, this._instance = ee, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ee = this._getCaptureOptions();
            return !!(ee.path || ee.search || this._shouldCaptureHashChanges(ee))
          }
          startIfEnabled() {
            this.isEnabled && (UY.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, UY.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            OP && OP.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ee) {
            var Pe;
            if (!OP || (null === (Pe = OP.history[ee]) || void 0 === Pe ? void 0 : Pe.__posthog_wrapped__)) return;
            const Ne = this;
            qR(OP.history, ee, (Pe => function(Me, qe, ye) {
              var Ye;
              Ne._isUrlChanging(ye) && Ne._flushPendingPageview(), Pe.call(this, Me, qe, ye), Ne._capturePageview(ee, !Ne._isFlushingPageview && "popstate" !== (null == OP || null === (Ye = OP.event) || void 0 === Ye ? void 0 : Ye.type))
            }))
          }
          _getCurrentLocation() {
            const ee = null == OP ? void 0 : OP.location;
            if (null == ee ? void 0 : ee.pathname) return {
              pathname: ee.pathname,
              search: ee.search,
              hash: ee.hash
            }
          }
          _getCaptureOptions() {
            const ee = this._instance.config.capture_pageview;
            return "history_change" === ee ? {
              path: !0
            } : FN(ee) ? ee : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ee) {
            const Pe = this._getCaptureOptions(),
              Ne = this._lastLocation;
            return !(!Ne || !(Pe.path && ee.pathname !== Ne.pathname || Pe.search && ee.search !== Ne.search || this._shouldCaptureHashChanges(Pe) && ee.hash !== Ne.hash))
          }
          _capturePageview(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Pe || this._flushPendingPageview();
              const Ne = this._getCurrentLocation();
              if (!Ne) return;
              if (this._hasLocationChanged(Ne)) {
                const Ne = () => this._instance.capture(CP, {
                  navigation_type: ee
                });
                Pe ? (this._pendingPageview = Ne, Promise.resolve().then((() => this._flushPendingPageview()))) : Ne()
              }
              this._lastLocation = Ne
            } catch (Pe) {
              UY.error(`Error capturing ${ee} pageview`, Pe)
            }
          }
          _isUrlChanging(ee) {
            var Pe, Ne;
            return !(WN(ee) || !OP) && (null === (Pe = El(String(ee))) || void 0 === Pe ? void 0 : Pe.href) !== (null === (Ne = OP.location) || void 0 === Ne ? void 0 : Ne.href)
          }
          _flushPendingPageview() {
            const ee = this._pendingPageview;
            if (ee) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ee()
              } catch (ee) {
                UY.error("Error capturing deferred pageview", ee)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ee = () => {
              this._capturePageview("popstate")
            };
            IY(OP, "popstate", ee), this._popstateListener = () => {
              OP && OP.removeEventListener("popstate", ee)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ee = () => {
              this._capturePageview("hashchange")
            };
            IY(OP, "hashchange", ee), this._hashchangeListener = () => {
              OP && OP.removeEventListener("hashchange", ee)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ee) {
            var Pe;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ee, this._enabledServerSide = !!(null === (Pe = this.instance.persistence) || void 0 === Pe ? void 0 : Pe.props[ne]), this.rageclicks = new Ix(ee.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ee = 5e3;
            return FN(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ee = this._config.capture_heatmaps.flush_interval_milliseconds), ee
          }
          get isEnabled() {
            return WN(this._config.capture_heatmaps) ? WN(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              hR.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ee;
              clearInterval(null !== (ee = this._flushInterval) && void 0 !== ee ? ee : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Pe = ee.config;
            if (!("heatmaps" in Pe)) return;
            const Ne = !!Pe.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [ne]: Ne
            }), this._enabledServerSide = Ne, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ee = this._buffer;
            return this._buffer = void 0, ee
          }
          _onDeadClick(ee) {
            uR(ee.originalEvent) && this._onClick(ee.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == bP ? void 0 : bP.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            OP && bP && (this._flushHandler = this._flush.bind(this), IY(OP, BP, this._flushHandler), this._onClickHandler = ee => this._onClick(ee || (null == OP ? void 0 : OP.event)), IY(bP, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ee => this._onMouseMove(ee || (null == OP ? void 0 : OP.event)), IY(bP, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Fl(this.instance, dl, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), IY(bP, Fe, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ee;
            OP && bP && (this._flushHandler && OP.removeEventListener(BP, this._flushHandler), this._onClickHandler && bP.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && bP.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && bP.removeEventListener(Fe, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ee = this._deadClicksCapture) || void 0 === ee || ee.stop(), this._initialized = !1)
          }
          _getProperties(ee, Pe) {
            const Ne = this.instance.scrollManager.scrollY(),
              Me = this.instance.scrollManager.scrollX(),
              qe = this.instance.scrollManager.scrollElement(),
              ye = function(ee, Pe, Ne) {
                let Me = ee;
                for (; Me && Wt(Me) && !kt(Me, "body");) {
                  if (Me === Ne) return !1;
                  let te;
                  try {
                    var qe, ye, Ye;
                    te = null === (qe = null !== (ye = null === (Ye = Me.ownerDocument) || void 0 === Ye ? void 0 : Ye.defaultView) && void 0 !== ye ? ye : OP) || void 0 === qe ? void 0 : qe.getComputedStyle(Me).position
                  } catch (ee) {
                    return !1
                  }
                  if (RN(Pe, te)) return !0;
                  Me = gt(Me)
                }
                return !1
              }(wt(ee), ["fixed", "sticky"], qe);
            return {
              x: ee.clientX + (ye ? 0 : Me),
              y: ee.clientY + (ye ? 0 : Ne),
              target_fixed: ye,
              type: Pe
            }
          }
          _onClick(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Ne;
            if (zt(ee.target) || !uR(ee)) return;
            const Me = this._getProperties(ee, Pe);
            (null === (Ne = this.rageclicks) || void 0 === Ne ? void 0 : Ne.isRageClick(ee.clientX, ee.clientY, (new Date).getTime())) && Pl(wt(ee), this.instance.config.rageclick) && this._capture(Xq(Xq({}, Me), {}, {
              type: "rageclick"
            })), this._capture(Me)
          }
          _onMouseMove(ee) {
            !zt(ee.target) && uR(ee) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ee, "mousemove"))
            }), 500))
          }
          _capture(ee) {
            if (!OP) return;
            const Pe = this._config.disable_capture_url_hashes ? Qq(OP.location.href) : OP.location.href,
              Ne = this._config.custom_personal_data_properties,
              Me = this._config.mask_personal_data_properties ? [...Gl, ...Ne || []] : [],
              qe = ol(Pe, Me, Bl);
            this._buffer = this._buffer || {}, this._buffer[qe] || (this._buffer[qe] = []), this._buffer[qe].push(ee)
          }
          _flush() {
            this._buffer && !SN(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Fl,
        webVitalsAutocapture: class {
          constructor(ee) {
            var Pe;
            this._instance = ee, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Xq({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ee, Pe) => Xq(Xq({}, ee), {}, {
                [`$web_vitals_${Pe.name}_event`]: Xq({}, Pe),
                [`$web_vitals_${Pe.name}_value`]: Pe.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ee => {
              var Pe;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, WN(null == ee ? void 0 : ee.name) || WN(null == ee ? void 0 : ee.value)) return void YR.error("Invalid metric received", ee);
              const Ne = "string" == typeof ee.navigationURL ? ee.navigationURL : void 0,
                Me = this._maskedURL(Ne);
              if (ZN(Me)) return;
              const qe = kN(ee.navigationId) || "string" == typeof ee.navigationId ? `navigation:${ee.navigationId}` : `url:${Me}`;
              if (this._maxAllowedValue && ee.value >= this._maxAllowedValue) return void YR.error("Ignoring metric with value >= " + this._maxAllowedValue, ee);
              this._buffer.navigationKey !== qe && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), ZN(this._buffer.navigationKey) && (this._buffer.navigationKey = qe, this._buffer.url = Me), this._buffer.firstMetricTimestamp = ZN(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const ye = null === (Pe = this._instance.sessionManager) || void 0 === Pe ? void 0 : Pe.checkAndGetSessionAndWindowId(!0),
                Ye = Xq(Xq(Xq({}, ee), Ne ? {
                  navigationURL: Me
                } : {}), {}, {
                  $current_url: Me,
                  timestamp: Date.now()
                });
              if (delete Ye.entries, FN(ee.attribution) && this.attributionMetrics.indexOf(ee.name) > -1) {
                const Pe = {};
                for (const Ne of QR) {
                  const Me = "url" === Ne && "string" == typeof ee.attribution[Ne] ? this._maskedURL(ee.attribution[Ne]) : ee.attribution[Ne];
                  ZN(Me) || (Pe[Ne] = Me)
                }
                Ye.attribution = Pe
              } else delete Ye.attribution;
              ZN(ye) || (Ye.$session_id = ye.sessionId, Ye.$window_id = ye.windowId), this._buffer.metrics.push(Ye), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ee, Pe, Ne, Me, qe = !1;
              const ye = tN.__PosthogExtensions__,
                Ye = null == ye ? void 0 : ye.postHogWebVitalsCallbacksByFlavor,
                te = (null == Ye ? void 0 : Ye[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && ZN(Ye) ? null == ye ? void 0 : ye.postHogWebVitalsCallbacks : void 0);
              if (!ZN(te)) {
                const ye = te.withoutAttribution,
                  Ye = this.attributionMetrics;
                qe = !ZN(ye), ee = Ye.indexOf("LCP") > -1 ? te.onLCP : (null == ye ? void 0 : ye.onLCP) || te.onLCP, Pe = Ye.indexOf("CLS") > -1 ? te.onCLS : (null == ye ? void 0 : ye.onCLS) || te.onCLS, Ne = Ye.indexOf("FCP") > -1 ? te.onFCP : (null == ye ? void 0 : ye.onFCP) || te.onFCP, Me = Ye.indexOf("INP") > -1 ? te.onINP : (null == ye ? void 0 : ye.onINP) || te.onINP
              }
              if (!(ee && Pe && Ne && Me)) return void YR.error("web vitals callbacks not loaded - not starting");
              const le = {
                  reportSoftNavs: this.useSoftNavs
                },
                se = qe && this.attributionMetrics.indexOf("INP") > -1 ? Xq(Xq({}, le), {}, {
                  includeProcessedEventEntries: !1
                }) : le;
              this.allowedMetrics.indexOf("LCP") > -1 && ee(this._addToBuffer.bind(this), le), this.allowedMetrics.indexOf("CLS") > -1 && Pe(this._addToBuffer.bind(this), le), this.allowedMetrics.indexOf("FCP") > -1 && Ne(this._addToBuffer.bind(this), le), this.allowedMetrics.indexOf("INP") > -1 && Me(this._addToBuffer.bind(this), se), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Pe = this._instance.persistence) || void 0 === Pe ? void 0 : Pe.props[Te]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ee, Pe;
            const Ne = FN(this._perfConfig) ? null === (ee = this._perfConfig) || void 0 === ee ? void 0 : ee.web_vitals_allowed_metrics : void 0;
            return WN(Ne) ? (null === (Pe = this._instance.persistence) || void 0 === Pe ? void 0 : Pe.props.$web_vitals_allowed_metrics) || lR : Ne
          }
          get flushToCaptureTimeoutMs() {
            return (FN(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ee = FN(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return JN(ee) ? ee ? lR : [] : dN(ee) ? ee : sR
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ee = FN(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ee && ee
          }
          get _maxAllowedValue() {
            const ee = FN(this._perfConfig) && kN(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : tR;
            return ee > 0 && 6e4 >= ee ? tR : ee
          }
          get isEnabled() {
            const ee = null == eN ? void 0 : eN.protocol;
            if ("http:" !== ee && "https:" !== ee) return YR.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Pe = FN(this._perfConfig) ? this._perfConfig.web_vitals : JN(this._perfConfig) ? this._perfConfig : void 0;
            return JN(Pe) ? Pe : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (YR.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Pe = ee.config;
            if (!("capturePerformance" in Pe)) return;
            const Ne = FN(Pe.capturePerformance) && !!Pe.capturePerformance.web_vitals,
              Me = FN(Pe.capturePerformance) ? Pe.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Te]: Ne
            }), this._instance.persistence.register({
              [re]: Me
            })), this._enabledServerSide = Ne, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ee) {
            var Pe;
            const Ne = tN.__PosthogExtensions__,
              Me = this._callbackFlavor,
              qe = null == Ne ? void 0 : Ne.postHogWebVitalsCallbacksByFlavor;
            (null == qe ? void 0 : qe[Me]) || "web-vitals" === Me && ZN(qe) && (null == Ne ? void 0 : Ne.postHogWebVitalsCallbacks) ? ee() : null == Ne || null === (Pe = Ne.loadExternalDependency) || void 0 === Pe || Pe.call(Ne, this._instance, Me, (Pe => {
              Pe ? YR.error("failed to load script", Pe) : ee()
            }))
          }
          _maskedURL(ee) {
            const Pe = ee || (null == OP ? void 0 : OP.location.href);
            if (!Pe) return void YR.error("Could not determine current URL");
            const Ne = this._instance.config.disable_capture_url_hashes ? Qq(Pe) : Pe,
              Me = this._instance.config.custom_personal_data_properties,
              qe = this._instance.config.mask_personal_data_properties ? [...Gl, ...Me || []] : [];
            return ol(Ne, qe, Bl)
          }
        }
      },
      pL = {
        exceptionObserver: class {
          constructor(ee) {
            var Pe;
            this._startCapturing = () => {
              var ee;
              if (!OP || !this.isEnabled || !(null === (ee = tN.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.errorWrappingFunctions)) return;
              const Pe = tN.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Ne = tN.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Me = tN.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Pe(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Ne(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Me(this.captureException.bind(this)))
              } catch (ee) {
                PR.error("failed to start", ee), this._stopCapturing()
              }
            }, this._instance = ee, this._remoteEnabled = !!(null === (Pe = this._instance.persistence) || void 0 === Pe ? void 0 : Pe.props[Ue]), this._rateLimiter = new iN(Xq(Xq({}, function() {
              let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Pe, Ne, Me, qe;
              return {
                refillRate: null !== (Pe = null !== (Ne = ee.exceptionRateLimiterRefillRate) && void 0 !== Ne ? Ne : ee.__exceptionRateLimiterRefillRate) && void 0 !== Pe ? Pe : 1,
                bucketSize: null !== (Me = null !== (qe = ee.exceptionRateLimiterBucketSize) && void 0 !== qe ? qe : ee.__exceptionRateLimiterBucketSize) && void 0 !== Me ? Me : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: PR
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ee = this._instance.config.capture_exceptions;
            let Pe = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return FN(ee) ? Pe = Xq(Xq({}, Pe), ee) : (ZN(ee) ? this._remoteEnabled : ee) && (Pe = Xq(Xq({}, Pe), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Pe
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (PR.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ee) {
            var Pe, Ne, Me;
            (null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.errorWrappingFunctions) ? ee(): null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Me = Ne.loadExternalDependency) || void 0 === Me || Me.call(Ne, this._instance, "exception-autocapture", (Pe => {
              if (Pe) return PR.error("failed to load script", Pe);
              ee()
            }))
          }
          _stopCapturing() {
            var ee, Pe, Ne;
            null === (ee = this._unwrapOnError) || void 0 === ee || ee.call(this), this._unwrapOnError = void 0, null === (Pe = this._unwrapUnhandledRejection) || void 0 === Pe || Pe.call(this), this._unwrapUnhandledRejection = void 0, null === (Ne = this._unwrapConsoleError) || void 0 === Ne || Ne.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Pe = ee.config;
            "autocaptureExceptions" in Pe && (this._remoteEnabled = !!Pe.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Ue]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ee) {
            try {
              var Pe, Ne, Me;
              const qe = null !== (Pe = null == ee || null === (Ne = ee.$exception_list) || void 0 === Ne || null === (Ne = Ne[0]) || void 0 === Ne ? void 0 : Ne.type) && void 0 !== Pe ? Pe : "Exception";
              if (this._rateLimiter.consumeRateLimit(qe)) return void PR.info("Skipping exception capture because of client rate limiting.", {
                exception: qe
              });
              null === (Me = this._instance.exceptions) || void 0 === Me || Me.sendExceptionEvent(ee)
            } catch (ee) {}
          }
        },
        exceptions: class {
          constructor(ee) {
            var Pe, Ne;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Kq([new Iq, new qy, new Oq, new iq, new Ny, new Py, new aq, new My], function(ee) {
              for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
              return function(Pe) {
                let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const qe = [],
                  ye = Pe.split("\n"),
                  Ye = Math.min(ye.length, Me + 1e3),
                  te = [];
                for (let Qe = Me; Ye > Qe; Qe++) {
                  const Pe = ye[Qe];
                  if (Pe.length > 1024) continue;
                  const Me = Tq.test(Pe) ? Pe.replace(Tq, "$1") : Pe;
                  if (!Me.match(/\S*Error: /)) {
                    for (const Pe of Ne) {
                      const Ne = Pe(Me, ee);
                      if (Ne) {
                        qe.push(Ne);
                        const ee = gq(qe);
                        if (ee) {
                          for (let Pe = te.length - 1; Pe >= 0; Pe--) {
                            const Ne = te[Pe];
                            if (ee.start >= Ne.start + Ne.length) break;
                            te.pop()
                          }
                          te.push(ee)
                        }
                        break
                      }
                    }
                    if (Cq(qe, te) >= 50) break
                  }
                }
                const le = [...te].sort(((ee, Pe) => Pe.start - ee.start)),
                  se = le[le.length - 1];
                if (se) {
                  const ee = rq(qe, se);
                  qe.splice(se.start - ee, ee);
                  for (const Pe of le) Pe.start -= ee
                }
                for (const ee of le) Gq(qe, ee);
                return te.some((ee => 0 === ee.start && qe.length === ee.length)) && function(ee) {
                    const Pe = ee.map((ee => `${ee.function}|${ee.filename}|${ee.lineno}|${ee.colno}|${ee.module}`));
                    let Ne = 0;
                    for (let Me = 1; Pe.length > Me; Me++) fq(Pe, Me, Ne) && (Ne = Me);
                    ee.push(...ee.splice(0, Ne))
                  }(qe),
                  function(ee) {
                    if (!ee.length) return [];
                    const Pe = Array.from(ee);
                    return Pe.reverse(), Pe.slice(0, 50).map((ee => {
                      return Xq(Xq({}, ee), {}, {
                        filename: ee.filename || (Ne = Pe, Ne[Ne.length - 1] || {}).filename,
                        function: ee.function || "?"
                      });
                      var Ne
                    }))
                  }(qe)
              }
            }("web:javascript", nq, Eq)), this._instance = ee, this._suppressionRules = null !== (Pe = null === (Ne = this._instance.persistence) || void 0 === Ne ? void 0 : Ne.get_property("$error_tracking_suppression_rules")) && void 0 !== Pe ? Pe : [], this._exceptionStepsConfig = sy(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Qy(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = sy(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ee) {
            var Pe, Ne, Me;
            if (!ee.ok) return;
            const qe = ee.config;
            if (!("errorTracking" in qe)) return;
            const ye = null !== (Pe = null === (Ne = qe.errorTracking) || void 0 === Ne ? void 0 : Ne.suppressionRules) && void 0 !== Pe ? Pe : [],
              Ye = null === (Me = qe.errorTracking) || void 0 === Me ? void 0 : Me.captureExtensionExceptions;
            this._suppressionRules = ye, this._instance.persistence && this._instance.persistence.register({
              [we]: this._suppressionRules,
              [Ee]: Ye
            })
          }
          get _captureExtensionExceptions() {
            var ee;
            const Pe = !!this._instance.get_property(Ee),
              Ne = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ee = null != Ne ? Ne : Pe) && void 0 !== ee && ee
          }
          buildProperties(ee, Pe) {
            return this._errorPropertiesBuilder.buildFromUnknown(ee, {
              syntheticException: null == Pe ? void 0 : Pe.syntheticException,
              mechanism: {
                handled: null == Pe ? void 0 : Pe.handled
              }
            })
          }
          addExceptionStep(ee, Pe) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!jN(ee) || 0 === ee.trim().length) return void iR.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Ne,
                droppedKeys: Me
              } = function(ee) {
                if (!ee) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Pe = [];
                return {
                  sanitizedProperties: Object.keys(ee).reduce(((Ne, Me) => ty.has(Me) ? (Pe.push(Me), Ne) : (Ne[Me] = ee[Me], Ne)), {}),
                  droppedKeys: Pe
                }
              }(this._coerceExceptionStepProperties(Pe));
              Me.length > 0 && iR.warn("Ignoring reserved exception step fields", {
                droppedKeys: Me
              }), this._exceptionStepsBuffer.add(Xq({
                [yy]: ee,
                [Yy]: (new Date).toISOString()
              }, Ne))
            } catch (ee) {
              iR.error("Failed to add exception step. Ignoring breadcrumb.", ee)
            }
          }
          sendExceptionEvent(ee) {
            try {
              const Pe = ee.$exception_list;
              if (this._isExceptionList(Pe)) {
                if (this._matchesSuppressionRule(Pe)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void iR.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Pe)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void iR.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Pe)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void iR.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Pe)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void iR.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Ne = this._exceptionStepsConfig.enabled && WN(ee.$exception_steps) ? this._addBufferedExceptionSteps(ee) : ee,
                Me = function() {
                  if ("u" > typeof process) {
                    var ee;
                    const Pe = null === (ee = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ee ? void 0 : ee.trim();
                    if (Pe) return Pe
                  }
                  const Pe = globalThis._posthogReleaseId;
                  return "string" == typeof Pe && Pe.length > 0 ? Pe : void 0
                }();
              Me && (Ne.$release_id = Me);
              try {
                const ee = this._instance.capture("$exception", Ne, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ee && this._exceptionStepsBuffer.clear(), ee
              } catch (ee) {
                return IR(ee) || iR.error("Failed to capture exception event. Dropping this exception.", ee), void this._exceptionStepsBuffer.clear()
              }
            } catch (ee) {
              return void(IR(ee) || iR.error("Failed to process exception event. Ignoring this exception.", ee))
            }
          }
          _addBufferedExceptionSteps(ee) {
            try {
              const Pe = this._exceptionStepsBuffer.getAttachable();
              return 0 === Pe.length ? ee : Xq(Xq({}, ee), {}, {
                $exception_steps: Pe
              })
            } catch (qe) {
              return iR.error("Failed to read buffered exception steps. Capturing exception without steps.", qe), ee
            }
          }
          _addDroppedExceptionStep(ee) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [yy]: ee,
              [Yy]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ee) {
            return FN(ee) ? Xq({}, ee) : {}
          }
          _getExceptionStepsConfig() {
            var ee, Pe;
            return null !== (ee = null === (Pe = this._instance.config.error_tracking) || void 0 === Pe ? void 0 : Pe.exception_steps) && void 0 !== ee ? ee : {}
          }
          _matchesSuppressionRule(ee) {
            if (0 === ee.length) return !1;
            try {
              const Pe = ee.reduce(((ee, Pe) => {
                let {
                  type: Ne,
                  value: Me
                } = Pe;
                return jN(Ne) && Ne.length > 0 && ee.$exception_types.push(Ne), jN(Me) && Me.length > 0 && ee.$exception_values.push(Me), ee
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ee => {
                const Ne = ee.values.map((ee => {
                  const Ne = qx[ee.operator],
                    Me = Pe[ee.key];
                  if (!Ne || !Me) return !1;
                  const qe = dN(ee.value) ? ee.value : [ee.value];
                  return qe.length > 0 && Ne(qe, Me)
                }));
                return "OR" === ee.type ? Ne.some(Boolean) : Ne.every(Boolean)
              }))
            } catch (ee) {
              return iR.warn("Failed to evaluate suppression rules. Capturing the exception.", ee), !1
            }
          }
          _isExtensionException(ee) {
            const Pe = ee.flatMap((ee => {
                var Pe, Ne;
                return null !== (Pe = null === (Ne = ee.stacktrace) || void 0 === Ne ? void 0 : Ne.frames) && void 0 !== Pe ? Pe : []
              })),
              Ne = Pe.filter((ee => {
                let {
                  filename: Pe
                } = ee;
                return !!Pe && aR.some((ee => Pe.startsWith(ee)))
              }));
            return 0 !== Ne.length && (!Ne.every((ee => {
              let {
                filename: Pe
              } = ee;
              return !!Pe && Pe.startsWith(OR)
            })) || ee.some((ee => {
              let {
                type: Pe,
                value: Ne
              } = ee;
              return "NoResponse" === Pe || jN(Ne) && cR.some((ee => {
                let {
                  value: Pe,
                  exact: Me
                } = ee;
                return Me ? Ne === Pe : Ne.includes(Pe)
              }))
            })) && !Pe.some((ee => {
              let {
                in_app: Pe,
                filename: Ne
              } = ee;
              return Pe && !(null == Ne ? void 0 : Ne.startsWith(OR))
            })))
          }
          _isInjectedBrowserScriptException(ee) {
            return ee.some((ee => {
              let {
                value: Pe
              } = ee;
              return jN(Pe) && bR.some((ee => Pe.includes(ee)))
            }))
          }
          _isPostHogException(ee) {
            if (ee.length > 0) {
              var Pe, Ne, Me, qe;
              const ye = null !== (Pe = null === (Ne = ee[0].stacktrace) || void 0 === Ne ? void 0 : Ne.frames) && void 0 !== Pe ? Pe : [],
                Ye = ye[ye.length - 1];
              return null !== (Me = null == Ye || null === (qe = Ye.filename) || void 0 === qe ? void 0 : qe.includes("posthog.com/static")) && void 0 !== Me && Me
            }
            return !1
          }
          _isExceptionList(ee) {
            return !WN(ee) && dN(ee)
          }
        }
      },
      AL = Xq({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ee) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ee
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Pe = ee.config;
            if ("productTours" in Pe) {
              var Ne, Me;
              if (this._persistence && this._persistence.register({
                  [ge]: !!Pe.productTours
                }), !XR(this._instance)) return !this._productTourManager && WN(null === (Ne = this._persistence) || void 0 === Ne ? void 0 : Ne.props.ph_product_tours) || HR.info("product tours disabled; stopping and clearing cached tours"), null === (Me = this._productTourManager) || void 0 === Me || Me.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && XR(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ee) {
            var Pe, Ne, Me;
            (null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.generateProductTours) ? ee(): null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Me = Ne.loadExternalDependency) || void 0 === Me || Me.call(Ne, this._instance, "product-tours", (Pe => {
              Pe ? HR.error("Could not load product tours script", Pe) : ee()
            }))
          }
          _startProductTours() {
            var ee;
            !this._productTourManager && (null === (ee = tN.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.generateProductTours) && (this._productTourManager = tN.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (dN(this._cachedTours) && !Pe) return void ee(this._cachedTours, {
              isLoaded: !0
            });
            const Ne = this._persistence;
            if (Ne) {
              const Me = Ne.props[xP];
              if (dN(Me) && !Pe) return this._cachedTours = Me, void ee(Me, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Pe => {
                if (!XR(this._instance)) return void ee([], {
                  isLoaded: !0
                });
                const Me = Pe.statusCode;
                if (200 !== Me || !Pe.json) {
                  const Ne = `Product Tours API could not be loaded, status: ${Me}`;
                  return 0 === Me ? Pe.error || HR.warn(Ne) : HR.error(Ne), void ee([], {
                    isLoaded: !1,
                    error: Ne
                  })
                }
                const qe = dN(Pe.json.product_tours) ? Pe.json.product_tours : [];
                this._cachedTours = qe, Ne && Ne.register({
                  [xP]: qe
                }), ee(qe, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ee) {
            WN(this._productTourManager) ? ee([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ee)
          }
          showProductTour(ee) {
            var Pe;
            null === (Pe = this._productTourManager) || void 0 === Pe || Pe.showTourById(ee)
          }
          previewTour(ee) {
            this._productTourManager ? this._productTourManager.previewTour(ee) : this._loadScript((() => {
              var Pe;
              this._startProductTours(), null === (Pe = this._productTourManager) || void 0 === Pe || Pe.previewTour(ee)
            }))
          }
          dismissProductTour() {
            var ee;
            null === (ee = this._productTourManager) || void 0 === ee || ee.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ee;
            null === (ee = this._productTourManager) || void 0 === ee || ee.nextStep()
          }
          previousStep() {
            var ee;
            null === (ee = this._productTourManager) || void 0 === ee || ee.previousStep()
          }
          clearCache() {
            var ee;
            this._cachedTours = null, null === (ee = this._persistence) || void 0 === ee || ee.unregister("ph_product_tours")
          }
          resetTour(ee) {
            var Pe;
            null === (Pe = this._productTourManager) || void 0 === Pe || Pe.resetTour(ee)
          }
          resetAllTours() {
            var ee;
            null === (ee = this._productTourManager) || void 0 === ee || ee.resetAllTours()
          }
          cancelPendingTour(ee) {
            var Pe;
            null === (Pe = this._productTourManager) || void 0 === Pe || Pe.cancelPendingTour(ee)
          }
        }
      }, DL),
      nL = {
        siteApps: class {
          constructor(ee) {
            this._instance = ee, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ee, Pe) {
            if (!Pe) return;
            const Ne = this.globalsForEvent(Pe);
            this._bufferedInvocations.push(Ne), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ee;
            return null === (ee = tN._POSTHOG_REMOTE_CONFIG) || void 0 === ee || null === (ee = ee[this._instance.config.token]) || void 0 === ee ? void 0 : ee.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ee = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ee(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ee) {
            var Pe, Ne, Me, qe, ye, Ye, te;
            if (!ee) throw new Error("Event payload is required");
            const le = {},
              se = this._instance.get_property("$groups") || [],
              Qe = this._instance.get_property("$stored_group_properties") || {};
            for (const [Le, me] of Object.entries(Qe)) le[Le] = {
              id: se[Le],
              type: Le,
              properties: me
            };
            const {
              $set_once: xe,
              $set: Re
            } = ee;
            return {
              event: Xq(Xq({}, Ky(ee, dR)), {}, {
                properties: Xq(Xq(Xq({}, ee.properties), Re ? {
                  $set: Xq(Xq({}, null !== (Pe = null === (Ne = ee.properties) || void 0 === Ne ? void 0 : Ne.$set) && void 0 !== Pe ? Pe : {}), Re)
                } : {}), xe ? {
                  $set_once: Xq(Xq({}, null !== (Me = null === (qe = ee.properties) || void 0 === qe ? void 0 : qe.$set_once) && void 0 !== Me ? Me : {}), xe)
                } : {}),
                elements_chain: null !== (ye = null === (Ye = ee.properties) || void 0 === Ye ? void 0 : Ye.$elements_chain) && void 0 !== ye ? ye : "",
                distinct_id: null === (te = ee.properties) || void 0 === te ? void 0 : te.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: le
            }
          }
          _prepareElementForSiteApp(ee) {
            var Pe;
            const Ne = null === (Pe = ee.tagName) || void 0 === Pe ? void 0 : Pe.toLowerCase();
            return "style" === Ne && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ee) || (VR.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Ne && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ee) || (VR.error("prepare_external_dependency_script returned null"), null) : ee
          }
          _patchSiteAppElementInsertionMethods() {
            var ee, Pe, Ne, Me, qe, ye, Ye, te;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const le = null == bP ? void 0 : bP.defaultView,
              se = null == le || null === (ee = le.Node) || void 0 === ee ? void 0 : ee.prototype;
            if (!le || !se) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Qe = [],
              xe = this,
              Re = new WeakSet,
              Le = (ee, Pe, Ne) => {
                if (!(null == ee ? void 0 : ee[Pe])) return;
                const Me = ee[Pe];
                ee[Pe] = Ne(Me), Qe.push((() => {
                  ee[Pe] = Me
                }))
              },
              me = ee => {
                if (Re.has(ee)) return ee;
                const Pe = xe._prepareElementForSiteApp(ee);
                return Pe && Re.add(Pe), Pe
              },
              he = ee => ee.map((ee => "string" == typeof ee ? ee : me(ee))).filter((ee => !zN(ee)));
            return Le(se, "appendChild", (ee => function(Pe) {
              const Ne = me(Pe);
              return Ne ? ee.call(this, Ne) : Pe
            })), Le(se, "insertBefore", (ee => function(Pe, Ne) {
              const Me = me(Pe);
              return Me ? ee.call(this, Me, Ne) : Pe
            })), Le(se, "replaceChild", (ee => function(Pe, Ne) {
              const Me = me(Pe);
              return Me ? ee.call(this, Me, Ne) : Ne
            })), [null === (Pe = le.Element) || void 0 === Pe ? void 0 : Pe.prototype, null === (Ne = le.Document) || void 0 === Ne ? void 0 : Ne.prototype, null === (Me = le.DocumentFragment) || void 0 === Me ? void 0 : Me.prototype].forEach((ee => {
              Le(ee, "append", (ee => function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                return ee.apply(this, he(Ne))
              })), Le(ee, "prepend", (ee => function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                return ee.apply(this, he(Ne))
              }))
            })), [null === (qe = le.Element) || void 0 === qe ? void 0 : qe.prototype, null === (ye = le.CharacterData) || void 0 === ye ? void 0 : ye.prototype, null === (Ye = le.DocumentType) || void 0 === Ye ? void 0 : Ye.prototype].forEach((ee => {
              Le(ee, "before", (ee => function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                return ee.apply(this, he(Ne))
              })), Le(ee, "after", (ee => function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                return ee.apply(this, he(Ne))
              })), Le(ee, "replaceWith", (ee => function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                const qe = he(Ne);
                return Ne.length && !qe.length ? void 0 : ee.apply(this, qe)
              }))
            })), Le(null === (te = le.Element) || void 0 === te ? void 0 : te.prototype, "insertAdjacentElement", (ee => function(Pe, Ne) {
              const Me = me(Ne);
              return Me ? ee.call(this, Pe, Me) : null
            })), this._restoreSiteAppElementPatches = () => {
              Qe.forEach((ee => ee())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ee = !1;
            return () => {
              var Pe;
              ee || (ee = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Pe = this._restoreSiteAppElementPatches) || void 0 === Pe || Pe.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ee) {
            let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Ne = this._patchSiteAppElementInsertionMethods();
            try {
              const Me = ee(Ne);
              return Pe && Ne(), Me
            } catch (ee) {
              throw Ne(), ee
            }
          }
          setupSiteApp(ee) {
            const Pe = this.apps[ee.id],
              Ne = () => {
                var Ne;
                !Pe.errored && this._bufferedInvocations.length && (VR.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ee.id}`), this._bufferedInvocations.forEach((ee => this._runWithPreparedSiteAppElements((() => {
                  var Ne;
                  return null === (Ne = Pe.processEvent) || void 0 === Ne ? void 0 : Ne.call(Pe, ee)
                })))), Pe.processedBuffer = !0), Object.values(this.apps).every((ee => ee.processedBuffer || ee.errored)) && (null === (Ne = this._stopBuffering) || void 0 === Ne || Ne.call(this))
              };
            let Me = !1;
            const qe = qe => {
              Pe.errored = !qe, Pe.loaded = !0, VR.info(`Site app with id ${ee.id} ${qe?"loaded":"errored"}`), Me && Ne()
            };
            try {
              const {
                processEvent: Ne
              } = this._runWithPreparedSiteAppElements((Pe => ee.init({
                posthog: this._instance,
                callback(ee) {
                  Pe(), qe(ee)
                }
              })), !1);
              Ne && (Pe.processEvent = Ne), Me = !0
            } catch (Pe) {
              VR.error(FR + ee.id, Pe), qe(!1)
            }
            if (Me && Pe.loaded) try {
              Ne()
            } catch (Ne) {
              VR.error(`Error while processing buffered events PostHog app with config id ${ee.id}`, Ne), Pe.errored = !0
            }
          }
          _setupSiteApps() {
            const ee = this.siteAppLoaders || [];
            for (const Pe of ee) this.apps[Pe.id] = {
              id: Pe.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Pe of ee) this.setupSiteApp(Pe)
          }
          _onCapturedEvent(ee) {
            if (0 === Object.keys(this.apps).length) return;
            const Pe = this.globalsForEvent(ee);
            for (const Ne of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ee;
                return null === (ee = Ne.processEvent) || void 0 === ee ? void 0 : ee.call(Ne, Pe)
              }))
            } catch (Pe) {
              VR.error(`Error while processing event ${ee.event} for site app ${Ne.id}`, Pe)
            }
          }
          onRemoteConfig(ee) {
            var Pe, Ne, Me;
            if (null === (Pe = this.siteAppLoaders) || void 0 === Pe ? void 0 : Pe.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ee => this._onCapturedEvent(ee)))) : void VR.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Ne = this._stopBuffering) || void 0 === Ne || Ne.call(this), !ee.ok) return;
            const qe = ee.config;
            if (null === (Me = qe.siteApps) || void 0 === Me ? void 0 : Me.length)
              if (this.isEnabled)
                for (const {
                    id: te,
                    url: le
                  }
                  of qe.siteApps) {
                  var ye, Ye;
                  tN[`__$$ph_site_app_${te}`] = this._instance, null === (ye = tN.__PosthogExtensions__) || void 0 === ye || null === (Ye = ye.loadSiteApp) || void 0 === Ye || Ye.call(ye, this._instance, le, (ee => {
                    if (ee) return VR.error(FR + te, ee)
                  }))
                } else VR.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      UL = {
        tracingHeaders: class {
          constructor(ee) {
            this._instance = ee, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ee = this._syncHostnamesForPatch();
              var Pe, Ne;
              ee ? (ZN(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe || null === (Pe = Pe.tracingHeadersPatchFns) || void 0 === Pe ? void 0 : Pe._patchXHR(ee, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), ZN(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Ne = Ne.tracingHeadersPatchFns) || void 0 === Ne ? void 0 : Ne._patchFetch(ee, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ee) {
            var Pe, Ne, Me;
            (null === (Pe = tN.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.tracingHeadersPatchFns) ? ee(): null === (Ne = tN.__PosthogExtensions__) || void 0 === Ne || null === (Me = Ne.loadExternalDependency) || void 0 === Me || Me.call(Ne, this._instance, "tracing-headers", (Pe => {
              if (Pe) return yR.error("failed to load script", Pe);
              ee()
            }))
          }
          _getConfiguredHostnames() {
            var ee, Pe;
            return null !== (ee = null !== (Pe = this._instance.config.tracing_headers) && void 0 !== Pe ? Pe : this._instance.config.addTracingHeaders) && void 0 !== ee ? ee : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ee = this._getConfiguredHostnames();
            return dN(ee) ? (dN(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ee) : this._hostnamesForPatch = [...ee], ee.length > 0 ? this._hostnamesForPatch : void 0) : (dN(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ee || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ee, Pe;
            null === (ee = this._restoreXHRPatch) || void 0 === ee || ee.call(this), null === (Pe = this._restoreFetchPatch) || void 0 === Pe || Pe.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      wL = Xq({
        surveys: class extends KR {
          constructor(ee) {
            var Pe;
            super(new vR(ee), (Pe = ee, {
              get projectToken() {
                return Pe.config.token
              },
              kv: new JR(Pe)
            })), this._instance = ee
          }
          _sendSurveysRequest(ee, Pe) {
            const Ne = Pe.query ? KQ(ee, Pe.query) : ee;
            return new Promise((ee => {
              var Me;
              this._instance._send_request({
                method: Pe.method,
                url: this._instance.requestRouter.endpointFor(null !== (Me = Pe.target) && void 0 !== Me ? Me : "api", Ne),
                data: Pe.body,
                headers: Pe.headers,
                timeout: Pe.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Pe.transport,
                compression: Pe.compression,
                timestampMode: Pe.sentAt,
                callback: ee
              })
            }))
          }
        }
      }, DL),
      EL = {
        toolbar: class {
          constructor(ee) {
            this.instance = ee
          }
          _setToolbarState(ee) {
            tN.ph_toolbar_state = ee
          }
          _getToolbarState() {
            var ee;
            return null !== (ee = tN.ph_toolbar_state) && void 0 !== ee ? ee : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Me, qe;
            if (iY(this.instance.config)) return !1;
            if (!OP || !bP) return !1;
            ee = null !== (Me = ee) && void 0 !== Me ? Me : OP.location, Ne = null !== (qe = Ne) && void 0 !== qe ? qe : OP.history;
            try {
              if (!Pe) {
                try {
                  OP.localStorage.setItem("test", "test"), OP.localStorage.removeItem("test")
                } catch (ee) {
                  return !1
                }
                Pe = null == OP ? void 0 : OP.localStorage
              }
              const Me = pR || gl(ee.hash, "__posthog") || gl(ee.hash, "state");
              let qe;
              const ye = Me ? xq((() => JSON.parse(atob(decodeURIComponent(Me))))) || xq((() => JSON.parse(decodeURIComponent(Me)))) : null;
              return ye && "ph_authorize" === ye.action ? (qe = ye, qe.source = "url", qe && Object.keys(qe).length > 0 && (ye.desiredHash ? ee.hash = ye.desiredHash : Ne ? Ne.replaceState(Ne.state, "", ee.pathname + ee.search) : ee.hash = "")) : (qe = JSON.parse(Pe.getItem(AR) || "{}"), qe.source = "localstorage", delete qe.userIntent), !(!qe.token || this.instance.config.token !== qe.token || (this.loadToolbar(qe), 0))
            } catch (ee) {
              return !1
            }
          }
          _callLoadToolbar(ee) {
            const Pe = tN.ph_load_toolbar || tN.ph_load_editor;
            !WN(Pe) && VN(Pe) ? Pe(ee, this.instance) : nR.warn("No toolbar load function found")
          }
          loadToolbar(ee) {
            const Pe = !!(null == bP ? void 0 : bP.getElementById("__POSTHOG_TOOLBAR__"));
            if (!OP || Pe) return !1;
            const Ne = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Me = Xq(Xq({
                token: this.instance.config.token
              }, ee), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Ne ? {
                instrument: !1
              } : {});
            if (OP.localStorage.setItem(AR, JSON.stringify(Xq(Xq({}, Me), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Me);
            else if (0 === this._getToolbarState()) {
              var qe, ye;
              this._setToolbarState(1), null === (qe = tN.__PosthogExtensions__) || void 0 === qe || null === (ye = qe.loadExternalDependency) || void 0 === ye || ye.call(qe, this.instance, "toolbar", (ee => {
                if (ee) return nR.error("[Toolbar] Failed to load", ee), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Me)
              })), IY(OP, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Me)
              }))
            }
            return !0
          }
          _loadEditor(ee) {
            return this.loadToolbar(ee)
          }
          maybeLoadEditor() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ee, Pe, Ne)
          }
        }
      },
      TL = Xq({
        experiments: class ee {
          get _config() {
            return this._instance.config
          }
          constructor(Pe) {
            var Ne = this;
            this._instance = Pe, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Ne.getWebExperiments((Pe => {
                ee._logInfo("retrieved web experiments from the server"), Ne._flagToExperiments = new Map, Pe.forEach((Pe => {
                  if (Pe.feature_flag_key) {
                    var Me;
                    Ne._flagToExperiments && (ee._logInfo("setting flag key ", Pe.feature_flag_key, " to web experiment ", Pe), null === (Me = Ne._flagToExperiments) || void 0 === Me || Me.set(Pe.feature_flag_key, Pe));
                    const qe = Ne._instance.getFeatureFlag(Pe.feature_flag_key);
                    jN(qe) && Pe.variants[qe] && Ne._applyTransforms(Pe.name, qe, Pe.variants[qe].transforms)
                  } else if (Pe.variants)
                    for (const qe in Pe.variants) {
                      const Me = Pe.variants[qe];
                      ee._matchesTestVariant(Me, Ne._instance) && Ne._applyTransforms(Pe.name, qe, Me.transforms)
                    }
                }))
              }), Pe)
            }, this._instance.onFeatureFlags((ee => {
              this.onFeatureFlags(ee)
            }))
          }
          initialize() {}
          onFeatureFlags(Pe) {
            if (this._is_bot()) ee._logInfo(eL);
            else if (!this._config.disable_web_experiments) {
              if (WN(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ee._logInfo("applying feature flags", Pe), Pe.forEach((ee => {
                var Pe;
                if (this._flagToExperiments && (null === (Pe = this._flagToExperiments) || void 0 === Pe ? void 0 : Pe.has(ee))) {
                  var Ne;
                  const Pe = this._instance.getFeatureFlag(ee),
                    Me = null === (Ne = this._flagToExperiments) || void 0 === Ne ? void 0 : Ne.get(ee);
                  Pe && (null == Me ? void 0 : Me.variants[Pe]) && this._applyTransforms(Me.name, Pe, Me.variants[Pe].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Pe = ee.getWindowLocation();
            if (null == Pe ? void 0 : Pe.search) {
              const Ne = Tl(null == Pe ? void 0 : Pe.search, "__experiment_id"),
                Me = Tl(null == Pe ? void 0 : Pe.search, "__experiment_variant");
              Ne && Me && (ee._logInfo(`previewing web experiments ${Ne} && ${Me}`), this.getWebExperiments((ee => {
                this._showPreviewWebExperiment(parseInt(Ne), Me, ee)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ee, Pe, Ne) {
            if (this._config.disable_web_experiments && !Ne) return ee([]);
            const Me = this._instance.get_property("$web_experiments");
            if (Me && !Pe) return ee(Me);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Pe => ee(200 === Pe.statusCode && Pe.json && Pe.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Pe, Ne, Me) {
            const qe = Me.filter((ee => ee.id === Pe));
            qe && qe.length > 0 && (ee._logInfo(`Previewing web experiment [${qe[0].name}] with variant [${Ne}]`), this._applyTransforms(qe[0].name, Ne, qe[0].variants[Ne].transforms))
          }
          static _matchesTestVariant(Pe, Ne) {
            return !WN(Pe.conditions) && ee._matchUrlConditions(Pe, Ne) && ee._matchUTMConditions(Pe)
          }
          static _matchUrlConditions(Pe, Ne) {
            var Me;
            if (WN(Pe.conditions) || WN(null === (Me = Pe.conditions) || void 0 === Me ? void 0 : Me.url)) return !0;
            const qe = ee.getWindowLocation();
            if (qe) {
              var ye, Ye, te;
              const ee = Kt(Ne, qe.href);
              return !(null === (ye = Pe.conditions) || void 0 === ye ? void 0 : ye.url) || PL[null !== (Ye = null === (te = Pe.conditions) || void 0 === te ? void 0 : te.urlMatchType) && void 0 !== Ye ? Ye : "icontains"](Pe.conditions.url, ee)
            }
            return !1
          }
          static getWindowLocation() {
            return null == OP ? void 0 : OP.location
          }
          static _matchUTMConditions(ee) {
            var Pe;
            if (WN(ee.conditions) || WN(null === (Pe = ee.conditions) || void 0 === Pe ? void 0 : Pe.utm)) return !0;
            const Ne = fl();
            if (Ne.utm_source) {
              var Me, qe, ye, Ye, te, le, se, Qe;
              const Pe = !(null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.utm) || void 0 === Me ? void 0 : Me.utm_campaign) || (null === (qe = ee.conditions) || void 0 === qe || null === (qe = qe.utm) || void 0 === qe ? void 0 : qe.utm_campaign) == Ne.utm_campaign,
                xe = !(null === (ye = ee.conditions) || void 0 === ye || null === (ye = ye.utm) || void 0 === ye ? void 0 : ye.utm_source) || (null === (Ye = ee.conditions) || void 0 === Ye || null === (Ye = Ye.utm) || void 0 === Ye ? void 0 : Ye.utm_source) == Ne.utm_source,
                Re = !(null === (te = ee.conditions) || void 0 === te || null === (te = te.utm) || void 0 === te ? void 0 : te.utm_medium) || (null === (le = ee.conditions) || void 0 === le || null === (le = le.utm) || void 0 === le ? void 0 : le.utm_medium) == Ne.utm_medium,
                Le = !(null === (se = ee.conditions) || void 0 === se || null === (se = se.utm) || void 0 === se ? void 0 : se.utm_term) || (null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.utm) || void 0 === Qe ? void 0 : Qe.utm_term) == Ne.utm_term;
              return Pe && Re && Le && xe
            }
            return !1
          }
          static _logInfo(ee) {
            for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
            UY.info(`[WebExperiments] ${ee}`, Ne)
          }
          _applyTransforms(Pe, Ne, Me) {
            this._is_bot() ? ee._logInfo(eL) : "control" !== Ne ? Me.forEach((Me => {
              if (Me.selector) {
                var qe;
                ee._logInfo(`applying transform of variant ${Ne} for experiment ${Pe} `, Me);
                const ye = null === (qe = document) || void 0 === qe ? void 0 : qe.querySelectorAll(Me.selector);
                null == ye || ye.forEach((ee => {
                  const Pe = ee;
                  Me.html && (Pe.innerHTML = Me.html), Me.css && Pe.setAttribute("style", Me.css)
                }))
              }
            })) : ee._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return aP && this._instance ? aQ(aP, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, DL),
      oL = {
        conversations: class {
          constructor(ee) {
            this._instance = ee, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ee) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ee.ok, !ee.ok) return;
            const Pe = ee.config.conversations;
            WN(Pe) || (JN(Pe) ? this._isConversationsEnabled = Pe : (this._isConversationsEnabled = Pe.enabled, this._remoteConfig = Pe), this.loadIfEnabled())
          }
          reset() {
            var ee;
            null === (ee = this._conversationsManager) || void 0 === ee || ee.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (iY(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ee = null == tN ? void 0 : tN.__PosthogExtensions__;
            if (ee && !ZN(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Pe = ee.initConversations;
                  if (Pe) return this._completeInitialization(Pe), void(this._isInitializing = !1);
                  const Ne = ee.loadExternalDependency;
                  if (!Ne) return void this._handleLoadError(oP);
                  Ne(this._instance, "conversations", (Pe => {
                    Pe || !ee.initConversations ? this._handleLoadError("Could not load conversations script", Pe) : this._completeInitialization(ee.initConversations), this._isInitializing = !1
                  }))
                } catch (ee) {
                  this._handleLoadError("Error initializing conversations", ee), this._isInitializing = !1
                }
              } else NL.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ee) {
            if (this._remoteConfig) try {
              this._conversationsManager = ee(this._remoteConfig, this._instance), this._loadFailed = !1, NL.info("Conversations loaded successfully")
            } catch (ee) {
              this._handleLoadError("Error completing conversations initialization", ee)
            } else NL.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ee, Pe) {
            NL.error(ee, Pe), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : NL.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !zN(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : iY(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : ZN(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? WN(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == tN ? void 0 : tN.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ee, Pe;
            return null !== (ee = null === (Pe = this._conversationsManager) || void 0 === Pe ? void 0 : Pe.isVisible()) && void 0 !== ee && ee
          }
          sendMessage(ee, Pe, Ne) {
            var Me = this;
            return rN((function*() {
              return Me._conversationsManager ? Me._conversationsManager.sendMessage(ee, Pe, Ne) : (NL.warn(ML), null)
            }))()
          }
          getMessages(ee, Pe) {
            var Ne = this;
            return rN((function*() {
              return Ne._conversationsManager ? Ne._conversationsManager.getMessages(ee, Pe) : (NL.warn(ML), null)
            }))()
          }
          markAsRead(ee) {
            var Pe = this;
            return rN((function*() {
              return Pe._conversationsManager ? Pe._conversationsManager.markAsRead(ee) : (NL.warn(ML), null)
            }))()
          }
          getTickets(ee) {
            var Pe = this;
            return rN((function*() {
              return Pe._conversationsManager ? Pe._conversationsManager.getTickets(ee) : (NL.warn(ML), null)
            }))()
          }
          requestRestoreLink(ee) {
            var Pe = this;
            return rN((function*() {
              return Pe._conversationsManager ? Pe._conversationsManager.requestRestoreLink(ee) : (NL.warn(ML), null)
            }))()
          }
          restoreFromToken(ee) {
            var Pe = this;
            return rN((function*() {
              return Pe._conversationsManager ? Pe._conversationsManager.restoreFromToken(ee) : (NL.warn(ML), null)
            }))()
          }
          restoreFromUrlToken() {
            var ee = this;
            return rN((function*() {
              return ee._conversationsManager ? ee._conversationsManager.restoreFromUrlToken() : (NL.warn(ML), null)
            }))()
          }
          getCurrentTicketId() {
            var ee, Pe;
            return null !== (ee = null === (Pe = this._conversationsManager) || void 0 === Pe ? void 0 : Pe.getCurrentTicketId()) && void 0 !== ee ? ee : null
          }
          getWidgetSessionId() {
            var ee, Pe;
            return null !== (ee = null === (Pe = this._conversationsManager) || void 0 === Pe ? void 0 : Pe.getWidgetSessionId()) && void 0 !== ee ? ee : null
          }
          _onIdentityChanged() {
            var ee;
            null === (ee = this._conversationsManager) || void 0 === ee || ee.setIdentity()
          }
          _onIdentityCleared() {
            var ee;
            null === (ee = this._conversationsManager) || void 0 === ee || ee.clearIdentity()
          }
        }
      },
      gL = {
        logs: class extends xL {
          constructor(ee) {
            super({
              get() {
                var Pe;
                return null == ee || null === (Pe = ee.config) || void 0 === Pe ? void 0 : Pe.logs
              },
              captureHintKey: Ge,
              get remoteConfigWillArrive() {
                var Pe, Ne;
                return !(null === (Pe = ee._shouldDisableFlags) || void 0 === Pe ? void 0 : Pe.call(ee)) || !!(null === (Ne = tN._POSTHOG_REMOTE_CONFIG) || void 0 === Ne || null === (Ne = Ne[ee.config.token]) || void 0 === Ne ? void 0 : Ne.config)
              }
            }, (() => function(ee) {
              var Pe;
              const Ne = {};
              if (Ne.distinctId = ee.get_distinct_id(), ee.sessionManager) {
                const {
                  sessionId: Pe,
                  windowId: Me,
                  sessionStartTimestamp: qe,
                  lastActivityTimestamp: ye
                } = ee.sessionManager.checkAndGetSessionAndWindowId(!0);
                Ne.sessionId = Pe, Ne.windowId = Me, WN(qe) || (Ne.sessionStartTimestamp = qe), WN(ye) || (Ne.lastActivityTimestamp = ye)
              }
              if ((null == tN || null === (Pe = tN.location) || void 0 === Pe ? void 0 : Pe.href) && (Ne.currentUrl = ee.config.disable_capture_url_hashes ? Qq(tN.location.href) : tN.location.href), ee.featureFlags) {
                const Pe = ee.featureFlags.getFlags();
                Pe && Pe.length > 0 && (Ne.activeFeatureFlags = Pe)
              }
              return Ne
            }(ee))), this._instance = ee, this.name = Fx, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ee = wY("[logs]"),
              Pe = null == tN ? void 0 : tN.__PosthogExtensions__;
            if (!Pe) return void ee.error("PostHog Extensions not found.");
            const Ne = Pe.loadExternalDependency;
            if (Ne) return ee => {
              Ne(this._instance, "logs", (Ne => {
                const Me = Pe.logs;
                ee(Ne, (null == Me ? void 0 : Me.initializeLogs) ? {
                  initialize: ee => Me.initializeLogs(ee),
                  replay(ee, Pe) {
                    var Ne;
                    return null === (Ne = Me.replayConsoleBuffer) || void 0 === Ne ? void 0 : Ne.call(Me, ee, Pe)
                  }
                } : void 0)
              }))
            };
            ee.error(oP)
          }
        }
      },
      GL = {
        metrics: class {
          constructor(ee) {
            this._instance = ee, this._logger = wY("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ee;
            if (this._disposed) return;
            const Pe = !!(null === (ee = this._instance.config.metrics) || void 0 === ee ? void 0 : ee.network);
            Pe && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ee => {
              let Pe = !0;
              const Ne = () => Pe ? (ee => {
                  var Pe;
                  const Ne = null === (Pe = ee.config.metrics) || void 0 === Pe ? void 0 : Pe.network;
                  return !0 === Ne ? {} : Ne || void 0
                })(ee) : void 0,
                Me = dL(ee, Ne),
                qe = VL(ee, Ne);
              return () => {
                Pe = !1, Me(), qe()
              }
            })(this._instance) : !Pe && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ee;
            const Pe = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.config) || void 0 === ee ? void 0 : ee.metrics;
            var Ne;
            return this._core && this._resolvedFrom === Pe || (null === (Ne = this._core) || void 0 === Ne || Ne.reset(), this._resolvedFrom = Pe, this._core = new AY(this._createHost(), function(ee) {
              var Pe, Ne, Me, qe, ye;
              const Ye = null == ee ? void 0 : ee.resourceAttributes;
              return {
                serviceName: null !== (Pe = null == Ye ? void 0 : Ye["service.name"]) && void 0 !== Pe ? Pe : null == ee ? void 0 : ee.serviceName,
                serviceVersion: null !== (Ne = null == Ye ? void 0 : Ye["service.version"]) && void 0 !== Ne ? Ne : null == ee ? void 0 : ee.serviceVersion,
                environment: null !== (Me = null == Ye ? void 0 : Ye["deployment.environment"]) && void 0 !== Me ? Me : null == ee ? void 0 : ee.environment,
                resourceAttributes: Ye,
                beforeSend: null == ee ? void 0 : ee.beforeSend,
                flushIntervalMs: null !== (qe = null == ee ? void 0 : ee.flushIntervalMs) && void 0 !== qe ? qe : 1e4,
                maxSeriesPerFlush: null !== (ye = null == ee ? void 0 : ee.maxSeriesPerFlush) && void 0 !== ye ? ye : 1e3
              }
            }(Pe), this._logger)), this._core
          }
          count(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Ne = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ee, Pe, Ne)
          }
          gauge(ee, Pe, Ne) {
            this._getCore().gauge(ee, Pe, Ne)
          }
          histogram(ee, Pe, Ne) {
            this._getCore().histogram(ee, Pe, Ne)
          }
          flush(ee) {
            if (!this._core) return Promise.resolve();
            if (ee) {
              const Pe = this._core.drainWindow();
              return Pe && this._sendMetricsBatch(Pe, ee), Promise.resolve()
            }
            return this._core.flush().catch((ee => this._logger.error("PostHog metrics flush failed:", ee)))
          }
          reset() {
            var ee;
            null === (ee = this._core) || void 0 === ee || ee.reset()
          }
          dispose() {
            var ee, Pe;
            this._disposed = !0, null === (ee = this._stopNetworkMetrics) || void 0 === ee || ee.call(this), this._stopNetworkMetrics = void 0, null === (Pe = this._core) || void 0 === Pe || Pe.reset()
          }
          _createHost() {
            const ee = this._instance,
              Pe = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ee.is_capturing()
              },
              _sendMetricsBatch: ee => Pe._sendMetricsBatch(ee),
              getLibraryId: () => ye.LIB_NAME,
              getLibraryVersion: () => ye.LIB_VERSION
            }
          }
          _sendMetricsBatch(ee, Pe) {
            return new Promise((Ne => {
              let Me = !1;
              const qe = ee => {
                  Me || (Me = !0, clearTimeout(ye), Ne(ee))
                },
                ye = setTimeout((() => qe({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Xq(Xq({
                method: "POST",
                url: this._metricsUrl(),
                data: ee,
                compression: "best-available",
                batchKey: "metrics"
              }, Pe && {
                transport: Pe
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ee) {
                  const Pe = ee.statusCode;
                  if (Pe >= 200 && 300 > Pe) qe({
                    kind: "ok"
                  });
                  else if (413 === Pe) qe({
                    kind: "too-large"
                  });
                  else if (0 !== Pe && 408 !== Pe && 429 !== Pe && 500 > Pe) qe({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Pe}`)
                  });
                  else {
                    var Ne;
                    qe({
                      kind: "retry-later",
                      error: null !== (Ne = ee.error) && void 0 !== Ne ? Ne : new Error(`metrics request failed with status ${Pe}`)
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
      rL = {
        webMCP: class {
          constructor(ee) {
            this._instance = ee, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ee = null == bP ? void 0 : bP.modelContext;
            if (!ee || !VN(ee.registerTool)) return;
            const Pe = FL.get(ee);
            if (Pe) return Pe.instances.add(this._instance), void(this._isPatched = !0);
            const Ne = {
                instances: new Set([this._instance])
              },
              Me = ee.registerTool,
              qe = this;
            qR(ee, "registerTool", (ee => {
              const Pe = ee;
              return function(ee) {
                let Me = ee;
                for (var ye = arguments.length, Ye = new Array(ye > 1 ? ye - 1 : 0), te = 1; te < ye; te++) Ye[te - 1] = arguments[te];
                try {
                  Me = qe._wrapTool(ee, Ne)
                } catch (Ne) {
                  return Pe.call(this, ee, ...Ye)
                }
                return Pe.call(this, Me, ...Ye)
              }
            })), ee.registerTool !== Me && (FL.set(ee, Ne), this._isPatched = !0)
          }
          _wrapTool(ee, Pe) {
            if (!ee || !VN(ee.execute)) return ee;
            const Ne = ee.execute,
              Me = this,
              {
                tool: qe,
                injected: ye
              } = function(ee, Pe) {
                const Ne = {
                    intent: !1,
                    model: !1
                  },
                  Me = ee.inputSchema;
                if (! function(ee) {
                    return !!ZN(ee) || FN(ee) && Object.keys(ee).every((ee => SL.has(ee) || ee.startsWith("x-"))) && !0 !== ee.additionalProperties && !FN(ee.additionalProperties) && (!ee.type || "object" === ee.type) && (!ee.properties || FN(ee.properties)) && (!ee.required || dN(ee.required))
                  }(Me)) return {
                  tool: zL(ee),
                  injected: Ne
                };
                const qe = (null == Me ? void 0 : Me.properties) || {},
                  ye = ee => KL(qe, ee) || dN(null == Me ? void 0 : Me.required) && Me.required.includes(ee);
                if (Ne.intent = Pe.intent && !ye("context"), Ne.model = Pe.model && !ye("llm_model"), !Ne.intent && !Ne.model) return {
                  tool: zL(ee),
                  injected: Ne
                };
                const Ye = Xq({}, qe),
                  te = dN(null == Me ? void 0 : Me.required) ? [...Me.required] : [];
                return Ne.intent && (Ye.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, te.includes("context") || te.push("context")), Ne.model && (Ye.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, te.includes("llm_model") || te.push("llm_model")), {
                  tool: zL(ee, Xq(Xq({}, Me), {}, {
                    type: (null == Me ? void 0 : Me.type) || "object",
                    properties: Ye,
                    required: te
                  })),
                  injected: Ne
                }
              }(ee, function(ee) {
                const Pe = {
                  intent: !1,
                  model: !1
                };
                for (const Ne of ee.instances) {
                  const ee = jL(Ne.config.capture_webmcp);
                  Pe.intent || (Pe.intent = !0 === (null == ee ? void 0 : ee.intent)), Pe.model || (Pe.model = !0 === (null == ee ? void 0 : ee.model))
                }
                return Pe
              }(Pe));
            return Object.defineProperty(qe, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Ye = arguments.length, te = new Array(Ye), le = 0; le < Ye; le++) te[le] = arguments[le];
                const se = new Date,
                  Qe = function(ee, Pe) {
                    if (!FN(ee)) return {};
                    try {
                      const Ne = Pe.intent ? WL(ee.context, 2048, !0) : void 0,
                        Me = Pe.model ? WL(ee.llm_model, 256) : void 0;
                      return Xq(Xq({}, Ne && "{}" !== Ne ? {
                        intent: Ne
                      } : {}), Me && "unknown" !== Me.toLowerCase() ? {
                        model: Me
                      } : {})
                    } catch (ee) {
                      return {}
                    }
                  }(te[0], ye),
                  xe = function(ee, Pe) {
                    const Ne = ee[0];
                    if (!FN(Ne)) return ee;
                    try {
                      const Me = Pe.intent && KL(Ne, "context"),
                        qe = Pe.model && KL(Ne, "llm_model");
                      if (!Me && !qe) return ee;
                      const ye = Xq({}, Ne);
                      return Me && delete ye.context, qe && delete ye.llm_model, [ye, ...ee.slice(1)]
                    } catch (Pe) {
                      return ee
                    }
                  }(te, ye);
                let Re;
                try {
                  Re = Ne.apply(this === qe ? ee : this, xe)
                } catch (ee) {
                  throw Me._captureToolCall(Pe, qe, se, !0, Qe), ee
                }
                return (Le = Re) && "function" == typeof Le.then ? Promise.resolve(Re).then((ee => (Me._captureToolCall(Pe, qe, se, kL(ee), Qe), ee)), (ee => {
                  throw Me._captureToolCall(Pe, qe, se, !0, Qe), ee
                })) : (Me._captureToolCall(Pe, qe, se, kL(Re), Qe), Re);
                var Le
              }
            }), qe
          }
          _captureToolCall(ee, Pe, Ne, Me, qe) {
            const ye = Date.now() - Ne.getTime();
            for (const Ye of ee.instances) {
              const te = jL(Ye.config.capture_webmcp);
              if (te) try {
                Ye.capture("$mcp_tool_call", Xq(Xq({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Pe.name,
                  $mcp_resource_name: Pe.name,
                  $mcp_tool_description: Pe.description,
                  $mcp_server_name: null == eN ? void 0 : eN.hostname,
                  $mcp_duration_ms: ye,
                  $mcp_is_error: Me
                }, te.intent && qe.intent ? {
                  $mcp_intent: qe.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), te.model && qe.model ? {
                  $mcp_llm_model: qe.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Ne
                })
              } catch (ee) {
                continue
              }
            }
          }
        }
      };
    fx.__defaultExtensionClasses = Xq({}, Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq(Xq({}, DL), JL), vL), pL), AL), nL), wL), UL), EL), TL), oL), gL), GL), rL));
    const BL = function() {
      ye.SDK_DIST_CHANNEL = "npm";
      const ee = Kx[ox] = new fx;
      return function() {
        function ee() {
          ee.done || (ee.done = !0, TQ = !1, TY(Kx, (function(ee) {
            ee._dom_loaded()
          })))
        }(null == bP ? void 0 : bP.addEventListener) ? "complete" === bP.readyState ? ee() : IY(bP, "DOMContentLoaded", ee, {
          capture: !1
        }): OP && UY.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ee
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);