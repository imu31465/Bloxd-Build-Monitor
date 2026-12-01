export const id = 296;
export const ids = [296];
export const modules = {
  42556: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Rg,
      g: () => Hi
    });
    const Be = "0.9.4",
      fe = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Be
      };
    var Ee = fe;
    const Ne = "$early_access_features",
      Qe = "$active_feature_flags",
      Fe = "$feature_flag_details",
      ge = "$feature_flag_errors",
      Ue = "$feature_flag_evaluated_at",
      Ke = "$feature_flag_request_id",
      ke = "$minimal_flag_called_events",
      ie = "$enabled_feature_flags",
      de = "$stored_group_properties",
      me = "$stored_person_properties",
      Oe = "$flag_call_reported",
      Re = "$flag_call_reported_session_id",
      ue = "$feature_flag_payloads",
      Ze = "$override_feature_flags",
      Se = "$override_feature_flag_payloads",
      re = "visibilitychange",
      Ie = "$people_distinct_id",
      De = "distinct_id",
      be = "$device_id",
      ve = "$device_model",
      ne = "__alias",
      Ae = "__cmpns",
      ae = "$fbc",
      oe = "$fbc_persistence",
      we = "$fbp",
      Je = "$fbp_persistence",
      Xe = "__timers",
      le = "$autocapture_disabled_server_side",
      Ge = "$heatmaps_enabled_server_side",
      Ve = "$exception_capture_enabled_server_side",
      ye = "$error_tracking_suppression_rules",
      Le = "$error_tracking_capture_extension_exceptions",
      Ce = "$web_vitals_enabled_server_side",
      We = "$dead_clicks_enabled_server_side",
      Ye = "$product_tours_enabled_server_side",
      Te = "$logs_capture_enabled_server_side",
      xe = "$web_vitals_allowed_metrics",
      He = "$session_recording_remote_config",
      qe = "$session_recording_enabled_server_side",
      ze = "$replay_sample_rate",
      pe = "$replay_override_sampling",
      ce = "$replay_override_linked_flag",
      je = "$replay_override_url_trigger",
      se = "$replay_override_event_trigger",
      he = "$sesid",
      te = "$session_is_sampled",
      eM = "$session_past_minimum_duration",
      MM = "$session_recording_url_trigger_activated_session",
      PM = "$session_recording_event_trigger_activated_session",
      BM = "$debug_first_full_snapshot_timestamp",
      fM = "$sess_rec_flush_size",
      EM = "$groups",
      NM = "$surveys",
      QM = "$surveys_loaded_at",
      FM = "$surveys_activated",
      gM = "$surveys_activated_session",
      UM = "$surveys_activated_timestamps",
      KM = "ph_product_tours",
      kM = "$product_tours_activated",
      iM = "$product_tours_activated_session",
      dM = "$conversations_widget_session_id",
      mM = "$conversations_ticket_id",
      OM = "$conversations_widget_state",
      RM = "$conversations_user_traits",
      uM = "$user_state",
      ZM = "$client_session_props",
      SM = "$capture_rate_limit",
      rM = "$initial_campaign_params",
      IM = "$initial_referrer_info",
      DM = "$initial_person_info",
      bM = "$epp",
      vM = "$posthog_cookieless",
      nM = "$cookieless_mode",
      AM = "$sdk_debug_extensions_init_method",
      aM = "$sdk_debug_extensions_init_time_ms",
      oM = "$sdk_debug_recording_script_not_loaded",
      wM = "$sdk_debug_replay_stale_config",
      JM = "$sdk_debug_replay_event_trigger_status",
      XM = "$sdk_debug_replay_linked_flag_trigger_status",
      lM = "$sdk_debug_replay_matched_recording_trigger_groups",
      GM = "$sdk_debug_replay_pending_trigger_conditions",
      VM = "$sdk_debug_replay_remote_trigger_matching_config",
      yM = "$sdk_debug_replay_trigger_groups_count",
      LM = "$sdk_debug_replay_url_trigger_status",
      CM = "$session_recording_start_reason",
      WM = "PostHog loadExternalDependency extension not found.",
      YM = "anonymous",
      TM = "identified",
      xM = "identified_only",
      HM = "beforeunload",
      qM = "$pageview",
      zM = "$pageleave",
      pM = "$identify",
      cM = "$groupidentify",
      jM = "u" > typeof window ? window : void 0,
      sM = "u" > typeof globalThis ? globalThis : jM,
      hM = null == sM ? void 0 : sM.navigator,
      tM = null == sM ? void 0 : sM.document,
      eP = null == sM ? void 0 : sM.location,
      MP = null == sM ? void 0 : sM.fetch,
      PP = (null == sM ? void 0 : sM.XMLHttpRequest) && "withCredentials" in new sM.XMLHttpRequest ? sM.XMLHttpRequest : void 0,
      BP = null == sM ? void 0 : sM.AbortController,
      fP = null == sM ? void 0 : sM.CompressionStream,
      EP = null == hM ? void 0 : hM.userAgent,
      NP = "undefined" != typeof globalThis ? globalThis : jM;
    NP && "undefined" == typeof self && (NP.self = NP), NP && "undefined" == typeof File && (NP.File = function() {});
    const QP = null != jM ? jM : {};
    var FP = function(ee) {
        return ee.AnonymousId = "anonymous_id", ee.DistinctId = "distinct_id", ee.Props = "props", ee.EnablePersonProcessing = "enable_person_processing", ee.PersonMode = "person_mode", ee.FeatureFlagDetails = "feature_flag_details", ee.FeatureFlags = "feature_flags", ee.FeatureFlagPayloads = "feature_flag_payloads", ee.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ee.BootstrapFeatureFlags = "bootstrap_feature_flags", ee.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ee.OverrideFeatureFlags = "override_feature_flags", ee.Queue = "queue", ee.AiQueue = "ai_queue", ee.AiCaptureQueue = "ai_capture_queue", ee.LogsQueue = "logs_queue", ee.OptedOut = "opted_out", ee.SessionId = "session_id", ee.SessionStartTimestamp = "session_start_timestamp", ee.SessionLastTimestamp = "session_timestamp", ee.PersonProperties = "person_properties", ee.GroupProperties = "group_properties", ee.InstalledAppBuild = "installed_app_build", ee.InstalledAppVersion = "installed_app_version", ee.SessionReplay = "session_replay", ee.PushRegistered = "push_registered", ee.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ee.SurveyLastSeenDate = "survey_last_seen_date", ee.SurveysInProgress = "surveys_in_progress", ee.SurveysSeen = "surveys_seen", ee.Surveys = "surveys", ee.RemoteConfig = "remote_config", ee.FlagsEndpointWasHit = "flags_endpoint_was_hit", ee.DeviceId = "device_id", ee
      }({}),
      gP = function(ee) {
        return ee.GZipJS = "gzip-js", ee.Base64 = "base64", ee
      }({});
    const UP = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      KP = ["token"];

    function kP(ee, Me) {
      return -1 !== ee.indexOf(Me)
    }
    const iP = function(ee) {
        return ee.trim()
      },
      dP = function(ee) {
        return ee.replace(/^\$/, "")
      };

    function mP(ee) {
      var Me;
      const Pe = [];
      return null !== (Me = JSON.stringify(ee, (function(ee, Me) {
        if ("bigint" == typeof Me) return Me.toString();
        if ("function" != typeof Me && "symbol" != typeof Me) {
          if (Me instanceof Error) return {
            name: Me.name,
            message: Me.message,
            stack: Me.stack
          };
          if (Me && "object" == typeof Me) {
            for (; Pe.length > 0 && Pe[Pe.length - 1] !== this;) Pe.pop();
            if (Pe.includes(Me)) return "[Circular]";
            Pe.push(Me)
          }
          return Me
        }
      }))) && void 0 !== Me ? Me : "null"
    }
    const OP = Object.prototype,
      RP = OP.hasOwnProperty,
      uP = OP.toString,
      ZP = Array.isArray || function(ee) {
        return "[object Array]" === uP.call(ee)
      },
      SP = ee => "function" == typeof ee,
      rP = ee => ee === Object(ee) && !ZP(ee),
      IP = ee => {
        if (rP(ee)) {
          for (const Me in ee)
            if (RP.call(ee, Me)) return !1;
          return !0
        }
        return !1
      },
      DP = ee => void 0 === ee,
      bP = ee => "[object String]" == uP.call(ee),
      vP = ee => bP(ee) && 0 === ee.trim().length,
      nP = ee => null === ee,
      AP = ee => DP(ee) || nP(ee),
      aP = ee => "[object Number]" == uP.call(ee) && ee == ee,
      oP = ee => aP(ee) && ee > 0,
      wP = ee => "[object Boolean]" === uP.call(ee),
      JP = ee => kP(UP, ee),
      XP = ee => kP(KP, ee);

    function lP(ee) {
      return null === ee || "object" != typeof ee
    }

    function GP(ee, Me) {
      return {}.toString.call(ee) === `[object ${Me}]`
    }

    function VP(ee) {
      switch ({}.toString.call(ee)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return LP(ee, Error)
      }
    }

    function yP(ee) {
      return "u" > typeof Event && LP(ee, Event)
    }

    function LP(ee, Me) {
      try {
        return ee instanceof Me
      } catch (ee) {
        return !1
      }
    }
    const CP = [!0, "true", 1, "1", "yes"],
      WP = ee => kP(CP, ee),
      YP = [!1, "false", 0, "0", "no"];

    function TP(ee, Me, Pe, Be, fe, Ee, Ne) {
      try {
        var Qe = ee[Ee](Ne),
          Fe = Qe.value
      } catch (ee) {
        return void Pe(ee)
      }
      Qe.done ? Me(Fe) : Promise.resolve(Fe).then(Be, fe)
    }

    function xP(ee) {
      return function() {
        var Me = this,
          Pe = arguments;
        return new Promise((function(Be, fe) {
          var Ee = ee.apply(Me, Pe);

          function Ne(ee) {
            TP(Ee, Be, fe, Ne, Qe, "next", ee)
          }

          function Qe(ee) {
            TP(Ee, Be, fe, Ne, Qe, "throw", ee)
          }
          Ne(void 0)
        }))
      }
    }
    const HP = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      qP = new Map,
      zP = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ee) return !1;
        const Pe = function(ee, Me) {
            let Pe = "";
            for (let Be = 0; Me.length > Be; Be++) {
              const ee = Me[Be];
              Pe += ee.length + ":" + ee
            }
            return ee.length + ":" + ee + "|" + Me.length + ":" + Pe
          }(ee, Me),
          Be = qP.get(Pe);
        if (void 0 !== Be) return Be;
        const fe = ee.toLowerCase(),
          Ee = HP.concat(Me).some((ee => -1 !== fe.indexOf(ee.toLowerCase())));
        return 256 > qP.size || qP.clear(), qP.set(Pe, Ee), Ee
      };

    function pP(ee, Me, Pe, Be, fe) {
      return Me > Pe && (Be.warn("min cannot be greater than max."), Me = Pe), aP(ee) ? ee > Pe ? (Be.warn(" cannot be  greater than max: " + Pe + ". Using max value instead."), Pe) : Me > ee ? (Be.warn(" cannot be less than min: " + Me + ". Using min value instead."), Me) : ee : (Be.warn(" must be a number. using max or fallback. max: " + Pe + ", fallback: " + fe), pP(null != fe ? fe : Pe, Me, Pe, Be))
    }
    var cP = class {
      constructor(ee) {
        this._buckets = {}, this._onBucketRateLimited = ee._onBucketRateLimited, this._bucketSize = pP(ee.bucketSize, 0, 100, ee._logger), this._refillRate = pP(ee.refillRate, 0, this._bucketSize, ee._logger), this._refillInterval = pP(ee.refillInterval, 0, 864e5, ee._logger)
      }
      _applyRefill(ee, Me) {
        const Pe = Math.floor((Me - ee.lastAccess) / this._refillInterval);
        Pe > 0 && (ee.tokens = Math.min(ee.tokens + Pe * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + Pe * this._refillInterval)
      }
      consumeRateLimit(ee) {
        var Me;
        const Pe = Date.now(),
          Be = String(ee);
        let fe = this._buckets[Be];
        return fe ? this._applyRefill(fe, Pe) : (fe = {
          tokens: this._bucketSize,
          lastAccess: Pe
        }, this._buckets[Be] = fe), 0 === fe.tokens || (fe.tokens--, 0 === fe.tokens && (null === (Me = this._onBucketRateLimited) || void 0 === Me || Me.call(this, ee)), 0 === fe.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const jP = "Mobile",
      sP = "Android",
      hP = "Tablet",
      tP = "Android Tablet",
      eB = "iPad",
      MB = "Apple Watch",
      PB = "Safari",
      BB = "BlackBerry",
      fB = "Samsung Internet",
      EB = "Chrome",
      NB = "Chrome iOS",
      QB = "Internet Explorer",
      FB = "Internet Explorer Mobile",
      gB = "Opera",
      UB = "Microsoft Edge",
      KB = "Firefox",
      kB = "Firefox iOS",
      iB = "Nintendo",
      dB = "PlayStation",
      mB = "Xbox",
      OB = "Android Mobile",
      RB = "Mobile Safari",
      uB = "Windows",
      ZB = "Windows Phone",
      SB = "Nokia",
      rB = "Ouya",
      IB = "Generic " + jP.toLowerCase(),
      DB = "Generic " + hP.toLowerCase(),
      bB = "Konqueror",
      vB = "Oculus Browser",
      nB = "Vivaldi",
      AB = "Yandex",
      aB = "Whale",
      oB = "DuckDuckGo",
      wB = "Pale Moon",
      JB = "Waterfox",
      XB = "Brave",
      lB = "Claude",
      GB = "Codex",
      VB = "ChatGPT",
      yB = "Google Search App",
      LB = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      CB = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      WB = new RegExp(mB, "i"),
      YB = new RegExp("PlayStation \\w+", "i"),
      TB = new RegExp("Nintendo \\w+", "i"),
      xB = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      HB = {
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
      qB = function(ee, Me, Pe, Be) {
        Me = Me || "";
        const fe = function(ee) {
          return (null == ee ? void 0 : ee.brave) ? XB : null
        }(Pe);
        return fe || ((null == Be ? void 0 : Be.detectGoogleSearchApp) && kP(ee, "GSA/") ? yB : kP(ee, " OPR/") && kP(ee, "Mini") ? "Opera Mini" : kP(ee, " OPR/") ? gB : xB.test(ee) ? BB : kP(ee, "IEMobile") || kP(ee, "WPDesktop") ? FB : kP(ee, "OculusBrowser") ? vB : kP(ee, "SamsungBrowser") ? fB : kP(ee, "Edge") || kP(ee, "Edg/") ? UB : kP(ee, "Vivaldi/") ? nB : kP(ee, "YaBrowser/") ? AB : kP(ee, "Whale/") ? aB : kP(ee, "DuckDuckGo/") || kP(ee, "Ddg/") ? oB : kP(ee, "Claude/") ? lB : kP(ee, "Codex/") ? GB : kP(ee, "ChatGPT/") ? VB : kP(ee, "FBIOS") ? "Facebook Mobile" : kP(ee, "UCWEB") || kP(ee, "UCBrowser") ? "UC Browser" : kP(ee, "CriOS") ? NB : kP(ee, "CrMo") || kP(ee, EB) ? EB : kP(ee, sP) && kP(ee, PB) ? OB : kP(ee, "FxiOS") ? kB : kP(ee.toLowerCase(), bB.toLowerCase()) ? bB : kP(ee, "Brave/") ? XB : ((ee, Me) => Me && kP(Me, "Apple") || function(ee) {
          return kP(ee, PB) && !kP(ee, EB) && !kP(ee, sP)
        }(ee))(ee, Me) ? kP(ee, jP) ? RB : PB : kP(ee, "PaleMoon/") ? wB : kP(ee, "Waterfox/") ? JB : kP(ee, KB) ? KB : kP(ee, "MSIE") || kP(ee, "Trident/") ? QB : kP(ee, "Gecko") ? KB : "")
      },
      zB = {
        [FB]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [UB]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [EB]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [NB]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [PB]: [LB],
        [RB]: [LB],
        [gB]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [KB]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [kB]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [bB]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [BB]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), LB],
        [OB]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [fB]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [vB]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [nB]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [AB]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [aB]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [XB]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [lB]: [CB],
        [GB]: [CB],
        [VB]: [CB],
        [oB]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [wB]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [JB]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [yB]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [QB]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      pB = function(ee, Me, Pe, Be) {
        const fe = qB(ee, Me, Pe, Be),
          Ee = zB[fe];
        if (DP(Ee)) return null;
        for (let Ne = 0; Ee.length > Ne; Ne++) {
          const Me = ee.match(Ee[Ne]);
          if (Me) return parseFloat(Me[Me.length - 2])
        }
        return null
      },
      cB = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ee => [mB, ee && ee[1] || ""]],
        [new RegExp(iB, "i"), [iB, ""]],
        [new RegExp(dB, "i"), [dB, ""]],
        [xB, [BB, ""]],
        [new RegExp(uB, "i"), (ee, Me) => {
          if (/Phone/.test(Me) || /WPDesktop/.test(Me)) return [ZB, ""];
          if (new RegExp(jP).test(Me) && !/IEMobile\b/.test(Me)) return ["Windows Mobile", ""];
          const Pe = /Windows NT ([0-9.]+)/i.exec(Me);
          if (Pe && Pe[1]) {
            let ee = HB[Pe[1]] || "";
            return /arm/i.test(Me) && (ee = "RT"), [uB, ee]
          }
          return [uB, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ee => ee && ee[3] ? ["iOS", [ee[3], ee[4], ee[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ee => {
          let Me = "";
          return ee && ee.length >= 3 && (Me = DP(ee[2]) ? ee[3] : ee[2]), ["watchOS", Me]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ee => ee && ee[2] ? [sP, [ee[2], ee[3], ee[4] || "0"].join(".")] : [sP, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ee => {
          const Me = ["Mac OS X", ""];
          return ee && ee[1] && (Me[1] = [ee[1], ee[2], ee[3] || "0"].join(".")), Me
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      jB = function(ee) {
        for (let Me = 0; cB.length > Me; Me++) {
          const [Pe, Be] = cB[Me], fe = Pe.exec(ee), Ee = fe && (SP(Be) ? Be(fe, ee) : Be);
          if (Ee) return Ee
        }
        return ["", ""]
      },
      sB = function(ee) {
        return TB.test(ee) ? iB : YB.test(ee) ? dB : WB.test(ee) ? mB : new RegExp(rB, "i").test(ee) ? rB : new RegExp("(Windows Phone|WPDesktop)", "i").test(ee) ? ZB : /iPad/.test(ee) ? eB : /iPod/.test(ee) ? "iPod Touch" : /iPhone/.test(ee) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ee) ? MB : xB.test(ee) ? BB : /(kobo)\s(ereader|touch)/i.test(ee) ? "Kobo" : new RegExp(SB, "i").test(ee) ? SB : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ee) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ee) ? "Kindle Fire" : /(Android|ZTE)/i.test(ee) ? new RegExp(jP).test(ee) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ee) || /pixel[\daxl ]{1,6}/i.test(ee) && !/pixel c/i.test(ee) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ee) || /lmy47v/i.test(ee) && !/QTAQZ3/i.test(ee) ? sP : tP : new RegExp("(pda|Mobile)", "i").test(ee) ? IB : new RegExp(hP, "i").test(ee) && !new RegExp("Tablet pc", "i").test(ee) ? DB : ""
      },
      hB = function(ee, Me) {
        var Pe;
        const Be = sB(ee);
        return Be === eB || Be === tP || "Kobo" === Be || "Kindle Fire" === Be || Be === DB ? hP : Be === iB || Be === mB || Be === dB || Be === rB ? "Console" : Be === MB ? "Wearable" : Be ? jP : "Android" === (null == Me ? void 0 : Me.userAgentDataPlatform) && (null !== (Pe = null == Me ? void 0 : Me.maxTouchPoints) && void 0 !== Pe ? Pe : 0) > 0 ? 600 > Math.min(null !== (fe = null == Me ? void 0 : Me.screenWidth) && void 0 !== fe ? fe : 0, null !== (Ee = null == Me ? void 0 : Me.screenHeight) && void 0 !== Ee ? Ee : 0) / (null !== (Ne = null == Me ? void 0 : Me.devicePixelRatio) && void 0 !== Ne ? Ne : 1) ? jP : hP : "Desktop";
        var fe, Ee, Ne
      },
      tB = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      ef = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", tB],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", tB],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", tB],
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
      Mf = "[Truncated]",
      Pf = "[Unserializable]";

    function Bf(ee) {
      let Me = "";
      for (let Pe = 0; ee.length > Pe; Pe++) {
        const Be = ee.charCodeAt(Pe);
        if (55296 > Be || Be > 56319) Me += 56320 > Be || Be > 57343 ? ee[Pe] : "\ufffd";
        else {
          const Be = ee.charCodeAt(Pe + 1);
          56320 > Be || Be > 57343 ? Me += "\ufffd" : (Me += ee[Pe] + ee[Pe + 1], Pe++)
        }
      }
      return Me
    }

    function ff(ee, Me) {
      if (!Me) return ee;
      let Pe = [];
      try {
        Pe = Object.keys(Me)
      } catch (ee) {
        Pe = []
      }
      for (const Be of Pe) {
        let Pe;
        try {
          Pe = Me[Be]
        } catch (ee) {
          Pe = Pf
        }
        Object.defineProperty(ee, Be, {
          value: Pe,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ee
    }
    Date, Date;
    const Ef = 3e5;
    var Nf = class {
      record(ee) {
        if ("too-large" === ee.kind) return;
        if ("retry-later" !== ee.kind) return void this.reset();
        if (!ee.retryAfterMs) return;
        const Me = this.isOpen(),
          Pe = Date.now(),
          Be = Math.min(ee.retryAfterMs, Ef);
        if (!Me) return this._installedAt = Pe, void(this._until = Pe + Be);
        this._until = Math.max(this._until, Math.min(Pe + Be, this._installedAt + Ef))
      }
      remainingMs() {
        const ee = Date.now();
        if (this._installedAt - 5e3 > ee) return this.reset(), 0;
        const Me = Math.min(Ef, Math.max(0, this._until - ee));
        return 0 === Me && this.reset(), Me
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
    const Qf = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Ff(ee, Me) {
      return "string" == typeof(Pe = ee) && Qf.test(Pe) ? ee : Me();
      var Pe
    }

    function gf(ee, Me) {
      const Pe = new Error(Me);
      try {
        Object.defineProperty(Pe, "name", {
          value: ee,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ee) {}
      return Pe
    }

    function Uf(ee) {
      return ee ? ee.split("#")[0] : ee
    }

    function Kf(ee) {
      try {
        return ee()
      } catch (ee) {
        return
      }
    }

    function kf(ee, Me) {
      const Pe = setTimeout(ee, Me);
      return null != Pe && Pe.unref && (null == Pe || Pe.unref()), Pe
    }

    function df(ee, Me, Pe) {
      return mf.apply(this, arguments)
    }

    function mf() {
      return (mf = xP((function*(ee, Me, Pe) {
        let Be;
        try {
          return yield Promise.race([ee, new Promise(((ee, fe) => {
            Be = kf((() => {
              try {
                null == Pe || Pe(), ee()
              } catch (ee) {
                fe(ee)
              }
            }), Me)
          }))])
        } finally {
          clearTimeout(Be)
        }
      }))).apply(this, arguments)
    }

    function Of(ee) {
      return Of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, Of(ee)
    }

    function Rf(ee, Me, Pe) {
      return (Me = function(ee) {
        var Me = function(ee) {
          if ("object" != Of(ee) || !ee) return ee;
          var Me = ee[Symbol.toPrimitive];
          if (void 0 !== Me) {
            var Pe = Me.call(ee, "string");
            if ("object" != Of(Pe)) return Pe;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ee)
        }(ee);
        return "symbol" == Of(Me) ? Me : Me + ""
      }(Me)) in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function uf(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function Zf(ee) {
      for (var Me = 1; arguments.length > Me; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? uf(Object(Pe), !0).forEach((function(Me) {
          Rf(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : uf(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }
    let Sf, rf, If, Df;

    function bf(ee) {
      var Me;
      const Pe = globalThis._posthogChunkIds,
        Be = globalThis._debugIds;
      if (!Pe && !Be) return;
      const fe = Pe ? Object.keys(Pe) : [],
        Ee = Be ? Object.keys(Be) : [];
      if (Df && vf(Pe, fe, rf) && vf(Be, Ee, If)) return Df;
      rf = Pe ? Zf({}, Pe) : void 0, If = Be ? Zf({}, Be) : void 0, Df = {}, null !== (Me = Sf) && void 0 !== Me || (Sf = {});
      const Ne = (Me, Pe) => {
        for (const fe of Me) {
          const Me = Pe[fe];
          if (!Me) continue;
          const Ee = null == Sf ? void 0 : Sf[fe];
          if (Ee) {
            Df[Ee] = Me;
            continue
          }
          const Ne = ee(fe);
          for (let ee = Ne.length - 1; ee >= 0; ee--) {
            var Be;
            const Pe = null === (Be = Ne[ee]) || void 0 === Be ? void 0 : Be.filename;
            if (Pe) {
              Df[Pe] = Me, Sf[fe] = Pe;
              break
            }
          }
        }
      };
      return Be && Ne(Ee, Be), Pe && Ne(fe, Pe), Df
    }

    function vf(ee, Me, Pe) {
      return ee && Pe ? Me.length === Object.keys(Pe).length && Me.every((Me => ee[Me] === Pe[Me])) : ee === Pe
    }
    var nf = class {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ee, this.stackParser = Me, this.modifiers = Pe
      }
      buildFromUnknown(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = Me && Me.mechanism || {
            handled: !0,
            type: "generic"
          },
          Be = this.buildCoercingContext(Pe, Me, 0).apply(ee),
          fe = this.buildParsingContext(Me),
          Ee = this.parseStacktrace(Be, fe);
        return {
          $exception_list: this.convertToExceptionList(Ee, Pe),
          $exception_level: "error"
        }
      }
      modifyFrames(ee) {
        var Me = this;
        return xP((function*() {
          for (const Pe of ee) Pe.stacktrace && Pe.stacktrace.frames && ZP(Pe.stacktrace.frames) && (Pe.stacktrace.frames = yield Me.applyModifiers(Pe.stacktrace.frames));
          return ee
        }))()
      }
      coerceFallback(ee) {
        var Me;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Me = ee.syntheticException) || void 0 === Me ? void 0 : Me.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ee, Me) {
        var Pe;
        let Be, fe;
        if (null != ee.cause && (Be = this.parseStacktrace(ee.cause, Me)), "" != ee.stack && null != ee.stack) try {
          fe = this.applyChunkIds(this.stackParser(ee.stack, ee.synthetic ? Me.skipFirstLines : 0), Me.chunkIdMap)
        } catch (ee) {}
        return Zf(Zf({}, ee), {}, {
          cause: Be,
          stack: fe,
          errors: null === (Pe = ee.errors) || void 0 === Pe ? void 0 : Pe.map((ee => this.parseStacktrace(ee, Me)))
        })
      }
      applyChunkIds(ee, Me) {
        return ee.map((ee => (ee.filename && Me && (ee.chunk_id = Me[ee.filename]), ee)))
      }
      applyCoercers(ee, Me) {
        for (const Pe of this.coercers)
          if (Pe.match(ee)) return Pe.coerce(ee, Me);
        return this.coerceFallback(Me)
      }
      applyModifiers(ee) {
        var Me = this;
        return xP((function*() {
          let Pe = ee;
          for (const ee of Me.modifiers) Pe = yield ee(Pe);
          return Pe
        }))()
      }
      convertToExceptionList(ee, Me) {
        const Pe = [],
          Be = (ee, fe, Ee) => {
            var Ne;
            const Qe = Pe.length,
              Fe = void 0 === fe ? Zf(Zf({
                type: "string" == typeof Me.type && Me.type.length > 0 ? Me.type : "generic"
              }, "boolean" == typeof Me.handled ? {
                handled: Me.handled
              } : void 0 === Me.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Me.synthetic ? Me.synthetic : ee.synthetic,
                exception_id: Qe
              }) : {
                type: "chained",
                source: Ee,
                synthetic: ee.synthetic,
                exception_id: Qe,
                parent_id: fe
              },
              ge = {
                type: ee.type,
                value: ee.value,
                mechanism: Fe
              };
            ee.stack && (ge.stacktrace = {
              type: "raw",
              frames: ee.stack
            }), Pe.push(ge), ee.cause && Be(ee.cause, Qe, "cause");
            for (const Me of null !== (Ne = ee.errors) && void 0 !== Ne ? Ne : []) Be(Me, Qe, "member")
          };
        return Be(ee), Pe
      }
      buildParsingContext(ee) {
        var Me;
        return {
          chunkIdMap: bf(this.stackParser),
          skipFirstLines: null !== (Me = ee.skipFirstLines) && void 0 !== Me ? Me : 1
        }
      }
      getAggregateErrors(ee) {
        try {
          if (VP(ee)) {
            let Pe = Object.getPrototypeOf(ee);
            for (let Be = 0; Pe && 100 > Be; Be++) {
              var Me;
              const Be = null === (Me = Object.getOwnPropertyDescriptor(Pe, "constructor")) || void 0 === Me ? void 0 : Me.value;
              if ("function" == typeof Be && "AggregateError" === Be.name) {
                const Me = ee.errors;
                return ZP(Me) ? Me : void 0
              }
              Pe = Object.getPrototypeOf(Pe)
            }
          }
        } catch (ee) {}
      }
      buildCoercingContext(ee, Me) {
        var Pe = this;
        let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fe = 0,
          Ee = 0,
          Ne = !1;
        const Qe = new Set,
          Fe = [],
          ge = {},
          Ue = function(ee, Me) {
            let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ue = Ke(Me, Be),
              ke = Ue.apply;
            if (Ue.apply = Me => {
                Fe.push(ee);
                try {
                  return ke(Me)
                } finally {
                  Fe.pop()
                }
              }, Be > 4 || Be > 0 && -1 !== Fe.indexOf(ee)) return Pe.coerceFallback(Ue);
            const ie = "object" == typeof ee && null !== ee || "function" == typeof ee;
            if (0 === Be && fe >= 50 || ie && Qe.has(ee)) return;
            ie && Qe.add(ee), 0 === Be && fe++;
            const de = Pe.getAggregateErrors(ee);
            let me, Oe;
            Ne || (Ne = !!de);
            try {
              if (me = Pe.applyCoercers(ee, Ue), !me) throw ge
            } catch (ee) {
              if (ee === ge) return void(0 === Be && fe--);
              if (!Ne) throw ee;
              me = Pe.coerceFallback(Ue)
            }
            if (!de || fe >= 50) return me;
            try {
              Oe = de.length
            } catch (ee) {
              return me
            }
            if (!Number.isInteger(Oe) || 0 > Oe || Oe > 4294967295) return me;
            const Re = [];
            for (let Ne = 0; 50 > fe && 1e3 > Ee && Oe > Ne; Ne++) {
              let Be;
              Ee++;
              try {
                Be = Ue.next(de[Ne])
              } catch (ee) {
                fe++, Be = Pe.coerceFallback(Ke(Me + 1))
              }
              Be && Re.push(Be)
            }
            return Zf(Zf({}, me), {}, {
              errors: Re
            })
          },
          Ke = function(Pe) {
            let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Zf(Zf({}, Me), {}, {
              syntheticException: 0 == Pe ? Me.syntheticException : void 0,
              mechanism: 0 == Pe ? ee : {},
              apply(ee) {
                const Me = Ue(ee, Pe, Be + 1);
                if (!Me) throw ge;
                return Me
              },
              next: ee => Ue(ee, Pe + 1)
            })
          },
          ke = Ke(Be);
        return Zf(Zf({}, ke), {}, {
          apply: ee => {
            var Me;
            return null !== (Me = Ue(ee, Be)) && void 0 !== Me ? Me : this.coerceFallback(ke)
          }
        })
      }
    };
    const Af = /^([a-z][a-z0-9.+-]+):/i,
      af = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function of(ee) {
      if (!ee || "<anonymous>" === ee) return !1;
      const Me = Af.exec(ee);
      return !Me || af.includes(Me[1].toLowerCase())
    }

    function wf(ee, Me, Pe, Be, fe) {
      const Ee = {
        platform: ee,
        filename: Me,
        function: "<anonymous>" === Pe ? "?" : Pe,
        in_app: of(Me)
      };
      return DP(Be) || (Ee.lineno = Be), DP(fe) || (Ee.colno = fe), Ee
    }
    const Jf = (ee, Me) => {
        const Pe = -1 !== ee.indexOf("safari-extension"),
          Be = -1 !== ee.indexOf("safari-web-extension");
        return Pe || Be ? [-1 !== ee.indexOf("@") ? ee.split("@")[0] : "?", Pe ? `safari-extension:${Me}` : `safari-web-extension:${Me}`] : [ee, Me]
      },
      Xf = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      lf = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Gf = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Vf = (ee, Me) => {
        const Pe = Xf.exec(ee);
        if (Pe) {
          const [, ee, Be, fe] = Pe;
          return wf(Me, ee, "?", +Be, +fe)
        }
        const Be = lf.exec(ee);
        if (Be) {
          if (Be[2] && 0 === Be[2].indexOf("eval")) {
            const ee = Gf.exec(Be[2]);
            ee && (Be[2] = ee[1], Be[3] = ee[2], Be[4] = ee[3])
          }
          const [ee, Pe] = Jf(Be[1] || "?", Be[2]);
          return wf(Me, Pe, ee, Be[3] ? +Be[3] : void 0, Be[4] ? +Be[4] : void 0)
        }
      },
      yf = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Lf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Cf = (ee, Me) => {
        const Pe = yf.exec(ee);
        if (Pe) {
          if (Pe[3] && Pe[3].indexOf(" > eval") > -1) {
            const ee = Lf.exec(Pe[3]);
            ee && (Pe[1] = Pe[1] || "eval", Pe[3] = ee[1], Pe[4] = ee[2], Pe[5] = "")
          }
          let ee = Pe[3],
            Be = Pe[1] || "?";
          return [Be, ee] = Jf(Be, ee), wf(Me, ee, Be, Pe[4] ? +Pe[4] : void 0, Pe[5] ? +Pe[5] : void 0)
        }
      },
      Wf = /\(error: (.*)\)/;

    function Yf(ee, Me) {
      return ee.filename === Me.filename && ee.function === Me.function && ee.module === Me.module && ee.lineno === Me.lineno && ee.colno === Me.colno
    }

    function Tf(ee) {
      for (let Me = 1; 10 >= Me; Me++) {
        const Pe = ee.length - 2 * Me;
        if (0 > Pe) break;
        let Be = !0;
        for (let fe = 0; Me > fe; fe++)
          if (!Yf(ee[Pe + fe], ee[Pe + Me + fe])) {
            Be = !1;
            break
          } if (Be) {
          for (let Be = 0; Me > Be; Be++) ee[Pe + Be] = ee[Pe + Me + Be];
          return ee.length = Pe + Me, {
            start: Pe,
            length: Me
          }
        }
      }
    }

    function xf(ee, Me) {
      const Pe = Me.start + Me.length,
        Be = qf(ee, Me);
      Be && ee.splice(Pe + Be === ee.length ? Pe : Me.start, Be)
    }

    function Hf(ee, Me) {
      let Pe = Me.start;
      for (; Pe > 0 && Yf(ee[Pe - 1], ee[Pe - 1 + Me.length]);) Pe--;
      return Me.start - Pe
    }

    function qf(ee, Me) {
      const Pe = Me.start + Me.length;
      let Be = Pe;
      for (; ee.length > Be && Yf(ee[Be], ee[Be - Me.length]);) Be++;
      return Be - Pe
    }

    function zf(ee, Me) {
      const Pe = Me[0];
      let Be = ee.length - (Pe ? Hf(ee, Pe) : 0);
      for (const fe of Me) Be -= qf(ee, fe);
      return Be
    }

    function pf(ee, Me, Pe) {
      for (let Be = 0; ee.length > Be; Be++) {
        const fe = ee[(Me + Be) % ee.length],
          Ee = ee[(Pe + Be) % ee.length];
        if (fe !== Ee) return Ee > fe
      }
      return !1
    }
    var jf = class {
        match(ee) {
          return this.isDOMException(ee) || this.isDOMError(ee)
        }
        coerce(ee, Me) {
          const Pe = bP(ee.stack);
          return {
            type: this.getType(ee),
            value: this.getValue(ee),
            stack: Pe ? ee.stack : void 0,
            cause: ee.cause ? Me.next(ee.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ee) {
          return this.isDOMError(ee) ? "DOMError" : "DOMException"
        }
        getValue(ee) {
          const Me = ee.name || (this.isDOMError(ee) ? "DOMError" : "DOMException");
          return ee.message ? `${Me}: ${ee.message}` : Me
        }
        isDOMException(ee) {
          return GP(ee, "DOMException")
        }
        isDOMError(ee) {
          return GP(ee, "DOMError")
        }
      },
      sf = class {
        match(ee) {
          return VP(ee)
        }
        coerce(ee, Me) {
          var Pe;
          const Be = this.getStack(ee),
            fe = void 0 === Be ? null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack : void 0,
            Ee = !!fe;
          return {
            type: this.getType(ee),
            value: this.getMessage(ee, Me),
            stack: null != Be ? Be : fe,
            cause: ee.cause ? Me.next(ee.cause) : void 0,
            synthetic: Ee
          }
        }
        getType(ee) {
          return ee.name || ee.constructor.name
        }
        getMessage(ee, Me) {
          const Pe = ee.message;
          return String(Pe.error && "string" == typeof Pe.error.message ? Pe.error.message : Pe)
        }
        getStack(ee) {
          try {
            const Me = ee.stacktrace;
            if ("string" == typeof Me && Me.length > 0) return Me;
            const Pe = ee.stack;
            return "string" == typeof Pe && Pe.length > 0 ? Pe : void 0
          } catch (ee) {
            return
          }
        }
      },
      hf = class {
        match(ee) {
          return !!GP(ee, "ErrorEvent") && (null != ee.error || this._hasUsableMessage(ee))
        }
        coerce(ee, Me) {
          var Pe;
          if (null != ee.error) return Me.apply(ee.error);
          const Be = Me.apply(ee.message);
          return Zf(Zf({}, Be), {}, {
            stack: null !== (Pe = this._buildLocationStack(ee)) && void 0 !== Pe ? Pe : Be.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ee) {
          return bP(ee.message) && ee.message.length > 0
        }
        _buildLocationStack(ee) {
          var Me, Pe;
          const Be = ee,
            fe = null !== (Me = Be.lineno) && void 0 !== Me ? Me : 0,
            Ee = null !== (Pe = Be.colno) && void 0 !== Pe ? Pe : 0;
          if (bP(Be.filename) && 0 !== Be.filename.length && 0 !== fe) return `Error\n    at ${Be.filename}:${fe}:${Ee}`
        }
      };
    const tf = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var eE = class {
      match(ee) {
        return "string" == typeof ee
      }
      coerce(ee, Me) {
        var Pe;
        const [Be, fe] = this.getInfos(ee);
        return {
          type: null != Be ? Be : "Error",
          value: null != fe ? fe : ee,
          stack: null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
          synthetic: !0
        }
      }
      getInfos(ee) {
        let Me = "Error",
          Pe = ee;
        const Be = ee.match(tf);
        return Be && (Me = Be[1], Pe = Be[2]), [Me, Pe]
      }
    };
    const ME = ["fatal", "error", "warning", "log", "info", "debug"];

    function PE(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Pe = Object.keys(ee);
      if (Pe.sort(), !Pe.length) return "[object has no keys]";
      for (let Be = Pe.length; Be > 0; Be--) {
        const ee = Pe.slice(0, Be).join(", ");
        if (Me >= ee.length) return Be === Pe.length ? ee : ee.length > Me ? `${ee.slice(0,Me)}...` : ee
      }
      return ""
    }
    var BE = class {
        match(ee) {
          return "object" == typeof ee && null !== ee
        }
        coerce(ee, Me) {
          var Pe, Be;
          const fe = this.getErrorPropertyFromObject(ee);
          return fe ? Me.apply(fe) : {
            type: this.getType(ee),
            value: this.getValue(ee),
            stack: null !== (Pe = this.getStack(ee)) && void 0 !== Pe ? Pe : null === (Be = Me.syntheticException) || void 0 === Be ? void 0 : Be.stack,
            level: this.isSeverityLevel(ee.level) ? ee.level : "error",
            synthetic: !0
          }
        }
        getType(ee) {
          if (yP(ee)) return ee.constructor.name;
          const Me = "name" in ee ? ee.name : void 0;
          return bP(Me) && !vP(Me) ? Me : "Error"
        }
        getValue(ee) {
          if ("name" in ee && "string" == typeof ee.name) {
            let Me = `'${ee.name}' captured as exception`;
            return "message" in ee && "string" == typeof ee.message && (Me += ` with message: '${ee.message}'`), Me
          }
          if ("message" in ee && "string" == typeof ee.message) return ee.message;
          const Me = this.getObjectClassName(ee);
          return `${Me&&"Object"!==Me?`'${Me}'`:"Object"} captured as exception with keys: ${PE(ee)}`
        }
        isSeverityLevel(ee) {
          return bP(ee) && !vP(ee) && ME.indexOf(ee) >= 0
        }
        getStack(ee) {
          try {
            return bP(ee.stacktrace) && ee.stacktrace.length > 0 ? ee.stacktrace : bP(ee.stack) && ee.stack.length > 0 ? ee.stack : void 0
          } catch (ee) {
            return
          }
        }
        getErrorPropertyFromObject(ee) {
          for (const Me in ee)
            if ({}.hasOwnProperty.call(ee, Me)) {
              const Pe = ee[Me];
              if (VP(Pe)) return Pe
            }
        }
        getObjectClassName(ee) {
          try {
            const Me = Object.getPrototypeOf(ee);
            return Me ? Me.constructor.name : void 0
          } catch (ee) {
            return
          }
        }
      },
      fE = class {
        match(ee) {
          return yP(ee)
        }
        coerce(ee, Me) {
          var Pe;
          const Be = ee.constructor.name;
          return {
            type: Be,
            value: `${Be} captured as exception with keys: ${PE(ee)}`,
            stack: null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
            synthetic: !0
          }
        }
      },
      EE = class {
        match(ee) {
          return lP(ee)
        }
        coerce(ee, Me) {
          var Pe;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ee)}`,
            stack: null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
            synthetic: !0
          }
        }
      },
      NE = class {
        match(ee) {
          return GP(ee, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ee)
        }
        isCustomEventWrappingRejection(ee) {
          if (!yP(ee)) return !1;
          try {
            const Me = ee.detail;
            return null != Me && "object" == typeof Me && "reason" in Me
          } catch (ee) {
            return !1
          }
        }
        coerce(ee, Me) {
          var Pe;
          const Be = this.getUnhandledRejectionReason(ee);
          return lP(Be) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Be)}`,
            stack: null === (Pe = Me.syntheticException) || void 0 === Pe ? void 0 : Pe.stack,
            synthetic: !0
          } : Me.apply(Be)
        }
        getUnhandledRejectionReason(ee) {
          try {
            if ("reason" in ee) return ee.reason;
            if ("detail" in ee && null != ee.detail && "object" == typeof ee.detail && "reason" in ee.detail) return ee.detail.reason
          } catch (ee) {}
          return ee
        }
      };
    const QE = "$message",
      FE = "$timestamp",
      gE = new Set([QE, FE]),
      UE = {
        enabled: !0,
        max_bytes: 32768
      };

    function KE(ee) {
      var Me;
      return ee ? {
        enabled: null !== (Me = ee.enabled) && void 0 !== Me ? Me : UE.enabled,
        max_bytes: iE(ee.max_bytes, UE.max_bytes)
      } : Zf({}, UE)
    }
    var kE = class {
      constructor(ee) {
        this._entries = [], this._totalBytes = 0, this._config = KE(ee)
      }
      setConfig(ee) {
        this._config = KE(ee), this._trimToMaxBytes()
      }
      add(ee) {
        const Me = function(ee) {
          let Me;
          try {
            Me = mP(ee)
          } catch (ee) {
            return
          }
          try {
            const ee = JSON.parse(Me);
            if (!rP(ee)) return;
            const Pe = ee,
              Be = Pe[QE],
              fe = Pe[FE];
            if (!bP(Be) || 0 === Be.trim().length) return;
            if (!bP(fe) && !aP(fe)) return;
            return {
              step: Pe,
              json: Me
            }
          } catch (ee) {
            return
          }
        }(ee);
        if (!Me) return;
        const Pe = function(ee) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ee).length;
          const Me = encodeURIComponent(ee);
          let Pe = 0;
          for (let Be = 0; Me.length > Be; Be++) "%" === Me[Be] ? (Pe += 1, Be += 2) : Pe += 1;
          return Pe
        }(Me.json);
        Pe > this._config.max_bytes || (this._entries.push({
          step: Me.step,
          bytes: Pe
        }), this._totalBytes += Pe, this._trimToMaxBytes())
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

    function iE(ee, Me) {
      if (!aP(ee) || 1 / 0 === ee || -1 / 0 === ee) return Me;
      const Pe = Math.floor(ee);
      return 0 > Pe ? Me : Pe
    }
    const dE = ee => {
      if ("string" != typeof ee) return ee;
      try {
        return JSON.parse(ee)
      } catch (fe) {
        return ee
      }
    };

    function mE(ee) {
      return "string" == typeof ee || ee
    }

    function OE(ee) {
      return "string" == typeof ee ? ee : void 0
    }
    const RE = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      uE = "NativeGzipValidationError",
      ZE = ee => ee.length >= 2 && 31 === ee[0] && 139 === ee[1],
      SE = (ee, Me) => ee === gP.GZipJS || Me === gP.GZipJS || "gzip" === Me,
      rE = ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : "");
    let IE;
    const DE = ee => {
        throw gf(uE, `Native gzip produced invalid output: ${ee}`)
      },
      bE = (vE = xP((function*(ee, Me) {
        18 > ee.size && DE("too-short");
        const Pe = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
        ZE(Pe) && 8 === Pe[2] || DE("invalid-header");
        const Be = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
        Be.getUint32(0, !0) !== (ee => {
          const Me = (() => {
            if (IE) return IE;
            IE = [];
            for (let ee = 0; 256 > ee; ee++) {
              let Me = ee;
              for (let ee = 0; 8 > ee; ee++) Me = 1 & Me ? 3988292384 ^ Me >>> 1 : Me >>> 1;
              IE[ee] = Me >>> 0
            }
            return IE
          })();
          let Pe = 4294967295;
          for (let Be = 0; ee.length > Be; Be++) Pe = Me[255 & (Pe ^ ee[Be])] ^ Pe >>> 8;
          return (4294967295 ^ Pe) >>> 0
        })(Me) && DE("invalid-crc");
        const fe = Me.length >>> 0;
        Be.getUint32(4, !0) !== fe && DE("invalid-size")
      })), function(ee, Me) {
        return vE.apply(this, arguments)
      });
    var vE;

    function nE() {
      return nE = xP((function*(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Me = (new TextEncoder).encode(ee),
            Pe = new globalThis.CompressionStream("gzip"),
            fe = Pe.writable.getWriter(),
            Ee = fe.write(Me).then((() => fe.close())).catch((Be = xP((function*(ee) {
              try {
                yield fe.abort(ee)
              } catch (ee) {}
              throw ee
            })), function(ee) {
              return Be.apply(this, arguments)
            })),
            Ne = new Response(Pe.readable).blob(),
            [Qe] = yield Promise.all([Ne, Ee]);
          return yield bE(Qe, Me), Qe
        } catch (ee) {
          if (null == Pe ? void 0 : Pe.rethrow) throw ee;
          return Me && console.error("Failed to gzip compress data", ee), null
        }
        var Be
      })), nE.apply(this, arguments)
    }

    function AE(ee, Me) {
      if (null == ee) return {};
      var Pe, Be, fe = function(ee, Me) {
        if (null == ee) return {};
        var Pe = {};
        for (var Be in ee)
          if ({}.hasOwnProperty.call(ee, Be)) {
            if (Me.includes(Be)) continue;
            Pe[Be] = ee[Be]
          } return Pe
      }(ee, Me);
      if (Object.getOwnPropertySymbols) {
        var Ee = Object.getOwnPropertySymbols(ee);
        for (Be = 0; Ee.length > Be; Be++) Me.includes(Pe = Ee[Be]) || {}.propertyIsEnumerable.call(ee, Pe) && (fe[Pe] = ee[Pe])
      }
      return fe
    }
    const aE = "[redacted]",
      oE = /^[A-Za-z0-9+/\n\r]+=*$/,
      wE = /^[A-Za-z0-9_-]+={0,2}$/,
      JE = /[-_]/,
      XE = /^data:[^,\s]*;base64,/i,
      lE = /^[A-Za-z0-9+/_-]+={0,2}$/,
      GE = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      VE = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      yE = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      LE = /[\s<>"]/,
      CE = new RegExp(yE.source, "i"),
      WE = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      YE = new RegExp(`^${WE.source}`, "i"),
      TE = new RegExp(WE.source, "gi"),
      xE = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      HE = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      qE = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      zE = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      pE = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      cE = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      jE = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      sE = /\b\d(?:[ ./-]?\d){12,}\b/g,
      hE = /\d+/g,
      tE = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      eN = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function MN(ee) {
      return function(ee) {
        return VE.test(ee)
      }(ee) || xE.test(ee) || HE.test(ee)
    }

    function PN(ee) {
      return ee.split("&", 129).length > 128
    }

    function BN(ee, Me, Pe) {
      return MN(ee) || Me.includes(";") && function(ee) {
        return ee.split(";").some((ee => MN(ee.split("=", 1)[0])))
      }(Me) ? aE : CE.test(Me) ? Pe ? gN(Me, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : aE : Me
    }

    function fN(ee, Me) {
      const Pe = new URLSearchParams;
      let Be = !1,
        fe = !1;
      for (const [Ee, Ne] of new URLSearchParams(ee)) {
        const ee = UN(Ee),
          Qe = UN(Ne);
        Be || (Be = ee !== Ee || Qe !== Ne);
        const Fe = BN(ee, Qe, Me);
        Be || (Be = Fe !== Qe), fe = MN(ee) || Fe !== Qe, Pe.append(ee, Fe)
      }
      return {
        changed: Be,
        lastFieldSensitive: fe,
        serialized: Pe.toString()
      }
    }

    function EN(ee, Me) {
      if (!ee.includes("=")) return {
        value: NN(ee, Me),
        lastFieldSensitive: !1
      };
      const Pe = fN(ee, Me);
      return {
        value: Pe.changed ? Pe.serialized : ee,
        lastFieldSensitive: Pe.lastFieldSensitive
      }
    }

    function NN(ee, Me) {
      return Me ? gN(ee, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : CE.test(ee) ? aE : ee
    }

    function QN(ee, Me, Pe) {
      return "#" === ee ? !Me.fragment && (Me.fragment = !0) : "?" === ee && (Me.fragment ? "=" !== Pe && !Me.fragmentQuery && (Me.fragmentQuery = !0) : !Me.query && (Me.query = !0))
    }

    function FN(ee, Me) {
      var Pe;
      if (ee.length > 8192 && YE.test(ee)) return aE;
      const {
        address: Be,
        suffix: fe
      } = Me.stripPunctuation ? function(ee) {
        let Me = ee.length;
        for (; Me > 0 && ".,;:!?)]}'".includes(ee[Me - 1]);) Me--;
        return {
          address: ee.slice(0, Me),
          suffix: ee.slice(Me)
        }
      }(ee) : {
        address: ee,
        suffix: ""
      };
      let Ee;
      try {
        Ee = new URL(Be)
      } catch (ee) {
        return aE + fe
      }
      const Ne = Ee.search.slice(1),
        Qe = "" !== Ee.hash,
        Fe = function(ee) {
          const Me = ee.slice(1),
            Pe = Me.indexOf("?");
          return 0 > Pe ? {
            head: Me,
            tail: null
          } : {
            head: Me.slice(0, Pe),
            tail: Me.slice(Pe + 1)
          }
        }(Ee.hash);
      if (PN(Ne) || PN(Fe.head) || PN(null !== (Pe = Fe.tail) && void 0 !== Pe ? Pe : "")) return aE + fe;
      let ge = !1;
      (Ee.username || Ee.password) && (Ee.username = aE, Ee.password = "", ge = !0);
      const Ue = fN(Ne, Me.allowNestedUrls);
      Ue.changed && (Ee.search = Ue.serialized, ge = !0);
      const Ke = EN(Fe.head, Me.allowNestedUrls),
        ke = null === Fe.tail ? null : (ie = Fe.tail, Ke.lastFieldSensitive ? {
          value: "" === ie ? "" : aE,
          lastFieldSensitive: !0
        } : EN(ie, Me.allowNestedUrls));
      var ie;
      const de = null === ke ? Ke.value : `${Ke.value}?${ke.value}`;
      de !== Ee.hash.slice(1) && (Ee.hash = de, ge = !0);
      const me = Qe ? null != ke ? ke : Ke : Ue;
      return (ge ? UN(Ee.toString()) : Be) + (me.lastFieldSensitive ? "" : fe)
    }

    function gN(ee, Me) {
      return ee.replace(yE, (Pe => function(ee, Me) {
        const Pe = function(ee) {
          if (!ee.includes("://")) return [];
          const Me = [...ee.matchAll(TE)].map((ee => ee.index)),
            Pe = [],
            Be = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let fe = 0,
            Ee = !1,
            Ne = "";
          for (let Qe = 0; ee.length > Qe && Me.length > fe; Qe++) {
            Me[fe] === Qe && (Qe > 0 && "=" !== Ne && Pe.push(Qe), fe++);
            const Fe = ee[Qe];
            QN(Fe, Be, Ne) ? (Ne = Fe, Ee = !0) : Ee && "=&".includes(Fe) && (Ne = Fe)
          }
          return Pe
        }(ee);
        if (0 === Pe.length) return FN(ee, Me);
        let Be = "",
          fe = 0;
        for (const Ee of Pe) Be += FN(ee.slice(fe, Ee), Zf(Zf({}, Me), {}, {
          stripPunctuation: !1
        })), fe = Ee;
        return Be + FN(ee.slice(fe), Me)
      }(Pe, Zf(Zf({}, Me), {}, {
        stripPunctuation: Me.stripPunctuation && Pe.length !== ee.length
      }))))
    }

    function UN(ee) {
      return ee.replace(GE, aE)
    }

    function KN(ee) {
      let Me = 0,
        Pe = !1;
      for (let Be = ee.length - 1; Be >= 0; Be--) {
        let fe = ee.charCodeAt(Be) - 48;
        if (0 > fe || fe > 9) return !1;
        Pe && (fe *= 2, fe > 9 && (fe -= 9)), Me += fe, Pe = !Pe
      }
      return Me % 10 == 0
    }

    function kN(ee) {
      const Me = [];
      for (let Ee = hE.exec(ee); null !== Ee; Ee = hE.exec(ee)) Me.push({
        digits: Ee[0],
        start: Ee.index,
        end: Ee.index + Ee[0].length
      });
      let Pe = "",
        Be = 0,
        fe = 0;
      for (; Me.length > fe;) {
        let Ee = "",
          Ne = -1;
        for (let ee = fe; Me.length > ee && (Ee += Me[ee].digits, 19 >= Ee.length); ee++) Ee.length >= 13 && KN(Ee) && (Ne = ee);
        0 > Ne ? fe++ : (Pe += ee.slice(Be, Me[fe].start) + aE, Be = Me[Ne].end, fe = Ne + 1)
      }
      return Pe + ee.slice(Be)
    }
    const iN = {}.propertyIsEnumerable;

    function dN(ee, Me) {
      try {
        return RN(ee, Me, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ee) {
        return []
      }
    }

    function mN(ee, Me, Pe, Be) {
      if (0 >= Pe.remainingNodes) return {
        stringValue: Mf
      };
      if (Pe.remainingNodes--, wP(ee)) return {
        boolValue: ee
      };
      if ("bigint" == typeof ee) return function(ee, Me) {
        const Pe = ee.toString(),
          Be = BigInt("9223372036854775808");
        return ee >= Be || -Be > ee ? (null == Me || Me.debug(`Attribute ${Pe} is outside the int64 range; encoding it as a string`), {
          stringValue: Pe
        }) : {
          intValue: Pe
        }
      }(ee, Me);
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
          const Pe = BigInt(ee).toString();
          return ee >= 0x8000000000000000 || -0x8000000000000000 > ee ? (null == Me || Me.debug(`Attribute ${Pe} is outside the int64 range; encoding it as a string`), {
            stringValue: Pe
          }) : {
            intValue: Pe
          }
        }
        return {
          doubleValue: ee
        }
      }
      if ("string" == typeof ee) return {
        stringValue: Bf(ee)
      };
      if ("function" == typeof ee) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ee) return {
        stringValue: String(ee)
      };
      if ("object" == typeof ee && null !== ee) {
        if (Pe.ancestors.has(ee)) return {
          stringValue: "[Circular]"
        };
        if (Be >= 20) return {
          stringValue: Mf
        };
        if (ee instanceof Date) {
          const Me = ee.getTime(),
            Pe = Number.isFinite(Me) ? ee.toISOString() : String(ee);
          return {
            stringValue: "string" == typeof Pe ? Bf(Pe) : String(Pe)
          }
        }
        Pe.ancestors.add(ee);
        try {
          try {
            const fe = ee.toJSON;
            if ("function" == typeof fe) return mN(fe.call(ee), Me, Pe, Be + 1)
          } catch (ee) {}
          return ZP(ee) ? {
            arrayValue: {
              values: ON(ee, Me, Pe, Be + 1)
            }
          } : {
            kvlistValue: {
              values: RN(ee, Me, Pe, Be + 1)
            }
          }
        } finally {
          Pe.ancestors.delete(ee)
        }
      }
      return {
        stringValue: Bf(String(ee))
      }
    }

    function ON(ee, Me, Pe, Be) {
      const fe = [],
        Ee = Math.min(ee.length, 1e3);
      let Ne = 0;
      for (; Ee > Ne && Pe.remainingNodes > 0; Ne++) try {
        const Ee = Ne in ee ? ee[Ne] : void 0;
        if (AP(Ee)) continue;
        fe.push(mN(Ee, Me, Pe, Be))
      } catch (ee) {
        fe.push({
          stringValue: Pf
        })
      }
      return ee.length > Ne && fe.push({
        stringValue: Mf
      }), fe
    }

    function RN(ee, Me, Pe, Be) {
      const fe = [];
      for (const Ee in ee)
        if (iN.call(ee, Ee)) {
          if (!Ee) {
            null == Me || Me.debug("Dropping an attribute with an empty key");
            continue
          }
          if (fe.length >= 1e3 || 0 >= Pe.remainingNodes) {
            null == Me || Me.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Ne = ee[Ee];
            if (nP(Ne) || DP(Ne)) continue;
            fe.push({
              key: Bf(Ee),
              value: mN(Ne, Me, Pe, Be)
            })
          } catch (ee) {
            fe.push({
              key: Bf(Ee),
              value: {
                stringValue: Pf
              }
            })
          }
        } return fe
    }

    function uN(ee, Me, Pe) {
      return Zf(Zf(Zf(Zf({}, ff({}, ee.resourceAttributes)), {}, {
        "service.name": ee.serviceName || "unknown_service"
      }, ee.environment && {
        "deployment.environment": ee.environment
      }), ee.serviceVersion && {
        "service.version": ee.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Me,
        "telemetry.sdk.version": Pe
      })
    }
    const ZN = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function SN(ee, Me) {
      const Pe = ff({}, ee),
        Be = {};
      for (const fe of ZN)({}).hasOwnProperty.call(Pe, fe) && (Be[fe] = Pe[fe], delete Pe[fe]);
      return [...dN(Pe, Me), ...dN(Be, Me)]
    }
    const rN = {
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
      IN = {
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
      DN = IN.info;

    function bN(ee) {
      try {
        return Bf(String(ee))
      } catch (ee) {
        return Pf
      }
    }

    function vN(ee, Me, Pe, Be) {
      const fe = ee.level || "info",
        {
          text: Ee,
          number: Ne
        } = IN[fe] || DN,
        Qe = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ee) + "000000"
        }(aP(Be) ? Be : void 0),
        Fe = {};
      Me.distinctId && (Fe.posthogDistinctId = Me.distinctId), Me.sessionId && (Fe.sessionId = Me.sessionId), Me.windowId && (Fe["window.id"] = Me.windowId), AP(Me.sessionStartTimestamp) || (Fe.sessionStartTimestamp = String(Me.sessionStartTimestamp)), AP(Me.lastActivityTimestamp) || (Fe.lastActivityTimestamp = String(Me.lastActivityTimestamp)), Me.currentUrl && (Fe["url.full"] = Me.currentUrl), Me.screenName && (Fe["screen.name"] = Me.screenName), Me.appState && (Fe["app.state"] = Me.appState), Me.activeFeatureFlags && Me.activeFeatureFlags.length > 0 && (Fe.feature_flags = Me.activeFeatureFlags);
      const ge = Zf({}, Fe),
        Ue = ee.attributes;
      if (Ue) {
        let ee = [];
        try {
          ee = Object.keys(Ue)
        } catch (Me) {
          ee = []
        }
        for (const Pe of ee) {
          let ee;
          try {
            ee = Ue[Pe]
          } catch (Me) {
            ee = Pf
          }
          Object.defineProperty(ge, Pe, {
            value: ee,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Ke = {
        timeUnixNano: Qe,
        observedTimeUnixNano: Qe,
        severityNumber: Ne,
        severityText: Ee,
        body: {
          stringValue: bN(ee.body)
        },
        attributes: dN(ge, Pe)
      };
      return ee.trace_id && (Ke.traceId = ee.trace_id), ee.span_id && (Ke.spanId = ee.span_id), DP(ee.trace_flags) || (Ke.flags = ee.trace_flags), Ke
    }

    function nN(ee, Me, Pe) {
      return uN(ee, Me, Pe)
    }

    function AN(ee, Me, Pe, Be) {
      return {
        resourceLogs: [{
          resource: {
            attributes: SN(Me)
          },
          scopeLogs: [{
            scope: {
              name: Pe,
              version: Be
            },
            logRecords: ee
          }]
        }]
      }
    }
    var aN = class {
      constructor(ee) {
        this._onFire = ee, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ee) {
        this.clear(), this._firesAt = Date.now() + ee, this._timer = kf((() => {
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

    function oN() {
      return .75 + .5 * Math.random()
    }

    function wN(ee, Me, Pe, Be) {
      const fe = Math.min(Math.max(0, Me - 1), 6),
        Ee = ee * Math.pow(2, fe);
      return Math.round((void 0 === Be ? Ee : Math.min(Ee, Math.max(Be, ee))) * Pe)
    }
    var JN = class {
      constructor(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Ne = arguments.length > 6 ? arguments[6] : void 0;
        var Qe;
        this._instance = ee, this._config = Me, this._logger = Pe, this._getContext = Be, this._onReady = fe, this._waitForStoragePersist = Ee, this._scopeName = Ne, this._flushTimer = new aN((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Nf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Me.maxBufferSize, this._maxQueueSize = Math.max(null !== (Qe = Me.maxQueueSize) && void 0 !== Qe ? Qe : Me.maxBufferSize, Me.maxBufferSize), this._flushIntervalMs = Me.flushIntervalMs, this._maxBatchRecordsPerPost = Me.maxBatchRecordsPerPost, this._rateCapWindowMs = Me.rateCapWindowMs, this._maxLogsPerInterval = Me.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(FP.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ee, Me) {
        var Pe;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ee ? void 0 : ee.body)) return;
        const Be = this._runBeforeSend(ee);
        if (null === Be) return;
        if (!Be.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const fe = {
          record: vN(Be, null !== (Pe = null == Me ? void 0 : Me.context) && void 0 !== Pe ? Pe : this._getContext(), this._logger, null == Me ? void 0 : Me.occurredAtMs)
        };
        this._onReady((() => this._enqueue(fe)))
      }
      _runBeforeSend(ee) {
        const Me = this._config.beforeSend;
        if (!Me) return ee;
        const Pe = ZP(Me) ? Me : [Me];
        let Be = ee;
        for (const fe of Pe) try {
          const ee = fe(Be);
          if (!ee) return this._logger.info("Log was rejected in beforeSend function"), null;
          Be = ee
        } catch (ee) {
          return this._logger.error("Error in beforeSend function for log:", ee), null
        }
        return Be
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ee = Date.now(),
          Me = ee - this._intervalWindowStart;
        return this._rateCapWindowMs > Me && Me >= 0 || (this._intervalWindowStart = ee, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ee = this;
        return xP((function*() {
          if (!ee._instance.isDisabled) return ee._flushPromise || (ee._flushPromise = ee._flushInner().finally((() => {
            ee._flushPromise = null
          }))), ee._flushPromise
        }))()
      }
      _flushInner() {
        var ee = this;
        return xP((function*() {
          var Me;
          ee._flushTimer.clear();
          let Pe = null !== (Me = ee._instance.getPersistedProperty(FP.LogsQueue)) && void 0 !== Me ? Me : [];
          if (0 === Pe.length) return;
          const Be = Pe.length;
          let fe = 0;
          for (; Pe.length > 0 && Be > fe;) {
            var Ee, Ne;
            const Me = ee._queueGeneration;
            ee._evictedSinceAdvance = 0;
            const Be = Math.min(Pe.length, ee._maxBatchRecordsPerPost),
              Qe = Pe.slice(0, Be),
              Fe = AN(Qe.map((ee => ee.record)), ee._buildResourceAttributes(), null !== (Ee = ee._scopeName) && void 0 !== Ee ? Ee : ee._instance.getLibraryId(), ee._instance.getLibraryVersion()),
              ge = yield ee._instance._sendLogsBatch(Fe);
            if (ee._queueGeneration !== Me) return;
            if ("too-large" === ge.kind && Qe.length > 1) ee._maxBatchRecordsPerPost = Math.max(1, Math.floor(Qe.length / 2)), ee._logger.warn(`Logs batch of size ${Qe.length} was too large for the ingestion endpoint, reducing batch size to ${ee._maxBatchRecordsPerPost}`);
            else {
              if (ee._retryAfter.record(ge), ee._flushTimer.pending && ee._flushTimer.arm(Math.max(ee._flushIntervalMs, ee._retryAfter.remainingMs())), "retry-later" === ge.kind) throw ge.error;
              if ("too-large" === ge.kind ? ee._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === ge.kind && ee._config.maxBatchRecordsPerPost > ee._maxBatchRecordsPerPost && (ee._maxBatchRecordsPerPost = Math.min(ee._config.maxBatchRecordsPerPost, ee._maxBatchRecordsPerPost + 1)), yield ee._persistQueueAdvance(Qe.length), Pe = null !== (Ne = ee._instance.getPersistedProperty(FP.LogsQueue)) && void 0 !== Ne ? Ne : [], fe += Qe.length, "fatal" === ge.kind) throw ge.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ee) {
        var Me = this;
        return xP((function*() {
          var Pe;
          const Be = Math.max(0, ee - Me._evictedSinceAdvance),
            fe = null !== (Pe = Me._instance.getPersistedProperty(FP.LogsQueue)) && void 0 !== Pe ? Pe : [];
          Me._instance.setPersistedProperty(FP.LogsQueue, fe.slice(Be)), yield Me._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return nN(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ee) {
        var Me;
        if (this._instance.optedOut) return;
        const Pe = null !== (Me = this._instance.getPersistedProperty(FP.LogsQueue)) && void 0 !== Me ? Me : [];
        this._maxQueueSize > Pe.length || (Pe.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Pe.push(ee), this._instance.setPersistedProperty(FP.LogsQueue, Pe), this._maxBufferSize > Pe.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(wN(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ee = this._instance.getPersistedProperty(FP.LogsQueue);
        return !!ee && ee.length > 0
      }
      shutdown(ee) {
        var Me = this;
        return xP((function*() {
          Me._flushTimer.clear();
          const Pe = Me.flush().catch((() => {}));
          void 0 !== ee ? yield df(Pe, ee): yield Pe
        }))()
      }
      flushWithTimeout(ee) {
        var Me = this;
        return xP((function*() {
          const Pe = Me.flush();
          yield df(Pe, ee, (() => {
            Pe.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ee => {
          this._consecutiveFlushFailures++, this._flushJitter = oN(), this._logger.error("PostHog logs flush failed:", ee)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const XN = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function lN(ee) {
      return String(ee) + "000000"
    }

    function GN(ee, Me, Pe, Be) {
      let fe = "";
      return Be && (fe = Object.keys(Be).sort().map((ee => `${JSON.stringify(ee)}:${JSON.stringify(Be[ee])}`)).join(",")), `${ee}\0${Me}\0${null!=Pe?Pe:""}\0${fe}`
    }
    var VN = class {
      constructor(ee, Me, Pe) {
        this._instance = ee, this._config = Me, this._logger = Pe, this._series = new Map, this._flushTimer = new aN((() => this.flush().catch((ee => {
          this._logger.error("Metrics flush failed:", ee)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Nf, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ee,
          type: "count",
          value: Me,
          unit: null == Pe ? void 0 : Pe.unit,
          attributes: null == Pe ? void 0 : Pe.attributes
        })
      }
      gauge(ee, Me, Pe) {
        this._capture({
          name: ee,
          type: "gauge",
          value: Me,
          unit: null == Pe ? void 0 : Pe.unit,
          attributes: null == Pe ? void 0 : Pe.attributes
        })
      }
      histogram(ee, Me, Pe) {
        this._capture({
          name: ee,
          type: "histogram",
          value: Me,
          unit: null == Pe ? void 0 : Pe.unit,
          attributes: null == Pe ? void 0 : Pe.attributes
        })
      }
      flush() {
        var ee = this;
        const Me = this._flushPromise,
          Pe = function() {
            var Pe = xP((function*() {
              Me && (yield Me.catch((() => {}))), yield ee._doFlush()
            }));
            return function() {
              return Pe.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Pe && (this._flushPromise = null)
          }));
        return this._flushPromise = Pe, Pe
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
        const Me = this._runBeforeSend(ee);
        if (null === Me) return;
        if (!Me.name || "string" != typeof Me.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Me.value || !Number.isFinite(Me.value)) return void this._logger.warn(`Dropping metric '${Me.name}': value must be a finite number`);
        if ("count" === Me.type && 0 > Me.value) return void this._logger.warn(`Dropping count '${Me.name}': counters are monotonic, value must be >= 0`);
        let Pe, Be;
        try {
          Pe = Me.attributes ? Zf({}, Me.attributes) : void 0, Be = GN(Me.type, Me.name, Me.unit, Pe)
        } catch (ee) {
          return void this._logger.warn(`Dropping metric '${Me.name}': attributes could not be serialized`, ee)
        }
        let fe = this._series.get(Be);
        if (!fe) {
          if (!this._admitNewSeries()) return;
          fe = {
            name: Me.name,
            type: Me.type,
            unit: Me.unit,
            attributes: Pe,
            windowStartMs: Date.now()
          }, this._series.set(Be, fe)
        }
        const Ee = this._typeByName.get(Me.name);
        void 0 === Ee ? this._typeByName.set(Me.name, Me.type) : Ee === Me.type || this._typeCollisionWarned.has(Me.name) || (this._typeCollisionWarned.add(Me.name), this._logger.warn(`Metric name '${Me.name}' is already used as a ${Ee}; recording it as a ${Me.type} too will blend both series in charts. Use a distinct name.`)), this._fold(fe, Me.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ee, Me) {
        switch (ee.type) {
          case "count":
            var Pe;
            ee.total = (null !== (Pe = ee.total) && void 0 !== Pe ? Pe : 0) + Me;
            break;
          case "gauge":
            ee.last = Me;
            break;
          case "histogram": {
            ee.hist || (ee.hist = {
              count: 0,
              sum: 0,
              min: Me,
              max: Me,
              bucketCounts: new Array(XN.length + 1).fill(0)
            });
            const Pe = ee.hist;
            Pe.count += 1, Pe.sum += Me, Pe.min = Math.min(Pe.min, Me), Pe.max = Math.max(Pe.max, Me), Pe.bucketCounts[function(ee, Me) {
              for (let Pe = 0; Me.length > Pe; Pe++)
                if (Me[Pe] >= ee) return Pe;
              return Me.length
            }(Me, XN)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ee) {
        const Me = this._config.beforeSend;
        if (!Me) return ee;
        const Pe = ZP(Me) ? Me : [Me];
        let Be = ee;
        for (const fe of Pe) try {
          const ee = fe(Be);
          if (!ee) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Be = ee
        } catch (ee) {
          return this._logger.error("Error in beforeSend function for metric:", ee), null
        }
        return Be
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(wN(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ee = this;
        return xP((function*() {
          if (ee._flushTimer.clear(), 0 === ee._series.size) return;
          const Me = ee._series;
          ee._series = new Map, ee._seriesCapWarned = !1, ee._typeByName = new Map, ee._typeCollisionWarned = new Set;
          const Pe = ee._generation,
            Be = yield ee._instance._sendMetricsBatch(ee._buildPayload(Me));
          if (Pe === ee._generation) switch (ee._retryAfter.record(Be), "retry-later" === Be.kind ? (ee._consecutiveFlushFailures++, ee._flushJitter = oN()) : (ee._consecutiveFlushFailures = 0, ee._flushJitter = 1), ee._flushTimer.pending && ee._flushTimer.arm(ee._nextFlushDelay()), Be.kind) {
            case "ok":
              return;
            case "retry-later":
              return ee._mergeWindowBack(Me), void ee._flushTimer.armNoEarlierThan(ee._nextFlushDelay());
            case "too-large":
              return void ee._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ee._logger.error("Failed to send metrics batch:", Be.error)
          }
        }))()
      }
      _buildPayload(ee) {
        return Me = this._buildMetrics(ee), Pe = function(ee, Me, Pe) {
          return uN(ee, Me, Pe)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Be = this._instance.getLibraryId(), fe = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: SN(Pe)
            },
            scopeMetrics: [{
              scope: {
                name: Be,
                version: fe
              },
              metrics: Me
            }]
          }]
        };
        var Me, Pe, Be, fe
      }
      _buildMetrics(ee) {
        const Me = lN(Date.now()),
          Pe = new Map;
        for (const Ne of ee.values()) {
          var Be;
          const ee = GN(Ne.type, Ne.name, Ne.unit, void 0);
          let Qe = Pe.get(ee);
          Qe || (Qe = Zf({
            name: Ne.name
          }, Ne.unit && {
            unit: Ne.unit
          }), "count" === Ne.type ? Qe.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Ne.type ? Qe.gauge = {
            dataPoints: []
          } : Qe.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Pe.set(ee, Qe));
          const Fe = dN(null !== (Be = Ne.attributes) && void 0 !== Be ? Be : {}, this._logger),
            ge = lN(Ne.windowStartMs);
          if ("count" === Ne.type) {
            var fe;
            const ee = {
              attributes: Fe,
              startTimeUnixNano: ge,
              timeUnixNano: Me,
              asDouble: null !== (fe = Ne.total) && void 0 !== fe ? fe : 0
            };
            Qe.sum.dataPoints.push(ee)
          } else if ("gauge" === Ne.type) {
            var Ee;
            const ee = {
              attributes: Fe,
              timeUnixNano: Me,
              asDouble: null !== (Ee = Ne.last) && void 0 !== Ee ? Ee : 0
            };
            Qe.gauge.dataPoints.push(ee)
          } else Ne.hist && Qe.histogram.dataPoints.push({
            attributes: Fe,
            startTimeUnixNano: ge,
            timeUnixNano: Me,
            count: Ne.hist.count,
            sum: Ne.hist.sum,
            min: Ne.hist.min,
            max: Ne.hist.max,
            bucketCounts: Ne.hist.bucketCounts,
            explicitBounds: XN
          })
        }
        return Array.from(Pe.values())
      }
      _mergeWindowBack(ee) {
        for (const [Be, fe] of ee) {
          const ee = this._series.get(Be);
          if (ee) switch (ee.windowStartMs = Math.min(ee.windowStartMs, fe.windowStartMs), ee.type) {
            case "count":
              var Me, Pe;
              ee.total = (null !== (Me = ee.total) && void 0 !== Me ? Me : 0) + (null !== (Pe = fe.total) && void 0 !== Pe ? Pe : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (fe.hist)
                if (ee.hist) {
                  ee.hist.count += fe.hist.count, ee.hist.sum += fe.hist.sum, ee.hist.min = Math.min(ee.hist.min, fe.hist.min), ee.hist.max = Math.max(ee.hist.max, fe.hist.max);
                  for (let Me = 0; ee.hist.bucketCounts.length > Me; Me++) ee.hist.bucketCounts[Me] += fe.hist.bucketCounts[Me]
                } else ee.hist = fe.hist
          } else this._admitNewSeries() && this._series.set(Be, fe)
        }
      }
    };
    const yN = function(ee) {
        let {
          debugEnabled: Me
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = {
          _log(Pe) {
            let Be;
            try {
              Be = typeof window > "u" ? void 0 : window
            } catch (ee) {
              return
            }
            for (var Ee = arguments.length, Ne = new Array(Ee > 1 ? Ee - 1 : 0), Qe = 1; Qe < Ee; Qe++) Ne[Qe - 1] = arguments[Qe];
            Be && (fe.DEBUG || Be.POSTHOG_DEBUG || Me) && !DP(Be.console) && Be.console && ("__rrweb_original__" in Be.console[Pe] ? Be.console[Pe].__rrweb_original__ : Be.console[Pe])(ee, ...Ne)
          },
          debug() {
            for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
            Pe._log("debug", ...Me)
          },
          info() {
            for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
            Pe._log("log", ...Me)
          },
          warn() {
            for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
            Pe._log("warn", ...Me)
          },
          error() {
            for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
            Pe._log("error", ...Me)
          },
          critical() {
            for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
            console.error(ee, ...Pe)
          },
          uninitializedWarning(ee) {
            Pe.error(`You must initialize PostHog before calling ${ee}`)
          },
          createLogger: (Me, Pe) => yN(`${ee} ${Me}`, Pe)
        };
        return Pe
      },
      LN = yN("[PostHog.js]"),
      CN = LN.createLogger;

    function WN(ee, Me) {
      ZP(ee) && ee.forEach(Me)
    }

    function YN(ee, Me) {
      if (!AP(ee))
        if (ZP(ee)) ee.forEach(Me);
        else if ((ee => ee instanceof FormData)(ee)) ee.forEach(((ee, Pe) => Me(ee, Pe)));
      else
        for (const Pe in ee) RP.call(ee, Pe) && Me(ee[Pe], Pe)
    }
    const TN = function(ee) {
      for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
      for (const fe of Pe)
        for (const Me in fe) void 0 !== fe[Me] && (ee[Me] = fe[Me]);
      return ee
    };

    function xN(ee) {
      const Me = Object.keys(ee);
      let Pe = Me.length;
      const Be = new Array(Pe);
      for (; Pe--;) Be[Pe] = [Me[Pe], ee[Me[Pe]]];
      return Be
    }
    const HN = function(ee) {
        return function() {
          try {
            for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
            return ee.apply(this, Pe)
          } catch (ee) {
            LN.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), LN.critical(ee)
          }
        }
      },
      qN = function(ee) {
        const Me = {};
        return YN(ee, (function(ee, Pe) {
          (bP(ee) && ee.length > 0 || aP(ee)) && (Me[Pe] = ee)
        })), Me
      };

    function zN(ee) {
      const Me = Zf({}, ee);
      for (const Pe of ["name", "message", "stack", "cause", "errors"]) try {
        Pe in ee && (Me[Pe] = ee[Pe])
      } catch (ee) {}
      return Me
    }
    const pN = ["herokuapp.com", "vercel.app", "netlify.app"];

    function cN(ee) {
      const Me = null == ee ? void 0 : ee.hostname;
      if (!bP(Me)) return !1;
      const Pe = Me.split(".").slice(-2).join(".");
      for (const Be of pN)
        if (Pe === Be) return !1;
      return !0
    }

    function jN(ee, Me, Pe, Be) {
      const {
        capture: fe = !1,
        passive: Ee = !0
      } = null != Be ? Be : {};
      null == ee || ee.addEventListener(Me, Pe, {
        capture: fe,
        passive: Ee
      })
    }

    function sN(ee) {
      return "ph_toolbar_internal" === ee.name
    }
    const hN = ee => {
      if (tM) {
        try {
          const Me = ee + "=",
            Pe = tM.cookie.split(";").filter((ee => ee.length));
          for (let ee = 0; Pe.length > ee; ee++) {
            let Be = Pe[ee];
            for (;
              " " == Be.charAt(0);) Be = Be.substring(1, Be.length);
            if (0 === Be.indexOf(Me)) return decodeURIComponent(Be.substring(Me.length, Be.length))
          }
        } catch (ee) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ee) {
      return 0 > ee ? Math.ceil(ee) : Math.floor(ee)
    }), Number.isInteger || (Number.isInteger = function(ee) {
      return aP(ee) && isFinite(ee) && Math.floor(ee) === ee
    });
    var tN = class ee {
        constructor(ee) {
          if (this.bytes = ee, 16 !== ee.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Me, Pe, Be, fe) {
          if (!Number.isInteger(Me) || !Number.isInteger(Pe) || !Number.isInteger(Be) || !Number.isInteger(fe) || 0 > Me || 0 > Pe || 0 > Be || 0 > fe || Me > 0xffffffffffff || Pe > 4095 || Be > 1073741823 || fe > 4294967295) throw new RangeError("invalid field value");
          const Ee = new Uint8Array(16);
          return Ee[0] = Me / Math.pow(2, 40), Ee[1] = Me / Math.pow(2, 32), Ee[2] = Me / Math.pow(2, 24), Ee[3] = Me / Math.pow(2, 16), Ee[4] = Me / 256, Ee[5] = Me, Ee[6] = 112 | Pe >>> 8, Ee[7] = Pe, Ee[8] = 128 | Be >>> 24, Ee[9] = Be >>> 16, Ee[10] = Be >>> 8, Ee[11] = Be, Ee[12] = fe >>> 24, Ee[13] = fe >>> 16, Ee[14] = fe >>> 8, Ee[15] = fe, new ee(Ee)
        }
        toString() {
          let ee = "";
          for (let Me = 0; this.bytes.length > Me; Me++) ee = ee + (this.bytes[Me] >>> 4).toString(16) + (15 & this.bytes[Me]).toString(16), 3 !== Me && 5 !== Me && 7 !== Me && 9 !== Me || (ee += "-");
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
          for (let Me = 0; 16 > Me; Me++) {
            const Pe = this.bytes[Me] - ee.bytes[Me];
            if (0 !== Pe) return Math.sign(Pe)
          }
          return 0
        }
      },
      eQ = class {
        generate() {
          const ee = this.generateOrAbort();
          if (!DP(ee)) return ee;
          {
            this._timestamp = 0;
            const ee = this.generateOrAbort();
            if (DP(ee)) throw new Error("Could not generate UUID after timestamp reset");
            return ee
          }
        }
        generateOrAbort() {
          const ee = (() => {
            const ee = Date.now();
            return aP(ee) && isFinite(ee) ? Math.min(Math.max(Math.floor(ee), 0), 0xffffffffffff) : 0
          })();
          if (ee > this._timestamp) this._timestamp = ee, this._resetCounter();
          else {
            if (this._timestamp >= ee + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return tN.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new PQ
        }
      };
    let MQ = ee => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Me = 0; ee.length > Me; Me++) ee[Me] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ee
    };
    jM && !DP(jM.crypto) && crypto.getRandomValues && (MQ = ee => crypto.getRandomValues(ee));
    var PQ = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (MQ(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let BQ;
    const fQ = () => EQ().toString(),
      EQ = () => (BQ || (BQ = new eQ)).generate();
    let NQ = "";
    const QQ = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let FQ = null;
    const gQ = {
      _is_supported() {
        if (!nP(FQ)) return FQ;
        if (FQ = !1, tM) try {
          const ee = `__ph_cookie_support_${fQ()}`;
          gQ._set(ee, "xyz"), FQ = '"xyz"' === hN(ee), gQ._remove(ee)
        } catch (Be) {
          FQ = !1
        }
        return FQ
      },
      _error(ee) {
        LN.error("cookieStore error: " + ee)
      },
      _get: hN,
      _parse(ee) {
        let Me;
        try {
          Me = JSON.parse(gQ._get(ee)) || {}
        } catch (ee) {}
        return Me
      },
      _set(ee, Me, Pe, Be, fe) {
        if (!tM) return !1;
        try {
          let Ee = "",
            Ne = "";
          const Qe = function(ee, Me) {
            if (Me) {
              let Me = function(ee) {
                let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tM;
                if (NQ) return NQ;
                if (!Me) return "";
                if (["localhost", "127.0.0.1"].includes(ee)) return "";
                const Pe = ee.split(".");
                let Be = Math.min(Pe.length, 8);
                const fe = "dmn_chk_" + fQ();
                for (; !NQ && Be--;) {
                  const ee = Pe.slice(Be).join("."),
                    Ee = fe + "=1;domain=." + ee + ";path=/";
                  Me.cookie = Ee + ";max-age=3", Me.cookie.includes(fe) && (Me.cookie = Ee + ";max-age=0", NQ = ee)
                }
                return NQ
              }(ee);
              if (!Me) {
                const Pe = (ee => {
                  const Me = ee.match(QQ);
                  return Me ? Me[0] : ""
                })(ee);
                Pe !== Me && LN.info("Warning: cookie subdomain discovery mismatch", Pe, Me), Me = Pe
              }
              return Me ? "; domain=." + Me : ""
            }
            return ""
          }(tM.location.hostname, Be);
          if (Pe) {
            const ee = new Date;
            ee.setTime(ee.getTime() + 864e5 * Pe), Ee = "; expires=" + ee.toUTCString()
          }
          fe && (Ne = "; secure");
          const Fe = ee + "=" + encodeURIComponent(JSON.stringify(Me)) + Ee + "; SameSite=Lax; path=/" + Qe + Ne;
          return Fe.length > 3686.4 && LN.warn("cookieStore warning: large cookie, len=" + Fe.length), tM.cookie = Fe, !0
        } catch (ee) {
          return !1
        }
      },
      _remove(ee, Me) {
        if ((null == tM ? void 0 : tM.cookie) && (!Me || !nP(hN(ee)))) try {
          gQ._set(ee, "", -1, Me)
        } catch (ee) {
          return
        }
      }
    };
    let UQ = null;
    const KQ = {
        _is_supported() {
          if (!nP(UQ)) return UQ;
          let ee = !0;
          if (DP(jM)) ee = !1;
          else try {
            const Me = "__mplssupport__";
            KQ._set(Me, "xyz"), '"xyz"' !== KQ._get(Me) && (ee = !1), KQ._remove(Me)
          } catch (fe) {
            ee = !1
          }
          return ee || LN.error("localStorage unsupported; falling back to cookie store"), UQ = ee, ee
        },
        _error(ee) {
          LN.error("localStorage error: " + ee)
        },
        _get(ee) {
          try {
            return null == jM ? void 0 : jM.localStorage.getItem(ee)
          } catch (ee) {
            KQ._error(ee)
          }
          return null
        },
        _parse(ee) {
          try {
            return JSON.parse(KQ._get(ee)) || {}
          } catch (ee) {}
          return null
        },
        _set(ee, Me) {
          try {
            return null == jM || jM.localStorage.setItem(ee, JSON.stringify(Me)), !0
          } catch (ee) {
            KQ._error(ee)
          }
          return !1
        },
        _remove(ee) {
          try {
            null == jM || jM.localStorage.removeItem(ee)
          } catch (ee) {
            KQ._error(ee)
          }
        }
      },
      kQ = [me, Qe, ie, Fe, ue, Ke, Ue, ge, Oe],
      iQ = [be, De, he, te, bM, DM, oe, uM],
      dQ = ee => ee + "_cpm",
      mQ = ["__proto__", "constructor", "prototype"],
      OQ = ee => {
        if (!rP(ee)) return {};
        const Me = {};
        return Object.keys(ee).forEach((Pe => {
          -1 === mQ.indexOf(Pe) && (Me[Pe] = ee[Pe])
        })), Me
      },
      RQ = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Pe = {};
        return [...iQ, ...Me].forEach((Me => {
          const Be = ee[Me];
          DP(Be) || nP(Be) || "" === Be || (Pe[Me] = Be)
        })), Pe
      },
      uQ = ee => {
        let Me = 5381,
          Pe = 2166136261;
        for (let Be = 0; ee.length > Be; Be++) {
          const fe = ee.charCodeAt(Be);
          Me = 33 * Me ^ fe, Pe = Math.imul(Pe ^ fe, 16777619)
        }
        return ee.length.toString(36) + "." + (Me >>> 0).toString(36) + "." + (Pe >>> 0).toString(36)
      },
      ZQ = (ee, Me) => ({
        p: Me,
        f: uQ(JSON.stringify(ee))
      }),
      SQ = (ee, Me) => {
        if (!Me) return {
          properties: [],
          isValid: !1
        };
        try {
          const Pe = gQ._parse(dQ(ee)),
            Be = (null == Pe ? void 0 : Pe.f) === uQ(Me) && ZP(Pe.p);
          return {
            properties: Be ? Pe.p : [],
            isValid: Be
          }
        } catch (ee) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      rQ = (ee, Me) => Me + "|" + (gQ._get(dQ(ee)) || ""),
      IQ = {},
      DQ = {
        _is_supported: () => !0,
        _error(ee) {
          LN.error("memoryStorage error: " + ee)
        },
        _get: ee => ee in IQ ? IQ[ee] : null,
        _parse: ee => ee in IQ ? IQ[ee] : null,
        _set: (ee, Me) => (IQ[ee] = Me, !0),
        _remove(ee) {
          delete IQ[ee]
        }
      };
    let bQ = null;
    const vQ = {
      _is_supported() {
        if (!nP(bQ)) return bQ;
        if (bQ = !0, DP(jM)) bQ = !1;
        else try {
          const ee = "__support__";
          vQ._set(ee, "xyz"), '"xyz"' !== vQ._get(ee) && (bQ = !1), vQ._remove(ee)
        } catch (Be) {
          bQ = !1
        }
        return bQ
      },
      _error(ee) {
        LN.error("sessionStorage error: ", ee)
      },
      _get(ee) {
        try {
          return null == jM ? void 0 : jM.sessionStorage.getItem(ee)
        } catch (ee) {
          vQ._error(ee)
        }
        return null
      },
      _parse(ee) {
        try {
          return JSON.parse(vQ._get(ee)) || null
        } catch (ee) {}
        return null
      },
      _set(ee, Me) {
        try {
          return null == jM || jM.sessionStorage.setItem(ee, JSON.stringify(Me)), !0
        } catch (ee) {
          vQ._error(ee)
        }
        return !1
      },
      _remove(ee) {
        try {
          null == jM || jM.sessionStorage.removeItem(ee)
        } catch (ee) {
          vQ._error(ee)
        }
      }
    };
    var nQ = class {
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
        this.Jm._set(this._storageKey, ee ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Jm._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ee,
          opt_out_capturing_cookie_prefix: Me,
          consent_persistence_name: Pe
        } = this._instance.config;
        return Pe || (Me ? Me + ee : "__ph_opt_in_out_" + ee)
      }
      get _storedConsent() {
        const ee = this.Jm._get(this._storageKey);
        return WP(ee) ? 1 : kP(YP, ee) ? 0 : -1
      }
      get Jm() {
        const ee = this._config.opt_out_capturing_persistence_type,
          Me = "localStorage" === ee ? KQ : gQ,
          Pe = Me._is_supported() ? Me : DQ;
        if (!this._persistentStore || this._persistentStore !== Pe) {
          this._persistentStore = Pe;
          const Me = "localStorage" === ee ? gQ : KQ;
          Me._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(WP(Me._get(this._storageKey))), Me._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == hM ? void 0 : hM.doNotTrack, null == hM ? void 0 : hM.msDoNotTrack, QP.doNotTrack, null == hM ? void 0 : hM.globalPrivacyControl].some((ee => WP(ee)))
      }
    };

    function AQ(ee, Me) {
      var Pe;
      const Be = null == ee || null === (Pe = ee.config) || void 0 === Pe ? void 0 : Pe.get_current_url;
      if (!SP(Be)) return Me;
      try {
        const ee = Be(Me);
        return bP(ee) && ee ? ee : Me
      } catch (ee) {
        return LN.error("Error in get_current_url, falling back to window.location.href", ee), Me
      }
    }

    function aQ(ee) {
      var Me;
      return ee instanceof Element && ("__POSTHOG_TOOLBAR__" === ee.id || !!(null === (Me = ee.closest) || void 0 === Me ? void 0 : Me.call(ee, ".toolbar-global-fade-container")))
    }

    function oQ(ee) {
      return !!ee && 1 === ee.nodeType
    }

    function wQ(ee, Me) {
      return !!ee && !!ee.tagName && ee.tagName.toLowerCase() === Me.toLowerCase()
    }

    function JQ(ee) {
      return !!ee && 3 === ee.nodeType
    }

    function XQ(ee) {
      return !!ee && 11 === ee.nodeType && oQ(ee.host)
    }

    function lQ(ee) {
      return ee ? iP(ee).split(/\s+/) : []
    }

    function GQ(ee, Me) {
      const Pe = function(ee) {
        var Me;
        const Pe = null == jM || null === (Me = jM.location) || void 0 === Me ? void 0 : Me.href;
        return DP(Pe) ? void 0 : AQ(ee, Pe)
      }(Me);
      return !!(Pe && ee && ee.some((ee => Pe.match(ee))))
    }

    function VQ(ee) {
      let Me = "";
      switch (typeof ee.className) {
        case "string":
          Me = ee.className;
          break;
        case "object":
          Me = (ee.className && "baseVal" in ee.className ? ee.className.baseVal : null) || ee.getAttribute("class") || "";
          break;
        default:
          Me = ""
      }
      return lQ(Me)
    }

    function yQ(ee) {
      return AP(ee) ? null : iP(ee).split(/(\s+)/).filter((ee => dF(ee))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function LQ(ee) {
      let Me = "";
      return EF(ee) && !NF(ee) && ee.childNodes && ee.childNodes.length && YN(ee.childNodes, (function(ee) {
        var Pe;
        JQ(ee) && ee.textContent && (Me += null !== (Pe = yQ(ee.textContent)) && void 0 !== Pe ? Pe : "")
      })), iP(Me)
    }

    function CQ(ee) {
      var Me;
      return DP(ee.target) ? ee.srcElement || null : (null === (Me = ee.target) || void 0 === Me ? void 0 : Me.shadowRoot) ? ee.composedPath()[0] || null : ee.target || null
    }
    const WQ = ["a", "button", "form", "input", "select", "textarea", "label"];

    function YQ(ee, Me) {
      const Pe = ee.matches || ee.matchesSelector || ee.msMatchesSelector || ee.mozMatchesSelector || ee.webkitMatchesSelector || ee.oMatchesSelector;
      try {
        return !!Pe && Pe.call(ee, Me)
      } catch (ee) {
        return !1
      }
    }

    function TQ(ee, Me) {
      if (DP(Me)) return !0;
      for (const Pe of ee)
        if (Me.some((ee => YQ(Pe, ee)))) return !0;
      return !1
    }

    function xQ(ee) {
      const Me = ee.parentNode;
      return !(!Me || !oQ(Me)) && Me
    }
    const HQ = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      qQ = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      zQ = [...qQ, "+", "-", "\u2212", "\u2013"],
      pQ = zQ.length + 10,
      cQ = ["button", "a", "input", "select", "textarea", "label"],
      jQ = ["button", "link", "tab", "menuitem", "option"],
      sQ = (ee, Me) => /[a-z0-9]/i.test(Me) ? kP(zQ, Me) ? new RegExp(`\\b${Me}\\b`).test(ee) : ee.includes(Me) : ee === Me,
      hQ = ee => kP(cQ, ee.tagName.toLowerCase()) || kP(jQ, (ee.getAttribute("role") || "").toLowerCase());

    function tQ(ee) {
      let Me = "",
        Pe = "";
      const Be = ee => {
        oQ(ee) && EF(ee) && !NF(ee) && (Me += ` ${LQ(ee)}`, Pe = Pe || ee.getAttribute("aria-label") || "", YN(ee.childNodes, Be))
      };
      Be(ee), Me = iP(Me.replace(/\s+/g, " "));
      const fe = (dF(Me) ? Me : "").toLowerCase(),
        Ee = ee.getAttribute("aria-label") || (fe ? "" : Pe);
      return {
        safeText: fe,
        ariaLabel: iP(Ee).toLowerCase()
      }
    }
    const eF = [".ph-no-rageclick", ".ph-no-capture"],
      MF = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function PF(ee, Me) {
      if (!jM || BF(ee)) return !1;
      let Pe, Be, fe;
      var Ee, Ne;
      if (wP(Me) ? (Pe = !!Me && eF, Be = void 0, fe = !1) : (Pe = null !== (Ee = null == Me ? void 0 : Me.css_selector_ignorelist) && void 0 !== Ee ? Ee : eF, Be = null == Me ? void 0 : Me.content_ignorelist, fe = null !== (Ne = null == Me ? void 0 : Me.ignore_text_selection) && void 0 !== Ne && Ne), !1 === Pe) return !1;
      if (fe && function(ee) {
          return !(!ee || !oQ(ee)) && (!!wQ(ee, "textarea") || (wQ(ee, "input") ? kP(MF, (ee.getAttribute("type") || "").toLowerCase()) : function(ee) {
            var Me;
            if (ee.isContentEditable) return !0;
            const Pe = null === (Me = ee.getAttribute) || void 0 === Me ? void 0 : Me.call(ee, "contenteditable");
            return "true" === Pe || "" === Pe
          }(ee)))
        }(ee)) return !1;
      const {
        targetElementList: Qe
      } = fF(ee, !1);
      return !(Be && function(ee, Me) {
        let Pe, {
          safeText: Be,
          ariaLabel: fe
        } = Me;
        if (!0 === ee) Pe = qQ;
        else {
          if (!ZP(ee)) return !1;
          if (ee.length > pQ) return LN.error(`[PostHog] content_ignorelist array cannot exceed ${pQ} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Pe = ee.map((ee => ee.toLowerCase()))
        }
        return Pe.some((ee => sQ(Be, ee) || sQ(fe, ee)))
      }(Be, function(ee, Me) {
        for (const Pe of Me)
          if (hQ(Pe)) return tQ(Pe);
        for (const Pe of Me) {
          try {
            if ("pointer" !== (null == jM ? void 0 : jM.getComputedStyle(Pe).getPropertyValue("cursor"))) break
          } catch (ee) {
            break
          }
          const Me = tQ(Pe);
          if (Me.safeText || Me.ariaLabel) return Me
        }
        return tQ(ee)
      }(ee, Qe)) || TQ(Qe, Pe))
    }
    const BF = ee => !ee || wQ(ee, "html") || !oQ(ee),
      fF = (ee, Me) => {
        if (!jM || BF(ee)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Pe = !1;
        const Be = [ee];
        let fe = ee;
        for (; fe.parentNode && !wQ(fe, "body");) {
          if (XQ(fe.parentNode)) {
            Be.push(fe.parentNode.host), fe = fe.parentNode.host;
            continue
          }
          const Ee = xQ(fe);
          if (!Ee) break;
          if (Me || WQ.indexOf(Ee.tagName.toLowerCase()) > -1) Pe = !0;
          else try {
            const ee = jM.getComputedStyle(Ee);
            ee && "pointer" === ee.getPropertyValue("cursor") && (Pe = !0)
          } catch (ee) {}
          Be.push(Ee), fe = Ee
        }
        return {
          parentIsUsefulElement: Pe,
          targetElementList: Be
        }
      };

    function EF(ee) {
      const Me = new Set;
      let Pe = 0;
      for (let Ee = ee; Ee.parentNode && !wQ(Ee, "body"); Ee = Ee.parentNode) {
        if (Pe++ >= 1e3 || Me.has(Ee)) return !1;
        Me.add(Ee);
        const ee = VQ(Ee);
        if (kP(ee, "ph-sensitive") || kP(ee, "ph-no-capture")) return !1
      }
      if (kP(VQ(ee), "ph-include")) return !0;
      const Be = ee.type || "";
      if (bP(Be)) switch (Be.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const fe = ee.name || ee.id || "";
      return !bP(fe) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(fe.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function NF(ee) {
      return !!(wQ(ee, "input") && !["button", "checkbox", "submit", "reset"].includes(ee.type) || wQ(ee, "select") || wQ(ee, "textarea") || "true" === ee.getAttribute("contenteditable"))
    }
    const QF = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      FF = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      gF = [16, 15, 14, 13],
      UF = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      KF = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      kF = /[0-9A-Za-z_]/;

    function iF(ee) {
      let Me = 0,
        Pe = !1;
      for (let Be = ee.length - 1; Be >= 0; Be--) {
        let fe = ee.charCodeAt(Be) - 48;
        Pe && (fe *= 2, fe > 9 && (fe -= 9)), Me += fe, Pe = !Pe
      }
      return Me % 10 == 0
    }

    function dF(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (AP(ee)) return !1;
      if (bP(ee)) {
        if (ee = iP(ee), Me ? QF.test((ee || "").replace(/[- ]/g, "")) : function(ee) {
            let Me;
            for (FF.lastIndex = 0; Me = FF.exec(ee);) {
              const ee = Me[2];
              if (!ee) continue;
              const Pe = ee.replace(/[- ]/g, "");
              for (let Me = 0; Pe.length > Me; Me++)
                for (const ee of gF) {
                  const Be = Me + ee;
                  if (Pe.length >= Be) {
                    const ee = Pe.slice(Me, Be);
                    if (QF.test(ee) && iF(ee)) return !0
                  }
                }
            }
            return !1
          }(ee)) return !1;
        if (Me ? UF.test(ee) : function(ee) {
            let Me;
            for (KF.lastIndex = 0; Me = KF.exec(ee);) {
              const ee = Me[1],
                Pe = Me[3];
              if (!(ee && Pe && kF.test(ee) && kF.test(Pe))) return !0
            }
            return !1
          }(ee)) return !1
      }
      return !0
    }

    function mF(ee) {
      let Me = LQ(ee);
      return Me = `${Me} ${OF(ee)}`.trim(), dF(Me) ? Me : ""
    }

    function OF(ee) {
      let Me = "";
      return ee && ee.childNodes && ee.childNodes.length && YN(ee.childNodes, (function(ee) {
        var Pe;
        if (ee && "span" === (null === (Pe = ee.tagName) || void 0 === Pe ? void 0 : Pe.toLowerCase())) try {
          const Pe = LQ(ee);
          Me = `${Me} ${Pe}`.trim(), ee.childNodes && ee.childNodes.length && (Me = `${Me} ${OF(ee)}`.trim())
        } catch (ee) {
          LN.error("[AutoCapture]", ee)
        }
      })), Me
    }

    function RF(ee) {
      return ee.replace(/"|\\"/g, '\\"')
    }

    function uF(ee) {
      const Me = ee.attr__class;
      if (Me) return ZP(Me) ? Me : lQ(Me)
    }
    const ZF = CN("[Dead Clicks]"),
      SF = () => !0,
      rF = ee => {
        var Me;
        const Pe = !!(null === (Me = ee.instance.persistence) || void 0 === Me ? void 0 : Me.get_property(We)),
          Be = ee.instance.config.capture_dead_clicks;
        return wP(Be) ? Be : !!rP(Be) || Pe
      };
    var IF = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ee, Me, Pe) {
        this.instance = ee, this.isEnabled = Me, this.onCapture = Pe, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ee) {
        if (!ee.ok) return;
        const Me = ee.config;
        "captureDeadClicks" in Me && (this.instance.persistence && this.instance.persistence.register({
          [We]: Me.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ee) {
        var Me, Pe, Be;
        (null === (Me = QP.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.initDeadClicksAutocapture) ? ee(): null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Be = Pe.loadExternalDependency) || void 0 === Be || Be.call(Pe, this.instance, "dead-clicks-autocapture", (Me => {
          Me ? ZF.error("failed to load script", Me) : ee()
        }))
      }
      _start() {
        var ee;
        if (tM) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ee = QP.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.initDeadClicksAutocapture)) {
            const ee = rP(this.instance.config.capture_dead_clicks) ? Zf({}, this.instance.config.capture_dead_clicks) : {};
            ee.__onCapture = this.onCapture, this.onCapture && (ee.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = QP.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ee), this._lazyLoadedDeadClicksAutocapture.start(tM), ZF.info("starting...")
          }
        } else ZF.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, ZF.info("stopping..."))
      }
    };
    const DF = CN("[SegmentIntegration]");

    function bF(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Be = ee.config.segment;
      if (!Be) return Me();
      const {
        analytics: fe,
        filterProperties: Ee
      } = (ee => SP(ee.register))(Ne = Be) ? {
        analytics: Ne
      } : Ne;
      var Ne;
      ! function(ee, Me, Pe, Be) {
        const fe = Me => {
            const fe = () => Me.anonymousId() || fQ();
            ee.config.get_device_id = fe, Be && Me.id() && (ee.register({
              distinct_id: Me.id(),
              $device_id: fe()
            }), ee.persistence.set_property(uM, TM)), Pe(Be ? void 0 : Me.anonymousId() || void 0)
          },
          Ee = Me.user();
        "then" in Ee && SP(Ee.then) ? Ee.then(fe) : fe(Ee)
      }(ee, fe, (Pe => {
        fe.register(function(ee, Me) {
          let {
            filterProperties: Pe
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || DF.warn("This browser does not have Promise support, and can not use the segment integration");
          const Be = (Be, fe) => {
            if (!fe) return Be;
            const Ee = !!Me && Be.event.anonymousId === Me && !Be.event.userId;
            Ee || Be.event.userId || Be.event.anonymousId === ee.get_distinct_id() || (DF.info("No userId set, resetting PostHog"), ee.reset()), Ee || (Me = void 0), Be.event.userId && Be.event.userId !== ee.get_distinct_id() && (DF.info("UserId set, identifying with PostHog"), ee.identify(Be.event.userId));
            let Ne = ee.calculateEventProperties(fe, Be.event.properties);
            if (!AP(Pe)) {
              const ee = Be.event.properties || {},
                Me = {};
              for (const Pe of Object.keys(Ne)) RP.call(ee, Pe) || (Me[Pe] = Ne[Pe]);
              const fe = ((ee, Me) => {
                const Pe = ZP(ee) ? ee : [ee];
                let Be = Zf({}, Me);
                for (const fe of Pe) try {
                  if (Be = fe(Be), AP(Be)) return null
                } catch (ee) {
                  return DF.error("Error in Segment filterProperties:", ee), null
                }
                return Be
              })(Pe, Me);
              if (AP(fe)) return Be;
              Ne = fe
            }
            return Be.event.properties = Object.assign({}, Ne, Be.event.properties), Be
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ee => Be(ee, ee.event.event),
            page: ee => Be(ee, qM),
            identify: ee => Be(ee, pM),
            screen: ee => Be(ee, "$screen")
          }
        }(ee, Pe, {
          filterProperties: Ee
        })).then((() => {
          Me()
        }), (ee => {
          DF.error("Failed to register the Segment integration", ee), Me()
        }))
      }), Pe)
    }
    const vF = "posthog-js";

    function nF(ee) {
      let {
        organization: Me,
        projectId: Pe,
        prefix: Be,
        severityAllowList: fe = ["error"],
        sendExceptionsToPostHog: Ee = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Ne => {
        var Qe, Fe, ge, Ue, Ke;
        if ("*" !== fe && !fe.includes(Ne.level) || !ee.__loaded) return Ne;
        Ne.tags || (Ne.tags = {});
        const ke = ee.requestRouter.endpointFor("ui", `/project/${ee.config.token}/person/${ee.get_distinct_id()}`);
        Ne.tags["PostHog Person URL"] = ke, ee.sessionRecordingStarted() && (Ne.tags["PostHog Recording URL"] = ee.get_session_replay_url({
          withTimestamp: !0
        }));
        const ie = (null === (Qe = Ne.exception) || void 0 === Qe ? void 0 : Qe.values) || [],
          de = ie.map((ee => Zf(Zf({}, ee), {}, {
            stacktrace: ee.stacktrace ? Zf(Zf({}, ee.stacktrace), {}, {
              type: "raw",
              frames: (ee.stacktrace.frames || []).map((ee => Zf(Zf({}, ee), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          me = {
            $exception_message: (null === (Fe = ie[0]) || void 0 === Fe ? void 0 : Fe.value) || Ne.message,
            $exception_type: null === (ge = ie[0]) || void 0 === ge ? void 0 : ge.type,
            $exception_level: Ne.level,
            $exception_list: de,
            $sentry_event_id: Ne.event_id,
            $sentry_exception: Ne.exception,
            $sentry_exception_message: (null === (Ue = ie[0]) || void 0 === Ue ? void 0 : Ue.value) || Ne.message,
            $sentry_exception_type: null === (Ke = ie[0]) || void 0 === Ke ? void 0 : Ke.type,
            $sentry_tags: Ne.tags
          };
        var Oe;
        return Me && Pe && (me.$sentry_url = (Be || "https://sentry.io/organizations/") + Me + "/issues/?project=" + Pe + "&query=" + Ne.event_id), Ee && (null === (Oe = ee.exceptions) || void 0 === Oe || Oe.sendExceptionEvent(me)), Ne
      }
    }
    var AF = class {
        constructor(ee, Me, Pe, Be, fe, Ee) {
          this.name = vF, this.setupOnce = function(Ne) {
            Ne(nF(ee, {
              organization: Me,
              projectId: Pe,
              prefix: Be,
              severityAllowList: fe,
              sendExceptionsToPostHog: null == Ee || Ee
            }))
          }
        }
      },
      aF = class {
        constructor(ee) {
          this._onSessionIdChange = (ee, Me, Pe) => {
            Pe && (Pe.noSessionId || Pe.activityTimeout || Pe.sessionPastMaximumLength || Pe.crossTabAdoption) && (LN.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ee,
              changeReason: Pe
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
        doPageView(ee, Me) {
          var Pe;
          const Be = this._previousPageViewProperties(ee, Me);
          return this._currentPageview = {
            pathname: null !== (Pe = null == jM ? void 0 : jM.location.pathname) && void 0 !== Pe ? Pe : "",
            pageViewId: Me,
            timestamp: ee
          }, this._instance.scrollManager.resetContext(), Be
        }
        doPageLeave(ee) {
          var Me;
          return this._previousPageViewProperties(ee, null === (Me = this._currentPageview) || void 0 === Me ? void 0 : Me.pageViewId)
        }
        doEvent() {
          var ee;
          return {
            $pageview_id: null === (ee = this._currentPageview) || void 0 === ee ? void 0 : ee.pageViewId
          }
        }
        _previousPageViewProperties(ee, Me) {
          const Pe = this._currentPageview;
          if (!Pe) return {
            $pageview_id: Me
          };
          let Be = {
            $pageview_id: Me,
            $prev_pageview_id: Pe.pageViewId
          };
          const fe = this._instance.scrollManager.getContext();
          if (fe && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ee,
              lastScrollY: Me,
              maxScrollY: Pe,
              maxContentHeight: Ee,
              lastContentY: Ne,
              maxContentY: Qe
            } = fe;
            if (!(DP(ee) || DP(Me) || DP(Pe) || DP(Ee) || DP(Ne) || DP(Qe))) {
              ee = Math.ceil(ee), Me = Math.ceil(Me), Pe = Math.ceil(Pe), Ee = Math.ceil(Ee), Ne = Math.ceil(Ne), Qe = Math.ceil(Qe);
              const fe = ee > 1 ? pP(Me / ee, 0, 1, LN) : 1,
                Fe = ee > 1 ? pP(Pe / ee, 0, 1, LN) : 1,
                ge = Ee > 1 ? pP(Ne / Ee, 0, 1, LN) : 1,
                Ue = Ee > 1 ? pP(Qe / Ee, 0, 1, LN) : 1;
              Be = TN(Be, {
                $prev_pageview_last_scroll: Me,
                $prev_pageview_last_scroll_percentage: fe,
                $prev_pageview_max_scroll: Pe,
                $prev_pageview_max_scroll_percentage: Fe,
                $prev_pageview_last_content: Ne,
                $prev_pageview_last_content_percentage: ge,
                $prev_pageview_max_content: Qe,
                $prev_pageview_max_content_percentage: Ue
              })
            }
          }
          return Pe.pathname && (Be.$prev_pageview_pathname = Pe.pathname), Pe.timestamp && (Be.$prev_pageview_duration = (ee.getTime() - Pe.timestamp.getTime()) / 1e3), Be
        }
      };
    const oF = ["flags", "surveys"],
      wF = {
        [Ie]: {
          exposure: "hidden"
        },
        [ne]: {
          exposure: "hidden"
        },
        [Ae]: {
          exposure: "hidden"
        },
        [Xe]: {
          exposure: "hidden"
        },
        [oe]: {
          exposure: "hidden"
        },
        [Je]: {
          exposure: "hidden"
        },
        [le]: {
          exposure: "event"
        },
        [Ge]: {
          exposure: "hidden"
        },
        [Te]: {
          exposure: "hidden"
        },
        [Ve]: {
          exposure: "event"
        },
        [ye]: {
          exposure: "hidden"
        },
        [Le]: {
          exposure: "event"
        },
        [Ce]: {
          exposure: "event"
        },
        [We]: {
          exposure: "event"
        },
        [Ye]: {
          exposure: "hidden"
        },
        [xe]: {
          exposure: "event"
        },
        [He]: {
          exposure: "hidden"
        },
        [qe]: {
          exposure: "hidden"
        },
        [he]: {
          exposure: "hidden"
        },
        [te]: {
          exposure: "event"
        },
        [ze]: {
          exposure: "event",
          shouldSkipFromEventProperties: ee => nP(ee)
        },
        [eM]: {
          exposure: "event"
        },
        [MM]: {
          exposure: "event"
        },
        [PM]: {
          exposure: "event"
        },
        [BM]: {
          exposure: "event"
        },
        [fM]: {
          exposure: "hidden"
        },
        [ie]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Qe]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ne]: {
          exposure: "hidden"
        },
        [Fe]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ue]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ke]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ke]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ze]: {
          exposure: "hidden"
        },
        [Se]: {
          exposure: "hidden"
        },
        [me]: {
          exposure: "hidden"
        },
        [de]: {
          exposure: "hidden"
        },
        [NM]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [QM]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [FM]: {
          exposure: "event"
        },
        [gM]: {
          exposure: "hidden"
        },
        [UM]: {
          exposure: "hidden"
        },
        [KM]: {
          exposure: "hidden"
        },
        [kM]: {
          exposure: "hidden"
        },
        [iM]: {
          exposure: "hidden"
        },
        [dM]: {
          exposure: "event"
        },
        [mM]: {
          exposure: "event"
        },
        [OM]: {
          exposure: "event"
        },
        [RM]: {
          exposure: "event"
        },
        [Oe]: {
          exposure: "hidden"
        },
        [Re]: {
          exposure: "hidden"
        },
        [EM]: {
          exposure: "event"
        },
        [ge]: {
          exposure: "hidden"
        },
        [Ue]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [uM]: {
          exposure: "hidden"
        },
        [ZM]: {
          exposure: "hidden"
        },
        [SM]: {
          exposure: "hidden"
        },
        [rM]: {
          exposure: "hidden"
        },
        [IM]: {
          exposure: "hidden"
        },
        [DM]: {
          exposure: "hidden"
        },
        [bM]: {
          exposure: "hidden"
        },
        [pe]: {
          exposure: "event"
        },
        [ce]: {
          exposure: "event"
        },
        [je]: {
          exposure: "event"
        },
        [se]: {
          exposure: "event"
        },
        [AM]: {
          exposure: "event"
        },
        [aM]: {
          exposure: "event"
        },
        [oM]: {
          exposure: "hidden"
        },
        [wM]: {
          exposure: "hidden"
        },
        [JM]: {
          exposure: "hidden"
        },
        [XM]: {
          exposure: "hidden"
        },
        [lM]: {
          exposure: "hidden"
        },
        [GM]: {
          exposure: "hidden"
        },
        [VM]: {
          exposure: "hidden"
        },
        [yM]: {
          exposure: "hidden"
        },
        [LM]: {
          exposure: "hidden"
        },
        [CM]: {
          exposure: "event"
        }
      },
      JF = [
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
      XF = ee => {
        const Me = wF[ee];
        if (Me) return Me;
        for (const [Pe, Be] of JF)
          if (0 === ee.indexOf(Pe)) return Be
      };

    function lF() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Be) {
        return
      }
    }
    const GF = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Be) {
          return !1
        }
      },
      VF = (ee, Me) => ee >= Me && GF(),
      yF = (ee, Me, Pe, Be) => {
        if (0 === ee) {
          if (GF()) {
            const ee = Me + 1;
            return ee === Pe && Be(), ee
          }
          return Me
        }
        return 0
      },
      LF = (ee, Me) => {
        try {
          let Pe;
          return JSON.stringify(ee, ((ee, Me) => {
            var Be;
            return VP(Me) ? (null !== (Be = Pe) && void 0 !== Be || (Pe = new WeakMap), Pe.has(Me) || Pe.set(Me, zN(Me)), Pe.get(Me)) : "bigint" == typeof Me ? Me.toString() : Me
          }), Me)
        } catch (Me) {
          return mP(ee)
        }
      },
      CF = ee => {
        const Me = null == tM ? void 0 : tM.createElement("a");
        return DP(Me) ? null : (Me.href = ee, Me)
      },
      WF = function(ee, Me) {
        const Pe = ((ee.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Be;
        for (let fe = 0; Pe.length > fe; fe++) {
          const ee = Pe[fe].split("=");
          if (ee[0] === Me) {
            Be = ee;
            break
          }
        }
        if (!ZP(Be) || 2 > Be.length) return "";
        {
          let ee = Be[1];
          try {
            ee = decodeURIComponent(ee)
          } catch (Me) {
            LN.error("Skipping decoding for malformed query param: " + ee)
          }
          return ee.replace(/\+/g, " ")
        }
      },
      YF = function(ee, Me, Pe) {
        if (!ee || !Me || !Me.length) return ee;
        const Be = ee.split("#"),
          fe = Be[1],
          Ee = (Be[0] || "").split("?"),
          Ne = Ee[1],
          Qe = Ee[0],
          Fe = (Ne || "").split("&"),
          ge = [];
        for (let Ke = 0; Fe.length > Ke; Ke++) {
          const ee = Fe[Ke].split("=");
          ZP(ee) && (Me.includes(ee[0]) ? ge.push(ee[0] + "=" + Pe) : ge.push(Fe[Ke]))
        }
        let Ue = Qe;
        return null != Ne && (Ue += "?" + ge.join("&")), null != fe && (Ue += "#" + fe), Ue
      },
      TF = function(ee, Me) {
        const Pe = ee.match(new RegExp(Me + "=([^&]*)"));
        return Pe ? Pe[1] : null
      },
      xF = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      HF = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...xF],
      qF = "<masked>",
      zF = ["li_fat_id"];

    function pF(ee, Me, Pe) {
      if (!tM) return {};
      const Be = Me ? [...xF, ...Pe || []] : [],
        fe = cF(YF(tM.URL, Be, qF), ee),
        Ee = function() {
          const ee = {};
          return YN(zF, (function(Me) {
            const Pe = hN(Me);
            ee[Me] = Pe || null
          })), ee
        }();
      return TN(Ee, fe)
    }

    function cF(ee, Me) {
      const Pe = HF.concat(Me || []),
        Be = {};
      return YN(Pe, (function(Me) {
        const Pe = WF(ee, Me);
        Be[Me] = Pe || null
      })), Be
    }

    function jF(ee) {
      const Me = function(ee) {
          return ee ? 0 === ee.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ee.search("https?://(.*)bing.com") ? "bing" : 0 === ee.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ee.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ee),
        Pe = "yahoo" != Me ? "q" : "p",
        Be = {};
      if (!nP(Me)) {
        Be.$search_engine = Me;
        const ee = tM ? WF(tM.referrer, Pe) : "";
        ee.length && (Be.ph_keyword = ee)
      }
      return Be
    }

    function sF() {
      return navigator.language || navigator.userLanguage
    }

    function hF() {
      const ee = sF();
      return "string" == typeof ee ? ee.split("-")[0] : void 0
    }
    const tF = "$direct";

    function eg() {
      return (null == tM ? void 0 : tM.referrer) || tF
    }

    function Mg(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Be = ee ? [...xF, ...Me || []] : [],
        fe = Pe ? Uf(null == eP ? void 0 : eP.href) : null == eP ? void 0 : eP.href,
        Ee = null == fe ? void 0 : fe.substring(0, 1e3);
      return {
        r: eg().substring(0, 1e3),
        u: Ee ? YF(Ee, Be, qF) : void 0
      }
    }

    function Pg(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Pe;
      const {
        r: Be,
        u: fe
      } = ee, Ee = Me ? Uf(fe) : fe, Ne = {
        $referrer: Be,
        $referring_domain: null == Be ? void 0 : Be == tF ? tF : null === (Pe = CF(Be)) || void 0 === Pe ? void 0 : Pe.host
      };
      if (Ee) {
        Ne.$current_url = Ee;
        const ee = CF(Ee);
        Ne.$host = null == ee ? void 0 : ee.host, Ne.$pathname = null == ee ? void 0 : ee.pathname;
        const Me = cF(Ee);
        TN(Ne, Me)
      }
      if (Be) {
        const ee = jF(Be);
        TN(Ne, ee)
      }
      return Ne
    }

    function Bg() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Be) {
        return
      }
    }
    const fg = {
        flags: Ue,
        surveys: QM
      },
      Eg = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Ng = ee => `${ee}_cookie_identity_change_pending`,
      Qg = ee => {
        let Me = "",
          Pe = 0;
        for (const Be of ee) {
          const ee = encodeURIComponent(JSON.stringify(Be).slice(1, -1)).length;
          if (Pe + ee > 1e3) break;
          Me += Be, Pe += ee
        }
        return Me
      },
      Fg = "main",
      gg = [ie, Qe, Fe, ue, Ke, Ue, ke, me],
      Ug = ee => -1 !== gg.indexOf(ee),
      Kg = [oe, Je],
      kg = ee => -1 !== Kg.indexOf(ee),
      ig = (ee, Me) => {
        try {
          return JSON.stringify(ee) === JSON.stringify(Me)
        } catch (Ee) {
          return ee === Me
        }
      },
      dg = ee => {
        if (!ee) return {};
        const Me = JSON.parse(ee);
        return rP(Me) ? Me : {}
      },
      mg = (ee, Me) => {
        YN(ee, ((Pe, Be) => {
          const fe = XF(Be);
          fe && "event" !== fe.exposure || {}.hasOwnProperty.call(Me, Be) || delete ee[Be]
        }))
      };
    var Og = class {
      constructor(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ee.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ee, this._ownsSplitStorage = Pe, this.props = {}, this._campaign_params_url = void 0, this._name = (ee => {
            let Me = "";
            return ee.token && (Me = ee.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ee.persistence_name ? "ph_" + ee.persistence_name : "ph_" + Me + "_posthog"
          })(ee), this._disabled = ee.disable_persistence || !!Me, this.Jm = this._buildStorage(ee), this._splitStorage = this._resolveSplitStorage(ee), this.load(Be), this._markLoadedCrossTabFeatureFlagChangesPending(), ee.debug && LN.info("Persistence loaded", ee.persistence, Zf({}, this.props)), this.update_config(ee, ee, Me), this.save(), jM) {
          const ee = () => this.flush();
          jN(jM, "beforeunload", ee, {
            capture: !1
          }), jN(jM, "pagehide", ee, {
            capture: !1
          }), this._onStorage = ee => {
            if (this._splitStorageEligible && (!ee.storageArea || ee.storageArea === (null == jM ? void 0 : jM.localStorage)) && ee.key)
              if (ee.key !== this._name) {
                if (this._splitStorage) {
                  const Me = oF.find((Me => ee.key === this._groupEntryName(Me)));
                  Me && this._syncCrossTabFeatureFlagProperties(ee.key, Me)
                }
              } else this._syncCrossTabFeatureFlagProperties(ee.key, Fg)
          }, jN(jM, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ee) {
        Object.entries(ee).forEach((ee => {
          let [Me, Pe] = ee;
          const Be = this._pendingCrossTabFeatureFlagChanges.get(Me);
          if (!Ug(Me) || !0 === Be) return;
          if (!0 === Pe) return void this._setCrossTabFeatureFlagChangesPending(Me, !0);
          const fe = new Set(Be || []);
          Pe.forEach((ee => fe.add(ee))), fe.size && this._setCrossTabFeatureFlagChangesPending(Me, fe)
        }))
      }
      onCrossTabFeatureFlagChange(ee) {
        return this._crossTabFeatureFlagHandlers.add(ee), () => this._crossTabFeatureFlagHandlers.delete(ee)
      }
      destroy() {
        this._onStorage && jM && (jM.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ee, Me) {
        let Pe, Be, fe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Be = KQ._get(ee), nP(Be)) {
            const ee = this._slotWriteState(Me);
            return ee.storageValue = null, Me !== Fg && (ee.persisted = !1), !1
          }
          Pe = dg(Be)
        } catch (ee) {
          return !1
        }
        const Ee = Me === Fg ? Pe : KQ._parse(this._name);
        if (Ee && this._hasCrossTabFeatureFlagIdentityMismatch(Ee)) return !1;
        const Ne = this._mergeCrossTabFeatureFlagProperties(Pe, Me, fe);
        return Me === Fg && this._splitStorage && !ig(this._partitionProps().main, Pe) || this._rememberCrossTabStorageFingerprint(Pe, Me, !0, Be), Ne
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ee) {
        const Me = this.props[De],
          Pe = ee[De];
        return !DP(Me) && !DP(Pe) && Me !== Pe
      }
      _rememberCrossTabStorageFingerprint(ee, Me, Pe, Be) {
        const fe = this._slotWriteState(Me);
        fe.storageValue = Be, Me !== Fg && (fe.persisted = Pe);
        try {
          fe.fingerprint = this._entryFingerprint(ee, Me)
        } catch (ee) {
          fe.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ee, Me, Pe) {
        let Be = !1;
        return gg.forEach((Pe => {
          var fe;
          const Ee = null === (fe = XF(Pe)) || void 0 === fe ? void 0 : fe.storageGroup;
          if (Me === Fg && this._splitStorage && Ee || Me !== Fg && Ee !== Me) return;
          const Ne = Pe in ee,
            Qe = this._mergePendingCrossTabFeatureFlagChanges(Pe, Ne ? ee[Pe] : void 0),
            Fe = this._pendingCrossTabFeatureFlagChanges.has(Pe) ? Pe in this.props : Ne;
          Fe === Pe in this.props && ig(Qe, this.props[Pe]) || (Fe ? this._setProp(Pe, Qe, !1) : this._deleteProp(Pe, !1), Be = !0)
        })), Be && Pe && this._crossTabFeatureFlagHandlers.forEach((ee => ee())), Be
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ee = KQ._get(this._name),
            Me = this._slotWriteState(Fg);
          let Pe, Be = !1,
            fe = !1;
          if (ee !== Me.storageValue)
            if (nP(ee)) Me.storageValue = null;
            else {
              if (Pe = dg(ee), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Pe), this._crossTabFeatureFlagIdentityMismatch) return !1;
              fe = this._mergeCrossTabFeatureFlagProperties(Pe, Fg, !1), !this._splitStorage || ig(this._partitionProps().main, Pe) ? this._rememberCrossTabStorageFingerprint(Pe, Fg, !0, ee) : Me.storageValue = ee, Be = !0
            } return this._splitStorage && oF.forEach((ee => {
            const Me = KQ._get(this._groupEntryName(ee)),
              Ee = this._slotWriteState(ee),
              Ne = Pe || {},
              Qe = Be && gg.some((Me => {
                var Pe;
                return (null === (Pe = XF(Me)) || void 0 === Pe ? void 0 : Pe.storageGroup) === ee && Me in Ne
              }));
            if (Me === Ee.storageValue && !Qe) return;
            if (nP(Me)) return Ee.storageValue = null, Ee.persisted = !1, void(Qe && (fe = this._mergeCrossTabFeatureFlagProperties(Ne, ee, !1) || fe));
            const Fe = dg(Me);
            fe = this._mergeCrossTabFeatureFlagProperties(Fe, ee, !1) || fe, this._rememberCrossTabStorageFingerprint(Fe, ee, !0, Me)
          })), fe
        } catch (Be) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ee, Me) {
        this._pendingCrossTabFeatureFlagChanges.set(ee, Me);
        const Pe = XF(ee);
        (null == Pe ? void 0 : Pe.volatile) || (this._slotWriteState((this._splitStorage ? null == Pe ? void 0 : Pe.storageGroup : void 0) || Fg).fingerprint = void 0, this._markGroupDirty(ee))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        gg.forEach((ee => this._pendingCrossTabFeatureFlagChanges.set(ee, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ee = KQ._get(this._name),
            Me = dg(ee);
          this._slotWriteState(Fg).storageValue = ee, gg.forEach((ee => {
            var Pe;
            const Be = this._splitStorage ? null === (Pe = XF(ee)) || void 0 === Pe ? void 0 : Pe.storageGroup : void 0,
              fe = Be ? KQ._get(this._groupEntryName(Be)) : null;
            if (Be) {
              const ee = this._slotWriteState(Be);
              ee.storageValue = fe, ee.persisted = !nP(fe)
            }
            const Ee = Be && !nP(fe) ? dg(fe) : Me;
            ee in this.props ? this._markPendingCrossTabFeatureFlagChanges(ee, Ee[ee], this.props[ee]) : ee in Ee && this._setCrossTabFeatureFlagChangesPending(ee, !0)
          }))
        } catch (Be) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ee, Me) {
        const Pe = this._pendingCrossTabFeatureFlagChanges.get(ee);
        if (!Pe) return Me;
        if (!0 === Pe) return this.props[ee];
        if ("$active_feature_flags" === ee) {
          const Be = new Set(ZP(Me) ? Me : []),
            fe = new Set(ZP(this.props[ee]) ? this.props[ee] : []);
          return Pe.forEach((ee => fe.has(ee) ? Be.add(ee) : Be.delete(ee))), Array.from(Be)
        }
        const Be = rP(Me) ? Zf({}, Me) : {},
          fe = rP(this.props[ee]) ? this.props[ee] : {};
        return Pe.forEach((ee => {
          ee in fe ? Be[ee] = fe[ee] : delete Be[ee]
        })), Be
      }
      _markPendingCrossTabFeatureFlagChanges(ee, Me, Pe) {
        if (!Ug(ee)) return;
        const Be = this._pendingCrossTabFeatureFlagChanges.get(ee);
        if (!0 === Be) return;
        let fe = Me;
        if (this._splitStorageEligible) try {
          var Ee;
          const Me = this._splitStorage ? null === (Ee = XF(ee)) || void 0 === Ee ? void 0 : Ee.storageGroup : void 0,
            Pe = Me ? this._groupEntryName(Me) : this._name;
          fe = dg(KQ._get(Pe))[ee]
        } catch (ee) {}
        const Ne = new Set(Be || []);
        if ("$active_feature_flags" === ee) {
          if (!DP(Me) && !ZP(Me) || !DP(fe) && !ZP(fe) || !ZP(Pe)) return void this._setCrossTabFeatureFlagChangesPending(ee, !0);
          const Be = new Set(Me || []),
            Ee = new Set(fe || []),
            Qe = new Set(Pe);
          new Set([...Be, ...Qe]).forEach((ee => {
            Be.has(ee) !== Qe.has(ee) && Ne.add(ee)
          })), Ne.forEach((ee => {
            Ee.has(ee) === Qe.has(ee) && Ne.delete(ee)
          }))
        } else {
          if (!rP(Pe)) return void(ig(fe, Pe) ? this._pendingCrossTabFeatureFlagChanges.delete(ee) : this._setCrossTabFeatureFlagChangesPending(ee, !0));
          {
            if (!DP(Me) && !rP(Me) || DP(Me) && IP(Pe) && DP(fe)) return void this._setCrossTabFeatureFlagChangesPending(ee, !0);
            const Be = rP(Me) ? Me : {},
              Ee = rP(fe) ? fe : {};
            new Set([...Object.keys(Be), ...Object.keys(Pe)]).forEach((ee => {
              ee in Be == ee in Pe && ig(Be[ee], Pe[ee]) || Ne.add(ee)
            })), Ne.forEach((ee => {
              ee in Ee == ee in Pe && ig(Ee[ee], Pe[ee]) && Ne.delete(ee)
            }))
          }
        }
        Ne.size ? this._setCrossTabFeatureFlagChangesPending(ee, Ne) : this._pendingCrossTabFeatureFlagChanges.delete(ee)
      }
      _saveDebounceMs() {
        var ee;
        const Me = null === (ee = this._config) || void 0 === ee ? void 0 : ee.persistence_save_debounce_ms;
        return aP(Me) && Me > 0 ? Me : 0
      }
      _rememberCurrentCookieProperties(ee) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ee) try {
            const Me = RQ(ee, this._config.cookie_persisted_properties || []),
              Pe = ZQ(Me, this._config.cookie_persisted_properties || []),
              Be = JSON.stringify(Me) + "|" + JSON.stringify(Pe),
              fe = gQ._get(this._name) || void 0;
            fe && rQ(this._name, fe) === Be && (this._lastSeenCookiePropertiesFingerprint = Be, this._lastSeenMainCookieValue = fe)
          } catch (ee) {} else try {
            const ee = gQ._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ee ? rQ(this._name, ee) : void 0, this._lastSeenMainCookieValue = ee
          } catch (ee) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ee) {
        let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Pe || this._cookieSyncSuppressed || !ee.cookieWinsOnConflict || "localstorage+cookie" !== ee.persistence.toLowerCase()) return !1;
        try {
          Me = gQ._get(this._name) || void 0
        } catch (ee) {}
        if (!Me || Me === this._lastSeenMainCookieValue) return !1;
        const Be = rQ(this._name, Me);
        let fe;
        try {
          fe = OQ(JSON.parse(Me))
        } catch (ee) {
          return !1
        }
        if ((gQ._get(this._name) || void 0) !== Me) return !1;
        this._lastSeenCookiePropertiesFingerprint = Be, this._lastSeenMainCookieValue = Me;
        const Ee = SQ(this._name, Me),
          Ne = [...iQ, ...Ee.properties],
          ke = {};
        if (Object.keys(fe).forEach((ee => {
            const Me = fe[ee];
            (DP(Me) || nP(Me) || "" === Me || "$user_state" === ee && "anonymous" !== Me && "identified" !== Me) && (ke[ee] = !0, delete fe[ee])
          })), IP(fe)) return !1;
        const Re = "distinct_id" in fe || "anonymous" === fe.$user_state || "identified" === fe.$user_state,
          Ze = this.props,
          Se = Ze[De],
          re = Ze[uM],
          Ie = TN({}, Ze);
        [...iQ, ...ee.cookie_persisted_properties || []].forEach((ee => {
          if (-1 !== Ne.indexOf(ee) && !(ee in fe) && !ke[ee] && (Re || "distinct_id" !== ee && "$user_state" !== ee)) {
            const Me = Ie[ee];
            (Ee.isValid || -1 === iQ.indexOf(ee) || !1 !== Me && 0 !== Me) && delete Ie[ee]
          }
        })), this.props = TN(Ie, fe), gg.forEach((ee => {
          const Me = ee in this.props;
          ee in Ze === Me && ig(Ze[ee], this.props[ee]) || (Me ? this._markPendingCrossTabFeatureFlagChanges(ee, Ze[ee], this.props[ee]) : this._setCrossTabFeatureFlagChangesPending(ee, !0))
        })), !Re || "$user_state" in fe || "$user_state" in this.props || this._setProp(uM, YM);
        const be = this.props[De],
          ve = this.props[uM];
        return !Re || be === Se && ve === re || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, vQ._set(Ng(this._name), !0), this._deleteProp(me), this._deleteProp(Qe), this._deleteProp(ie), this._deleteProp(Fe), this._deleteProp(ue), this._deleteProp(Ke), this._deleteProp(Ue), this._deleteProp(ge), this._deleteProp(Oe), "anonymous" !== ve || "identified" !== re && "anonymous" !== fe.$user_state && (DP(Se) || be === Se) || (mg(this.props, fe), this._deleteProp(de)), "identified" === ve ? this.props.$user_id = be : delete this.props.$user_id, this._deleteProp(ne)), !0
      }
      consumeCookieIdentityChange() {
        const ee = Ng(this._name),
          Me = this._cookieIdentityChangePending || !!vQ._get(ee);
        return this._cookieIdentityChangePending = !1, Me && vQ._remove(ee), Me
      }
      _beginCookieSyncSuppression() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ee || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (DP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Fg], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ee ? this._publishSuppressedCookieSnapshot() : DP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ee) {
        -1 === Eg.indexOf(ee.persistence.toLowerCase()) && (LN.critical("Unknown persistence type " + ee.persistence + "; falling back to localStorage+cookie"), ee.persistence = "localStorage+cookie");
        const Me = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Be = [...iQ, ...ee];
          return Zf(Zf({}, KQ), {}, {
            _parse(ee) {
              try {
                let Ee, Ne = {};
                try {
                  Ee = gQ._get(ee) || void 0, Ne = Ee ? OQ(JSON.parse(Ee)) : {}
                } catch (ee) {}
                const Qe = JSON.parse(KQ._get(ee) || "{}");
                let Fe;
                if (Me) {
                  const Me = SQ(ee, Ee),
                    Pe = [...iQ, ...Me.properties],
                    ge = {};
                  Object.keys(Ne).forEach((ee => {
                    const Me = Ne[ee];
                    nP(Me) || "" === Me || "$user_state" === ee && "anonymous" !== Me && "identified" !== Me || (ge[ee] = Me)
                  }));
                  const Ue = "distinct_id" in ge || "anonymous" === ge.$user_state || "identified" === ge.$user_state;
                  if (Object.keys(ge).length > 0) {
                    var fe;
                    const ee = Qe[De],
                      Ee = null !== (fe = Qe.$user_state) && void 0 !== fe ? fe : YM;
                    Be.forEach((ee => {
                      if (-1 !== Pe.indexOf(ee) && !(ee in Ne) && (Ue || "distinct_id" !== ee && "$user_state" !== ee)) {
                        const Pe = Qe[ee];
                        (Me.isValid || -1 === iQ.indexOf(ee) || !1 !== Pe && 0 !== Pe) && delete Qe[ee]
                      }
                    })), !Ue || "$user_state" in Ne || "$user_state" in Qe || (Qe[uM] = YM), !Ue || ("distinct_id" in ge ? ge[De] : Qe[De]) === ee && ("$user_state" in ge ? ge[uM] : Qe[uM]) === Ee || (kQ.forEach((ee => delete Qe[ee])), "identified" === ge.$user_state && "distinct_id" in ge ? Qe.$user_id = ge[De] : delete Qe.$user_id, "identified" !== ge.$user_state && (delete Qe[EM], delete Qe[de]), delete Qe.__alias)
                  }
                  Fe = TN(Qe, ge)
                } else Fe = TN(Ne, Qe);
                return Pe() || KQ._set(ee, Fe), Fe
              } catch (ee) {}
              return null
            },
            _set(Pe, Be, fe, Ee, Ne, Qe) {
              const Fe = KQ._set(Pe, Be, void 0, void 0, Qe);
              try {
                const ge = RQ(Be, ee);
                if (Object.keys(ge).length) {
                  if (Me) {
                    const Me = dQ(Pe),
                      Ue = ZQ(ge, ee);
                    if (gQ._set(Me, Ue, fe, Ee, Ne, Qe), gQ._get(Me) !== JSON.stringify(Ue)) {
                      gQ._remove(Me, Ee);
                      const ee = RQ(Be);
                      return gQ._set(Pe, ee, fe, Ee, Ne, Qe), Fe
                    }
                  }
                  gQ._set(Pe, ge, fe, Ee, Ne, Qe)
                }
              } catch (ee) {
                KQ._error(ee)
              }
              return Fe
            },
            _remove(ee, Me) {
              try {
                null == jM || jM.localStorage.removeItem(ee), gQ._remove(ee, Me), gQ._remove(dQ(ee), Me)
              } catch (ee) {
                KQ._error(ee)
              }
            }
          })
        }(ee.cookie_persisted_properties || [], ee.cookieWinsOnConflict, (() => !!this._disabled));
        let Pe, Be = !1,
          fe = !1;
        const Ee = ee.persistence.toLowerCase();
        return "localstorage" === Ee && KQ._is_supported() ? (Pe = KQ, fe = !0) : "localstorage+cookie" === Ee && Me._is_supported() ? (Pe = Me, fe = !0, Be = !0) : "sessionstorage" === Ee && vQ._is_supported() ? Pe = vQ : "memory" === Ee ? Pe = DQ : "cookie" === Ee && gQ._is_supported() ? (Pe = gQ, Be = !0) : Me._is_supported() ? (Pe = Me, fe = !0, Be = !0) : gQ._is_supported() ? (Pe = gQ, Be = !0) : Pe = DQ, this._splitStorageEligible = fe, this._storesIdentityInCookie = Be, Pe
      }
      _groupEntryName(ee) {
        return `${this._name}__${ee}`
      }
      _resolveSplitStorage(ee) {
        return this._splitStorageEligible && !!ee.split_storage
      }
      properties() {
        const ee = {};
        return YN(this.props, ((Me, Pe) => {
          const Be = XF(Pe);
          if (!Be || "event" === Be.exposure) {
            var fe;
            if (null == Be || null === (fe = Be.shouldSkipFromEventProperties) || void 0 === fe ? void 0 : fe.call(Be, Me)) return;
            ee[Pe] = Me
          }
        })), ee
      }
      load() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ee) return;
        const Me = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Pe = Me ? KQ._parse(this._name) : null;
        let Be = {};
        if (Me) try {
          Be = OQ(gQ._parse(this._name)), YN(Be, ((ee, Me) => {
            (DP(ee) || nP(ee) || "" === ee) && delete Be[Me]
          }))
        } catch (ee) {}
        const fe = this.Jm._parse(this._name);
        if (fe && (this.props = TN({}, fe)), this._splitStorage && this._loadGroupEntries(), Me && fe) {
          var Ee, Ne;
          const ee = null == Pe ? void 0 : Pe[De],
            Me = null !== (Ee = null == Pe ? void 0 : Pe.$user_state) && void 0 !== Ee ? Ee : YM,
            Qe = fe[De],
            Fe = null !== (Ne = fe.$user_state) && void 0 !== Ne ? Ne : YM;
          if (Qe !== ee || Fe !== Me) {
            this._cookieIdentityChangePending = !0, this._disabled || vQ._set(Ng(this._name), !0);
            const Pe = TN({}, this.props);
            kQ.forEach((ee => delete Pe[ee])), "anonymous" !== Fe || "identified" !== Me && "anonymous" !== Be.$user_state && (DP(ee) || Qe === ee) || (mg(Pe, Be), delete Pe[de]), this.props = Pe;
            const fe = new Set;
            kQ.forEach((ee => {
              var Me;
              const Pe = null === (Me = XF(ee)) || void 0 === Me ? void 0 : Me.storageGroup;
              Pe && fe.add(Pe)
            })), fe.forEach((ee => {
              if (this._disabled) return;
              const Me = {};
              YN(this.props, ((Pe, Be) => {
                var fe;
                (null === (fe = XF(Be)) || void 0 === fe ? void 0 : fe.storageGroup) === ee && (Me[Be] = Pe)
              })), IP(Me) ? (KQ._remove(this._groupEntryName(ee)), this._slotState[ee] = {}) : KQ._set(this._groupEntryName(ee), Me) && (this._slotState[ee] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Me, ee)
              })
            }))
          }
        }
        vQ._get(Ng(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ee of oF) {
          const Me = KQ._parse(this._groupEntryName(ee));
          if (Me && !IP(Me)) {
            const Pe = this._slotWriteState(ee);
            Pe.persisted = !0, this._mainCarriesGroupKey(ee) || (Pe.fingerprint = this._entryFingerprint(Me, ee)), this._groupEntryIsStale(ee, Me) || TN(this.props, Me)
          }
        }
      }
      _mainCarriesGroupKey(ee) {
        return Object.keys(this.props).some((Me => {
          var Pe;
          return (null === (Pe = XF(Me)) || void 0 === Pe ? void 0 : Pe.storageGroup) === ee
        }))
      }
      _groupEntryIsStale(ee, Me) {
        const Pe = fg[ee];
        if (!Pe) return !1;
        const Be = Me[Pe],
          fe = this.props[Pe];
        return aP(Be) && aP(fe) && fe > Be
      }
      refreshKey(ee) {
        var Me;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ee)) return;
        const Pe = this._splitStorage ? null === (Me = XF(ee)) || void 0 === Me ? void 0 : Me.storageGroup : void 0,
          Be = Pe ? KQ._parse(this._groupEntryName(Pe)) : this.Jm._parse(this._name);
        if (Be && ee in Be) this._setProp(ee, Be[ee], !1);
        else {
          if (Pe) {
            const Me = this.Jm._parse(this._name);
            if (Me && ee in Me) return void this._setProp(ee, Me[ee], !1)
          }
          this._deleteProp(ee, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ee = this._saveDebounceMs();
        ee > 0 ? DP(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ee)) : this._writeNow()
      }
      flush() {
        DP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ee) return;
        ee || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Kg.forEach((ee => this.refreshKey(ee))));
        const Me = !ee && !this._storageMigrationInProgress;
        Me || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Pe = !!Me && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && LN.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Pe && this._crossTabFeatureFlagHandlers.forEach((ee => ee())));
        const Be = this._writeEntry(this.Jm, this._name, this.props, Fg);
        "written" === Be && this._rememberCurrentCookieProperties(this.props), "failed" !== Be && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Pe && this._crossTabFeatureFlagHandlers.forEach((ee => ee()))
      }
      _writeNowSplit() {
        const {
          main: ee,
          groups: Me
        } = this._partitionProps(), Pe = this._writeEntry(this.Jm, this._name, ee, Fg);
        "written" === Pe && this._rememberCurrentCookieProperties(ee), "failed" !== Pe && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), gg.forEach((ee => {
          var Me;
          (null === (Me = XF(ee)) || void 0 === Me ? void 0 : Me.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ee)
        })));
        for (const fe of oF) {
          var Be;
          const ee = Me[fe];
          if (IP(ee) && !(null === (Be = this._slotState[fe]) || void 0 === Be ? void 0 : Be.persisted)) {
            gg.forEach((ee => {
              var Me;
              (null === (Me = XF(ee)) || void 0 === Me ? void 0 : Me.storageGroup) === fe && this._pendingCrossTabFeatureFlagChanges.delete(ee)
            }));
            continue
          }
          const Pe = this._writeEntry(KQ, this._groupEntryName(fe), ee, fe);
          "failed" !== Pe && gg.forEach((ee => {
            const Me = XF(ee);
            (null == Me ? void 0 : Me.storageGroup) !== fe || "written" !== Pe && Me.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ee)
          }))
        }
      }
      _partitionProps() {
        const ee = {},
          Me = {
            flags: {},
            surveys: {}
          };
        return YN(this.props, ((Pe, Be) => {
          var fe;
          const Ee = null === (fe = XF(Be)) || void 0 === fe ? void 0 : fe.storageGroup;
          Ee ? Me[Ee][Be] = Pe : ee[Be] = Pe
        })), {
          main: ee,
          groups: Me
        }
      }
      _entryFingerprint(ee, Me) {
        if (Me === Fg) return JSON.stringify(ee) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Pe = {};
        return YN(ee, ((ee, Me) => {
          var Be;
          Pe[Me] = (null === (Be = XF(Me)) || void 0 === Be ? void 0 : Be.volatile) ? "__volatile__" : ee
        })), JSON.stringify(Pe)
      }
      _writeEntry(ee, Me, Pe, Be) {
        const fe = this._slotWriteState(Be);
        if (Be !== Fg && !fe.hd && !DP(fe.fingerprint)) return "skipped";
        let Ee;
        try {
          if (Ee = this._entryFingerprint(Pe, Be), Ee === fe.fingerprint) return fe.hd = !1, "skipped"
        } catch (ee) {
          Ee = void 0
        }
        return ee._set(Me, Pe, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (fe.hd = !1, Be !== Fg && (fe.persisted = !0), DP(Ee) || (fe.fingerprint = Ee), this._splitStorageEligible && (fe.storageValue = KQ._get(Me)), "written") : (this._config.debug && LN.warn(`failed to persist storage entry "${Me}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ee = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), DP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Jm._remove(this._name, !1), this.Jm._remove(this._name, !0), !ee && this._ownsSplitStorage)
          for (const Me of oF) KQ._remove(this._groupEntryName(Me));
        ee ? delete this._slotState[Fg] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ee, Me, Pe) {
        if (rP(ee)) {
          this.syncCookieProperties(), DP(Me) && (Me = "None"), this._expire_days = DP(Pe) ? this._default_expiry : Pe;
          let Be = !1;
          if (YN(ee, ((ee, Pe) => {
              this.props.hasOwnProperty(Pe) && this.props[Pe] !== Me || (this._setProp(Pe, ee), Be = !0)
            })), Be) return this.save(), !0
        }
        return !1
      }
      register(ee, Me) {
        if (rP(ee)) {
          this.syncCookieProperties(), this._expire_days = DP(Me) ? this._default_expiry : Me;
          let Pe = !1;
          if (YN(ee, ((Me, Be) => {
              ee.hasOwnProperty(Be) && (this.props[Be] !== Me || rP(Me) || ZP(Me)) && (this._setProp(Be, Me), Pe = !0)
            })), Pe) return this.save(), !0
        }
        return !1
      }
      unregister(ee) {
        this.syncCookieProperties();
        const Me = "string" == typeof ee ? [ee] : ee;
        let Pe = !1;
        for (const Be of Me) Be in this.props && (this._deleteProp(Be), Pe = !0);
        Pe && this.save()
      }
      update_campaign_params() {
        const ee = null == tM ? void 0 : tM.URL;
        if (ee === this._campaign_params_url) return;
        const Me = pF(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Pe = !IP(qN(Me));
        return Pe && this.register(Me), this._campaign_params_url = ee, Pe ? Me : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ee = null == tM ? void 0 : tM.referrer;
          return ee ? jF(ee) : {}
        }())
      }
      update_referrer_info() {
        var ee;
        this.register_once({
          $referrer: eg(),
          $referring_domain: (null == tM ? void 0 : tM.referrer) && (null === (ee = CF(tM.referrer)) || void 0 === ee ? void 0 : ee.host) || tF
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ee = Mg(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [DM]: this._storesIdentityInCookie ? {
            r: Qg(ee.r),
            u: ee.u ? Qg(ee.u) : void 0
          } : ee
        }, void 0)
      }
      get_initial_props() {
        const ee = {};
        YN([IM, rM], (Me => {
          const Pe = this.props[Me];
          Pe && YN(Pe, (function(Me, Pe) {
            ee["$initial_" + dP(Pe)] = Me
          }))
        }));
        const Me = this.props[DM];
        if (Me) {
          const Pe = function(ee) {
            const Me = Pg(ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Pe = {};
            return YN(Me, (function(ee, Me) {
              Pe[`$initial_${dP(Me)}`] = ee
            })), Pe
          }(Me, this._config.disable_capture_url_hashes);
          TN(ee, Pe)
        }
        return ee
      }
      safe_merge(ee) {
        return YN(this.props, (function(Me, Pe) {
          Pe in ee || (ee[Pe] = Me)
        })), ee
      }
      update_config(ee, Me, Pe) {
        const Be = ee.persistence !== Me.persistence,
          fe = !((ee, Me) => {
            if (ee.length !== Me.length) return !1;
            const Pe = [...ee].sort(),
              Be = [...Me].sort();
            return Pe.every(((ee, Me) => ee === Be[Me]))
          })(ee.cookie_persisted_properties || [], Me.cookie_persisted_properties || []),
          Ee = Be || fe,
          Ne = ee.cookieWinsOnConflict !== Me.cookieWinsOnConflict,
          Qe = ee.disable_persistence || !!Pe,
          Fe = !!this._disabled && !Qe;
        Qe || this._syncCookieProperties(Me, Fe), this._config = ee, !Qe && (Be || fe || Ne) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Zf(Zf({}, ee), {}, {
          cookie_persisted_properties: Me.cookie_persisted_properties
        }), Fe));
        const ge = Ee || Ne ? this._buildStorage(ee) : this.Jm;
        this._truncateExistingPersonInfoForCookie();
        const Ue = this._resolveSplitStorage(ee),
          Ke = Ee || Ue !== this._splitStorage,
          ke = !Qe && (Ke || ee.cross_subdomain_cookie !== this._cross_subdomain || ee.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Fe);
        this._storageMigrationInProgress = Ke;
        try {
          if (this._default_expiry = this._expire_days = ee.cookie_expiration, this.set_disabled(Qe), this.set_cross_subdomain(ee.cross_subdomain_cookie), this.set_secure(ee.secure_cookie), Ke) {
            const ee = this.props;
            this.clear(), this.Jm = ge, this._splitStorage = Ue, this.props = ee, this.save()
          } else Ne && (this.Jm = ge, Qe || (delete this._slotState[Fg], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, ke && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ee = this.props[DM];
        if (!this._storesIdentityInCookie || !rP(ee) || "string" != typeof ee.r) return;
        const Me = Qg(ee.r),
          Pe = "string" == typeof ee.u ? Qg(ee.u) : ee.u;
        Me === ee.r && Pe === ee.u || this._setProp(DM, Zf(Zf({}, ee), {}, {
          r: Me,
          u: Pe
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
      set_event_timer(ee, Me) {
        const Pe = this.props.__timers || {};
        Pe[ee] = Me, this._setProp(Xe, Pe), this.save()
      }
      remove_event_timer(ee) {
        const Me = this.props.__timers || {},
          Pe = Me[ee];
        return DP(Pe) || (delete Me[ee], this._setProp(Xe, Me), this.save()), Pe
      }
      get_property(ee) {
        return this.props[ee]
      }
      set_property(ee, Me) {
        this._setProp(ee, Me), this.save()
      }
      _setProp(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Be;
        const fe = this.props[ee];
        this.props[ee] = Me, Pe && ("distinct_id" !== ee && "$user_state" !== ee || fe === Me || (this._localIdentityChangePending = !0), kg(ee) && !ig(fe, Me) && this._metaIdentifierChangePending.add(ee), this._markPendingCrossTabFeatureFlagChanges(ee, fe, Me), (null === (Be = XF(ee)) || void 0 === Be ? void 0 : Be.volatile) || this._markGroupDirty(ee))
      }
      _deleteProp(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ee], Me && (Ug(ee) && this._setCrossTabFeatureFlagChangesPending(ee, !0), kg(ee) && this._metaIdentifierChangePending.add(ee), this._markGroupDirty(ee))
      }
      _markGroupDirty(ee) {
        var Me;
        const Pe = null === (Me = XF(ee)) || void 0 === Me ? void 0 : Me.storageGroup;
        Pe && (this._slotWriteState(Pe).hd = !0)
      }
      _slotWriteState(ee) {
        return this._slotState[ee] || (this._slotState[ee] = {})
      }
    };
    const Rg = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      ug = "events",
      Zg = "cancelEvents",
      Sg = "popover",
      rg = "api",
      Ig = "widget",
      Dg = "survey shown",
      bg = "survey dismissed",
      vg = "survey sent",
      ng = "$survey_id",
      Ag = "$survey_iteration",
      ag = "$survey_last_seen_date",
      og = "popover",
      wg = "inline";

    function Jg(ee) {
      let Me = !0;
      return {
        dispose() {
          if (Me) {
            Me = !1;
            const Pe = ee();
            Pe && SP(Pe.then) && Pe.then(void 0, (() => {}))
          }
        }
      }
    }
    const Xg = "product tour shown",
      lg = "$product_tour_last_seen_date",
      Gg = "$product_tour_type",
      Vg = CN("[RateLimiter]");
    var yg = class {
      constructor(ee) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ee => {
          const Me = ee.text;
          if (Me && Me.length) try {
            (JSON.parse(Me).quota_limited || []).forEach((ee => {
              Vg.info(`${ee||"events"} is quota limited.`), this.serverLimits[ee] = (new Date).getTime() + 6e4
            }))
          } catch (ee) {
            return void Vg.warn(`could not rate limit - continuing. Error: "${null==ee?void 0:ee.message}"`, {
              text: Me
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
        var Me, Pe, Be;
        const {
          captureEventsBurstLimit: fe,
          captureEventsPerSecond: Ee
        } = this, Ne = (new Date).getTime(), Qe = null !== (Me = null === (Pe = this.instance.persistence) || void 0 === Pe ? void 0 : Pe.get_property("$capture_rate_limit")) && void 0 !== Me ? Me : {
          tokens: fe,
          last: Ne
        };
        Qe.tokens += (Ne - Qe.last) / 1e3 * Ee, Qe.last = Ne, Qe.tokens > fe && (Qe.tokens = fe);
        const Fe = 1 > Qe.tokens;
        if (Fe || ee || (Qe.tokens = Math.max(0, Qe.tokens - 1)), Fe && !ee) {
          const ee = (aP(Qe.dropped) ? Qe.dropped : 0) + 1;
          Qe.dropped = ee, !this.lastEventRateLimited && this._captureWarning(ee) && (Qe.dropped = 0)
        }
        return this.lastEventRateLimited = Fe, null === (Be = this.instance.persistence) || void 0 === Be || Be.set_property("$capture_rate_limit", Qe), {
          isRateLimited: Fe,
          remainingTokens: Qe.tokens
        }
      }
      _isPropertyAllowed(ee) {
        const Me = this.instance.config.property_denylist;
        return !ZP(Me) || !Me.includes(ee)
      }
      _triggeringPage() {
        var ee;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == eP ? void 0 : eP.pathname)) return `${null!==(ee=eP.origin)&&void 0!==ee?ee:""}${eP.pathname}`
      }
      _captureWarning(ee) {
        var Me, Pe;
        const {
          captureEventsBurstLimit: Be,
          captureEventsPerSecond: fe
        } = this, Ee = this._triggeringPage(), Ne = this._isPropertyAllowed("$session_id") ? null === (Me = (Pe = this.instance).get_session_id) || void 0 === Me ? void 0 : Me.call(Pe) : void 0, Qe = [`${ee} event(s) dropped since the last warning`, Ee ? `triggered on ${Ee}` : void 0, Ne ? `session ${Ne}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Qe}. Config is set to ${fe} events per second and ${Be} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ee) {
        const Me = this.serverLimits[ee || "events"] || !1;
        return !1 !== Me && (new Date).getTime() < Me
      }
    };
    const Lg = CN("[RemoteConfig]");
    var Cg = class {
      constructor(ee) {
        this._instance = ee
      }
      get remoteConfig() {
        var ee;
        return null === (ee = QP._POSTHOG_REMOTE_CONFIG) || void 0 === ee || null === (ee = ee[this._instance.config.token]) || void 0 === ee ? void 0 : ee.config
      }
      _loadRemoteConfigJs(ee) {
        var Me, Pe, Be;
        (null === (Me = QP.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.loadExternalDependency) ? null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Be = Pe.loadExternalDependency) || void 0 === Be || Be.call(Pe, this._instance, "remote-config", (() => ee(this.remoteConfig))): ee()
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
          if (this.remoteConfig) return Lg.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Lg.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ee => {
            if (!ee) return Lg.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ee => {
              this._onRemoteConfig(ee.json, ee)
            }));
            this._onRemoteConfig(ee)
          }))
        } catch (Be) {
          Lg.error("Error loading remote config", Be), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ee, Me) {
        !ee && Me && (0 === Me.statusCode ? Me.error || Lg.warn("Failed to fetch remote config from PostHog.") : Lg.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ee ? {
            ok: !0,
            config: ee
          } : {
            ok: !1
          })
        } catch (ee) {
          Lg.error("Error applying remote config", ee)
        }
        if (!1 !== (null == ee ? void 0 : ee.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Pe;
          null === (Pe = this._instance.featureFlags) || void 0 === Pe || Pe.ensureFlagsLoaded()
        } catch (ee) {
          Lg.error("Error loading feature flags", ee)
        }
      }
    };
    var Wg = Uint8Array,
      Yg = Uint16Array,
      Tg = Uint32Array,
      xg = new Wg([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Hg = new Wg([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      qg = new Wg([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      zg = function(ee, Me) {
        for (var Pe = new Yg(31), Be = 0; 31 > Be; ++Be) Pe[Be] = Me += 1 << ee[Be - 1];
        var fe = new Tg(Pe[30]);
        for (Be = 1; 30 > Be; ++Be)
          for (var Ee = Pe[Be]; Pe[Be + 1] > Ee; ++Ee) fe[Ee] = Ee - Pe[Be] << 5 | Be;
        return [Pe, fe]
      },
      pg = zg(xg, 2),
      cg = pg[1];
    pg[0][28] = 258, cg[258] = 28;
    for (var jg = zg(Hg, 0)[1], sg = new Yg(32768), hg = 0; 32768 > hg; ++hg) {
      var tg = (43690 & hg) >>> 1 | (21845 & hg) << 1;
      sg[hg] = ((65280 & (tg = (61680 & (tg = (52428 & tg) >>> 2 | (13107 & tg) << 2)) >>> 4 | (3855 & tg) << 4)) >>> 8 | (255 & tg) << 8) >>> 1
    }
    var eU = function(ee, Me, Pe) {
        for (var Be = ee.length, fe = 0, Ee = new Yg(Me); Be > fe; ++fe) ++Ee[ee[fe] - 1];
        var Ne, Qe = new Yg(Me);
        for (fe = 0; Me > fe; ++fe) Qe[fe] = Qe[fe - 1] + Ee[fe - 1] << 1;
        if (Pe) {
          Ne = new Yg(1 << Me);
          var Fe = 15 - Me;
          for (fe = 0; Be > fe; ++fe)
            if (ee[fe])
              for (var ge = fe << 4 | ee[fe], Ue = Me - ee[fe], Ke = Qe[ee[fe] - 1]++ << Ue, ke = Ke | (1 << Ue) - 1; ke >= Ke; ++Ke) Ne[sg[Ke] >>> Fe] = ge
        } else
          for (Ne = new Yg(Be), fe = 0; Be > fe; ++fe) Ne[fe] = sg[Qe[ee[fe] - 1]++] >>> 15 - ee[fe];
        return Ne
      },
      MU = new Wg(288);
    for (hg = 0; 144 > hg; ++hg) MU[hg] = 8;
    for (hg = 144; 256 > hg; ++hg) MU[hg] = 9;
    for (hg = 256; 280 > hg; ++hg) MU[hg] = 7;
    for (hg = 280; 288 > hg; ++hg) MU[hg] = 8;
    var PU = new Wg(32);
    for (hg = 0; 32 > hg; ++hg) PU[hg] = 5;
    var BU = eU(MU, 9, 0),
      fU = eU(PU, 5, 0),
      EU = function(ee) {
        return (ee / 8 | 0) + (7 & ee && 1)
      },
      NU = function(ee, Me, Pe) {
        (null == Me || 0 > Me) && (Me = 0), (null == Pe || Pe > ee.length) && (Pe = ee.length);
        var Be = new(ee instanceof Yg ? Yg : ee instanceof Tg ? Tg : Wg)(Pe - Me);
        return Be.set(ee.subarray(Me, Pe)), Be
      },
      QU = function(ee, Me, Pe) {
        var Be = Me / 8 | 0;
        ee[Be] |= Pe <<= 7 & Me, ee[Be + 1] |= Pe >>> 8
      },
      FU = function(ee, Me, Pe) {
        var Be = Me / 8 | 0;
        ee[Be] |= Pe <<= 7 & Me, ee[Be + 1] |= Pe >>> 8, ee[Be + 2] |= Pe >>> 16
      },
      gU = function(ee, Me) {
        for (var Pe = [], Be = 0; ee.length > Be; ++Be) ee[Be] && Pe.push({
          s: Be,
          f: ee[Be]
        });
        var fe = Pe.length,
          Ee = Pe.slice();
        if (!fe) return [new Wg(0), 0];
        if (1 == fe) {
          var Ne = new Wg(Pe[0].s + 1);
          return Ne[Pe[0].s] = 1, [Ne, 1]
        }
        Pe.sort((function(ee, Me) {
          return ee.f - Me.f
        })), Pe.push({
          s: -1,
          f: 25001
        });
        var Qe = Pe[0],
          Fe = Pe[1],
          ge = 0,
          Ue = 1,
          Ke = 2;
        for (Pe[0] = {
            s: -1,
            f: Qe.f + Fe.f,
            l: Qe,
            r: Fe
          }; Ue != fe - 1;) Qe = Pe[Pe[Ke].f > Pe[ge].f ? ge++ : Ke++], Fe = Pe[ge != Ue && Pe[Ke].f > Pe[ge].f ? ge++ : Ke++], Pe[Ue++] = {
          s: -1,
          f: Qe.f + Fe.f,
          l: Qe,
          r: Fe
        };
        var ke = Ee[0].s;
        for (Be = 1; fe > Be; ++Be) Ee[Be].s > ke && (ke = Ee[Be].s);
        var ie = new Yg(ke + 1),
          de = UU(Pe[Ue - 1], ie, 0);
        if (de > Me) {
          Be = 0;
          var me = 0,
            Oe = de - Me,
            Re = 1 << Oe;
          for (Ee.sort((function(ee, Me) {
              return ie[Me.s] - ie[ee.s] || ee.f - Me.f
            })); fe > Be; ++Be) {
            var ue = Ee[Be].s;
            if (Me >= ie[ue]) break;
            me += Re - (1 << de - ie[ue]), ie[ue] = Me
          }
          for (me >>>= Oe; me > 0;) {
            var Ze = Ee[Be].s;
            Me > ie[Ze] ? me -= 1 << Me - ie[Ze]++ - 1 : ++Be
          }
          for (; Be >= 0 && me; --Be) {
            var Se = Ee[Be].s;
            ie[Se] == Me && (--ie[Se], ++me)
          }
          de = Me
        }
        return [new Wg(ie), de]
      },
      UU = function(ee, Me, Pe) {
        return -1 == ee.s ? Math.max(UU(ee.l, Me, Pe + 1), UU(ee.r, Me, Pe + 1)) : Me[ee.s] = Pe
      },
      KU = function(ee) {
        for (var Me = ee.length; Me && !ee[--Me];);
        for (var Pe = new Yg(++Me), Be = 0, fe = ee[0], Ee = 1, Ne = function(ee) {
            Pe[Be++] = ee
          }, Qe = 1; Me >= Qe; ++Qe)
          if (ee[Qe] == fe && Qe != Me) ++Ee;
          else {
            if (!fe && Ee > 2) {
              for (; Ee > 138; Ee -= 138) Ne(32754);
              Ee > 2 && (Ne(Ee > 10 ? Ee - 11 << 5 | 28690 : Ee - 3 << 5 | 12305), Ee = 0)
            } else if (Ee > 3) {
              for (Ne(fe), --Ee; Ee > 6; Ee -= 6) Ne(8304);
              Ee > 2 && (Ne(Ee - 3 << 5 | 8208), Ee = 0)
            }
            for (; Ee--;) Ne(fe);
            Ee = 1, fe = ee[Qe]
          } return [Pe.subarray(0, Be), Me]
      },
      kU = function(ee, Me) {
        for (var Pe = 0, Be = 0; Me.length > Be; ++Be) Pe += ee[Be] * Me[Be];
        return Pe
      },
      iU = function(ee, Me, Pe) {
        var Be = Pe.length,
          fe = EU(Me + 2);
        ee[fe] = 255 & Be, ee[fe + 1] = Be >>> 8, ee[fe + 2] = 255 ^ ee[fe], ee[fe + 3] = 255 ^ ee[fe + 1];
        for (var Ee = 0; Be > Ee; ++Ee) ee[fe + Ee + 4] = Pe[Ee];
        return 8 * (fe + 4 + Be)
      },
      dU = function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        QU(Me, Ue++, Pe), ++fe[256];
        for (var Ke = gU(fe, 15), ke = Ke[0], ie = Ke[1], de = gU(Ee, 15), me = de[0], Oe = de[1], Re = KU(ke), ue = Re[0], Ze = Re[1], Se = KU(me), re = Se[0], Ie = Se[1], De = new Yg(19), be = 0; ue.length > be; ++be) De[31 & ue[be]]++;
        for (be = 0; re.length > be; ++be) De[31 & re[be]]++;
        for (var ve = gU(De, 7), ne = ve[0], Ae = ve[1], ae = 19; ae > 4 && !ne[qg[ae - 1]]; --ae);
        var oe, we, Je, Xe, le = ge + 5 << 3,
          Ge = kU(fe, MU) + kU(Ee, PU) + Ne,
          Ve = kU(fe, ke) + kU(Ee, me) + Ne + 14 + 3 * ae + kU(De, ne) + (2 * De[16] + 3 * De[17] + 7 * De[18]);
        if (Ge >= le && Ve >= le) return iU(Me, Ue, ee.subarray(Fe, Fe + ge));
        if (QU(Me, Ue, 1 + (Ge > Ve)), Ue += 2, Ge > Ve) {
          oe = eU(ke, ie, 0), we = ke, Je = eU(me, Oe, 0), Xe = me;
          var ye = eU(ne, Ae, 0);
          for (QU(Me, Ue, Ze - 257), QU(Me, Ue + 5, Ie - 1), QU(Me, Ue + 10, ae - 4), Ue += 14, be = 0; ae > be; ++be) QU(Me, Ue + 3 * be, ne[qg[be]]);
          Ue += 3 * ae;
          for (var Le = [ue, re], Ce = 0; 2 > Ce; ++Ce) {
            var We = Le[Ce];
            for (be = 0; We.length > be; ++be) QU(Me, Ue, ye[Ye = 31 & We[be]]), Ue += ne[Ye], Ye > 15 && (QU(Me, Ue, We[be] >>> 5 & 127), Ue += We[be] >>> 12)
          }
        } else oe = BU, we = MU, Je = fU, Xe = PU;
        for (be = 0; Qe > be; ++be)
          if (Be[be] > 255) {
            var Ye;
            FU(Me, Ue, oe[257 + (Ye = Be[be] >>> 18 & 31)]), Ue += we[Ye + 257], Ye > 7 && (QU(Me, Ue, Be[be] >>> 23 & 31), Ue += xg[Ye]);
            var Te = 31 & Be[be];
            FU(Me, Ue, Je[Te]), Ue += Xe[Te], Te > 3 && (FU(Me, Ue, Be[be] >>> 5 & 8191), Ue += Hg[Te])
          } else FU(Me, Ue, oe[Be[be]]), Ue += we[Be[be]];
        return FU(Me, Ue, oe[256]), Ue + we[256]
      },
      mU = new Tg([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      OU = (new Wg(0), function() {
        for (var ee = new Tg(256), Me = 0; 256 > Me; ++Me) {
          for (var Pe = Me, Be = 9; --Be;) Pe = (1 & Pe && 3988292384) ^ Pe >>> 1;
          ee[Me] = Pe
        }
        return ee
      }()),
      RU = function(ee, Me, Pe) {
        for (; Pe; ++Me) ee[Me] = Pe, Pe >>>= 8
      };
    const uU = !!PP || !!MP,
      ZU = new WeakMap,
      SU = "text/plain";
    let rU = 0,
      IU = !1;
    const DU = (ee, Me) => {
        const [Pe, Be] = ee.split("#"), [fe, Ee] = Pe.split("?");
        if (!Ee) return ee;
        const Ne = Ee.split("&").filter((ee => ee.split("=")[0] !== Me)).join("&");
        return `${fe}${Ne?`?${Ne}`:""}${Be?`#${Be}`:""}`
      },
      bU = function(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Be;
        const [fe, Ee] = ee.split("?"), Ne = Zf({}, Me), Qe = null !== (Be = null == Ee ? void 0 : Ee.split("&").map((ee => {
          var Me;
          const [Be, fe] = ee.split("="), Ee = Pe && null !== (Me = Ne[Be]) && void 0 !== Me ? Me : fe;
          return delete Ne[Be], `${Be}=${Ee}`
        }))) && void 0 !== Be ? Be : [], Fe = function(ee) {
          let Me, Pe, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const fe = [];
          return YN(ee, (function(ee, Be) {
            DP(ee) || DP(Be) || "undefined" === Be || (Me = encodeURIComponent((ee => ee instanceof File)(ee) ? ee.name : ee.toString()), Pe = encodeURIComponent(Be), fe[fe.length] = Pe + "=" + Me)
          })), fe.join(Be)
        }(Ne);
        return Fe && Qe.push(Fe), Qe.length > 0 ? `${fe}?${Qe.join("&")}` : fe
      },
      vU = ee => {
        if (ee._encodedBody) return ee._encodedBody;
        const {
          data: Me,
          compression: Pe
        } = ee;
        if (!Me) return;
        if (Pe === Rg.GZipJS) {
          const ee = function(ee, Me) {
            void 0 === Me && (Me = {});
            var Pe = function() {
                var ee = 4294967295;
                return {
                  p(Me) {
                    for (var Pe = ee, Be = 0; Me.length > Be; ++Be) Pe = OU[255 & Pe ^ Me[Be]] ^ Pe >>> 8;
                    ee = Pe
                  },
                  d: () => 4294967295 ^ ee
                }
              }(),
              Be = ee.length;
            Pe.p(ee);
            var fe, Ee, Ne, Qe, Fe = (Qe = 10 + ((fe = Me).filename && fe.filename.length + 1 || 0), function(ee, Me, Pe, Be, fe, Ee) {
                var Ne = ee.length,
                  Qe = new Wg(Be + Ne + 5 * (1 + Math.floor(Ne / 7e3)) + 8),
                  Fe = Qe.subarray(Be, Qe.length - 8),
                  ge = 0;
                if (!Me || 8 > Ne)
                  for (var Ue = 0; Ne >= Ue; Ue += 65535) {
                    var Ke = Ue + 65535;
                    Ne > Ke ? ge = iU(Fe, ge, ee.subarray(Ue, Ke)) : (Fe[Ue] = Ee, ge = iU(Fe, ge, ee.subarray(Ue, Ne)))
                  } else {
                    for (var ke = mU[Me - 1], ie = ke >>> 13, de = 8191 & ke, me = (1 << Pe) - 1, Oe = new Yg(32768), Re = new Yg(me + 1), ue = Math.ceil(Pe / 3), Ze = 2 * ue, Se = function(Me) {
                        return (ee[Me] ^ ee[Me + 1] << ue ^ ee[Me + 2] << Ze) & me
                      }, re = new Tg(25e3), Ie = new Yg(288), De = new Yg(32), be = 0, ve = 0, ne = (Ue = 0, 0), Ae = 0, ae = 0; Ne > Ue; ++Ue) {
                      var oe = Se(Ue),
                        we = 32767 & Ue,
                        Je = Re[oe];
                      if (Oe[we] = Je, Re[oe] = we, Ue >= Ae) {
                        var Xe = Ne - Ue;
                        if ((be > 7e3 || ne > 24576) && Xe > 423) {
                          ge = dU(ee, Fe, 0, re, Ie, De, ve, ne, ae, Ue - ae, ge), ne = be = ve = 0, ae = Ue;
                          for (var le = 0; 286 > le; ++le) Ie[le] = 0;
                          for (le = 0; 30 > le; ++le) De[le] = 0
                        }
                        var Ge = 2,
                          Ve = 0,
                          ye = de,
                          Le = we - Je & 32767;
                        if (Xe > 2 && oe == Se(Ue - Le))
                          for (var Ce = Math.min(ie, Xe) - 1, We = Math.min(32767, Ue), Ye = Math.min(258, Xe); We >= Le && --ye && we != Je;) {
                            if (ee[Ue + Ge] == ee[Ue + Ge - Le]) {
                              for (var Te = 0; Ye > Te && ee[Ue + Te] == ee[Ue + Te - Le]; ++Te);
                              if (Te > Ge) {
                                if (Ge = Te, Ve = Le, Te > Ce) break;
                                var xe = Math.min(Le, Te - 2),
                                  He = 0;
                                for (le = 0; xe > le; ++le) {
                                  var qe = Ue - Le + le + 32768 & 32767,
                                    ze = qe - Oe[qe] + 32768 & 32767;
                                  ze > He && (He = ze, Je = qe)
                                }
                              }
                            }
                            Le += (we = Je) - (Je = Oe[we]) + 32768 & 32767
                          }
                        if (Ve) {
                          re[ne++] = 268435456 | cg[Ge] << 18 | jg[Ve];
                          var pe = 31 & cg[Ge],
                            ce = 31 & jg[Ve];
                          ve += xg[pe] + Hg[ce], ++Ie[257 + pe], ++De[ce], Ae = Ue + Ge, ++be
                        } else re[ne++] = ee[Ue], ++Ie[ee[Ue]]
                      }
                    }
                    ge = dU(ee, Fe, Ee, re, Ie, De, ve, ne, ae, Ue - ae, ge)
                  }
                return NU(Qe, 0, Be + EU(ge) + 8)
              }(Ee = ee, null == (Ne = Me).level ? 6 : Ne.level, null == Ne.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ee.length)))) : 12 + Ne.mem, Qe, 0, !0)),
              ge = Fe.length;
            return function(ee, Me) {
              var Pe = Me.filename;
              if (ee[0] = 31, ee[1] = 139, ee[2] = 8, ee[8] = 2 > Me.level ? 4 : 9 == Me.level ? 2 : 0, ee[9] = 3, 0 != Me.mtime && RU(ee, 4, Math.floor(new Date(Me.mtime || Date.now()) / 1e3)), Pe) {
                ee[3] = 8;
                for (var Be = 0; Pe.length >= Be; ++Be) ee[Be + 10] = Pe.charCodeAt(Be)
              }
            }(Fe, Me), RU(Fe, ge - 8, Pe.d()), RU(Fe, ge - 4, Be), Fe
          }(function(ee) {
            var Me = ee.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ee);
            for (var Pe = new Wg(ee.length + (ee.length >>> 1)), Be = 0, fe = function(ee) {
                Pe[Be++] = ee
              }, Ee = 0; Me > Ee; ++Ee) {
              if (Be + 5 > Pe.length) {
                var Ne = new Wg(Be + 8 + (Me - Ee << 1));
                Ne.set(Pe), Pe = Ne
              }
              var Qe = ee.charCodeAt(Ee);
              128 > Qe ? fe(Qe) : 2048 > Qe ? (fe(192 | Qe >>> 6), fe(128 | 63 & Qe)) : Qe > 55295 && 57344 > Qe ? (fe(240 | (Qe = 65536 + (1047552 & Qe) | 1023 & ee.charCodeAt(++Ee)) >>> 18), fe(128 | Qe >>> 12 & 63), fe(128 | Qe >>> 6 & 63), fe(128 | 63 & Qe)) : (fe(224 | Qe >>> 12), fe(128 | Qe >>> 6 & 63), fe(128 | 63 & Qe))
            }
            return NU(Pe, 0, Be)
          }(LF(Me)), {
            mtime: 0
          });
          return {
            contentType: SU,
            body: ee.buffer.slice(ee.byteOffset, ee.byteOffset + ee.byteLength),
            estimatedSize: ee.byteLength
          }
        }
        if (Pe === Rg.Base64) {
          const ee = function(ee) {
              return ee ? btoa(encodeURIComponent(ee).replace(/%([0-9A-F]{2})/g, ((ee, Me) => String.fromCharCode(parseInt(Me, 16))))) : ee
            }(LF(Me)),
            Pe = (ee => "data=" + encodeURIComponent("string" == typeof ee ? ee : LF(ee)))(ee);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Pe,
            estimatedSize: new Blob([Pe]).size
          }
        }
        const Be = LF(Me);
        return {
          contentType: "application/json",
          body: Be,
          estimatedSize: new Blob([Be]).size
        }
      },
      nU = ee => {
        const Me = () => "sendBeacon" === ee.transport ? {
          url: bU(ee.url, {
            compression: Rg.Base64
          }),
          encodedBody: vU(Zf(Zf({}, ee), {}, {
            compression: Rg.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: DU(ee.url, "compression"),
          encodedBody: vU(Zf(Zf({}, ee), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Pe;
        try {
          Pe = vU(ee)
        } catch (Pe) {
          if (SE(ee.compression, WF(ee.url, "compression"))) return LN.error("Failed to gzip request body, sending uncompressed payload", Pe), Me();
          throw Pe
        }
        return Pe && SE(ee.compression, WF(ee.url, "compression")) && !((Be = Pe.body) instanceof ArrayBuffer ? ZE(new Uint8Array(Be)) : ArrayBuffer.isView(Be) && ZE(new Uint8Array(Be.buffer, Be.byteOffset, Be.byteLength))) ? (IU = !0, Me()) : {
          url: ee.url,
          encodedBody: Pe
        };
        var Be
      },
      AU = ee => {
        try {
          return nU(ee)
        } catch (Ee) {
          var Me;
          return LN.error(Ee), void(null === (Me = ee.callback) || void 0 === Me || Me.call(ee, {
            statusCode: 0,
            error: Ee
          }))
        }
      },
      aU = function() {
        var ee = xP((function*(ee) {
          const Me = yield function(ee) {
            return nE.apply(this, arguments)
          }(LF(ee.data), Ee.DEBUG, {
            rethrow: !0
          });
          if (!Me) return ee;
          const Pe = yield Me.arrayBuffer();
          return Zf(Zf({}, ee), {}, {
            _encodedBody: {
              contentType: SU,
              body: Pe,
              estimatedSize: Pe.byteLength
            }
          })
        }));
        return function(Me) {
          return ee.apply(this, arguments)
        }
      }(),
      oU = /Failed to fetch|NetworkError|Load failed/i,
      wU = ee => "TypeError" === (null == ee ? void 0 : ee.name) && oU.test((null == ee ? void 0 : ee.message) || ""),
      JU = ee => {
        try {
          const Me = function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ee || !ee) return;
            const Pe = ee.trim(),
              Be = /^\d+\s*,/.test(Pe) ? Pe.slice(0, Pe.indexOf(",")).trim() : Pe;
            if (/^\d+$/.test(Be)) {
              const ee = 1e3 * Math.min(Number(Be), 300);
              return ee > 0 ? ee : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Be)) return;
            const fe = /^\w{3} \w{3} /.test(Be) ? Be + " GMT" : Be,
              Ee = Date.parse(fe) - Me;
            return Number.isFinite(Ee) && Ee > 0 ? Math.min(Ee, Ef) : void 0
          }(ee());
          return DP(Me) ? void 0 : Math.min(Me, 3e4)
        } catch (ee) {
          return
        }
      },
      XU = ee => {
        const Me = AU(ee);
        if (!Me) return;
        const Pe = new PP;
        ZU.set(Pe, !0);
        const {
          url: Be,
          encodedBody: fe
        } = Me;
        Pe.open(ee.method || "GET", Be, !0);
        const {
          contentType: Ee,
          body: Ne
        } = null != fe ? fe : {};
        YN(ee.headers, (function(ee, Me) {
          Pe.setRequestHeader(Me, ee)
        })), Ee && Pe.setRequestHeader("Content-Type", Ee), ee.timeout && (Pe.timeout = ee.timeout), Pe.onreadystatechange = () => {
          if (4 === Pe.readyState) {
            var Me;
            const Be = {
              statusCode: Pe.status,
              text: Pe.responseText
            };
            if (200 === Pe.status) try {
              Be.json = JSON.parse(Pe.responseText)
            } catch (ee) {}
            null === (Me = ee.callback) || void 0 === Me || Me.call(ee, Be, JU((() => Pe.getResponseHeader("Retry-After"))))
          }
        }, Pe.send(Ne)
      },
      lU = ee => {
        const Me = AU(ee);
        if (!Me) return;
        const {
          url: Pe,
          encodedBody: Be
        } = Me, {
          contentType: fe,
          body: Ee,
          estimatedSize: Ne
        } = null != Be ? Be : {}, Qe = new Headers;
        YN(ee.headers, (function(ee, Me) {
          Qe.append(Me, ee)
        })), fe && Qe.append("Content-Type", fe);
        let Fe = null,
          ge = !1;
        if (BP) {
          const Me = new BP;
          Fe = {
            signal: Me.signal,
            timeout: setTimeout((() => {
              ge = !0;
              try {
                Me.abort(gf("AbortError", "PostHog request timed out" + ((Pe = ee.timeout) ? ` after ${Pe}ms` : "")))
              } catch (ee) {
                Ke(ee)
              }
              var Pe
            }), ee.timeout)
          }
        }
        let Ue = !1;
        const Ke = Me => {
          var Pe;
          Ue || (Ue = !0, ge && "AbortError" === (null == Me ? void 0 : Me.name) || wU(Me) ? LN.warn(Me) : LN.error(Me), null === (Pe = ee.callback) || void 0 === Pe || Pe.call(ee, {
            statusCode: 0,
            error: Me
          }))
        };
        let ke = 0;
        const ie = () => {
          rU -= ke, ke = 0, Fe && clearTimeout(Fe.timeout)
        };
        try {
          const Me = Zf({
              method: (null == ee ? void 0 : ee.method) || "GET",
              headers: Qe,
              referrerPolicy: "strict-origin",
              body: Ee,
              signal: null == Fe ? void 0 : Fe.signal
            }, ee.fetchOptions),
            Be = null != Ne ? Ne : DP(Ee) ? 0 : void 0;
          Me.keepalive = "POST" === Me.method && !ee._keepaliveDisabled && !1 !== Me.keepalive && Me.body === Ee && !DP(Be) && Be >= 0 && 52428.8 > rU + Be, Me.keepalive && (ke = Be, rU += ke), MP(Pe, Me).then((Me => Me.text().then((Pe => {
            var Be;
            if (Ue) return;
            const fe = {
              statusCode: Me.status,
              text: Pe
            };
            if (200 === Me.status) try {
              fe.json = JSON.parse(Pe)
            } catch (ee) {
              LN.error(ee)
            }
            Ue = !0, ie(), null === (Be = ee.callback) || void 0 === Be || Be.call(ee, fe, JU((() => Me.headers.get("Retry-After"))))
          })))).catch((ee => {
            ie(), Ke(ee)
          })).finally(ie)
        } catch (ee) {
          ie(), Ke(ee)
        }
      },
      GU = ee => {
        try {
          var Me;
          const {
            url: Pe,
            encodedBody: Be
          } = nU(ee), {
            contentType: fe,
            body: Ee,
            estimatedSize: Ne
          } = null != Be ? Be : {};
          if (!Ee) return;
          const Qe = Ee instanceof Blob ? Ee : new Blob([Ee], {
            type: fe
          });
          if (hM.sendBeacon(Pe, Qe)) return;
          const Fe = ZP(ee.data) ? ee.data : null === (Me = ee.data) || void 0 === Me ? void 0 : Me.batch;
          if (ZP(Fe) && Fe.length > 1 && (null != Ne ? Ne : 0) > 16384) {
            const Me = Math.ceil(Fe.length / 2),
              Pe = Me => ZP(ee.data) ? Me : Zf(Zf({}, ee.data), {}, {
                batch: Me
              });
            return GU(Zf(Zf({}, ee), {}, {
              data: Pe(Fe.slice(0, Me))
            })), void GU(Zf(Zf({}, ee), {}, {
              data: Pe(Fe.slice(Me))
            }))
          }
          LN.warn(`Beacon of ~${null!=Ne?Ne:0} bytes was rejected by the browser, falling back to ${MP?"fetch":"XHR"}`), MP ? lU(Zf(Zf({}, ee), {}, {
            _keepaliveDisabled: !0
          })) : XU(ee)
        } catch (ee) {
          LN.warn("Beacon send failed", ee)
        }
      },
      VU = (ee, Me, Pe, Be) => {
        const fe = "query" === Be ? "POST" === Me ? "sent_at" : "_" : void 0;
        return bU(Pe === Rg.GZipJS ? DU(ee, "compression") : ee, Zf(Zf({}, fe ? {
          [fe]: Date.now().toString()
        } : {}), Pe === Rg.GZipJS ? {} : {
          compression: Pe
        }))
      },
      yU = (() => {
        const ee = [];
        return MP && ee.push({
          transport: "fetch",
          method: lU
        }), PP && ee.push({
          transport: "XHR",
          method: XU
        }), (null == hM ? void 0 : hM.sendBeacon) && ee.push({
          transport: "sendBeacon",
          method: GU
        }), ee
      })();
    let LU = !uU && -1 === (null == EP ? void 0 : EP.indexOf("MSIE")) && -1 === (null == EP ? void 0 : EP.indexOf("Mozilla"));

    function CU(ee, Me, Pe) {
      var Be, fe, Ee;
      Pe && (Me = Zf(Zf({}, Me), {}, {
        callback: ee => Pe(ee)
      })), ee.__loaded ? LU ? ee.__request_queue.push(Me) : ee.rateLimiter.isServerRateLimited(Me.batchKey) ? Me.fireCallbackOnDrop && (null === (fe = Me.callback) || void 0 === fe || fe.call(Me, {
        statusCode: 429
      })) : (Me.transport = Me.transport || ee.config.api_transport, Me.headers = Zf(Zf({}, ee.config.request_headers), Me.headers), Me.compression = "best-available" === Me.compression ? null !== (Be = ee.compression) && void 0 !== Be ? Be : Me.compressionFallback : Me.compression, (DP(ee.config.disable_beacon) ? ee.config.__preview_disable_beacon : ee.config.disable_beacon) && (Me.disableTransport = ["sendBeacon"]), Me.fetchOptions = Me.fetchOptions || ee.config.fetch_options, ((ee, Me) => {
        var Pe, Be, fe;
        const Ee = Zf(Zf({}, ee), {}, {
          callback: null != Me ? Me : Me => {
            var Pe;
            return null === (Pe = ee.callback) || void 0 === Pe ? void 0 : Pe.call(ee, Me)
          }
        });
        Ee.timeout = Ee.timeout || 6e4;
        const Ne = null !== (Pe = Ee.transport) && void 0 !== Pe ? Pe : "fetch";
        "sendBeacon" === Ne && DP(Ee.compression) && Ee.data && (Ee.compression = Rg.Base64), "POST" === Ee.method && Ee.data && ("capture-body" === Ee.timestampMode ? Ee.data = (ee => {
          var Me, Pe;
          const Be = (ZP(ee) ? ee : [ee]).map((ee => Zf(Zf({}, ee), ee.timestamp instanceof Date && !isNaN(ee.timestamp.getTime()) ? {
              timestamp: ee.timestamp.toISOString()
            } : {}))),
            fe = Be[0];
          return {
            api_key: null !== (Me = null == fe || null === (Pe = fe.properties) || void 0 === Pe ? void 0 : Pe.token) && void 0 !== Me ? Me : null == fe ? void 0 : fe.token,
            batch: Be,
            sent_at: (new Date).toISOString()
          }
        })(Ee.data) : "body" === Ee.timestampMode && (Ee.data = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return ZP(ee) ? ee.map((ee => Zf(Zf({}, ee), {}, {
            sent_at: Me
          }))) : Zf(Zf({}, ee), {}, {
            sent_at: Me
          })
        }(Ee.data))), Ee.url = VU(Ee.url, Ee.method, Ee.compression, Ee.timestampMode);
        const Qe = yU.filter((ee => !Ee.disableTransport || !ee.transport || !Ee.disableTransport.includes(ee.transport))),
          Fe = null !== (Be = null === (fe = function(ee, Me) {
            for (let Pe = 0; ee.length > Pe; Pe++)
              if (Me(ee[Pe])) return ee[Pe]
          }(Qe, (ee => ee.transport === Ne))) || void 0 === fe ? void 0 : fe.method) && void 0 !== Be ? Be : Qe[0].method;
        if (!Fe) throw new Error("No available transport method");
        const ge = ee => {
          try {
            Fe(ee)
          } catch (ee) {
            var Me;
            wU(ee) ? LN.warn(ee) : LN.error(ee), null === (Me = Ee.callback) || void 0 === Me || Me.call(Ee, {
              statusCode: 0,
              error: ee
            })
          }
        };
        "sendBeacon" !== Ne && !Ee.preferSyncCompression && Ee.data && Ee.compression === Rg.GZipJS && fP && "undefined" != typeof Promise && !IU ? aU(Ee).then((ee => {
          ge(ee)
        })).catch((Me => {
          if (rE(Me)) return IU = !0, void ge(Zf(Zf({}, Ee), {}, {
            compression: void 0,
            url: VU(ee.url, ee.method, void 0, ee.timestampMode)
          }));
          (ee => {
            if (!ee || "object" != typeof ee) return !1;
            const Me = "name" in ee ? String(ee.name) : "";
            return rE(ee) || Me === uE
          })(Me) && (IU = !0), ge(Ee)
        })) : ge(Ee)
      })(Me, ((Be, fe) => {
        var Ee, Ne, Qe;
        ee.rateLimiter.checkForLimiting(Be), 400 > Be.statusCode || null === (Ee = (Ne = ee.config).on_request_error) || void 0 === Ee || Ee.call(Ne, Be), Pe ? Pe(Be, fe) : null === (Qe = Me.callback) || void 0 === Qe || Qe.call(Me, Be)
      }))) : Me.fireCallbackOnDrop && (null === (Ee = Me.callback) || void 0 === Ee || Ee.call(Me, {
        statusCode: 0
      }))
    }
    var WU = class {
      constructor(ee, Me) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = pP((null == Me ? void 0 : Me.flush_interval_ms) || 3e3, 250, 5e3, LN.createLogger("flush interval"), 3e3), this._sendRequest = ee
      }
      enqueue(ee) {
        this._queue.push(ee), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ee = this._queue.length > 0 ? this._formatQueue() : {},
          Me = Object.values(ee);
        [...Me.filter((ee => 0 === ee.url.indexOf("/e"))), ...Me.filter((ee => 0 !== ee.url.indexOf("/e")))].map((ee => {
          this._sendRequestSafely(Zf(Zf({}, ee), {}, {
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
          for (const Me in ee) this._sendRequestSafely(ee[Me])
        }
      }
      _sendRequestSafely(ee, Me) {
        try {
          this._sendRequest(ee, Me)
        } catch (ee) {
          LN.error(ee)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ee = {},
          Me = {};
        YN(this._queue, (Pe => {
          var Be;
          const fe = Pe,
            Ee = ((fe ? fe.batchKey : null) || fe.url) + (fe.batchGroup ? `:${fe.batchGroup}` : "");
          DP(ee[Ee]) && (ee[Ee] = Zf(Zf({}, fe), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Me[Ee] = []), null === (Be = ee[Ee].data) || void 0 === Be || Be.push(fe.data), fe.callback && Me[Ee].push(fe.callback)
        }));
        for (const Pe in Me) {
          const Be = Me[Pe];
          Be.length && (ee[Pe].callback = ee => {
            for (const Me of Be) Me(ee)
          })
        }
        return this._queue = [], ee
      }
    };
    const YU = ["retriesPerformedSoFar"];
    var TU = class {
        constructor(ee) {
          this._instance = ee, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!DP(jM) && "onLine" in jM.navigator) {
            if (this._areWeOnline = jM.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, jN(jM, "online", this._onlineListener), jN(jM, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ee, Me) {
          let {
            retriesPerformedSoFar: Pe
          } = ee, Be = AE(ee, YU);
          oP(Pe) && (Be.url = bU(Be.url, {
            retry_count: Pe
          })), CU(this._instance, Me ? Zf(Zf({}, Be), {}, {
            transport: Me
          }) : Be, ((ee, Me) => {
            var fe;
            if (200 !== ee.statusCode && (400 > ee.statusCode || ee.statusCode >= 500)) {
              if ((0 === ee.statusCode ? 3 : 10) > (null != Pe ? Pe : 0)) return void this._enqueue(Zf({
                retriesPerformedSoFar: Pe
              }, Be), Me);
              0 === ee.statusCode && LN.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Pe?Pe:0} retries.`)
            }
            null === (fe = Be.callback) || void 0 === fe || fe.call(Be, ee)
          }))
        }
        _enqueue(ee, Me) {
          const Pe = ee.retriesPerformedSoFar || 0;
          ee.retriesPerformedSoFar = Pe + 1;
          const Be = Math.max(function(ee) {
              const Me = 3e3 * Math.pow(2, ee),
                Pe = Me / 2,
                Be = Math.min(18e5, Me),
                fe = (Math.random() - .5) * (Be - Pe);
              return Math.ceil(Be + fe)
            }(Pe), null != Me ? Me : 0),
            fe = Date.now() + Be;
          this._queue.push({
            retryAt: fe,
            requestOptions: ee
          });
          let Ee = `Enqueued failed request for retry in ${Be}`;
          navigator.onLine || (Ee += " (Browser is offline)"), LN.warn(Ee), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ee = Date.now(),
            Me = [],
            Pe = this._queue.filter((Pe => ee > Pe.retryAt || (Me.push(Pe), !1)));
          if (this._queue = Me, Pe.length > 0)
            for (const {
                requestOptions: Be
              }
              of Pe) this.retriableRequest(Be)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, DP(jM) || (this._onlineListener && (jM.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (jM.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ee
            }
            of this._queue) try {
            this._instance._send_request(Zf(Zf({}, ee), {}, {
              callback: ZP(ee.data) ? void 0 : ee.callback,
              transport: "sendBeacon"
            }))
          } catch (Be) {
            LN.error(Be)
          }
          this._queue = []
        }
      },
      xU = class {
        constructor(ee) {
          this._instance = ee, this._updateScrollData = () => {
            var ee, Me, Pe, Be;
            this._context || (this._context = {});
            const fe = this.scrollElement(),
              Ee = this.scrollY(),
              Ne = fe ? Math.max(0, fe.scrollHeight - fe.clientHeight) : 0,
              Qe = Ee + ((null == fe ? void 0 : fe.clientHeight) || 0),
              Fe = (null == fe ? void 0 : fe.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Ee), this._context.maxScrollY = Math.max(Ee, null !== (ee = this._context.maxScrollY) && void 0 !== ee ? ee : 0), this._context.maxScrollHeight = Math.max(Ne, null !== (Me = this._context.maxScrollHeight) && void 0 !== Me ? Me : 0), this._context.lastContentY = Qe, this._context.maxContentY = Math.max(Qe, null !== (Pe = this._context.maxContentY) && void 0 !== Pe ? Pe : 0), this._context.maxContentHeight = Math.max(Fe, null !== (Be = this._context.maxContentHeight) && void 0 !== Be ? Be : 0)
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
          jN(jM, "scroll", this._updateScrollData, {
            capture: !0
          }), jN(jM, "scrollend", this._updateScrollData, {
            capture: !0
          }), jN(jM, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ee;
          if (!this._scrollRoot) return null == jM || null === (ee = jM.document) || void 0 === ee ? void 0 : ee.documentElement;
          {
            const ee = ZP(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Pe of ee) {
              var Me;
              const ee = null == jM || null === (Me = jM.document) || void 0 === Me ? void 0 : Me.querySelector(Pe);
              if (ee) return ee
            }
          }
        }
        _scrollPosition(ee) {
          var Me, Pe;
          const Be = "y" === ee ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ee = this.scrollElement();
            return ee && ee[Be] || 0
          }
          return jM ? "y" === ee ? jM.scrollY || jM.pageYOffset || (null === (Me = jM.document) || void 0 === Me || null === (Me = Me.documentElement) || void 0 === Me ? void 0 : Me.scrollTop) || 0 : jM.scrollX || jM.pageXOffset || (null === (Pe = jM.document) || void 0 === Pe || null === (Pe = Pe.documentElement) || void 0 === Pe ? void 0 : Pe.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const HU = ee => Mg(null == ee ? void 0 : ee.config.mask_personal_data_properties, null == ee ? void 0 : ee.config.custom_personal_data_properties, null == ee ? void 0 : ee.config.disable_capture_url_hashes);
    var qU = class {
        constructor(ee, Me, Pe, Be) {
          this._onSessionIdCallback = ee => {
            const Me = this._getStored();
            if (Me && Me.sessionId === ee) return;
            const Pe = {
              sessionId: ee,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [ZM]: Pe
            })
          }, this._instance = ee, this._sessionIdManager = Me, this._persistence = Pe, this._sessionSourceParamGenerator = Be || HU, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[ZM]
        }
        getSetOnceProps() {
          var ee;
          const Me = null === (ee = this._getStored()) || void 0 === ee ? void 0 : ee.props;
          return Me ? "r" in Me ? Pg(Me, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Me.referringDomain,
            $pathname: Me.initialPathName,
            utm_source: Me.utm_source,
            utm_campaign: Me.utm_campaign,
            utm_medium: Me.utm_medium,
            utm_content: Me.utm_content,
            utm_term: Me.utm_term
          } : {}
        }
        getSessionProps() {
          const ee = {};
          return YN(qN(this.getSetOnceProps()), ((Me, Pe) => {
            "$current_url" === Pe && (Pe = "url"), ee[`$session_entry_${dP(Pe)}`] = Me
          })), ee
        }
      },
      zU = class {
        on(ee, Me) {
          return this._events[ee] || (this._events[ee] = []), this._events[ee].push(Me), () => {
            this._events[ee] = this._events[ee].filter((ee => ee !== Me))
          }
        }
        emit(ee, Me) {
          for (const Pe of this._events[ee] || []) Pe(Me);
          for (const Pe of this._events["*"] || []) Pe(ee, Me)
        }
        constructor() {
          this._events = {}
        }
      };
    const pU = CN("[SessionId]"),
      cU = 864e5;
    var jU = class {
      on(ee, Me) {
        return this._eventEmitter.on(ee, Me)
      }
      constructor(ee, Me, Pe) {
        var Be;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new zU, this._sessionHasBeenIdleTooLong = (ee, Me) => !(!oP(ee) || !oP(Me)) && Math.abs(ee - Me) > this.sessionTimeoutMs, !ee.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ee.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ee.config, this._persistence = ee.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Me || fQ, this._windowIdGenerator = Pe || fQ;
        const fe = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * pP(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, pU.createLogger("session_idle_timeout_seconds"), 1800), ee.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + fe + "_window_id", this._primary_window_exists_storage_key = "ph_" + fe + "_primary_window_exists", this._canUseSessionStorage()) {
          const ee = vQ._parse(this._window_id_storage_key),
            Me = vQ._parse(this._primary_window_exists_storage_key);
          ee && !Me ? this._windowId = ee : vQ._remove(this._window_id_storage_key), vQ._set(this._primary_window_exists_storage_key, !0)
        }(null === (Be = this._config.bootstrap) || void 0 === Be ? void 0 : Be.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ee) {
        return DP(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ee), this._sessionId && ee(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Me => Me !== ee))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && vQ._is_supported()
      }
      _setWindowId(ee) {
        ee !== this._windowId && (this._windowId = ee, this._canUseSessionStorage() && vQ._set(this._window_id_storage_key, ee))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? vQ._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ee) {
        const Me = this._lastPersistedActivityTimestamp;
        return !nP(Me) && !nP(ee) && 5e3 > Math.abs(ee - Me)
      }
      _setSessionId(ee, Me, Pe) {
        const Be = Me !== this._sessionActivityTimestamp,
          fe = !(ee !== this._sessionId || Pe !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Pe, this._sessionActivityTimestamp = Me, this._sessionId = ee, fe && !Be || fe && this._isActivityChangeBelowGranularity(Me) || (this._lastPersistedActivityTimestamp = Me, this._persistence.register({
          [he]: [Me, ee, Pe]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ee;
        const Me = null === (ee = this._config) || void 0 === ee ? void 0 : ee.persistence_save_debounce_ms;
        return oP(Me) && Me > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(he) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ee;
        if (nP(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Me, Pe] = this._getSessionId();
        Me === this._sessionId && Pe === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [he]: [this._sessionActivityTimestamp, null !== (ee = this._sessionId) && void 0 !== ee ? ee : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ee] = this._getSessionId(), Me = oP(ee) ? ee : 0, Pe = oP(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Me, Pe)
      }
      _isSessionIdleAfterCrossTabRefresh(ee) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ee, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ee = this._persistence.props[he];
        return ZP(ee) && 2 === ee.length && ee.push(ee[0]), ee || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Pe = (ee => {
              const Me = ee.replace(/-/g, "");
              if (32 !== Me.length) throw new Error("Not a valid UUID");
              if ("7" !== Me[12]) throw new Error("Not a UUIDv7");
              return parseInt(Me.substring(0, 12), 16)
            })(ee);
            return Pe > Me + 6e4 ? void pU.error("Bootstrap sessionID cannot be in the future") : Pe
          } catch (ee) {
            return void pU.error("Invalid sessionID in bootstrap", ee)
          }
        }(ee);
        return !DP(Pe) && (Me ? this._pendingBootstrapSession = {
          sessionId: ee,
          sessionStartTimestamp: Pe
        } : this._setSessionId(ee, (new Date).getTime(), Pe), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && jM && (jM.removeEventListener(HM, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && vQ._remove(this._primary_window_exists_storage_key)
        }, jN(jM, HM, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Be = Me || (new Date).getTime(),
          fe = this._sessionId;
        if (Pe) this._lastCookieSyncTimestamp = Be;
        else if (nP(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Be || Be - this._lastCookieSyncTimestamp >= 1e3) {
          var Ee, Ne;
          null === (Ee = (Ne = this._persistence).syncCookieProperties) || void 0 === Ee || Ee.call(Ne), this._lastCookieSyncTimestamp = Be
        }
        let [, Qe, Fe] = this._getSessionId();
        const ge = !DP(fe) && Qe !== fe,
          Ue = this._freshestActivityTimestamp();
        let Ke = this._getWindowId();
        const ke = this._pendingBootstrapSession,
          ie = !!ke && (ke.sessionStartTimestamp > Be + 6e4 || Be - ke.sessionStartTimestamp > cU),
          de = ke ? ie : oP(Fe) && Math.abs(Be - Fe) > cU;
        let me = !1,
          Oe = ge,
          Re = !Qe || !!ke;
        const ue = Qe;
        let Ze = !Re && !ee && this._sessionHasBeenIdleTooLong(Be, Ue);
        if (Ze && (Ze = this._isSessionIdleAfterCrossTabRefresh(Be), Ze || pU.info("cross-tab refresh kept the session alive", {
            sessionId: Qe
          }), [, Qe, Fe] = this._getSessionId(), Ze || (Re = !Qe || !!ke)), Re || Ze || de) {
          Oe = !1;
          const ee = ke && !ie;
          Qe = ee ? ke.sessionId : this._sessionIdGenerator(), Ke = this._windowIdGenerator(), pU.info("new session ID assigned", {
            sessionId: Qe,
            windowId: Ke,
            bootstrapped: !!ee,
            changeReason: {
              noSessionId: Re,
              activityTimeout: Ze,
              sessionPastMaximumLength: de
            }
          }), Fe = ee ? ke.sessionStartTimestamp : Be, this._pendingBootstrapSession = void 0, me = !0
        } else Ke || (Ke = this._windowIdGenerator(), me = !0), Oe = Oe || Qe !== ue, Oe && (pU.info("adopted cross-tab session id", {
          sessionId: Qe,
          windowId: Ke
        }), me = !0);
        const Se = oP(Ue) && ee && !de ? Ue : Be,
          re = oP(Fe) ? Fe : (new Date).getTime();
        this._setWindowId(Ke), this._setSessionId(Qe, Se, re), ee || this._resetIdleTimer();
        const Ie = {
          noSessionId: Re,
          activityTimeout: Ze,
          sessionPastMaximumLength: de,
          crossTabAdoption: Oe
        };
        return me && this._sessionIdChangedHandlers.forEach((ee => ee(Qe, Ke, Ie))), {
          sessionId: Qe,
          windowId: Ke,
          sessionStartTimestamp: re,
          changeReason: me ? Ie : void 0,
          lastActivityTimestamp: Ue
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
    const sU = function(ee, Me) {
      if (!ee) return !1;
      const Pe = ee.userAgent;
      if (Pe && zP(Pe, Me)) return !0;
      try {
        const Pe = null == ee ? void 0 : ee.userAgentData;
        if ((null == Pe ? void 0 : Pe.brands) && Pe.brands.some((ee => zP(null == ee ? void 0 : ee.brand, Me)))) return !0
      } catch (ee) {}
      return !!ee.webdriver
    };

    function hU() {
      return (hU = xP((function*() {
        const ee = null == hM ? void 0 : hM.userAgentData;
        if (null == ee ? void 0 : ee.getHighEntropyValues) try {
          const Me = yield ee.getHighEntropyValues(["model"]), Pe = null == Me ? void 0 : Me.model;
          return bP(Pe) && Pe.length > 0 ? Pe : void 0
        } catch (ee) {
          return void LN.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ee)
        }
      }))).apply(this, arguments)
    }

    function tU(ee, Me) {
      let Pe = `$survey_${Me}/${ee.id}`;
      return ee.current_iteration && ee.current_iteration > 0 && (Pe = `$survey_${Me}/${ee.id}/${ee.current_iteration}`), Pe
    }

    function eK(ee) {
      var Me;
      return !!(null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.events) || void 0 === Me || null === (Me = Me.values) || void 0 === Me ? void 0 : Me.length)
    }
    const MK = (ee, Me) => {
        if (!(ee => {
            try {
              new RegExp(ee)
            } catch (ee) {
              return !1
            }
            return !0
          })(Me)) return !1;
        try {
          return new RegExp(Me).test(ee)
        } catch (ee) {
          return !1
        }
      },
      PK = ee => ee.toLowerCase(),
      BK = {
        exact: (ee, Me) => Me.some((Me => ee.some((ee => Me === ee)))),
        is_not: (ee, Me) => Me.every((Me => ee.every((ee => Me !== ee)))),
        regex: (ee, Me) => Me.some((Me => ee.some((ee => MK(Me, ee))))),
        not_regex: (ee, Me) => Me.every((Me => ee.every((ee => !MK(Me, ee))))),
        icontains: (ee, Me) => Me.map(PK).some((Me => ee.map(PK).some((ee => Me.includes(ee))))),
        not_icontains: (ee, Me) => Me.map(PK).every((Me => ee.map(PK).every((ee => !Me.includes(ee))))),
        gt: (ee, Me) => Me.some((Me => {
          const Pe = parseFloat(Me);
          return !isNaN(Pe) && ee.some((ee => Pe > parseFloat(ee)))
        })),
        lt: (ee, Me) => Me.some((Me => {
          const Pe = parseFloat(Me);
          return !isNaN(Pe) && ee.some((ee => Pe < parseFloat(ee)))
        }))
      };

    function fK(ee, Me) {
      return !ee || Object.entries(ee).every((ee => {
        let [Pe, Be] = ee;
        const fe = null == Me ? void 0 : Me[Pe];
        if (null == fe) return !1;
        const Ee = BK[Be.operator];
        return !!Ee && Ee(Be.values.map(String), [String(fe)])
      }))
    }

    function EK(ee, Me, Pe) {
      return LF({
        distinct_id: ee,
        userPropertiesToSet: Me,
        userPropertiesToSetOnce: Pe
      })
    }
    const NK = "custom",
      QK = "i.posthog.com",
      FK = /^\/static\//,
      gK = ["/s/", "/e/", "/i/"];
    var UK = class {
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
        let Me = null === (ee = this.instance.config.ui_host) || void 0 === ee ? void 0 : ee.replace(/\/$/, "");
        return Me || (Me = this.apiHost.replace(`.${QK}`, ".posthog.com")), "https://app.posthog.com" === Me ? "https://us.posthog.com" : Me
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : NK), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ee) {
        if (!FK.test(ee)) return;
        const Me = this.instance.config.asset_host;
        return "string" == typeof Me && Me.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ee) {
        const Me = CF(ee);
        return Me ? Me.protocol + "//" + Me.host + Me.pathname : void 0
      }
      _prepareEndpoint(ee, Me, Pe) {
        if ("ui" === ee) return Pe;
        let Be = Pe;
        const fe = this.instance.config.rewriteRequestPath;
        if (fe) {
          var Ee;
          const ee = (null === (Ee = CF(Pe)) || void 0 === Ee ? void 0 : Ee.href) || Pe;
          Be = fe(new URL(ee)).toString()
        }
        if (fe && "api" === ee && gK.some((ee => 0 === Me.indexOf(ee)))) {
          const ee = this._urlKey(Be);
          if (ee) {
            const Me = this.apiHost;
            let Pe = this._ingestionEndpoints;
            (null == Pe ? void 0 : Pe.apiHost) === Me && Pe.rewriteRequestPath === fe || (Pe = {
              apiHost: Me,
              rewriteRequestPath: fe,
              urls: new Set
            }, this._ingestionEndpoints = Pe), Pe.urls.add(ee)
          }
        }
        return Be
      }
      isIngestionEndpoint(ee) {
        const Me = this._ingestionEndpoints,
          Pe = this._urlKey(ee);
        return (null == Me ? void 0 : Me.apiHost) === this.apiHost && Me.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Pe && Me.urls.has(Pe)
      }
      endpointFor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Me && (Me = "/" === Me[0] ? Me : `/${Me}`), "ui" === ee) return this._prepareEndpoint(ee, Me, this.uiHost + Me);
        if ("flags" === ee) return this._prepareEndpoint(ee, Me, this.flagsApiHost + Me);
        if ("assets" === ee) {
          const Pe = this._staticAssetHostOverride(Me);
          if (Pe) return this._prepareEndpoint(ee, Me, `${Pe}${Me}`)
        }
        if (this.region === NK) return this._prepareEndpoint(ee, Me, this.apiHost + Me);
        const Pe = QK + Me;
        switch (ee) {
          case "assets":
            return this._prepareEndpoint(ee, Me, `https://${this.region}-assets.${Pe}`);
          case "api":
            return this._prepareEndpoint(ee, Me, `https://${this.region}.${Pe}`)
        }
      }
    };
    const KK = CN("[Surveys]"),
      kK = ee => {
        try {
          const Me = (ee => ((ee, Me) => `seenSurvey_${function(ee){return ee.current_iteration&&ee.current_iteration>0?`${ee.id}_${ee.current_iteration}`:ee.id}(Me)}`)(0, ee))(ee);
          if (localStorage.getItem(Me)) return;
          localStorage.setItem(Me, "true")
        } catch (ee) {
          KK.error("Failed to persist survey seen state", ee)
        }
      },
      iK = [Sg, Ig, rg],
      dK = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: og
      },
      mK = CN("[PostHog ExternalIntegrations]"),
      OK = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var RK = class {
      constructor(ee) {
        this._instance = ee
      }
      _loadScript(ee, Me) {
        var Pe, Be;
        null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Be = Pe.loadExternalDependency) || void 0 === Be || Be.call(Pe, this._instance, ee, (ee => {
          if (ee) return mK.error("failed to load script", ee);
          Me()
        }))
      }
      startIfEnabledOrStop() {
        var ee;
        for (const [fe, Ee] of Object.entries(null !== (ee = this._instance.config.integrations) && void 0 !== ee ? ee : {})) {
          var Me, Pe, Be;
          Ee && !(null === (Me = QP.__PosthogExtensions__) || void 0 === Me || null === (Me = Me.integrations) || void 0 === Me ? void 0 : Me[fe]) && this._loadScript(OK[fe], (() => {
            var ee;
            null === (ee = QP.__PosthogExtensions__) || void 0 === ee || null === (ee = ee.integrations) || void 0 === ee || null === (ee = ee[fe]) || void 0 === ee || ee.start(this._instance)
          })), !Ee && (null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Pe = Pe.integrations) || void 0 === Pe ? void 0 : Pe[fe]) && (null === (Be = QP.__PosthogExtensions__) || void 0 === Be || null === (Be = Be.integrations) || void 0 === Be || null === (Be = Be[fe]) || void 0 === Be || Be.stop())
        }
      }
    };
    const uK = "autocapture",
      ZK = "featureFlags",
      SK = "logs",
      rK = "surveys";
    var IK = class {
        constructor(ee) {
          this._instance = ee
        }
        initialize() {}
        get(ee) {
          const Me = this._instance.persistence;
          if ("string" == typeof ee) return null == Me ? void 0 : Me.get_property(ee);
          const Pe = {};
          for (const Be of ee) {
            const ee = null == Me ? void 0 : Me.get_property(Be);
            DP(ee) || (Pe[Be] = ee)
          }
          return Pe
        }
        set(ee, Me) {
          var Pe;
          null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.register("string" == typeof ee ? {
            [ee]: Me
          } : ee)
        }
        remove(ee) {
          var Me;
          null === (Me = this._instance.persistence) || void 0 === Me || Me.unregister(ee)
        }
      },
      DK = class {
        constructor(ee) {
          this.instance = ee, this._logger = LN, this.kv = new IK(ee), this.onEvent = ee => Jg(this.instance._addCaptureHook(((Me, Pe) => {
            if (Pe) try {
              ee({
                event: Me,
                properties: Pe.properties
              })
            } catch (ee) {
              this._logger.error("Browser extension event listener failed", ee)
            }
          }))), this.onRemoteConfig = ee => {
            const Me = Me => {
                try {
                  ee(Me)
                } catch (ee) {
                  this._logger.error("Browser extension remote config listener failed", ee)
                }
              },
              Pe = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Me);
            return this.instance._lastRemoteConfig && Me(this.instance._lastRemoteConfig), Jg(Pe)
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
          const ee = this.instance.get_property(be);
          return "string" == typeof ee ? ee : void 0
        }
        get library() {
          return {
            name: Ee.LIB_NAME,
            version: Ee.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ee, Me;
          return null !== (ee = null === (Me = this.instance.persistence) || void 0 === Me ? void 0 : Me.get_initial_props()) && void 0 !== ee ? ee : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ee, Me, Pe, Be, fe;
            const Ee = null === (ee = this.instance.sessionManager) || void 0 === ee ? void 0 : ee.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Me = null == Ee ? void 0 : Ee.sessionId) && void 0 !== Me ? Me : "",
              windowId: null !== (Pe = null == Ee ? void 0 : Ee.windowId) && void 0 !== Pe ? Pe : "",
              sessionStartTimestamp: null !== (Be = null == Ee ? void 0 : Ee.sessionStartTimestamp) && void 0 !== Be ? Be : 0,
              lastActivityTimestamp: null !== (fe = null == Ee ? void 0 : Ee.lastActivityTimestamp) && void 0 !== fe ? fe : 0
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
          return SP(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ee) {
          let Me;
          switch (ee) {
            case ZK:
            case "featureFlagsCommon":
              Me = this.instance.featureFlags;
              break;
            case SK:
              Me = this.instance.logs;
              break;
            case rK:
              Me = this.instance.surveys;
              break;
            case uK:
              Me = this.instance.autocapture
          }
          return Me
        }
        capture(ee, Me, Pe) {
          Pe ? this.instance.capture(ee, Me, {
            timestamp: Pe.timestamp,
            uuid: Pe.uuid,
            $set: Pe.set,
            $set_once: Pe.setOnce
          }) : this.instance.capture(ee, Me)
        }
        registerDynamicEventProperties(ee) {
          return Jg(this.instance._registerExtensionEventProperties(ee))
        }
        sendRequest(ee) {
          var Me = this;
          return xP((function*(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Be;
            const fe = null !== (Be = Pe.target) && void 0 !== Be ? Be : "api",
              Ee = Me.instance.requestRouter.endpointFor(fe, ee),
              Ne = "api" === fe && "/i/v1/logs" === ee,
              Qe = {
                method: Pe.method,
                url: Pe.query ? bU(Ee, Pe.query) : Ee,
                data: Pe.body,
                headers: Pe.headers,
                timeout: Pe.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Pe.transport,
                compression: Pe.compression,
                compressionFallback: "flags" === Pe.target && "best-available" === Pe.compression ? gP.Base64 : void 0,
                timestampMode: Pe.sentAt
              };
            return Ne && (Qe.batchKey = "logs"), "sendBeacon" === Pe.transport ? (Me.instance._send_request(Qe), {
              statusCode: 202
            }) : new Promise((ee => {
              Qe.callback = ee, Me.instance._send_request(Qe)
            }))
          })).apply(this, arguments)
        }
      };
    const bK = {};
    let vK = 0;
    const nK = () => {},
      AK = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      aK = "Surveys module not available",
      oK = "sanitize_properties is deprecated. Use before_send instead",
      wK = "Invalid value for property_denylist config: ",
      JK = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      XK = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      lK = ee => "$" === ee.charAt(0) && !kP(XK, ee),
      GK = /^[A-Za-z0-9_-]{1,400}$/,
      VK = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      yK = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      LK = ["token", "distinct_id", nM],
      CK = "posthog",
      WK = ee => {
        const Me = {};
        return ee && "unset" !== ee ? ("2025-11-30" > ee || (Me.strictMinimumDuration = !0), "2026-05-30" > ee || (Me.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ee || (Me.streamNetworkBody = !0), "2026-08-30" > ee || (Me.captureJsonLd = !0), Me) : Me
      },
      YK = ee => {
        var Me;
        return Zf({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: cN(null == tM ? void 0 : tM.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: nK,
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
          debug: eP && bP(null == eP ? void 0 : eP.search) && -1 !== eP.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == jM || null === (Me = jM.location) || void 0 === Me ? void 0 : Me.protocol),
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
            LN.error("Bad HTTP status: " + ee.statusCode + " " + ee.text)
          },
          get_device_id: ee => ee,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: xM,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: nK
        }, (ee => ({
          rageclick: ee && ee >= "2026-05-30" ? {
            content_ignorelist: zQ,
            ignore_text_selection: !0
          } : !ee || "2025-11-30" > ee || {
            content_ignorelist: !0
          },
          capture_pageview: !ee || "2025-05-24" > ee || "history_change",
          session_recording: WK(ee),
          external_scripts_inject_target: ee && ee >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ee && ee >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ee && ee >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ee || "2026-05-30" > ee),
          detect_google_search_app: !(!ee || "2026-05-30" > ee),
          disable_capture_url_hashes: !(!ee || "2026-06-25" > ee),
          cookieWinsOnConflict: !(!ee || "unset" === ee || "2026-08-29" > ee)
        }))(ee))
      },
      TK = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      xK = ee => {
        const Me = {};
        for (const [fe, Ee] of TK) DP(ee[fe]) || (Me[Ee] = ee[fe]);
        const Pe = TN({}, Me, ee),
          Be = ee.__preview_external_dependency_versioned_paths;
        return DP(Be) || (DP(ee.strict_script_versioning) && (Pe.strict_script_versioning = !!Be), bP(Be) && DP(ee.asset_host) && (Pe.asset_host = Be)), ZP(ee.property_blacklist) && (DP(ee.property_denylist) ? Pe.property_denylist = ee.property_blacklist : ZP(ee.property_denylist) ? Pe.property_denylist = [...ee.property_blacklist, ...ee.property_denylist] : LN.error(wK + ee.property_denylist)), Pe
      };
    var HK = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ee) {
          LN.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ee
        }
      },
      qK = class ee {
        _removeExtension(ee) {
          if (!ee) return;
          const Me = this._extensions.indexOf(ee); - 1 !== Me && this._extensions.splice(Me, 1)
        }
        _replaceExtension(ee, Me) {
          var Pe;
          return this._removeExtension(ee), this._extensions.push(Me), null === (Pe = Me.initialize) || void 0 === Pe || Pe.call(Me), Me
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
          let Me, Pe, Be;
          ee ? (Me = `persistence is set to '${this.config.persistence}'`, Pe = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Be = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Me = "persistence is disabled (disable_persistence is true)", Pe = "on every page load", Be = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Me} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Pe}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Be}`)
        }
        _syncCookielessIdentity() {
          const ee = this.persistence;
          if (!ee || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ee.load(!0);
          const Me = this.get_distinct_id();
          if (!Me || "$posthog_cookieless" === Me) {
            const Me = this.config.get_device_id(fQ());
            this.register({
              distinct_id: Me,
              $device_id: Me
            }), ee.set_property(uM, YM)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ee, Me;
          return null !== (ee = null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.hasLoadedFlags) && void 0 !== ee && ee
        }
        get flagsEndpointWasHit() {
          var ee, Me;
          return null !== (ee = null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.hasLoadedFlags) && void 0 !== ee && ee
        }
        constructor() {
          var Me;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new HK, this._personProcessingSetOncePropertiesSent = !1, this.version = Ee.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new zU, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = YK(), this.SentryIntegration = AF, this.sentryIntegration = ee => function(ee, Me) {
            const Pe = nF(ee, Me);
            return {
              name: vF,
              processEvent: ee => Pe(ee)
            }
          }(this, ee), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new xU(this), this.pageViewManager = new aF(this), this.rateLimiter = new yg(this), this.requestRouter = new UK(this), this.consent = new nQ(this), this.externalIntegrations = new RK(this);
          const Pe = null !== (Me = ee.__defaultExtensionClasses) && void 0 !== Me ? Me : {};
          this.featureFlags = Pe.featureFlags && new Pe.featureFlags(this), this.toolbar = Pe.toolbar && new Pe.toolbar(this), this.surveys = Pe.surveys && new Pe.surveys(this), this.conversations = Pe.conversations && new Pe.conversations(this), this.logs = Pe.logs && new Pe.logs(this), this.metrics = Pe.metrics && new Pe.metrics(this), this.experiments = Pe.experiments && new Pe.experiments(this), this.exceptions = Pe.exceptions && new Pe.exceptions(this), this.people = {
            set: (ee, Me, Pe) => {
              const Be = bP(ee) ? {
                [ee]: Me
              } : ee;
              this.setPersonProperties(Be), null == Pe || Pe({})
            },
            set_once: (ee, Me, Pe) => {
              const Be = bP(ee) ? {
                [ee]: Me
              } : ee;
              this.setPersonProperties(void 0, Be), null == Pe || Pe({})
            }
          }, this.on("eventCaptured", (ee => LN.info(`send "${null==ee?void 0:ee.event}"`, ee)))
        }
        init(Me, Pe, Be) {
          if (Be && Be !== CK) {
            var fe;
            const Ee = null !== (fe = bK[Be]) && void 0 !== fe ? fe : new ee;
            return Ee._init(Me, Pe, Be), bK[Be] = Ee, bK[CK][Be] = Ee, Ee
          }
          return this._init(Me, Pe, Be)
        }
        _init(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          var Be, fe, Ne;
          const Qe = bP(ee) ? ee.trim() : "";
          if (!Qe) return LN.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Fe;
          if (this.__loaded) return Qe !== (null === (Fe = this.config) || void 0 === Fe ? void 0 : Fe.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Qe}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = YK(Me.defaults), Me.debug = this._checkLocalStorageForDebug(Me.debug), this._originalUserConfig = Me, this._triggered_notifs = [], Me.person_profiles ? this._initialPersonProfilesConfig = Me.person_profiles : Me.process_person && (this._initialPersonProfilesConfig = Me.process_person);
          const ge = YK(Me.defaults),
            Ue = xK(Me),
            Ke = TN({}, ge, Ue, {
              name: Pe,
              token: Qe
            });
          rP(ge.rageclick) && rP(Ue.rageclick) && (Ke.rageclick = TN({}, ge.rageclick, Ue.rageclick)), rP(ge.session_recording) && rP(Ue.session_recording) && (Ke.session_recording = TN({}, ge.session_recording, Ue.session_recording)), this.set_config(Ke), this.config.on_xhr_error && LN.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Me.disable_compression ? void 0 : Rg.GZipJS;
          const ke = this._is_persistence_disabled(),
            ie = !this._inCookielessMode();
          if (this.persistence = new Og(this.config, ke, !0, ie), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Og(Zf(Zf({}, this.config), {}, {
              persistence: "sessionStorage"
            }), ke, !1, ie), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !ke && vQ._is_supported()) {
            const ee = vQ._parse(this._sessionRegisteredPropertiesStorageKey);
            ZP(ee) && ee.forEach((ee => {
              bP(ee) && this._sessionRegisteredPropKeys.add(ee)
            }))
          } else vQ._remove(this._sessionRegisteredPropertiesStorageKey);
          const de = Zf({}, this.persistence.props),
            me = Zf({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new WU(((ee, Me) => this._send_retriable_request(ee, Me)), this.config.request_queue_config), this._retryQueue = new TU(this), this.__request_queue = [];
          const Oe = this._inCookielessMode();
          Oe || (this.sessionManager = new jU(this), this.sessionPropsManager = new qU(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ee, Me, Pe) => {
            ((null == Pe ? void 0 : Pe.activityTimeout) || (null == Pe ? void 0 : Pe.sessionPastMaximumLength) || (null == Pe ? void 0 : Pe.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (LN.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Oe)
          }), 0)) : (LN.info("Initializing extensions synchronously"), this._initExtensions(Oe)), Ee.DEBUG = Ee.DEBUG || this.config.debug, Ee.DEBUG && LN.info("Starting in debug mode", {
            this: this,
            config: Me,
            thisC: Zf({}, this.config),
            p: de,
            s: me
          }), this.config.identity_distinct_id && !(null === (Be = Me.bootstrap) || void 0 === Be ? void 0 : Be.distinctID) && (Me.bootstrap = Zf(Zf({}, Me.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Re = null === (fe = Me.bootstrap) || void 0 === fe ? void 0 : fe.distinctID;
          if (this._hasStableInitialDistinctId = !!Re && !vP(Re), null === (Ne = Me.bootstrap) || void 0 === Ne ? void 0 : Ne.distinctID) {
            const ee = Me.bootstrap.distinctID,
              Pe = this.get_distinct_id(),
              Be = this.persistence.get_property(uM);
            if (Me.bootstrap.isIdentifiedID && null != Pe && Pe !== ee && "anonymous" === Be) this.identify(ee);
            else if (Me.bootstrap.isIdentifiedID && null != Pe && Pe !== ee && "identified" === Be) LN.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Pe = this.config.get_device_id(fQ()),
                Be = Me.bootstrap.isIdentifiedID ? Pe : ee;
              this.persistence.set_property(uM, Me.bootstrap.isIdentifiedID ? TM : YM), this.register({
                distinct_id: ee,
                $device_id: Be
              })
            }
          }
          if (Oe) this.register_once({
            distinct_id: vM,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ee = this.config.get_device_id(fQ());
            this.register_once({
              distinct_id: ee,
              $device_id: ee
            }, ""), this.persistence.set_property(uM, YM)
          }
          return jN(jM, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), jN(jM, "pageshow", (() => {
            var ee;
            this._isPageUnloading = !1, this._isShutdown || null === (ee = this._retryQueue) || void 0 === ee || ee.resume()
          })), Me.segment ? bF(this, (() => this._loaded())) : this._loaded(), SP(this.config._onCapture) && this.config._onCapture !== nK && (LN.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ee => this.config._onCapture(ee.event, ee)))), this.config.ip && LN.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return hU.apply(this, arguments)
          }().then((ee => {
            ee && this.register({
              [ve]: ee
            })
          })).catch(nK), this
        }
        _isSharedExtension(ee) {
          const Me = ee;
          return bP(Me.name) && SP(Me.setup)
        }
        _enrollExtension(ee, Me) {
          var Pe = this;
          this._isSharedExtension(ee) ? Me.push(xP((function*() {
            try {
              yield ee.setup(Pe._getBrowserClientAdapter())
            } catch (Pe) {
              LN.error(`Failed to set up extension "${ee.name}"`, Pe);
              try {
                var Me;
                yield null === (Me = ee.dispose) || void 0 === Me ? void 0 : Me.call(ee)
              } catch (Me) {
                LN.error(`Failed to dispose extension "${ee.name}"`, Me)
              }
            }
          }))) : this._extensions.push(ee)
        }
        _enrollFeatureFlags() {
          var Me, Pe, Be, fe = this;
          const Ee = null !== (Me = null === (Pe = this.config.__extensionClasses) || void 0 === Pe ? void 0 : Pe.featureFlags) && void 0 !== Me ? Me : null === (Be = ee.__defaultExtensionClasses) || void 0 === Be ? void 0 : Be.featureFlags;
          var Ne, Qe, Fe;
          if (Ee)
            if (this.featureFlags && this.featureFlags instanceof Ee || (null === (Ne = this._featureFlagsReloadingUnsubscribe) || void 0 === Ne || Ne.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Ee(this)), SP(this.featureFlags.onReloading) && SP(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ee = this.featureFlags;
                xP((function*() {
                  try {
                    yield ee.setup(fe._getBrowserClientAdapter())
                  } catch (Me) {
                    LN.error("Failed to set up feature flags", Me);
                    const Be = fe._featureFlagsReloadingUnsubscribe;
                    fe._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Be || Be()
                    } catch (ee) {
                      LN.error("Failed to unsubscribe feature flag reloading", ee)
                    }
                    try {
                      yield ee.dispose()
                    } catch (ee) {
                      LN.error("Failed to dispose feature flags", ee)
                    }
                  }
                }))()
              }
            } else null === (Qe = (Fe = this.featureFlags).initialize) || void 0 === Qe || Qe.call(Fe)
        }
        _initExtensions(Me) {
          const Pe = performance.now(),
            Be = Zf(Zf({}, ee.__defaultExtensionClasses), this.config.__extensionClasses),
            fe = [];
          var Ee, Ne, Qe, Fe, ge, Ue, Ke, ke;
          Be.exceptions && this._extensions.push(this.exceptions = null !== (Ee = this.exceptions) && void 0 !== Ee ? Ee : new Be.exceptions(this)), Be.historyAutocapture && this._extensions.push(this.historyAutocapture = new Be.historyAutocapture(this)), Be.tracingHeaders && this._extensions.push(this.tracingHeaders = new Be.tracingHeaders(this)), Be.siteApps && this._extensions.push(this.siteApps = new Be.siteApps(this)), Be.sessionRecording && !Me && this._extensions.push(this.sessionRecording = new Be.sessionRecording(this)), this.config.disable_scroll_properties || fe.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Be.autocapture && this._enrollExtension(this.autocapture = new Be.autocapture(this), fe), Be.surveys && this._enrollExtension(this.surveys = null !== (Ne = this.surveys) && void 0 !== Ne ? Ne : new Be.surveys(this), fe), Be.logs && this._enrollExtension(this.logs = null !== (Qe = this.logs) && void 0 !== Qe ? Qe : new Be.logs(this), fe), Be.metrics && this._extensions.push(this.metrics = null !== (Fe = this.metrics) && void 0 !== Fe ? Fe : new Be.metrics(this)), Be.conversations && this._extensions.push(this.conversations = null !== (ge = this.conversations) && void 0 !== ge ? ge : new Be.conversations(this)), Be.productTours && this._extensions.push(this.productTours = new Be.productTours(this)), Be.heatmaps && this._extensions.push(this.heatmaps = new Be.heatmaps(this)), Be.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Be.webVitalsAutocapture(this)), Be.exceptionObserver && this._extensions.push(this.exceptionObserver = new Be.exceptionObserver(this)), Be.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Be.deadClicksAutocapture(this, rF)), Be.toolbar && this._extensions.push(this.toolbar = null !== (Ue = this.toolbar) && void 0 !== Ue ? Ue : new Be.toolbar(this)), Be.experiments && this._extensions.push(this.experiments = null !== (Ke = this.experiments) && void 0 !== Ke ? Ke : new Be.experiments(this)), Be.webMCP && this._extensions.push(this.webMCP = null !== (ke = this.webMCP) && void 0 !== ke ? ke : new Be.webMCP(this)), this._extensions.forEach((ee => {
            ee.initialize && fe.push((() => {
              var Me;
              null === (Me = ee.initialize) || void 0 === Me || Me.call(ee)
            }))
          })), fe.push((() => {
            if (this._pendingRemoteConfig) {
              const ee = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Me => {
                var Pe;
                return null === (Pe = Me.onRemoteConfig) || void 0 === Pe ? void 0 : Pe.call(Me, ee)
              }))
            }
          })), this._processInitTaskQueue(fe, Pe)
        }
        _processInitTaskQueue(ee, Me) {
          for (; ee.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Me >= 30 && ee.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ee, Me)
            }), 0));
            const Pe = ee.shift();
            if (Pe) try {
              Pe()
            } catch (ee) {
              LN.error("Error initializing extension:", ee)
            }
          }
          const Pe = Math.round(performance.now() - Me);
          this.register_for_session({
            [AM]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [aM]: Pe
          }), this.config.__preview_deferred_init_extensions && LN.info(`PostHog extensions initialized (${Pe}ms)`)
        }
        _onRemoteConfig(ee) {
          if (!tM || !tM.body) return LN.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ee)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ee), this._lastRemoteConfig = ee, this.compression = void 0, ee.ok) {
            var Me;
            const Pe = ee.config;
            Pe.supportedCompression && !this.config.disable_compression && (this.compression = kP(Pe.supportedCompression, Rg.GZipJS) ? Rg.GZipJS : kP(Pe.supportedCompression, Rg.Base64) ? Rg.Base64 : void 0), (null === (Me = Pe.analytics) || void 0 === Me ? void 0 : Me.endpoint) && (this.analyticsDefaultEndpoint = Pe.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : xM
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ee), this._extensions.forEach((Me => {
            var Pe;
            return null === (Pe = Me.onRemoteConfig) || void 0 === Pe ? void 0 : Pe.call(Me, ee)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ee) {
            LN.critical("`loaded` function failed", ee)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == eP ? void 0 : eP.hostname)) {
            const ee = eP.hostname,
              Me = this.config.internal_or_test_user_hostname;
            ("string" == typeof Me ? ee === Me : Me.test(ee)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Cg(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ee;
          this.is_capturing() && this.config.request_batching && (null === (ee = this._requestQueue) || void 0 === ee || ee.enable())
        }
        _dom_loaded() {
          this.is_capturing() && WN(this.__request_queue, (ee => this._send_retriable_request(ee))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ee, Me, Pe, Be, fe, Ee;
          this._isPageUnloading = !0, null === (ee = this.surveys) || void 0 === ee || null === (Me = ee.handlePageUnload) || void 0 === Me || Me.call(ee), null === (Pe = this.metrics) || void 0 === Pe || Pe.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(zM), null === (Be = this.logs) || void 0 === Be || Be.flushLogs("sendBeacon"), null === (fe = this._requestQueue) || void 0 === fe || fe.unload(), null === (Ee = this._retryQueue) || void 0 === Ee || Ee.unload()) : this._shouldCapturePageleave() && this.capture(zM, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ee) {
          CU(this, ee)
        }
        _send_retriable_request(ee, Me) {
          this._retryQueue ? this._retryQueue.retriableRequest(ee, Me) : this._send_request(Me ? Zf(Zf({}, ee), {}, {
            transport: Me
          }) : ee)
        }
        _execute_array(ee) {
          vK++;
          try {
            let Me;
            const Pe = [],
              Be = [],
              fe = [];
            WN(ee, (ee => {
              if (ee)
                if (Me = ee[0], ZP(Me)) fe.push(ee);
                else if (SP(ee)) try {
                ee.call(this)
              } catch (Me) {
                LN.error("Error executing queued PostHog call", ee, Me)
              } else ZP(ee) && "alias" === Me ? Pe.push(ee) : ZP(ee) && -1 !== Me.indexOf("capture") && SP(this[Me]) ? fe.push(ee) : Be.push(ee)
            }));
            const Ee = function(ee, Me) {
              WN(ee, (function(ee) {
                try {
                  if (ZP(ee[0])) {
                    let Pe = Me;
                    YN(ee, (function(ee) {
                      Pe = Pe[ee[0]].apply(Pe, ee.slice(1))
                    }))
                  } else Me[ee[0]].apply(Me, ee.slice(1))
                } catch (Me) {
                  LN.error("Error executing queued PostHog call", ee, Me)
                }
              }))
            };
            Ee(Pe, this), Ee(Be, this), Ee(fe, this)
          } finally {
            vK--
          }
        }
        push(Me) {
          if (vK > 0 && ZP(Me) && bP(Me[0])) {
            const Pe = ee.prototype[Me[0]];
            SP(Pe) && Pe.apply(this, Me.slice(1))
          } else this._execute_array([Me])
        }
        get _facebookClickIdChannel() {
          return {
            property: ae,
            persistenceKey: oe,
            cookieName: "_fbc",
            pattern: VK,
            register: (ee, Me) => {
              var Pe;
              return null === (Pe = this.persistence) || void 0 === Pe ? void 0 : Pe.register({
                [oe]: {
                  value: ee,
                  delivered: Me
                }
              })
            },
            unregister: () => {
              var ee;
              return null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.unregister(oe)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: we,
            persistenceKey: Je,
            cookieName: "_fbp",
            pattern: yK,
            register: (ee, Me) => {
              var Pe;
              return null === (Pe = this.persistence) || void 0 === Pe ? void 0 : Pe.register({
                [Je]: {
                  value: ee,
                  delivered: Me
                }
              })
            },
            unregister: () => {
              var ee;
              return null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.unregister(Je)
            }
          }
        }
        _getPersistedMetaIdentifier(ee) {
          var Me;
          const Pe = null === (Me = this.persistence) || void 0 === Me ? void 0 : Me.get_property(ee.persistenceKey);
          return bP(Pe) && ee.pattern.test(Pe) ? {
            value: Pe,
            delivered: !1
          } : rP(Pe) && bP(Pe.value) && ee.pattern.test(Pe.value) ? {
            value: Pe.value,
            delivered: !0 === Pe.delivered
          } : void 0
        }
        _storeMetaIdentifier(ee, Me, Pe) {
          return Me === (null == Pe ? void 0 : Pe.value) ? {
            value: Me,
            pending: !Pe.delivered
          } : (ee.register(Me, !1), {
            value: Me,
            pending: !0
          })
        }
        _readMetaCookie(ee) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Me = hN(ee.cookieName);
          return bP(Me) && ee.pattern.test(Me) ? Me : void 0
        }
        _updateFacebookClickId(ee, Me, Pe, Be) {
          if (!this.persistence) return;
          const fe = this._facebookClickIdChannel;
          this.persistence.refreshKey(fe.persistenceKey);
          const Ee = this._getPersistedMetaIdentifier(fe);
          if (Be) return void fe.unregister();
          if (Pe) return bP(Me) && VK.test(Me) ? this._storeMetaIdentifier(fe, Me, Ee) : void fe.unregister();
          const Ne = bP(ee) && GK.test(ee) ? ee : void 0,
            Qe = this._readMetaCookie(fe);
          return Qe && ((ee, Me, Pe) => {
            const Be = ee.split(".");
            if (Me) return Be[3] === Me;
            if (!Pe) return !0;
            const fe = Pe.value.split(".");
            return Be[3] === fe[3] || Number(Be[2]) > Number(fe[2])
          })(Qe, Ne, Ee) ? this._storeMetaIdentifier(fe, Qe, Ee) : Ne ? (null == Ee ? void 0 : Ee.value.split(".")[3]) === Ne ? {
            value: Ee.value,
            pending: !Ee.delivered
          } : this._storeMetaIdentifier(fe, `fb.1.${Date.now()}.${Ne}`, Ee) : Ee ? {
            value: Ee.value,
            pending: !Ee.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ee, Me, Pe) {
          if (!this.persistence) return;
          const Be = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Be.persistenceKey);
          const fe = this._getPersistedMetaIdentifier(Be);
          if (Pe) return void Be.unregister();
          if (Me) return bP(ee) && yK.test(ee) ? this._storeMetaIdentifier(Be, ee, fe) : void Be.unregister();
          const Ee = this._readMetaCookie(Be);
          return Ee ? this._storeMetaIdentifier(Be, Ee, fe) : fe ? {
            value: fe.value,
            pending: !fe.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ee, Me) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ee.persistenceKey);
          const Pe = this._getPersistedMetaIdentifier(ee);
          (null == Pe ? void 0 : Pe.value) !== Me || Pe.delivered || ee.register(Me, !0)
        }
        capture(ee, Me, Pe) {
          var Be, fe;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void LN.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (DP(ee) || !bP(ee)) return void LN.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ee && this._inCookielessMode()) return;
          const Ee = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Ee && !this.config.__preview_capture_bot_pageviews) return;
          const Ne = (null == Pe ? void 0 : Pe.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Ne ? void 0 : Ne.isRateLimited) return void LN.critical("This capture call is ignored due to client rate limiting.");
          let Qe;
          (null == Me ? void 0 : Me.$current_url) && !bP(null == Me ? void 0 : Me.$current_url) && (LN.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Me || delete Me.$current_url), "$exception" !== ee || (null == Pe ? void 0 : Pe._originatedFromCaptureException) || LN.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Qe = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Fe = new Date,
            ge = (null == Pe ? void 0 : Pe.timestamp) || Fe,
            Ue = Ff(null == Pe ? void 0 : Pe.uuid, fQ);
          let Ke = {
            uuid: Ue,
            event: ee,
            properties: this.calculateEventProperties(ee, Me || {}, ge, Ue)
          };
          "$pageview" === ee && this.config.__preview_capture_bot_pageviews && Ee && (Ke.event = "$bot_pageview", Ke.properties.$browser_type = "bot"), Ne && (Ke.properties.$lib_rate_limit_remaining_tokens = Ne.remainingTokens);
          const ke = "$feature_flag_called" === ee && !1 === Ke.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Pe ? void 0 : Pe.$set) && !ke && (Ke.$set = null == Pe ? void 0 : Pe.$set);
          const ie = rP(null == Me ? void 0 : Me.$set) ? Me.$set : void 0,
            de = ZP(null == Me ? void 0 : Me.$unset) ? Me.$unset : [],
            me = (null == Pe ? void 0 : Pe.$unset) || [],
            Oe = ee => {
              var Me;
              const Be = !!(null == Pe ? void 0 : Pe.$set) && ee in Pe.$set;
              return {
                hasProvided: Be || !!ie && ee in ie,
                provided: Be ? null == Pe || null === (Me = Pe.$set) || void 0 === Me ? void 0 : Me[ee] : null == ie ? void 0 : ie[ee],
                unset: -1 !== de.indexOf(ee) || -1 !== me.indexOf(ee)
              }
            },
            Re = Oe(ae),
            ue = Oe(we),
            Ze = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Re.hasProvided,
              update: this._updateFacebookClickId(null == Qe ? void 0 : Qe.fbclid, Re.provided, Re.hasProvided, Re.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: ue.hasProvided,
              update: this._updateFacebookBrowserId(ue.provided, ue.hasProvided, ue.unset)
            }];
          for (const {
              channel: ae,
              hasProvided: we,
              update: Je
            }
            of Ze) Je && !0 === Ke.properties.$process_person_profile && Je.pending && !we && !ke && (Ke.$set = Zf({
            [ae.property]: Je.value
          }, Ke.$set));
          const Se = null == Pe ? void 0 : Pe.$unset;
          Se && (Ke.$unset = Se);
          const re = ke ? void 0 : this._calculate_set_once_properties(null == Pe ? void 0 : Pe.$set_once, ee !== cM, ee === pM);
          if (re && (Ke.$set_once = re), (null == Pe ? void 0 : Pe._noTruncate) || (Ie = this.config.properties_string_max_length, Ke = function(ee, Me) {
              const Pe = new Set;
              return function ee(Be, fe) {
                if (Be !== Object(Be)) return Me ? Me(Be) : Be;
                if (Pe.has(Be)) return;
                let Ee;
                if (Pe.add(Be), ZP(Be)) Ee = [], WN(Be, (Me => {
                  Ee.push(ee(Me))
                }));
                else {
                  const Me = {};
                  YN(VP(Be) ? zN(Be) : Be, ((Be, fe) => {
                    Pe.has(Be) || (Me[fe] = ee(Be, fe))
                  })), Ee = Me
                }
                return Ee
              }(ee)
            }(Ke, (ee => bP(ee) ? ee.slice(0, Ie) : ee))), Ke.timestamp = ge, DP(null == Pe ? void 0 : Pe.timestamp) || (Ke.properties.$event_time_override_provided = !0, Ke.properties.$event_time_override_system_time = Fe), ke && (Ke.properties = function(ee) {
              let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Pe = {},
                Be = Me => {
                  void 0 !== ee[Me] && (Pe[Me] = ee[Me])
                };
              return RE.forEach(Be), Me.forEach(Be), Pe
            }(Ke.properties, LK)), ee === bg || ee === vg) {
            const Pe = null == Me ? void 0 : Me[ng],
              Be = null == Me ? void 0 : Me[Ag];
            kK({
              id: Pe,
              current_iteration: Be
            }), Ke.$set = Zf(Zf({}, Ke.$set), {}, {
              [tU({
                id: Pe,
                current_iteration: Be
              }, ee === vg ? "responded" : "dismissed")]: !0
            })
          } else ee === Dg && (Ke.$set = Zf(Zf({}, Ke.$set), {}, {
            [ag]: (new Date).toISOString()
          }));
          var Ie;
          if (ee === Xg) {
            const ee = null == Me ? void 0 : Me[Gg];
            ee && (Ke.$set = Zf(Zf({}, Ke.$set), {}, {
              [`${lg}/${ee}`]: (new Date).toISOString()
            }))
          }
          const De = Zf(Zf({}, Ke.properties.$set), Ke.$set);
          if (IP(De) || this.setPersonPropertiesForFlags(De), !AP(this.config.before_send)) {
            const ee = this._runBeforeSend(Ke);
            if (!ee) return;
            Ke = ee, Ke.uuid = Ff(Ke.uuid, fQ)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && lK(ee) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const be = Ze.filter((ee => {
            let {
              channel: Me,
              update: Pe
            } = ee;
            var Be, fe, Ee;
            const Ne = null !== (Be = null === (fe = Ke.$set) || void 0 === fe ? void 0 : fe[Me.property]) && void 0 !== Be ? Be : rP(null === (Ee = Ke.properties) || void 0 === Ee ? void 0 : Ee.$set) ? Ke.properties.$set[Me.property] : void 0;
            return (null == Pe ? void 0 : Pe.pending) && Ne === Pe.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Ke);
          const ve = null !== (Be = null == Pe ? void 0 : Pe._url) && void 0 !== Be ? Be : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ne = "recordings" === (null == Pe ? void 0 : Pe._batchKey) || /\/s\/(?:\?|$)/.test(ve),
            Ae = Zf(Zf(Zf({
              method: "POST",
              url: ve,
              data: Ke,
              compression: "best-available",
              preferSyncCompression: null == Pe ? void 0 : Pe.send_instantly,
              timestampMode: ne ? "body" : "capture-body",
              batchKey: null == Pe ? void 0 : Pe._batchKey
            }, ne && (null === (fe = Ke.properties) || void 0 === fe ? void 0 : fe.$session_id) ? {
              batchGroup: Ke.properties.$session_id + (Ke.properties.$window_id ? `-${Ke.properties.$window_id}` : "")
            } : {}), (null == Pe ? void 0 : Pe.transport) ? {
              transport: Pe.transport
            } : {}), be.length ? {
              fireCallbackOnDrop: !0,
              callback: ee => {
                if (ee.statusCode >= 200 && 300 > ee.statusCode)
                  for (const {
                      channel: Me,
                      update: Pe
                    }
                    of be) this._markMetaIdentifierDelivered(Me, Pe.value)
              }
            } : {});
          if (!this.config.request_batching || Pe && !(null == Pe ? void 0 : Pe._batchKey) || (null == Pe ? void 0 : Pe.send_instantly)) {
            var oe;
            let ee;
            !Ae.transport && !Ae.callback && IP(null !== (oe = this.config.request_headers) && void 0 !== oe ? oe : {}) && this._isPageUnloading && (ee = "sendBeacon"), this._send_retriable_request(Ae, ee)
          } else this._requestQueue.enqueue(Ae);
          return Ke
        }
        _addCaptureHook(ee) {
          return this.on("eventCaptured", (Me => ee(Me.event, Me)))
        }
        getExtension(ee) {
          var Me;
          return null === (Me = this._browserClientAdapter) || void 0 === Me ? void 0 : Me.getExtension(ee)
        }
        _getBrowserClientAdapter() {
          var ee;
          return null !== (ee = this._browserClientAdapter) && void 0 !== ee ? ee : this._browserClientAdapter = new DK(this)
        }
        _registerExtensionEventProperties(ee) {
          this._extensionEventPropertyProducers.push(ee);
          let Me = !0;
          return () => {
            if (!Me) return;
            Me = !1;
            const Pe = this._extensionEventPropertyProducers.indexOf(ee); - 1 !== Pe && this._extensionEventPropertyProducers.splice(Pe, 1)
          }
        }
        _processCookieIdentityChange() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Me, Pe, Be;
          return !!(null === (Me = this.persistence) || void 0 === Me ? void 0 : Me.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Be = this.sessionPersistence) || void 0 === Be || Be.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Pe = this.featureFlags) || void 0 === Pe || Pe.reset(), ee && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ee, Me, Pe, Be, Ee) {
          if (Pe = Pe || new Date, !this.persistence || !this.sessionPersistence) return Me;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Ne = Ee ? void 0 : this.persistence.remove_event_timer(ee);
          let Qe = Zf({}, Me);
          if (Qe.token = this.config.token, Qe.$config_defaults = this.config.defaults, this._inCookielessMode() && (Qe[nM] = !0), "$snapshot" === ee) {
            const ee = Zf(Zf({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Qe.distinct_id = ee.distinct_id, (!bP(Qe.distinct_id) && !aP(Qe.distinct_id) || vP(Qe.distinct_id)) && LN.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Qe
          }
          const Fe = function(ee, Me, Pe) {
            let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Ee, Ne, Qe, Fe;
            if (!EP) return {};
            const ge = ee ? [...xF, ...Me || []] : [],
              [Ue, Ke] = jB(EP),
              [ke, ie] = function(ee) {
                for (let Me = 0; ef.length > Me; Me++) {
                  const [Pe, Be, fe] = ef[Me], Ee = ee.match(Pe);
                  if (Ee) {
                    const Me = fe && ee.match(fe) || Ee;
                    return [Be, (null == Me ? void 0 : Me[1]) || ""]
                  }
                }
                return ["", ""]
              }(EP),
              de = function() {
                const ee = "u" > typeof navigator ? navigator : void 0;
                return (null == ee ? void 0 : ee.brave) ? {
                  brave: !0
                } : {}
              }(),
              me = {};
            DP(Pe) || (me.detectGoogleSearchApp = Pe);
            const Oe = {},
              Re = null === (Ee = navigator) || void 0 === Ee || null === (Ee = Ee.userAgentData) || void 0 === Ee ? void 0 : Ee.platform,
              ue = null === (Ne = navigator) || void 0 === Ne ? void 0 : Ne.maxTouchPoints,
              Ze = null == jM || null === (Qe = jM.screen) || void 0 === Qe ? void 0 : Qe.width,
              Se = null == jM || null === (Fe = jM.screen) || void 0 === Fe ? void 0 : Fe.height,
              re = null == jM ? void 0 : jM.devicePixelRatio;
            DP(Re) || (Oe.userAgentDataPlatform = Re), DP(ue) || (Oe.maxTouchPoints = ue), DP(Ze) || (Oe.screenWidth = Ze), DP(Se) || (Oe.screenHeight = Se), DP(re) || (Oe.devicePixelRatio = re);
            const Ie = TN(qN({
              $os: Ue,
              $os_version: Ke,
              $browser: qB(EP, navigator.vendor, de, me),
              $webview_app: ke,
              $webview_app_version: ie,
              $device: sB(EP),
              $device_type: hB(EP, Oe),
              $timezone: lF(),
              $timezone_offset: Bg()
            }), {
              $current_url: YF(Be ? Uf(null == eP ? void 0 : eP.href) : null == eP ? void 0 : eP.href, ge, qF),
              $host: null == eP ? void 0 : eP.host,
              $pathname: null == eP ? void 0 : eP.pathname,
              $raw_user_agent: EP.length > 1e3 ? EP.substring(0, 997) + "..." : EP,
              $browser_version: pB(EP, navigator.vendor, de, me),
              $browser_language: sF(),
              $browser_language_prefix: hF(),
              $screen_height: null == jM ? void 0 : jM.screen.height,
              $screen_width: null == jM ? void 0 : jM.screen.width,
              $viewport_height: null == jM ? void 0 : jM.innerHeight,
              $viewport_width: null == jM ? void 0 : jM.innerWidth,
              $lib: fe.LIB_NAME,
              $lib_version: fe.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return fe.SDK_DIST_CHANNEL && (Ie.$sdk_dist_channel = fe.SDK_DIST_CHANNEL), Ie
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ee,
              windowId: Me
            } = this.sessionManager.checkAndGetSessionAndWindowId(Ee, Pe.getTime(), !0);
            Qe.$session_id = ee, Qe.$window_id = Me
          }
          this.sessionPropsManager && TN(Qe, this.sessionPropsManager.getSessionProps());
          try {
            var ge;
            if (this.sessionRecording) {
              const Me = this.sessionRecording.sdkDebugProperties,
                Pe = !this._replayDebugPropertiesPaused && lK(ee);
              for (const ee in Me)(Pe || kP(JK, ee)) && (Qe[ee] = Me[ee])
            }
            Qe.$sdk_debug_retry_queue_size = null === (ge = this._retryQueue) || void 0 === ge ? void 0 : ge.length
          } catch (ee) {
            Qe.$sdk_debug_error_capturing_properties = String(ee)
          }
          let Ue;
          if (this.requestRouter.region === NK && (Qe.$lib_custom_api_host = this.config.api_host), Ue = "$pageview" !== ee || Ee ? "$pageleave" !== ee || Ee ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Pe) : this.pageViewManager.doPageView(Pe, Be), Qe = TN(Qe, Ue), "$pageview" === ee && tM && (Qe.title = tM.title), !DP(Ne)) {
            const ee = Pe.getTime() - Ne;
            Qe.$duration = parseFloat((ee / 1e3).toFixed(3))
          }
          EP && this.config.opt_out_useragent_filter && (Qe.$browser_type = this._is_bot() ? "bot" : "browser");
          const Ke = this.persistence.properties(),
            ke = this.sessionPersistence.properties(),
            ie = Qe.$groups,
            de = Ke.$groups;
          rP(ie) && !IP(ie) && (Qe.$groups = Zf(Zf({}, rP(de) ? de : {}), ie)), YN(["$referrer", "$referring_domain"], (ee => {
            ee in Ke && delete ke[ee]
          }));
          const me = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const fe of this._extensionEventPropertyProducers.slice()) try {
              TN(me, fe())
            } catch (ee) {
              LN.error("Failed to produce browser extension event properties", ee)
            }
          Qe = TN({}, Fe, Ke, ke, Zf(Zf({}, me), Qe)), Qe.$is_identified = this._isIdentified(), ZP(this.config.property_denylist) ? YN(this.config.property_denylist, (function(ee) {
            delete Qe[ee]
          })) : LN.error(wK + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Oe = this.config.sanitize_properties;
          Oe && (LN.error(oK), Qe = Oe(Qe, ee));
          const Re = this._hasPersonProcessing();
          return Qe.$process_person_profile = Re, Re && !Ee && this._requirePersonProcessing("_calculate_event_properties"), Qe
        }
        _calculate_set_once_properties(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Be;
          if (!this.persistence || !this._hasPersonProcessing()) return ee;
          if (this._personProcessingSetOncePropertiesSent && !Pe) return ee;
          const fe = this.persistence.get_initial_props(),
            Ee = null === (Be = this.sessionPropsManager) || void 0 === Be ? void 0 : Be.getSetOnceProps();
          let Ne = TN({}, fe, Ee || {}, ee || {});
          const Qe = this.config.sanitize_properties;
          return Qe && (LN.error(oK), Ne = Qe(Ne, "$set_once")), Me && (this._personProcessingSetOncePropertiesSent = !0), IP(Ne) ? void 0 : Ne
        }
        register(ee, Me) {
          var Pe;
          null === (Pe = this.persistence) || void 0 === Pe || Pe.register(ee, Me)
        }
        register_once(ee, Me, Pe) {
          var Be;
          null === (Be = this.persistence) || void 0 === Be || Be.register_once(ee, Me, Pe)
        }
        register_for_session(ee) {
          var Me, Pe;
          null === (Me = this.persistence) || void 0 === Me || Me.syncCookieProperties(), this._processCookieIdentityChange(), null === (Pe = this.sessionPersistence) || void 0 === Pe || Pe.register(ee), Object.keys(ee).forEach((ee => this._sessionRegisteredPropKeys.add(ee))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ee) {
          var Me;
          null === (Me = this.persistence) || void 0 === Me || Me.unregister(ee)
        }
        unregister_for_session(ee) {
          var Me;
          null === (Me = this.sessionPersistence) || void 0 === Me || Me.unregister(ee), this._sessionRegisteredPropKeys.delete(ee), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ee, Me) {
          this.register({
            [ee]: Me
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ee => {
            var Me;
            null === (Me = this.sessionPersistence) || void 0 === Me || Me.unregister(ee)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ee;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ee = this.sessionPersistence) || void 0 === ee ? void 0 : ee._disabled) || !vQ._is_supported()) return void vQ._remove(this._sessionRegisteredPropertiesStorageKey);
          const Me = [];
          this._sessionRegisteredPropKeys.forEach((ee => Me.push(ee))), Me.length > 0 ? vQ._set(this._sessionRegisteredPropertiesStorageKey, Me) : vQ._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ee, Me) {
          var Pe;
          return null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.getFeatureFlag(ee, Me)
        }
        getFeatureFlagPayload(ee) {
          var Me;
          return null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.getFeatureFlagPayload(ee)
        }
        getFeatureFlagResult(ee, Me) {
          var Pe;
          return null === (Pe = this.featureFlags) || void 0 === Pe ? void 0 : Pe.getFeatureFlagResult(ee, Me)
        }
        getAllFeatureFlags() {
          var ee, Me;
          return null !== (ee = null === (Me = this.featureFlags) || void 0 === Me ? void 0 : Me.getAllFeatureFlags()) && void 0 !== ee ? ee : []
        }
        isFeatureEnabled(ee, Me) {
          var Pe, Be;
          return null !== (Pe = null === (Be = this.featureFlags) || void 0 === Be ? void 0 : Be.isFeatureEnabled(ee, Me)) && void 0 !== Pe ? Pe : null == Me ? void 0 : Me.defaultValue
        }
        reloadFeatureFlags() {
          var ee;
          null === (ee = this.featureFlags) || void 0 === ee || ee.reloadFeatureFlags()
        }
        updateFlags(ee, Me, Pe) {
          var Be;
          null === (Be = this.featureFlags) || void 0 === Be || Be.updateFlags(ee, Me, Pe)
        }
        updateEarlyAccessFeatureEnrollment(ee, Me, Pe) {
          var Be;
          null === (Be = this.featureFlags) || void 0 === Be || Be.updateEarlyAccessFeatureEnrollment(ee, Me, Pe)
        }
        getEarlyAccessFeatures(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          var Be;
          return null === (Be = this.featureFlags) || void 0 === Be ? void 0 : Be.getEarlyAccessFeatures(ee, Me, Pe)
        }
        on(ee, Me) {
          return this._internalEventEmitter.on(ee, Me)
        }
        onFeatureFlags(ee) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ee) : (ee([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ee) {
          return this.surveys ? this.surveys.onSurveysLoaded(ee) : (ee([], {
            isLoaded: !1,
            error: aK
          }), () => {})
        }
        onSessionId(ee) {
          var Me, Pe;
          return null !== (Me = null === (Pe = this.sessionManager) || void 0 === Pe ? void 0 : Pe.onSessionId(ee)) && void 0 !== Me ? Me : () => {}
        }
        getSurveys(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ee, Me) : ee([], {
            isLoaded: !1,
            error: aK
          })
        }
        getActiveMatchingSurveys(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ee, Me) : ee([], {
            isLoaded: !1,
            error: aK
          })
        }
        onActiveMatchingSurveysChanged(ee) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ee) : (ee([], {
            isLoaded: !1,
            error: aK
          }), () => {})
        }
        renderSurvey(ee, Me) {
          var Pe;
          null === (Pe = this.surveys) || void 0 === Pe || Pe.renderSurvey(ee, Me)
        }
        displaySurvey(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dK;
          var Pe;
          null === (Pe = this.surveys) || void 0 === Pe || Pe.displaySurvey(ee, Me)
        }
        cancelPendingSurvey(ee) {
          var Me;
          null === (Me = this.surveys) || void 0 === Me || Me.cancelPendingSurvey(ee)
        }
        canRenderSurvey(ee) {
          var Me, Pe;
          return null !== (Me = null === (Pe = this.surveys) || void 0 === Pe ? void 0 : Pe.canRenderSurvey(ee)) && void 0 !== Me ? Me : {
            visible: !1,
            disabledReason: aK
          }
        }
        canRenderSurveyAsync(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Pe, Be;
          return null !== (Pe = null === (Be = this.surveys) || void 0 === Be ? void 0 : Be.canRenderSurveyAsync(ee, Me)) && void 0 !== Pe ? Pe : Promise.resolve({
            visible: !1,
            disabledReason: aK
          })
        }
        _validateIdentifyId(ee) {
          return !ee || vP(ee) ? (LN.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ee ? (LN.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ee.toLowerCase()) && !["undefined", "null"].includes(ee.toLowerCase()) || (LN.critical(`The string "${ee}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ee, Me, Pe) {
          if (!this.__loaded || !this.persistence) return LN.uninitializedWarning("posthog.identify");
          if (aP(ee) && (ee = ee.toString(), LN.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ee)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Be = this.get_distinct_id(),
            fe = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Be,
            Ee = this._processCookieIdentityChange(!1),
            Ne = this.persistence._beginCookieSyncSuppression();
          let Qe = !1;
          try {
            const Be = this.get_distinct_id();
            this.register({
              $user_id: ee
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Be
            }, ""), ee !== Be && ee !== this.get_property("__alias") && (this.unregister(ne), this.register({
              distinct_id: ee
            }));
            const Ne = (this.persistence.get_property("$user_state") || "anonymous") === YM,
              ge = ee !== Be,
              Ue = !ge && Ne;
            if (ge && Ne) {
              var Fe;
              const fe = this.config.reuseAnonymousId ? {
                distinct_id: ee
              } : {
                distinct_id: ee,
                $anon_distinct_id: Be
              };
              this.persistence.set_property(uM, TM), this.setPersonPropertiesForFlags({
                $set: Me || {},
                $set_once: Pe || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", fe, {
                $set: Me || {},
                $set_once: Pe || {}
              }) && (this._cachedPersonProperties = EK(ee, Me, Pe)), null === (Fe = this.featureFlags) || void 0 === Fe || Fe.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Be)
            } else if (Ue) {
              this.persistence.set_property(uM, TM);
              const Be = Me || {},
                fe = Pe || {};
              this.setPersonPropertiesForFlags({
                $set: Be,
                $set_once: fe
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Be,
                $set_once: fe
              }) && (this._cachedPersonProperties = EK(ee, Me, Pe))
            } else(Me || Pe) && this.setPersonProperties(Me, Pe);
            ge || fe || Ee ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Oe)) : Ue && (Me || Pe) && this.reloadFeatureFlags(), Qe = !0
          } finally {
            Ne && this.persistence._endCookieSyncSuppression(Qe)
          }
        }
        setPersonProperties(ee, Me) {
          if (!ee && !Me) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Pe = EK(this.get_distinct_id(), ee, Me);
          this._cachedPersonProperties !== Pe ? (this.setPersonPropertiesForFlags({
            $set: ee || {},
            $set_once: Me || {}
          }, !0), this.capture("$set", {
            $set: ee || {},
            $set_once: Me || {}
          }) && (this._cachedPersonProperties = Pe)) : LN.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ee) {
          var Me;
          const Pe = (ZP(ee) ? ee : [ee]).filter((ee => bP(ee) && ee.length > 0));
          0 !== Pe.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Me = this.featureFlags) || void 0 === Me || Me.unsetPersonPropertiesForFlags(Pe, !0), this.capture("$set", {
            $unset: Pe
          }), this._cachedPersonProperties = null)
        }
        group(ee, Me, Pe) {
          var Be;
          if (!ee || !Me) return void LN.error("posthog.group requires a group type and group key");
          null === (Be = this.persistence) || void 0 === Be || Be.syncCookieProperties(), this._processCookieIdentityChange();
          const fe = this.getGroups(),
            Ee = fe[ee] !== Me;
          if (Ee && this.resetGroupPropertiesForFlags(ee), this.register({
              $groups: Zf(Zf({}, fe), {}, {
                [ee]: Me
              })
            }), (Ee || Pe) && this._hasPersonProcessing()) {
            const Be = {
              $group_type: ee,
              $group_key: Me
            };
            Pe && (Be.$group_set = Pe), this.capture(cM, Be)
          }
          Pe && this.setGroupPropertiesForFlags({
            [ee]: Pe
          }), Ee && !Pe && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Pe;
          null === (Pe = this.featureFlags) || void 0 === Pe || Pe.setPersonPropertiesForFlags(ee, Me)
        }
        resetPersonPropertiesForFlags() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Me;
          null === (Me = this.featureFlags) || void 0 === Me || Me.resetPersonPropertiesForFlags(ee)
        }
        setGroupPropertiesForFlags(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Pe;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Pe = this.featureFlags) || void 0 === Pe || Pe.setGroupPropertiesForFlags(ee, Me))
        }
        resetGroupPropertiesForFlags(ee) {
          var Me;
          null === (Me = this.featureFlags) || void 0 === Me || Me.resetGroupPropertiesForFlags(ee)
        }
        reset(ee) {
          const Me = wP(ee) ? ee : null == ee ? void 0 : ee.resetDeviceID,
            Pe = wP(ee) || null == ee ? void 0 : ee.bootstrap;
          this._reset(Me, !1, Pe)
        }
        _reset(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          var Be, fe, Ee, Ne, Qe, Fe;
          if (LN.info("reset"), !this.__loaded) return LN.uninitializedWarning("posthog.reset");
          const ge = null == Pe ? void 0 : Pe.sessionID;
          this.config.bootstrap = Pe || (null === (Be = this._originalUserConfig) || void 0 === Be ? void 0 : Be.bootstrap) || {}, null === (fe = this.featureFlags) || void 0 === fe || null === (Ee = fe.updateConfig) || void 0 === Ee || Ee.call(fe, this.config, this._shouldDisableFlags());
          const Ue = this.get_property(be),
            Ke = this.get_property(ve),
            ke = this.get_property(He);
          null === (Ne = this.sessionRecording) || void 0 === Ne || Ne.flushBeforeIdentityReset();
          const ie = this.is_capturing();
          Me || this.consent.reset(), Me || !ie || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const de = null === (Qe = this.persistence) || void 0 === Qe || null === (Fe = Qe._beginCookieSyncSuppression) || void 0 === Fe ? void 0 : Fe.call(Qe),
            me = this._isConsentTransition;
          this._isConsentTransition = me || Me;
          let Oe = !1;
          try {
            var Re, ue, Ze, Se, re, Ie, De, ne, Ae, ae, oe, we, Je;
            if (null === (Re = this.persistence) || void 0 === Re || Re.clear(), null === (ue = this.sessionPersistence) || void 0 === ue || ue.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), DP(ke) || null === (ae = this.persistence) || void 0 === ae || ae.register({
                $session_recording_remote_config: ke
              }), null === (Ze = this.surveys) || void 0 === Ze || Ze.reset(), null === (Se = this.featureFlags) || void 0 === Se || Se.reset(), null === (re = this.conversations) || void 0 === re || re.reset(), null === (Ie = this.logs) || void 0 === Ie || Ie.reset(), null === (De = this.metrics) || void 0 === De || De.reset(), null === (ne = this.persistence) || void 0 === ne || ne.set_property("$user_state", "anonymous"), null === (Ae = this.sessionManager) || void 0 === Ae || Ae.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: vM,
              $device_id: null
            }, "");
            else {
              const Me = this.config.get_device_id(fQ());
              this.register_once({
                distinct_id: Me,
                $device_id: ee ? Me : Ue
              }, ""), ee || DP(Ke) || this.register({
                [ve]: Ke
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Pe && (Pe.distinctID && !this._inCookielessMode() && (null === (Je = this.persistence) || void 0 === Je || Je.set_property("$user_state", Pe.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Pe.distinctID
              })), null === (oe = this.featureFlags) || void 0 === oe || oe.initialize(), !AP(ge) && !(null === (we = this.sessionManager) || void 0 === we ? void 0 : we.setBootstrapSessionId(ge, !0)))) {
              const ee = Zf({}, Pe);
              delete ee.sessionID, this.config.bootstrap = ee
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Oe = !0
          } finally {
            var Xe, le;
            this._isConsentTransition = me, de && (null === (Xe = this.persistence) || void 0 === Xe || null === (le = Xe._endCookieSyncSuppression) || void 0 === le || le.call(Xe, Oe))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ee) {
          var Me = this;
          return xP((function*() {
            if (!Me.__loaded) return void LN.uninitializedWarning("posthog.shutdown");
            Me._isShutdown = !0, clearTimeout(Me._extensionInitTimeout), Me._extensionInitTimeout = void 0;
            const ee = Me._featureFlagsReloadingUnsubscribe;
            Me._featureFlagsReloadingUnsubscribe = void 0;
            for (const Pe of [() => {
                var ee;
                return null === (ee = Me.sessionRecording) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Me.logs) || void 0 === ee ? void 0 : ee.flushLogs("sendBeacon")
              }, () => {
                var ee;
                return null === (ee = Me.metrics) || void 0 === ee ? void 0 : ee.flush("sendBeacon")
              }, () => {
                var ee;
                return null === (ee = Me.metrics) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Me.logs) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Me.surveys) || void 0 === ee ? void 0 : ee.dispose()
              }, () => {
                var ee;
                return null === (ee = Me.autocapture) || void 0 === ee ? void 0 : ee.dispose()
              }, () => null == ee ? void 0 : ee(), () => {
                var ee;
                return null === (ee = Me._requestQueue) || void 0 === ee ? void 0 : ee.unload()
              }, () => {
                var ee;
                return null === (ee = Me._retryQueue) || void 0 === ee ? void 0 : ee.unload()
              }, () => {
                var ee;
                return null === (ee = Me.featureFlags) || void 0 === ee ? void 0 : ee.destroy()
              }, () => {
                var ee;
                return null === (ee = Me.persistence) || void 0 === ee ? void 0 : ee.destroy()
              }, () => {
                var ee;
                return null === (ee = Me.sessionPersistence) || void 0 === ee ? void 0 : ee.destroy()
              }]) try {
              const ee = Pe();
              ee && SP(ee.then) && ee.then(void 0, (ee => {
                LN.error("Error during shutdown", ee)
              }))
            } catch (ee) {
              LN.error("Error during shutdown", ee)
            }
          }))()
        }
        setIdentity(ee, Me) {
          var Pe;
          delete this.config.identity_claims, this.config.identity_distinct_id = ee, this.config.identity_hash = Me, this.alias(ee), null === (Pe = this.conversations) || void 0 === Pe || Pe._onIdentityChanged()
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
          var ee, Me;
          return null !== (ee = null === (Me = this.sessionManager) || void 0 === Me ? void 0 : Me.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ee ? ee : ""
        }
        get_session_replay_url(ee) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Me,
            sessionStartTimestamp: Pe
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Be = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Me}`);
          if ((null == ee ? void 0 : ee.withTimestamp) && Pe) {
            var fe;
            const Me = null !== (fe = ee.timestampLookBack) && void 0 !== fe ? fe : 10;
            if (!Pe) return Be;
            Be += `?t=${Math.max(Math.floor(((new Date).getTime()-Pe)/1e3)-Me,0)}`
          }
          return Be
        }
        alias(ee, Me) {
          return ee === this.get_property("$people_distinct_id") ? (LN.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (DP(Me) && (Me = this.get_distinct_id()), ee !== Me ? (this._register_single(ne, ee), this.capture("$create_alias", {
            alias: ee,
            distinct_id: Me
          })) : (LN.warn("alias matches current distinct_id - skipping api call."), this.identify(ee), -1)) : void 0
        }
        set_config(ee) {
          const Me = Zf({}, this.config);
          if (rP(ee)) {
            var Pe, Be, fe, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe;
            TN(this.config, xK(ee));
            const re = this._is_persistence_disabled();
            if (this.persistence) {
              const ee = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Re, ue;
              if (ee && this.sessionPersistence !== this.persistence && (null === (Re = this.sessionPersistence) || void 0 === Re || Re.remove(), null === (ue = this.sessionPersistence) || void 0 === ue || ue.destroy()), this.persistence.update_config(this.config, Me, re), ee) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Og(Zf(Zf({}, this.config), {}, {
                persistence: "sessionStorage"
              }), re, !1);
              else {
                var Ze;
                null === (Ze = this.sessionPersistence) || void 0 === Ze || Ze.update_config(Zf(Zf({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Zf(Zf({}, Me), {}, {
                  persistence: "sessionStorage"
                }), re)
              }
            }
            const Ie = this._checkLocalStorageForDebug(this.config.debug);
            var Se;
            wP(Ie) && (this.config.debug = Ie), wP(this.config.debug) && (this.config.debug ? (Ee.DEBUG = !0, KQ._is_supported() && KQ._set("ph_debug", !0), LN.info("set_config", {
              config: ee,
              oldConfig: Me,
              newConfig: Zf({}, this.config)
            })) : (Ee.DEBUG = !1, KQ._is_supported() && KQ._remove("ph_debug"))), null === (Pe = this.featureFlags) || void 0 === Pe || null === (Be = Pe.updateConfig) || void 0 === Be || Be.call(Pe, this.config, this._shouldDisableFlags()), null === (fe = this.exceptionObserver) || void 0 === fe || fe.onConfigChange(), null === (Ne = this.exceptions) || void 0 === Ne || Ne.onConfigChange(), null === (Qe = this.metrics) || void 0 === Qe || Qe.onConfigChange(), null === (Fe = this.webMCP) || void 0 === Fe || Fe.startIfEnabled(), null === (ge = this.sessionRecording) || void 0 === ge || ge.startIfEnabledOrStop(), null === (Ue = this.tracingHeaders) || void 0 === Ue || Ue.startIfEnabledOrStop(), null === (Ke = this.autocapture) || void 0 === Ke || Ke.startIfEnabled(), null === (ke = this.heatmaps) || void 0 === ke || ke.startIfEnabled(), ("capture_pageview" in ee || "disable_capture_url_hashes" in ee) && (null === (Se = this.historyAutocapture) || void 0 === Se || Se.startIfEnabledOrStop()), null === (ie = this.exceptionObserver) || void 0 === ie || ie.startIfEnabledOrStop(), null === (de = this.deadClicksAutocapture) || void 0 === de || de.startIfEnabledOrStop(), null === (me = this.surveys) || void 0 === me || me.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Oe = this.externalIntegrations) || void 0 === Oe || Oe.startIfEnabledOrStop(), !Me.segment && this.config.segment && this.persistence && bF(this, nK, !1)
          }
        }
        _overrideSDKInfo(ee, Me) {
          Ee.LIB_NAME = ee, Ee.LIB_VERSION = Me
        }
        startSessionRecording(ee) {
          const Me = !0 === ee,
            Pe = {
              sampling: Me || !!(null == ee ? void 0 : ee.sampling),
              linked_flag: Me || !!(null == ee ? void 0 : ee.linked_flag),
              url_trigger: Me || !!(null == ee ? void 0 : ee.url_trigger),
              event_trigger: Me || !!(null == ee ? void 0 : ee.event_trigger)
            };
          var Be, fe, Ee, Ne, Qe;
          Object.values(Pe).some(Boolean) && (null === (Be = this.sessionManager) || void 0 === Be || Be.checkAndGetSessionAndWindowId(), Pe.sampling && (null === (fe = this.sessionRecording) || void 0 === fe || fe.overrideSampling()), Pe.linked_flag && (null === (Ee = this.sessionRecording) || void 0 === Ee || Ee.overrideLinkedFlag()), Pe.url_trigger && (null === (Ne = this.sessionRecording) || void 0 === Ne || Ne.overrideTrigger("url")), Pe.event_trigger && (null === (Qe = this.sessionRecording) || void 0 === Qe || Qe.overrideTrigger("event"))), this.set_config({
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
        captureException(ee, Me) {
          try {
            if (!this.exceptions) return;
            const Pe = this.exceptions.buildProperties(ee, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Zf(Zf({}, Pe), Me))
          } catch (ee) {
            return
          }
        }
        addExceptionStep(ee, Me) {
          var Pe;
          null === (Pe = this.exceptions) || void 0 === Pe || Pe.addExceptionStep(ee, Me)
        }
        captureLog(ee) {
          var Me;
          null === (Me = this.logs) || void 0 === Me || Me.captureLog(ee)
        }
        get logger() {
          var Me, Pe;
          return null !== (Me = null === (Pe = this.logs) || void 0 === Pe ? void 0 : Pe.logger) && void 0 !== Me ? Me : ee._noopLogger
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
          var Me, Pe;
          return null !== (Me = null === (Pe = this.toolbar) || void 0 === Pe ? void 0 : Pe.loadToolbar(ee)) && void 0 !== Me && Me
        }
        get_property(ee) {
          var Me;
          return null === (Me = this.persistence) || void 0 === Me ? void 0 : Me.props[ee]
        }
        getSessionProperty(ee) {
          var Me;
          return null === (Me = this.sessionPersistence) || void 0 === Me ? void 0 : Me.props[ee]
        }
        toString() {
          var ee;
          let Me = null !== (ee = this.config.name) && void 0 !== ee ? ee : CK;
          return Me !== CK && (Me = "posthog." + Me), Me
        }
        _isIdentified() {
          var ee, Me;
          return "identified" === (null === (ee = this.persistence) || void 0 === ee ? void 0 : ee.get_property("$user_state")) || "identified" === (null === (Me = this.sessionPersistence) || void 0 === Me ? void 0 : Me.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ee, Me;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && IP(this.getGroups()) && !(null === (ee = this.persistence) || void 0 === ee || null === (ee = ee.props) || void 0 === ee ? void 0 : ee.__alias) && !(null === (Me = this.persistence) || void 0 === Me || null === (Me = Me.props) || void 0 === Me ? void 0 : Me.$epp))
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
          return "never" === this.config.person_profiles ? (LN.error(ee + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(bM, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ee = this.consent.isOptedOut();
          return this.config.disable_persistence || ee && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ee, Me;
          const Pe = this._is_persistence_disabled();
          var Be, fe, Ee;
          return this.is_capturing() || null === (Be = this.logs) || void 0 === Be || Be._onOptOut(), (null === (ee = this.persistence) || void 0 === ee ? void 0 : ee._disabled) !== Pe && (null === (fe = this.persistence) || void 0 === fe || fe.set_disabled(Pe)), (null === (Me = this.sessionPersistence) || void 0 === Me ? void 0 : Me._disabled) !== Pe && (null === (Ee = this.sessionPersistence) || void 0 === Ee || Ee.set_disabled(Pe)), this._persistSessionRegisteredPropKeys(), Pe
        }
        opt_in_capturing(Me) {
          var Pe;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Be, fe, Ee, Ne, Qe, Fe;
              null === (Be = this.sessionRecording) || void 0 === Be || Be.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (fe = this.sessionManager) || void 0 === fe || fe.destroy(), null === (Ee = this.pageViewManager) || void 0 === Ee || Ee.destroy(), this.sessionManager = new jU(this), this.pageViewManager = new aF(this), this.persistence && (this.sessionPropsManager = new qU(this, this.sessionManager, this.persistence));
              const Me = null !== (Ne = null === (Qe = this.config.__extensionClasses) || void 0 === Qe ? void 0 : Qe.sessionRecording) && void 0 !== Ne ? Ne : null === (Fe = ee.__defaultExtensionClasses) || void 0 === Fe ? void 0 : Fe.sessionRecording;
              var ge, Ue;
              Me && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Me(this)), this._lastRemoteConfig && (null === (ge = this.sessionRecording) || void 0 === ge || null === (Ue = ge.onRemoteConfig) || void 0 === Ue || Ue.call(ge, this._lastRemoteConfig)))
            }
            var Ke, ke;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Pe = this.sessionRecording) || void 0 === Pe || Pe.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Ke = this.surveys) || void 0 === Ke || Ke.loadIfEnabled()), (DP(null == Me ? void 0 : Me.captureEventName) || (null == Me ? void 0 : Me.captureEventName)) && this.capture(null !== (ke = null == Me ? void 0 : Me.captureEventName) && void 0 !== ke ? ke : "$opt_in", null == Me ? void 0 : Me.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else LN.warn(AK)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : LN.warn(AK)
        }
        _enterCookielessMode() {
          var ee, Me;
          const Pe = this.sessionRecording;
          null == Pe || Pe.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: vM,
            $device_id: null
          }), this._removeExtension(Pe), this.sessionRecording = void 0, null === (ee = this.sessionManager) || void 0 === ee || ee.destroy(), null === (Me = this.pageViewManager) || void 0 === Me || Me.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return hM ? sU(hM, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          tM && ("visible" === tM.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(qM, {
            title: tM.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (tM.removeEventListener(re, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), jN(tM, re, this._visibilityStateListener)))
        }
        debug(ee) {
          !1 === ee ? (null == jM || jM.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == jM || jM.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ee = this._originalUserConfig || {};
          return "advanced_disable_flags" in ee ? !!ee.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (LN.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ee, Me, Pe, Be, fe) {
            const Ee = Me in ee && !AP(ee[Me]),
              Ne = Pe in ee && !AP(ee[Pe]);
            return Ee ? ee[Me] : !!Ne && (fe && fe.warn(`Config field '${Pe}' is deprecated. Please use '${Me}' instead. The old field will be removed in a future major version.`), ee[Pe])
          }(ee, "advanced_disable_flags", "advanced_disable_decide", 0, LN)
        }
        _runBeforeSend(ee) {
          var Me;
          if (AP(this.config.before_send)) return ee;
          const Pe = Object.keys(null !== (Me = ee.properties) && void 0 !== Me ? Me : {}).filter(XP),
            Be = ZP(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let fe = ee;
          for (const Ee of Be) try {
            if (fe = Ee(fe), AP(fe)) {
              const Me = `Event '${ee.event}' was rejected in beforeSend function`;
              return JP(ee.event) ? LN.warn(`${Me}. This can cause unexpected behavior.`) : LN.info(Me), null
            }
            fe.properties && !IP(fe.properties) || LN.warn(`Event '${ee.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Me) {
            return LN.error(`Error in beforeSend function for event '${ee.event}':`, Me), null
          }
          for (const Ee of Pe)
            if (fe.properties && AP(fe.properties[Ee])) return LN.warn(`Event '${ee.event}' had its '${Ee}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return fe
        }
        getPageViewId() {
          var ee;
          return null === (ee = this.pageViewManager._currentPageview) || void 0 === ee ? void 0 : ee.pageViewId
        }
        captureTraceFeedback(ee, Me) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ee),
            $ai_feedback_text: Me
          })
        }
        captureTraceMetric(ee, Me, Pe) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ee),
            $ai_metric_name: Me,
            $ai_metric_value: String(Pe)
          })
        }
        _checkLocalStorageForDebug(ee) {
          const Me = wP(ee) && !ee,
            Pe = KQ._is_supported() && "true" === KQ._get("ph_debug");
          return !Me && (!!Pe || ee)
        }
      };
    qK.__defaultExtensionClasses = {}, qK._noopLogger = (() => {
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
      function(ee, Me) {
        for (let Pe = 0; Me.length > Pe; Pe++) ee.prototype[Me[Pe]] = HN(ee.prototype[Me[Pe]])
      }(qK, ["identify"]);
    var zK = class {
      constructor(ee) {
        this.disabled = !1 === ee;
        const Me = rP(ee) ? ee : {};
        this.thresholdPx = Me.threshold_px || 30, this.timeoutMs = Me.timeout_ms || 1e3, this.clickCount = Me.click_count || 3, this.clicks = []
      }
      isRageClick(ee, Me, Pe) {
        if (this.disabled) return !1;
        const Be = this.clicks[this.clicks.length - 1];
        if (Be && Math.abs(ee - Be.x) + Math.abs(Me - Be.y) < this.thresholdPx && this.timeoutMs > Pe - Be.timestamp) {
          if (this.clicks.push({
              x: ee,
              y: Me,
              timestamp: Pe
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ee,
          y: Me,
          timestamp: Pe
        }];
        return !1
      }
    };
    const pK = "$copy_autocapture",
      cK = CN("[AutoCapture]");

    function jK(ee, Me) {
      return Me.length > ee ? Me.slice(0, ee) + "..." : Me
    }

    function sK(ee) {
      if (ee.previousElementSibling) return ee.previousElementSibling;
      let Me = ee;
      do {
        Me = Me.previousSibling
      } while (Me && !oQ(Me));
      return Me
    }
    var hK = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ee) {
          var Me;
          if (!EF(ee)) return !0;
          const Pe = null !== (Me = this._refreshConfig().css_selector_ignorelist) && void 0 !== Me ? Me : HQ,
            Be = new Set;
          let fe = ee;
          for (; fe;) {
            if (Be.size >= 1e3 || Be.has(fe)) return !0;
            Be.add(fe);
            const ee = fe,
              Me = VQ(ee);
            if (kP(Me, "ph-no-capture") || kP(Me, "ph-sensitive") || NF(ee) || Pe.some((Me => YQ(ee, Me)))) return !0;
            const Ee = fe.parentNode;
            fe = XQ(Ee) ? Ee.host : Ee && oQ(Ee) ? Ee : null
          }
          return !1
        }
        _trackPointer(ee) {
          if (!this.isEnabled || "pointercancel" === ee.type) return void this._clearPointer();
          if ("pointerdown" === ee.type) {
            this._clearPointer();
            const Pe = CQ(ee);
            var Me;
            return void(ee.isPrimary && 0 === ee.button && !ee.ctrlKey && Pe && oQ(Pe) && (this._pointerDown = {
              target: Pe,
              excluded: this._isExcludedPointerTarget(Pe),
              id: ee.pointerId,
              x: ee.clientX,
              y: ee.clientY,
              released: !1,
              distinctId: null === (Me = this._client) || void 0 === Me ? void 0 : Me.distinctId
            }))
          }
          const Pe = this._pointerDown;
          Pe && (ee.pointerId !== Pe.id || Math.abs(ee.clientX - Pe.x) > 5 || Math.abs(ee.clientY - Pe.y) > 5 ? this._clearPointer() : "pointerup" === ee.type && (Pe.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ee) {
          var Me;
          const Pe = this._pointerDown;
          this._clearPointer();
          const Be = CQ(ee);
          if ((null == Pe ? void 0 : Pe.released) && Pe.target.isConnected && Pe.distinctId === (null === (Me = this._client) || void 0 === Me ? void 0 : Me.distinctId) && ee.pointerId === Pe.id && (ee.detail > 0 || "touch" === ee.pointerType || "pen" === ee.pointerType) && 0 === ee.button && 5 >= Math.abs(ee.clientX - Pe.x) && 5 >= Math.abs(ee.clientY - Pe.y) && Be && (wQ(Be, "html") || wQ(Be, "body"))) {
            var fe;
            if (Pe.excluded) return null;
            const ee = null !== (fe = this._refreshConfig().css_selector_ignorelist) && void 0 !== fe ? fe : HQ;
            return [Be, null == tM ? void 0 : tM.documentElement, null == tM ? void 0 : tM.body].some((Me => {
              if (!Me) return !1;
              const Pe = VQ(Me);
              return kP(Pe, "ph-no-capture") || kP(Pe, "ph-sensitive") || !EF(Me) || NF(Me) || ee.some((ee => YQ(Me, ee)))
            })) ? null : Pe.target
          }
        }
        constructor(ee) {
          this._configSource = ee, this.name = uK, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new zK(this._config.rageclick), this._elementSelectors = null
        }
        setup(ee) {
          this._compileUrlPatterns(), this._client = ee;
          const Me = ee.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Me.dispose() : (this._remoteConfigSubscription = Me, this.startIfEnabled())
        }
        dispose() {
          var ee;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ee, Me;
          return this._refreshConfig(), this._config.url_allowlist = null === (ee = this._config.url_allowlist) || void 0 === ee ? void 0 : ee.map((ee => new RegExp(ee))), this._config.url_ignorelist = null === (Me = this._config.url_ignorelist) || void 0 === Me ? void 0 : Me.map((ee => new RegExp(ee))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void cK.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!jM || !tM) return;
          const ee = this._domEventHandler = ee => {
            ee = ee || (null == jM ? void 0 : jM.event);
            try {
              if ("blur" === ee.type) return void this._clearPointer();
              if (0 === ee.type.indexOf("pointer")) return void this._trackPointer(ee);
              const Me = "click" === ee.type ? this._recoverClickTarget(ee) : void 0;
              if (nP(Me)) return;
              this._captureEvent(ee, "$autocapture", Me)
            } catch (ee) {
              cK.error("Failed to capture event", ee)
            }
          };
          if (jN(jM, "blur", ee), jN(tM, "submit", ee, {
              capture: !0
            }), jN(tM, "change", ee, {
              capture: !0
            }), jN(tM, "click", ee, {
              capture: !0
            }), YN(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Me => {
              jN(tM, Me, ee, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ee = this._copiedTextHandler = ee => {
              ee = ee || (null == jM ? void 0 : jM.event);
              try {
                this._captureEvent(ee, pK)
              } catch (ee) {
                cK.error("Failed to capture clipboard event", ee)
              }
            };
            jN(tM, "copy", ee, {
              capture: !0
            }), jN(tM, "cut", ee, {
              capture: !0
            }), jN(tM, "paste", ee, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == jM || jM.removeEventListener("blur", this._domEventHandler), YN(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ee => {
            null == tM || tM.removeEventListener(ee, this._domEventHandler, !0)
          })), null == tM || tM.removeEventListener("submit", this._domEventHandler, !0), null == tM || tM.removeEventListener("change", this._domEventHandler, !0), null == tM || tM.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == tM || tM.removeEventListener("copy", this._copiedTextHandler, !0), null == tM || tM.removeEventListener("cut", this._copiedTextHandler, !0), null == tM || tM.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ee) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ee.ok) return void this.startIfEnabled();
          const Me = ee.config;
          Me.elementsChainAsString && (this._elementsChainAsString = Me.elementsChainAsString);
          const Pe = Me.autocapture_opt_out;
          var Be;
          wP(Pe) && (null === (Be = this._client) || void 0 === Be || Be.kv.set("$autocapture_disabled_server_side", Pe), this._isDisabledServerSide = Pe), this.startIfEnabled()
        }
        setElementSelectors(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ee.size ? this._elementSelectorsByOwner.set(Me, new Set(ee)) : this._elementSelectorsByOwner.delete(Me);
          const Pe = new Set;
          this._elementSelectorsByOwner.forEach((ee => {
            ee.forEach((ee => Pe.add(ee)))
          })), this._elementSelectors = Pe
        }
        getElementSelectors(ee, Me) {
          var Pe;
          const Be = [];
          return null === (Pe = this._elementSelectors) || void 0 === Pe || Pe.forEach((Pe => {
            const fe = null == tM ? void 0 : tM.querySelectorAll(Pe);
            null == fe || fe.forEach((fe => {
              ee !== fe && Me !== fe || kP(Be, Pe) || Be.push(Pe)
            }))
          })), Be
        }
        get isEnabled() {
          var ee, Me;
          if (this._disposed) return !1;
          const Pe = null === (ee = this._client) || void 0 === ee ? void 0 : ee.kv.get(le),
            Be = this._isDisabledServerSide,
            fe = this._refreshConfig();
          if (!fe.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Ee = fe.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (nP(Be) && !wP(Pe) && !Ee) return !1;
          const Ne = null !== (Me = this._isDisabledServerSide) && void 0 !== Me ? Me : !!Pe;
          return !!fe.enabled && !Ne
        }
        _captureEvent(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Be = Pe || CQ(ee);
          JQ(Be) && (Be = Be.parentNode || null);
          const fe = this._compileUrlPatterns();
          var Ee;
          "$autocapture" === Me && "click" === ee.type && ee instanceof MouseEvent && fe.rageclick && (null === (Ee = this.rageclicks) || void 0 === Ee ? void 0 : Ee.isRageClick(ee.clientX, ee.clientY, ee.timeStamp || (new Date).getTime())) && PF(Be, fe.rageclick) && this._captureEvent(ee, "$rageclick", Pe);
          const Ne = Me === pK,
            Qe = Ne ? Zf(Zf({}, fe), {}, {
              dom_event_allowlist: void 0
            }) : fe;
          if (Be && function(ee, Me, Pe, Be, fe, Ee) {
              var Ne;
              if (!jM || BF(ee)) return !1;
              if ((null == Pe ? void 0 : Pe.url_allowlist) && !GQ(Pe.url_allowlist, Ee)) return !1;
              if ((null == Pe ? void 0 : Pe.url_ignorelist) && GQ(Pe.url_ignorelist, Ee)) return !1;
              if (null == Pe ? void 0 : Pe.dom_event_allowlist) {
                const ee = Pe.dom_event_allowlist;
                if (ee && !ee.some((ee => Me.type === ee))) return !1
              }
              const {
                parentIsUsefulElement: Qe,
                targetElementList: Fe
              } = fF(ee, Be);
              if (! function(ee, Me) {
                  const Pe = null == Me ? void 0 : Me.element_allowlist;
                  if (DP(Pe)) return !0;
                  for (const Be of ee)
                    if (Pe.some((ee => Be.tagName.toLowerCase() === ee))) return !0;
                  return !1
                }(Fe, Pe)) return !1;
              if (!TQ(Fe, null == Pe ? void 0 : Pe.css_selector_allowlist)) return !1;
              if (TQ(Fe, null !== (Ne = null == Pe ? void 0 : Pe.css_selector_ignorelist) && void 0 !== Ne ? Ne : HQ)) return !1;
              try {
                const Pe = jM.getComputedStyle(ee);
                if (Pe && "pointer" === Pe.getPropertyValue("cursor") && "click" === Me.type) return !0
              } catch (ee) {}
              const ge = ee.tagName.toLowerCase();
              switch (ge) {
                case "html":
                  return !1;
                case "form":
                  return (fe || ["submit"]).indexOf(Me.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (fe || ["change", "click"]).indexOf(Me.type) >= 0;
                default:
                  return Qe ? (fe || ["click"]).indexOf(Me.type) >= 0 : (fe || ["click"]).indexOf(Me.type) >= 0 && (WQ.indexOf(ge) > -1 || "true" === ee.getAttribute("contenteditable"))
              }
            }(Be, ee, Qe, Ne, Ne ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: fe.getCurrentUrl
              }
            })) {
            var Fe;
            const {
              props: Pe,
              explicitNoCapture: Ee,
              target: Ne
            } = function(ee, Me) {
              let {
                e: Pe,
                maskAllElementAttributes: Be,
                maskAllText: fe,
                elementAttributeIgnoreList: Ee,
                elementsChainAsString: Ne,
                disableCaptureUrlHashes: Qe
              } = Me;
              var Fe, ge;
              if (!oQ(ee)) return {
                props: {}
              };
              const Ue = [ee],
                Ke = new Set([ee]);
              let ke = ee;
              for (; ke.parentNode && !wQ(ke, "body") && 1e3 > Ue.length;)
                if (XQ(ke.parentNode)) {
                  const ee = ke.parentNode.host;
                  if (Ke.has(ee)) break;
                  Ke.add(ee), Ue.push(ee), ke = ee
                } else {
                  if (!oQ(ke.parentNode)) break;
                  if (Ke.has(ke.parentNode)) break;
                  Ke.add(ke.parentNode), Ue.push(ke.parentNode), ke = ke.parentNode
                } const ie = "click" === Pe.type && "http://www.w3.org/2000/svg" === ee.namespaceURI ? Ue.findIndex((ee => wQ(ee, "button") || wQ(ee, "a"))) : -1;
              ie > 0 && (fe = fe || Ue.slice(0, ie + 1).some((ee => !EF(ee) || NF(ee))));
              const de = [],
                me = {};
              let Oe, Re = !1,
                ue = !1;
              if (YN(Ue, (ee => {
                  const Me = EF(ee);
                  if (wQ(ee, "a") && !Be && !(null == Ee ? void 0 : Ee.includes("href"))) {
                    const Pe = ee.getAttribute("href");
                    Re = !!(Me && Pe && dF(Pe)) && (Qe ? Uf(Pe) : Pe)
                  }
                  kP(VQ(ee), "ph-no-capture") && (ue = !0), de.push(function(ee, Me, Pe, Be) {
                    let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Ee = ee.tagName.toLowerCase(),
                      Ne = {
                        tag_name: Ee
                      };
                    WQ.indexOf(Ee) > -1 && !Pe && (Ne.$el_text = "a" === Ee.toLowerCase() || "button" === Ee.toLowerCase() ? jK(1024, mF(ee)) : jK(1024, LQ(ee)));
                    const Qe = VQ(ee);
                    Me || (null == Be ? void 0 : Be.includes("class")) || 0 >= Qe.length || (Ne.classes = Qe.filter((function(ee) {
                      return "" !== ee
                    }))), YN(ee.attributes, (function(Pe) {
                      var Ee;
                      if ((!NF(ee) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Pe.name)) && !(null == Be ? void 0 : Be.includes(Pe.name)) && !Me && dF(Pe.value) && (!bP(Ee = Pe.name) || "_ngcontent" !== Ee.substring(0, 10) && "_nghost" !== Ee.substring(0, 7))) {
                        let ee = Pe.value;
                        "class" === Pe.name && (ee = lQ(ee).join(" ")), Ne["attr__" + Pe.name] = jK(1024, "href" === Pe.name && fe ? Uf(ee) : ee)
                      }
                    }));
                    let Fe = 1,
                      ge = 1,
                      Ue = ee;
                    for (; Ue = sK(Ue);) Fe++, Ue.tagName === ee.tagName && ge++;
                    return Ne.nth_child = Fe, Ne.nth_of_type = ge, Ne
                  }(ee, Be, fe, Ee, Qe)), YN(function(ee) {
                    if (!EF(ee)) return {};
                    const Me = {};
                    return YN(ee.attributes, (function(ee) {
                      if (ee.name && 0 === ee.name.indexOf("data-ph-capture-attribute")) {
                        const Pe = ee.name.replace("data-ph-capture-attribute-", ""),
                          Be = ee.value;
                        Pe && Be && dF(Be) && (Me[Pe] = Be)
                      }
                    })), Me
                  }(ee), ((ee, Me) => {
                    ({}).hasOwnProperty.call(me, Me) || (me[Me] = ee)
                  }))
                })), ue) return {
                props: {},
                explicitNoCapture: ue
              };
              if (ie > 0 && (ee = Ue[ie], de.splice(0, ie)), fe || (de[0].$el_text = wQ(ee, "a") || wQ(ee, "button") ? mF(ee) : LQ(ee)), Re) {
                var Ze, Se;
                de[0].attr__href = Re;
                const ee = null === (Ze = CF(Re)) || void 0 === Ze ? void 0 : Ze.host,
                  Me = null == jM || null === (Se = jM.location) || void 0 === Se ? void 0 : Se.host;
                ee && Me && ee !== Me && (Oe = Re)
              }
              return {
                props: TN((Ie = Pe.type, {
                  $event_type: Ie,
                  $ce_version: 1
                }), Ne ? {} : {
                  $elements: de
                }, {
                  $elements_chain: (re = de, ZP(re) ? function(ee) {
                    return ee.map((ee => {
                      var Me, Pe;
                      let Be = "";
                      if (ee.tag_name && (Be += ee.tag_name), ee.attr_class) {
                        ee.attr_class.sort();
                        for (const Me of ee.attr_class) Be += `.${Me.replace(/"/g,"")}`
                      }
                      const fe = Zf(Zf(Zf(Zf({}, ee.text ? {
                          text: ee.text
                        } : {}), {}, {
                          "nth-child": null !== (Me = ee.nth_child) && void 0 !== Me ? Me : 0,
                          "nth-of-type": null !== (Pe = ee.nth_of_type) && void 0 !== Pe ? Pe : 0
                        }, ee.href ? {
                          href: ee.href
                        } : {}), ee.attr_id ? {
                          attr_id: ee.attr_id
                        } : {}), ee.attributes),
                        Ee = {};
                      return xN(fe).sort(((ee, Me) => {
                        let [Pe] = ee, [Be] = Me;
                        return function(ee, Me) {
                          return Me > ee ? -1 : ee > Me ? 1 : 0
                        }(Pe, Be)
                      })).forEach((ee => {
                        let [Me, Pe] = ee;
                        return Ee[RF(Me.toString())] = RF(Pe.toString())
                      })), Be += ":", Be += xN(Ee).map((ee => {
                        let [Me, Pe] = ee;
                        return `${Me}="${Pe}"`
                      })).join(""), Be
                    })).join(";")
                  }(function(ee) {
                    return ee.map((ee => {
                      var Me, Pe;
                      const Be = {
                        text: null === (Me = ee.$el_text) || void 0 === Me ? void 0 : Me.slice(0, 400),
                        tag_name: ee.tag_name,
                        href: null === (Pe = ee.attr__href) || void 0 === Pe ? void 0 : Pe.slice(0, 2048),
                        attr_class: uF(ee),
                        attr_id: ee.attr__id,
                        nth_child: ee.nth_child,
                        nth_of_type: ee.nth_of_type,
                        attributes: {}
                      };
                      return xN(ee).filter((ee => {
                        let [Me] = ee;
                        return 0 === Me.indexOf("attr__")
                      })).forEach((ee => {
                        let [Me, Pe] = ee;
                        return Be.attributes[Me] = Pe
                      })), Be
                    }))
                  }(re)) : "")
                }, (null === (Fe = de[0]) || void 0 === Fe ? void 0 : Fe.$el_text) ? {
                  $el_text: null === (ge = de[0]) || void 0 === ge ? void 0 : ge.$el_text
                } : {}, Oe && "click" === Pe.type ? {
                  $external_click_url: Oe
                } : {}, me),
                target: ee
              };
              var re, Ie
            }(Be, {
              e: ee,
              maskAllElementAttributes: fe.maskAllElementAttributes,
              maskAllText: fe.maskAllText,
              elementAttributeIgnoreList: fe.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: fe.disableCaptureUrlHashes
            });
            if (Ee) return !1;
            const Qe = this.getElementSelectors(Be, Ne);
            if (Qe && Qe.length > 0 && (Pe.$element_selectors = Qe), Me === pK) {
              const Me = ee.type || "clipboard";
              if ("paste" !== Me) {
                var ge, Ue;
                const ee = null == jM || null === (ge = jM.getSelection()) || void 0 === ge ? void 0 : ge.toString(),
                  Me = yQ(ee);
                if (!Me) return !1;
                Pe.$selected_content = Me, Pe.$clipboard_text_length = null !== (Ue = null == ee ? void 0 : ee.length) && void 0 !== Ue ? Ue : 0
              }
              Pe.$copy_type = Me
            }
            return null === (Fe = this._client) || void 0 === Fe || Fe.capture(Me, Pe), !0
          }
        }
        isBrowserSupported() {
          return SP(null == tM ? void 0 : tM.querySelectorAll)
        }
      },
      tK = class {
        constructor(ee) {
          this._instance = ee
        }
        refresh(ee) {
          const Me = this._instance.config,
            Pe = rP(Me.autocapture) ? Me.autocapture : void 0;
          ee.enabled = !!Me.autocapture, ee.rageclick = Me.rageclick, ee.maskAllElementAttributes = Me.mask_all_element_attributes, ee.maskAllText = Me.mask_all_text, ee.disableCaptureUrlHashes = Me.disable_capture_url_hashes, ee.getCurrentUrl = Me.get_current_url, ee.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ee.url_allowlist = null == Pe ? void 0 : Pe.url_allowlist, ee.url_ignorelist = null == Pe ? void 0 : Pe.url_ignorelist, ee.dom_event_allowlist = null == Pe ? void 0 : Pe.dom_event_allowlist, ee.element_allowlist = null == Pe ? void 0 : Pe.element_allowlist, ee.css_selector_allowlist = null == Pe ? void 0 : Pe.css_selector_allowlist, ee.css_selector_ignorelist = null == Pe ? void 0 : Pe.css_selector_ignorelist, ee.element_attribute_ignorelist = null == Pe ? void 0 : Pe.element_attribute_ignorelist, ee.capture_copied_text = null == Pe ? void 0 : Pe.capture_copied_text
        }
      };
    const ek = CN("[ExceptionAutocapture]"),
      Mk = () => {},
      Pk = ee => {
        var Me;
        if (SP(ee)) return null !== (Me = ee.__posthog_layer__) && void 0 !== Me ? Me : ee.__rrweb_layer__
      };

    function Bk(ee, Me, Pe) {
      try {
        if (!(Me in ee)) return Mk;
        const Be = {
            next: ee[Me]
          },
          fe = Pe((function() {
            for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
            return Be.next.apply(this, Me)
          }));
        return SP(fe) && (fe.prototype = fe.prototype || {}, Object.defineProperties(fe, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Be
          }
        })), ee[Me] = fe, () => {
          if (ee[Me] === fe) return void(ee[Me] = Be.next);
          let Pe = ee[Me],
            Ee = Pk(Pe);
          for (; Ee;) {
            if (Ee.next === fe) return void(Ee.next = Be.next);
            Pe = Ee.next, Ee = Pk(Pe)
          }
        }
      } catch (ee) {
        return Mk
      }
    }
    const fk = CN("[TracingHeaders]"),
      Ek = CN("[Web Vitals]"),
      Nk = 9e5,
      Qk = ["CLS", "FCP", "INP", "LCP"],
      Fk = ["INP", "LCP"],
      gk = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Uk = "disabled",
      Kk = "lazy_loading",
      kk = CN("[SessionRecording]"),
      ik = [oM, wM, JM, XM, lM, GM, VM, yM, LM],
      dk = CN("[Heatmaps]");

    function mk(ee) {
      return rP(ee) && "clientX" in ee && "clientY" in ee && aP(ee.clientX) && aP(ee.clientY)
    }
    const Ok = CN("[Product Tours]"),
      Rk = ee => {
        var Me;
        return !ee.config.disable_product_tours && !!(null === (Me = ee.persistence) || void 0 === Me ? void 0 : Me.get_property(Ye))
      },
      uk = ["$set_once", "$set"],
      Zk = CN("[SiteApps]"),
      Sk = "Error while initializing PostHog app with config id ",
      rk = (ee, Me) => (null == ee ? void 0 : ee.then) ? ee.then(Me) : Me(ee),
      Ik = "SDK is not enabled or survey functionality is not yet loaded",
      Dk = "Disabled. Not loading surveys.";
    var bk = class {
      constructor(ee, Me) {
        this._configSource = ee, this._initialClientState = Me, this.name = rK, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ee => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ee.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), KK.warn("Remote config unavailable. Not loading surveys.");
          const Me = ee.config.surveys;
          if (AP(Me)) return KK.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = wP(Me) ? Me : Me.length > 0, KK.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ee => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Me => this._notifyActiveMatchingSurveyCallback(Me, ee)))
        }
      }
      setup(ee) {
        if (!this._disposed) return this._initializingClient = ee, rk(ee.kv.initialize(), (() => {
          if (this._initializingClient !== ee || this._disposed) return;
          this._initializingClient = void 0, this._client = ee;
          const Me = ee.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Me.dispose() : (this._remoteConfigSubscription = Me, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ee, Me, Pe, Be, fe;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, null === (Me = this._surveyEventReceiver) || void 0 === Me || Me.dispose(), this._surveyEventReceiver = null, null === (Pe = this._surveyManager) || void 0 === Pe || null === (Be = Pe.dispose) || void 0 === Be || Be.call(Pe), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ee => {
          ee.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (fe = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === fe || fe.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ee => clearTimeout(ee))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ee, Me;
        null === (ee = this._surveyManager) || void 0 === ee || null === (Me = ee.clearInMemoryInProgressSurveyState) || void 0 === Me || Me.call(ee);
        try {
          var Pe;
          null === (Pe = this._surveyEventReceiver) || void 0 === Pe || Pe.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ee = [];
          for (let Me = 0; Me < localStorage.length; Me++) {
            const Pe = localStorage.key(Me);
            ((null == Pe ? void 0 : Pe.startsWith("seenSurvey_")) || (null == Pe ? void 0 : Pe.startsWith("inProgressSurvey_"))) && ee.push(Pe)
          }
          ee.forEach((ee => localStorage.removeItem(ee)))
        } catch (ee) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ee = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void KK.info("Already initializing surveys, skipping...");
        if (ee.disableSurveys) return void KK.info(Dk);
        if (ee.cookielessMode && this._configSource.isOptedOut()) return void KK.info("Not loading surveys in cookieless mode without consent.");
        const Me = this._configSource.getExtensions();
        if (!Me) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (DP(this._isSurveysEnabled) && !ee.advancedEnableSurveys) return;
        const Pe = this._isSurveysEnabled || ee.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ee = Me.generateSurveys;
          if (ee) return this._completeSurveyInitialization(ee, Pe), void(this._isInitializingSurveys = !1);
          const Be = Me.loadExternalDependency;
          if (!Be) return this._handleSurveyLoadError(WM), void(this._isInitializingSurveys = !1);
          Be((ee => {
            try {
              if (this._disposed) return;
              const Me = this._configSource.getExtensions();
              ee || !(null == Me ? void 0 : Me.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ee) : this._completeSurveyInitialization(Me.generateSurveys, Pe)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ee) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ee), ee
        }
      }
      _completeSurveyInitialization(ee, Me) {
        var Pe, Be;
        if (this._disposed) return;
        this._surveyManager = ee(Me), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const fe = null === (Pe = null !== (Be = this._client) && void 0 !== Be ? Be : this._initialClientState) || void 0 === Pe ? void 0 : Pe.kv.get(NM);
        fe && this._registerEventOrActionBasedSurveys(fe), KK.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ee, Me) {
        this._surveyInitializationFailed = !0, KK.error(ee, Me), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((Me => Me !== ee))
        }
      }
      getSurveys(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Pe;
        const Be = null !== (Pe = this._client) && void 0 !== Pe ? Pe : this._initialClientState;
        if (!Be || this._disposed) return;
        if (this._config.disableSurveys) return KK.info(Dk), ee([]);
        const fe = Be.kv.get(NM);
        if (fe && !Me) return ee(fe, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Me => {
          let {
            surveys: Pe,
            context: Be
          } = Me;
          this._disposed || ee(Pe, Be)
        })).catch((ee => KK.error("Error in survey callback", ee)));
        const Ee = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Be.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ee => {
          try {
            return this._handleSurveyResponse(Be, ee)
          } catch (ee) {
            return KK.error("Error processing surveys response", ee), this._handleSurveyResponse(Be, {
              statusCode: 0,
              error: ee
            })
          }
        }), (ee => this._handleSurveyResponse(Be, {
          statusCode: 0,
          error: ee
        })));
        this._getSurveysInFlightPromise = Ee;
        const Ne = () => {
          this._getSurveysInFlightPromise === Ee && (this._getSurveysInFlightPromise = null)
        };
        Ee.then((Me => {
          Ne(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Me.context), ee(Me.surveys, Me.context))
        }), Ne).catch((ee => KK.error("Error in survey callback", ee)))
      }
      _sendSurveysRequest(ee, Me) {
        const Pe = this._client;
        return Pe ? Pe.sendRequest(ee, Me) : new Promise((ee => ee({
          statusCode: 0,
          error: new Error(Ik)
        })))
      }
      _handleSurveyResponse(ee, Me) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Ik
          }
        };
        const Pe = Me.statusCode;
        if (200 !== Pe || !Me.json) {
          const ee = `Surveys API could not be loaded, status: ${Pe}`;
          return 0 !== Pe ? KK.error(ee) : Me.error || KK.warn(ee), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ee
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Be = Me.json.surveys || [];
        return ee.kv.set({
          [NM]: Be,
          [QM]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Be), {
          surveys: Be,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ee) {
        var Me;
        const Pe = ee.filter((ee => function(ee) {
          return !(!ee.start_date || ee.end_date)
        }(ee) && (eK(ee) || function(ee) {
          var Me;
          return !!(null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.actions) || void 0 === Me || null === (Me = Me.values) || void 0 === Me ? void 0 : Me.length)
        }(ee))));
        null === (Me = this._surveyEventReceiver) || void 0 === Me || Me.replace(Pe)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ee, Me;
        const Pe = null === (ee = null !== (Me = this._client) && void 0 !== Me ? Me : this._initialClientState) || void 0 === ee ? void 0 : ee.kv.get(QM);
        return aP(Pe) && Date.now() - Pe > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return aP(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ee, Me) {
        var Pe;
        const Be = {
          id: ee,
          current_iteration: null !== (Pe = null == Me ? void 0 : Me.iteration) && void 0 !== Pe ? Pe : null
        };
        kK(Be);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ee) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ee) {
        for (const Me of this._surveyCallbacks) try {
          if (!ee.isLoaded) return Me([], ee);
          this.getSurveys(Me)
        } catch (ee) {
          KK.error("Error in survey callback", ee)
        }
      }
      getActiveMatchingSurveys(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!AP(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ee, Me);
        KK.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ee) {
        var Me, Pe;
        if (this._disposed) return () => {};
        const Be = {
          callback: ee,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Be), this._startActiveMatchingSurveyConditions();
        const fe = null === (Me = null !== (Pe = this._client) && void 0 !== Pe ? Pe : this._initialClientState) || void 0 === Me ? void 0 : Me.kv.get(NM);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !fe && !AP(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Be, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Be), () => {
          var ee;
          Be.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ee => ee !== Be)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ee = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ee || ee.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ee, Me, Pe;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ee = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ee || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Me = (Pe = this._configSource).onMatchingConditionsChanged) || void 0 === Me ? void 0 : Me.call(Pe, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ee, Me) {
        if (this._disposed || !ee.active) return;
        const Pe = ++ee.revision,
          Be = Be => {
            if (!this._disposed && ee.active && Pe === ee.revision) try {
              const Pe = null != Me ? Me : {
                  isLoaded: !0
                },
                fe = JSON.stringify([Be, Pe]);
              if (fe === ee.lastResult) return;
              ee.lastResult = fe, ee.callback(Be, Pe)
            } catch (ee) {
              KK.error("Error in active matching surveys callback", ee)
            }
          };
        try {
          Me && !Me.isLoaded ? Be([]) : this.getActiveMatchingSurveys(Be)
        } catch (ee) {
          KK.error("Error in active matching surveys callback", ee)
        }
      }
      _getSurveyById(ee) {
        let Me = null;
        return this.getSurveys((Pe => {
          var Be;
          Me = null !== (Be = Pe.find((Me => Me.id === ee))) && void 0 !== Be ? Be : null
        })), Me
      }
      _checkSurveyEligibility(ee) {
        if (AP(this._surveyManager)) return {
          eligible: !1,
          reason: Ik
        };
        const Me = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        return Me ? this._surveyManager.checkSurveyEligibility(Me) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ee) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (AP(this._surveyManager)) return {
          eligible: !1,
          reason: Ik
        };
        const Me = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        return Me ? this._surveyManager.checkSurveyRenderability(Me) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ee) {
        if (AP(this._surveyManager)) return KK.warn("init was not called"), {
          visible: !1,
          disabledReason: Ik
        };
        const Me = this._checkSurveyRenderability(ee);
        return {
          visible: Me.eligible,
          disabledReason: Me.reason
        }
      }
      canRenderSurveyAsync(ee, Me) {
        return AP(this._surveyManager) ? (KK.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Ik
        })) : new Promise((Pe => {
          this.getSurveys((Me => {
            var Be;
            const fe = null !== (Be = Me.find((Me => Me.id === ee))) && void 0 !== Be ? Be : null;
            if (fe) {
              const ee = this._checkSurveyRenderability(fe);
              Pe({
                visible: ee.eligible,
                disabledReason: ee.reason
              })
            } else Pe({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Me)
        }))
      }
      renderSurvey(ee, Me, Pe) {
        var Be;
        if (!this._configSource.isCapturing()) return;
        if (AP(this._surveyManager)) return void KK.warn("init was not called");
        const fe = "string" == typeof ee ? this._getSurveyById(ee) : ee;
        if (!(null == fe ? void 0 : fe.id)) return void KK.warn("Survey not found");
        if (!iK.includes(fe.type)) return void KK.warn(`Surveys of type ${fe.type} cannot be rendered in the app`);
        const Ee = null == tM ? void 0 : tM.querySelector(Me);
        if (Ee) {
          if (null === (Be = fe.appearance) || void 0 === Be ? void 0 : Be.surveyPopupDelaySeconds) {
            KK.info(`Rendering survey ${fe.id} with delay of ${fe.appearance.surveyPopupDelaySeconds} seconds`);
            const ee = setTimeout((() => {
              var Me, Be;
              this._renderTimeouts.delete(ee), !this._disposed && this._configSource.isCapturing() && (KK.info(`Rendering survey ${fe.id} with delay of ${null===(Me=fe.appearance)||void 0===Me?void 0:Me.surveyPopupDelaySeconds} seconds`), null === (Be = this._surveyManager) || void 0 === Be || Be.renderSurvey(fe, Ee, Pe), KK.info(`Survey ${fe.id} rendered`))
            }), 1e3 * fe.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ee)
          }
          this._surveyManager.renderSurvey(fe, Ee, Pe)
        } else KK.warn("Survey element not found")
      }
      displaySurvey(ee, Me) {
        var Pe;
        if (!this._configSource.isCapturing()) return;
        if (AP(this._surveyManager)) return void KK.warn("init was not called");
        const Be = this._getSurveyById(ee);
        if (!Be) return void KK.warn("Survey not found");
        let fe = Be;
        if ((null === (Pe = Be.appearance) || void 0 === Pe ? void 0 : Pe.surveyPopupDelaySeconds) && Me.ignoreDelay && (fe = Zf(Zf({}, Be), {}, {
            appearance: Zf(Zf({}, Be.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Me.displayType !== og && Me.initialResponses && KK.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Me.ignoreConditions) {
          const ee = this._checkSurveyEligibility(Be);
          if (!ee.eligible) return void KK.warn("Survey is not eligible to be displayed: ", ee.reason)
        }
        Me.displayType !== wg ? this._surveyManager.handlePopoverSurvey(fe, Me) : this.renderSurvey(fe, Me.selector, Me.properties)
      }
      cancelPendingSurvey(ee) {
        AP(this._surveyManager) ? KK.warn("init was not called") : this._surveyManager.cancelSurvey(ee)
      }
      handlePageUnload() {
        var ee, Me;
        null === (ee = this._surveyManager) || void 0 === ee || null === (Me = ee.handlePageUnload) || void 0 === Me || Me.call(ee)
      }
    };

    function vk(ee, Me, Pe) {
      if (AP(ee)) return !1;
      switch (Pe) {
        case "exact":
          return ee === Me;
        case "contains": {
          const Pe = Me.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Pe, "i").test(ee)
        }
        case "regex":
          try {
            return new RegExp(Me).test(ee)
          } catch (ee) {
            return !1
          }
        default:
          return !1
      }
    }
    var nk = class {
        constructor(ee) {
          this._instance = ee, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new zU, this._checkStep = (ee, Me) => this._checkStepEvent(ee, Me) && this._checkStepUrl(ee, Me) && this._checkStepElement(ee, Me) && this._checkStepProperties(ee, Me), this._checkStepEvent = (ee, Me) => !(null == Me ? void 0 : Me.event) || (null == ee ? void 0 : ee.event) === (null == Me ? void 0 : Me.event)
        }
        init() {
          var ee, Me;
          DP(null === (ee = this._instance) || void 0 === ee ? void 0 : ee._addCaptureHook) || (this._captureHookUnsubscribe = null === (Me = this._instance) || void 0 === Me ? void 0 : Me._addCaptureHook(((ee, Me) => {
            this.on(ee, Me)
          })))
        }
        dispose() {
          var ee, Me;
          null === (ee = this._captureHookUnsubscribe) || void 0 === ee || ee.call(this), this._captureHookUnsubscribe = void 0, null === (Me = this._instance) || void 0 === Me || null === (Me = Me.autocapture) || void 0 === Me || Me.setElementSelectors(new Set, this), this._debugEventEmitter = new zU
        }
        register(ee) {
          var Me, Pe;
          if (!DP(null === (Me = this._instance) || void 0 === Me ? void 0 : Me._addCaptureHook) && (ee.forEach((ee => {
              var Me;
              this._actionRegistry.add(ee), null === (Me = ee.steps) || void 0 === Me || Me.forEach((ee => {
                this._actionEvents.add((null == ee ? void 0 : ee.event) || "")
              }))
            })), null === (Pe = this._instance) || void 0 === Pe ? void 0 : Pe.autocapture)) {
            const ee = new Set;
            this._actionRegistry.forEach((Me => {
              var Pe;
              null === (Pe = Me.steps) || void 0 === Pe || Pe.forEach((Me => {
                (null == Me ? void 0 : Me.selector) && ee.add(Me.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ee, this)
          }
        }
        replace(ee) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ee)
        }
        on(ee, Me) {
          null != Me && 0 != ee.length && (this._actionEvents.has(ee) || this._actionEvents.has(Me.event)) && this._actionRegistry.forEach((ee => {
            this._checkAction(Me, ee) && this._debugEventEmitter.emit("actionCaptured", ee.name)
          }))
        }
        _addActionHook(ee) {
          this.onAction("actionCaptured", (Me => ee(Me)))
        }
        _checkAction(ee, Me) {
          if (null == (null == Me ? void 0 : Me.steps)) return !1;
          for (const Pe of Me.steps)
            if (this._checkStep(ee, Pe)) return !0;
          return !1
        }
        onAction(ee, Me) {
          return this._debugEventEmitter.on(ee, Me)
        }
        _checkStepUrl(ee, Me) {
          if (null == Me ? void 0 : Me.url) {
            var Pe;
            const Be = null == ee || null === (Pe = ee.properties) || void 0 === Pe ? void 0 : Pe.$current_url;
            if (!Be || "string" != typeof Be) return !1;
            if (!vk(Be, Me.url, Me.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ee, Me) {
          return !!this._checkStepHref(ee, Me) && !!this._checkStepText(ee, Me) && !!this._checkStepSelector(ee, Me)
        }
        _checkStepHref(ee, Me) {
          var Pe;
          if (!(null == Me ? void 0 : Me.href)) return !0;
          const Be = this._getElementsList(ee);
          if (Be.length > 0) return Be.some((ee => vk(ee.href, Me.href, Me.href_matching || "exact")));
          const fe = (null == ee || null === (Pe = ee.properties) || void 0 === Pe ? void 0 : Pe.$elements_chain) || "";
          return !!fe && vk(function(ee) {
            const Me = ee.match(/(?::|")href="(.*?)"/);
            return Me ? Me[1] : ""
          }(fe), Me.href, Me.href_matching || "exact")
        }
        _checkStepText(ee, Me) {
          var Pe;
          if (!(null == Me ? void 0 : Me.text)) return !0;
          const Be = this._getElementsList(ee);
          if (Be.length > 0) return Be.some((ee => vk(ee.text, Me.text, Me.text_matching || "exact") || vk(ee.$el_text, Me.text, Me.text_matching || "exact")));
          const fe = (null == ee || null === (Pe = ee.properties) || void 0 === Pe ? void 0 : Pe.$elements_chain) || "";
          return !!fe && (Ee = function(ee) {
            const Me = [],
              Pe = /(?::|")text="(.*?)"/g;
            let Be;
            for (; !AP(Be = Pe.exec(ee));) Me.includes(Be[1]) || Me.push(Be[1]);
            return Me
          }(fe), Ne = Me.text, Qe = Me.text_matching || "exact", Ee.some((ee => vk(ee, Ne, Qe))));
          var Ee, Ne, Qe
        }
        _checkStepSelector(ee, Me) {
          var Pe, Be;
          if (!(null == Me ? void 0 : Me.selector)) return !0;
          const fe = null == ee || null === (Pe = ee.properties) || void 0 === Pe ? void 0 : Pe.$element_selectors;
          if (null == fe ? void 0 : fe.includes(Me.selector)) return !0;
          const Ee = (null == ee || null === (Be = ee.properties) || void 0 === Be ? void 0 : Be.$elements_chain) || "";
          if (Me.selector_regex && Ee) try {
            return new RegExp(Me.selector_regex).test(Ee)
          } catch (ee) {
            return !1
          }
          return !1
        }
        _getElementsList(ee) {
          var Me;
          return null == (null == ee || null === (Me = ee.properties) || void 0 === Me ? void 0 : Me.$elements) ? [] : null == ee ? void 0 : ee.properties.$elements
        }
        _checkStepProperties(ee, Me) {
          return !(null == Me ? void 0 : Me.properties) || 0 === Me.properties.length || fK(Me.properties.reduce(((ee, Me) => {
            const Pe = ZP(Me.value) ? Me.value.map(String) : null != Me.value ? [String(Me.value)] : [];
            return ee[Me.key] = {
              values: Pe,
              operator: Me.operator || "exact"
            }, ee
          }), {}), null == ee ? void 0 : ee.properties)
        }
      },
      Ak = class {
        constructor(ee, Me) {
          var Pe, Be;
          this._pendingActivatedItems = [], this._instance = ee, this._onActivationChanged = Me, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Pe = this._instance) || void 0 === Pe || null === (Be = Pe.onSessionId) || void 0 === Be ? void 0 : Be.call(Pe, (ee => this._onSessionIdChanged(ee)))
        }
        _shouldPersistArmedActivation(ee) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ee) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ee, Me) {
          return !!ee && fK(ee.propertyFilters, null == Me ? void 0 : Me.properties)
        }
        _buildEventToItemMap(ee, Me) {
          const Pe = new Map;
          return ee.forEach((ee => {
            var Be;
            null === (Be = ee.conditions) || void 0 === Be || null === (Be = Be[Me]) || void 0 === Be || null === (Be = Be.values) || void 0 === Be || Be.forEach((Me => {
              if (null == Me ? void 0 : Me.name) {
                const Be = Pe.get(Me.name) || [];
                Be.push(ee.id), Pe.set(Me.name, Be)
              }
            }))
          })), Pe
        }
        _getMatchingItems(ee, Me, Pe) {
          const Be = (Pe === ug ? this._eventToItems : this._cancelEventToItems).get(ee);
          let fe = [];
          return this._getItems((ee => {
            fe = ee.filter((ee => null == Be ? void 0 : Be.includes(ee.id)))
          })), fe.filter((Be => {
            var fe;
            const Ee = null === (fe = Be.conditions) || void 0 === fe || null === (fe = fe[Pe]) || void 0 === fe || null === (fe = fe.values) || void 0 === fe ? void 0 : fe.find((Me => Me.name === ee));
            return this._doesEventMatchFilter(Ee, Me)
          }))
        }
        register(ee) {
          this._register(ee, !1)
        }
        replace(ee) {
          this._register(ee, !0)
        }
        _register(ee, Me) {
          var Pe;
          DP(null === (Pe = this._instance) || void 0 === Pe ? void 0 : Pe._addCaptureHook) || (this._setupEventBasedItems(ee, Me), this._setupActionBasedItems(ee, Me))
        }
        _setupActionBasedItems(ee, Me) {
          const Pe = ee.filter((ee => {
            var Me;
            return null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.actions) || void 0 === Me || null === (Me = Me.values) || void 0 === Me ? void 0 : Me.length
          }));
          var Be;
          if (Me && this._actionToItems.clear(), 0 === Pe.length) return void(Me && (null === (Be = this._actionMatcher) || void 0 === Be || Be.replace([])));
          this._actionMatcher || (this._actionMatcher = new nk(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ee => this.onAction(ee))));
          const fe = [];
          Pe.forEach((ee => {
            var Me;
            null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.actions) || void 0 === Me || Me.values.forEach((Me => {
              if (fe.push(Me), Me.name) {
                var Pe;
                const Be = null !== (Pe = this._actionToItems.get(Me.name)) && void 0 !== Pe ? Pe : [];
                Be.includes(ee.id) || Be.push(ee.id), this._actionToItems.set(Me.name, Be)
              }
            }))
          })), Me ? this._actionMatcher.replace(fe) : this._actionMatcher.register(fe)
        }
        _mergeItemMaps(ee, Me) {
          Me.forEach(((Me, Pe) => {
            var Be;
            const fe = null !== (Be = ee.get(Pe)) && void 0 !== Be ? Be : [];
            Me.forEach((ee => {
              fe.includes(ee) || fe.push(ee)
            })), ee.set(Pe, fe)
          }))
        }
        _setupEventBasedItems(ee, Me) {
          var Pe, Be;
          const fe = ee.filter((ee => {
              var Me, Pe;
              return (null === (Me = ee.conditions) || void 0 === Me ? void 0 : Me.events) && (null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.events) || void 0 === Pe || null === (Pe = Pe.values) || void 0 === Pe ? void 0 : Pe.length) > 0
            })),
            Ee = ee.filter((ee => {
              var Me, Pe;
              return (null === (Me = ee.conditions) || void 0 === Me ? void 0 : Me.cancelEvents) && (null === (Pe = ee.conditions) || void 0 === Pe || null === (Pe = Pe.cancelEvents) || void 0 === Pe || null === (Pe = Pe.values) || void 0 === Pe ? void 0 : Pe.length) > 0
            })),
            Ne = this._buildEventToItemMap(ee, ug),
            Qe = this._buildEventToItemMap(ee, Zg);
          Me ? (this._eventToItems = Ne, this._cancelEventToItems = Qe) : (this._mergeItemMaps(this._eventToItems, Ne), this._mergeItemMaps(this._cancelEventToItems, Qe)), (0 !== fe.length || 0 !== Ee.length || ee.some((ee => {
            var Me;
            return null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.actions) || void 0 === Me || null === (Me = Me.values) || void 0 === Me ? void 0 : Me.length
          }))) && (null !== (Pe = this._captureHookUnsubscribe) && void 0 !== Pe || (this._captureHookUnsubscribe = null === (Be = this._instance) || void 0 === Be ? void 0 : Be._addCaptureHook(((ee, Me) => {
            this.onEvent(ee, Me)
          }))))
        }
        onEvent(ee, Me) {
          var Pe, Be;
          const fe = this._getLogger(),
            Ee = (null == Me || null === (Pe = Me.properties) || void 0 === Pe ? void 0 : Pe.$survey_id) || (null == Me || null === (Be = Me.properties) || void 0 === Be ? void 0 : Be.$product_tour_id);
          if (Ee && this.getActivatedIds().includes(Ee)) {
            const Pe = this._activationOutcome(ee, Ee, Me);
            if ("consume" === Pe) return fe.info("event consumed activated item, removing it", {
              event: ee,
              itemId: Ee
            }), void this._deactivateItems([Ee]);
            if ("persist" === Pe) return fe.info("shown item promoted to persisted activation", {
              event: ee,
              itemId: Ee
            }), this._persistActivation(Ee), void this._clearActivationTimestamps([Ee])
          }
          if (this._cancelEventToItems.has(ee)) {
            const Pe = this._getMatchingItems(ee, Me, Zg);
            Pe.length > 0 && (fe.info("cancel event matched, cancelling items", {
              event: ee,
              itemsToCancel: Pe.map((ee => ee.id))
            }), this._deactivateItems(Pe.map((ee => ee.id))), Pe.forEach((ee => this._cancelPendingItem(ee.id))))
          }
          if (!this._eventToItems.has(ee)) return;
          fe.info("event name matched", {
            event: ee,
            eventPayload: Me,
            items: this._eventToItems.get(ee)
          });
          const Ne = this._getMatchingItems(ee, Me, ug);
          this._activateItems(Ne.map((ee => ee.id)))
        }
        onAction(ee) {
          this._actionToItems.has(ee) && this._activateItems(this._actionToItems.get(ee) || [])
        }
        _activateItems(ee) {
          var Me, Pe;
          if (0 === ee.length) return;
          const Be = !!(null === (Me = this._instance) || void 0 === Me || null === (Pe = Me.get_session_id) || void 0 === Pe ? void 0 : Pe.call(Me)),
            fe = [];
          for (const Ee of ee) Be && this._shouldPersistArmedActivation(Ee) ? this._persistActivation(Ee) && this._recordActivationTimestamp(Ee) : fe.push(Ee);
          fe.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...fe])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ee) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Me => Me !== ee));
          const Me = this._getPersistedActivatedIds();
          return !Me.includes(ee) && (this._setActivatedItems([...Me, ee]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ee) {
          const Me = new Set(ee);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ee => !Me.has(ee)));
          const Pe = this._getRawPersistedActivatedIds(),
            Be = Pe.filter((ee => !Me.has(ee)));
          Be.length !== Pe.length && (this._setActivatedItems(Be), 0 === Be.length && this._clearActivationSession()), this._clearActivationTimestamps(ee), this._notifyActivationChanged()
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
          const Me = this._getActivationTimestampsKey();
          if (!Me) return {};
          const Pe = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[Me];
          return Pe && "object" == typeof Pe ? Pe : {}
        }
        _recordActivationTimestamp(ee) {
          if (!this._getActivationTimestampsKey()) return;
          const Me = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Zf(Zf({}, Me), {}, {
            [ee]: Date.now()
          }))
        }
        _clearActivationTimestamps(ee) {
          if (!this._getActivationTimestampsKey()) return;
          const Me = this._getRawActivationTimestamps(),
            Pe = {};
          let Be = !1;
          for (const [fe, Ee] of Object.entries(Me)) ee.includes(fe) ? Be = !0 : Pe[fe] = Ee;
          Be && (IP(Pe) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Pe))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ee) {
          if (!this._getPersistedActivatedIds().includes(ee)) return;
          const Me = this._getRawActivationTimestamps()[ee];
          return aP(Me) ? Me : void 0
        }
        _getRawPersistedActivatedIds() {
          var ee;
          const Me = this._getActivatedKey();
          return (null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[Me]) || []
        }
        _getPersistedActivatedIds() {
          var ee, Me, Pe;
          const Be = this._getRawPersistedActivatedIds();
          if (0 === Be.length) return [];
          const fe = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.props[this._getActivatedSessionKey()],
            Ee = null === (Me = this._instance) || void 0 === Me || null === (Pe = Me.get_session_id) || void 0 === Pe ? void 0 : Pe.call(Me);
          return Ee && fe === Ee ? Be : []
        }
        _stampActivationSession() {
          var ee, Me;
          const Pe = null === (ee = this._instance) || void 0 === ee || null === (Me = ee.get_session_id) || void 0 === Me ? void 0 : Me.call(ee);
          Pe && this._setActivatedSession(Pe)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ee) {
          var Me;
          const Pe = null === (Me = this._instance) || void 0 === Me || null === (Me = Me.persistence) || void 0 === Me ? void 0 : Me.props[this._getActivatedSessionKey()];
          if (Pe && Pe !== ee) {
            const ee = this._getRawPersistedActivatedIds(),
              Me = this._getRawActivationTimestamps();
            ee.length > 0 && (this._setActivatedItems([]), ee.filter((ee => aP(Me[ee]))).forEach((ee => this._cancelPendingItem(ee)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ee.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ee => !this._isItemPermanentlyIneligible(ee)))
        }
        dispose() {
          var ee, Me, Pe;
          null === (ee = this._sessionIdUnsubscribe) || void 0 === ee || ee.call(this), this._sessionIdUnsubscribe = void 0, null === (Me = this._captureHookUnsubscribe) || void 0 === Me || Me.call(this), this._captureHookUnsubscribe = void 0, null === (Pe = this._actionMatcher) || void 0 === Pe || Pe.dispose(), this._actionMatcher = void 0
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
      ak = class extends Ak {
        constructor(ee, Me) {
          super(ee, Me)
        }
        _getActivatedKey() {
          return FM
        }
        _getActivatedSessionKey() {
          return gM
        }
        _getActivationTimestampsKey() {
          return UM
        }
        _writeActivationTimestamps(ee) {
          var Me;
          null === (Me = this._instance) || void 0 === Me || null === (Me = Me.persistence) || void 0 === Me || Me.register({
            $surveys_activated_timestamps: ee
          })
        }
        _clearActivationTimestampsStore() {
          var ee;
          null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee || ee.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ee) {
          var Me;
          let Pe;
          this._getItems((Me => {
            Pe = Me.find((Me => Me.id === ee))
          }));
          const Be = null == Pe || null === (Me = Pe.appearance) || void 0 === Me ? void 0 : Me.surveyPopupDelaySeconds;
          return aP(Be) && Be > 0
        }
        _getShownEventName() {
          return Dg
        }
        _getItems(ee) {
          var Me;
          null === (Me = this._instance) || void 0 === Me || Me.getSurveys(ee)
        }
        _cancelPendingItem(ee) {
          var Me;
          null === (Me = this._instance) || void 0 === Me || Me.cancelPendingSurvey(ee)
        }
        _getLogger() {
          return KK
        }
        _setActivatedItems(ee) {
          var Me;
          null === (Me = this._instance) || void 0 === Me || null === (Me = Me.persistence) || void 0 === Me || Me.register({
            $surveys_activated: ee
          })
        }
        _setActivatedSession(ee) {
          var Me;
          null === (Me = this._instance) || void 0 === Me || null === (Me = Me.persistence) || void 0 === Me || Me.register({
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
        _activationOutcome(ee, Me, Pe) {
          var Be;
          if (ee === vg && !1 === (null == Pe || null === (Be = Pe.properties) || void 0 === Be ? void 0 : Be.$survey_completed)) return "ignore";
          let fe;
          return this._getItems((ee => {
            fe = ee.find((ee => ee.id === Me))
          })), !fe || function(ee) {
            var Me;
            return eK(ee) && !!(null === (Me = ee.conditions) || void 0 === Me || null === (Me = Me.events) || void 0 === Me ? void 0 : Me.repeatedActivation) || "always" === ee.schedule
          }(fe) ? ee === Dg ? "consume" : "ignore" : ee === Dg ? "persist" : ee === bg || ee === vg ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      wk = class {
        constructor(ee) {
          this._instance = ee
        }
        initialize() {}
        get(ee) {
          if ("string" == typeof ee) return this._instance.get_property(ee);
          const Me = {};
          for (const Pe of ee) {
            const ee = this._instance.get_property(Pe);
            DP(ee) || (Me[Pe] = ee)
          }
          return Me
        }
        set(ee, Me) {
          this._instance.register("string" == typeof ee ? {
            [ee]: Me
          } : ee)
        }
        remove(ee) {
          "string" != typeof ee ? ee.forEach((ee => this._instance.unregister(ee))) : this._instance.unregister(ee)
        }
      },
      Jk = class {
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
          const ee = null == QP ? void 0 : QP.__PosthogExtensions__;
          if (!ee) return;
          const {
            generateSurveys: Me,
            loadExternalDependency: Pe
          } = ee;
          return {
            generateSurveys: Me ? ee => Me(this._instance, ee) : void 0,
            loadExternalDependency: Pe ? ee => Pe(this._instance, "surveys", ee) : void 0
          }
        }
        createEventReceiver(ee) {
          return new ak(this._instance, ee)
        }
        onMatchingConditionsChanged(ee) {
          const Me = this._instance._addCaptureHook((Me => {
              "$pageview" !== Me && Me !== Dg && Me !== bg && Me !== vg || ee()
            })),
            Pe = () => ee();
          jN(jM, "PHSurveyShown", Pe);
          let Be = !1;
          const fe = this._instance.onFeatureFlags((() => {
            Be && ee()
          }));
          return Be = !0, () => {
            Be = !1, Me(), fe(), null == jM || jM.removeEventListener("PHSurveyShown", Pe)
          }
        }
      };
    const Xk = (null == jM ? void 0 : jM.location) ? TF(jM.location.hash, "__posthog") || TF(location.hash, "state") : null,
      lk = "_postHogToolbarParams",
      Gk = CN("[Toolbar]"),
      Vk = CN("[FeatureFlags]"),
      yk = CN("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Lk = "\" failed. Feature flags didn't load in time.",
      Ck = [502, 504],
      Wk = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Yk = "connection_error",
      Tk = ee => {
        const Me = {};
        for (let Pe = 0; ee.length > Pe; Pe++) Me[ee[Pe]] = !0;
        return Me
      },
      xk = ee => {
        const Me = {};
        for (const [Pe, Be] of xN(ee || {})) Be && (Me[Pe] = Be);
        return Me
      };
    var Hk = class {
      constructor(ee) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Vk, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ee = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ee && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ee, Me;
          const Pe = this._refreshIntervalMs,
            Be = null !== (ee = this._dueRefreshIntervalMs) && void 0 !== ee ? ee : Pe;
          DP(Pe) || DP(Be) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Me = this._lastRefreshAt) && void 0 !== Me ? Me : 0) < Be || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Pe : Math.min(2 * Be, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = ee, this._logger = ee.logger.createLogger("[FeatureFlags]"), rk(ee.kv.initialize(), (() => {
          this._initializingClient === ee && (this._initializingClient = void 0, this._client = ee, this._finishSetup(ee))
        }))
      }
      _finishSetup(ee) {
        var Me;
        if (this._client === ee) return this._window && jN(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ee.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Me = this._crossTabPersistence) || void 0 === Me ? void 0 : Me.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ee;
        const Me = this._config.refreshIntervalMs,
          Pe = !this._config.remoteRequestsDisabled && this._document && !DP(Me) && Me > 0 ? Me : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Pe), Pe !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), DP(Pe) || (this._refreshIntervalMs = Pe, this._dueRefreshIntervalMs = Pe, this._scheduleNextRefresh(), (null === (ee = this._document) || void 0 === ee ? void 0 : ee.addEventListener) && (jN(this._document, re, this._onVisibilityChange), WN(Wk, (ee => {
          jN(this._document, ee, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        DP(this._refreshIntervalMs) || (DP(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ee, Me;
        DP(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ee = this._document) || void 0 === ee || null === (Me = ee.removeEventListener) || void 0 === Me || Me.call(ee, "visibilitychange", this._onVisibilityChange), WN(Wk, (ee => {
          var Me, Pe;
          null === (Me = this._document) || void 0 === Me || null === (Pe = Me.removeEventListener) || void 0 === Pe || Pe.call(Me, ee, this._onUserInteraction, {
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
        var ee, Me, Pe;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Le"), this._settleReloads(this._activeReloads, "Le"), this._client && (this._clearDebouncer(), null === (ee = this._dynamicProperties) || void 0 === ee || ee.dispose(), this._dynamicProperties = void 0, null === (Me = this._crossTabPersistenceUnsubscribe) || void 0 === Me || Me.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Pe = this._window) || void 0 === Pe || Pe.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ee) {
        var Me;
        return this._bootstrapState && ee in this._bootstrapState ? this._bootstrapState[ee] : null === (Me = this._client) || void 0 === Me ? void 0 : Me.kv.get(ee)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ee;
        return !DP(null === (ee = this._client) || void 0 === ee ? void 0 : ee.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ee) {
        this._persist((() => {
          var Me;
          return null === (Me = this._client) || void 0 === Me ? void 0 : Me.kv.set(ee)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ee, Me, Pe) {
        if (!this._crossTabPersistence || !ee.$enabled_feature_flags) return;
        const Be = this._prop("$enabled_feature_flags") || {},
          fe = ee.$enabled_feature_flags || {},
          Ee = Me.flags || Me.featureFlags,
          Ne = Me.flags ? Object.entries(Me.flags).filter((ee => {
            let [, Me] = ee;
            return !(null == Me ? void 0 : Me.failed)
          })).map((ee => {
            let [Me] = ee;
            return Me
          })) : [],
          ge = !!Me.errorsWhileComputingFlags && !!Me.flags,
          de = ge ? Ne : Pe && !ZP(Ee) ? Object.keys(Ee || {}) : Array.from(new Set([...Object.keys(Be), ...Object.keys(fe)])),
          me = this._prop("$feature_flag_payloads") || {},
          Oe = ee.$feature_flag_payloads || {},
          Re = ge || Pe ? de : Array.from(new Set([...Object.keys(me), ...Object.keys(Oe)])),
          Ze = !ge && !Pe,
          Se = !!Ze || de,
          re = !!Ze || Re,
          Ie = {
            [Qe]: Se,
            [ie]: Se,
            [ue]: re
          };
        ee.$feature_flag_details && (Ie[Fe] = Se);
        for (const Qe of [Ke, Ue, ke]) DP(ee[Qe]) || (Ie[Qe] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Ie)
      }
      _remove(ee) {
        this._persist((() => {
          var Me;
          return null === (Me = this._client) || void 0 === Me ? void 0 : Me.kv.remove(ee)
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
        for (const Be of [Qe, ue, Ke, Ze]) {
          const Me = this._prop(Be);
          DP(Me) || (ee[Be] = Me)
        }
        this._baseEventProperties = ee;
        const Me = Zf({}, ee),
          Pe = this._prop(ie);
        if (Pe)
          for (const [Be, fe] of Object.entries(Pe)) Me[`$feature/${Be}`] = fe;
        this._eventPropertiesWithFlagValues = Me
      }
      _isCacheStale() {
        const ee = this._config.cacheTtlMs;
        if (!ee || 0 >= ee) return !1;
        const Me = this._prop(Ue);
        return "number" != typeof Me || Date.now() - Me > ee
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ee = this._config.evaluationContexts;
        return (null == ee ? void 0 : ee.length) ? ee.filter((ee => {
          const Me = ee && "string" == typeof ee && ee.trim().length > 0;
          return Me || this._logger.error("Invalid evaluation context found:", ee, "Expected non-empty string"), Me
        })) : []
      }
      _getValidFlagKeys() {
        const ee = this._config.flagKeys;
        if (!DP(ee)) return ee.filter((ee => {
          const Me = ee && "string" == typeof ee && ee.trim().length > 0;
          return Me || this._logger.error("Invalid flag key found:", ee, "Expected non-empty string"), Me
        }))
      }
      initialize() {
        var ee, Me;
        const Pe = this._config,
          Be = null !== (ee = null === (Me = Pe.bootstrap) || void 0 === Me ? void 0 : Me.featureFlags) && void 0 !== ee ? ee : {};
        if (Object.keys(Be).length) {
          var fe, Ee;
          const ee = null !== (fe = null === (Ee = Pe.bootstrap) || void 0 === Ee ? void 0 : Ee.featureFlagPayloads) && void 0 !== fe ? fe : {},
            Me = Object.keys(Be).filter((ee => !DP(Be[ee]))).reduce(((ee, Me) => (ee[Me] = Be[Me], ee)), {}),
            Ne = Object.keys(ee).filter((ee => Me[ee])).reduce(((Me, Pe) => (Me[Pe] = ee[Pe], Me)), {});
          return this._receivedFeatureFlags({
            featureFlags: Me,
            featureFlagPayloads: Ne
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ee, Me, Pe) {
        var Be, fe;
        const Ee = (null == Pe ? void 0 : Pe.merge) && null !== (Be = this._prop("$enabled_feature_flags")) && void 0 !== Be ? Be : {},
          Ne = (null == Pe ? void 0 : Pe.merge) && null !== (fe = this._prop("$feature_flag_payloads")) && void 0 !== fe ? fe : {},
          Qe = Zf(Zf({}, Ee), ee),
          Fe = Zf(Zf({}, Ne), Me),
          ge = {};
        for (const [Ue, Ke] of Object.entries(Qe)) ge[Ue] = {
          key: Ue,
          enabled: mE(Ke),
          variant: OE(Ke),
          reason: void 0,
          metadata: DP(null == Fe ? void 0 : Fe[Ue]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Fe[Ue]
          }
        };
        this._receivedFeatureFlags({
          flags: ge
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ee = this._prop(Fe),
          Me = this._prop(Ze),
          Pe = this._prop(Se);
        if (!Pe && !Me) return ee || {};
        const Be = TN({}, ee || {}),
          fe = [...new Set([...Object.keys(Pe || {}), ...Object.keys(Me || {})])];
        for (const Qe of fe) {
          var Ee, Ne;
          const ee = Be[Qe],
            fe = null == Me ? void 0 : Me[Qe],
            Fe = DP(fe) ? null !== (Ee = null == ee ? void 0 : ee.enabled) && void 0 !== Ee && Ee : !!fe,
            ge = DP(fe) ? null == ee ? void 0 : ee.variant : "string" == typeof fe ? fe : void 0,
            Ue = null == Pe ? void 0 : Pe[Qe],
            Ke = Zf(Zf({}, ee), {}, {
              enabled: Fe,
              variant: Fe ? null != ge ? ge : null == ee ? void 0 : ee.variant : void 0
            });
          Fe !== (null == ee ? void 0 : ee.enabled) && (Ke.original_enabled = null == ee ? void 0 : ee.enabled), ge !== (null == ee ? void 0 : ee.variant) && (Ke.original_variant = null == ee ? void 0 : ee.variant), Ue && (Ke.metadata = Zf(Zf({}, null == ee ? void 0 : ee.metadata), {}, {
            payload: Ue,
            original_payload: null == ee || null === (Ne = ee.metadata) || void 0 === Ne ? void 0 : Ne.payload
          })), Be[Qe] = Ke
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ee,
          overriddenPayloads: Pe,
          finalDetails: Be
        }), this._override_warning = !0), Be
      }
      getAllFeatureFlags() {
        const ee = this.getFlagVariants(),
          Me = this.getFlagPayloads();
        return Object.keys(ee).map((Pe => {
          const Be = ee[Pe];
          return {
            key: Pe,
            enabled: mE(Be),
            variant: OE(Be),
            payload: dE(Me[Pe])
          }
        }))
      }
      getFlagVariants() {
        const ee = this._prop(ie),
          Me = this._prop(Ze);
        if (!Me) return ee || {};
        const Pe = TN({}, ee || {}),
          Be = Object.keys(Me);
        for (let fe = 0; Be.length > fe; fe++) Pe[Be[fe]] = Me[Be[fe]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ee,
          overriddenFlags: Me,
          finalFlags: Pe
        }), this._override_warning = !0), Pe
      }
      getFlagPayloads() {
        const ee = this._prop(ue),
          Me = this._prop(Se);
        if (!Me) return ee || {};
        const Pe = TN({}, ee || {}),
          Be = Object.keys(Me);
        for (let fe = 0; Be.length > fe; fe++) Pe[Be[fe]] = Me[Be[fe]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ee,
          overriddenPayloads: Me,
          finalPayloads: Pe
        }), this._override_warning = !0), Pe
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
      _settleReloads(ee, Me) {
        ee.forEach((ee => ee({
          status: Me
        }))), ee.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ee) {
        return this._reloadingHandlers.push(ee), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Me => Me !== ee))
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
        this._remove(Oe)
      }
      _callFlagsEndpoint(ee) {
        var Me;
        this._clearDebouncer();
        const Pe = this._client;
        if (!Pe || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Be = {
          token: Pe.projectToken,
          distinct_id: Pe.distinctId,
          groups: Pe.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Zf(Zf(Zf({}, Pe.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Pe.library.name,
            $lib_version: Pe.library.version
          }),
          group_properties: this._prop(de),
          timezone: lF()
        };
        DP(Pe.deviceId) || (Be.$device_id = Pe.deviceId), ((null == ee ? void 0 : ee.disableFlags) || this._config.featureFlagsDisabled) && (Be.disable_flags = !0);
        const fe = this._getValidEvaluationEnvironments();
        fe.length && (Be.evaluation_contexts = fe);
        const Ee = this._getValidFlagKeys();
        DP(Ee) || (Be.flag_keys = Ee);
        const Ne = this._config.onlyEvaluateSurveyFeatureFlags,
          Qe = "/flags/?v=2" + (Ne ? "&only_evaluate_survey_feature_flags=true" : ""),
          Fe = this._requestGeneration,
          Ue = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Ue, this._requestInFlight = !0;
        const Ke = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          ke = ee => {
            var Me, Pe;
            const fe = null !== (Me = ee.json) && void 0 !== Me ? Me : {},
              Ee = 200 !== ee.statusCode;
            if (this._requestInFlight = !1, Fe !== this._requestGeneration) return void Ke();
            if (this._trackStatusZeroReachability(ee.statusCode), Ee || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Be.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Ue, "skipped");
            this._flagsLoadedFromRemote = !Ee;
            const Qe = [];
            ee.error ? Qe.push(ee.error instanceof Error && "AbortError" === ee.error.name ? "timeout" : ee.error instanceof Error ? Yk : "unknown_error") : 200 !== ee.statusCode && Qe.push(`api_error_${ee.statusCode}`), fe.errorsWhileComputingFlags && Qe.push("errors_while_computing_flags");
            const ke = !!(null === (Pe = fe.quotaLimited) || void 0 === Pe ? void 0 : Pe.includes("feature_flags"));
            ke && Qe.push("quota_limited"), this._set({
              [ge]: Qe
            }), ke ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Be.disable_flags || this._receivedFeatureFlags(fe, Ee, {
              partialResponse: Ne
            }), this._settleReloads(Ue, Be.disable_flags ? "skipped" : Qe.length || !fe.flags && !fe.featureFlags ? "error" : "loaded"), Ke()
          },
          ie = ee => {
            this._requestInFlight = !1, Fe === this._requestGeneration ? (this._set({
              [ge]: [Yk]
            }), this._logger.error("Feature flag request failed", ee), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Ue, "error"), Ke()) : Ke()
          };
        let me = null !== (Me = this._config.requestMaxRetries) && void 0 !== Me ? Me : 1;
        const Oe = () => me > 0 && Fe === this._requestGeneration,
          Re = () => {
            if (Fe !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Ue, "skipped"), void Ke();
            try {
              Pe.sendRequest(Qe, {
                target: "flags",
                method: "POST",
                body: Be,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ee => {
                if ((ee => Ck.includes(ee.statusCode) || (ee => 0 === ee.statusCode && ee.error instanceof Error && "AbortError" === ee.error.name)(ee))(ee) && Oe()) return me--, void setTimeout(Re, 500);
                ke(ee)
              })).catch(ie)
            } catch (ee) {
              ie(ee)
            }
          };
        Re()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return VF(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ee) {
        this._consecutiveStatusZeroFailures = yF(ee, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Pe;
        if (Me.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ee + Lk);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Be = this.getFeatureFlagResult(ee, Me);
        return null !== (Pe = null == Be ? void 0 : Be.variant) && void 0 !== Pe ? Pe : null == Be ? void 0 : Be.enabled
      }
      getFeatureFlagDetails(ee) {
        return this.getFlagsWithDetails()[ee]
      }
      getFeatureFlagPayload(ee) {
        const Me = this.getFeatureFlagResult(ee, {
          send_event: !1
        });
        return null == Me ? void 0 : Me.payload
      }
      getFeatureFlagResult(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Me.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ee + Lk);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Pe = this.getFlagVariants(),
          Be = ee in Pe,
          fe = Pe[ee],
          Ee = this.getFlagPayloads()[ee],
          Ne = String(fe),
          Qe = this._prop("$feature_flag_request_id") || void 0,
          Fe = this._prop("$feature_flag_evaluated_at") || void 0;
        let ge, Ue = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Ke;
          const ee = null === (Ke = this._client) || void 0 === Ke || null === (Ke = Ke.session) || void 0 === Ke ? void 0 : Ke.sessionId,
            Me = this._prop(Re);
          ee && ee !== Me && (Ue = {}, ge = ee)
        }
        if (!Me.send_event && "send_event" in Me) ge && this._set({
          [Oe]: Ue,
          [Re]: ge
        });
        else if (ee in Ue && Ue[ee].includes(Ne)) ge && this._set({
          [Oe]: Ue,
          [Re]: ge
        });
        else {
          var ke, ie, de, me, ue, Ze, Se, re, Ie, De, be, ve, ne;
          ZP(Ue[ee]) ? Ue[ee].push(Ne) : Ue[ee] = [Ne], this._set(Zf({
            [Oe]: Ue
          }, ge ? {
            [Re]: ge
          } : {}));
          const Me = this.getFeatureFlagDetails(ee),
            Pe = [...null !== (ke = this._prop("$feature_flag_errors")) && void 0 !== ke ? ke : []];
          DP(fe) && Pe.push("flag_missing");
          const Be = {
            $feature_flag: ee,
            $feature_flag_response: fe,
            $feature_flag_payload: null != Ee ? Ee : null,
            $feature_flag_request_id: Qe,
            $feature_flag_evaluated_at: Fe,
            $feature_flag_bootstrapped_response: null !== (ie = null === (de = this._config.bootstrap) || void 0 === de || null === (de = de.featureFlags) || void 0 === de ? void 0 : de[ee]) && void 0 !== ie ? ie : null,
            $feature_flag_bootstrapped_payload: null !== (me = null === (ue = this._config.bootstrap) || void 0 === ue || null === (ue = ue.featureFlagPayloads) || void 0 === ue ? void 0 : ue[ee]) && void 0 !== me ? me : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          DP(null == Me || null === (Ze = Me.metadata) || void 0 === Ze ? void 0 : Ze.has_experiment) || (Be.$feature_flag_has_experiment = Me.metadata.has_experiment), DP(null == Me || null === (Se = Me.metadata) || void 0 === Se ? void 0 : Se.version) || (Be.$feature_flag_version = Me.metadata.version);
          const Ke = null !== (re = null == Me || null === (Ie = Me.reason) || void 0 === Ie ? void 0 : Ie.description) && void 0 !== re ? re : null == Me || null === (De = Me.reason) || void 0 === De ? void 0 : De.code;
          Ke && (Be.$feature_flag_reason = Ke), (null == Me || null === (be = Me.metadata) || void 0 === be ? void 0 : be.id) && (Be.$feature_flag_id = Me.metadata.id), DP(null == Me ? void 0 : Me.original_variant) && DP(null == Me ? void 0 : Me.original_enabled) || (Be.$feature_flag_original_response = DP(Me.original_variant) ? Me.original_enabled : Me.original_variant), (null == Me || null === (ve = Me.metadata) || void 0 === ve ? void 0 : ve.original_payload) && (Be.$feature_flag_original_payload = null == Me || null === (ne = Me.metadata) || void 0 === ne ? void 0 : ne.original_payload), Pe.length && (Be.$feature_flag_error = Pe.join(",")), this._captureFeatureFlagCalled(Be)
        }
        return Be ? {
          key: ee,
          enabled: !!fe,
          variant: "string" == typeof fe ? fe : void 0,
          payload: dE(Ee)
        } : void 0
      }
      _captureFeatureFlagCalled(ee) {
        try {
          var Me;
          null === (Me = this._client) || void 0 === Me || Me.capture("$feature_flag_called", ee)
        } catch (ee) {
          this._logger.error("Failed to capture feature flag call", ee)
        }
      }
      getRemoteConfigPayload(ee, Me) {
        this._getRemoteConfigPayload(ee, Me)
      }
      _getRemoteConfigPayload(ee, Me) {
        var Pe = this;
        return xP((function*() {
          const Be = Pe._client;
          if (!Be) return;
          const fe = {
              distinct_id: Be.distinctId,
              token: Be.projectToken,
              person_properties: {
                $lib: Be.library.name,
                $lib_version: Be.library.version
              }
            },
            Ee = Pe._getValidEvaluationEnvironments();
          Ee.length && (fe.evaluation_contexts = Ee);
          const Ne = Pe._getValidFlagKeys();
          let Qe;
          DP(Ne) || (fe.flag_keys = Ne);
          try {
            var Fe;
            const Me = null === (Fe = (yield Be.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: fe,
              compression: Pe._config.compression,
              sentAt: "body",
              timeoutMs: Pe._config.requestTimeoutMs
            })).json) || void 0 === Fe ? void 0 : Fe.featureFlagPayloads;
            Qe = (null == Me ? void 0 : Me[ee]) || void 0
          } catch (ee) {
            return void Pe._logger.error("Remote config feature flag request failed", ee)
          }
          try {
            Me(Qe)
          } catch (ee) {
            Pe._logger.error("Remote config feature flag callback failed", ee)
          }
        }))()
      }
      isFeatureEnabled(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Me.fresh && !this._flagsLoadedFromRemote) return Me.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ee + Lk), Me.defaultValue;
        const Pe = this.getFeatureFlag(ee, Me);
        return DP(Pe) ? Me.defaultValue : !!Pe
      }
      addFeatureFlagsHandler(ee) {
        this.featureFlagEventHandlers.push(ee)
      }
      removeFeatureFlagsHandler(ee) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Me => Me !== ee))
      }
      receivedFeatureFlags(ee, Me, Pe) {
        this._receivedFeatureFlags(ee, Me, Pe)
      }
      _receivedFeatureFlags(ee, Me, Pe) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Be = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            fe = arguments.length > 4 ? arguments[4] : void 0,
            Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Vk;
          const Ne = ((ee, Me) => {
              const Pe = ee.flags;
              if (Pe) {
                const Me = Object.fromEntries(Object.keys(Pe).map((ee => {
                    var Me;
                    return [ee, null !== (Me = Pe[ee].variant) && void 0 !== Me ? Me : Pe[ee].enabled]
                  }))),
                  Be = Object.fromEntries(Object.keys(Pe).filter((ee => Pe[ee].enabled)).filter((ee => {
                    var Me;
                    return !DP(null === (Me = Pe[ee].metadata) || void 0 === Me ? void 0 : Me.payload)
                  })).map((ee => {
                    var Me;
                    return [ee, null === (Me = Pe[ee].metadata) || void 0 === Me ? void 0 : Me.payload]
                  })));
                return Zf(Zf({}, ee), {}, {
                  featureFlags: Me,
                  featureFlagPayloads: Be
                })
              }
              return ee.featureFlags && Me.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ee
            })(ee, Ee),
            ge = Ne.flags,
            de = Ne.featureFlags,
            me = Ne.featureFlagPayloads;
          if (!de) return;
          const Oe = ee.requestId,
            Re = ee.evaluatedAt;
          if (ZP(de)) {
            Ee.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ee = {};
            if (de)
              for (let Me = 0; de.length > Me; Me++) ee[de[Me]] = !0;
            return {
              [Qe]: de,
              [ie]: ee,
              [ke]: !1
            }
          }
          let Ze = de,
            Se = me,
            re = ge;
          if (null == fe ? void 0 : fe.partialResponse) {
            const ee = Object.keys(Ze),
              fe = Se || {};
            Ze = Zf(Zf({}, Me), Ze), Se = Zf(Zf({}, Pe), fe), ee.forEach((ee => {
              ee in fe || null == Se || delete Se[ee]
            })), re = Zf(Zf({}, Be), re)
          } else if (ee.errorsWhileComputingFlags)
            if (ge) {
              const ee = new Set(Object.keys(ge).filter((ee => {
                var Me;
                return !(null === (Me = ge[ee]) || void 0 === Me ? void 0 : Me.failed)
              })));
              Ze = Zf(Zf({}, Me), Object.fromEntries(Object.entries(Ze).filter((Me => {
                let [Pe] = Me;
                return ee.has(Pe)
              }))));
              const fe = Object.fromEntries(Object.entries(Se || {}).filter((Me => {
                let [Pe] = Me;
                return ee.has(Pe)
              })));
              Se = Zf(Zf({}, Pe), fe), ee.forEach((ee => {
                ee in fe || null == Se || delete Se[ee]
              })), re = Zf(Zf({}, Be), Object.fromEntries(Object.entries(re || {}).filter((Me => {
                let [Pe] = Me;
                return ee.has(Pe)
              }))))
            } else Ze = Zf(Zf({}, Me), Ze), Se = Zf(Zf({}, Pe), Se), re = Zf(Zf({}, Be), re);
          return Zf(Zf({
            [Qe]: Object.keys(xk(Ze)),
            [ie]: Ze || {},
            [ue]: Se || {},
            [Fe]: re || {},
            [ke]: !0 === ee.minimalFlagCalledEvents
          }, Oe ? {
            [Ke]: Oe
          } : {}), Re ? {
            [Ue]: Re
          } : {})
        }(ee, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Pe, this._logger);
        if (Be)
          if (!1 === (null == Pe ? void 0 : Pe.persist)) {
            const ee = !DP(this._client.kv.get(ie));
            this._bootstrapState = Be, ee || this._set(Be)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Be, ee, !!(null == Pe ? void 0 : Pe.partialResponse)), this._set(Be);
        else Me && this._fallBackToPersistedFlags();
        Me || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Me)
      }
      override(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ee,
          suppressWarning: Me
        })
      }
      overrideFeatureFlags(ee) {
        this._overrideFeatureFlags(ee)
      }
      _overrideFeatureFlags(ee) {
        if (this._client) {
          if (!1 === ee) return this._remove([Ze, Se]), this._fireFeatureFlagsCallbacks(), void yk.info("All overrides cleared");
          if (ZP(ee)) return this._set({
            [Ze]: Tk(ee)
          }), this._fireFeatureFlagsCallbacks(), void yk.info("Flag overrides set", {
            flags: ee
          });
          if (ee && "object" == typeof ee && ("flags" in ee || "payloads" in ee)) {
            var Me;
            const Pe = ee;
            this._override_warning = Boolean(null !== (Me = Pe.suppressWarning) && void 0 !== Me && Me);
            const Be = {},
              fe = Pe.flags,
              Ee = Pe.payloads;
            return fe && (Be[Ze] = ZP(fe) ? Tk(fe) : fe), Ee && (Be[Se] = Ee), Object.keys(Be).length && this._set(Be), !1 === fe && !1 === Ee ? this._remove([Ze, Se]) : !1 === fe ? this._remove(Ze) : !1 === Ee && this._remove(Se), this._fireFeatureFlagsCallbacks(), !1 === fe ? yk.info("Flag overrides cleared") : fe && yk.info("Flag overrides set", {
              flags: fe
            }), void(!1 === Ee ? yk.info("Payload overrides cleared") : Ee && yk.info("Payload overrides set", {
              payloads: Ee
            }))
          }
          if (ee && "object" == typeof ee) return this._set({
            [Ze]: ee
          }), this._fireFeatureFlagsCallbacks(), void yk.info("Flag overrides set", {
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
            flags: Me,
            flagVariants: Pe
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ee(Me, Pe)
          } catch (ee) {
            this._logger.error("Error while running feature flags callback", ee)
          }
        }
        return () => this.removeFeatureFlagsHandler(ee)
      }
      updateEarlyAccessFeatureEnrollment(ee, Me, Pe) {
        var Be;
        const fe = (this._prop("$early_access_features") || []).find((Me => Me.flagKey === ee)),
          Ee = {
            [`$feature_enrollment/${ee}`]: Me
          },
          Ne = {
            $feature_flag: ee,
            $feature_enrollment: Me,
            $set: Ee
          };
        fe && (Ne.$early_access_feature_name = fe.name), Pe && (Ne.$feature_enrollment_stage = Pe);
        const Fe = Zf(Zf({}, this.getFlagVariants()), {}, {
          [ee]: Me
        });
        null === (Be = this._crossTabPersistence) || void 0 === Be || Be.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ee],
          $enabled_feature_flags: [ee],
          $stored_person_properties: Object.keys(Ee)
        }), this._set({
          [Qe]: Object.keys(xk(Fe)),
          [ie]: Fe,
          [me]: Zf(Zf({}, this._prop("$stored_person_properties") || {}), Ee)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var ge;
          null === (ge = this._client) || void 0 === ge || ge.capture("$feature_enrollment_update", Ne)
        } catch (ee) {
          this._logger.error("Failed to capture early access feature enrollment", ee)
        }
      }
      getEarlyAccessFeatures(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = this._prop(Ne);
        !Be || Me ? this._getEarlyAccessFeatures(ee, Pe) : ee(Be)
      }
      _getEarlyAccessFeatures(ee, Me) {
        var Pe = this;
        return xP((function*() {
          const Be = Pe._client;
          if (!Be) return;
          const fe = Me ? `&${Me.map((ee=>`stage=${ee}`)).join("&")}` : "";
          let Ee;
          try {
            const ee = yield Be.sendRequest(`/api/early_access_features/?token=${Be.projectToken}${fe}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ee.json) return;
            Ee = ee.json.earlyAccessFeatures, Pe._set({
              [Ne]: Ee
            })
          } catch (ee) {
            return void Pe._logger.error("Early access feature request failed", ee)
          }
          try {
            ee(Ee)
          } catch (ee) {
            Pe._logger.error("Early access feature callback failed", ee)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ee = this.getFlags(),
          Me = this.getFlagVariants();
        return {
          flags: ee.filter((ee => Me[ee])),
          flagVariants: Object.keys(Me).filter((ee => Me[ee])).reduce(((ee, Pe) => (ee[Pe] = Me[Pe], ee)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ee) {
        this._rebuildEventProperties();
        const {
          flags: Me,
          flagVariants: Pe
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Be => {
          try {
            Be(Me, Pe, {
              errorsLoading: ee
            })
          } catch (ee) {
            this._logger.error("Error while running feature flags callback", ee)
          }
        }))
      }
      setPersonPropertiesForFlags(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ee, Me)
      }
      _setPersonPropertiesForFlags(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = this._prop("$stored_person_properties") || {},
          Be = (null == ee ? void 0 : ee.$set) || ((null == ee ? void 0 : ee.$set_once) ? {} : ee),
          fe = null == ee ? void 0 : ee.$set_once,
          Ee = {};
        if (fe)
          for (const Ne in fe)({}).hasOwnProperty.call(fe, Ne) && (Ne in Pe || (Ee[Ne] = fe[Ne]));
        this._set({
          [me]: Zf(Zf(Zf({}, Pe), Ee), Be)
        }), Me && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = Zf({}, this._prop("$stored_person_properties") || {});
        ee.forEach((ee => {
          delete Pe[ee]
        })), this._set({
          [me]: Pe
        }), Me && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(me), ee && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = this._prop("$stored_group_properties") || {},
          Be = Zf({}, Pe);
        for (const fe of Object.keys(ee)) Be[fe] = Zf(Zf({}, Pe[fe]), ee[fe]);
        this._set({
          [de]: Be
        }), Me && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ee) {
        if (ee) {
          const Me = this._prop("$stored_group_properties") || {};
          this._set({
            [de]: Zf(Zf({}, Me), {}, {
              [ee]: {}
            })
          })
        } else this._remove(de)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Le"), this._settleReloads(this._activeReloads, "Le"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const qk = CN("[FeatureFlags]");
    var zk = class {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ee, Me)
      }
      update(ee, Me) {
        this._snapshot = ((ee, Me) => {
          var Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
          return {
            bootstrap: {
              featureFlags: null !== (Pe = null === (Be = ee.bootstrap) || void 0 === Be ? void 0 : Be.featureFlags) && void 0 !== Pe ? Pe : void 0,
              featureFlagPayloads: null !== (fe = null === (Ee = ee.bootstrap) || void 0 === Ee ? void 0 : Ee.featureFlagPayloads) && void 0 !== fe ? fe : void 0
            },
            remoteRequestsDisabled: Me,
            featureFlagsDisabled: !!ee.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ee.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ee.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ee.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Ne = ee.remote_config_refresh_interval_ms) && void 0 !== Ne ? Ne : 3e5,
            idleRefreshBackoff: DP(ee.remote_config_refresh_interval_ms),
            requestTimeoutMs: ee.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Qe = ee.feature_flag_request_max_retries) && void 0 !== Qe ? Qe : 1),
            compression: ee.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Fe = null !== (ge = ee.evaluation_contexts) && void 0 !== ge ? ge : ee.evaluation_environments) && void 0 !== Fe ? Fe : [],
            flagKeys: ZP(ee.flag_keys) ? ee.flag_keys : void 0
          }
        })(ee, Me), !ee.evaluation_environments || ee.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (qk.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), DP(ee.flag_keys) || ZP(ee.flag_keys) || qk.error("Invalid flag_keys found:", ee.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const pk = ee => VP(ee) && ("RangeError" === ee.name && 0 === ee.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ee.name && "too much recursion" === ee.message),
      ck = CN("[Error tracking]"),
      jk = "webkit-masked-url:",
      sk = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      hk = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", jk],
      tk = ["__firefox__", "__gCrWeb"],
      ei = "Refusing to render web experiment since the viewer is a likely bot",
      Mi = {
        icontains: (ee, Me) => Me.toLowerCase().indexOf(ee.toLowerCase()) > -1,
        not_icontains: (ee, Me) => -1 === Me.toLowerCase().indexOf(ee.toLowerCase()),
        regex: (ee, Me) => MK(Me, ee),
        not_regex: (ee, Me) => !MK(Me, ee),
        exact: (ee, Me) => Me === ee,
        is_not: (ee, Me) => Me !== ee
      },
      Pi = CN("[Conversations]"),
      Bi = "Conversations not available yet.";

    function fi(ee, Me) {
      var Pe, Be, fe, Ee, Ne, Qe, Fe;
      const ge = null !== (Pe = null == ee ? void 0 : ee.flushIntervalMs) && void 0 !== Pe ? Pe : 3e3,
        Ue = null !== (Be = null == ee ? void 0 : ee.maxBufferSize) && void 0 !== Be ? Be : 100,
        Ke = (null == Me ? void 0 : Me.consoleCapture) ? void 0 : null !== (fe = null == ee ? void 0 : ee.maxLogsPerInterval) && void 0 !== fe ? fe : 1e3,
        ke = DP(Ke) ? Math.max(Ue, 2048) : Math.max(Ue, Ke),
        ie = Zf(Zf({}, function() {
          let ee = "",
            Me = "";
          try {
            var Pe;
            const Be = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              fe = null == Be || null === (Pe = Be.navigator) || void 0 === Pe ? void 0 : Pe.userAgent;
            fe && ([ee, Me] = jB(fe))
          } catch (ee) {}
          return function(ee, Me) {
            const Pe = function(ee) {
              if (ee) return {}.hasOwnProperty.call(rN, ee) ? rN[ee] : ee
            }(ee);
            return Zf(Zf({}, Pe ? {
              "os.name": Pe
            } : {}), Me ? {
              "os.version": Me
            } : {})
          }(ee, Me)
        }()), null == ee ? void 0 : ee.resourceAttributes);
      return {
        serviceName: null !== (Ee = null !== (Ne = null == ie ? void 0 : ie["service.name"]) && void 0 !== Ne ? Ne : null == ee ? void 0 : ee.serviceName) && void 0 !== Ee ? Ee : null == Me ? void 0 : Me.serviceNameDefault,
        serviceVersion: null !== (Qe = null == ie ? void 0 : ie["service.version"]) && void 0 !== Qe ? Qe : null == ee ? void 0 : ee.serviceVersion,
        environment: null !== (Fe = null == ie ? void 0 : ie["deployment.environment"]) && void 0 !== Fe ? Fe : null == ee ? void 0 : ee.environment,
        resourceAttributes: ie,
        beforeSend: null == ee ? void 0 : ee.beforeSend,
        flushIntervalMs: ge,
        maxBufferSize: Ue,
        maxQueueSize: ke,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: ge,
        maxLogsPerInterval: Ke,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Ei = ["debug", "log", "warn", "error", "info"],
      Ni = ee => {
        for (; null == ee ? void 0 : ee.__rrweb_original__;) ee = ee.__rrweb_original__;
        return ee
      },
      Qi = "console",
      Fi = "__posthogHandledLogsRequestError",
      gi = (ee, Me) => {
        const Pe = ee instanceof Error ? ee : new Error(Me);
        return Pe[Fi] = !0, Pe
      },
      Ui = ee => !!ee && "object" == typeof ee && !0 === ee[Fi];
    var Ki = class {
      get _coreLogger() {
        var ee = this;
        return Zf(Zf({}, this._logger), {}, {
          error: function() {
            for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
            Pe.some(Ui) || ee._logger.error(...Pe)
          }
        })
      }
      constructor(ee, Me) {
        var Pe;
        this._configSource = ee, this._getSdkContext = Me, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = CN("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ee, Me;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ee = this._core) || void 0 === ee || ee.onReconnect(), null === (Me = this._consoleCore) || void 0 === Me || Me.onReconnect())
        }, this._isLogsEnabled = !!(null === (Pe = ee.get()) || void 0 === Pe ? void 0 : Pe.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Be) {
            this._window = void 0
          }
          this._window && (jN(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ee, Me, Pe, Be) {
        this._listenForReconnect();
        const fe = fi(this._configSource.get(), Pe);
        return [new JN(this._createHost(ee, Me), fe, this._coreLogger, (() => this._getSdkContext()), (ee => ee()), void 0, Be), fe]
      }
      _getCore() {
        const ee = this._configSource.get();
        var Me;
        return this._core && this._resolvedFrom === ee || (null === (Me = this._core) || void 0 === Me || Me.reset(), this._resolvedFrom = ee, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ee => {
          this._queue = ee
        }))), this._core
      }
      _getConsoleCore() {
        const ee = this._configSource.get();
        var Me;
        return this._consoleCore && this._consoleResolvedFrom === ee || (null === (Me = this._consoleCore) || void 0 === Me || Me.reset(), this._consoleResolvedFrom = ee, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ee => {
          this._consoleQueue = ee
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Qi)), this._consoleCore
      }
      setup(ee) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ee, this._logger = ee.logger.createLogger("[logs]"), rk(ee.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ee)
        }))
      }
      _finishSetup(ee) {
        var Me;
        this._listenForReconnect(), (null === (Me = this._configSource.get()) || void 0 === Me ? void 0 : Me.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ee.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Pe = !1;
        const Be = ee.onRemoteConfig((ee => {
          var Me;
          Pe = ee.ok && !0 === (null === (Me = ee.config.logs) || void 0 === Me ? void 0 : Me.captureConsoleLogs), this.onRemoteConfig(ee)
        }));
        this._disposed ? Be.dispose() : (this._remoteConfigSubscription = Be, Pe || this.loadIfEnabled())
      }
      dispose() {
        var ee, Me, Pe, Be, fe, Ee, Ne;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ee = this._remoteConfigSubscription) || void 0 === ee || ee.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Me = this._window) || void 0 === Me || Me.removeEventListener("online", this._onReconnect), null === (Pe = this._consoleLogsDispose) || void 0 === Pe || Pe.call(this), this._consoleLogsDispose = void 0, null === (Be = this._core) || void 0 === Be || Be.clearQueue(), null === (fe = this._consoleCore) || void 0 === fe || fe.clearQueue(), null === (Ee = this._core) || void 0 === Ee || Ee.reset(), null === (Ne = this._consoleCore) || void 0 === Ne || Ne.reset())
      }
      onRemoteConfig(ee) {
        var Me, Pe;
        if (this._disposed) return;
        const Be = ee.ok ? null === (Me = ee.config.logs) || void 0 === Me ? void 0 : Me.captureConsoleLogs : void 0;
        AP(Be) ? this._stopRecorderStartedByPersistedHint() : (null === (Pe = this._client) || void 0 === Pe || Pe.kv.set(this._configSource.captureHintKey, !!Be), Be ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ee, Me, Pe, Be;
        this._stopConsoleRecorder(), null === (ee = this._core) || void 0 === ee || ee.clearQueue(), this._queue = [], null === (Me = this._core) || void 0 === Me || Me.reset(), null === (Pe = this._consoleCore) || void 0 === Pe || Pe.clearQueue(), this._consoleQueue = [], null === (Be = this._consoleCore) || void 0 === Be || Be.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ee) {
        !this._disposed && this._client && this._getCore().captureLog(ee)
      }
      captureConsoleLog(ee) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ee)
      }
      captureBufferedConsoleLog(ee, Me, Pe) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ee, {
          context: Me,
          occurredAtMs: Pe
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
        var ee, Me = this;
        if (this._isRecordingConsole || !(null === (ee = this._window) || void 0 === ee ? void 0 : ee.console)) return;
        const Pe = fi(this._configSource.get()).maxBufferSize;
        let Be = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Be = !1
        }));
        for (const fe of Ei) {
          let Ee;
          try {
            Ee = Ni(this._window.console[fe])
          } catch (ee) {
            continue
          }
          Ee && this._consoleRecorderUnpatchers.push(Bk(this._window.console, fe, (ee => {
            const Ne = function() {
              for (var Ee = arguments.length, Ne = new Array(Ee), Qe = 0; Qe < Ee; Qe++) Ne[Qe] = arguments[Qe];
              try {
                Be && Me._recordConsoleEntry(fe, Ne, Pe)
              } catch (fe) {}
              return ee.apply(Me._window.console, Ne)
            };
            return Ne.__rrweb_original__ = Ee, Ne
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ee, Me, Pe) {
        var Be;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Me.length)
          if (null === (Be = this._client) || void 0 === Be ? void 0 : Be.canCapture) {
            if (Pe > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ee,
                  args: Me,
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
          trace: (ee, Me) => this.captureLog({
            body: ee,
            level: "trace",
            attributes: Me
          }),
          debug: (ee, Me) => this.captureLog({
            body: ee,
            level: "debug",
            attributes: Me
          }),
          info: (ee, Me) => this.captureLog({
            body: ee,
            level: "info",
            attributes: Me
          }),
          warn: (ee, Me) => this.captureLog({
            body: ee,
            level: "warn",
            attributes: Me
          }),
          error: (ee, Me) => this.captureLog({
            body: ee,
            level: "error",
            attributes: Me
          }),
          fatal: (ee, Me) => this.captureLog({
            body: ee,
            level: "fatal",
            attributes: Me
          })
        }), this._capture_logger
      }
      flushLogs(ee) {
        this._client && (ee ? this._flushViaTransport(ee) : (this._core && this._core.flush().catch((ee => this._logFlushError(ee))), this._consoleCore && this._consoleCore.flush().catch((ee => this._logFlushError(ee)))))
      }
      flush() {
        var ee = this;
        return xP((function*() {
          var Me, Pe;
          const Be = null === (Me = ee._core) || void 0 === Me ? void 0 : Me.flush().catch((Me => ee._logFlushError(Me))),
            fe = null === (Pe = ee._consoleCore) || void 0 === Pe ? void 0 : Pe.flush().catch((Me => ee._logFlushError(Me)));
          yield Be, yield fe
        }))()
      }
      _logFlushError(ee) {
        Ui(ee) || this._logger.error("PostHog logs flush failed:", ee)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ee = this._getConsoleLoader();
        if (ee) {
          this._isLoading = !0;
          try {
            ee(((ee, Me) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ee || !Me) this._logger.error("Could not load logs script", ee), this._stopConsoleRecorder();
                else {
                  const ee = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Me.initialize(this._client), this._isLoaded = !0, ee.length > 0 && Me.replay(this._client, ee)
                }
            }))
          } catch (ee) {
            throw this._isLoading = !1, ee
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ee, Me) {
        const Pe = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Pe.canCapture
          },
          getPersistedProperty: Me => Me === FP.LogsQueue ? ee() : void 0,
          setPersistedProperty(ee, Pe) {
            ee === FP.LogsQueue && Me(null != Pe ? Pe : [])
          },
          _sendLogsBatch: ee => this._sendLogsBatch(ee),
          getLibraryId: () => Pe.library.name,
          getLibraryVersion: () => Pe.library.version
        }
      }
      _sendLogsBatch(ee) {
        return new Promise((Me => {
          if (VF(this._consecutiveStatusZeroFailures, 3)) return void Me({
            kind: "fatal",
            error: gi(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Pe = !1;
          const Be = ee => {
              Pe || (Pe = !0, clearTimeout(fe), Me(ee))
            },
            fe = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Be({
                kind: "retry-later",
                error: gi(void 0, "logs request timed out")
              })
            }), 9e4),
            Ee = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ee,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ee => {
            var Me;
            const Pe = ee.statusCode;
            this._trackEndpointReachability(Pe, Ee), Pe >= 200 && 300 > Pe ? Be({
              kind: "ok"
            }) : 413 === Pe ? Be({
              kind: "too-large"
            }) : 0 !== Pe && 408 !== Pe && 429 !== Pe && 500 > Pe ? Be({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Pe}`)
            }) : 0 === Pe ? (ee.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Be({
              kind: "retry-later",
              error: gi(ee.error, "logs request failed before receiving an HTTP response")
            })) : Be({
              kind: "retry-later",
              error: null !== (Me = ee.error) && void 0 !== Me ? Me : new Error(`logs request failed with status ${Pe}`)
            })
          }), (ee => {
            Be({
              kind: "retry-later",
              error: ee
            })
          }))
        }))
      }
      _trackEndpointReachability(ee, Me) {
        (0 !== ee || Me) && (this._consecutiveStatusZeroFailures = yF(ee, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ee) {
        this._queue.length > 0 && this._drainQueueViaTransport(ee, this._queue, this._resolvedConfig, this._client.library.name, (ee => {
          this._queue = ee
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ee, this._consoleQueue, this._consoleResolvedConfig, Qi, (ee => {
          this._consoleQueue = ee
        }))
      }
      _drainQueueViaTransport(ee, Me, Pe, Be, fe) {
        if (0 === Me.length) return;
        const Ee = Me.map((ee => ee.record));
        fe([]);
        const Ne = AN(Ee, nN(Pe, this._client.library.name, this._client.library.version), Be, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Ne,
          compression: "best-available",
          transport: ee,
          timeoutMs: 6e4
        }).catch((ee => this._logFlushError(ee)))
      }
    };
    const ki = CN("[NetworkMetrics]"),
      ii = () => {
        var ee;
        return (null == jM || null === (ee = jM.performance) || void 0 === ee ? void 0 : ee.now) ? jM.performance.now() : Date.now()
      },
      di = {
        "http:": 80,
        "https:": 443
      },
      mi = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Oi = (ee, Me) => {
        var Pe;
        const Be = String(Me);
        return {
          method: String(ee).toUpperCase(),
          url: (null === (Pe = CF(Be)) || void 0 === Pe ? void 0 : Pe.href) || Be
        }
      },
      Ri = function(ee, Me, Pe, Be, fe, Ee) {
        let Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Qe, Fe;
          const ge = fe();
          if (!ge) return;
          const Ue = Pe || void 0,
            Ke = ii() - Be,
            ke = CF(Me.url);
          if (ke && "http:" !== ke.protocol && "https:" !== ke.protocol) return;
          const ie = {
              url: (null == ke ? void 0 : ke.href) || Me.url,
              method: Me.method
            },
            de = SP(ge.name) ? ge.name(ie) : bP(ge.name) ? ge.name : "http.client.request.duration";
          if (!de) return;
          const me = Ne && !Ue ? void 0 : ((ee, Me) => ee ? 400 > ee ? void 0 : String(ee) : (null == Me ? void 0 : Me.name) || "_OTHER")(Ue, Ee),
            Oe = Zf(Zf(Zf(Zf(Zf({}, (ee => {
              const Me = mi.has(ee) ? ee : "_OTHER";
              return Zf({
                "http.request.method": Me
              }, "_OTHER" === Me && ee !== Me ? {
                "http.request.method_original": ee
              } : {})
            })(ie.method)), ke ? (ee => {
              return {
                "server.address": ee.hostname.startsWith("[") && ee.hostname.endsWith("]") ? ee.hostname.slice(1, -1) : ee.hostname,
                "server.port": Number(ee.port) || di[ee.protocol],
                "url.scheme": ee.protocol.slice(0, -1),
                "url.template": (Me = ee.pathname, Me.split("/").map((ee => (ee => /^\d+$/.test(ee) || ee.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ee))(ee) ? ":id" : ee)).join("/"))
              };
              var Me
            })(ke) : {}), Ue ? {
              "http.response.status_code": Ue
            } : {}), me ? {
              "error.type": me
            } : {}), null === (Qe = ge.attributes) || void 0 === Qe ? void 0 : Qe.call(ge, ie, {
              status: Ue,
              durationMs: Ke
            }));
          null === (Fe = ee.metrics) || void 0 === Fe || Fe.histogram(de, Ke, {
            unit: "ms",
            attributes: Oe
          })
        } catch (ee) {
          ki.error("Failed to record network metric", ee)
        }
      },
      ui = () => {},
      Zi = (ee, Me) => SP(null == jM ? void 0 : jM.fetch) ? Bk(jM, "fetch", (Pe => function() {
        for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
        const Ne = ii(),
          Qe = Pe.apply(this, fe);
        if (!Me()) return Qe;
        try {
          var Fe, ge, Ue;
          const [Pe, Be] = fe, Ee = Oi(null !== (Fe = null !== (ge = null == Be ? void 0 : Be.method) && void 0 !== ge ? ge : null == Pe ? void 0 : Pe.method) && void 0 !== Fe ? Fe : "GET", null !== (Ue = null == Pe ? void 0 : Pe.url) && void 0 !== Ue ? Ue : Pe);
          return Qe.then((Pe => (Ri(ee, Ee, null == Pe ? void 0 : Pe.status, Ne, Me, void 0, !0), Pe)), (Pe => {
            throw Ri(ee, Ee, void 0, Ne, Me, Pe), Pe
          }))
        } catch (ee) {
          return ki.error("Failed to observe fetch", ee), Qe
        }
      })) : ui,
      Si = (ee, Me) => {
        var Pe;
        const Be = null == jM || null === (Pe = jM.XMLHttpRequest) || void 0 === Pe ? void 0 : Pe.prototype;
        if (!Be) return ui;
        const fe = new WeakMap,
          Ee = Bk(Be, "open", (ee => function() {
            for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
            try {
              (() => ZU.has(this))() || fe.set(this, Oi(Pe[0], Pe[1]))
            } catch (ee) {
              ki.error("Failed to observe XHR open", ee)
            }
            return ee.apply(this, Pe)
          })),
          Ne = Bk(Be, "send", (Pe => function() {
            let Be;
            try {
              const Pe = fe.get(this);
              if (Pe && Me()) {
                const fe = ii();
                Be = () => {
                  this.removeEventListener("loadend", Be), Ri(ee, Pe, this.status, fe, Me)
                }, jN(this, "loadend", Be)
              }
            } catch (ee) {
              ki.error("Failed to observe XHR send", ee)
            }
            try {
              for (var Ee = arguments.length, Ne = new Array(Ee), Qe = 0; Qe < Ee; Qe++) Ne[Qe] = arguments[Qe];
              return Pe.apply(this, Ne)
            } catch (ee) {
              throw Be && this.removeEventListener("loadend", Be), ee
            }
          }));
        return () => {
          Ee(), Ne()
        }
      },
      ri = new WeakMap,
      Ii = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Di = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function bi(ee) {
      if (ee) return !0 === ee ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ee.intent,
        model: !1 !== ee.model
      }
    }

    function vi(ee, Me) {
      return {}.hasOwnProperty.call(ee, Me)
    }

    function ni(ee, Me) {
      const Pe = Object.create(ee);
      return Me && Object.defineProperty(Pe, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Me
      }), Pe
    }

    function Ai(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!bP(ee)) return;
      const Be = ee.trim();
      return Be ? (Pe ? function(ee, Me) {
        return function(ee) {
          return ee.length >= 10240 && (oE.test(ee) || function(ee) {
            const Me = XE.exec(ee);
            if (!Me) return !1;
            let Pe;
            try {
              Pe = decodeURIComponent(ee.slice(Me[0].length))
            } catch (ee) {
              return !1
            }
            return lE.test(Pe.replace(/[\r\n]/g, ""))
          }(ee) || JE.test(ee) && wE.test(ee))
        }(ee) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ee, Me, Pe) {
          const Be = 4 * Pe.maxStringLength;
          if (ee.length > Be) {
            const fe = Me(ee.slice(0, function(ee, Me) {
              let Pe = Me;
              for (; Pe > 0 && !LE.test(ee[Pe - 1]);) Pe--;
              return Pe
            }(ee, Be)));
            if (fe.length >= 2 * Pe.maxStringLength) return fe + Pe.truncationSuffix
          }
          return Me(ee)
        }(ee, (ee => function(ee) {
          return gN(ee, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ee) {
          let Me = ee.replace(qE, " ");
          return Me = Me.replace(zE, aE), Me = Me.replace(pE, aE), Me = Me.replace(cE, `$1${aE}`), Me = Me.replace(sE, kN), Me = Me.replace(jE, aE), Me = Me.replace(tE, `$1${aE}`), Me = Me.replace(eN, `$1${aE}`), Me
        }(UN(ee)))), Me)
      }(Be, Di) : Be).slice(0, Me) : void 0
    }

    function ai(ee) {
      try {
        return rP(ee) && !0 === ee.isError
      } catch (ee) {
        return !1
      }
    }
    const oi = {
        featureFlags: class extends Hk {
          constructor(ee) {
            const Me = new zk(ee.config, ee._shouldDisableFlags());
            super(Me), this.name = ZK, this._instance = ee, this._mutableConfigSource = Me
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ee, Me) {
            this._mutableConfigSource.update(ee, Me), this._onConfigUpdated()
          }
        }
      },
      wi = {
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
            var ee, Me;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ee = null === (Me = this._lazyLoadedSessionRecording) || void 0 === Me ? void 0 : Me.status) && void 0 !== ee ? ee : this._recordingStatus
          }
          constructor(ee) {
            if (this._instance = ee, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Uk, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ee, Me;
                if (!(null == tM ? void 0 : tM.visibilityState) || "visible" === tM.visibilityState) return !0;
                const Pe = null == jM || null === (ee = jM.performance) || void 0 === ee || null === (Me = ee.getEntriesByType) || void 0 === Me ? void 0 : Me.call(ee, "visibility-state");
                return !(null == Pe ? void 0 : Pe.length) || Pe.some((ee => "visible" === ee.name))
              })(), this._onVisibilityChange = () => {
                var ee, Me;
                "visible" === (null == tM ? void 0 : tM.visibilityState) && (this._documentWasEverVisible = !0, null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || null === (Me = ee.setDocumentWasEverVisible) || void 0 === Me || Me.call(ee, !0))
              }, !this._instance.sessionManager) throw kk.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == tM ? void 0 : tM.addEventListener) && jN(tM, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ee = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Me;
            this._sessionRecordingDisposed = !0, null == tM || null === (Me = tM.removeEventListener) || void 0 === Me || Me.call(tM, "visibilitychange", this._onVisibilityChange), ee ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ee;
            const Me = !!(null === (ee = this._instance.get_property("$session_recording_remote_config")) || void 0 === ee ? void 0 : ee.enabled),
              Pe = !this._config.disable_session_recording,
              Be = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return jM && Me && Pe && !Be
          }
          startIfEnabledOrStop(ee) {
            var Me;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Me = this._lazyLoadedSessionRecording) || void 0 === Me ? void 0 : Me.isStarted)) return;
            const Pe = !DP(Object.assign) && !DP(Array.from);
            this._isRecordingEnabled && Pe ? (this._lazyLoadAndStart(ee), kk.info("starting")) : (this._recordingStatus = Uk, this.stopRecording())
          }
          _lazyLoadAndStart(ee) {
            var Me, Pe;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Kk), (null == QP || null === (Me = QP.__PosthogExtensions__) || void 0 === Me || null === (Me = Me.rrweb) || void 0 === Me ? void 0 : Me.record) && (null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe ? void 0 : Pe.initSessionRecording)) this._onScriptLoaded(ee);
              else {
                var Be, fe;
                const Me = this._instance.sessionManager;
                null === (Be = QP.__PosthogExtensions__) || void 0 === Be || null === (fe = Be.loadExternalDependency) || void 0 === fe || fe.call(Be, this._instance, this._scriptName, (Pe => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Me) return Pe ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), kk.error("could not load recorder", Pe)) : void this._onScriptLoaded(ee);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ee, Me;
            null === (ee = this._persistFlagsOnSessionListener) || void 0 === ee || ee.call(this), this._persistFlagsOnSessionListener = void 0, null === (Me = this._lazyLoadedSessionRecording) || void 0 === Me || Me.stop()
          }
          _discardRecording() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Me, Pe;
            null === (Me = this._persistFlagsOnSessionListener) || void 0 === Me || Me.call(this), this._persistFlagsOnSessionListener = void 0, null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe || Pe.discard({
              discardProducerEvents: ee
            })
          }
          _resetSampling() {
            var ee, Me;
            null === (ee = this._persistence) || void 0 === ee || ee.unregister("$session_is_sampled"), null === (Me = this._persistence) || void 0 === Me || Me.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ee, Me) {
            if (AP(ee)) return null;
            const Pe = aP(ee) ? ee : parseFloat(ee);
            return "number" != typeof(Be = Pe) || !Number.isFinite(Be) || 0 > Be || Be > 1 ? (kk.warn(`${Me} must be between 0 and 1. Ignoring invalid value:`, ee), null) : Pe;
            var Be
          }
          _persistRemoteConfig(ee) {
            if (this._persistence) {
              var Me, Pe;
              const Be = this._persistence,
                fe = () => {
                  var Me;
                  const Pe = !1 === ee.sessionRecording ? void 0 : ee.sessionRecording,
                    fe = this._validateSampleRate(null === (Me = this._config.session_recording) || void 0 === Me ? void 0 : Me.sampleRate, "session_recording.sampleRate"),
                    Ee = this._validateSampleRate(null == Pe ? void 0 : Pe.sampleRate, "remote config sampleRate"),
                    Ne = null != fe ? fe : Ee;
                  AP(Ne) && this._resetSampling();
                  const Qe = null == Pe ? void 0 : Pe.minimumDurationMilliseconds;
                  Be.register({
                    [He]: Zf(Zf({
                      cache_timestamp: Date.now(),
                      enabled: !!Pe
                    }, Pe), {}, {
                      networkPayloadCapture: Zf({
                        capturePerformance: ee.capturePerformance
                      }, null == Pe ? void 0 : Pe.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Pe ? void 0 : Pe.recordCanvas,
                        fps: null == Pe ? void 0 : Pe.canvasFps,
                        quality: null == Pe ? void 0 : Pe.canvasQuality
                      },
                      sampleRate: Ne,
                      minimumDurationMilliseconds: DP(Qe) ? null : Qe,
                      endpoint: null == Pe ? void 0 : Pe.endpoint,
                      triggerMatchType: null == Pe ? void 0 : Pe.triggerMatchType,
                      masking: null == Pe ? void 0 : Pe.masking,
                      urlTriggers: null == Pe ? void 0 : Pe.urlTriggers,
                      version: null == Pe ? void 0 : Pe.version,
                      triggerGroups: null == Pe ? void 0 : Pe.triggerGroups
                    })
                  })
                };
              fe(), null === (Me = this._persistFlagsOnSessionListener) || void 0 === Me || Me.call(this), this._persistFlagsOnSessionListener = null === (Pe = this._instance.sessionManager) || void 0 === Pe ? void 0 : Pe.onSessionId(fe)
            }
          }
          onRemoteConfig(ee) {
            const Me = ee.ok ? ee.config : void 0;
            return Me && "sessionRecording" in Me ? !1 === Me.sessionRecording ? (this._persistRemoteConfig(Me), void this._discardRecording()) : (this._persistRemoteConfig(Me), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [wM]: !0
            }), kk.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Pe;
            (null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe ? void 0 : Pe.log) ? this._lazyLoadedSessionRecording.log(ee, Me): kk.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ee, Me;
            const Pe = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.persistence) || void 0 === ee ? void 0 : ee.get_property(He);
            return (null == Pe || null === (Me = Pe.scriptConfig) || void 0 === Me ? void 0 : Me.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ee = this._instance.get_property(He);
            if (!ee) return !1;
            let Me;
            try {
              Me = "object" == typeof ee ? ee : JSON.parse(ee)
            } catch (ee) {
              return kk.warn("persisted remote config for session recording is invalid and will be ignored", ee), !1
            }
            return !AP(Me.cache_timestamp) && 36e5 >= Date.now() - Me.cache_timestamp
          }
          _onScriptLoaded(ee) {
            var Me, Pe, Be;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Me = QP.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.initSessionRecording)) return kk.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [oM]: !0
              });
              var fe;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (fe = QP.__PosthogExtensions__) || void 0 === fe ? void 0 : fe.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", kk.info("persisted remote config is stale, requesting fresh config before starting"), void new Cg(this._instance).load()
              }
              this._recordingStatus = Kk, null === (Pe = (Be = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Pe || Pe.call(Be, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ee)
            } else this._recordingStatus = Uk
          }
          onRRwebEmit(ee) {
            var Me, Pe;
            null === (Me = this._lazyLoadedSessionRecording) || void 0 === Me || null === (Pe = Me.onRRwebEmit) || void 0 === Pe || Pe.call(Me, ee)
          }
          overrideLinkedFlag() {
            var ee, Me;
            this._lazyLoadedSessionRecording || null === (Me = this._persistence) || void 0 === Me || Me.register({
              $replay_override_linked_flag: !0
            }), null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || ee.overrideLinkedFlag()
          }
          overrideSampling() {
            var ee, Me;
            this._lazyLoadedSessionRecording || null === (Me = this._persistence) || void 0 === Me || Me.register({
              $replay_override_sampling: !0
            }), null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || ee.overrideSampling()
          }
          overrideTrigger(ee) {
            var Me, Pe;
            this._lazyLoadedSessionRecording || null === (Pe = this._persistence) || void 0 === Pe || Pe.register({
              ["url" === ee ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Me = this._lazyLoadedSessionRecording) || void 0 === Me || Me.overrideTrigger(ee)
          }
          get sdkDebugProperties() {
            var ee;
            const Me = {};
            for (const Be of ik) {
              var Pe;
              const ee = null === (Pe = this._instance.sessionPersistence) || void 0 === Pe ? void 0 : Pe.get_property(Be);
              DP(ee) || (Me[Be] = ee)
            }
            return Zf(Zf({}, Me), (null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee ? void 0 : ee.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ee, Me) {
            var Pe;
            return !!(null === (Pe = this._lazyLoadedSessionRecording) || void 0 === Pe ? void 0 : Pe.tryAddCustomEvent(ee, Me))
          }
          flushBeforeIdentityReset() {
            var ee, Me;
            null === (ee = this._lazyLoadedSessionRecording) || void 0 === ee || null === (Me = ee.flushBeforeIdentityReset) || void 0 === Me || Me.call(ee)
          }
        }
      },
      Ji = {
        autocapture: class extends hK {
          constructor(ee) {
            super(new tK(ee)), this.instance = ee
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
            this.isEnabled && (LN.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, LN.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            jM && jM.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ee) {
            var Me;
            if (!jM || (null === (Me = jM.history[ee]) || void 0 === Me ? void 0 : Me.__posthog_wrapped__)) return;
            const Pe = this;
            Bk(jM.history, ee, (Me => function(Be, fe, Ee) {
              var Ne;
              Pe._isUrlChanging(Ee) && Pe._flushPendingPageview(), Me.call(this, Be, fe, Ee), Pe._capturePageview(ee, !Pe._isFlushingPageview && "popstate" !== (null == jM || null === (Ne = jM.event) || void 0 === Ne ? void 0 : Ne.type))
            }))
          }
          _getCurrentLocation() {
            const ee = null == jM ? void 0 : jM.location;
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
            } : rP(ee) ? ee : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ee) {
            const Me = this._getCaptureOptions(),
              Pe = this._lastLocation;
            return !(!Pe || !(Me.path && ee.pathname !== Pe.pathname || Me.search && ee.search !== Pe.search || this._shouldCaptureHashChanges(Me) && ee.hash !== Pe.hash))
          }
          _capturePageview(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Me || this._flushPendingPageview();
              const Pe = this._getCurrentLocation();
              if (!Pe) return;
              if (this._hasLocationChanged(Pe)) {
                const Pe = () => this._instance.capture(qM, {
                  navigation_type: ee
                });
                Me ? (this._pendingPageview = Pe, Promise.resolve().then((() => this._flushPendingPageview()))) : Pe()
              }
              this._lastLocation = Pe
            } catch (Me) {
              LN.error(`Error capturing ${ee} pageview`, Me)
            }
          }
          _isUrlChanging(ee) {
            var Me, Pe;
            return !(AP(ee) || !jM) && (null === (Me = CF(String(ee))) || void 0 === Me ? void 0 : Me.href) !== (null === (Pe = jM.location) || void 0 === Pe ? void 0 : Pe.href)
          }
          _flushPendingPageview() {
            const ee = this._pendingPageview;
            if (ee) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ee()
              } catch (ee) {
                LN.error("Error capturing deferred pageview", ee)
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
            jN(jM, "popstate", ee), this._popstateListener = () => {
              jM && jM.removeEventListener("popstate", ee)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ee = () => {
              this._capturePageview("hashchange")
            };
            jN(jM, "hashchange", ee), this._hashchangeListener = () => {
              jM && jM.removeEventListener("hashchange", ee)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ee) {
            var Me;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ee, this._enabledServerSide = !!(null === (Me = this.instance.persistence) || void 0 === Me ? void 0 : Me.props[Ge]), this.rageclicks = new zK(ee.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ee = 5e3;
            return rP(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ee = this._config.capture_heatmaps.flush_interval_milliseconds), ee
          }
          get isEnabled() {
            return AP(this._config.capture_heatmaps) ? AP(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              dk.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ee;
              clearInterval(null !== (ee = this._flushInterval) && void 0 !== ee ? ee : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Me = ee.config;
            if (!("heatmaps" in Me)) return;
            const Pe = !!Me.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ge]: Pe
            }), this._enabledServerSide = Pe, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ee = this._buffer;
            return this._buffer = void 0, ee
          }
          _onDeadClick(ee) {
            mk(ee.originalEvent) && this._onClick(ee.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == tM ? void 0 : tM.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            jM && tM && (this._flushHandler = this._flush.bind(this), jN(jM, HM, this._flushHandler), this._onClickHandler = ee => this._onClick(ee || (null == jM ? void 0 : jM.event)), jN(tM, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ee => this._onMouseMove(ee || (null == jM ? void 0 : jM.event)), jN(tM, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new IF(this.instance, SF, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), jN(tM, re, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ee;
            jM && tM && (this._flushHandler && jM.removeEventListener(HM, this._flushHandler), this._onClickHandler && tM.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && tM.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && tM.removeEventListener(re, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ee = this._deadClicksCapture) || void 0 === ee || ee.stop(), this._initialized = !1)
          }
          _getProperties(ee, Me) {
            const Pe = this.instance.scrollManager.scrollY(),
              Be = this.instance.scrollManager.scrollX(),
              fe = this.instance.scrollManager.scrollElement(),
              Ee = function(ee, Me, Pe) {
                let Be = ee;
                for (; Be && oQ(Be) && !wQ(Be, "body");) {
                  if (Be === Pe) return !1;
                  let Qe;
                  try {
                    var fe, Ee, Ne;
                    Qe = null === (fe = null !== (Ee = null === (Ne = Be.ownerDocument) || void 0 === Ne ? void 0 : Ne.defaultView) && void 0 !== Ee ? Ee : jM) || void 0 === fe ? void 0 : fe.getComputedStyle(Be).position
                  } catch (ee) {
                    return !1
                  }
                  if (kP(Me, Qe)) return !0;
                  Be = xQ(Be)
                }
                return !1
              }(CQ(ee), ["fixed", "sticky"], fe);
            return {
              x: ee.clientX + (Ee ? 0 : Be),
              y: ee.clientY + (Ee ? 0 : Pe),
              target_fixed: Ee,
              type: Me
            }
          }
          _onClick(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Pe;
            if (aQ(ee.target) || !mk(ee)) return;
            const Be = this._getProperties(ee, Me);
            (null === (Pe = this.rageclicks) || void 0 === Pe ? void 0 : Pe.isRageClick(ee.clientX, ee.clientY, (new Date).getTime())) && PF(CQ(ee), this.instance.config.rageclick) && this._capture(Zf(Zf({}, Be), {}, {
              type: "rageclick"
            })), this._capture(Be)
          }
          _onMouseMove(ee) {
            !aQ(ee.target) && mk(ee) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ee, "mousemove"))
            }), 500))
          }
          _capture(ee) {
            if (!jM) return;
            const Me = this._config.disable_capture_url_hashes ? Uf(jM.location.href) : jM.location.href,
              Pe = this._config.custom_personal_data_properties,
              Be = this._config.mask_personal_data_properties ? [...xF, ...Pe || []] : [],
              fe = YF(Me, Be, qF);
            this._buffer = this._buffer || {}, this._buffer[fe] || (this._buffer[fe] = []), this._buffer[fe].push(ee)
          }
          _flush() {
            this._buffer && !IP(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: IF,
        webVitalsAutocapture: class {
          constructor(ee) {
            var Me;
            this._instance = ee, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Zf({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ee, Me) => Zf(Zf({}, ee), {}, {
                [`$web_vitals_${Me.name}_event`]: Zf({}, Me),
                [`$web_vitals_${Me.name}_value`]: Me.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ee => {
              var Me;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, AP(null == ee ? void 0 : ee.name) || AP(null == ee ? void 0 : ee.value)) return void Ek.error("Invalid metric received", ee);
              const Pe = "string" == typeof ee.navigationURL ? ee.navigationURL : void 0,
                Be = this._maskedURL(Pe);
              if (DP(Be)) return;
              const fe = aP(ee.navigationId) || "string" == typeof ee.navigationId ? `navigation:${ee.navigationId}` : `url:${Be}`;
              if (this._maxAllowedValue && ee.value >= this._maxAllowedValue) return void Ek.error("Ignoring metric with value >= " + this._maxAllowedValue, ee);
              this._buffer.navigationKey !== fe && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), DP(this._buffer.navigationKey) && (this._buffer.navigationKey = fe, this._buffer.url = Be), this._buffer.firstMetricTimestamp = DP(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Ee = null === (Me = this._instance.sessionManager) || void 0 === Me ? void 0 : Me.checkAndGetSessionAndWindowId(!0),
                Ne = Zf(Zf(Zf({}, ee), Pe ? {
                  navigationURL: Be
                } : {}), {}, {
                  $current_url: Be,
                  timestamp: Date.now()
                });
              if (delete Ne.entries, rP(ee.attribution) && this.attributionMetrics.indexOf(ee.name) > -1) {
                const Me = {};
                for (const Pe of gk) {
                  const Be = "url" === Pe && "string" == typeof ee.attribution[Pe] ? this._maskedURL(ee.attribution[Pe]) : ee.attribution[Pe];
                  DP(Be) || (Me[Pe] = Be)
                }
                Ne.attribution = Me
              } else delete Ne.attribution;
              DP(Ee) || (Ne.$session_id = Ee.sessionId, Ne.$window_id = Ee.windowId), this._buffer.metrics.push(Ne), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ee, Me, Pe, Be, fe = !1;
              const Ee = QP.__PosthogExtensions__,
                Ne = null == Ee ? void 0 : Ee.postHogWebVitalsCallbacksByFlavor,
                Qe = (null == Ne ? void 0 : Ne[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && DP(Ne) ? null == Ee ? void 0 : Ee.postHogWebVitalsCallbacks : void 0);
              if (!DP(Qe)) {
                const Ee = Qe.withoutAttribution,
                  Ne = this.attributionMetrics;
                fe = !DP(Ee), ee = Ne.indexOf("LCP") > -1 ? Qe.onLCP : (null == Ee ? void 0 : Ee.onLCP) || Qe.onLCP, Me = Ne.indexOf("CLS") > -1 ? Qe.onCLS : (null == Ee ? void 0 : Ee.onCLS) || Qe.onCLS, Pe = Ne.indexOf("FCP") > -1 ? Qe.onFCP : (null == Ee ? void 0 : Ee.onFCP) || Qe.onFCP, Be = Ne.indexOf("INP") > -1 ? Qe.onINP : (null == Ee ? void 0 : Ee.onINP) || Qe.onINP
              }
              if (!(ee && Me && Pe && Be)) return void Ek.error("web vitals callbacks not loaded - not starting");
              const Fe = {
                  reportSoftNavs: this.useSoftNavs
                },
                ge = fe && this.attributionMetrics.indexOf("INP") > -1 ? Zf(Zf({}, Fe), {}, {
                  includeProcessedEventEntries: !1
                }) : Fe;
              this.allowedMetrics.indexOf("LCP") > -1 && ee(this._addToBuffer.bind(this), Fe), this.allowedMetrics.indexOf("CLS") > -1 && Me(this._addToBuffer.bind(this), Fe), this.allowedMetrics.indexOf("FCP") > -1 && Pe(this._addToBuffer.bind(this), Fe), this.allowedMetrics.indexOf("INP") > -1 && Be(this._addToBuffer.bind(this), ge), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Me = this._instance.persistence) || void 0 === Me ? void 0 : Me.props[Ce]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ee, Me;
            const Pe = rP(this._perfConfig) ? null === (ee = this._perfConfig) || void 0 === ee ? void 0 : ee.web_vitals_allowed_metrics : void 0;
            return AP(Pe) ? (null === (Me = this._instance.persistence) || void 0 === Me ? void 0 : Me.props.$web_vitals_allowed_metrics) || Qk : Pe
          }
          get flushToCaptureTimeoutMs() {
            return (rP(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ee = rP(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return wP(ee) ? ee ? Qk : [] : ZP(ee) ? ee : Fk
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ee = rP(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ee && ee
          }
          get _maxAllowedValue() {
            const ee = rP(this._perfConfig) && aP(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Nk;
            return ee > 0 && 6e4 >= ee ? Nk : ee
          }
          get isEnabled() {
            const ee = null == eP ? void 0 : eP.protocol;
            if ("http:" !== ee && "https:" !== ee) return Ek.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Me = rP(this._perfConfig) ? this._perfConfig.web_vitals : wP(this._perfConfig) ? this._perfConfig : void 0;
            return wP(Me) ? Me : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Ek.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Me = ee.config;
            if (!("capturePerformance" in Me)) return;
            const Pe = rP(Me.capturePerformance) && !!Me.capturePerformance.web_vitals,
              Be = rP(Me.capturePerformance) ? Me.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Ce]: Pe
            }), this._instance.persistence.register({
              [xe]: Be
            })), this._enabledServerSide = Pe, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ee) {
            var Me;
            const Pe = QP.__PosthogExtensions__,
              Be = this._callbackFlavor,
              fe = null == Pe ? void 0 : Pe.postHogWebVitalsCallbacksByFlavor;
            (null == fe ? void 0 : fe[Be]) || "web-vitals" === Be && DP(fe) && (null == Pe ? void 0 : Pe.postHogWebVitalsCallbacks) ? ee() : null == Pe || null === (Me = Pe.loadExternalDependency) || void 0 === Me || Me.call(Pe, this._instance, Be, (Me => {
              Me ? Ek.error("failed to load script", Me) : ee()
            }))
          }
          _maskedURL(ee) {
            const Me = ee || (null == jM ? void 0 : jM.location.href);
            if (!Me) return void Ek.error("Could not determine current URL");
            const Pe = this._instance.config.disable_capture_url_hashes ? Uf(Me) : Me,
              Be = this._instance.config.custom_personal_data_properties,
              fe = this._instance.config.mask_personal_data_properties ? [...xF, ...Be || []] : [];
            return YF(Pe, fe, qF)
          }
        }
      },
      Xi = {
        exceptionObserver: class {
          constructor(ee) {
            var Me;
            this._startCapturing = () => {
              var ee;
              if (!jM || !this.isEnabled || !(null === (ee = QP.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.errorWrappingFunctions)) return;
              const Me = QP.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Pe = QP.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Be = QP.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Me(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Pe(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Be(this.captureException.bind(this)))
              } catch (ee) {
                ek.error("failed to start", ee), this._stopCapturing()
              }
            }, this._instance = ee, this._remoteEnabled = !!(null === (Me = this._instance.persistence) || void 0 === Me ? void 0 : Me.props[Ve]), this._rateLimiter = new cP(Zf(Zf({}, function() {
              let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Me, Pe, Be, fe;
              return {
                refillRate: null !== (Me = null !== (Pe = ee.exceptionRateLimiterRefillRate) && void 0 !== Pe ? Pe : ee.__exceptionRateLimiterRefillRate) && void 0 !== Me ? Me : 1,
                bucketSize: null !== (Be = null !== (fe = ee.exceptionRateLimiterBucketSize) && void 0 !== fe ? fe : ee.__exceptionRateLimiterBucketSize) && void 0 !== Be ? Be : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: ek
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ee = this._instance.config.capture_exceptions;
            let Me = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return rP(ee) ? Me = Zf(Zf({}, Me), ee) : (DP(ee) ? this._remoteEnabled : ee) && (Me = Zf(Zf({}, Me), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Me
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (ek.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ee) {
            var Me, Pe, Be;
            (null === (Me = QP.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.errorWrappingFunctions) ? ee(): null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Be = Pe.loadExternalDependency) || void 0 === Be || Be.call(Pe, this._instance, "exception-autocapture", (Me => {
              if (Me) return ek.error("failed to load script", Me);
              ee()
            }))
          }
          _stopCapturing() {
            var ee, Me, Pe;
            null === (ee = this._unwrapOnError) || void 0 === ee || ee.call(this), this._unwrapOnError = void 0, null === (Me = this._unwrapUnhandledRejection) || void 0 === Me || Me.call(this), this._unwrapUnhandledRejection = void 0, null === (Pe = this._unwrapConsoleError) || void 0 === Pe || Pe.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ee) {
            if (!ee.ok) return;
            const Me = ee.config;
            "autocaptureExceptions" in Me && (this._remoteEnabled = !!Me.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Ve]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ee) {
            try {
              var Me, Pe, Be;
              const fe = null !== (Me = null == ee || null === (Pe = ee.$exception_list) || void 0 === Pe || null === (Pe = Pe[0]) || void 0 === Pe ? void 0 : Pe.type) && void 0 !== Me ? Me : "Exception";
              if (this._rateLimiter.consumeRateLimit(fe)) return void ek.info("Skipping exception capture because of client rate limiting.", {
                exception: fe
              });
              null === (Be = this._instance.exceptions) || void 0 === Be || Be.sendExceptionEvent(ee)
            } catch (ee) {}
          }
        },
        exceptions: class {
          constructor(ee) {
            var Me, Pe;
            this._suppressionRules = [], this._errorPropertiesBuilder = new nf([new jf, new NE, new hf, new sf, new fE, new BE, new eE, new EE], function(ee) {
              for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
              return function(Me) {
                let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const fe = [],
                  Ee = Me.split("\n"),
                  Ne = Math.min(Ee.length, Be + 1e3),
                  Qe = [];
                for (let Ue = Be; Ne > Ue; Ue++) {
                  const Me = Ee[Ue];
                  if (Me.length > 1024) continue;
                  const Be = Wf.test(Me) ? Me.replace(Wf, "$1") : Me;
                  if (!Be.match(/\S*Error: /)) {
                    for (const Me of Pe) {
                      const Pe = Me(Be, ee);
                      if (Pe) {
                        fe.push(Pe);
                        const ee = Tf(fe);
                        if (ee) {
                          for (let Me = Qe.length - 1; Me >= 0; Me--) {
                            const Pe = Qe[Me];
                            if (ee.start >= Pe.start + Pe.length) break;
                            Qe.pop()
                          }
                          Qe.push(ee)
                        }
                        break
                      }
                    }
                    if (zf(fe, Qe) >= 50) break
                  }
                }
                const Fe = [...Qe].sort(((ee, Me) => Me.start - ee.start)),
                  ge = Fe[Fe.length - 1];
                if (ge) {
                  const ee = Hf(fe, ge);
                  fe.splice(ge.start - ee, ee);
                  for (const Me of Fe) Me.start -= ee
                }
                for (const ee of Fe) xf(fe, ee);
                return Qe.some((ee => 0 === ee.start && fe.length === ee.length)) && function(ee) {
                    const Me = ee.map((ee => `${ee.function}|${ee.filename}|${ee.lineno}|${ee.colno}|${ee.module}`));
                    let Pe = 0;
                    for (let Be = 1; Me.length > Be; Be++) pf(Me, Be, Pe) && (Pe = Be);
                    ee.push(...ee.splice(0, Pe))
                  }(fe),
                  function(ee) {
                    if (!ee.length) return [];
                    const Me = Array.from(ee);
                    return Me.reverse(), Me.slice(0, 50).map((ee => {
                      return Zf(Zf({}, ee), {}, {
                        filename: ee.filename || (Pe = Me, Pe[Pe.length - 1] || {}).filename,
                        function: ee.function || "?"
                      });
                      var Pe
                    }))
                  }(fe)
              }
            }("web:javascript", Vf, Cf)), this._instance = ee, this._suppressionRules = null !== (Me = null === (Pe = this._instance.persistence) || void 0 === Pe ? void 0 : Pe.get_property("$error_tracking_suppression_rules")) && void 0 !== Me ? Me : [], this._exceptionStepsConfig = KE(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new kE(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = KE(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ee) {
            var Me, Pe, Be;
            if (!ee.ok) return;
            const fe = ee.config;
            if (!("errorTracking" in fe)) return;
            const Ee = null !== (Me = null === (Pe = fe.errorTracking) || void 0 === Pe ? void 0 : Pe.suppressionRules) && void 0 !== Me ? Me : [],
              Ne = null === (Be = fe.errorTracking) || void 0 === Be ? void 0 : Be.captureExtensionExceptions;
            this._suppressionRules = Ee, this._instance.persistence && this._instance.persistence.register({
              [ye]: this._suppressionRules,
              [Le]: Ne
            })
          }
          get _captureExtensionExceptions() {
            var ee;
            const Me = !!this._instance.get_property(Le),
              Pe = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ee = null != Pe ? Pe : Me) && void 0 !== ee && ee
          }
          buildProperties(ee, Me) {
            return this._errorPropertiesBuilder.buildFromUnknown(ee, {
              syntheticException: null == Me ? void 0 : Me.syntheticException,
              mechanism: {
                handled: null == Me ? void 0 : Me.handled
              }
            })
          }
          addExceptionStep(ee, Me) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!bP(ee) || 0 === ee.trim().length) return void ck.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Pe,
                droppedKeys: Be
              } = function(ee) {
                if (!ee) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Me = [];
                return {
                  sanitizedProperties: Object.keys(ee).reduce(((Pe, Be) => gE.has(Be) ? (Me.push(Be), Pe) : (Pe[Be] = ee[Be], Pe)), {}),
                  droppedKeys: Me
                }
              }(this._coerceExceptionStepProperties(Me));
              Be.length > 0 && ck.warn("Ignoring reserved exception step fields", {
                droppedKeys: Be
              }), this._exceptionStepsBuffer.add(Zf({
                [QE]: ee,
                [FE]: (new Date).toISOString()
              }, Pe))
            } catch (ee) {
              ck.error("Failed to add exception step. Ignoring breadcrumb.", ee)
            }
          }
          sendExceptionEvent(ee) {
            try {
              const Me = ee.$exception_list;
              if (this._isExceptionList(Me)) {
                if (this._matchesSuppressionRule(Me)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void ck.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Me)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void ck.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Me)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void ck.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Me)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void ck.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Pe = this._exceptionStepsConfig.enabled && AP(ee.$exception_steps) ? this._addBufferedExceptionSteps(ee) : ee,
                Be = function() {
                  if ("u" > typeof process) {
                    var ee;
                    const Me = null === (ee = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ee ? void 0 : ee.trim();
                    if (Me) return Me
                  }
                  const Me = globalThis._posthogReleaseId;
                  return "string" == typeof Me && Me.length > 0 ? Me : void 0
                }();
              Be && (Pe.$release_id = Be);
              try {
                const ee = this._instance.capture("$exception", Pe, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ee && this._exceptionStepsBuffer.clear(), ee
              } catch (ee) {
                return pk(ee) || ck.error("Failed to capture exception event. Dropping this exception.", ee), void this._exceptionStepsBuffer.clear()
              }
            } catch (ee) {
              return void(pk(ee) || ck.error("Failed to process exception event. Ignoring this exception.", ee))
            }
          }
          _addBufferedExceptionSteps(ee) {
            try {
              const Me = this._exceptionStepsBuffer.getAttachable();
              return 0 === Me.length ? ee : Zf(Zf({}, ee), {}, {
                $exception_steps: Me
              })
            } catch (fe) {
              return ck.error("Failed to read buffered exception steps. Capturing exception without steps.", fe), ee
            }
          }
          _addDroppedExceptionStep(ee) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [QE]: ee,
              [FE]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ee) {
            return rP(ee) ? Zf({}, ee) : {}
          }
          _getExceptionStepsConfig() {
            var ee, Me;
            return null !== (ee = null === (Me = this._instance.config.error_tracking) || void 0 === Me ? void 0 : Me.exception_steps) && void 0 !== ee ? ee : {}
          }
          _matchesSuppressionRule(ee) {
            if (0 === ee.length) return !1;
            try {
              const Me = ee.reduce(((ee, Me) => {
                let {
                  type: Pe,
                  value: Be
                } = Me;
                return bP(Pe) && Pe.length > 0 && ee.$exception_types.push(Pe), bP(Be) && Be.length > 0 && ee.$exception_values.push(Be), ee
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ee => {
                const Pe = ee.values.map((ee => {
                  const Pe = BK[ee.operator],
                    Be = Me[ee.key];
                  if (!Pe || !Be) return !1;
                  const fe = ZP(ee.value) ? ee.value : [ee.value];
                  return fe.length > 0 && Pe(fe, Be)
                }));
                return "OR" === ee.type ? Pe.some(Boolean) : Pe.every(Boolean)
              }))
            } catch (ee) {
              return ck.warn("Failed to evaluate suppression rules. Capturing the exception.", ee), !1
            }
          }
          _isExtensionException(ee) {
            const Me = ee.flatMap((ee => {
                var Me, Pe;
                return null !== (Me = null === (Pe = ee.stacktrace) || void 0 === Pe ? void 0 : Pe.frames) && void 0 !== Me ? Me : []
              })),
              Pe = Me.filter((ee => {
                let {
                  filename: Me
                } = ee;
                return !!Me && hk.some((ee => Me.startsWith(ee)))
              }));
            return 0 !== Pe.length && (!Pe.every((ee => {
              let {
                filename: Me
              } = ee;
              return !!Me && Me.startsWith(jk)
            })) || ee.some((ee => {
              let {
                type: Me,
                value: Pe
              } = ee;
              return "NoResponse" === Me || bP(Pe) && sk.some((ee => {
                let {
                  value: Me,
                  exact: Be
                } = ee;
                return Be ? Pe === Me : Pe.includes(Me)
              }))
            })) && !Me.some((ee => {
              let {
                in_app: Me,
                filename: Pe
              } = ee;
              return Me && !(null == Pe ? void 0 : Pe.startsWith(jk))
            })))
          }
          _isInjectedBrowserScriptException(ee) {
            return ee.some((ee => {
              let {
                value: Me
              } = ee;
              return bP(Me) && tk.some((ee => Me.includes(ee)))
            }))
          }
          _isPostHogException(ee) {
            if (ee.length > 0) {
              var Me, Pe, Be, fe;
              const Ee = null !== (Me = null === (Pe = ee[0].stacktrace) || void 0 === Pe ? void 0 : Pe.frames) && void 0 !== Me ? Me : [],
                Ne = Ee[Ee.length - 1];
              return null !== (Be = null == Ne || null === (fe = Ne.filename) || void 0 === fe ? void 0 : fe.includes("posthog.com/static")) && void 0 !== Be && Be
            }
            return !1
          }
          _isExceptionList(ee) {
            return !AP(ee) && ZP(ee)
          }
        }
      },
      li = Zf({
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
            const Me = ee.config;
            if ("productTours" in Me) {
              var Pe, Be;
              if (this._persistence && this._persistence.register({
                  [Ye]: !!Me.productTours
                }), !Rk(this._instance)) return !this._productTourManager && AP(null === (Pe = this._persistence) || void 0 === Pe ? void 0 : Pe.props.ph_product_tours) || Ok.info("product tours disabled; stopping and clearing cached tours"), null === (Be = this._productTourManager) || void 0 === Be || Be.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Rk(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ee) {
            var Me, Pe, Be;
            (null === (Me = QP.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.generateProductTours) ? ee(): null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Be = Pe.loadExternalDependency) || void 0 === Be || Be.call(Pe, this._instance, "product-tours", (Me => {
              Me ? Ok.error("Could not load product tours script", Me) : ee()
            }))
          }
          _startProductTours() {
            var ee;
            !this._productTourManager && (null === (ee = QP.__PosthogExtensions__) || void 0 === ee ? void 0 : ee.generateProductTours) && (this._productTourManager = QP.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (ZP(this._cachedTours) && !Me) return void ee(this._cachedTours, {
              isLoaded: !0
            });
            const Pe = this._persistence;
            if (Pe) {
              const Be = Pe.props[KM];
              if (ZP(Be) && !Me) return this._cachedTours = Be, void ee(Be, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Me => {
                if (!Rk(this._instance)) return void ee([], {
                  isLoaded: !0
                });
                const Be = Me.statusCode;
                if (200 !== Be || !Me.json) {
                  const Pe = `Product Tours API could not be loaded, status: ${Be}`;
                  return 0 === Be ? Me.error || Ok.warn(Pe) : Ok.error(Pe), void ee([], {
                    isLoaded: !1,
                    error: Pe
                  })
                }
                const fe = ZP(Me.json.product_tours) ? Me.json.product_tours : [];
                this._cachedTours = fe, Pe && Pe.register({
                  [KM]: fe
                }), ee(fe, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ee) {
            AP(this._productTourManager) ? ee([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ee)
          }
          showProductTour(ee) {
            var Me;
            null === (Me = this._productTourManager) || void 0 === Me || Me.showTourById(ee)
          }
          previewTour(ee) {
            this._productTourManager ? this._productTourManager.previewTour(ee) : this._loadScript((() => {
              var Me;
              this._startProductTours(), null === (Me = this._productTourManager) || void 0 === Me || Me.previewTour(ee)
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
            var Me;
            null === (Me = this._productTourManager) || void 0 === Me || Me.resetTour(ee)
          }
          resetAllTours() {
            var ee;
            null === (ee = this._productTourManager) || void 0 === ee || ee.resetAllTours()
          }
          cancelPendingTour(ee) {
            var Me;
            null === (Me = this._productTourManager) || void 0 === Me || Me.cancelPendingTour(ee)
          }
        }
      }, oi),
      Gi = {
        siteApps: class {
          constructor(ee) {
            this._instance = ee, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ee, Me) {
            if (!Me) return;
            const Pe = this.globalsForEvent(Me);
            this._bufferedInvocations.push(Pe), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ee;
            return null === (ee = QP._POSTHOG_REMOTE_CONFIG) || void 0 === ee || null === (ee = ee[this._instance.config.token]) || void 0 === ee ? void 0 : ee.siteApps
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
            var Me, Pe, Be, fe, Ee, Ne, Qe;
            if (!ee) throw new Error("Event payload is required");
            const Fe = {},
              ge = this._instance.get_property("$groups") || [],
              Ue = this._instance.get_property("$stored_group_properties") || {};
            for (const [ie, de] of Object.entries(Ue)) Fe[ie] = {
              id: ge[ie],
              type: ie,
              properties: de
            };
            const {
              $set_once: Ke,
              $set: ke
            } = ee;
            return {
              event: Zf(Zf({}, AE(ee, uk)), {}, {
                properties: Zf(Zf(Zf({}, ee.properties), ke ? {
                  $set: Zf(Zf({}, null !== (Me = null === (Pe = ee.properties) || void 0 === Pe ? void 0 : Pe.$set) && void 0 !== Me ? Me : {}), ke)
                } : {}), Ke ? {
                  $set_once: Zf(Zf({}, null !== (Be = null === (fe = ee.properties) || void 0 === fe ? void 0 : fe.$set_once) && void 0 !== Be ? Be : {}), Ke)
                } : {}),
                elements_chain: null !== (Ee = null === (Ne = ee.properties) || void 0 === Ne ? void 0 : Ne.$elements_chain) && void 0 !== Ee ? Ee : "",
                distinct_id: null === (Qe = ee.properties) || void 0 === Qe ? void 0 : Qe.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Fe
            }
          }
          _prepareElementForSiteApp(ee) {
            var Me;
            const Pe = null === (Me = ee.tagName) || void 0 === Me ? void 0 : Me.toLowerCase();
            return "style" === Pe && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ee) || (Zk.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Pe && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ee) || (Zk.error("prepare_external_dependency_script returned null"), null) : ee
          }
          _patchSiteAppElementInsertionMethods() {
            var ee, Me, Pe, Be, fe, Ee, Ne, Qe;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Fe = null == tM ? void 0 : tM.defaultView,
              ge = null == Fe || null === (ee = Fe.Node) || void 0 === ee ? void 0 : ee.prototype;
            if (!Fe || !ge) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Ue = [],
              Ke = this,
              ke = new WeakSet,
              ie = (ee, Me, Pe) => {
                if (!(null == ee ? void 0 : ee[Me])) return;
                const Be = ee[Me];
                ee[Me] = Pe(Be), Ue.push((() => {
                  ee[Me] = Be
                }))
              },
              de = ee => {
                if (ke.has(ee)) return ee;
                const Me = Ke._prepareElementForSiteApp(ee);
                return Me && ke.add(Me), Me
              },
              me = ee => ee.map((ee => "string" == typeof ee ? ee : de(ee))).filter((ee => !nP(ee)));
            return ie(ge, "appendChild", (ee => function(Me) {
              const Pe = de(Me);
              return Pe ? ee.call(this, Pe) : Me
            })), ie(ge, "insertBefore", (ee => function(Me, Pe) {
              const Be = de(Me);
              return Be ? ee.call(this, Be, Pe) : Me
            })), ie(ge, "replaceChild", (ee => function(Me, Pe) {
              const Be = de(Me);
              return Be ? ee.call(this, Be, Pe) : Pe
            })), [null === (Me = Fe.Element) || void 0 === Me ? void 0 : Me.prototype, null === (Pe = Fe.Document) || void 0 === Pe ? void 0 : Pe.prototype, null === (Be = Fe.DocumentFragment) || void 0 === Be ? void 0 : Be.prototype].forEach((ee => {
              ie(ee, "append", (ee => function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                return ee.apply(this, me(Pe))
              })), ie(ee, "prepend", (ee => function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                return ee.apply(this, me(Pe))
              }))
            })), [null === (fe = Fe.Element) || void 0 === fe ? void 0 : fe.prototype, null === (Ee = Fe.CharacterData) || void 0 === Ee ? void 0 : Ee.prototype, null === (Ne = Fe.DocumentType) || void 0 === Ne ? void 0 : Ne.prototype].forEach((ee => {
              ie(ee, "before", (ee => function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                return ee.apply(this, me(Pe))
              })), ie(ee, "after", (ee => function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                return ee.apply(this, me(Pe))
              })), ie(ee, "replaceWith", (ee => function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                const fe = me(Pe);
                return Pe.length && !fe.length ? void 0 : ee.apply(this, fe)
              }))
            })), ie(null === (Qe = Fe.Element) || void 0 === Qe ? void 0 : Qe.prototype, "insertAdjacentElement", (ee => function(Me, Pe) {
              const Be = de(Pe);
              return Be ? ee.call(this, Me, Be) : null
            })), this._restoreSiteAppElementPatches = () => {
              Ue.forEach((ee => ee())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ee = !1;
            return () => {
              var Me;
              ee || (ee = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Me = this._restoreSiteAppElementPatches) || void 0 === Me || Me.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ee) {
            let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Pe = this._patchSiteAppElementInsertionMethods();
            try {
              const Be = ee(Pe);
              return Me && Pe(), Be
            } catch (ee) {
              throw Pe(), ee
            }
          }
          setupSiteApp(ee) {
            const Me = this.apps[ee.id],
              Pe = () => {
                var Pe;
                !Me.errored && this._bufferedInvocations.length && (Zk.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ee.id}`), this._bufferedInvocations.forEach((ee => this._runWithPreparedSiteAppElements((() => {
                  var Pe;
                  return null === (Pe = Me.processEvent) || void 0 === Pe ? void 0 : Pe.call(Me, ee)
                })))), Me.processedBuffer = !0), Object.values(this.apps).every((ee => ee.processedBuffer || ee.errored)) && (null === (Pe = this._stopBuffering) || void 0 === Pe || Pe.call(this))
              };
            let Be = !1;
            const fe = fe => {
              Me.errored = !fe, Me.loaded = !0, Zk.info(`Site app with id ${ee.id} ${fe?"loaded":"errored"}`), Be && Pe()
            };
            try {
              const {
                processEvent: Pe
              } = this._runWithPreparedSiteAppElements((Me => ee.init({
                posthog: this._instance,
                callback(ee) {
                  Me(), fe(ee)
                }
              })), !1);
              Pe && (Me.processEvent = Pe), Be = !0
            } catch (Me) {
              Zk.error(Sk + ee.id, Me), fe(!1)
            }
            if (Be && Me.loaded) try {
              Pe()
            } catch (Pe) {
              Zk.error(`Error while processing buffered events PostHog app with config id ${ee.id}`, Pe), Me.errored = !0
            }
          }
          _setupSiteApps() {
            const ee = this.siteAppLoaders || [];
            for (const Me of ee) this.apps[Me.id] = {
              id: Me.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Me of ee) this.setupSiteApp(Me)
          }
          _onCapturedEvent(ee) {
            if (0 === Object.keys(this.apps).length) return;
            const Me = this.globalsForEvent(ee);
            for (const Pe of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ee;
                return null === (ee = Pe.processEvent) || void 0 === ee ? void 0 : ee.call(Pe, Me)
              }))
            } catch (Me) {
              Zk.error(`Error while processing event ${ee.event} for site app ${Pe.id}`, Me)
            }
          }
          onRemoteConfig(ee) {
            var Me, Pe, Be;
            if (null === (Me = this.siteAppLoaders) || void 0 === Me ? void 0 : Me.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ee => this._onCapturedEvent(ee)))) : void Zk.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Pe = this._stopBuffering) || void 0 === Pe || Pe.call(this), !ee.ok) return;
            const fe = ee.config;
            if (null === (Be = fe.siteApps) || void 0 === Be ? void 0 : Be.length)
              if (this.isEnabled)
                for (const {
                    id: Qe,
                    url: Fe
                  }
                  of fe.siteApps) {
                  var Ee, Ne;
                  QP[`__$$ph_site_app_${Qe}`] = this._instance, null === (Ee = QP.__PosthogExtensions__) || void 0 === Ee || null === (Ne = Ee.loadSiteApp) || void 0 === Ne || Ne.call(Ee, this._instance, Fe, (ee => {
                    if (ee) return Zk.error(Sk + Qe, ee)
                  }))
                } else Zk.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Vi = {
        tracingHeaders: class {
          constructor(ee) {
            this._instance = ee, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ee = this._syncHostnamesForPatch();
              var Me, Pe;
              ee ? (DP(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Me = QP.__PosthogExtensions__) || void 0 === Me || null === (Me = Me.tracingHeadersPatchFns) || void 0 === Me ? void 0 : Me._patchXHR(ee, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), DP(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Pe = Pe.tracingHeadersPatchFns) || void 0 === Pe ? void 0 : Pe._patchFetch(ee, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ee) {
            var Me, Pe, Be;
            (null === (Me = QP.__PosthogExtensions__) || void 0 === Me ? void 0 : Me.tracingHeadersPatchFns) ? ee(): null === (Pe = QP.__PosthogExtensions__) || void 0 === Pe || null === (Be = Pe.loadExternalDependency) || void 0 === Be || Be.call(Pe, this._instance, "tracing-headers", (Me => {
              if (Me) return fk.error("failed to load script", Me);
              ee()
            }))
          }
          _getConfiguredHostnames() {
            var ee, Me;
            return null !== (ee = null !== (Me = this._instance.config.tracing_headers) && void 0 !== Me ? Me : this._instance.config.addTracingHeaders) && void 0 !== ee ? ee : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ee = this._getConfiguredHostnames();
            return ZP(ee) ? (ZP(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ee) : this._hostnamesForPatch = [...ee], ee.length > 0 ? this._hostnamesForPatch : void 0) : (ZP(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ee || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ee, Me;
            null === (ee = this._restoreXHRPatch) || void 0 === ee || ee.call(this), null === (Me = this._restoreFetchPatch) || void 0 === Me || Me.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      yi = Zf({
        surveys: class extends bk {
          constructor(ee) {
            var Me;
            super(new Jk(ee), (Me = ee, {
              get projectToken() {
                return Me.config.token
              },
              kv: new wk(Me)
            })), this._instance = ee
          }
          _sendSurveysRequest(ee, Me) {
            const Pe = Me.query ? bU(ee, Me.query) : ee;
            return new Promise((ee => {
              var Be;
              this._instance._send_request({
                method: Me.method,
                url: this._instance.requestRouter.endpointFor(null !== (Be = Me.target) && void 0 !== Be ? Be : "api", Pe),
                data: Me.body,
                headers: Me.headers,
                timeout: Me.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Me.transport,
                compression: Me.compression,
                timestampMode: Me.sentAt,
                callback: ee
              })
            }))
          }
        }
      }, oi),
      Li = {
        toolbar: class {
          constructor(ee) {
            this.instance = ee
          }
          _setToolbarState(ee) {
            QP.ph_toolbar_state = ee
          }
          _getToolbarState() {
            var ee;
            return null !== (ee = QP.ph_toolbar_state) && void 0 !== ee ? ee : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Be, fe;
            if (sN(this.instance.config)) return !1;
            if (!jM || !tM) return !1;
            ee = null !== (Be = ee) && void 0 !== Be ? Be : jM.location, Pe = null !== (fe = Pe) && void 0 !== fe ? fe : jM.history;
            try {
              if (!Me) {
                try {
                  jM.localStorage.setItem("test", "test"), jM.localStorage.removeItem("test")
                } catch (ee) {
                  return !1
                }
                Me = null == jM ? void 0 : jM.localStorage
              }
              const Be = Xk || TF(ee.hash, "__posthog") || TF(ee.hash, "state");
              let fe;
              const Ee = Be ? Kf((() => JSON.parse(atob(decodeURIComponent(Be))))) || Kf((() => JSON.parse(decodeURIComponent(Be)))) : null;
              return Ee && "ph_authorize" === Ee.action ? (fe = Ee, fe.source = "url", fe && Object.keys(fe).length > 0 && (Ee.desiredHash ? ee.hash = Ee.desiredHash : Pe ? Pe.replaceState(Pe.state, "", ee.pathname + ee.search) : ee.hash = "")) : (fe = JSON.parse(Me.getItem(lk) || "{}"), fe.source = "localstorage", delete fe.userIntent), !(!fe.token || this.instance.config.token !== fe.token || (this.loadToolbar(fe), 0))
            } catch (ee) {
              return !1
            }
          }
          _callLoadToolbar(ee) {
            const Me = QP.ph_load_toolbar || QP.ph_load_editor;
            !AP(Me) && SP(Me) ? Me(ee, this.instance) : Gk.warn("No toolbar load function found")
          }
          loadToolbar(ee) {
            const Me = !!(null == tM ? void 0 : tM.getElementById("__POSTHOG_TOOLBAR__"));
            if (!jM || Me) return !1;
            const Pe = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Be = Zf(Zf({
                token: this.instance.config.token
              }, ee), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Pe ? {
                instrument: !1
              } : {});
            if (jM.localStorage.setItem(lk, JSON.stringify(Zf(Zf({}, Be), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Be);
            else if (0 === this._getToolbarState()) {
              var fe, Ee;
              this._setToolbarState(1), null === (fe = QP.__PosthogExtensions__) || void 0 === fe || null === (Ee = fe.loadExternalDependency) || void 0 === Ee || Ee.call(fe, this.instance, "toolbar", (ee => {
                if (ee) return Gk.error("[Toolbar] Failed to load", ee), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Be)
              })), jN(jM, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Be)
              }))
            }
            return !0
          }
          _loadEditor(ee) {
            return this.loadToolbar(ee)
          }
          maybeLoadEditor() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ee, Me, Pe)
          }
        }
      },
      Ci = Zf({
        experiments: class ee {
          get _config() {
            return this._instance.config
          }
          constructor(Me) {
            var Pe = this;
            this._instance = Me, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Pe.getWebExperiments((Me => {
                ee._logInfo("retrieved web experiments from the server"), Pe._flagToExperiments = new Map, Me.forEach((Me => {
                  if (Me.feature_flag_key) {
                    var Be;
                    Pe._flagToExperiments && (ee._logInfo("setting flag key ", Me.feature_flag_key, " to web experiment ", Me), null === (Be = Pe._flagToExperiments) || void 0 === Be || Be.set(Me.feature_flag_key, Me));
                    const fe = Pe._instance.getFeatureFlag(Me.feature_flag_key);
                    bP(fe) && Me.variants[fe] && Pe._applyTransforms(Me.name, fe, Me.variants[fe].transforms)
                  } else if (Me.variants)
                    for (const fe in Me.variants) {
                      const Be = Me.variants[fe];
                      ee._matchesTestVariant(Be, Pe._instance) && Pe._applyTransforms(Me.name, fe, Be.transforms)
                    }
                }))
              }), Me)
            }, this._instance.onFeatureFlags((ee => {
              this.onFeatureFlags(ee)
            }))
          }
          initialize() {}
          onFeatureFlags(Me) {
            if (this._is_bot()) ee._logInfo(ei);
            else if (!this._config.disable_web_experiments) {
              if (AP(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ee._logInfo("applying feature flags", Me), Me.forEach((ee => {
                var Me;
                if (this._flagToExperiments && (null === (Me = this._flagToExperiments) || void 0 === Me ? void 0 : Me.has(ee))) {
                  var Pe;
                  const Me = this._instance.getFeatureFlag(ee),
                    Be = null === (Pe = this._flagToExperiments) || void 0 === Pe ? void 0 : Pe.get(ee);
                  Me && (null == Be ? void 0 : Be.variants[Me]) && this._applyTransforms(Be.name, Me, Be.variants[Me].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Me = ee.getWindowLocation();
            if (null == Me ? void 0 : Me.search) {
              const Pe = WF(null == Me ? void 0 : Me.search, "__experiment_id"),
                Be = WF(null == Me ? void 0 : Me.search, "__experiment_variant");
              Pe && Be && (ee._logInfo(`previewing web experiments ${Pe} && ${Be}`), this.getWebExperiments((ee => {
                this._showPreviewWebExperiment(parseInt(Pe), Be, ee)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ee, Me, Pe) {
            if (this._config.disable_web_experiments && !Pe) return ee([]);
            const Be = this._instance.get_property("$web_experiments");
            if (Be && !Me) return ee(Be);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Me => ee(200 === Me.statusCode && Me.json && Me.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Me, Pe, Be) {
            const fe = Be.filter((ee => ee.id === Me));
            fe && fe.length > 0 && (ee._logInfo(`Previewing web experiment [${fe[0].name}] with variant [${Pe}]`), this._applyTransforms(fe[0].name, Pe, fe[0].variants[Pe].transforms))
          }
          static _matchesTestVariant(Me, Pe) {
            return !AP(Me.conditions) && ee._matchUrlConditions(Me, Pe) && ee._matchUTMConditions(Me)
          }
          static _matchUrlConditions(Me, Pe) {
            var Be;
            if (AP(Me.conditions) || AP(null === (Be = Me.conditions) || void 0 === Be ? void 0 : Be.url)) return !0;
            const fe = ee.getWindowLocation();
            if (fe) {
              var Ee, Ne, Qe;
              const ee = AQ(Pe, fe.href);
              return !(null === (Ee = Me.conditions) || void 0 === Ee ? void 0 : Ee.url) || Mi[null !== (Ne = null === (Qe = Me.conditions) || void 0 === Qe ? void 0 : Qe.urlMatchType) && void 0 !== Ne ? Ne : "icontains"](Me.conditions.url, ee)
            }
            return !1
          }
          static getWindowLocation() {
            return null == jM ? void 0 : jM.location
          }
          static _matchUTMConditions(ee) {
            var Me;
            if (AP(ee.conditions) || AP(null === (Me = ee.conditions) || void 0 === Me ? void 0 : Me.utm)) return !0;
            const Pe = pF();
            if (Pe.utm_source) {
              var Be, fe, Ee, Ne, Qe, Fe, ge, Ue;
              const Me = !(null === (Be = ee.conditions) || void 0 === Be || null === (Be = Be.utm) || void 0 === Be ? void 0 : Be.utm_campaign) || (null === (fe = ee.conditions) || void 0 === fe || null === (fe = fe.utm) || void 0 === fe ? void 0 : fe.utm_campaign) == Pe.utm_campaign,
                Ke = !(null === (Ee = ee.conditions) || void 0 === Ee || null === (Ee = Ee.utm) || void 0 === Ee ? void 0 : Ee.utm_source) || (null === (Ne = ee.conditions) || void 0 === Ne || null === (Ne = Ne.utm) || void 0 === Ne ? void 0 : Ne.utm_source) == Pe.utm_source,
                ke = !(null === (Qe = ee.conditions) || void 0 === Qe || null === (Qe = Qe.utm) || void 0 === Qe ? void 0 : Qe.utm_medium) || (null === (Fe = ee.conditions) || void 0 === Fe || null === (Fe = Fe.utm) || void 0 === Fe ? void 0 : Fe.utm_medium) == Pe.utm_medium,
                ie = !(null === (ge = ee.conditions) || void 0 === ge || null === (ge = ge.utm) || void 0 === ge ? void 0 : ge.utm_term) || (null === (Ue = ee.conditions) || void 0 === Ue || null === (Ue = Ue.utm) || void 0 === Ue ? void 0 : Ue.utm_term) == Pe.utm_term;
              return Me && ke && ie && Ke
            }
            return !1
          }
          static _logInfo(ee) {
            for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
            LN.info(`[WebExperiments] ${ee}`, Pe)
          }
          _applyTransforms(Me, Pe, Be) {
            this._is_bot() ? ee._logInfo(ei) : "control" !== Pe ? Be.forEach((Be => {
              if (Be.selector) {
                var fe;
                ee._logInfo(`applying transform of variant ${Pe} for experiment ${Me} `, Be);
                const Ee = null === (fe = document) || void 0 === fe ? void 0 : fe.querySelectorAll(Be.selector);
                null == Ee || Ee.forEach((ee => {
                  const Me = ee;
                  Be.html && (Me.innerHTML = Be.html), Be.css && Me.setAttribute("style", Be.css)
                }))
              }
            })) : ee._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return hM && this._instance ? sU(hM, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, oi),
      Wi = {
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
            const Me = ee.config.conversations;
            AP(Me) || (wP(Me) ? this._isConversationsEnabled = Me : (this._isConversationsEnabled = Me.enabled, this._remoteConfig = Me), this.loadIfEnabled())
          }
          reset() {
            var ee;
            null === (ee = this._conversationsManager) || void 0 === ee || ee.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (sN(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ee = null == QP ? void 0 : QP.__PosthogExtensions__;
            if (ee && !DP(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Me = ee.initConversations;
                  if (Me) return this._completeInitialization(Me), void(this._isInitializing = !1);
                  const Pe = ee.loadExternalDependency;
                  if (!Pe) return void this._handleLoadError(WM);
                  Pe(this._instance, "conversations", (Me => {
                    Me || !ee.initConversations ? this._handleLoadError("Could not load conversations script", Me) : this._completeInitialization(ee.initConversations), this._isInitializing = !1
                  }))
                } catch (ee) {
                  this._handleLoadError("Error initializing conversations", ee), this._isInitializing = !1
                }
              } else Pi.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ee) {
            if (this._remoteConfig) try {
              this._conversationsManager = ee(this._remoteConfig, this._instance), this._loadFailed = !1, Pi.info("Conversations loaded successfully")
            } catch (ee) {
              this._handleLoadError("Error completing conversations initialization", ee)
            } else Pi.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ee, Me) {
            Pi.error(ee, Me), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Pi.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !nP(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : sN(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : DP(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? AP(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == QP ? void 0 : QP.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ee, Me;
            return null !== (ee = null === (Me = this._conversationsManager) || void 0 === Me ? void 0 : Me.isVisible()) && void 0 !== ee && ee
          }
          sendMessage(ee, Me, Pe) {
            var Be = this;
            return xP((function*() {
              return Be._conversationsManager ? Be._conversationsManager.sendMessage(ee, Me, Pe) : (Pi.warn(Bi), null)
            }))()
          }
          getMessages(ee, Me) {
            var Pe = this;
            return xP((function*() {
              return Pe._conversationsManager ? Pe._conversationsManager.getMessages(ee, Me) : (Pi.warn(Bi), null)
            }))()
          }
          markAsRead(ee) {
            var Me = this;
            return xP((function*() {
              return Me._conversationsManager ? Me._conversationsManager.markAsRead(ee) : (Pi.warn(Bi), null)
            }))()
          }
          getTickets(ee) {
            var Me = this;
            return xP((function*() {
              return Me._conversationsManager ? Me._conversationsManager.getTickets(ee) : (Pi.warn(Bi), null)
            }))()
          }
          requestRestoreLink(ee) {
            var Me = this;
            return xP((function*() {
              return Me._conversationsManager ? Me._conversationsManager.requestRestoreLink(ee) : (Pi.warn(Bi), null)
            }))()
          }
          restoreFromToken(ee) {
            var Me = this;
            return xP((function*() {
              return Me._conversationsManager ? Me._conversationsManager.restoreFromToken(ee) : (Pi.warn(Bi), null)
            }))()
          }
          restoreFromUrlToken() {
            var ee = this;
            return xP((function*() {
              return ee._conversationsManager ? ee._conversationsManager.restoreFromUrlToken() : (Pi.warn(Bi), null)
            }))()
          }
          getCurrentTicketId() {
            var ee, Me;
            return null !== (ee = null === (Me = this._conversationsManager) || void 0 === Me ? void 0 : Me.getCurrentTicketId()) && void 0 !== ee ? ee : null
          }
          getWidgetSessionId() {
            var ee, Me;
            return null !== (ee = null === (Me = this._conversationsManager) || void 0 === Me ? void 0 : Me.getWidgetSessionId()) && void 0 !== ee ? ee : null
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
      Yi = {
        logs: class extends Ki {
          constructor(ee) {
            super({
              get() {
                var Me;
                return null == ee || null === (Me = ee.config) || void 0 === Me ? void 0 : Me.logs
              },
              captureHintKey: Te,
              get remoteConfigWillArrive() {
                var Me, Pe;
                return !(null === (Me = ee._shouldDisableFlags) || void 0 === Me ? void 0 : Me.call(ee)) || !!(null === (Pe = QP._POSTHOG_REMOTE_CONFIG) || void 0 === Pe || null === (Pe = Pe[ee.config.token]) || void 0 === Pe ? void 0 : Pe.config)
              }
            }, (() => function(ee) {
              var Me;
              const Pe = {};
              if (Pe.distinctId = ee.get_distinct_id(), ee.sessionManager) {
                const {
                  sessionId: Me,
                  windowId: Be,
                  sessionStartTimestamp: fe,
                  lastActivityTimestamp: Ee
                } = ee.sessionManager.checkAndGetSessionAndWindowId(!0);
                Pe.sessionId = Me, Pe.windowId = Be, AP(fe) || (Pe.sessionStartTimestamp = fe), AP(Ee) || (Pe.lastActivityTimestamp = Ee)
              }
              if ((null == QP || null === (Me = QP.location) || void 0 === Me ? void 0 : Me.href) && (Pe.currentUrl = ee.config.disable_capture_url_hashes ? Uf(QP.location.href) : QP.location.href), ee.featureFlags) {
                const Me = ee.featureFlags.getFlags();
                Me && Me.length > 0 && (Pe.activeFeatureFlags = Me)
              }
              return Pe
            }(ee))), this._instance = ee, this.name = SK, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ee = CN("[logs]"),
              Me = null == QP ? void 0 : QP.__PosthogExtensions__;
            if (!Me) return void ee.error("PostHog Extensions not found.");
            const Pe = Me.loadExternalDependency;
            if (Pe) return ee => {
              Pe(this._instance, "logs", (Pe => {
                const Be = Me.logs;
                ee(Pe, (null == Be ? void 0 : Be.initializeLogs) ? {
                  initialize: ee => Be.initializeLogs(ee),
                  replay(ee, Me) {
                    var Pe;
                    return null === (Pe = Be.replayConsoleBuffer) || void 0 === Pe ? void 0 : Pe.call(Be, ee, Me)
                  }
                } : void 0)
              }))
            };
            ee.error(WM)
          }
        }
      },
      Ti = {
        metrics: class {
          constructor(ee) {
            this._instance = ee, this._logger = CN("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ee;
            if (this._disposed) return;
            const Me = !!(null === (ee = this._instance.config.metrics) || void 0 === ee ? void 0 : ee.network);
            Me && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ee => {
              let Me = !0;
              const Pe = () => Me ? (ee => {
                  var Me;
                  const Pe = null === (Me = ee.config.metrics) || void 0 === Me ? void 0 : Me.network;
                  return !0 === Pe ? {} : Pe || void 0
                })(ee) : void 0,
                Be = Zi(ee, Pe),
                fe = Si(ee, Pe);
              return () => {
                Me = !1, Be(), fe()
              }
            })(this._instance) : !Me && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ee;
            const Me = null === (ee = this._instance) || void 0 === ee || null === (ee = ee.config) || void 0 === ee ? void 0 : ee.metrics;
            var Pe;
            return this._core && this._resolvedFrom === Me || (null === (Pe = this._core) || void 0 === Pe || Pe.reset(), this._resolvedFrom = Me, this._core = new VN(this._createHost(), function(ee) {
              var Me, Pe, Be, fe, Ee;
              const Ne = null == ee ? void 0 : ee.resourceAttributes;
              return {
                serviceName: null !== (Me = null == Ne ? void 0 : Ne["service.name"]) && void 0 !== Me ? Me : null == ee ? void 0 : ee.serviceName,
                serviceVersion: null !== (Pe = null == Ne ? void 0 : Ne["service.version"]) && void 0 !== Pe ? Pe : null == ee ? void 0 : ee.serviceVersion,
                environment: null !== (Be = null == Ne ? void 0 : Ne["deployment.environment"]) && void 0 !== Be ? Be : null == ee ? void 0 : ee.environment,
                resourceAttributes: Ne,
                beforeSend: null == ee ? void 0 : ee.beforeSend,
                flushIntervalMs: null !== (fe = null == ee ? void 0 : ee.flushIntervalMs) && void 0 !== fe ? fe : 1e4,
                maxSeriesPerFlush: null !== (Ee = null == ee ? void 0 : ee.maxSeriesPerFlush) && void 0 !== Ee ? Ee : 1e3
              }
            }(Me), this._logger)), this._core
          }
          count(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Pe = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ee, Me, Pe)
          }
          gauge(ee, Me, Pe) {
            this._getCore().gauge(ee, Me, Pe)
          }
          histogram(ee, Me, Pe) {
            this._getCore().histogram(ee, Me, Pe)
          }
          flush(ee) {
            if (!this._core) return Promise.resolve();
            if (ee) {
              const Me = this._core.drainWindow();
              return Me && this._sendMetricsBatch(Me, ee), Promise.resolve()
            }
            return this._core.flush().catch((ee => this._logger.error("PostHog metrics flush failed:", ee)))
          }
          reset() {
            var ee;
            null === (ee = this._core) || void 0 === ee || ee.reset()
          }
          dispose() {
            var ee, Me;
            this._disposed = !0, null === (ee = this._stopNetworkMetrics) || void 0 === ee || ee.call(this), this._stopNetworkMetrics = void 0, null === (Me = this._core) || void 0 === Me || Me.reset()
          }
          _createHost() {
            const ee = this._instance,
              Me = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ee.is_capturing()
              },
              _sendMetricsBatch: ee => Me._sendMetricsBatch(ee),
              getLibraryId: () => Ee.LIB_NAME,
              getLibraryVersion: () => Ee.LIB_VERSION
            }
          }
          _sendMetricsBatch(ee, Me) {
            return new Promise((Pe => {
              let Be = !1;
              const fe = ee => {
                  Be || (Be = !0, clearTimeout(Ee), Pe(ee))
                },
                Ee = setTimeout((() => fe({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Zf(Zf({
                method: "POST",
                url: this._metricsUrl(),
                data: ee,
                compression: "best-available",
                batchKey: "metrics"
              }, Me && {
                transport: Me
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ee) {
                  const Me = ee.statusCode;
                  if (Me >= 200 && 300 > Me) fe({
                    kind: "ok"
                  });
                  else if (413 === Me) fe({
                    kind: "too-large"
                  });
                  else if (0 !== Me && 408 !== Me && 429 !== Me && 500 > Me) fe({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Me}`)
                  });
                  else {
                    var Pe;
                    fe({
                      kind: "retry-later",
                      error: null !== (Pe = ee.error) && void 0 !== Pe ? Pe : new Error(`metrics request failed with status ${Me}`)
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
      xi = {
        webMCP: class {
          constructor(ee) {
            this._instance = ee, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ee = null == tM ? void 0 : tM.modelContext;
            if (!ee || !SP(ee.registerTool)) return;
            const Me = ri.get(ee);
            if (Me) return Me.instances.add(this._instance), void(this._isPatched = !0);
            const Pe = {
                instances: new Set([this._instance])
              },
              Be = ee.registerTool,
              fe = this;
            Bk(ee, "registerTool", (ee => {
              const Me = ee;
              return function(ee) {
                let Be = ee;
                for (var Ee = arguments.length, Ne = new Array(Ee > 1 ? Ee - 1 : 0), Qe = 1; Qe < Ee; Qe++) Ne[Qe - 1] = arguments[Qe];
                try {
                  Be = fe._wrapTool(ee, Pe)
                } catch (Pe) {
                  return Me.call(this, ee, ...Ne)
                }
                return Me.call(this, Be, ...Ne)
              }
            })), ee.registerTool !== Be && (ri.set(ee, Pe), this._isPatched = !0)
          }
          _wrapTool(ee, Me) {
            if (!ee || !SP(ee.execute)) return ee;
            const Pe = ee.execute,
              Be = this,
              {
                tool: fe,
                injected: Ee
              } = function(ee, Me) {
                const Pe = {
                    intent: !1,
                    model: !1
                  },
                  Be = ee.inputSchema;
                if (! function(ee) {
                    return !!DP(ee) || rP(ee) && Object.keys(ee).every((ee => Ii.has(ee) || ee.startsWith("x-"))) && !0 !== ee.additionalProperties && !rP(ee.additionalProperties) && (!ee.type || "object" === ee.type) && (!ee.properties || rP(ee.properties)) && (!ee.required || ZP(ee.required))
                  }(Be)) return {
                  tool: ni(ee),
                  injected: Pe
                };
                const fe = (null == Be ? void 0 : Be.properties) || {},
                  Ee = ee => vi(fe, ee) || ZP(null == Be ? void 0 : Be.required) && Be.required.includes(ee);
                if (Pe.intent = Me.intent && !Ee("context"), Pe.model = Me.model && !Ee("llm_model"), !Pe.intent && !Pe.model) return {
                  tool: ni(ee),
                  injected: Pe
                };
                const Ne = Zf({}, fe),
                  Qe = ZP(null == Be ? void 0 : Be.required) ? [...Be.required] : [];
                return Pe.intent && (Ne.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Qe.includes("context") || Qe.push("context")), Pe.model && (Ne.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Qe.includes("llm_model") || Qe.push("llm_model")), {
                  tool: ni(ee, Zf(Zf({}, Be), {}, {
                    type: (null == Be ? void 0 : Be.type) || "object",
                    properties: Ne,
                    required: Qe
                  })),
                  injected: Pe
                }
              }(ee, function(ee) {
                const Me = {
                  intent: !1,
                  model: !1
                };
                for (const Pe of ee.instances) {
                  const ee = bi(Pe.config.capture_webmcp);
                  Me.intent || (Me.intent = !0 === (null == ee ? void 0 : ee.intent)), Me.model || (Me.model = !0 === (null == ee ? void 0 : ee.model))
                }
                return Me
              }(Me));
            return Object.defineProperty(fe, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Ne = arguments.length, Qe = new Array(Ne), Fe = 0; Fe < Ne; Fe++) Qe[Fe] = arguments[Fe];
                const ge = new Date,
                  Ue = function(ee, Me) {
                    if (!rP(ee)) return {};
                    try {
                      const Pe = Me.intent ? Ai(ee.context, 2048, !0) : void 0,
                        Be = Me.model ? Ai(ee.llm_model, 256) : void 0;
                      return Zf(Zf({}, Pe && "{}" !== Pe ? {
                        intent: Pe
                      } : {}), Be && "unknown" !== Be.toLowerCase() ? {
                        model: Be
                      } : {})
                    } catch (ee) {
                      return {}
                    }
                  }(Qe[0], Ee),
                  Ke = function(ee, Me) {
                    const Pe = ee[0];
                    if (!rP(Pe)) return ee;
                    try {
                      const Be = Me.intent && vi(Pe, "context"),
                        fe = Me.model && vi(Pe, "llm_model");
                      if (!Be && !fe) return ee;
                      const Ee = Zf({}, Pe);
                      return Be && delete Ee.context, fe && delete Ee.llm_model, [Ee, ...ee.slice(1)]
                    } catch (Me) {
                      return ee
                    }
                  }(Qe, Ee);
                let ke;
                try {
                  ke = Pe.apply(this === fe ? ee : this, Ke)
                } catch (ee) {
                  throw Be._captureToolCall(Me, fe, ge, !0, Ue), ee
                }
                return (ie = ke) && "function" == typeof ie.then ? Promise.resolve(ke).then((ee => (Be._captureToolCall(Me, fe, ge, ai(ee), Ue), ee)), (ee => {
                  throw Be._captureToolCall(Me, fe, ge, !0, Ue), ee
                })) : (Be._captureToolCall(Me, fe, ge, ai(ke), Ue), ke);
                var ie
              }
            }), fe
          }
          _captureToolCall(ee, Me, Pe, Be, fe) {
            const Ee = Date.now() - Pe.getTime();
            for (const Ne of ee.instances) {
              const Qe = bi(Ne.config.capture_webmcp);
              if (Qe) try {
                Ne.capture("$mcp_tool_call", Zf(Zf({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Me.name,
                  $mcp_resource_name: Me.name,
                  $mcp_tool_description: Me.description,
                  $mcp_server_name: null == eP ? void 0 : eP.hostname,
                  $mcp_duration_ms: Ee,
                  $mcp_is_error: Be
                }, Qe.intent && fe.intent ? {
                  $mcp_intent: fe.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Qe.model && fe.model ? {
                  $mcp_llm_model: fe.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Pe
                })
              } catch (ee) {
                continue
              }
            }
          }
        }
      };
    qK.__defaultExtensionClasses = Zf({}, Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf(Zf({}, oi), wi), Ji), Xi), li), Gi), yi), Vi), Li), Ci), Wi), Yi), Ti), xi));
    const Hi = function() {
      Ee.SDK_DIST_CHANNEL = "npm";
      const ee = bK[CK] = new qK;
      return function() {
        function ee() {
          ee.done || (ee.done = !0, LU = !1, YN(bK, (function(ee) {
            ee._dom_loaded()
          })))
        }(null == tM ? void 0 : tM.addEventListener) ? "complete" === tM.readyState ? ee() : jN(tM, "DOMContentLoaded", ee, {
          capture: !1
        }): jM && LN.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ee
    }()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);