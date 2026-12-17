export const id = 338;
export const ids = [338];
export const modules = {
  42589: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => xa,
      d: () => Jz
    });
    const TO = "0.9.4",
      SO = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: TO
      };
    var HO = SO;
    const IO = "$early_access_features",
      uO = "$active_feature_flags",
      kO = "$feature_flag_details",
      aO = "$feature_flag_errors",
      QO = "$feature_flag_evaluated_at",
      LO = "$feature_flag_request_id",
      gO = "$minimal_flag_called_events",
      zO = "$enabled_feature_flags",
      EO = "$stored_group_properties",
      PO = "$stored_person_properties",
      xO = "$flag_call_reported",
      XO = "$flag_call_reported_session_id",
      pO = "$feature_flag_payloads",
      wO = "$override_feature_flags",
      CO = "$override_feature_flag_payloads",
      ZO = "visibilitychange",
      KO = "$people_distinct_id",
      UO = "distinct_id",
      sO = "$device_id",
      AO = "$device_model",
      RO = "__alias",
      jO = "__cmpns",
      eO = "$fbc",
      yO = "$fbc_persistence",
      iO = "$fbp",
      YO = "$fbp_persistence",
      WO = "__timers",
      fO = "$autocapture_disabled_server_side",
      NO = "$heatmaps_enabled_server_side",
      lO = "$exception_capture_enabled_server_side",
      dO = "$error_tracking_suppression_rules",
      qO = "$error_tracking_capture_extension_exceptions",
      hO = "$web_vitals_enabled_server_side",
      rO = "$dead_clicks_enabled_server_side",
      cO = "$product_tours_enabled_server_side",
      JO = "$logs_capture_enabled_server_side",
      BO = "$web_vitals_allowed_metrics",
      mO = "$session_recording_remote_config",
      FO = "$session_recording_enabled_server_side",
      tO = "$replay_sample_rate",
      oO = "$replay_override_sampling",
      vO = "$replay_override_linked_flag",
      VO = "$replay_override_url_trigger",
      bO = "$replay_override_event_trigger",
      GO = "$sesid",
      nO = "$session_is_sampled",
      OD = "$session_past_minimum_duration",
      DD = "$session_recording_url_trigger_activated_session",
      MD = "$session_recording_event_trigger_activated_session",
      TD = "$debug_first_full_snapshot_timestamp",
      SD = "$sess_rec_flush_size",
      HD = "$groups",
      ID = "$surveys",
      uD = "$surveys_loaded_at",
      kD = "$surveys_activated",
      aD = "$surveys_activated_session",
      QD = "$surveys_activated_timestamps",
      LD = "ph_product_tours",
      gD = "$product_tours_activated",
      zD = "$product_tours_activated_session",
      ED = "$conversations_widget_session_id",
      PD = "$conversations_ticket_id",
      xD = "$conversations_widget_state",
      XD = "$conversations_user_traits",
      pD = "$user_state",
      wD = "$client_session_props",
      CD = "$capture_rate_limit",
      ZD = "$initial_campaign_params",
      KD = "$initial_referrer_info",
      UD = "$initial_person_info",
      sD = "$epp",
      AD = "$posthog_cookieless",
      RD = "$cookieless_mode",
      jD = "$sdk_debug_extensions_init_method",
      eD = "$sdk_debug_extensions_init_time_ms",
      yD = "$sdk_debug_recording_script_not_loaded",
      iD = "$sdk_debug_replay_stale_config",
      YD = "$sdk_debug_replay_event_trigger_status",
      WD = "$sdk_debug_replay_linked_flag_trigger_status",
      fD = "$sdk_debug_replay_matched_recording_trigger_groups",
      ND = "$sdk_debug_replay_pending_trigger_conditions",
      lD = "$sdk_debug_replay_remote_trigger_matching_config",
      dD = "$sdk_debug_replay_trigger_groups_count",
      qD = "$sdk_debug_replay_url_trigger_status",
      hD = "$session_recording_start_reason",
      rD = "PostHog loadExternalDependency extension not found.",
      cD = "anonymous",
      JD = "identified",
      BD = "identified_only",
      mD = "beforeunload",
      FD = "$pageview",
      tD = "$pageleave",
      oD = "$identify",
      vD = "$groupidentify",
      VD = "u" > typeof window ? window : void 0,
      bD = "u" > typeof globalThis ? globalThis : VD,
      GD = null == bD ? void 0 : bD.navigator,
      nD = null == bD ? void 0 : bD.document,
      OM = null == bD ? void 0 : bD.location,
      DM = null == bD ? void 0 : bD.fetch,
      MM = (null == bD ? void 0 : bD.XMLHttpRequest) && "withCredentials" in new bD.XMLHttpRequest ? bD.XMLHttpRequest : void 0,
      TM = null == bD ? void 0 : bD.AbortController,
      SM = null == bD ? void 0 : bD.CompressionStream,
      HM = null == GD ? void 0 : GD.userAgent,
      IM = "undefined" != typeof globalThis ? globalThis : VD;
    IM && "undefined" == typeof self && (IM.self = IM), IM && "undefined" == typeof File && (IM.File = function() {});
    const uM = null != VD ? VD : {};
    var kM = function(OO) {
        return OO.AnonymousId = "anonymous_id", OO.DistinctId = "distinct_id", OO.Props = "props", OO.EnablePersonProcessing = "enable_person_processing", OO.PersonMode = "person_mode", OO.FeatureFlagDetails = "feature_flag_details", OO.FeatureFlags = "feature_flags", OO.FeatureFlagPayloads = "feature_flag_payloads", OO.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", OO.BootstrapFeatureFlags = "bootstrap_feature_flags", OO.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", OO.OverrideFeatureFlags = "override_feature_flags", OO.Queue = "queue", OO.AiQueue = "ai_queue", OO.AiCaptureQueue = "ai_capture_queue", OO.LogsQueue = "logs_queue", OO.OptedOut = "opted_out", OO.SessionId = "session_id", OO.SessionStartTimestamp = "session_start_timestamp", OO.SessionLastTimestamp = "session_timestamp", OO.PersonProperties = "person_properties", OO.GroupProperties = "group_properties", OO.InstalledAppBuild = "installed_app_build", OO.InstalledAppVersion = "installed_app_version", OO.SessionReplay = "session_replay", OO.PushRegistered = "push_registered", OO.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", OO.SurveyLastSeenDate = "survey_last_seen_date", OO.SurveysInProgress = "surveys_in_progress", OO.SurveysSeen = "surveys_seen", OO.Surveys = "surveys", OO.RemoteConfig = "remote_config", OO.FlagsEndpointWasHit = "flags_endpoint_was_hit", OO.DeviceId = "device_id", OO
      }({}),
      aM = function(OO) {
        return OO.GZipJS = "gzip-js", OO.Base64 = "base64", OO
      }({});
    const QM = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      LM = ["token"];

    function gM(OO, DO) {
      return -1 !== OO.indexOf(DO)
    }
    const zM = function(OO) {
        return OO.trim()
      },
      EM = function(OO) {
        return OO.replace(/^\$/, "")
      };

    function PM(OO) {
      var DO;
      const MO = [];
      return null !== (DO = JSON.stringify(OO, (function(OO, DO) {
        if ("bigint" == typeof DO) return DO.toString();
        if ("function" != typeof DO && "symbol" != typeof DO) {
          if (DO instanceof Error) return {
            name: DO.name,
            message: DO.message,
            stack: DO.stack
          };
          if (DO && "object" == typeof DO) {
            for (; MO.length > 0 && MO[MO.length - 1] !== this;) MO.pop();
            if (MO.includes(DO)) return "[Circular]";
            MO.push(DO)
          }
          return DO
        }
      }))) && void 0 !== DO ? DO : "null"
    }
    const xM = Object.prototype,
      XM = xM.hasOwnProperty,
      pM = xM.toString,
      wM = Array.isArray || function(OO) {
        return "[object Array]" === pM.call(OO)
      },
      CM = OO => "function" == typeof OO,
      ZM = OO => OO === Object(OO) && !wM(OO),
      KM = OO => {
        if (ZM(OO)) {
          for (const DO in OO)
            if (XM.call(OO, DO)) return !1;
          return !0
        }
        return !1
      },
      UM = OO => void 0 === OO,
      sM = OO => "[object String]" == pM.call(OO),
      AM = OO => sM(OO) && 0 === OO.trim().length,
      RM = OO => null === OO,
      jM = OO => UM(OO) || RM(OO),
      eM = OO => "[object Number]" == pM.call(OO) && OO == OO,
      yM = OO => eM(OO) && OO > 0,
      iM = OO => "[object Boolean]" === pM.call(OO),
      YM = OO => gM(QM, OO),
      WM = OO => gM(LM, OO);

    function fM(OO) {
      return null === OO || "object" != typeof OO
    }

    function NM(OO, DO) {
      return {}.toString.call(OO) === `[object ${DO}]`
    }

    function lM(OO) {
      switch ({}.toString.call(OO)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return qM(OO, Error)
      }
    }

    function dM(OO) {
      return "u" > typeof Event && qM(OO, Event)
    }

    function qM(OO, DO) {
      try {
        return OO instanceof DO
      } catch (OO) {
        return !1
      }
    }
    const hM = [!0, "true", 1, "1", "yes"],
      rM = OO => gM(hM, OO),
      cM = [!1, "false", 0, "0", "no"];

    function JM(OO, DO, MO, TO, SO, HO, IO) {
      try {
        var uO = OO[HO](IO),
          kO = uO.value
      } catch (OO) {
        return void MO(OO)
      }
      uO.done ? DO(kO) : Promise.resolve(kO).then(TO, SO)
    }

    function BM(OO) {
      return function() {
        var DO = this,
          MO = arguments;
        return new Promise((function(TO, SO) {
          var HO = OO.apply(DO, MO);

          function IO(OO) {
            JM(HO, TO, SO, IO, uO, "next", OO)
          }

          function uO(OO) {
            JM(HO, TO, SO, IO, uO, "throw", OO)
          }
          IO(void 0)
        }))
      }
    }
    const mM = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      FM = new Map,
      tM = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!OO) return !1;
        const MO = function(OO, DO) {
            let MO = "";
            for (let TO = 0; DO.length > TO; TO++) {
              const OO = DO[TO];
              MO += OO.length + ":" + OO
            }
            return OO.length + ":" + OO + "|" + DO.length + ":" + MO
          }(OO, DO),
          TO = FM.get(MO);
        if (void 0 !== TO) return TO;
        const SO = OO.toLowerCase(),
          HO = mM.concat(DO).some((OO => -1 !== SO.indexOf(OO.toLowerCase())));
        return 256 > FM.size || FM.clear(), FM.set(MO, HO), HO
      };

    function oM(OO, DO, MO, TO, SO) {
      return DO > MO && (TO.warn("min cannot be greater than max."), DO = MO), eM(OO) ? OO > MO ? (TO.warn(" cannot be  greater than max: " + MO + ". Using max value instead."), MO) : DO > OO ? (TO.warn(" cannot be less than min: " + DO + ". Using min value instead."), DO) : OO : (TO.warn(" must be a number. using max or fallback. max: " + MO + ", fallback: " + SO), oM(null != SO ? SO : MO, DO, MO, TO))
    }
    var vM = class {
      constructor(OO) {
        this._buckets = {}, this._onBucketRateLimited = OO._onBucketRateLimited, this._bucketSize = oM(OO.bucketSize, 0, 100, OO._logger), this._refillRate = oM(OO.refillRate, 0, this._bucketSize, OO._logger), this._refillInterval = oM(OO.refillInterval, 0, 864e5, OO._logger)
      }
      _applyRefill(OO, DO) {
        const MO = Math.floor((DO - OO.lastAccess) / this._refillInterval);
        MO > 0 && (OO.tokens = Math.min(OO.tokens + MO * this._refillRate, this._bucketSize), OO.lastAccess = OO.lastAccess + MO * this._refillInterval)
      }
      consumeRateLimit(OO) {
        var DO;
        const MO = Date.now(),
          TO = String(OO);
        let SO = this._buckets[TO];
        return SO ? this._applyRefill(SO, MO) : (SO = {
          tokens: this._bucketSize,
          lastAccess: MO
        }, this._buckets[TO] = SO), 0 === SO.tokens || (SO.tokens--, 0 === SO.tokens && (null === (DO = this._onBucketRateLimited) || void 0 === DO || DO.call(this, OO)), 0 === SO.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const VM = "Mobile",
      bM = "Android",
      GM = "Tablet",
      nM = "Android Tablet",
      OT = "iPad",
      DT = "Apple Watch",
      MT = "Safari",
      TT = "BlackBerry",
      ST = "Samsung Internet",
      HT = "Chrome",
      IT = "Chrome iOS",
      uT = "Internet Explorer",
      kT = "Internet Explorer Mobile",
      aT = "Opera",
      QT = "Microsoft Edge",
      LT = "Firefox",
      gT = "Firefox iOS",
      zT = "Nintendo",
      ET = "PlayStation",
      PT = "Xbox",
      xT = "Android Mobile",
      XT = "Mobile Safari",
      pT = "Windows",
      wT = "Windows Phone",
      CT = "Nokia",
      ZT = "Ouya",
      KT = "Generic " + VM.toLowerCase(),
      UT = "Generic " + GM.toLowerCase(),
      sT = "Konqueror",
      AT = "Oculus Browser",
      RT = "Vivaldi",
      jT = "Yandex",
      eT = "Whale",
      yT = "DuckDuckGo",
      iT = "Pale Moon",
      YT = "Waterfox",
      WT = "Brave",
      fT = "Claude",
      NT = "Codex",
      lT = "ChatGPT",
      dT = "Google Search App",
      qT = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      hT = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      rT = new RegExp(PT, "i"),
      cT = new RegExp("PlayStation \\w+", "i"),
      JT = new RegExp("Nintendo \\w+", "i"),
      BT = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      mT = {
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
      FT = function(OO, DO, MO, TO) {
        DO = DO || "";
        const SO = function(OO) {
          return (null == OO ? void 0 : OO.brave) ? WT : null
        }(MO);
        return SO || ((null == TO ? void 0 : TO.detectGoogleSearchApp) && gM(OO, "GSA/") ? dT : gM(OO, " OPR/") && gM(OO, "Mini") ? "Opera Mini" : gM(OO, " OPR/") ? aT : BT.test(OO) ? TT : gM(OO, "IEMobile") || gM(OO, "WPDesktop") ? kT : gM(OO, "OculusBrowser") ? AT : gM(OO, "SamsungBrowser") ? ST : gM(OO, "Edge") || gM(OO, "Edg/") ? QT : gM(OO, "Vivaldi/") ? RT : gM(OO, "YaBrowser/") ? jT : gM(OO, "Whale/") ? eT : gM(OO, "DuckDuckGo/") || gM(OO, "Ddg/") ? yT : gM(OO, "Claude/") ? fT : gM(OO, "Codex/") ? NT : gM(OO, "ChatGPT/") ? lT : gM(OO, "FBIOS") ? "Facebook Mobile" : gM(OO, "UCWEB") || gM(OO, "UCBrowser") ? "UC Browser" : gM(OO, "CriOS") ? IT : gM(OO, "CrMo") || gM(OO, HT) ? HT : gM(OO, bM) && gM(OO, MT) ? xT : gM(OO, "FxiOS") ? gT : gM(OO.toLowerCase(), sT.toLowerCase()) ? sT : gM(OO, "Brave/") ? WT : ((OO, DO) => DO && gM(DO, "Apple") || function(OO) {
          return gM(OO, MT) && !gM(OO, HT) && !gM(OO, bM)
        }(OO))(OO, DO) ? gM(OO, VM) ? XT : MT : gM(OO, "PaleMoon/") ? iT : gM(OO, "Waterfox/") ? YT : gM(OO, LT) ? LT : gM(OO, "MSIE") || gM(OO, "Trident/") ? uT : gM(OO, "Gecko") ? LT : "")
      },
      tT = {
        [kT]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [QT]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [HT]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [IT]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [MT]: [qT],
        [XT]: [qT],
        [aT]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [LT]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [gT]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [sT]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [TT]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), qT],
        [xT]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [ST]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [AT]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [RT]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [jT]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [eT]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [WT]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [fT]: [hT],
        [NT]: [hT],
        [lT]: [hT],
        [yT]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [iT]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [YT]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [dT]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [uT]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      oT = function(OO, DO, MO, TO) {
        const SO = FT(OO, DO, MO, TO),
          HO = tT[SO];
        if (UM(HO)) return null;
        for (let IO = 0; HO.length > IO; IO++) {
          const DO = OO.match(HO[IO]);
          if (DO) return parseFloat(DO[DO.length - 2])
        }
        return null
      },
      vT = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), OO => [PT, OO && OO[1] || ""]],
        [new RegExp(zT, "i"), [zT, ""]],
        [new RegExp(ET, "i"), [ET, ""]],
        [BT, [TT, ""]],
        [new RegExp(pT, "i"), (OO, DO) => {
          if (/Phone/.test(DO) || /WPDesktop/.test(DO)) return [wT, ""];
          if (new RegExp(VM).test(DO) && !/IEMobile\b/.test(DO)) return ["Windows Mobile", ""];
          const MO = /Windows NT ([0-9.]+)/i.exec(DO);
          if (MO && MO[1]) {
            let OO = mT[MO[1]] || "";
            return /arm/i.test(DO) && (OO = "RT"), [pT, OO]
          }
          return [pT, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, OO => OO && OO[3] ? ["iOS", [OO[3], OO[4], OO[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, OO => {
          let DO = "";
          return OO && OO.length >= 3 && (DO = UM(OO[2]) ? OO[3] : OO[2]), ["watchOS", DO]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), OO => OO && OO[2] ? [bM, [OO[2], OO[3], OO[4] || "0"].join(".")] : [bM, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, OO => {
          const DO = ["Mac OS X", ""];
          return OO && OO[1] && (DO[1] = [OO[1], OO[2], OO[3] || "0"].join(".")), DO
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      VT = function(OO) {
        for (let DO = 0; vT.length > DO; DO++) {
          const [MO, TO] = vT[DO], SO = MO.exec(OO), HO = SO && (CM(TO) ? TO(SO, OO) : TO);
          if (HO) return HO
        }
        return ["", ""]
      },
      bT = function(OO) {
        return JT.test(OO) ? zT : cT.test(OO) ? ET : rT.test(OO) ? PT : new RegExp(ZT, "i").test(OO) ? ZT : new RegExp("(Windows Phone|WPDesktop)", "i").test(OO) ? wT : /iPad/.test(OO) ? OT : /iPod/.test(OO) ? "iPod Touch" : /iPhone/.test(OO) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(OO) ? DT : BT.test(OO) ? TT : /(kobo)\s(ereader|touch)/i.test(OO) ? "Kobo" : new RegExp(CT, "i").test(OO) ? CT : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(OO) || /(kf[a-z]+)( bui|\)).+silk\//i.test(OO) ? "Kindle Fire" : /(Android|ZTE)/i.test(OO) ? new RegExp(VM).test(OO) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(OO) || /pixel[\daxl ]{1,6}/i.test(OO) && !/pixel c/i.test(OO) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(OO) || /lmy47v/i.test(OO) && !/QTAQZ3/i.test(OO) ? bM : nM : new RegExp("(pda|Mobile)", "i").test(OO) ? KT : new RegExp(GM, "i").test(OO) && !new RegExp("Tablet pc", "i").test(OO) ? UT : ""
      },
      GT = function(OO, DO) {
        var MO;
        const TO = bT(OO);
        return TO === OT || TO === nM || "Kobo" === TO || "Kindle Fire" === TO || TO === UT ? GM : TO === zT || TO === PT || TO === ET || TO === ZT ? "Console" : TO === DT ? "Wearable" : TO ? VM : "Android" === (null == DO ? void 0 : DO.userAgentDataPlatform) && (null !== (MO = null == DO ? void 0 : DO.maxTouchPoints) && void 0 !== MO ? MO : 0) > 0 ? 600 > Math.min(null !== (SO = null == DO ? void 0 : DO.screenWidth) && void 0 !== SO ? SO : 0, null !== (HO = null == DO ? void 0 : DO.screenHeight) && void 0 !== HO ? HO : 0) / (null !== (IO = null == DO ? void 0 : DO.devicePixelRatio) && void 0 !== IO ? IO : 1) ? VM : GM : "Desktop";
        var SO, HO, IO
      },
      nT = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      OS = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", nT],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", nT],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", nT],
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
      DS = "[Truncated]",
      MS = "[Unserializable]";

    function TS(OO) {
      let DO = "";
      for (let MO = 0; OO.length > MO; MO++) {
        const TO = OO.charCodeAt(MO);
        if (55296 > TO || TO > 56319) DO += 56320 > TO || TO > 57343 ? OO[MO] : "\ufffd";
        else {
          const TO = OO.charCodeAt(MO + 1);
          56320 > TO || TO > 57343 ? DO += "\ufffd" : (DO += OO[MO] + OO[MO + 1], MO++)
        }
      }
      return DO
    }

    function SS(OO, DO) {
      if (!DO) return OO;
      let MO = [];
      try {
        MO = Object.keys(DO)
      } catch (OO) {
        MO = []
      }
      for (const TO of MO) {
        let MO;
        try {
          MO = DO[TO]
        } catch (OO) {
          MO = MS
        }
        Object.defineProperty(OO, TO, {
          value: MO,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return OO
    }
    Date, Date;
    const HS = 3e5;
    var IS = class {
      record(OO) {
        if ("too-large" === OO.kind) return;
        if ("retry-later" !== OO.kind) return void this.reset();
        if (!OO.retryAfterMs) return;
        const DO = this.isOpen(),
          MO = Date.now(),
          TO = Math.min(OO.retryAfterMs, HS);
        if (!DO) return this._installedAt = MO, void(this._until = MO + TO);
        this._until = Math.max(this._until, Math.min(MO + TO, this._installedAt + HS))
      }
      remainingMs() {
        const OO = Date.now();
        if (this._installedAt - 5e3 > OO) return this.reset(), 0;
        const DO = Math.min(HS, Math.max(0, this._until - OO));
        return 0 === DO && this.reset(), DO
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
    const uS = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function kS(OO, DO) {
      return "string" == typeof(MO = OO) && uS.test(MO) ? OO : DO();
      var MO
    }

    function aS(OO, DO) {
      const MO = new Error(DO);
      try {
        Object.defineProperty(MO, "name", {
          value: OO,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (OO) {}
      return MO
    }

    function QS(OO) {
      return OO ? OO.split("#")[0] : OO
    }

    function LS(OO) {
      try {
        return OO()
      } catch (OO) {
        return
      }
    }

    function gS(OO, DO) {
      const MO = setTimeout(OO, DO);
      return null != MO && MO.unref && (null == MO || MO.unref()), MO
    }

    function zS(OO, DO, MO) {
      return ES.apply(this, arguments)
    }

    function ES() {
      return (ES = BM((function*(OO, DO, MO) {
        let TO;
        try {
          return yield Promise.race([OO, new Promise(((OO, SO) => {
            TO = gS((() => {
              try {
                null == MO || MO(), OO()
              } catch (OO) {
                SO(OO)
              }
            }), DO)
          }))])
        } finally {
          clearTimeout(TO)
        }
      }))).apply(this, arguments)
    }

    function PS(OO) {
      return PS = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, PS(OO)
    }

    function xS(OO, DO, MO) {
      return (DO = function(OO) {
        var DO = function(OO) {
          if ("object" != PS(OO) || !OO) return OO;
          var DO = OO[Symbol.toPrimitive];
          if (void 0 !== DO) {
            var MO = DO.call(OO, "string");
            if ("object" != PS(MO)) return MO;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(OO)
        }(OO);
        return "symbol" == PS(DO) ? DO : DO + ""
      }(DO)) in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function XS(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function pS(OO) {
      for (var DO = 1; arguments.length > DO; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? XS(Object(MO), !0).forEach((function(DO) {
          xS(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : XS(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }
    let wS, CS, ZS, KS;

    function US(OO) {
      var DO;
      const MO = globalThis._posthogChunkIds,
        TO = globalThis._debugIds;
      if (!MO && !TO) return;
      const SO = MO ? Object.keys(MO) : [],
        HO = TO ? Object.keys(TO) : [];
      if (KS && sS(MO, SO, CS) && sS(TO, HO, ZS)) return KS;
      CS = MO ? pS({}, MO) : void 0, ZS = TO ? pS({}, TO) : void 0, KS = {}, null !== (DO = wS) && void 0 !== DO || (wS = {});
      const IO = (DO, MO) => {
        for (const SO of DO) {
          const DO = MO[SO];
          if (!DO) continue;
          const HO = null == wS ? void 0 : wS[SO];
          if (HO) {
            KS[HO] = DO;
            continue
          }
          const IO = OO(SO);
          for (let OO = IO.length - 1; OO >= 0; OO--) {
            var TO;
            const MO = null === (TO = IO[OO]) || void 0 === TO ? void 0 : TO.filename;
            if (MO) {
              KS[MO] = DO, wS[SO] = MO;
              break
            }
          }
        }
      };
      return TO && IO(HO, TO), MO && IO(SO, MO), KS
    }

    function sS(OO, DO, MO) {
      return OO && MO ? DO.length === Object.keys(MO).length && DO.every((DO => OO[DO] === MO[DO])) : OO === MO
    }
    var AS = class {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = OO, this.stackParser = DO, this.modifiers = MO
      }
      buildFromUnknown(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const MO = DO && DO.mechanism || {
            handled: !0,
            type: "generic"
          },
          TO = this.buildCoercingContext(MO, DO, 0).apply(OO),
          SO = this.buildParsingContext(DO),
          HO = this.parseStacktrace(TO, SO);
        return {
          $exception_list: this.convertToExceptionList(HO, MO),
          $exception_level: "error"
        }
      }
      modifyFrames(OO) {
        var DO = this;
        return BM((function*() {
          for (const MO of OO) MO.stacktrace && MO.stacktrace.frames && wM(MO.stacktrace.frames) && (MO.stacktrace.frames = yield DO.applyModifiers(MO.stacktrace.frames));
          return OO
        }))()
      }
      coerceFallback(OO) {
        var DO;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (DO = OO.syntheticException) || void 0 === DO ? void 0 : DO.stack,
          synthetic: !0
        }
      }
      parseStacktrace(OO, DO) {
        var MO;
        let TO, SO;
        if (null != OO.cause && (TO = this.parseStacktrace(OO.cause, DO)), "" != OO.stack && null != OO.stack) try {
          SO = this.applyChunkIds(this.stackParser(OO.stack, OO.synthetic ? DO.skipFirstLines : 0), DO.chunkIdMap)
        } catch (OO) {}
        return pS(pS({}, OO), {}, {
          cause: TO,
          stack: SO,
          errors: null === (MO = OO.errors) || void 0 === MO ? void 0 : MO.map((OO => this.parseStacktrace(OO, DO)))
        })
      }
      applyChunkIds(OO, DO) {
        return OO.map((OO => (OO.filename && DO && (OO.chunk_id = DO[OO.filename]), OO)))
      }
      applyCoercers(OO, DO) {
        for (const MO of this.coercers)
          if (MO.match(OO)) return MO.coerce(OO, DO);
        return this.coerceFallback(DO)
      }
      applyModifiers(OO) {
        var DO = this;
        return BM((function*() {
          let MO = OO;
          for (const OO of DO.modifiers) MO = yield OO(MO);
          return MO
        }))()
      }
      convertToExceptionList(OO, DO) {
        const MO = [],
          TO = (OO, SO, HO) => {
            var IO;
            const uO = MO.length,
              kO = void 0 === SO ? pS(pS({
                type: "string" == typeof DO.type && DO.type.length > 0 ? DO.type : "generic"
              }, "boolean" == typeof DO.handled ? {
                handled: DO.handled
              } : void 0 === DO.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof DO.synthetic ? DO.synthetic : OO.synthetic,
                exception_id: uO
              }) : {
                type: "chained",
                source: HO,
                synthetic: OO.synthetic,
                exception_id: uO,
                parent_id: SO
              },
              aO = {
                type: OO.type,
                value: OO.value,
                mechanism: kO
              };
            OO.stack && (aO.stacktrace = {
              type: "raw",
              frames: OO.stack
            }), MO.push(aO), OO.cause && TO(OO.cause, uO, "cause");
            for (const DO of null !== (IO = OO.errors) && void 0 !== IO ? IO : []) TO(DO, uO, "member")
          };
        return TO(OO), MO
      }
      buildParsingContext(OO) {
        var DO;
        return {
          chunkIdMap: US(this.stackParser),
          skipFirstLines: null !== (DO = OO.skipFirstLines) && void 0 !== DO ? DO : 1
        }
      }
      getAggregateErrors(OO) {
        try {
          if (lM(OO)) {
            let MO = Object.getPrototypeOf(OO);
            for (let TO = 0; MO && 100 > TO; TO++) {
              var DO;
              const TO = null === (DO = Object.getOwnPropertyDescriptor(MO, "constructor")) || void 0 === DO ? void 0 : DO.value;
              if ("function" == typeof TO && "AggregateError" === TO.name) {
                const DO = OO.errors;
                return wM(DO) ? DO : void 0
              }
              MO = Object.getPrototypeOf(MO)
            }
          }
        } catch (OO) {}
      }
      buildCoercingContext(OO, DO) {
        var MO = this;
        let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          SO = 0,
          HO = 0,
          IO = !1;
        const uO = new Set,
          kO = [],
          aO = {},
          QO = function(OO, DO) {
            let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const QO = LO(DO, TO),
              gO = QO.apply;
            if (QO.apply = DO => {
                kO.push(OO);
                try {
                  return gO(DO)
                } finally {
                  kO.pop()
                }
              }, TO > 4 || TO > 0 && -1 !== kO.indexOf(OO)) return MO.coerceFallback(QO);
            const zO = "object" == typeof OO && null !== OO || "function" == typeof OO;
            if (0 === TO && SO >= 50 || zO && uO.has(OO)) return;
            zO && uO.add(OO), 0 === TO && SO++;
            const EO = MO.getAggregateErrors(OO);
            let PO, xO;
            IO || (IO = !!EO);
            try {
              if (PO = MO.applyCoercers(OO, QO), !PO) throw aO
            } catch (OO) {
              if (OO === aO) return void(0 === TO && SO--);
              if (!IO) throw OO;
              PO = MO.coerceFallback(QO)
            }
            if (!EO || SO >= 50) return PO;
            try {
              xO = EO.length
            } catch (OO) {
              return PO
            }
            if (!Number.isInteger(xO) || 0 > xO || xO > 4294967295) return PO;
            const XO = [];
            for (let IO = 0; 50 > SO && 1e3 > HO && xO > IO; IO++) {
              let TO;
              HO++;
              try {
                TO = QO.next(EO[IO])
              } catch (OO) {
                SO++, TO = MO.coerceFallback(LO(DO + 1))
              }
              TO && XO.push(TO)
            }
            return pS(pS({}, PO), {}, {
              errors: XO
            })
          },
          LO = function(MO) {
            let TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return pS(pS({}, DO), {}, {
              syntheticException: 0 == MO ? DO.syntheticException : void 0,
              mechanism: 0 == MO ? OO : {},
              apply(OO) {
                const DO = QO(OO, MO, TO + 1);
                if (!DO) throw aO;
                return DO
              },
              next: OO => QO(OO, MO + 1)
            })
          },
          gO = LO(TO);
        return pS(pS({}, gO), {}, {
          apply: OO => {
            var DO;
            return null !== (DO = QO(OO, TO)) && void 0 !== DO ? DO : this.coerceFallback(gO)
          }
        })
      }
    };
    const RS = /^([a-z][a-z0-9.+-]+):/i,
      jS = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function eS(OO) {
      if (!OO || "<anonymous>" === OO) return !1;
      const DO = RS.exec(OO);
      return !DO || jS.includes(DO[1].toLowerCase())
    }

    function yS(OO, DO, MO, TO, SO) {
      const HO = {
        platform: OO,
        filename: DO,
        function: "<anonymous>" === MO ? "?" : MO,
        in_app: eS(DO)
      };
      return UM(TO) || (HO.lineno = TO), UM(SO) || (HO.colno = SO), HO
    }
    const iS = (OO, DO) => {
        const MO = -1 !== OO.indexOf("safari-extension"),
          TO = -1 !== OO.indexOf("safari-web-extension");
        return MO || TO ? [-1 !== OO.indexOf("@") ? OO.split("@")[0] : "?", MO ? `safari-extension:${DO}` : `safari-web-extension:${DO}`] : [OO, DO]
      },
      YS = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      WS = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      fS = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      NS = (OO, DO) => {
        const MO = YS.exec(OO);
        if (MO) {
          const [, OO, TO, SO] = MO;
          return yS(DO, OO, "?", +TO, +SO)
        }
        const TO = WS.exec(OO);
        if (TO) {
          if (TO[2] && 0 === TO[2].indexOf("eval")) {
            const OO = fS.exec(TO[2]);
            OO && (TO[2] = OO[1], TO[3] = OO[2], TO[4] = OO[3])
          }
          const [OO, MO] = iS(TO[1] || "?", TO[2]);
          return yS(DO, MO, OO, TO[3] ? +TO[3] : void 0, TO[4] ? +TO[4] : void 0)
        }
      },
      lS = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      dS = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      qS = (OO, DO) => {
        const MO = lS.exec(OO);
        if (MO) {
          if (MO[3] && MO[3].indexOf(" > eval") > -1) {
            const OO = dS.exec(MO[3]);
            OO && (MO[1] = MO[1] || "eval", MO[3] = OO[1], MO[4] = OO[2], MO[5] = "")
          }
          let OO = MO[3],
            TO = MO[1] || "?";
          return [TO, OO] = iS(TO, OO), yS(DO, OO, TO, MO[4] ? +MO[4] : void 0, MO[5] ? +MO[5] : void 0)
        }
      },
      hS = /\(error: (.*)\)/;

    function rS(OO, DO) {
      return OO.filename === DO.filename && OO.function === DO.function && OO.module === DO.module && OO.lineno === DO.lineno && OO.colno === DO.colno
    }

    function cS(OO) {
      for (let DO = 1; 10 >= DO; DO++) {
        const MO = OO.length - 2 * DO;
        if (0 > MO) break;
        let TO = !0;
        for (let SO = 0; DO > SO; SO++)
          if (!rS(OO[MO + SO], OO[MO + DO + SO])) {
            TO = !1;
            break
          } if (TO) {
          for (let TO = 0; DO > TO; TO++) OO[MO + TO] = OO[MO + DO + TO];
          return OO.length = MO + DO, {
            start: MO,
            length: DO
          }
        }
      }
    }

    function JS(OO, DO) {
      const MO = DO.start + DO.length,
        TO = mS(OO, DO);
      TO && OO.splice(MO + TO === OO.length ? MO : DO.start, TO)
    }

    function BS(OO, DO) {
      let MO = DO.start;
      for (; MO > 0 && rS(OO[MO - 1], OO[MO - 1 + DO.length]);) MO--;
      return DO.start - MO
    }

    function mS(OO, DO) {
      const MO = DO.start + DO.length;
      let TO = MO;
      for (; OO.length > TO && rS(OO[TO], OO[TO - DO.length]);) TO++;
      return TO - MO
    }

    function FS(OO, DO) {
      const MO = DO[0];
      let TO = OO.length - (MO ? BS(OO, MO) : 0);
      for (const SO of DO) TO -= mS(OO, SO);
      return TO
    }

    function tS(OO, DO, MO) {
      for (let TO = 0; OO.length > TO; TO++) {
        const SO = OO[(DO + TO) % OO.length],
          HO = OO[(MO + TO) % OO.length];
        if (SO !== HO) return HO > SO
      }
      return !1
    }
    var oS = class {
        match(OO) {
          return this.isDOMException(OO) || this.isDOMError(OO)
        }
        coerce(OO, DO) {
          const MO = sM(OO.stack);
          return {
            type: this.getType(OO),
            value: this.getValue(OO),
            stack: MO ? OO.stack : void 0,
            cause: OO.cause ? DO.next(OO.cause) : void 0,
            synthetic: !1
          }
        }
        getType(OO) {
          return this.isDOMError(OO) ? "DOMError" : "DOMException"
        }
        getValue(OO) {
          const DO = OO.name || (this.isDOMError(OO) ? "DOMError" : "DOMException");
          return OO.message ? `${DO}: ${OO.message}` : DO
        }
        isDOMException(OO) {
          return NM(OO, "DOMException")
        }
        isDOMError(OO) {
          return NM(OO, "DOMError")
        }
      },
      vS = class {
        match(OO) {
          return lM(OO)
        }
        coerce(OO, DO) {
          var MO;
          const TO = this.getStack(OO),
            SO = void 0 === TO ? null === (MO = DO.syntheticException) || void 0 === MO ? void 0 : MO.stack : void 0,
            HO = !!SO;
          return {
            type: this.getType(OO),
            value: this.getMessage(OO, DO),
            stack: null != TO ? TO : SO,
            cause: OO.cause ? DO.next(OO.cause) : void 0,
            synthetic: HO
          }
        }
        getType(OO) {
          return OO.name || OO.constructor.name
        }
        getMessage(OO, DO) {
          const MO = OO.message;
          return String(MO.error && "string" == typeof MO.error.message ? MO.error.message : MO)
        }
        getStack(OO) {
          try {
            const DO = OO.stacktrace;
            if ("string" == typeof DO && DO.length > 0) return DO;
            const MO = OO.stack;
            return "string" == typeof MO && MO.length > 0 ? MO : void 0
          } catch (OO) {
            return
          }
        }
      },
      VS = class {
        match(OO) {
          return !!NM(OO, "ErrorEvent") && (null != OO.error || this._hasUsableMessage(OO))
        }
        coerce(OO, DO) {
          var MO;
          if (null != OO.error) return DO.apply(OO.error);
          const TO = DO.apply(OO.message);
          return pS(pS({}, TO), {}, {
            stack: null !== (MO = this._buildLocationStack(OO)) && void 0 !== MO ? MO : TO.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(OO) {
          return sM(OO.message) && OO.message.length > 0
        }
        _buildLocationStack(OO) {
          var DO, MO;
          const TO = OO,
            SO = null !== (DO = TO.lineno) && void 0 !== DO ? DO : 0,
            HO = null !== (MO = TO.colno) && void 0 !== MO ? MO : 0;
          if (sM(TO.filename) && 0 !== TO.filename.length && 0 !== SO) return `Error\n    at ${TO.filename}:${SO}:${HO}`
        }
      };
    const bS = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var GS = class {
      match(OO) {
        return "string" == typeof OO
      }
      coerce(OO, DO) {
        var MO;
        const [TO, SO] = this.getInfos(OO);
        return {
          type: null != TO ? TO : "Error",
          value: null != SO ? SO : OO,
          stack: null === (MO = DO.syntheticException) || void 0 === MO ? void 0 : MO.stack,
          synthetic: !0
        }
      }
      getInfos(OO) {
        let DO = "Error",
          MO = OO;
        const TO = OO.match(bS);
        return TO && (DO = TO[1], MO = TO[2]), [DO, MO]
      }
    };
    const nS = ["fatal", "error", "warning", "log", "info", "debug"];

    function OH(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const MO = Object.keys(OO);
      if (MO.sort(), !MO.length) return "[object has no keys]";
      for (let TO = MO.length; TO > 0; TO--) {
        const OO = MO.slice(0, TO).join(", ");
        if (DO >= OO.length) return TO === MO.length ? OO : OO.length > DO ? `${OO.slice(0,DO)}...` : OO
      }
      return ""
    }
    var DH = class {
        match(OO) {
          return "object" == typeof OO && null !== OO
        }
        coerce(OO, DO) {
          var MO, TO;
          const SO = this.getErrorPropertyFromObject(OO);
          return SO ? DO.apply(SO) : {
            type: this.getType(OO),
            value: this.getValue(OO),
            stack: null !== (MO = this.getStack(OO)) && void 0 !== MO ? MO : null === (TO = DO.syntheticException) || void 0 === TO ? void 0 : TO.stack,
            level: this.isSeverityLevel(OO.level) ? OO.level : "error",
            synthetic: !0
          }
        }
        getType(OO) {
          if (dM(OO)) return OO.constructor.name;
          const DO = "name" in OO ? OO.name : void 0;
          return sM(DO) && !AM(DO) ? DO : "Error"
        }
        getValue(OO) {
          if ("name" in OO && "string" == typeof OO.name) {
            let DO = `'${OO.name}' captured as exception`;
            return "message" in OO && "string" == typeof OO.message && (DO += ` with message: '${OO.message}'`), DO
          }
          if ("message" in OO && "string" == typeof OO.message) return OO.message;
          const DO = this.getObjectClassName(OO);
          return `${DO&&"Object"!==DO?`'${DO}'`:"Object"} captured as exception with keys: ${OH(OO)}`
        }
        isSeverityLevel(OO) {
          return sM(OO) && !AM(OO) && nS.indexOf(OO) >= 0
        }
        getStack(OO) {
          try {
            return sM(OO.stacktrace) && OO.stacktrace.length > 0 ? OO.stacktrace : sM(OO.stack) && OO.stack.length > 0 ? OO.stack : void 0
          } catch (OO) {
            return
          }
        }
        getErrorPropertyFromObject(OO) {
          for (const DO in OO)
            if ({}.hasOwnProperty.call(OO, DO)) {
              const MO = OO[DO];
              if (lM(MO)) return MO
            }
        }
        getObjectClassName(OO) {
          try {
            const DO = Object.getPrototypeOf(OO);
            return DO ? DO.constructor.name : void 0
          } catch (OO) {
            return
          }
        }
      },
      MH = class {
        match(OO) {
          return dM(OO)
        }
        coerce(OO, DO) {
          var MO;
          const TO = OO.constructor.name;
          return {
            type: TO,
            value: `${TO} captured as exception with keys: ${OH(OO)}`,
            stack: null === (MO = DO.syntheticException) || void 0 === MO ? void 0 : MO.stack,
            synthetic: !0
          }
        }
      },
      TH = class {
        match(OO) {
          return fM(OO)
        }
        coerce(OO, DO) {
          var MO;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(OO)}`,
            stack: null === (MO = DO.syntheticException) || void 0 === MO ? void 0 : MO.stack,
            synthetic: !0
          }
        }
      },
      SH = class {
        match(OO) {
          return NM(OO, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(OO)
        }
        isCustomEventWrappingRejection(OO) {
          if (!dM(OO)) return !1;
          try {
            const DO = OO.detail;
            return null != DO && "object" == typeof DO && "reason" in DO
          } catch (OO) {
            return !1
          }
        }
        coerce(OO, DO) {
          var MO;
          const TO = this.getUnhandledRejectionReason(OO);
          return fM(TO) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(TO)}`,
            stack: null === (MO = DO.syntheticException) || void 0 === MO ? void 0 : MO.stack,
            synthetic: !0
          } : DO.apply(TO)
        }
        getUnhandledRejectionReason(OO) {
          try {
            if ("reason" in OO) return OO.reason;
            if ("detail" in OO && null != OO.detail && "object" == typeof OO.detail && "reason" in OO.detail) return OO.detail.reason
          } catch (OO) {}
          return OO
        }
      };
    const HH = "$message",
      IH = "$timestamp",
      uH = new Set([HH, IH]),
      kH = {
        enabled: !0,
        max_bytes: 32768
      };

    function aH(OO) {
      var DO;
      return OO ? {
        enabled: null !== (DO = OO.enabled) && void 0 !== DO ? DO : kH.enabled,
        max_bytes: LH(OO.max_bytes, kH.max_bytes)
      } : pS({}, kH)
    }
    var QH = class {
      constructor(OO) {
        this._entries = [], this._totalBytes = 0, this._config = aH(OO)
      }
      setConfig(OO) {
        this._config = aH(OO), this._trimToMaxBytes()
      }
      add(OO) {
        const DO = function(OO) {
          let DO;
          try {
            DO = PM(OO)
          } catch (OO) {
            return
          }
          try {
            const OO = JSON.parse(DO);
            if (!ZM(OO)) return;
            const MO = OO,
              TO = MO[HH],
              SO = MO[IH];
            if (!sM(TO) || 0 === TO.trim().length) return;
            if (!sM(SO) && !eM(SO)) return;
            return {
              step: MO,
              json: DO
            }
          } catch (OO) {
            return
          }
        }(OO);
        if (!DO) return;
        const MO = function(OO) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(OO).length;
          const DO = encodeURIComponent(OO);
          let MO = 0;
          for (let TO = 0; DO.length > TO; TO++) "%" === DO[TO] ? (MO += 1, TO += 2) : MO += 1;
          return MO
        }(DO.json);
        MO > this._config.max_bytes || (this._entries.push({
          step: DO.step,
          bytes: MO
        }), this._totalBytes += MO, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((OO => OO.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const OO = this._entries.shift();
          OO && (this._totalBytes -= OO.bytes)
        }
      }
    };

    function LH(OO, DO) {
      if (!eM(OO) || 1 / 0 === OO || -1 / 0 === OO) return DO;
      const MO = Math.floor(OO);
      return 0 > MO ? DO : MO
    }
    const gH = OO => {
      if ("string" != typeof OO) return OO;
      try {
        return JSON.parse(OO)
      } catch (SO) {
        return OO
      }
    };

    function zH(OO) {
      return "string" == typeof OO || OO
    }

    function EH(OO) {
      return "string" == typeof OO ? OO : void 0
    }
    const PH = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      xH = "NativeGzipValidationError",
      XH = OO => OO.length >= 2 && 31 === OO[0] && 139 === OO[1],
      pH = (OO, DO) => OO === aM.GZipJS || DO === aM.GZipJS || "gzip" === DO,
      wH = OO => !(!OO || "object" != typeof OO) && "NotReadableError" === ("name" in OO ? String(OO.name) : "");
    let CH;
    const ZH = OO => {
        throw aS(xH, `Native gzip produced invalid output: ${OO}`)
      },
      KH = (UH = BM((function*(OO, DO) {
        18 > OO.size && ZH("too-short");
        const MO = new Uint8Array(yield OO.slice(0, 10).arrayBuffer());
        XH(MO) && 8 === MO[2] || ZH("invalid-header");
        const TO = new DataView(yield OO.slice(OO.size - 8).arrayBuffer());
        TO.getUint32(0, !0) !== (OO => {
          const DO = (() => {
            if (CH) return CH;
            CH = [];
            for (let OO = 0; 256 > OO; OO++) {
              let DO = OO;
              for (let OO = 0; 8 > OO; OO++) DO = 1 & DO ? 3988292384 ^ DO >>> 1 : DO >>> 1;
              CH[OO] = DO >>> 0
            }
            return CH
          })();
          let MO = 4294967295;
          for (let TO = 0; OO.length > TO; TO++) MO = DO[255 & (MO ^ OO[TO])] ^ MO >>> 8;
          return (4294967295 ^ MO) >>> 0
        })(DO) && ZH("invalid-crc");
        const SO = DO.length >>> 0;
        TO.getUint32(4, !0) !== SO && ZH("invalid-size")
      })), function(OO, DO) {
        return UH.apply(this, arguments)
      });
    var UH;

    function sH() {
      return sH = BM((function*(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          MO = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const DO = (new TextEncoder).encode(OO),
            MO = new globalThis.CompressionStream("gzip"),
            SO = MO.writable.getWriter(),
            HO = SO.write(DO).then((() => SO.close())).catch((TO = BM((function*(OO) {
              try {
                yield SO.abort(OO)
              } catch (OO) {}
              throw OO
            })), function(OO) {
              return TO.apply(this, arguments)
            })),
            IO = new Response(MO.readable).blob(),
            [uO] = yield Promise.all([IO, HO]);
          return yield KH(uO, DO), uO
        } catch (OO) {
          if (null == MO ? void 0 : MO.rethrow) throw OO;
          return DO && console.error("Failed to gzip compress data", OO), null
        }
        var TO
      })), sH.apply(this, arguments)
    }

    function AH(OO, DO) {
      if (null == OO) return {};
      var MO, TO, SO = function(OO, DO) {
        if (null == OO) return {};
        var MO = {};
        for (var TO in OO)
          if ({}.hasOwnProperty.call(OO, TO)) {
            if (DO.includes(TO)) continue;
            MO[TO] = OO[TO]
          } return MO
      }(OO, DO);
      if (Object.getOwnPropertySymbols) {
        var HO = Object.getOwnPropertySymbols(OO);
        for (TO = 0; HO.length > TO; TO++) DO.includes(MO = HO[TO]) || {}.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
      }
      return SO
    }
    const RH = "[redacted]",
      jH = /^[A-Za-z0-9+/\n\r]+=*$/,
      eH = /^[A-Za-z0-9_-]+={0,2}$/,
      yH = /[-_]/,
      iH = /^data:[^,\s]*;base64,/i,
      YH = /^[A-Za-z0-9+/_-]+={0,2}$/,
      WH = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      fH = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      NH = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      lH = /[\s<>"]/,
      dH = new RegExp(NH.source, "i"),
      qH = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      hH = new RegExp(`^${qH.source}`, "i"),
      rH = new RegExp(qH.source, "gi"),
      cH = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      JH = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      BH = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      mH = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      FH = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      tH = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      oH = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      vH = /\b\d(?:[ ./-]?\d){12,}\b/g,
      VH = /\d+/g,
      bH = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      GH = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function nH(OO) {
      return function(OO) {
        return fH.test(OO)
      }(OO) || cH.test(OO) || JH.test(OO)
    }

    function OI(OO) {
      return OO.split("&", 129).length > 128
    }

    function DI(OO, DO, MO) {
      return nH(OO) || DO.includes(";") && function(OO) {
        return OO.split(";").some((OO => nH(OO.split("=", 1)[0])))
      }(DO) ? RH : dH.test(DO) ? MO ? uI(DO, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : RH : DO
    }

    function MI(OO, DO) {
      const MO = new URLSearchParams;
      let TO = !1,
        SO = !1;
      for (const [HO, IO] of new URLSearchParams(OO)) {
        const OO = kI(HO),
          uO = kI(IO);
        TO || (TO = OO !== HO || uO !== IO);
        const kO = DI(OO, uO, DO);
        TO || (TO = kO !== uO), SO = nH(OO) || kO !== uO, MO.append(OO, kO)
      }
      return {
        changed: TO,
        lastFieldSensitive: SO,
        serialized: MO.toString()
      }
    }

    function TI(OO, DO) {
      if (!OO.includes("=")) return {
        value: SI(OO, DO),
        lastFieldSensitive: !1
      };
      const MO = MI(OO, DO);
      return {
        value: MO.changed ? MO.serialized : OO,
        lastFieldSensitive: MO.lastFieldSensitive
      }
    }

    function SI(OO, DO) {
      return DO ? uI(OO, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : dH.test(OO) ? RH : OO
    }

    function HI(OO, DO, MO) {
      return "#" === OO ? !DO.fragment && (DO.fragment = !0) : "?" === OO && (DO.fragment ? "=" !== MO && !DO.fragmentQuery && (DO.fragmentQuery = !0) : !DO.query && (DO.query = !0))
    }

    function II(OO, DO) {
      var MO;
      if (OO.length > 8192 && hH.test(OO)) return RH;
      const {
        address: TO,
        suffix: SO
      } = DO.stripPunctuation ? function(OO) {
        let DO = OO.length;
        for (; DO > 0 && ".,;:!?)]}'".includes(OO[DO - 1]);) DO--;
        return {
          address: OO.slice(0, DO),
          suffix: OO.slice(DO)
        }
      }(OO) : {
        address: OO,
        suffix: ""
      };
      let HO;
      try {
        HO = new URL(TO)
      } catch (OO) {
        return RH + SO
      }
      const IO = HO.search.slice(1),
        uO = "" !== HO.hash,
        kO = function(OO) {
          const DO = OO.slice(1),
            MO = DO.indexOf("?");
          return 0 > MO ? {
            head: DO,
            tail: null
          } : {
            head: DO.slice(0, MO),
            tail: DO.slice(MO + 1)
          }
        }(HO.hash);
      if (OI(IO) || OI(kO.head) || OI(null !== (MO = kO.tail) && void 0 !== MO ? MO : "")) return RH + SO;
      let aO = !1;
      (HO.username || HO.password) && (HO.username = RH, HO.password = "", aO = !0);
      const QO = MI(IO, DO.allowNestedUrls);
      QO.changed && (HO.search = QO.serialized, aO = !0);
      const LO = TI(kO.head, DO.allowNestedUrls),
        gO = null === kO.tail ? null : (zO = kO.tail, LO.lastFieldSensitive ? {
          value: "" === zO ? "" : RH,
          lastFieldSensitive: !0
        } : TI(zO, DO.allowNestedUrls));
      var zO;
      const EO = null === gO ? LO.value : `${LO.value}?${gO.value}`;
      EO !== HO.hash.slice(1) && (HO.hash = EO, aO = !0);
      const PO = uO ? null != gO ? gO : LO : QO;
      return (aO ? kI(HO.toString()) : TO) + (PO.lastFieldSensitive ? "" : SO)
    }

    function uI(OO, DO) {
      return OO.replace(NH, (MO => function(OO, DO) {
        const MO = function(OO) {
          if (!OO.includes("://")) return [];
          const DO = [...OO.matchAll(rH)].map((OO => OO.index)),
            MO = [],
            TO = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let SO = 0,
            HO = !1,
            IO = "";
          for (let uO = 0; OO.length > uO && DO.length > SO; uO++) {
            DO[SO] === uO && (uO > 0 && "=" !== IO && MO.push(uO), SO++);
            const kO = OO[uO];
            HI(kO, TO, IO) ? (IO = kO, HO = !0) : HO && "=&".includes(kO) && (IO = kO)
          }
          return MO
        }(OO);
        if (0 === MO.length) return II(OO, DO);
        let TO = "",
          SO = 0;
        for (const HO of MO) TO += II(OO.slice(SO, HO), pS(pS({}, DO), {}, {
          stripPunctuation: !1
        })), SO = HO;
        return TO + II(OO.slice(SO), DO)
      }(MO, pS(pS({}, DO), {}, {
        stripPunctuation: DO.stripPunctuation && MO.length !== OO.length
      }))))
    }

    function kI(OO) {
      return OO.replace(WH, RH)
    }

    function aI(OO) {
      let DO = 0,
        MO = !1;
      for (let TO = OO.length - 1; TO >= 0; TO--) {
        let SO = OO.charCodeAt(TO) - 48;
        if (0 > SO || SO > 9) return !1;
        MO && (SO *= 2, SO > 9 && (SO -= 9)), DO += SO, MO = !MO
      }
      return DO % 10 == 0
    }

    function QI(OO) {
      const DO = [];
      for (let HO = VH.exec(OO); null !== HO; HO = VH.exec(OO)) DO.push({
        digits: HO[0],
        start: HO.index,
        end: HO.index + HO[0].length
      });
      let MO = "",
        TO = 0,
        SO = 0;
      for (; DO.length > SO;) {
        let HO = "",
          IO = -1;
        for (let OO = SO; DO.length > OO && (HO += DO[OO].digits, 19 >= HO.length); OO++) HO.length >= 13 && aI(HO) && (IO = OO);
        0 > IO ? SO++ : (MO += OO.slice(TO, DO[SO].start) + RH, TO = DO[IO].end, SO = IO + 1)
      }
      return MO + OO.slice(TO)
    }
    const LI = {}.propertyIsEnumerable;

    function gI(OO, DO) {
      try {
        return PI(OO, DO, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (OO) {
        return []
      }
    }

    function zI(OO, DO, MO, TO) {
      if (0 >= MO.remainingNodes) return {
        stringValue: DS
      };
      if (MO.remainingNodes--, iM(OO)) return {
        boolValue: OO
      };
      if ("bigint" == typeof OO) return function(OO, DO) {
        const MO = OO.toString(),
          TO = BigInt("9223372036854775808");
        return OO >= TO || -TO > OO ? (null == DO || DO.debug(`Attribute ${MO} is outside the int64 range; encoding it as a string`), {
          stringValue: MO
        }) : {
          intValue: MO
        }
      }(OO, DO);
      if ("number" == typeof OO) {
        if (!Number.isFinite(OO)) return {
          stringValue: String(OO)
        };
        if (Number.isInteger(OO)) {
          if (Number.isSafeInteger(OO)) return {
            intValue: String(OO)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(OO)
          };
          const MO = BigInt(OO).toString();
          return OO >= 0x8000000000000000 || -0x8000000000000000 > OO ? (null == DO || DO.debug(`Attribute ${MO} is outside the int64 range; encoding it as a string`), {
            stringValue: MO
          }) : {
            intValue: MO
          }
        }
        return {
          doubleValue: OO
        }
      }
      if ("string" == typeof OO) return {
        stringValue: TS(OO)
      };
      if ("function" == typeof OO) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof OO) return {
        stringValue: String(OO)
      };
      if ("object" == typeof OO && null !== OO) {
        if (MO.ancestors.has(OO)) return {
          stringValue: "[Circular]"
        };
        if (TO >= 20) return {
          stringValue: DS
        };
        if (OO instanceof Date) {
          const DO = OO.getTime(),
            MO = Number.isFinite(DO) ? OO.toISOString() : String(OO);
          return {
            stringValue: "string" == typeof MO ? TS(MO) : String(MO)
          }
        }
        MO.ancestors.add(OO);
        try {
          try {
            const SO = OO.toJSON;
            if ("function" == typeof SO) return zI(SO.call(OO), DO, MO, TO + 1)
          } catch (OO) {}
          return wM(OO) ? {
            arrayValue: {
              values: EI(OO, DO, MO, TO + 1)
            }
          } : {
            kvlistValue: {
              values: PI(OO, DO, MO, TO + 1)
            }
          }
        } finally {
          MO.ancestors.delete(OO)
        }
      }
      return {
        stringValue: TS(String(OO))
      }
    }

    function EI(OO, DO, MO, TO) {
      const SO = [],
        HO = Math.min(OO.length, 1e3);
      let IO = 0;
      for (; HO > IO && MO.remainingNodes > 0; IO++) try {
        const HO = IO in OO ? OO[IO] : void 0;
        if (jM(HO)) continue;
        SO.push(zI(HO, DO, MO, TO))
      } catch (OO) {
        SO.push({
          stringValue: MS
        })
      }
      return OO.length > IO && SO.push({
        stringValue: DS
      }), SO
    }

    function PI(OO, DO, MO, TO) {
      const SO = [];
      for (const HO in OO)
        if (LI.call(OO, HO)) {
          if (!HO) {
            null == DO || DO.debug("Dropping an attribute with an empty key");
            continue
          }
          if (SO.length >= 1e3 || 0 >= MO.remainingNodes) {
            null == DO || DO.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const IO = OO[HO];
            if (RM(IO) || UM(IO)) continue;
            SO.push({
              key: TS(HO),
              value: zI(IO, DO, MO, TO)
            })
          } catch (OO) {
            SO.push({
              key: TS(HO),
              value: {
                stringValue: MS
              }
            })
          }
        } return SO
    }

    function xI(OO, DO, MO) {
      return pS(pS(pS(pS({}, SS({}, OO.resourceAttributes)), {}, {
        "service.name": OO.serviceName || "unknown_service"
      }, OO.environment && {
        "deployment.environment": OO.environment
      }), OO.serviceVersion && {
        "service.version": OO.serviceVersion
      }), {}, {
        "telemetry.sdk.name": DO,
        "telemetry.sdk.version": MO
      })
    }
    const XI = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function pI(OO, DO) {
      const MO = SS({}, OO),
        TO = {};
      for (const SO of XI)({}).hasOwnProperty.call(MO, SO) && (TO[SO] = MO[SO], delete MO[SO]);
      return [...gI(MO, DO), ...gI(TO, DO)]
    }
    const wI = {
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
      CI = {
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
      ZI = CI.info;

    function KI(OO) {
      try {
        return TS(String(OO))
      } catch (OO) {
        return MS
      }
    }

    function UI(OO, DO, MO, TO) {
      const SO = OO.level || "info",
        {
          text: HO,
          number: IO
        } = CI[SO] || ZI,
        uO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(OO) + "000000"
        }(eM(TO) ? TO : void 0),
        kO = {};
      DO.distinctId && (kO.posthogDistinctId = DO.distinctId), DO.sessionId && (kO.sessionId = DO.sessionId), DO.windowId && (kO["window.id"] = DO.windowId), jM(DO.sessionStartTimestamp) || (kO.sessionStartTimestamp = String(DO.sessionStartTimestamp)), jM(DO.lastActivityTimestamp) || (kO.lastActivityTimestamp = String(DO.lastActivityTimestamp)), DO.currentUrl && (kO["url.full"] = DO.currentUrl), DO.screenName && (kO["screen.name"] = DO.screenName), DO.appState && (kO["app.state"] = DO.appState), DO.activeFeatureFlags && DO.activeFeatureFlags.length > 0 && (kO.feature_flags = DO.activeFeatureFlags);
      const aO = pS({}, kO),
        QO = OO.attributes;
      if (QO) {
        let OO = [];
        try {
          OO = Object.keys(QO)
        } catch (DO) {
          OO = []
        }
        for (const MO of OO) {
          let OO;
          try {
            OO = QO[MO]
          } catch (DO) {
            OO = MS
          }
          Object.defineProperty(aO, MO, {
            value: OO,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const LO = {
        timeUnixNano: uO,
        observedTimeUnixNano: uO,
        severityNumber: IO,
        severityText: HO,
        body: {
          stringValue: KI(OO.body)
        },
        attributes: gI(aO, MO)
      };
      return OO.trace_id && (LO.traceId = OO.trace_id), OO.span_id && (LO.spanId = OO.span_id), UM(OO.trace_flags) || (LO.flags = OO.trace_flags), LO
    }

    function sI(OO, DO, MO) {
      return xI(OO, DO, MO)
    }

    function AI(OO, DO, MO, TO) {
      return {
        resourceLogs: [{
          resource: {
            attributes: pI(DO)
          },
          scopeLogs: [{
            scope: {
              name: MO,
              version: TO
            },
            logRecords: OO
          }]
        }]
      }
    }
    var RI = class {
      constructor(OO) {
        this._onFire = OO, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(OO) {
        this.clear(), this._firesAt = Date.now() + OO, this._timer = gS((() => {
          this._timer = void 0, this._onFire()
        }), OO)
      }
      armNoEarlierThan(OO) {
        this._timer && Date.now() + OO <= this._firesAt || this.arm(OO)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function jI() {
      return .75 + .5 * Math.random()
    }

    function eI(OO, DO, MO, TO) {
      const SO = Math.min(Math.max(0, DO - 1), 6),
        HO = OO * Math.pow(2, SO);
      return Math.round((void 0 === TO ? HO : Math.min(HO, Math.max(TO, OO))) * MO)
    }
    var yI = class {
      constructor(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          IO = arguments.length > 6 ? arguments[6] : void 0;
        var uO;
        this._instance = OO, this._config = DO, this._logger = MO, this._getContext = TO, this._onReady = SO, this._waitForStoragePersist = HO, this._scopeName = IO, this._flushTimer = new RI((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new IS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = DO.maxBufferSize, this._maxQueueSize = Math.max(null !== (uO = DO.maxQueueSize) && void 0 !== uO ? uO : DO.maxBufferSize, DO.maxBufferSize), this._flushIntervalMs = DO.flushIntervalMs, this._maxBatchRecordsPerPost = DO.maxBatchRecordsPerPost, this._rateCapWindowMs = DO.rateCapWindowMs, this._maxLogsPerInterval = DO.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(kM.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(OO, DO) {
        var MO;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == OO ? void 0 : OO.body)) return;
        const TO = this._runBeforeSend(OO);
        if (null === TO) return;
        if (!TO.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const SO = {
          record: UI(TO, null !== (MO = null == DO ? void 0 : DO.context) && void 0 !== MO ? MO : this._getContext(), this._logger, null == DO ? void 0 : DO.occurredAtMs)
        };
        this._onReady((() => this._enqueue(SO)))
      }
      _runBeforeSend(OO) {
        const DO = this._config.beforeSend;
        if (!DO) return OO;
        const MO = wM(DO) ? DO : [DO];
        let TO = OO;
        for (const SO of MO) try {
          const OO = SO(TO);
          if (!OO) return this._logger.info("Log was rejected in beforeSend function"), null;
          TO = OO
        } catch (OO) {
          return this._logger.error("Error in beforeSend function for log:", OO), null
        }
        return TO
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const OO = Date.now(),
          DO = OO - this._intervalWindowStart;
        return this._rateCapWindowMs > DO && DO >= 0 || (this._intervalWindowStart = OO, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var OO = this;
        return BM((function*() {
          if (!OO._instance.isDisabled) return OO._flushPromise || (OO._flushPromise = OO._flushInner().finally((() => {
            OO._flushPromise = null
          }))), OO._flushPromise
        }))()
      }
      _flushInner() {
        var OO = this;
        return BM((function*() {
          var DO;
          OO._flushTimer.clear();
          let MO = null !== (DO = OO._instance.getPersistedProperty(kM.LogsQueue)) && void 0 !== DO ? DO : [];
          if (0 === MO.length) return;
          const TO = MO.length;
          let SO = 0;
          for (; MO.length > 0 && TO > SO;) {
            var HO, IO;
            const DO = OO._queueGeneration;
            OO._evictedSinceAdvance = 0;
            const TO = Math.min(MO.length, OO._maxBatchRecordsPerPost),
              uO = MO.slice(0, TO),
              kO = AI(uO.map((OO => OO.record)), OO._buildResourceAttributes(), null !== (HO = OO._scopeName) && void 0 !== HO ? HO : OO._instance.getLibraryId(), OO._instance.getLibraryVersion()),
              aO = yield OO._instance._sendLogsBatch(kO);
            if (OO._queueGeneration !== DO) return;
            if ("too-large" === aO.kind && uO.length > 1) OO._maxBatchRecordsPerPost = Math.max(1, Math.floor(uO.length / 2)), OO._logger.warn(`Logs batch of size ${uO.length} was too large for the ingestion endpoint, reducing batch size to ${OO._maxBatchRecordsPerPost}`);
            else {
              if (OO._retryAfter.record(aO), OO._flushTimer.pending && OO._flushTimer.arm(Math.max(OO._flushIntervalMs, OO._retryAfter.remainingMs())), "retry-later" === aO.kind) throw aO.error;
              if ("too-large" === aO.kind ? OO._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === aO.kind && OO._config.maxBatchRecordsPerPost > OO._maxBatchRecordsPerPost && (OO._maxBatchRecordsPerPost = Math.min(OO._config.maxBatchRecordsPerPost, OO._maxBatchRecordsPerPost + 1)), yield OO._persistQueueAdvance(uO.length), MO = null !== (IO = OO._instance.getPersistedProperty(kM.LogsQueue)) && void 0 !== IO ? IO : [], SO += uO.length, "fatal" === aO.kind) throw aO.error
            }
          }
        }))()
      }
      _persistQueueAdvance(OO) {
        var DO = this;
        return BM((function*() {
          var MO;
          const TO = Math.max(0, OO - DO._evictedSinceAdvance),
            SO = null !== (MO = DO._instance.getPersistedProperty(kM.LogsQueue)) && void 0 !== MO ? MO : [];
          DO._instance.setPersistedProperty(kM.LogsQueue, SO.slice(TO)), yield DO._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return sI(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(OO) {
        var DO;
        if (this._instance.optedOut) return;
        const MO = null !== (DO = this._instance.getPersistedProperty(kM.LogsQueue)) && void 0 !== DO ? DO : [];
        this._maxQueueSize > MO.length || (MO.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), MO.push(OO), this._instance.setPersistedProperty(kM.LogsQueue, MO), this._maxBufferSize > MO.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(eI(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const OO = this._instance.getPersistedProperty(kM.LogsQueue);
        return !!OO && OO.length > 0
      }
      shutdown(OO) {
        var DO = this;
        return BM((function*() {
          DO._flushTimer.clear();
          const MO = DO.flush().catch((() => {}));
          void 0 !== OO ? yield zS(MO, OO): yield MO
        }))()
      }
      flushWithTimeout(OO) {
        var DO = this;
        return BM((function*() {
          const MO = DO.flush();
          yield zS(MO, OO, (() => {
            MO.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (OO => {
          this._consecutiveFlushFailures++, this._flushJitter = jI(), this._logger.error("PostHog logs flush failed:", OO)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const iI = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function YI(OO) {
      return String(OO) + "000000"
    }

    function WI(OO, DO, MO, TO) {
      let SO = "";
      return TO && (SO = Object.keys(TO).sort().map((OO => `${JSON.stringify(OO)}:${JSON.stringify(TO[OO])}`)).join(",")), `${OO}\0${DO}\0${null!=MO?MO:""}\0${SO}`
    }
    var fI = class {
      constructor(OO, DO, MO) {
        this._instance = OO, this._config = DO, this._logger = MO, this._series = new Map, this._flushTimer = new RI((() => this.flush().catch((OO => {
          this._logger.error("Metrics flush failed:", OO)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new IS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: OO,
          type: "count",
          value: DO,
          unit: null == MO ? void 0 : MO.unit,
          attributes: null == MO ? void 0 : MO.attributes
        })
      }
      gauge(OO, DO, MO) {
        this._capture({
          name: OO,
          type: "gauge",
          value: DO,
          unit: null == MO ? void 0 : MO.unit,
          attributes: null == MO ? void 0 : MO.attributes
        })
      }
      histogram(OO, DO, MO) {
        this._capture({
          name: OO,
          type: "histogram",
          value: DO,
          unit: null == MO ? void 0 : MO.unit,
          attributes: null == MO ? void 0 : MO.attributes
        })
      }
      flush() {
        var OO = this;
        const DO = this._flushPromise,
          MO = function() {
            var MO = BM((function*() {
              DO && (yield DO.catch((() => {}))), yield OO._doFlush()
            }));
            return function() {
              return MO.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === MO && (this._flushPromise = null)
          }));
        return this._flushPromise = MO, MO
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const OO = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(OO)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(OO) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const DO = this._runBeforeSend(OO);
        if (null === DO) return;
        if (!DO.name || "string" != typeof DO.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof DO.value || !Number.isFinite(DO.value)) return void this._logger.warn(`Dropping metric '${DO.name}': value must be a finite number`);
        if ("count" === DO.type && 0 > DO.value) return void this._logger.warn(`Dropping count '${DO.name}': counters are monotonic, value must be >= 0`);
        let MO, TO;
        try {
          MO = DO.attributes ? pS({}, DO.attributes) : void 0, TO = WI(DO.type, DO.name, DO.unit, MO)
        } catch (OO) {
          return void this._logger.warn(`Dropping metric '${DO.name}': attributes could not be serialized`, OO)
        }
        let SO = this._series.get(TO);
        if (!SO) {
          if (!this._admitNewSeries()) return;
          SO = {
            name: DO.name,
            type: DO.type,
            unit: DO.unit,
            attributes: MO,
            windowStartMs: Date.now()
          }, this._series.set(TO, SO)
        }
        const HO = this._typeByName.get(DO.name);
        void 0 === HO ? this._typeByName.set(DO.name, DO.type) : HO === DO.type || this._typeCollisionWarned.has(DO.name) || (this._typeCollisionWarned.add(DO.name), this._logger.warn(`Metric name '${DO.name}' is already used as a ${HO}; recording it as a ${DO.type} too will blend both series in charts. Use a distinct name.`)), this._fold(SO, DO.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(OO, DO) {
        switch (OO.type) {
          case "count":
            var MO;
            OO.total = (null !== (MO = OO.total) && void 0 !== MO ? MO : 0) + DO;
            break;
          case "gauge":
            OO.last = DO;
            break;
          case "histogram": {
            OO.hist || (OO.hist = {
              count: 0,
              sum: 0,
              min: DO,
              max: DO,
              bucketCounts: new Array(iI.length + 1).fill(0)
            });
            const MO = OO.hist;
            MO.count += 1, MO.sum += DO, MO.min = Math.min(MO.min, DO), MO.max = Math.max(MO.max, DO), MO.bucketCounts[function(OO, DO) {
              for (let MO = 0; DO.length > MO; MO++)
                if (DO[MO] >= OO) return MO;
              return DO.length
            }(DO, iI)] += 1;
            break
          }
        }
      }
      _runBeforeSend(OO) {
        const DO = this._config.beforeSend;
        if (!DO) return OO;
        const MO = wM(DO) ? DO : [DO];
        let TO = OO;
        for (const SO of MO) try {
          const OO = SO(TO);
          if (!OO) return this._logger.info("Metric was rejected in beforeSend function"), null;
          TO = OO
        } catch (OO) {
          return this._logger.error("Error in beforeSend function for metric:", OO), null
        }
        return TO
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(eI(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var OO = this;
        return BM((function*() {
          if (OO._flushTimer.clear(), 0 === OO._series.size) return;
          const DO = OO._series;
          OO._series = new Map, OO._seriesCapWarned = !1, OO._typeByName = new Map, OO._typeCollisionWarned = new Set;
          const MO = OO._generation,
            TO = yield OO._instance._sendMetricsBatch(OO._buildPayload(DO));
          if (MO === OO._generation) switch (OO._retryAfter.record(TO), "retry-later" === TO.kind ? (OO._consecutiveFlushFailures++, OO._flushJitter = jI()) : (OO._consecutiveFlushFailures = 0, OO._flushJitter = 1), OO._flushTimer.pending && OO._flushTimer.arm(OO._nextFlushDelay()), TO.kind) {
            case "ok":
              return;
            case "retry-later":
              return OO._mergeWindowBack(DO), void OO._flushTimer.armNoEarlierThan(OO._nextFlushDelay());
            case "too-large":
              return void OO._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void OO._logger.error("Failed to send metrics batch:", TO.error)
          }
        }))()
      }
      _buildPayload(OO) {
        return DO = this._buildMetrics(OO), MO = function(OO, DO, MO) {
          return xI(OO, DO, MO)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), TO = this._instance.getLibraryId(), SO = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: pI(MO)
            },
            scopeMetrics: [{
              scope: {
                name: TO,
                version: SO
              },
              metrics: DO
            }]
          }]
        };
        var DO, MO, TO, SO
      }
      _buildMetrics(OO) {
        const DO = YI(Date.now()),
          MO = new Map;
        for (const IO of OO.values()) {
          var TO;
          const OO = WI(IO.type, IO.name, IO.unit, void 0);
          let uO = MO.get(OO);
          uO || (uO = pS({
            name: IO.name
          }, IO.unit && {
            unit: IO.unit
          }), "count" === IO.type ? uO.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === IO.type ? uO.gauge = {
            dataPoints: []
          } : uO.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, MO.set(OO, uO));
          const kO = gI(null !== (TO = IO.attributes) && void 0 !== TO ? TO : {}, this._logger),
            aO = YI(IO.windowStartMs);
          if ("count" === IO.type) {
            var SO;
            const OO = {
              attributes: kO,
              startTimeUnixNano: aO,
              timeUnixNano: DO,
              asDouble: null !== (SO = IO.total) && void 0 !== SO ? SO : 0
            };
            uO.sum.dataPoints.push(OO)
          } else if ("gauge" === IO.type) {
            var HO;
            const OO = {
              attributes: kO,
              timeUnixNano: DO,
              asDouble: null !== (HO = IO.last) && void 0 !== HO ? HO : 0
            };
            uO.gauge.dataPoints.push(OO)
          } else IO.hist && uO.histogram.dataPoints.push({
            attributes: kO,
            startTimeUnixNano: aO,
            timeUnixNano: DO,
            count: IO.hist.count,
            sum: IO.hist.sum,
            min: IO.hist.min,
            max: IO.hist.max,
            bucketCounts: IO.hist.bucketCounts,
            explicitBounds: iI
          })
        }
        return Array.from(MO.values())
      }
      _mergeWindowBack(OO) {
        for (const [TO, SO] of OO) {
          const OO = this._series.get(TO);
          if (OO) switch (OO.windowStartMs = Math.min(OO.windowStartMs, SO.windowStartMs), OO.type) {
            case "count":
              var DO, MO;
              OO.total = (null !== (DO = OO.total) && void 0 !== DO ? DO : 0) + (null !== (MO = SO.total) && void 0 !== MO ? MO : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (SO.hist)
                if (OO.hist) {
                  OO.hist.count += SO.hist.count, OO.hist.sum += SO.hist.sum, OO.hist.min = Math.min(OO.hist.min, SO.hist.min), OO.hist.max = Math.max(OO.hist.max, SO.hist.max);
                  for (let DO = 0; OO.hist.bucketCounts.length > DO; DO++) OO.hist.bucketCounts[DO] += SO.hist.bucketCounts[DO]
                } else OO.hist = SO.hist
          } else this._admitNewSeries() && this._series.set(TO, SO)
        }
      }
    };
    const NI = function(OO) {
        let {
          debugEnabled: DO
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const MO = {
          _log(MO) {
            let TO;
            try {
              TO = typeof window > "u" ? void 0 : window
            } catch (OO) {
              return
            }
            for (var HO = arguments.length, IO = new Array(HO > 1 ? HO - 1 : 0), uO = 1; uO < HO; uO++) IO[uO - 1] = arguments[uO];
            TO && (SO.DEBUG || TO.POSTHOG_DEBUG || DO) && !UM(TO.console) && TO.console && ("__rrweb_original__" in TO.console[MO] ? TO.console[MO].__rrweb_original__ : TO.console[MO])(OO, ...IO)
          },
          debug() {
            for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
            MO._log("debug", ...DO)
          },
          info() {
            for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
            MO._log("log", ...DO)
          },
          warn() {
            for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
            MO._log("warn", ...DO)
          },
          error() {
            for (var OO = arguments.length, DO = new Array(OO), TO = 0; TO < OO; TO++) DO[TO] = arguments[TO];
            MO._log("error", ...DO)
          },
          critical() {
            for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
            console.error(OO, ...MO)
          },
          uninitializedWarning(OO) {
            MO.error(`You must initialize PostHog before calling ${OO}`)
          },
          createLogger: (DO, MO) => NI(`${OO} ${DO}`, MO)
        };
        return MO
      },
      lI = NI("[PostHog.js]"),
      dI = lI.createLogger;

    function qI(OO, DO) {
      wM(OO) && OO.forEach(DO)
    }

    function hI(OO, DO) {
      if (!jM(OO))
        if (wM(OO)) OO.forEach(DO);
        else if ((OO => OO instanceof FormData)(OO)) OO.forEach(((OO, MO) => DO(OO, MO)));
      else
        for (const MO in OO) XM.call(OO, MO) && DO(OO[MO], MO)
    }
    const rI = function(OO) {
      for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
      for (const SO of MO)
        for (const DO in SO) void 0 !== SO[DO] && (OO[DO] = SO[DO]);
      return OO
    };

    function cI(OO) {
      const DO = Object.keys(OO);
      let MO = DO.length;
      const TO = new Array(MO);
      for (; MO--;) TO[MO] = [DO[MO], OO[DO[MO]]];
      return TO
    }
    const JI = function(OO) {
        return function() {
          try {
            for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
            return OO.apply(this, MO)
          } catch (OO) {
            lI.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), lI.critical(OO)
          }
        }
      },
      BI = function(OO) {
        const DO = {};
        return hI(OO, (function(OO, MO) {
          (sM(OO) && OO.length > 0 || eM(OO)) && (DO[MO] = OO)
        })), DO
      };

    function mI(OO) {
      const DO = pS({}, OO);
      for (const MO of ["name", "message", "stack", "cause", "errors"]) try {
        MO in OO && (DO[MO] = OO[MO])
      } catch (OO) {}
      return DO
    }
    const FI = ["herokuapp.com", "vercel.app", "netlify.app"];

    function tI(OO) {
      const DO = null == OO ? void 0 : OO.hostname;
      if (!sM(DO)) return !1;
      const MO = DO.split(".").slice(-2).join(".");
      for (const TO of FI)
        if (MO === TO) return !1;
      return !0
    }

    function oI(OO, DO, MO, TO) {
      const {
        capture: SO = !1,
        passive: HO = !0
      } = null != TO ? TO : {};
      null == OO || OO.addEventListener(DO, MO, {
        capture: SO,
        passive: HO
      })
    }

    function vI(OO) {
      return "ph_toolbar_internal" === OO.name
    }
    const VI = OO => {
      if (nD) {
        try {
          const DO = OO + "=",
            MO = nD.cookie.split(";").filter((OO => OO.length));
          for (let OO = 0; MO.length > OO; OO++) {
            let TO = MO[OO];
            for (;
              " " == TO.charAt(0);) TO = TO.substring(1, TO.length);
            if (0 === TO.indexOf(DO)) return decodeURIComponent(TO.substring(DO.length, TO.length))
          }
        } catch (OO) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(OO) {
      return 0 > OO ? Math.ceil(OO) : Math.floor(OO)
    }), Number.isInteger || (Number.isInteger = function(OO) {
      return eM(OO) && isFinite(OO) && Math.floor(OO) === OO
    });
    var bI = class OO {
        constructor(OO) {
          if (this.bytes = OO, 16 !== OO.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(DO, MO, TO, SO) {
          if (!Number.isInteger(DO) || !Number.isInteger(MO) || !Number.isInteger(TO) || !Number.isInteger(SO) || 0 > DO || 0 > MO || 0 > TO || 0 > SO || DO > 0xffffffffffff || MO > 4095 || TO > 1073741823 || SO > 4294967295) throw new RangeError("invalid field value");
          const HO = new Uint8Array(16);
          return HO[0] = DO / Math.pow(2, 40), HO[1] = DO / Math.pow(2, 32), HO[2] = DO / Math.pow(2, 24), HO[3] = DO / Math.pow(2, 16), HO[4] = DO / 256, HO[5] = DO, HO[6] = 112 | MO >>> 8, HO[7] = MO, HO[8] = 128 | TO >>> 24, HO[9] = TO >>> 16, HO[10] = TO >>> 8, HO[11] = TO, HO[12] = SO >>> 24, HO[13] = SO >>> 16, HO[14] = SO >>> 8, HO[15] = SO, new OO(HO)
        }
        toString() {
          let OO = "";
          for (let DO = 0; this.bytes.length > DO; DO++) OO = OO + (this.bytes[DO] >>> 4).toString(16) + (15 & this.bytes[DO]).toString(16), 3 !== DO && 5 !== DO && 7 !== DO && 9 !== DO || (OO += "-");
          if (36 !== OO.length) throw new Error("Invalid UUIDv7 was generated");
          return OO
        }
        clone() {
          return new OO(this.bytes.slice(0))
        }
        equals(OO) {
          return 0 === this.compareTo(OO)
        }
        compareTo(OO) {
          for (let DO = 0; 16 > DO; DO++) {
            const MO = this.bytes[DO] - OO.bytes[DO];
            if (0 !== MO) return Math.sign(MO)
          }
          return 0
        }
      },
      GI = class {
        generate() {
          const OO = this.generateOrAbort();
          if (!UM(OO)) return OO;
          {
            this._timestamp = 0;
            const OO = this.generateOrAbort();
            if (UM(OO)) throw new Error("Could not generate UUID after timestamp reset");
            return OO
          }
        }
        generateOrAbort() {
          const OO = (() => {
            const OO = Date.now();
            return eM(OO) && isFinite(OO) ? Math.min(Math.max(Math.floor(OO), 0), 0xffffffffffff) : 0
          })();
          if (OO > this._timestamp) this._timestamp = OO, this._resetCounter();
          else {
            if (this._timestamp >= OO + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return bI.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Ou
        }
      };
    let nI = OO => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let DO = 0; OO.length > DO; DO++) OO[DO] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return OO
    };
    VD && !UM(VD.crypto) && crypto.getRandomValues && (nI = OO => crypto.getRandomValues(OO));
    var Ou = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (nI(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Du;
    const Mu = () => Tu().toString(),
      Tu = () => (Du || (Du = new GI)).generate();
    let Su = "";
    const Hu = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Iu = null;
    const uu = {
      _is_supported() {
        if (!RM(Iu)) return Iu;
        if (Iu = !1, nD) try {
          const OO = `__ph_cookie_support_${Mu()}`;
          uu._set(OO, "xyz"), Iu = '"xyz"' === VI(OO), uu._remove(OO)
        } catch (TO) {
          Iu = !1
        }
        return Iu
      },
      _error(OO) {
        lI.error("cookieStore error: " + OO)
      },
      _get: VI,
      _parse(OO) {
        let DO;
        try {
          DO = JSON.parse(uu._get(OO)) || {}
        } catch (OO) {}
        return DO
      },
      _set(OO, DO, MO, TO, SO) {
        if (!nD) return !1;
        try {
          let HO = "",
            IO = "";
          const uO = function(OO, DO) {
            if (DO) {
              let DO = function(OO) {
                let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD;
                if (Su) return Su;
                if (!DO) return "";
                if (["localhost", "127.0.0.1"].includes(OO)) return "";
                const MO = OO.split(".");
                let TO = Math.min(MO.length, 8);
                const SO = "dmn_chk_" + Mu();
                for (; !Su && TO--;) {
                  const OO = MO.slice(TO).join("."),
                    HO = SO + "=1;domain=." + OO + ";path=/";
                  DO.cookie = HO + ";max-age=3", DO.cookie.includes(SO) && (DO.cookie = HO + ";max-age=0", Su = OO)
                }
                return Su
              }(OO);
              if (!DO) {
                const MO = (OO => {
                  const DO = OO.match(Hu);
                  return DO ? DO[0] : ""
                })(OO);
                MO !== DO && lI.info("Warning: cookie subdomain discovery mismatch", MO, DO), DO = MO
              }
              return DO ? "; domain=." + DO : ""
            }
            return ""
          }(nD.location.hostname, TO);
          if (MO) {
            const OO = new Date;
            OO.setTime(OO.getTime() + 864e5 * MO), HO = "; expires=" + OO.toUTCString()
          }
          SO && (IO = "; secure");
          const kO = OO + "=" + encodeURIComponent(JSON.stringify(DO)) + HO + "; SameSite=Lax; path=/" + uO + IO;
          return kO.length > 3686.4 && lI.warn("cookieStore warning: large cookie, len=" + kO.length), nD.cookie = kO, !0
        } catch (OO) {
          return !1
        }
      },
      _remove(OO, DO) {
        if ((null == nD ? void 0 : nD.cookie) && (!DO || !RM(VI(OO)))) try {
          uu._set(OO, "", -1, DO)
        } catch (OO) {
          return
        }
      }
    };
    let ku = null;
    const au = {
        _is_supported() {
          if (!RM(ku)) return ku;
          let OO = !0;
          if (UM(VD)) OO = !1;
          else try {
            const DO = "__mplssupport__";
            au._set(DO, "xyz"), '"xyz"' !== au._get(DO) && (OO = !1), au._remove(DO)
          } catch (SO) {
            OO = !1
          }
          return OO || lI.error("localStorage unsupported; falling back to cookie store"), ku = OO, OO
        },
        _error(OO) {
          lI.error("localStorage error: " + OO)
        },
        _get(OO) {
          try {
            return null == VD ? void 0 : VD.localStorage.getItem(OO)
          } catch (OO) {
            au._error(OO)
          }
          return null
        },
        _parse(OO) {
          try {
            return JSON.parse(au._get(OO)) || {}
          } catch (OO) {}
          return null
        },
        _set(OO, DO) {
          try {
            return null == VD || VD.localStorage.setItem(OO, JSON.stringify(DO)), !0
          } catch (OO) {
            au._error(OO)
          }
          return !1
        },
        _remove(OO) {
          try {
            null == VD || VD.localStorage.removeItem(OO)
          } catch (OO) {
            au._error(OO)
          }
        }
      },
      Qu = [PO, uO, zO, kO, pO, LO, QO, aO, xO],
      Lu = [sO, UO, GO, nO, sD, UD, yO, pD],
      gu = OO => OO + "_cpm",
      zu = ["__proto__", "constructor", "prototype"],
      Eu = OO => {
        if (!ZM(OO)) return {};
        const DO = {};
        return Object.keys(OO).forEach((MO => {
          -1 === zu.indexOf(MO) && (DO[MO] = OO[MO])
        })), DO
      },
      Pu = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const MO = {};
        return [...Lu, ...DO].forEach((DO => {
          const TO = OO[DO];
          UM(TO) || RM(TO) || "" === TO || (MO[DO] = TO)
        })), MO
      },
      xu = OO => {
        let DO = 5381,
          MO = 2166136261;
        for (let TO = 0; OO.length > TO; TO++) {
          const SO = OO.charCodeAt(TO);
          DO = 33 * DO ^ SO, MO = Math.imul(MO ^ SO, 16777619)
        }
        return OO.length.toString(36) + "." + (DO >>> 0).toString(36) + "." + (MO >>> 0).toString(36)
      },
      Xu = (OO, DO) => ({
        p: DO,
        f: xu(JSON.stringify(OO))
      }),
      pu = (OO, DO) => {
        if (!DO) return {
          properties: [],
          isValid: !1
        };
        try {
          const MO = uu._parse(gu(OO)),
            TO = (null == MO ? void 0 : MO.f) === xu(DO) && wM(MO.p);
          return {
            properties: TO ? MO.p : [],
            isValid: TO
          }
        } catch (OO) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      wu = (OO, DO) => DO + "|" + (uu._get(gu(OO)) || ""),
      Cu = {},
      Zu = {
        _is_supported: () => !0,
        _error(OO) {
          lI.error("memoryStorage error: " + OO)
        },
        _get: OO => OO in Cu ? Cu[OO] : null,
        _parse: OO => OO in Cu ? Cu[OO] : null,
        _set: (OO, DO) => (Cu[OO] = DO, !0),
        _remove(OO) {
          delete Cu[OO]
        }
      };
    let Ku = null;
    const Uu = {
      _is_supported() {
        if (!RM(Ku)) return Ku;
        if (Ku = !0, UM(VD)) Ku = !1;
        else try {
          const OO = "__support__";
          Uu._set(OO, "xyz"), '"xyz"' !== Uu._get(OO) && (Ku = !1), Uu._remove(OO)
        } catch (TO) {
          Ku = !1
        }
        return Ku
      },
      _error(OO) {
        lI.error("sessionStorage error: ", OO)
      },
      _get(OO) {
        try {
          return null == VD ? void 0 : VD.sessionStorage.getItem(OO)
        } catch (OO) {
          Uu._error(OO)
        }
        return null
      },
      _parse(OO) {
        try {
          return JSON.parse(Uu._get(OO)) || null
        } catch (OO) {}
        return null
      },
      _set(OO, DO) {
        try {
          return null == VD || VD.sessionStorage.setItem(OO, JSON.stringify(DO)), !0
        } catch (OO) {
          Uu._error(OO)
        }
        return !1
      },
      _remove(OO) {
        try {
          null == VD || VD.sessionStorage.removeItem(OO)
        } catch (OO) {
          Uu._error(OO)
        }
      }
    };
    var su = class {
      constructor(OO) {
        this._instance = OO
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
      optInOut(OO) {
        this.HSO._set(this._storageKey, OO ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.HSO._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: OO,
          opt_out_capturing_cookie_prefix: DO,
          consent_persistence_name: MO
        } = this._instance.config;
        return MO || (DO ? DO + OO : "__ph_opt_in_out_" + OO)
      }
      get _storedConsent() {
        const OO = this.HSO._get(this._storageKey);
        return rM(OO) ? 1 : gM(cM, OO) ? 0 : -1
      }
      get HSO() {
        const OO = this._config.opt_out_capturing_persistence_type,
          DO = "localStorage" === OO ? au : uu,
          MO = DO._is_supported() ? DO : Zu;
        if (!this._persistentStore || this._persistentStore !== MO) {
          this._persistentStore = MO;
          const DO = "localStorage" === OO ? uu : au;
          DO._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(rM(DO._get(this._storageKey))), DO._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == GD ? void 0 : GD.doNotTrack, null == GD ? void 0 : GD.msDoNotTrack, uM.doNotTrack, null == GD ? void 0 : GD.globalPrivacyControl].some((OO => rM(OO)))
      }
    };

    function Au(OO, DO) {
      var MO;
      const TO = null == OO || null === (MO = OO.config) || void 0 === MO ? void 0 : MO.get_current_url;
      if (!CM(TO)) return DO;
      try {
        const OO = TO(DO);
        return sM(OO) && OO ? OO : DO
      } catch (OO) {
        return lI.error("Error in get_current_url, falling back to window.location.href", OO), DO
      }
    }

    function Ru(OO) {
      var DO;
      return OO instanceof Element && ("__POSTHOG_TOOLBAR__" === OO.id || !!(null === (DO = OO.closest) || void 0 === DO ? void 0 : DO.call(OO, ".toolbar-global-fade-container")))
    }

    function ju(OO) {
      return !!OO && 1 === OO.nodeType
    }

    function eu(OO, DO) {
      return !!OO && !!OO.tagName && OO.tagName.toLowerCase() === DO.toLowerCase()
    }

    function yu(OO) {
      return !!OO && 3 === OO.nodeType
    }

    function iu(OO) {
      return !!OO && 11 === OO.nodeType && ju(OO.host)
    }

    function Yu(OO) {
      return OO ? zM(OO).split(/\s+/) : []
    }

    function Wu(OO, DO) {
      const MO = function(OO) {
        var DO;
        const MO = null == VD || null === (DO = VD.location) || void 0 === DO ? void 0 : DO.href;
        return UM(MO) ? void 0 : Au(OO, MO)
      }(DO);
      return !!(MO && OO && OO.some((OO => MO.match(OO))))
    }

    function fu(OO) {
      let DO = "";
      switch (typeof OO.className) {
        case "string":
          DO = OO.className;
          break;
        case "object":
          DO = (OO.className && "baseVal" in OO.className ? OO.className.baseVal : null) || OO.getAttribute("class") || "";
          break;
        default:
          DO = ""
      }
      return Yu(DO)
    }

    function Nu(OO) {
      return jM(OO) ? null : zM(OO).split(/(\s+)/).filter((OO => gk(OO))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function lu(OO) {
      let DO = "";
      return Tk(OO) && !Sk(OO) && OO.childNodes && OO.childNodes.length && hI(OO.childNodes, (function(OO) {
        var MO;
        yu(OO) && OO.textContent && (DO += null !== (MO = Nu(OO.textContent)) && void 0 !== MO ? MO : "")
      })), zM(DO)
    }

    function du(OO) {
      var DO;
      return UM(OO.target) ? OO.srcElement || null : (null === (DO = OO.target) || void 0 === DO ? void 0 : DO.shadowRoot) ? OO.composedPath()[0] || null : OO.target || null
    }
    const qu = ["a", "button", "form", "input", "select", "textarea", "label"];

    function hu(OO, DO) {
      const MO = OO.matches || OO.matchesSelector || OO.msMatchesSelector || OO.mozMatchesSelector || OO.webkitMatchesSelector || OO.oMatchesSelector;
      try {
        return !!MO && MO.call(OO, DO)
      } catch (OO) {
        return !1
      }
    }

    function ru(OO, DO) {
      if (UM(DO)) return !0;
      for (const MO of OO)
        if (DO.some((OO => hu(MO, OO)))) return !0;
      return !1
    }

    function cu(OO) {
      const DO = OO.parentNode;
      return !(!DO || !ju(DO)) && DO
    }
    const Ju = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Bu = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      mu = [...Bu, "+", "-", "\u2212", "\u2013"],
      Fu = mu.length + 10,
      tu = ["button", "a", "input", "select", "textarea", "label"],
      ou = ["button", "link", "tab", "menuitem", "option"],
      vu = (OO, DO) => /[a-z0-9]/i.test(DO) ? gM(mu, DO) ? new RegExp(`\\b${DO}\\b`).test(OO) : OO.includes(DO) : OO === DO,
      Vu = OO => gM(tu, OO.tagName.toLowerCase()) || gM(ou, (OO.getAttribute("role") || "").toLowerCase());

    function bu(OO) {
      let DO = "",
        MO = "";
      const TO = OO => {
        ju(OO) && Tk(OO) && !Sk(OO) && (DO += ` ${lu(OO)}`, MO = MO || OO.getAttribute("aria-label") || "", hI(OO.childNodes, TO))
      };
      TO(OO), DO = zM(DO.replace(/\s+/g, " "));
      const SO = (gk(DO) ? DO : "").toLowerCase(),
        HO = OO.getAttribute("aria-label") || (SO ? "" : MO);
      return {
        safeText: SO,
        ariaLabel: zM(HO).toLowerCase()
      }
    }
    const Gu = [".ph-no-rageclick", ".ph-no-capture"],
      nu = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Ok(OO, DO) {
      if (!VD || Dk(OO)) return !1;
      let MO, TO, SO;
      var HO, IO;
      if (iM(DO) ? (MO = !!DO && Gu, TO = void 0, SO = !1) : (MO = null !== (HO = null == DO ? void 0 : DO.css_selector_ignorelist) && void 0 !== HO ? HO : Gu, TO = null == DO ? void 0 : DO.content_ignorelist, SO = null !== (IO = null == DO ? void 0 : DO.ignore_text_selection) && void 0 !== IO && IO), !1 === MO) return !1;
      if (SO && function(OO) {
          return !(!OO || !ju(OO)) && (!!eu(OO, "textarea") || (eu(OO, "input") ? gM(nu, (OO.getAttribute("type") || "").toLowerCase()) : function(OO) {
            var DO;
            if (OO.isContentEditable) return !0;
            const MO = null === (DO = OO.getAttribute) || void 0 === DO ? void 0 : DO.call(OO, "contenteditable");
            return "true" === MO || "" === MO
          }(OO)))
        }(OO)) return !1;
      const {
        targetElementList: uO
      } = Mk(OO, !1);
      return !(TO && function(OO, DO) {
        let MO, {
          safeText: TO,
          ariaLabel: SO
        } = DO;
        if (!0 === OO) MO = Bu;
        else {
          if (!wM(OO)) return !1;
          if (OO.length > Fu) return lI.error(`[PostHog] content_ignorelist array cannot exceed ${Fu} items. Use css_selector_ignorelist for more complex matching.`), !1;
          MO = OO.map((OO => OO.toLowerCase()))
        }
        return MO.some((OO => vu(TO, OO) || vu(SO, OO)))
      }(TO, function(OO, DO) {
        for (const MO of DO)
          if (Vu(MO)) return bu(MO);
        for (const MO of DO) {
          try {
            if ("pointer" !== (null == VD ? void 0 : VD.getComputedStyle(MO).getPropertyValue("cursor"))) break
          } catch (OO) {
            break
          }
          const DO = bu(MO);
          if (DO.safeText || DO.ariaLabel) return DO
        }
        return bu(OO)
      }(OO, uO)) || ru(uO, MO))
    }
    const Dk = OO => !OO || eu(OO, "html") || !ju(OO),
      Mk = (OO, DO) => {
        if (!VD || Dk(OO)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let MO = !1;
        const TO = [OO];
        let SO = OO;
        for (; SO.parentNode && !eu(SO, "body");) {
          if (iu(SO.parentNode)) {
            TO.push(SO.parentNode.host), SO = SO.parentNode.host;
            continue
          }
          const HO = cu(SO);
          if (!HO) break;
          if (DO || qu.indexOf(HO.tagName.toLowerCase()) > -1) MO = !0;
          else try {
            const OO = VD.getComputedStyle(HO);
            OO && "pointer" === OO.getPropertyValue("cursor") && (MO = !0)
          } catch (OO) {}
          TO.push(HO), SO = HO
        }
        return {
          parentIsUsefulElement: MO,
          targetElementList: TO
        }
      };

    function Tk(OO) {
      const DO = new Set;
      let MO = 0;
      for (let HO = OO; HO.parentNode && !eu(HO, "body"); HO = HO.parentNode) {
        if (MO++ >= 1e3 || DO.has(HO)) return !1;
        DO.add(HO);
        const OO = fu(HO);
        if (gM(OO, "ph-sensitive") || gM(OO, "ph-no-capture")) return !1
      }
      if (gM(fu(OO), "ph-include")) return !0;
      const TO = OO.type || "";
      if (sM(TO)) switch (TO.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const SO = OO.name || OO.id || "";
      return !sM(SO) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(SO.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Sk(OO) {
      return !!(eu(OO, "input") && !["button", "checkbox", "submit", "reset"].includes(OO.type) || eu(OO, "select") || eu(OO, "textarea") || "true" === OO.getAttribute("contenteditable"))
    }
    const Hk = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Ik = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      uk = [16, 15, 14, 13],
      kk = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ak = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Qk = /[0-9A-Za-z_]/;

    function Lk(OO) {
      let DO = 0,
        MO = !1;
      for (let TO = OO.length - 1; TO >= 0; TO--) {
        let SO = OO.charCodeAt(TO) - 48;
        MO && (SO *= 2, SO > 9 && (SO -= 9)), DO += SO, MO = !MO
      }
      return DO % 10 == 0
    }

    function gk(OO) {
      let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (jM(OO)) return !1;
      if (sM(OO)) {
        if (OO = zM(OO), DO ? Hk.test((OO || "").replace(/[- ]/g, "")) : function(OO) {
            let DO;
            for (Ik.lastIndex = 0; DO = Ik.exec(OO);) {
              const OO = DO[2];
              if (!OO) continue;
              const MO = OO.replace(/[- ]/g, "");
              for (let DO = 0; MO.length > DO; DO++)
                for (const OO of uk) {
                  const TO = DO + OO;
                  if (MO.length >= TO) {
                    const OO = MO.slice(DO, TO);
                    if (Hk.test(OO) && Lk(OO)) return !0
                  }
                }
            }
            return !1
          }(OO)) return !1;
        if (DO ? kk.test(OO) : function(OO) {
            let DO;
            for (ak.lastIndex = 0; DO = ak.exec(OO);) {
              const OO = DO[1],
                MO = DO[3];
              if (!(OO && MO && Qk.test(OO) && Qk.test(MO))) return !0
            }
            return !1
          }(OO)) return !1
      }
      return !0
    }

    function zk(OO) {
      let DO = lu(OO);
      return DO = `${DO} ${Ek(OO)}`.trim(), gk(DO) ? DO : ""
    }

    function Ek(OO) {
      let DO = "";
      return OO && OO.childNodes && OO.childNodes.length && hI(OO.childNodes, (function(OO) {
        var MO;
        if (OO && "span" === (null === (MO = OO.tagName) || void 0 === MO ? void 0 : MO.toLowerCase())) try {
          const MO = lu(OO);
          DO = `${DO} ${MO}`.trim(), OO.childNodes && OO.childNodes.length && (DO = `${DO} ${Ek(OO)}`.trim())
        } catch (OO) {
          lI.error("[AutoCapture]", OO)
        }
      })), DO
    }

    function Pk(OO) {
      return OO.replace(/"|\\"/g, '\\"')
    }

    function xk(OO) {
      const DO = OO.attr__class;
      if (DO) return wM(DO) ? DO : Yu(DO)
    }
    const Xk = dI("[Dead Clicks]"),
      pk = () => !0,
      wk = OO => {
        var DO;
        const MO = !!(null === (DO = OO.instance.persistence) || void 0 === DO ? void 0 : DO.get_property(rO)),
          TO = OO.instance.config.capture_dead_clicks;
        return iM(TO) ? TO : !!ZM(TO) || MO
      };
    var Ck = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(OO, DO, MO) {
        this.instance = OO, this.isEnabled = DO, this.onCapture = MO, this.startIfEnabledOrStop()
      }
      onRemoteConfig(OO) {
        if (!OO.ok) return;
        const DO = OO.config;
        "captureDeadClicks" in DO && (this.instance.persistence && this.instance.persistence.register({
          [rO]: DO.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(OO) {
        var DO, MO, TO;
        (null === (DO = uM.__PosthogExtensions__) || void 0 === DO ? void 0 : DO.initDeadClicksAutocapture) ? OO(): null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (TO = MO.loadExternalDependency) || void 0 === TO || TO.call(MO, this.instance, "dead-clicks-autocapture", (DO => {
          DO ? Xk.error("failed to load script", DO) : OO()
        }))
      }
      _start() {
        var OO;
        if (nD) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (OO = uM.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.initDeadClicksAutocapture)) {
            const OO = ZM(this.instance.config.capture_dead_clicks) ? pS({}, this.instance.config.capture_dead_clicks) : {};
            OO.__onCapture = this.onCapture, this.onCapture && (OO.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = uM.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, OO), this._lazyLoadedDeadClicksAutocapture.start(nD), Xk.info("starting...")
          }
        } else Xk.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Xk.info("stopping..."))
      }
    };
    const Zk = dI("[SegmentIntegration]");

    function Kk(OO, DO) {
      let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const TO = OO.config.segment;
      if (!TO) return DO();
      const {
        analytics: SO,
        filterProperties: HO
      } = (OO => CM(OO.register))(IO = TO) ? {
        analytics: IO
      } : IO;
      var IO;
      ! function(OO, DO, MO, TO) {
        const SO = DO => {
            const SO = () => DO.anonymousId() || Mu();
            OO.config.get_device_id = SO, TO && DO.id() && (OO.register({
              distinct_id: DO.id(),
              $device_id: SO()
            }), OO.persistence.set_property(pD, JD)), MO(TO ? void 0 : DO.anonymousId() || void 0)
          },
          HO = DO.user();
        "then" in HO && CM(HO.then) ? HO.then(SO) : SO(HO)
      }(OO, SO, (MO => {
        SO.register(function(OO, DO) {
          let {
            filterProperties: MO
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Zk.warn("This browser does not have Promise support, and can not use the segment integration");
          const TO = (TO, SO) => {
            if (!SO) return TO;
            const HO = !!DO && TO.event.anonymousId === DO && !TO.event.userId;
            HO || TO.event.userId || TO.event.anonymousId === OO.get_distinct_id() || (Zk.info("No userId set, resetting PostHog"), OO.reset()), HO || (DO = void 0), TO.event.userId && TO.event.userId !== OO.get_distinct_id() && (Zk.info("UserId set, identifying with PostHog"), OO.identify(TO.event.userId));
            let IO = OO.calculateEventProperties(SO, TO.event.properties);
            if (!jM(MO)) {
              const OO = TO.event.properties || {},
                DO = {};
              for (const MO of Object.keys(IO)) XM.call(OO, MO) || (DO[MO] = IO[MO]);
              const SO = ((OO, DO) => {
                const MO = wM(OO) ? OO : [OO];
                let TO = pS({}, DO);
                for (const SO of MO) try {
                  if (TO = SO(TO), jM(TO)) return null
                } catch (OO) {
                  return Zk.error("Error in Segment filterProperties:", OO), null
                }
                return TO
              })(MO, DO);
              if (jM(SO)) return TO;
              IO = SO
            }
            return TO.event.properties = Object.assign({}, IO, TO.event.properties), TO
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: OO => TO(OO, OO.event.event),
            page: OO => TO(OO, FD),
            identify: OO => TO(OO, oD),
            screen: OO => TO(OO, "$screen")
          }
        }(OO, MO, {
          filterProperties: HO
        })).then((() => {
          DO()
        }), (OO => {
          Zk.error("Failed to register the Segment integration", OO), DO()
        }))
      }), MO)
    }
    const Uk = "posthog-js";

    function sk(OO) {
      let {
        organization: DO,
        projectId: MO,
        prefix: TO,
        severityAllowList: SO = ["error"],
        sendExceptionsToPostHog: HO = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return IO => {
        var uO, kO, aO, QO, LO;
        if ("*" !== SO && !SO.includes(IO.level) || !OO.__loaded) return IO;
        IO.tags || (IO.tags = {});
        const gO = OO.requestRouter.endpointFor("ui", `/project/${OO.config.token}/person/${OO.get_distinct_id()}`);
        IO.tags["PostHog Person URL"] = gO, OO.sessionRecordingStarted() && (IO.tags["PostHog Recording URL"] = OO.get_session_replay_url({
          withTimestamp: !0
        }));
        const zO = (null === (uO = IO.exception) || void 0 === uO ? void 0 : uO.values) || [],
          EO = zO.map((OO => pS(pS({}, OO), {}, {
            stacktrace: OO.stacktrace ? pS(pS({}, OO.stacktrace), {}, {
              type: "raw",
              frames: (OO.stacktrace.frames || []).map((OO => pS(pS({}, OO), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          PO = {
            $exception_message: (null === (kO = zO[0]) || void 0 === kO ? void 0 : kO.value) || IO.message,
            $exception_type: null === (aO = zO[0]) || void 0 === aO ? void 0 : aO.type,
            $exception_level: IO.level,
            $exception_list: EO,
            $sentry_event_id: IO.event_id,
            $sentry_exception: IO.exception,
            $sentry_exception_message: (null === (QO = zO[0]) || void 0 === QO ? void 0 : QO.value) || IO.message,
            $sentry_exception_type: null === (LO = zO[0]) || void 0 === LO ? void 0 : LO.type,
            $sentry_tags: IO.tags
          };
        var xO;
        return DO && MO && (PO.$sentry_url = (TO || "https://sentry.io/organizations/") + DO + "/issues/?project=" + MO + "&query=" + IO.event_id), HO && (null === (xO = OO.exceptions) || void 0 === xO || xO.sendExceptionEvent(PO)), IO
      }
    }
    var Ak = class {
        constructor(OO, DO, MO, TO, SO, HO) {
          this.name = Uk, this.setupOnce = function(IO) {
            IO(sk(OO, {
              organization: DO,
              projectId: MO,
              prefix: TO,
              severityAllowList: SO,
              sendExceptionsToPostHog: null == HO || HO
            }))
          }
        }
      },
      Rk = class {
        constructor(OO) {
          this._onSessionIdChange = (OO, DO, MO) => {
            MO && (MO.noSessionId || MO.activityTimeout || MO.sessionPastMaximumLength || MO.crossTabAdoption) && (lI.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: OO,
              changeReason: MO
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = OO, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var OO;
          this._unsubscribeSessionId = null === (OO = this._instance.sessionManager) || void 0 === OO ? void 0 : OO.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var OO;
          null === (OO = this._unsubscribeSessionId) || void 0 === OO || OO.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(OO, DO) {
          var MO;
          const TO = this._previousPageViewProperties(OO, DO);
          return this._currentPageview = {
            pathname: null !== (MO = null == VD ? void 0 : VD.location.pathname) && void 0 !== MO ? MO : "",
            pageViewId: DO,
            timestamp: OO
          }, this._instance.scrollManager.resetContext(), TO
        }
        doPageLeave(OO) {
          var DO;
          return this._previousPageViewProperties(OO, null === (DO = this._currentPageview) || void 0 === DO ? void 0 : DO.pageViewId)
        }
        doEvent() {
          var OO;
          return {
            $pageview_id: null === (OO = this._currentPageview) || void 0 === OO ? void 0 : OO.pageViewId
          }
        }
        _previousPageViewProperties(OO, DO) {
          const MO = this._currentPageview;
          if (!MO) return {
            $pageview_id: DO
          };
          let TO = {
            $pageview_id: DO,
            $prev_pageview_id: MO.pageViewId
          };
          const SO = this._instance.scrollManager.getContext();
          if (SO && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: OO,
              lastScrollY: DO,
              maxScrollY: MO,
              maxContentHeight: HO,
              lastContentY: IO,
              maxContentY: uO
            } = SO;
            if (!(UM(OO) || UM(DO) || UM(MO) || UM(HO) || UM(IO) || UM(uO))) {
              OO = Math.ceil(OO), DO = Math.ceil(DO), MO = Math.ceil(MO), HO = Math.ceil(HO), IO = Math.ceil(IO), uO = Math.ceil(uO);
              const SO = OO > 1 ? oM(DO / OO, 0, 1, lI) : 1,
                kO = OO > 1 ? oM(MO / OO, 0, 1, lI) : 1,
                aO = HO > 1 ? oM(IO / HO, 0, 1, lI) : 1,
                QO = HO > 1 ? oM(uO / HO, 0, 1, lI) : 1;
              TO = rI(TO, {
                $prev_pageview_last_scroll: DO,
                $prev_pageview_last_scroll_percentage: SO,
                $prev_pageview_max_scroll: MO,
                $prev_pageview_max_scroll_percentage: kO,
                $prev_pageview_last_content: IO,
                $prev_pageview_last_content_percentage: aO,
                $prev_pageview_max_content: uO,
                $prev_pageview_max_content_percentage: QO
              })
            }
          }
          return MO.pathname && (TO.$prev_pageview_pathname = MO.pathname), MO.timestamp && (TO.$prev_pageview_duration = (OO.getTime() - MO.timestamp.getTime()) / 1e3), TO
        }
      };
    const jk = ["flags", "surveys"],
      ek = {
        [KO]: {
          exposure: "hidden"
        },
        [RO]: {
          exposure: "hidden"
        },
        [jO]: {
          exposure: "hidden"
        },
        [WO]: {
          exposure: "hidden"
        },
        [yO]: {
          exposure: "hidden"
        },
        [YO]: {
          exposure: "hidden"
        },
        [fO]: {
          exposure: "event"
        },
        [NO]: {
          exposure: "hidden"
        },
        [JO]: {
          exposure: "hidden"
        },
        [lO]: {
          exposure: "event"
        },
        [dO]: {
          exposure: "hidden"
        },
        [qO]: {
          exposure: "event"
        },
        [hO]: {
          exposure: "event"
        },
        [rO]: {
          exposure: "event"
        },
        [cO]: {
          exposure: "hidden"
        },
        [BO]: {
          exposure: "event"
        },
        [mO]: {
          exposure: "hidden"
        },
        [FO]: {
          exposure: "hidden"
        },
        [GO]: {
          exposure: "hidden"
        },
        [nO]: {
          exposure: "event"
        },
        [tO]: {
          exposure: "event",
          shouldSkipFromEventProperties: OO => RM(OO)
        },
        [OD]: {
          exposure: "event"
        },
        [DD]: {
          exposure: "event"
        },
        [MD]: {
          exposure: "event"
        },
        [TD]: {
          exposure: "event"
        },
        [SD]: {
          exposure: "hidden"
        },
        [zO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [uO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [IO]: {
          exposure: "hidden"
        },
        [kO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [pO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [LO]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [gO]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [wO]: {
          exposure: "hidden"
        },
        [CO]: {
          exposure: "hidden"
        },
        [PO]: {
          exposure: "hidden"
        },
        [EO]: {
          exposure: "hidden"
        },
        [ID]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [uD]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [kD]: {
          exposure: "event"
        },
        [aD]: {
          exposure: "hidden"
        },
        [QD]: {
          exposure: "hidden"
        },
        [LD]: {
          exposure: "hidden"
        },
        [gD]: {
          exposure: "hidden"
        },
        [zD]: {
          exposure: "hidden"
        },
        [ED]: {
          exposure: "event"
        },
        [PD]: {
          exposure: "event"
        },
        [xD]: {
          exposure: "event"
        },
        [XD]: {
          exposure: "event"
        },
        [xO]: {
          exposure: "hidden"
        },
        [XO]: {
          exposure: "hidden"
        },
        [HD]: {
          exposure: "event"
        },
        [aO]: {
          exposure: "hidden"
        },
        [QO]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [pD]: {
          exposure: "hidden"
        },
        [wD]: {
          exposure: "hidden"
        },
        [CD]: {
          exposure: "hidden"
        },
        [ZD]: {
          exposure: "hidden"
        },
        [KD]: {
          exposure: "hidden"
        },
        [UD]: {
          exposure: "hidden"
        },
        [sD]: {
          exposure: "hidden"
        },
        [oO]: {
          exposure: "event"
        },
        [vO]: {
          exposure: "event"
        },
        [VO]: {
          exposure: "event"
        },
        [bO]: {
          exposure: "event"
        },
        [jD]: {
          exposure: "event"
        },
        [eD]: {
          exposure: "event"
        },
        [yD]: {
          exposure: "hidden"
        },
        [iD]: {
          exposure: "hidden"
        },
        [YD]: {
          exposure: "hidden"
        },
        [WD]: {
          exposure: "hidden"
        },
        [fD]: {
          exposure: "hidden"
        },
        [ND]: {
          exposure: "hidden"
        },
        [lD]: {
          exposure: "hidden"
        },
        [dD]: {
          exposure: "hidden"
        },
        [qD]: {
          exposure: "hidden"
        },
        [hD]: {
          exposure: "event"
        }
      },
      yk = [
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
      ik = OO => {
        const DO = ek[OO];
        if (DO) return DO;
        for (const [MO, TO] of yk)
          if (0 === OO.indexOf(MO)) return TO
      };

    function Yk() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (TO) {
        return
      }
    }
    const Wk = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (TO) {
          return !1
        }
      },
      fk = (OO, DO) => OO >= DO && Wk(),
      Nk = (OO, DO, MO, TO) => {
        if (0 === OO) {
          if (Wk()) {
            const OO = DO + 1;
            return OO === MO && TO(), OO
          }
          return DO
        }
        return 0
      },
      lk = (OO, DO) => {
        try {
          let MO;
          return JSON.stringify(OO, ((OO, DO) => {
            var TO;
            return lM(DO) ? (null !== (TO = MO) && void 0 !== TO || (MO = new WeakMap), MO.has(DO) || MO.set(DO, mI(DO)), MO.get(DO)) : "bigint" == typeof DO ? DO.toString() : DO
          }), DO)
        } catch (DO) {
          return PM(OO)
        }
      },
      dk = OO => {
        const DO = null == nD ? void 0 : nD.createElement("a");
        return UM(DO) ? null : (DO.href = OO, DO)
      },
      qk = function(OO, DO) {
        const MO = ((OO.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let TO;
        for (let SO = 0; MO.length > SO; SO++) {
          const OO = MO[SO].split("=");
          if (OO[0] === DO) {
            TO = OO;
            break
          }
        }
        if (!wM(TO) || 2 > TO.length) return "";
        {
          let OO = TO[1];
          try {
            OO = decodeURIComponent(OO)
          } catch (DO) {
            lI.error("Skipping decoding for malformed query param: " + OO)
          }
          return OO.replace(/\+/g, " ")
        }
      },
      hk = function(OO, DO, MO) {
        if (!OO || !DO || !DO.length) return OO;
        const TO = OO.split("#"),
          SO = TO[1],
          HO = (TO[0] || "").split("?"),
          IO = HO[1],
          uO = HO[0],
          kO = (IO || "").split("&"),
          aO = [];
        for (let LO = 0; kO.length > LO; LO++) {
          const OO = kO[LO].split("=");
          wM(OO) && (DO.includes(OO[0]) ? aO.push(OO[0] + "=" + MO) : aO.push(kO[LO]))
        }
        let QO = uO;
        return null != IO && (QO += "?" + aO.join("&")), null != SO && (QO += "#" + SO), QO
      },
      rk = function(OO, DO) {
        const MO = OO.match(new RegExp(DO + "=([^&]*)"));
        return MO ? MO[1] : null
      },
      ck = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Jk = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...ck],
      Bk = "<masked>",
      mk = ["li_fat_id"];

    function Fk(OO, DO, MO) {
      if (!nD) return {};
      const TO = DO ? [...ck, ...MO || []] : [],
        SO = tk(hk(nD.URL, TO, Bk), OO),
        HO = function() {
          const OO = {};
          return hI(mk, (function(DO) {
            const MO = VI(DO);
            OO[DO] = MO || null
          })), OO
        }();
      return rI(HO, SO)
    }

    function tk(OO, DO) {
      const MO = Jk.concat(DO || []),
        TO = {};
      return hI(MO, (function(DO) {
        const MO = qk(OO, DO);
        TO[DO] = MO || null
      })), TO
    }

    function vk(OO) {
      const DO = function(OO) {
          return OO ? 0 === OO.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === OO.search("https?://(.*)bing.com") ? "bing" : 0 === OO.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === OO.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(OO),
        MO = "yahoo" != DO ? "q" : "p",
        TO = {};
      if (!RM(DO)) {
        TO.$search_engine = DO;
        const OO = nD ? qk(nD.referrer, MO) : "";
        OO.length && (TO.ph_keyword = OO)
      }
      return TO
    }

    function Vk() {
      return navigator.language || navigator.userLanguage
    }

    function bk() {
      const OO = Vk();
      return "string" == typeof OO ? OO.split("-")[0] : void 0
    }
    const Gk = "$direct";

    function nk() {
      return (null == nD ? void 0 : nD.referrer) || Gk
    }

    function Oa(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const TO = OO ? [...ck, ...DO || []] : [],
        SO = MO ? QS(null == OM ? void 0 : OM.href) : null == OM ? void 0 : OM.href,
        HO = null == SO ? void 0 : SO.substring(0, 1e3);
      return {
        r: nk().substring(0, 1e3),
        u: HO ? hk(HO, TO, Bk) : void 0
      }
    }

    function Da(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var MO;
      const {
        r: TO,
        u: SO
      } = OO, HO = DO ? QS(SO) : SO, IO = {
        $referrer: TO,
        $referring_domain: null == TO ? void 0 : TO == Gk ? Gk : null === (MO = dk(TO)) || void 0 === MO ? void 0 : MO.host
      };
      if (HO) {
        IO.$current_url = HO;
        const OO = dk(HO);
        IO.$host = null == OO ? void 0 : OO.host, IO.$pathname = null == OO ? void 0 : OO.pathname;
        const DO = tk(HO);
        rI(IO, DO)
      }
      if (TO) {
        const OO = vk(TO);
        rI(IO, OO)
      }
      return IO
    }

    function Ma() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (TO) {
        return
      }
    }
    const Ta = {
        flags: QO,
        surveys: uD
      },
      Sa = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Ha = OO => `${OO}_cookie_identity_change_pending`,
      Ia = OO => {
        let DO = "",
          MO = 0;
        for (const TO of OO) {
          const OO = encodeURIComponent(JSON.stringify(TO).slice(1, -1)).length;
          if (MO + OO > 1e3) break;
          DO += TO, MO += OO
        }
        return DO
      },
      ua = "main",
      ka = [zO, uO, kO, pO, LO, QO, gO, PO],
      aa = OO => -1 !== ka.indexOf(OO),
      Qa = [yO, YO],
      La = OO => -1 !== Qa.indexOf(OO),
      ga = (OO, DO) => {
        try {
          return JSON.stringify(OO) === JSON.stringify(DO)
        } catch (HO) {
          return OO === DO
        }
      },
      za = OO => {
        if (!OO) return {};
        const DO = JSON.parse(OO);
        return ZM(DO) ? DO : {}
      },
      Ea = (OO, DO) => {
        hI(OO, ((MO, TO) => {
          const SO = ik(TO);
          SO && "event" !== SO.exposure || {}.hasOwnProperty.call(DO, TO) || delete OO[TO]
        }))
      };
    var Pa = class {
      constructor(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !OO.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = OO, this._ownsSplitStorage = MO, this.props = {}, this._campaign_params_url = void 0, this._name = (OO => {
            let DO = "";
            return OO.token && (DO = OO.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), OO.persistence_name ? "ph_" + OO.persistence_name : "ph_" + DO + "_posthog"
          })(OO), this._disabled = OO.disable_persistence || !!DO, this.HSO = this._buildStorage(OO), this._splitStorage = this._resolveSplitStorage(OO), this.load(TO), this._markLoadedCrossTabFeatureFlagChangesPending(), OO.debug && lI.info("Persistence loaded", OO.persistence, pS({}, this.props)), this.update_config(OO, OO, DO), this.save(), VD) {
          const OO = () => this.flush();
          oI(VD, "beforeunload", OO, {
            capture: !1
          }), oI(VD, "pagehide", OO, {
            capture: !1
          }), this._onStorage = OO => {
            if (this._splitStorageEligible && (!OO.storageArea || OO.storageArea === (null == VD ? void 0 : VD.localStorage)) && OO.key)
              if (OO.key !== this._name) {
                if (this._splitStorage) {
                  const DO = jk.find((DO => OO.key === this._groupEntryName(DO)));
                  DO && this._syncCrossTabFeatureFlagProperties(OO.key, DO)
                }
              } else this._syncCrossTabFeatureFlagProperties(OO.key, ua)
          }, oI(VD, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(OO) {
        Object.entries(OO).forEach((OO => {
          let [DO, MO] = OO;
          const TO = this._pendingCrossTabFeatureFlagChanges.get(DO);
          if (!aa(DO) || !0 === TO) return;
          if (!0 === MO) return void this._setCrossTabFeatureFlagChangesPending(DO, !0);
          const SO = new Set(TO || []);
          MO.forEach((OO => SO.add(OO))), SO.size && this._setCrossTabFeatureFlagChangesPending(DO, SO)
        }))
      }
      onCrossTabFeatureFlagChange(OO) {
        return this._crossTabFeatureFlagHandlers.add(OO), () => this._crossTabFeatureFlagHandlers.delete(OO)
      }
      destroy() {
        this._onStorage && VD && (VD.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(OO, DO) {
        let MO, TO, SO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (TO = au._get(OO), RM(TO)) {
            const OO = this._slotWriteState(DO);
            return OO.storageValue = null, DO !== ua && (OO.persisted = !1), !1
          }
          MO = za(TO)
        } catch (OO) {
          return !1
        }
        const HO = DO === ua ? MO : au._parse(this._name);
        if (HO && this._hasCrossTabFeatureFlagIdentityMismatch(HO)) return !1;
        const IO = this._mergeCrossTabFeatureFlagProperties(MO, DO, SO);
        return DO === ua && this._splitStorage && !ga(this._partitionProps().main, MO) || this._rememberCrossTabStorageFingerprint(MO, DO, !0, TO), IO
      }
      _hasCrossTabFeatureFlagIdentityMismatch(OO) {
        const DO = this.props[UO],
          MO = OO[UO];
        return !UM(DO) && !UM(MO) && DO !== MO
      }
      _rememberCrossTabStorageFingerprint(OO, DO, MO, TO) {
        const SO = this._slotWriteState(DO);
        SO.storageValue = TO, DO !== ua && (SO.persisted = MO);
        try {
          SO.fingerprint = this._entryFingerprint(OO, DO)
        } catch (OO) {
          SO.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(OO, DO, MO) {
        let TO = !1;
        return ka.forEach((MO => {
          var SO;
          const HO = null === (SO = ik(MO)) || void 0 === SO ? void 0 : SO.storageGroup;
          if (DO === ua && this._splitStorage && HO || DO !== ua && HO !== DO) return;
          const IO = MO in OO,
            uO = this._mergePendingCrossTabFeatureFlagChanges(MO, IO ? OO[MO] : void 0),
            kO = this._pendingCrossTabFeatureFlagChanges.has(MO) ? MO in this.props : IO;
          kO === MO in this.props && ga(uO, this.props[MO]) || (kO ? this._setProp(MO, uO, !1) : this._deleteProp(MO, !1), TO = !0)
        })), TO && MO && this._crossTabFeatureFlagHandlers.forEach((OO => OO())), TO
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const OO = au._get(this._name),
            DO = this._slotWriteState(ua);
          let MO, TO = !1,
            SO = !1;
          if (OO !== DO.storageValue)
            if (RM(OO)) DO.storageValue = null;
            else {
              if (MO = za(OO), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(MO), this._crossTabFeatureFlagIdentityMismatch) return !1;
              SO = this._mergeCrossTabFeatureFlagProperties(MO, ua, !1), !this._splitStorage || ga(this._partitionProps().main, MO) ? this._rememberCrossTabStorageFingerprint(MO, ua, !0, OO) : DO.storageValue = OO, TO = !0
            } return this._splitStorage && jk.forEach((OO => {
            const DO = au._get(this._groupEntryName(OO)),
              HO = this._slotWriteState(OO),
              IO = MO || {},
              uO = TO && ka.some((DO => {
                var MO;
                return (null === (MO = ik(DO)) || void 0 === MO ? void 0 : MO.storageGroup) === OO && DO in IO
              }));
            if (DO === HO.storageValue && !uO) return;
            if (RM(DO)) return HO.storageValue = null, HO.persisted = !1, void(uO && (SO = this._mergeCrossTabFeatureFlagProperties(IO, OO, !1) || SO));
            const kO = za(DO);
            SO = this._mergeCrossTabFeatureFlagProperties(kO, OO, !1) || SO, this._rememberCrossTabStorageFingerprint(kO, OO, !0, DO)
          })), SO
        } catch (TO) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(OO, DO) {
        this._pendingCrossTabFeatureFlagChanges.set(OO, DO);
        const MO = ik(OO);
        (null == MO ? void 0 : MO.volatile) || (this._slotWriteState((this._splitStorage ? null == MO ? void 0 : MO.storageGroup : void 0) || ua).fingerprint = void 0, this._markGroupDirty(OO))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ka.forEach((OO => this._pendingCrossTabFeatureFlagChanges.set(OO, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const OO = au._get(this._name),
            DO = za(OO);
          this._slotWriteState(ua).storageValue = OO, ka.forEach((OO => {
            var MO;
            const TO = this._splitStorage ? null === (MO = ik(OO)) || void 0 === MO ? void 0 : MO.storageGroup : void 0,
              SO = TO ? au._get(this._groupEntryName(TO)) : null;
            if (TO) {
              const OO = this._slotWriteState(TO);
              OO.storageValue = SO, OO.persisted = !RM(SO)
            }
            const HO = TO && !RM(SO) ? za(SO) : DO;
            OO in this.props ? this._markPendingCrossTabFeatureFlagChanges(OO, HO[OO], this.props[OO]) : OO in HO && this._setCrossTabFeatureFlagChangesPending(OO, !0)
          }))
        } catch (TO) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(OO, DO) {
        const MO = this._pendingCrossTabFeatureFlagChanges.get(OO);
        if (!MO) return DO;
        if (!0 === MO) return this.props[OO];
        if ("$active_feature_flags" === OO) {
          const TO = new Set(wM(DO) ? DO : []),
            SO = new Set(wM(this.props[OO]) ? this.props[OO] : []);
          return MO.forEach((OO => SO.has(OO) ? TO.add(OO) : TO.delete(OO))), Array.from(TO)
        }
        const TO = ZM(DO) ? pS({}, DO) : {},
          SO = ZM(this.props[OO]) ? this.props[OO] : {};
        return MO.forEach((OO => {
          OO in SO ? TO[OO] = SO[OO] : delete TO[OO]
        })), TO
      }
      _markPendingCrossTabFeatureFlagChanges(OO, DO, MO) {
        if (!aa(OO)) return;
        const TO = this._pendingCrossTabFeatureFlagChanges.get(OO);
        if (!0 === TO) return;
        let SO = DO;
        if (this._splitStorageEligible) try {
          var HO;
          const DO = this._splitStorage ? null === (HO = ik(OO)) || void 0 === HO ? void 0 : HO.storageGroup : void 0,
            MO = DO ? this._groupEntryName(DO) : this._name;
          SO = za(au._get(MO))[OO]
        } catch (OO) {}
        const IO = new Set(TO || []);
        if ("$active_feature_flags" === OO) {
          if (!UM(DO) && !wM(DO) || !UM(SO) && !wM(SO) || !wM(MO)) return void this._setCrossTabFeatureFlagChangesPending(OO, !0);
          const TO = new Set(DO || []),
            HO = new Set(SO || []),
            uO = new Set(MO);
          new Set([...TO, ...uO]).forEach((OO => {
            TO.has(OO) !== uO.has(OO) && IO.add(OO)
          })), IO.forEach((OO => {
            HO.has(OO) === uO.has(OO) && IO.delete(OO)
          }))
        } else {
          if (!ZM(MO)) return void(ga(SO, MO) ? this._pendingCrossTabFeatureFlagChanges.delete(OO) : this._setCrossTabFeatureFlagChangesPending(OO, !0));
          {
            if (!UM(DO) && !ZM(DO) || UM(DO) && KM(MO) && UM(SO)) return void this._setCrossTabFeatureFlagChangesPending(OO, !0);
            const TO = ZM(DO) ? DO : {},
              HO = ZM(SO) ? SO : {};
            new Set([...Object.keys(TO), ...Object.keys(MO)]).forEach((OO => {
              OO in TO == OO in MO && ga(TO[OO], MO[OO]) || IO.add(OO)
            })), IO.forEach((OO => {
              OO in HO == OO in MO && ga(HO[OO], MO[OO]) && IO.delete(OO)
            }))
          }
        }
        IO.size ? this._setCrossTabFeatureFlagChangesPending(OO, IO) : this._pendingCrossTabFeatureFlagChanges.delete(OO)
      }
      _saveDebounceMs() {
        var OO;
        const DO = null === (OO = this._config) || void 0 === OO ? void 0 : OO.persistence_save_debounce_ms;
        return eM(DO) && DO > 0 ? DO : 0
      }
      _rememberCurrentCookieProperties(OO) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (OO) try {
            const DO = Pu(OO, this._config.cookie_persisted_properties || []),
              MO = Xu(DO, this._config.cookie_persisted_properties || []),
              TO = JSON.stringify(DO) + "|" + JSON.stringify(MO),
              SO = uu._get(this._name) || void 0;
            SO && wu(this._name, SO) === TO && (this._lastSeenCookiePropertiesFingerprint = TO, this._lastSeenMainCookieValue = SO)
          } catch (OO) {} else try {
            const OO = uu._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = OO ? wu(this._name, OO) : void 0, this._lastSeenMainCookieValue = OO
          } catch (OO) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(OO) {
        let DO, MO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !MO || this._cookieSyncSuppressed || !OO.cookieWinsOnConflict || "localstorage+cookie" !== OO.persistence.toLowerCase()) return !1;
        try {
          DO = uu._get(this._name) || void 0
        } catch (OO) {}
        if (!DO || DO === this._lastSeenMainCookieValue) return !1;
        const TO = wu(this._name, DO);
        let SO;
        try {
          SO = Eu(JSON.parse(DO))
        } catch (OO) {
          return !1
        }
        if ((uu._get(this._name) || void 0) !== DO) return !1;
        this._lastSeenCookiePropertiesFingerprint = TO, this._lastSeenMainCookieValue = DO;
        const HO = pu(this._name, DO),
          IO = [...Lu, ...HO.properties],
          gO = {};
        if (Object.keys(SO).forEach((OO => {
            const DO = SO[OO];
            (UM(DO) || RM(DO) || "" === DO || "$user_state" === OO && "anonymous" !== DO && "identified" !== DO) && (gO[OO] = !0, delete SO[OO])
          })), KM(SO)) return !1;
        const XO = "distinct_id" in SO || "anonymous" === SO.$user_state || "identified" === SO.$user_state,
          wO = this.props,
          CO = wO[UO],
          ZO = wO[pD],
          KO = rI({}, wO);
        [...Lu, ...OO.cookie_persisted_properties || []].forEach((OO => {
          if (-1 !== IO.indexOf(OO) && !(OO in SO) && !gO[OO] && (XO || "distinct_id" !== OO && "$user_state" !== OO)) {
            const DO = KO[OO];
            (HO.isValid || -1 === Lu.indexOf(OO) || !1 !== DO && 0 !== DO) && delete KO[OO]
          }
        })), this.props = rI(KO, SO), ka.forEach((OO => {
          const DO = OO in this.props;
          OO in wO === DO && ga(wO[OO], this.props[OO]) || (DO ? this._markPendingCrossTabFeatureFlagChanges(OO, wO[OO], this.props[OO]) : this._setCrossTabFeatureFlagChangesPending(OO, !0))
        })), !XO || "$user_state" in SO || "$user_state" in this.props || this._setProp(pD, cD);
        const sO = this.props[UO],
          AO = this.props[pD];
        return !XO || sO === CO && AO === ZO || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Uu._set(Ha(this._name), !0), this._deleteProp(PO), this._deleteProp(uO), this._deleteProp(zO), this._deleteProp(kO), this._deleteProp(pO), this._deleteProp(LO), this._deleteProp(QO), this._deleteProp(aO), this._deleteProp(xO), "anonymous" !== AO || "identified" !== ZO && "anonymous" !== SO.$user_state && (UM(CO) || sO === CO) || (Ea(this.props, SO), this._deleteProp(EO)), "identified" === AO ? this.props.$user_id = sO : delete this.props.$user_id, this._deleteProp(RO)), !0
      }
      consumeCookieIdentityChange() {
        const OO = Ha(this._name),
          DO = this._cookieIdentityChangePending || !!Uu._get(OO);
        return this._cookieIdentityChangePending = !1, DO && Uu._remove(OO), DO
      }
      _beginCookieSyncSuppression() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !OO || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (UM(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[ua], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          OO ? this._publishSuppressedCookieSnapshot() : UM(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(OO) {
        -1 === Sa.indexOf(OO.persistence.toLowerCase()) && (lI.critical("Unknown persistence type " + OO.persistence + "; falling back to localStorage+cookie"), OO.persistence = "localStorage+cookie");
        const DO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const TO = [...Lu, ...OO];
          return pS(pS({}, au), {}, {
            _parse(OO) {
              try {
                let HO, IO = {};
                try {
                  HO = uu._get(OO) || void 0, IO = HO ? Eu(JSON.parse(HO)) : {}
                } catch (OO) {}
                const uO = JSON.parse(au._get(OO) || "{}");
                let kO;
                if (DO) {
                  const DO = pu(OO, HO),
                    MO = [...Lu, ...DO.properties],
                    aO = {};
                  Object.keys(IO).forEach((OO => {
                    const DO = IO[OO];
                    RM(DO) || "" === DO || "$user_state" === OO && "anonymous" !== DO && "identified" !== DO || (aO[OO] = DO)
                  }));
                  const QO = "distinct_id" in aO || "anonymous" === aO.$user_state || "identified" === aO.$user_state;
                  if (Object.keys(aO).length > 0) {
                    var SO;
                    const OO = uO[UO],
                      HO = null !== (SO = uO.$user_state) && void 0 !== SO ? SO : cD;
                    TO.forEach((OO => {
                      if (-1 !== MO.indexOf(OO) && !(OO in IO) && (QO || "distinct_id" !== OO && "$user_state" !== OO)) {
                        const MO = uO[OO];
                        (DO.isValid || -1 === Lu.indexOf(OO) || !1 !== MO && 0 !== MO) && delete uO[OO]
                      }
                    })), !QO || "$user_state" in IO || "$user_state" in uO || (uO[pD] = cD), !QO || ("distinct_id" in aO ? aO[UO] : uO[UO]) === OO && ("$user_state" in aO ? aO[pD] : uO[pD]) === HO || (Qu.forEach((OO => delete uO[OO])), "identified" === aO.$user_state && "distinct_id" in aO ? uO.$user_id = aO[UO] : delete uO.$user_id, "identified" !== aO.$user_state && (delete uO[HD], delete uO[EO]), delete uO.__alias)
                  }
                  kO = rI(uO, aO)
                } else kO = rI(IO, uO);
                return MO() || au._set(OO, kO), kO
              } catch (OO) {}
              return null
            },
            _set(MO, TO, SO, HO, IO, uO) {
              const kO = au._set(MO, TO, void 0, void 0, uO);
              try {
                const aO = Pu(TO, OO);
                if (Object.keys(aO).length) {
                  if (DO) {
                    const DO = gu(MO),
                      QO = Xu(aO, OO);
                    if (uu._set(DO, QO, SO, HO, IO, uO), uu._get(DO) !== JSON.stringify(QO)) {
                      uu._remove(DO, HO);
                      const OO = Pu(TO);
                      return uu._set(MO, OO, SO, HO, IO, uO), kO
                    }
                  }
                  uu._set(MO, aO, SO, HO, IO, uO)
                }
              } catch (OO) {
                au._error(OO)
              }
              return kO
            },
            _remove(OO, DO) {
              try {
                null == VD || VD.localStorage.removeItem(OO), uu._remove(OO, DO), uu._remove(gu(OO), DO)
              } catch (OO) {
                au._error(OO)
              }
            }
          })
        }(OO.cookie_persisted_properties || [], OO.cookieWinsOnConflict, (() => !!this._disabled));
        let MO, TO = !1,
          SO = !1;
        const HO = OO.persistence.toLowerCase();
        return "localstorage" === HO && au._is_supported() ? (MO = au, SO = !0) : "localstorage+cookie" === HO && DO._is_supported() ? (MO = DO, SO = !0, TO = !0) : "sessionstorage" === HO && Uu._is_supported() ? MO = Uu : "memory" === HO ? MO = Zu : "cookie" === HO && uu._is_supported() ? (MO = uu, TO = !0) : DO._is_supported() ? (MO = DO, SO = !0, TO = !0) : uu._is_supported() ? (MO = uu, TO = !0) : MO = Zu, this._splitStorageEligible = SO, this._storesIdentityInCookie = TO, MO
      }
      _groupEntryName(OO) {
        return `${this._name}__${OO}`
      }
      _resolveSplitStorage(OO) {
        return this._splitStorageEligible && !!OO.split_storage
      }
      properties() {
        const OO = {};
        return hI(this.props, ((DO, MO) => {
          const TO = ik(MO);
          if (!TO || "event" === TO.exposure) {
            var SO;
            if (null == TO || null === (SO = TO.shouldSkipFromEventProperties) || void 0 === SO ? void 0 : SO.call(TO, DO)) return;
            OO[MO] = DO
          }
        })), OO
      }
      load() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !OO) return;
        const DO = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          MO = DO ? au._parse(this._name) : null;
        let TO = {};
        if (DO) try {
          TO = Eu(uu._parse(this._name)), hI(TO, ((OO, DO) => {
            (UM(OO) || RM(OO) || "" === OO) && delete TO[DO]
          }))
        } catch (OO) {}
        const SO = this.HSO._parse(this._name);
        if (SO && (this.props = rI({}, SO)), this._splitStorage && this._loadGroupEntries(), DO && SO) {
          var HO, IO;
          const OO = null == MO ? void 0 : MO[UO],
            DO = null !== (HO = null == MO ? void 0 : MO.$user_state) && void 0 !== HO ? HO : cD,
            uO = SO[UO],
            kO = null !== (IO = SO.$user_state) && void 0 !== IO ? IO : cD;
          if (uO !== OO || kO !== DO) {
            this._cookieIdentityChangePending = !0, this._disabled || Uu._set(Ha(this._name), !0);
            const MO = rI({}, this.props);
            Qu.forEach((OO => delete MO[OO])), "anonymous" !== kO || "identified" !== DO && "anonymous" !== TO.$user_state && (UM(OO) || uO === OO) || (Ea(MO, TO), delete MO[EO]), this.props = MO;
            const SO = new Set;
            Qu.forEach((OO => {
              var DO;
              const MO = null === (DO = ik(OO)) || void 0 === DO ? void 0 : DO.storageGroup;
              MO && SO.add(MO)
            })), SO.forEach((OO => {
              if (this._disabled) return;
              const DO = {};
              hI(this.props, ((MO, TO) => {
                var SO;
                (null === (SO = ik(TO)) || void 0 === SO ? void 0 : SO.storageGroup) === OO && (DO[TO] = MO)
              })), KM(DO) ? (au._remove(this._groupEntryName(OO)), this._slotState[OO] = {}) : au._set(this._groupEntryName(OO), DO) && (this._slotState[OO] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(DO, OO)
              })
            }))
          }
        }
        Uu._get(Ha(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const OO of jk) {
          const DO = au._parse(this._groupEntryName(OO));
          if (DO && !KM(DO)) {
            const MO = this._slotWriteState(OO);
            MO.persisted = !0, this._mainCarriesGroupKey(OO) || (MO.fingerprint = this._entryFingerprint(DO, OO)), this._groupEntryIsStale(OO, DO) || rI(this.props, DO)
          }
        }
      }
      _mainCarriesGroupKey(OO) {
        return Object.keys(this.props).some((DO => {
          var MO;
          return (null === (MO = ik(DO)) || void 0 === MO ? void 0 : MO.storageGroup) === OO
        }))
      }
      _groupEntryIsStale(OO, DO) {
        const MO = Ta[OO];
        if (!MO) return !1;
        const TO = DO[MO],
          SO = this.props[MO];
        return eM(TO) && eM(SO) && SO > TO
      }
      refreshKey(OO) {
        var DO;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(OO)) return;
        const MO = this._splitStorage ? null === (DO = ik(OO)) || void 0 === DO ? void 0 : DO.storageGroup : void 0,
          TO = MO ? au._parse(this._groupEntryName(MO)) : this.HSO._parse(this._name);
        if (TO && OO in TO) this._setProp(OO, TO[OO], !1);
        else {
          if (MO) {
            const DO = this.HSO._parse(this._name);
            if (DO && OO in DO) return void this._setProp(OO, DO[OO], !1)
          }
          this._deleteProp(OO, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const OO = this._saveDebounceMs();
        OO > 0 ? UM(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), OO)) : this._writeNow()
      }
      flush() {
        UM(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !OO) return;
        OO || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Qa.forEach((OO => this.refreshKey(OO))));
        const DO = !OO && !this._storageMigrationInProgress;
        DO || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const MO = !!DO && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lI.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(MO && this._crossTabFeatureFlagHandlers.forEach((OO => OO())));
        const TO = this._writeEntry(this.HSO, this._name, this.props, ua);
        "written" === TO && this._rememberCurrentCookieProperties(this.props), "failed" !== TO && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), MO && this._crossTabFeatureFlagHandlers.forEach((OO => OO()))
      }
      _writeNowSplit() {
        const {
          main: OO,
          groups: DO
        } = this._partitionProps(), MO = this._writeEntry(this.HSO, this._name, OO, ua);
        "written" === MO && this._rememberCurrentCookieProperties(OO), "failed" !== MO && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ka.forEach((OO => {
          var DO;
          (null === (DO = ik(OO)) || void 0 === DO ? void 0 : DO.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(OO)
        })));
        for (const SO of jk) {
          var TO;
          const OO = DO[SO];
          if (KM(OO) && !(null === (TO = this._slotState[SO]) || void 0 === TO ? void 0 : TO.persisted)) {
            ka.forEach((OO => {
              var DO;
              (null === (DO = ik(OO)) || void 0 === DO ? void 0 : DO.storageGroup) === SO && this._pendingCrossTabFeatureFlagChanges.delete(OO)
            }));
            continue
          }
          const MO = this._writeEntry(au, this._groupEntryName(SO), OO, SO);
          "failed" !== MO && ka.forEach((OO => {
            const DO = ik(OO);
            (null == DO ? void 0 : DO.storageGroup) !== SO || "written" !== MO && DO.volatile || this._pendingCrossTabFeatureFlagChanges.delete(OO)
          }))
        }
      }
      _partitionProps() {
        const OO = {},
          DO = {
            flags: {},
            surveys: {}
          };
        return hI(this.props, ((MO, TO) => {
          var SO;
          const HO = null === (SO = ik(TO)) || void 0 === SO ? void 0 : SO.storageGroup;
          HO ? DO[HO][TO] = MO : OO[TO] = MO
        })), {
          main: OO,
          groups: DO
        }
      }
      _entryFingerprint(OO, DO) {
        if (DO === ua) return JSON.stringify(OO) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const MO = {};
        return hI(OO, ((OO, DO) => {
          var TO;
          MO[DO] = (null === (TO = ik(DO)) || void 0 === TO ? void 0 : TO.volatile) ? "__volatile__" : OO
        })), JSON.stringify(MO)
      }
      _writeEntry(OO, DO, MO, TO) {
        const SO = this._slotWriteState(TO);
        if (TO !== ua && !SO.Fy && !UM(SO.fingerprint)) return "skipped";
        let HO;
        try {
          if (HO = this._entryFingerprint(MO, TO), HO === SO.fingerprint) return SO.Fy = !1, "skipped"
        } catch (OO) {
          HO = void 0
        }
        return OO._set(DO, MO, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (SO.Fy = !1, TO !== ua && (SO.persisted = !0), UM(HO) || (SO.fingerprint = HO), this._splitStorageEligible && (SO.storageValue = au._get(DO)), "written") : (this._config.debug && lI.warn(`failed to persist storage entry "${DO}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: OO = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), UM(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.HSO._remove(this._name, !1), this.HSO._remove(this._name, !0), !OO && this._ownsSplitStorage)
          for (const DO of jk) au._remove(this._groupEntryName(DO));
        OO ? delete this._slotState[ua] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(OO, DO, MO) {
        if (ZM(OO)) {
          this.syncCookieProperties(), UM(DO) && (DO = "None"), this._expire_days = UM(MO) ? this._default_expiry : MO;
          let TO = !1;
          if (hI(OO, ((OO, MO) => {
              this.props.hasOwnProperty(MO) && this.props[MO] !== DO || (this._setProp(MO, OO), TO = !0)
            })), TO) return this.save(), !0
        }
        return !1
      }
      register(OO, DO) {
        if (ZM(OO)) {
          this.syncCookieProperties(), this._expire_days = UM(DO) ? this._default_expiry : DO;
          let MO = !1;
          if (hI(OO, ((DO, TO) => {
              OO.hasOwnProperty(TO) && (this.props[TO] !== DO || ZM(DO) || wM(DO)) && (this._setProp(TO, DO), MO = !0)
            })), MO) return this.save(), !0
        }
        return !1
      }
      unregister(OO) {
        this.syncCookieProperties();
        const DO = "string" == typeof OO ? [OO] : OO;
        let MO = !1;
        for (const TO of DO) TO in this.props && (this._deleteProp(TO), MO = !0);
        MO && this.save()
      }
      update_campaign_params() {
        const OO = null == nD ? void 0 : nD.URL;
        if (OO === this._campaign_params_url) return;
        const DO = Fk(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          MO = !KM(BI(DO));
        return MO && this.register(DO), this._campaign_params_url = OO, MO ? DO : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const OO = null == nD ? void 0 : nD.referrer;
          return OO ? vk(OO) : {}
        }())
      }
      update_referrer_info() {
        var OO;
        this.register_once({
          $referrer: nk(),
          $referring_domain: (null == nD ? void 0 : nD.referrer) && (null === (OO = dk(nD.referrer)) || void 0 === OO ? void 0 : OO.host) || Gk
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const OO = Oa(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [UD]: this._storesIdentityInCookie ? {
            r: Ia(OO.r),
            u: OO.u ? Ia(OO.u) : void 0
          } : OO
        }, void 0)
      }
      get_initial_props() {
        const OO = {};
        hI([KD, ZD], (DO => {
          const MO = this.props[DO];
          MO && hI(MO, (function(DO, MO) {
            OO["$initial_" + EM(MO)] = DO
          }))
        }));
        const DO = this.props[UD];
        if (DO) {
          const MO = function(OO) {
            const DO = Da(OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              MO = {};
            return hI(DO, (function(OO, DO) {
              MO[`$initial_${EM(DO)}`] = OO
            })), MO
          }(DO, this._config.disable_capture_url_hashes);
          rI(OO, MO)
        }
        return OO
      }
      safe_merge(OO) {
        return hI(this.props, (function(DO, MO) {
          MO in OO || (OO[MO] = DO)
        })), OO
      }
      update_config(OO, DO, MO) {
        const TO = OO.persistence !== DO.persistence,
          SO = !((OO, DO) => {
            if (OO.length !== DO.length) return !1;
            const MO = [...OO].sort(),
              TO = [...DO].sort();
            return MO.every(((OO, DO) => OO === TO[DO]))
          })(OO.cookie_persisted_properties || [], DO.cookie_persisted_properties || []),
          HO = TO || SO,
          IO = OO.cookieWinsOnConflict !== DO.cookieWinsOnConflict,
          uO = OO.disable_persistence || !!MO,
          kO = !!this._disabled && !uO;
        uO || this._syncCookieProperties(DO, kO), this._config = OO, !uO && (TO || SO || IO) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(pS(pS({}, OO), {}, {
          cookie_persisted_properties: DO.cookie_persisted_properties
        }), kO));
        const aO = HO || IO ? this._buildStorage(OO) : this.HSO;
        this._truncateExistingPersonInfoForCookie();
        const QO = this._resolveSplitStorage(OO),
          LO = HO || QO !== this._splitStorage,
          gO = !uO && (LO || OO.cross_subdomain_cookie !== this._cross_subdomain || OO.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(kO);
        this._storageMigrationInProgress = LO;
        try {
          if (this._default_expiry = this._expire_days = OO.cookie_expiration, this.set_disabled(uO), this.set_cross_subdomain(OO.cross_subdomain_cookie), this.set_secure(OO.secure_cookie), LO) {
            const OO = this.props;
            this.clear(), this.HSO = aO, this._splitStorage = QO, this.props = OO, this.save()
          } else IO && (this.HSO = aO, uO || (delete this._slotState[ua], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, gO && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const OO = this.props[UD];
        if (!this._storesIdentityInCookie || !ZM(OO) || "string" != typeof OO.r) return;
        const DO = Ia(OO.r),
          MO = "string" == typeof OO.u ? Ia(OO.u) : OO.u;
        DO === OO.r && MO === OO.u || this._setProp(UD, pS(pS({}, OO), {}, {
          r: DO,
          u: MO
        }))
      }
      set_disabled(OO) {
        this._disabled = OO, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(OO) {
        OO !== this._cross_subdomain && (this._cross_subdomain = OO, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(OO) {
        OO !== this._secure && (this._secure = OO, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(OO, DO) {
        const MO = this.props.__timers || {};
        MO[OO] = DO, this._setProp(WO, MO), this.save()
      }
      remove_event_timer(OO) {
        const DO = this.props.__timers || {},
          MO = DO[OO];
        return UM(MO) || (delete DO[OO], this._setProp(WO, DO), this.save()), MO
      }
      get_property(OO) {
        return this.props[OO]
      }
      set_property(OO, DO) {
        this._setProp(OO, DO), this.save()
      }
      _setProp(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var TO;
        const SO = this.props[OO];
        this.props[OO] = DO, MO && ("distinct_id" !== OO && "$user_state" !== OO || SO === DO || (this._localIdentityChangePending = !0), La(OO) && !ga(SO, DO) && this._metaIdentifierChangePending.add(OO), this._markPendingCrossTabFeatureFlagChanges(OO, SO, DO), (null === (TO = ik(OO)) || void 0 === TO ? void 0 : TO.volatile) || this._markGroupDirty(OO))
      }
      _deleteProp(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[OO], DO && (aa(OO) && this._setCrossTabFeatureFlagChangesPending(OO, !0), La(OO) && this._metaIdentifierChangePending.add(OO), this._markGroupDirty(OO))
      }
      _markGroupDirty(OO) {
        var DO;
        const MO = null === (DO = ik(OO)) || void 0 === DO ? void 0 : DO.storageGroup;
        MO && (this._slotWriteState(MO).Fy = !0)
      }
      _slotWriteState(OO) {
        return this._slotState[OO] || (this._slotState[OO] = {})
      }
    };
    const xa = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Xa = "events",
      pa = "cancelEvents",
      wa = "popover",
      Ca = "api",
      Za = "widget",
      Ka = "survey shown",
      Ua = "survey dismissed",
      sa = "survey sent",
      Aa = "$survey_id",
      Ra = "$survey_iteration",
      ja = "$survey_last_seen_date",
      ea = "popover",
      ya = "inline";

    function ia(OO) {
      let DO = !0;
      return {
        dispose() {
          if (DO) {
            DO = !1;
            const MO = OO();
            MO && CM(MO.then) && MO.then(void 0, (() => {}))
          }
        }
      }
    }
    const Ya = "product tour shown",
      Wa = "$product_tour_last_seen_date",
      fa = "$product_tour_type",
      Na = dI("[RateLimiter]");
    var la = class {
      constructor(OO) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = OO => {
          const DO = OO.text;
          if (DO && DO.length) try {
            (JSON.parse(DO).quota_limited || []).forEach((OO => {
              Na.info(`${OO||"events"} is quota limited.`), this.serverLimits[OO] = (new Date).getTime() + 6e4
            }))
          } catch (OO) {
            return void Na.warn(`could not rate limit - continuing. Error: "${null==OO?void 0:OO.message}"`, {
              text: DO
            })
          }
        }, this.instance = OO, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var OO;
        return (null === (OO = this.instance.config.rate_limiting) || void 0 === OO ? void 0 : OO.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var OO;
        return Math.max((null === (OO = this.instance.config.rate_limiting) || void 0 === OO ? void 0 : OO.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var DO, MO, TO;
        const {
          captureEventsBurstLimit: SO,
          captureEventsPerSecond: HO
        } = this, IO = (new Date).getTime(), uO = null !== (DO = null === (MO = this.instance.persistence) || void 0 === MO ? void 0 : MO.get_property("$capture_rate_limit")) && void 0 !== DO ? DO : {
          tokens: SO,
          last: IO
        };
        uO.tokens += (IO - uO.last) / 1e3 * HO, uO.last = IO, uO.tokens > SO && (uO.tokens = SO);
        const kO = 1 > uO.tokens;
        if (kO || OO || (uO.tokens = Math.max(0, uO.tokens - 1)), kO && !OO) {
          const OO = (eM(uO.dropped) ? uO.dropped : 0) + 1;
          uO.dropped = OO, !this.lastEventRateLimited && this._captureWarning(OO) && (uO.dropped = 0)
        }
        return this.lastEventRateLimited = kO, null === (TO = this.instance.persistence) || void 0 === TO || TO.set_property("$capture_rate_limit", uO), {
          isRateLimited: kO,
          remainingTokens: uO.tokens
        }
      }
      _isPropertyAllowed(OO) {
        const DO = this.instance.config.property_denylist;
        return !wM(DO) || !DO.includes(OO)
      }
      _triggeringPage() {
        var OO;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == OM ? void 0 : OM.pathname)) return `${null!==(OO=OM.origin)&&void 0!==OO?OO:""}${OM.pathname}`
      }
      _captureWarning(OO) {
        var DO, MO;
        const {
          captureEventsBurstLimit: TO,
          captureEventsPerSecond: SO
        } = this, HO = this._triggeringPage(), IO = this._isPropertyAllowed("$session_id") ? null === (DO = (MO = this.instance).get_session_id) || void 0 === DO ? void 0 : DO.call(MO) : void 0, uO = [`${OO} event(s) dropped since the last warning`, HO ? `triggered on ${HO}` : void 0, IO ? `session ${IO}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${uO}. Config is set to ${SO} events per second and ${TO} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(OO) {
        const DO = this.serverLimits[OO || "events"] || !1;
        return !1 !== DO && (new Date).getTime() < DO
      }
    };
    const da = dI("[RemoteConfig]");
    var qa = class {
      constructor(OO) {
        this._instance = OO
      }
      get remoteConfig() {
        var OO;
        return null === (OO = uM._POSTHOG_REMOTE_CONFIG) || void 0 === OO || null === (OO = OO[this._instance.config.token]) || void 0 === OO ? void 0 : OO.config
      }
      _loadRemoteConfigJs(OO) {
        var DO, MO, TO;
        (null === (DO = uM.__PosthogExtensions__) || void 0 === DO ? void 0 : DO.loadExternalDependency) ? null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (TO = MO.loadExternalDependency) || void 0 === TO || TO.call(MO, this._instance, "remote-config", (() => OO(this.remoteConfig))): OO()
      }
      _loadRemoteConfigJSON(OO) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: OO
        })
      }
      load() {
        try {
          if (this.remoteConfig) return da.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void da.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((OO => {
            if (!OO) return da.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((OO => {
              this._onRemoteConfig(OO.json, OO)
            }));
            this._onRemoteConfig(OO)
          }))
        } catch (TO) {
          da.error("Error loading remote config", TO), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(OO, DO) {
        !OO && DO && (0 === DO.statusCode ? DO.error || da.warn("Failed to fetch remote config from PostHog.") : da.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(OO ? {
            ok: !0,
            config: OO
          } : {
            ok: !1
          })
        } catch (OO) {
          da.error("Error applying remote config", OO)
        }
        if (!1 !== (null == OO ? void 0 : OO.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var MO;
          null === (MO = this._instance.featureFlags) || void 0 === MO || MO.ensureFlagsLoaded()
        } catch (OO) {
          da.error("Error loading feature flags", OO)
        }
      }
    };
    var ha = Uint8Array,
      ra = Uint16Array,
      ca = Uint32Array,
      Ja = new ha([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Ba = new ha([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      ma = new ha([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Fa = function(OO, DO) {
        for (var MO = new ra(31), TO = 0; 31 > TO; ++TO) MO[TO] = DO += 1 << OO[TO - 1];
        var SO = new ca(MO[30]);
        for (TO = 1; 30 > TO; ++TO)
          for (var HO = MO[TO]; MO[TO + 1] > HO; ++HO) SO[HO] = HO - MO[TO] << 5 | TO;
        return [MO, SO]
      },
      ta = Fa(Ja, 2),
      oa = ta[1];
    ta[0][28] = 258, oa[258] = 28;
    for (var va = Fa(Ba, 0)[1], Va = new ra(32768), ba = 0; 32768 > ba; ++ba) {
      var Ga = (43690 & ba) >>> 1 | (21845 & ba) << 1;
      Va[ba] = ((65280 & (Ga = (61680 & (Ga = (52428 & Ga) >>> 2 | (13107 & Ga) << 2)) >>> 4 | (3855 & Ga) << 4)) >>> 8 | (255 & Ga) << 8) >>> 1
    }
    var na = function(OO, DO, MO) {
        for (var TO = OO.length, SO = 0, HO = new ra(DO); TO > SO; ++SO) ++HO[OO[SO] - 1];
        var IO, uO = new ra(DO);
        for (SO = 0; DO > SO; ++SO) uO[SO] = uO[SO - 1] + HO[SO - 1] << 1;
        if (MO) {
          IO = new ra(1 << DO);
          var kO = 15 - DO;
          for (SO = 0; TO > SO; ++SO)
            if (OO[SO])
              for (var aO = SO << 4 | OO[SO], QO = DO - OO[SO], LO = uO[OO[SO] - 1]++ << QO, gO = LO | (1 << QO) - 1; gO >= LO; ++LO) IO[Va[LO] >>> kO] = aO
        } else
          for (IO = new ra(TO), SO = 0; TO > SO; ++SO) IO[SO] = Va[uO[OO[SO] - 1]++] >>> 15 - OO[SO];
        return IO
      },
      OQ = new ha(288);
    for (ba = 0; 144 > ba; ++ba) OQ[ba] = 8;
    for (ba = 144; 256 > ba; ++ba) OQ[ba] = 9;
    for (ba = 256; 280 > ba; ++ba) OQ[ba] = 7;
    for (ba = 280; 288 > ba; ++ba) OQ[ba] = 8;
    var DQ = new ha(32);
    for (ba = 0; 32 > ba; ++ba) DQ[ba] = 5;
    var MQ = na(OQ, 9, 0),
      TQ = na(DQ, 5, 0),
      SQ = function(OO) {
        return (OO / 8 | 0) + (7 & OO && 1)
      },
      HQ = function(OO, DO, MO) {
        (null == DO || 0 > DO) && (DO = 0), (null == MO || MO > OO.length) && (MO = OO.length);
        var TO = new(OO instanceof ra ? ra : OO instanceof ca ? ca : ha)(MO - DO);
        return TO.set(OO.subarray(DO, MO)), TO
      },
      IQ = function(OO, DO, MO) {
        var TO = DO / 8 | 0;
        OO[TO] |= MO <<= 7 & DO, OO[TO + 1] |= MO >>> 8
      },
      uQ = function(OO, DO, MO) {
        var TO = DO / 8 | 0;
        OO[TO] |= MO <<= 7 & DO, OO[TO + 1] |= MO >>> 8, OO[TO + 2] |= MO >>> 16
      },
      kQ = function(OO, DO) {
        for (var MO = [], TO = 0; OO.length > TO; ++TO) OO[TO] && MO.push({
          s: TO,
          f: OO[TO]
        });
        var SO = MO.length,
          HO = MO.slice();
        if (!SO) return [new ha(0), 0];
        if (1 == SO) {
          var IO = new ha(MO[0].s + 1);
          return IO[MO[0].s] = 1, [IO, 1]
        }
        MO.sort((function(OO, DO) {
          return OO.f - DO.f
        })), MO.push({
          s: -1,
          f: 25001
        });
        var uO = MO[0],
          kO = MO[1],
          aO = 0,
          QO = 1,
          LO = 2;
        for (MO[0] = {
            s: -1,
            f: uO.f + kO.f,
            l: uO,
            r: kO
          }; QO != SO - 1;) uO = MO[MO[LO].f > MO[aO].f ? aO++ : LO++], kO = MO[aO != QO && MO[LO].f > MO[aO].f ? aO++ : LO++], MO[QO++] = {
          s: -1,
          f: uO.f + kO.f,
          l: uO,
          r: kO
        };
        var gO = HO[0].s;
        for (TO = 1; SO > TO; ++TO) HO[TO].s > gO && (gO = HO[TO].s);
        var zO = new ra(gO + 1),
          EO = aQ(MO[QO - 1], zO, 0);
        if (EO > DO) {
          TO = 0;
          var PO = 0,
            xO = EO - DO,
            XO = 1 << xO;
          for (HO.sort((function(OO, DO) {
              return zO[DO.s] - zO[OO.s] || OO.f - DO.f
            })); SO > TO; ++TO) {
            var pO = HO[TO].s;
            if (DO >= zO[pO]) break;
            PO += XO - (1 << EO - zO[pO]), zO[pO] = DO
          }
          for (PO >>>= xO; PO > 0;) {
            var wO = HO[TO].s;
            DO > zO[wO] ? PO -= 1 << DO - zO[wO]++ - 1 : ++TO
          }
          for (; TO >= 0 && PO; --TO) {
            var CO = HO[TO].s;
            zO[CO] == DO && (--zO[CO], ++PO)
          }
          EO = DO
        }
        return [new ha(zO), EO]
      },
      aQ = function(OO, DO, MO) {
        return -1 == OO.s ? Math.max(aQ(OO.l, DO, MO + 1), aQ(OO.r, DO, MO + 1)) : DO[OO.s] = MO
      },
      QQ = function(OO) {
        for (var DO = OO.length; DO && !OO[--DO];);
        for (var MO = new ra(++DO), TO = 0, SO = OO[0], HO = 1, IO = function(OO) {
            MO[TO++] = OO
          }, uO = 1; DO >= uO; ++uO)
          if (OO[uO] == SO && uO != DO) ++HO;
          else {
            if (!SO && HO > 2) {
              for (; HO > 138; HO -= 138) IO(32754);
              HO > 2 && (IO(HO > 10 ? HO - 11 << 5 | 28690 : HO - 3 << 5 | 12305), HO = 0)
            } else if (HO > 3) {
              for (IO(SO), --HO; HO > 6; HO -= 6) IO(8304);
              HO > 2 && (IO(HO - 3 << 5 | 8208), HO = 0)
            }
            for (; HO--;) IO(SO);
            HO = 1, SO = OO[uO]
          } return [MO.subarray(0, TO), DO]
      },
      LQ = function(OO, DO) {
        for (var MO = 0, TO = 0; DO.length > TO; ++TO) MO += OO[TO] * DO[TO];
        return MO
      },
      gQ = function(OO, DO, MO) {
        var TO = MO.length,
          SO = SQ(DO + 2);
        OO[SO] = 255 & TO, OO[SO + 1] = TO >>> 8, OO[SO + 2] = 255 ^ OO[SO], OO[SO + 3] = 255 ^ OO[SO + 1];
        for (var HO = 0; TO > HO; ++HO) OO[SO + HO + 4] = MO[HO];
        return 8 * (SO + 4 + TO)
      },
      zQ = function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
        IQ(DO, QO++, MO), ++SO[256];
        for (var LO = kQ(SO, 15), gO = LO[0], zO = LO[1], EO = kQ(HO, 15), PO = EO[0], xO = EO[1], XO = QQ(gO), pO = XO[0], wO = XO[1], CO = QQ(PO), ZO = CO[0], KO = CO[1], UO = new ra(19), sO = 0; pO.length > sO; ++sO) UO[31 & pO[sO]]++;
        for (sO = 0; ZO.length > sO; ++sO) UO[31 & ZO[sO]]++;
        for (var AO = kQ(UO, 7), RO = AO[0], jO = AO[1], eO = 19; eO > 4 && !RO[ma[eO - 1]]; --eO);
        var yO, iO, YO, WO, fO = aO + 5 << 3,
          NO = LQ(SO, OQ) + LQ(HO, DQ) + IO,
          lO = LQ(SO, gO) + LQ(HO, PO) + IO + 14 + 3 * eO + LQ(UO, RO) + (2 * UO[16] + 3 * UO[17] + 7 * UO[18]);
        if (NO >= fO && lO >= fO) return gQ(DO, QO, OO.subarray(kO, kO + aO));
        if (IQ(DO, QO, 1 + (NO > lO)), QO += 2, NO > lO) {
          yO = na(gO, zO, 0), iO = gO, YO = na(PO, xO, 0), WO = PO;
          var dO = na(RO, jO, 0);
          for (IQ(DO, QO, wO - 257), IQ(DO, QO + 5, KO - 1), IQ(DO, QO + 10, eO - 4), QO += 14, sO = 0; eO > sO; ++sO) IQ(DO, QO + 3 * sO, RO[ma[sO]]);
          QO += 3 * eO;
          for (var qO = [pO, ZO], hO = 0; 2 > hO; ++hO) {
            var rO = qO[hO];
            for (sO = 0; rO.length > sO; ++sO) IQ(DO, QO, dO[cO = 31 & rO[sO]]), QO += RO[cO], cO > 15 && (IQ(DO, QO, rO[sO] >>> 5 & 127), QO += rO[sO] >>> 12)
          }
        } else yO = MQ, iO = OQ, YO = TQ, WO = DQ;
        for (sO = 0; uO > sO; ++sO)
          if (TO[sO] > 255) {
            var cO;
            uQ(DO, QO, yO[257 + (cO = TO[sO] >>> 18 & 31)]), QO += iO[cO + 257], cO > 7 && (IQ(DO, QO, TO[sO] >>> 23 & 31), QO += Ja[cO]);
            var JO = 31 & TO[sO];
            uQ(DO, QO, YO[JO]), QO += WO[JO], JO > 3 && (uQ(DO, QO, TO[sO] >>> 5 & 8191), QO += Ba[JO])
          } else uQ(DO, QO, yO[TO[sO]]), QO += iO[TO[sO]];
        return uQ(DO, QO, yO[256]), QO + iO[256]
      },
      EQ = new ca([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      PQ = (new ha(0), function() {
        for (var OO = new ca(256), DO = 0; 256 > DO; ++DO) {
          for (var MO = DO, TO = 9; --TO;) MO = (1 & MO && 3988292384) ^ MO >>> 1;
          OO[DO] = MO
        }
        return OO
      }()),
      xQ = function(OO, DO, MO) {
        for (; MO; ++DO) OO[DO] = MO, MO >>>= 8
      };
    const XQ = !!MM || !!DM,
      pQ = new WeakMap,
      wQ = "text/plain";
    let CQ = 0,
      ZQ = !1;
    const KQ = (OO, DO) => {
        const [MO, TO] = OO.split("#"), [SO, HO] = MO.split("?");
        if (!HO) return OO;
        const IO = HO.split("&").filter((OO => OO.split("=")[0] !== DO)).join("&");
        return `${SO}${IO?`?${IO}`:""}${TO?`#${TO}`:""}`
      },
      UQ = function(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var TO;
        const [SO, HO] = OO.split("?"), IO = pS({}, DO), uO = null !== (TO = null == HO ? void 0 : HO.split("&").map((OO => {
          var DO;
          const [TO, SO] = OO.split("="), HO = MO && null !== (DO = IO[TO]) && void 0 !== DO ? DO : SO;
          return delete IO[TO], `${TO}=${HO}`
        }))) && void 0 !== TO ? TO : [], kO = function(OO) {
          let DO, MO, TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const SO = [];
          return hI(OO, (function(OO, TO) {
            UM(OO) || UM(TO) || "undefined" === TO || (DO = encodeURIComponent((OO => OO instanceof File)(OO) ? OO.name : OO.toString()), MO = encodeURIComponent(TO), SO[SO.length] = MO + "=" + DO)
          })), SO.join(TO)
        }(IO);
        return kO && uO.push(kO), uO.length > 0 ? `${SO}?${uO.join("&")}` : SO
      },
      sQ = OO => {
        if (OO._encodedBody) return OO._encodedBody;
        const {
          data: DO,
          compression: MO
        } = OO;
        if (!DO) return;
        if (MO === xa.GZipJS) {
          const OO = function(OO, DO) {
            void 0 === DO && (DO = {});
            var MO = function() {
                var OO = 4294967295;
                return {
                  p(DO) {
                    for (var MO = OO, TO = 0; DO.length > TO; ++TO) MO = PQ[255 & MO ^ DO[TO]] ^ MO >>> 8;
                    OO = MO
                  },
                  d: () => 4294967295 ^ OO
                }
              }(),
              TO = OO.length;
            MO.p(OO);
            var SO, HO, IO, uO, kO = (uO = 10 + ((SO = DO).filename && SO.filename.length + 1 || 0), function(OO, DO, MO, TO, SO, HO) {
                var IO = OO.length,
                  uO = new ha(TO + IO + 5 * (1 + Math.floor(IO / 7e3)) + 8),
                  kO = uO.subarray(TO, uO.length - 8),
                  aO = 0;
                if (!DO || 8 > IO)
                  for (var QO = 0; IO >= QO; QO += 65535) {
                    var LO = QO + 65535;
                    IO > LO ? aO = gQ(kO, aO, OO.subarray(QO, LO)) : (kO[QO] = HO, aO = gQ(kO, aO, OO.subarray(QO, IO)))
                  } else {
                    for (var gO = EQ[DO - 1], zO = gO >>> 13, EO = 8191 & gO, PO = (1 << MO) - 1, xO = new ra(32768), XO = new ra(PO + 1), pO = Math.ceil(MO / 3), wO = 2 * pO, CO = function(DO) {
                        return (OO[DO] ^ OO[DO + 1] << pO ^ OO[DO + 2] << wO) & PO
                      }, ZO = new ca(25e3), KO = new ra(288), UO = new ra(32), sO = 0, AO = 0, RO = (QO = 0, 0), jO = 0, eO = 0; IO > QO; ++QO) {
                      var yO = CO(QO),
                        iO = 32767 & QO,
                        YO = XO[yO];
                      if (xO[iO] = YO, XO[yO] = iO, QO >= jO) {
                        var WO = IO - QO;
                        if ((sO > 7e3 || RO > 24576) && WO > 423) {
                          aO = zQ(OO, kO, 0, ZO, KO, UO, AO, RO, eO, QO - eO, aO), RO = sO = AO = 0, eO = QO;
                          for (var fO = 0; 286 > fO; ++fO) KO[fO] = 0;
                          for (fO = 0; 30 > fO; ++fO) UO[fO] = 0
                        }
                        var NO = 2,
                          lO = 0,
                          dO = EO,
                          qO = iO - YO & 32767;
                        if (WO > 2 && yO == CO(QO - qO))
                          for (var hO = Math.min(zO, WO) - 1, rO = Math.min(32767, QO), cO = Math.min(258, WO); rO >= qO && --dO && iO != YO;) {
                            if (OO[QO + NO] == OO[QO + NO - qO]) {
                              for (var JO = 0; cO > JO && OO[QO + JO] == OO[QO + JO - qO]; ++JO);
                              if (JO > NO) {
                                if (NO = JO, lO = qO, JO > hO) break;
                                var BO = Math.min(qO, JO - 2),
                                  mO = 0;
                                for (fO = 0; BO > fO; ++fO) {
                                  var FO = QO - qO + fO + 32768 & 32767,
                                    tO = FO - xO[FO] + 32768 & 32767;
                                  tO > mO && (mO = tO, YO = FO)
                                }
                              }
                            }
                            qO += (iO = YO) - (YO = xO[iO]) + 32768 & 32767
                          }
                        if (lO) {
                          ZO[RO++] = 268435456 | oa[NO] << 18 | va[lO];
                          var oO = 31 & oa[NO],
                            vO = 31 & va[lO];
                          AO += Ja[oO] + Ba[vO], ++KO[257 + oO], ++UO[vO], jO = QO + NO, ++sO
                        } else ZO[RO++] = OO[QO], ++KO[OO[QO]]
                      }
                    }
                    aO = zQ(OO, kO, HO, ZO, KO, UO, AO, RO, eO, QO - eO, aO)
                  }
                return HQ(uO, 0, TO + SQ(aO) + 8)
              }(HO = OO, null == (IO = DO).level ? 6 : IO.level, null == IO.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(HO.length)))) : 12 + IO.mem, uO, 0, !0)),
              aO = kO.length;
            return function(OO, DO) {
              var MO = DO.filename;
              if (OO[0] = 31, OO[1] = 139, OO[2] = 8, OO[8] = 2 > DO.level ? 4 : 9 == DO.level ? 2 : 0, OO[9] = 3, 0 != DO.mtime && xQ(OO, 4, Math.floor(new Date(DO.mtime || Date.now()) / 1e3)), MO) {
                OO[3] = 8;
                for (var TO = 0; MO.length >= TO; ++TO) OO[TO + 10] = MO.charCodeAt(TO)
              }
            }(kO, DO), xQ(kO, aO - 8, MO.d()), xQ(kO, aO - 4, TO), kO
          }(function(OO) {
            var DO = OO.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(OO);
            for (var MO = new ha(OO.length + (OO.length >>> 1)), TO = 0, SO = function(OO) {
                MO[TO++] = OO
              }, HO = 0; DO > HO; ++HO) {
              if (TO + 5 > MO.length) {
                var IO = new ha(TO + 8 + (DO - HO << 1));
                IO.set(MO), MO = IO
              }
              var uO = OO.charCodeAt(HO);
              128 > uO ? SO(uO) : 2048 > uO ? (SO(192 | uO >>> 6), SO(128 | 63 & uO)) : uO > 55295 && 57344 > uO ? (SO(240 | (uO = 65536 + (1047552 & uO) | 1023 & OO.charCodeAt(++HO)) >>> 18), SO(128 | uO >>> 12 & 63), SO(128 | uO >>> 6 & 63), SO(128 | 63 & uO)) : (SO(224 | uO >>> 12), SO(128 | uO >>> 6 & 63), SO(128 | 63 & uO))
            }
            return HQ(MO, 0, TO)
          }(lk(DO)), {
            mtime: 0
          });
          return {
            contentType: wQ,
            body: OO.buffer.slice(OO.byteOffset, OO.byteOffset + OO.byteLength),
            estimatedSize: OO.byteLength
          }
        }
        if (MO === xa.Base64) {
          const OO = function(OO) {
              return OO ? btoa(encodeURIComponent(OO).replace(/%([0-9A-F]{2})/g, ((OO, DO) => String.fromCharCode(parseInt(DO, 16))))) : OO
            }(lk(DO)),
            MO = (OO => "data=" + encodeURIComponent("string" == typeof OO ? OO : lk(OO)))(OO);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: MO,
            estimatedSize: new Blob([MO]).size
          }
        }
        const TO = lk(DO);
        return {
          contentType: "application/json",
          body: TO,
          estimatedSize: new Blob([TO]).size
        }
      },
      AQ = OO => {
        const DO = () => "sendBeacon" === OO.transport ? {
          url: UQ(OO.url, {
            compression: xa.Base64
          }),
          encodedBody: sQ(pS(pS({}, OO), {}, {
            compression: xa.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: KQ(OO.url, "compression"),
          encodedBody: sQ(pS(pS({}, OO), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let MO;
        try {
          MO = sQ(OO)
        } catch (MO) {
          if (pH(OO.compression, qk(OO.url, "compression"))) return lI.error("Failed to gzip request body, sending uncompressed payload", MO), DO();
          throw MO
        }
        return MO && pH(OO.compression, qk(OO.url, "compression")) && !((TO = MO.body) instanceof ArrayBuffer ? XH(new Uint8Array(TO)) : ArrayBuffer.isView(TO) && XH(new Uint8Array(TO.buffer, TO.byteOffset, TO.byteLength))) ? (ZQ = !0, DO()) : {
          url: OO.url,
          encodedBody: MO
        };
        var TO
      },
      RQ = OO => {
        try {
          return AQ(OO)
        } catch (HO) {
          var DO;
          return lI.error(HO), void(null === (DO = OO.callback) || void 0 === DO || DO.call(OO, {
            statusCode: 0,
            error: HO
          }))
        }
      },
      jQ = function() {
        var OO = BM((function*(OO) {
          const DO = yield function(OO) {
            return sH.apply(this, arguments)
          }(lk(OO.data), HO.DEBUG, {
            rethrow: !0
          });
          if (!DO) return OO;
          const MO = yield DO.arrayBuffer();
          return pS(pS({}, OO), {}, {
            _encodedBody: {
              contentType: wQ,
              body: MO,
              estimatedSize: MO.byteLength
            }
          })
        }));
        return function(DO) {
          return OO.apply(this, arguments)
        }
      }(),
      eQ = /Failed to fetch|NetworkError|Load failed/i,
      yQ = OO => "TypeError" === (null == OO ? void 0 : OO.name) && eQ.test((null == OO ? void 0 : OO.message) || ""),
      iQ = OO => {
        try {
          const DO = function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof OO || !OO) return;
            const MO = OO.trim(),
              TO = /^\d+\s*,/.test(MO) ? MO.slice(0, MO.indexOf(",")).trim() : MO;
            if (/^\d+$/.test(TO)) {
              const OO = 1e3 * Math.min(Number(TO), 300);
              return OO > 0 ? OO : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(TO)) return;
            const SO = /^\w{3} \w{3} /.test(TO) ? TO + " GMT" : TO,
              HO = Date.parse(SO) - DO;
            return Number.isFinite(HO) && HO > 0 ? Math.min(HO, HS) : void 0
          }(OO());
          return UM(DO) ? void 0 : Math.min(DO, 3e4)
        } catch (OO) {
          return
        }
      },
      YQ = OO => {
        const DO = RQ(OO);
        if (!DO) return;
        const MO = new MM;
        pQ.set(MO, !0);
        const {
          url: TO,
          encodedBody: SO
        } = DO;
        MO.open(OO.method || "GET", TO, !0);
        const {
          contentType: HO,
          body: IO
        } = null != SO ? SO : {};
        hI(OO.headers, (function(OO, DO) {
          MO.setRequestHeader(DO, OO)
        })), HO && MO.setRequestHeader("Content-Type", HO), OO.timeout && (MO.timeout = OO.timeout), MO.onreadystatechange = () => {
          if (4 === MO.readyState) {
            var DO;
            const TO = {
              statusCode: MO.status,
              text: MO.responseText
            };
            if (200 === MO.status) try {
              TO.json = JSON.parse(MO.responseText)
            } catch (OO) {}
            null === (DO = OO.callback) || void 0 === DO || DO.call(OO, TO, iQ((() => MO.getResponseHeader("Retry-After"))))
          }
        }, MO.send(IO)
      },
      WQ = OO => {
        const DO = RQ(OO);
        if (!DO) return;
        const {
          url: MO,
          encodedBody: TO
        } = DO, {
          contentType: SO,
          body: HO,
          estimatedSize: IO
        } = null != TO ? TO : {}, uO = new Headers;
        hI(OO.headers, (function(OO, DO) {
          uO.append(DO, OO)
        })), SO && uO.append("Content-Type", SO);
        let kO = null,
          aO = !1;
        if (TM) {
          const DO = new TM;
          kO = {
            signal: DO.signal,
            timeout: setTimeout((() => {
              aO = !0;
              try {
                DO.abort(aS("AbortError", "PostHog request timed out" + ((MO = OO.timeout) ? ` after ${MO}ms` : "")))
              } catch (OO) {
                LO(OO)
              }
              var MO
            }), OO.timeout)
          }
        }
        let QO = !1;
        const LO = DO => {
          var MO;
          QO || (QO = !0, aO && "AbortError" === (null == DO ? void 0 : DO.name) || yQ(DO) ? lI.warn(DO) : lI.error(DO), null === (MO = OO.callback) || void 0 === MO || MO.call(OO, {
            statusCode: 0,
            error: DO
          }))
        };
        let gO = 0;
        const zO = () => {
          CQ -= gO, gO = 0, kO && clearTimeout(kO.timeout)
        };
        try {
          const DO = pS({
              method: (null == OO ? void 0 : OO.method) || "GET",
              headers: uO,
              referrerPolicy: "strict-origin",
              body: HO,
              signal: null == kO ? void 0 : kO.signal
            }, OO.fetchOptions),
            TO = null != IO ? IO : UM(HO) ? 0 : void 0;
          DO.keepalive = "POST" === DO.method && !OO._keepaliveDisabled && !1 !== DO.keepalive && DO.body === HO && !UM(TO) && TO >= 0 && 52428.8 > CQ + TO, DO.keepalive && (gO = TO, CQ += gO), DM(MO, DO).then((DO => DO.text().then((MO => {
            var TO;
            if (QO) return;
            const SO = {
              statusCode: DO.status,
              text: MO
            };
            if (200 === DO.status) try {
              SO.json = JSON.parse(MO)
            } catch (OO) {
              lI.error(OO)
            }
            QO = !0, zO(), null === (TO = OO.callback) || void 0 === TO || TO.call(OO, SO, iQ((() => DO.headers.get("Retry-After"))))
          })))).catch((OO => {
            zO(), LO(OO)
          })).finally(zO)
        } catch (OO) {
          zO(), LO(OO)
        }
      },
      fQ = OO => {
        try {
          var DO;
          const {
            url: MO,
            encodedBody: TO
          } = AQ(OO), {
            contentType: SO,
            body: HO,
            estimatedSize: IO
          } = null != TO ? TO : {};
          if (!HO) return;
          const uO = HO instanceof Blob ? HO : new Blob([HO], {
            type: SO
          });
          if (GD.sendBeacon(MO, uO)) return;
          const kO = wM(OO.data) ? OO.data : null === (DO = OO.data) || void 0 === DO ? void 0 : DO.batch;
          if (wM(kO) && kO.length > 1 && (null != IO ? IO : 0) > 16384) {
            const DO = Math.ceil(kO.length / 2),
              MO = DO => wM(OO.data) ? DO : pS(pS({}, OO.data), {}, {
                batch: DO
              });
            return fQ(pS(pS({}, OO), {}, {
              data: MO(kO.slice(0, DO))
            })), void fQ(pS(pS({}, OO), {}, {
              data: MO(kO.slice(DO))
            }))
          }
          lI.warn(`Beacon of ~${null!=IO?IO:0} bytes was rejected by the browser, falling back to ${DM?"fetch":"XHR"}`), DM ? WQ(pS(pS({}, OO), {}, {
            _keepaliveDisabled: !0
          })) : YQ(OO)
        } catch (OO) {
          lI.warn("Beacon send failed", OO)
        }
      },
      NQ = (OO, DO, MO, TO) => {
        const SO = "query" === TO ? "POST" === DO ? "sent_at" : "_" : void 0;
        return UQ(MO === xa.GZipJS ? KQ(OO, "compression") : OO, pS(pS({}, SO ? {
          [SO]: Date.now().toString()
        } : {}), MO === xa.GZipJS ? {} : {
          compression: MO
        }))
      },
      lQ = (() => {
        const OO = [];
        return DM && OO.push({
          transport: "fetch",
          method: WQ
        }), MM && OO.push({
          transport: "XHR",
          method: YQ
        }), (null == GD ? void 0 : GD.sendBeacon) && OO.push({
          transport: "sendBeacon",
          method: fQ
        }), OO
      })();
    let dQ = !XQ && -1 === (null == HM ? void 0 : HM.indexOf("MSIE")) && -1 === (null == HM ? void 0 : HM.indexOf("Mozilla"));

    function qQ(OO, DO, MO) {
      var TO, SO, HO;
      MO && (DO = pS(pS({}, DO), {}, {
        callback: OO => MO(OO)
      })), OO.__loaded ? dQ ? OO.__request_queue.push(DO) : OO.rateLimiter.isServerRateLimited(DO.batchKey) ? DO.fireCallbackOnDrop && (null === (SO = DO.callback) || void 0 === SO || SO.call(DO, {
        statusCode: 429
      })) : (DO.transport = DO.transport || OO.config.api_transport, DO.headers = pS(pS({}, OO.config.request_headers), DO.headers), DO.compression = "best-available" === DO.compression ? null !== (TO = OO.compression) && void 0 !== TO ? TO : DO.compressionFallback : DO.compression, (UM(OO.config.disable_beacon) ? OO.config.__preview_disable_beacon : OO.config.disable_beacon) && (DO.disableTransport = ["sendBeacon"]), DO.fetchOptions = DO.fetchOptions || OO.config.fetch_options, ((OO, DO) => {
        var MO, TO, SO;
        const HO = pS(pS({}, OO), {}, {
          callback: null != DO ? DO : DO => {
            var MO;
            return null === (MO = OO.callback) || void 0 === MO ? void 0 : MO.call(OO, DO)
          }
        });
        HO.timeout = HO.timeout || 6e4;
        const IO = null !== (MO = HO.transport) && void 0 !== MO ? MO : "fetch";
        "sendBeacon" === IO && UM(HO.compression) && HO.data && (HO.compression = xa.Base64), "POST" === HO.method && HO.data && ("capture-body" === HO.timestampMode ? HO.data = (OO => {
          var DO, MO;
          const TO = (wM(OO) ? OO : [OO]).map((OO => pS(pS({}, OO), OO.timestamp instanceof Date && !isNaN(OO.timestamp.getTime()) ? {
              timestamp: OO.timestamp.toISOString()
            } : {}))),
            SO = TO[0];
          return {
            api_key: null !== (DO = null == SO || null === (MO = SO.properties) || void 0 === MO ? void 0 : MO.token) && void 0 !== DO ? DO : null == SO ? void 0 : SO.token,
            batch: TO,
            sent_at: (new Date).toISOString()
          }
        })(HO.data) : "body" === HO.timestampMode && (HO.data = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return wM(OO) ? OO.map((OO => pS(pS({}, OO), {}, {
            sent_at: DO
          }))) : pS(pS({}, OO), {}, {
            sent_at: DO
          })
        }(HO.data))), HO.url = NQ(HO.url, HO.method, HO.compression, HO.timestampMode);
        const uO = lQ.filter((OO => !HO.disableTransport || !OO.transport || !HO.disableTransport.includes(OO.transport))),
          kO = null !== (TO = null === (SO = function(OO, DO) {
            for (let MO = 0; OO.length > MO; MO++)
              if (DO(OO[MO])) return OO[MO]
          }(uO, (OO => OO.transport === IO))) || void 0 === SO ? void 0 : SO.method) && void 0 !== TO ? TO : uO[0].method;
        if (!kO) throw new Error("No available transport method");
        const aO = OO => {
          try {
            kO(OO)
          } catch (OO) {
            var DO;
            yQ(OO) ? lI.warn(OO) : lI.error(OO), null === (DO = HO.callback) || void 0 === DO || DO.call(HO, {
              statusCode: 0,
              error: OO
            })
          }
        };
        "sendBeacon" !== IO && !HO.preferSyncCompression && HO.data && HO.compression === xa.GZipJS && SM && "undefined" != typeof Promise && !ZQ ? jQ(HO).then((OO => {
          aO(OO)
        })).catch((DO => {
          if (wH(DO)) return ZQ = !0, void aO(pS(pS({}, HO), {}, {
            compression: void 0,
            url: NQ(OO.url, OO.method, void 0, OO.timestampMode)
          }));
          (OO => {
            if (!OO || "object" != typeof OO) return !1;
            const DO = "name" in OO ? String(OO.name) : "";
            return wH(OO) || DO === xH
          })(DO) && (ZQ = !0), aO(HO)
        })) : aO(HO)
      })(DO, ((TO, SO) => {
        var HO, IO, uO;
        OO.rateLimiter.checkForLimiting(TO), 400 > TO.statusCode || null === (HO = (IO = OO.config).on_request_error) || void 0 === HO || HO.call(IO, TO), MO ? MO(TO, SO) : null === (uO = DO.callback) || void 0 === uO || uO.call(DO, TO)
      }))) : DO.fireCallbackOnDrop && (null === (HO = DO.callback) || void 0 === HO || HO.call(DO, {
        statusCode: 0
      }))
    }
    var hQ = class {
      constructor(OO, DO) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = oM((null == DO ? void 0 : DO.flush_interval_ms) || 3e3, 250, 5e3, lI.createLogger("flush interval"), 3e3), this._sendRequest = OO
      }
      enqueue(OO) {
        this._queue.push(OO), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const OO = this._queue.length > 0 ? this._formatQueue() : {},
          DO = Object.values(OO);
        [...DO.filter((OO => 0 === OO.url.indexOf("/e"))), ...DO.filter((OO => 0 !== OO.url.indexOf("/e")))].map((OO => {
          this._sendRequestSafely(pS(pS({}, OO), {}, {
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
          const OO = this._formatQueue();
          for (const DO in OO) this._sendRequestSafely(OO[DO])
        }
      }
      _sendRequestSafely(OO, DO) {
        try {
          this._sendRequest(OO, DO)
        } catch (OO) {
          lI.error(OO)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const OO = {},
          DO = {};
        hI(this._queue, (MO => {
          var TO;
          const SO = MO,
            HO = ((SO ? SO.batchKey : null) || SO.url) + (SO.batchGroup ? `:${SO.batchGroup}` : "");
          UM(OO[HO]) && (OO[HO] = pS(pS({}, SO), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), DO[HO] = []), null === (TO = OO[HO].data) || void 0 === TO || TO.push(SO.data), SO.callback && DO[HO].push(SO.callback)
        }));
        for (const MO in DO) {
          const TO = DO[MO];
          TO.length && (OO[MO].callback = OO => {
            for (const DO of TO) DO(OO)
          })
        }
        return this._queue = [], OO
      }
    };
    const rQ = ["retriesPerformedSoFar"];
    var cQ = class {
        constructor(OO) {
          this._instance = OO, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!UM(VD) && "onLine" in VD.navigator) {
            if (this._areWeOnline = VD.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, oI(VD, "online", this._onlineListener), oI(VD, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(OO, DO) {
          let {
            retriesPerformedSoFar: MO
          } = OO, TO = AH(OO, rQ);
          yM(MO) && (TO.url = UQ(TO.url, {
            retry_count: MO
          })), qQ(this._instance, DO ? pS(pS({}, TO), {}, {
            transport: DO
          }) : TO, ((OO, DO) => {
            var SO;
            if (200 !== OO.statusCode && (400 > OO.statusCode || OO.statusCode >= 500)) {
              if ((0 === OO.statusCode ? 3 : 10) > (null != MO ? MO : 0)) return void this._enqueue(pS({
                retriesPerformedSoFar: MO
              }, TO), DO);
              0 === OO.statusCode && lI.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=MO?MO:0} retries.`)
            }
            null === (SO = TO.callback) || void 0 === SO || SO.call(TO, OO)
          }))
        }
        _enqueue(OO, DO) {
          const MO = OO.retriesPerformedSoFar || 0;
          OO.retriesPerformedSoFar = MO + 1;
          const TO = Math.max(function(OO) {
              const DO = 3e3 * Math.pow(2, OO),
                MO = DO / 2,
                TO = Math.min(18e5, DO),
                SO = (Math.random() - .5) * (TO - MO);
              return Math.ceil(TO + SO)
            }(MO), null != DO ? DO : 0),
            SO = Date.now() + TO;
          this._queue.push({
            retryAt: SO,
            requestOptions: OO
          });
          let HO = `Enqueued failed request for retry in ${TO}`;
          navigator.onLine || (HO += " (Browser is offline)"), lI.warn(HO), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const OO = Date.now(),
            DO = [],
            MO = this._queue.filter((MO => OO > MO.retryAt || (DO.push(MO), !1)));
          if (this._queue = DO, MO.length > 0)
            for (const {
                requestOptions: TO
              }
              of MO) this.retriableRequest(TO)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, UM(VD) || (this._onlineListener && (VD.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (VD.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: OO
            }
            of this._queue) try {
            this._instance._send_request(pS(pS({}, OO), {}, {
              callback: wM(OO.data) ? void 0 : OO.callback,
              transport: "sendBeacon"
            }))
          } catch (TO) {
            lI.error(TO)
          }
          this._queue = []
        }
      },
      JQ = class {
        constructor(OO) {
          this._instance = OO, this._updateScrollData = () => {
            var OO, DO, MO, TO;
            this._context || (this._context = {});
            const SO = this.scrollElement(),
              HO = this.scrollY(),
              IO = SO ? Math.max(0, SO.scrollHeight - SO.clientHeight) : 0,
              uO = HO + ((null == SO ? void 0 : SO.clientHeight) || 0),
              kO = (null == SO ? void 0 : SO.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(HO), this._context.maxScrollY = Math.max(HO, null !== (OO = this._context.maxScrollY) && void 0 !== OO ? OO : 0), this._context.maxScrollHeight = Math.max(IO, null !== (DO = this._context.maxScrollHeight) && void 0 !== DO ? DO : 0), this._context.lastContentY = uO, this._context.maxContentY = Math.max(uO, null !== (MO = this._context.maxContentY) && void 0 !== MO ? MO : 0), this._context.maxContentHeight = Math.max(kO, null !== (TO = this._context.maxContentHeight) && void 0 !== TO ? TO : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const OO = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), OO
        }
        startMeasuringScrollPosition() {
          oI(VD, "scroll", this._updateScrollData, {
            capture: !0
          }), oI(VD, "scrollend", this._updateScrollData, {
            capture: !0
          }), oI(VD, "resize", this._updateScrollData)
        }
        scrollElement() {
          var OO;
          if (!this._scrollRoot) return null == VD || null === (OO = VD.document) || void 0 === OO ? void 0 : OO.documentElement;
          {
            const OO = wM(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const MO of OO) {
              var DO;
              const OO = null == VD || null === (DO = VD.document) || void 0 === DO ? void 0 : DO.querySelector(MO);
              if (OO) return OO
            }
          }
        }
        _scrollPosition(OO) {
          var DO, MO;
          const TO = "y" === OO ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const OO = this.scrollElement();
            return OO && OO[TO] || 0
          }
          return VD ? "y" === OO ? VD.scrollY || VD.pageYOffset || (null === (DO = VD.document) || void 0 === DO || null === (DO = DO.documentElement) || void 0 === DO ? void 0 : DO.scrollTop) || 0 : VD.scrollX || VD.pageXOffset || (null === (MO = VD.document) || void 0 === MO || null === (MO = MO.documentElement) || void 0 === MO ? void 0 : MO.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const BQ = OO => Oa(null == OO ? void 0 : OO.config.mask_personal_data_properties, null == OO ? void 0 : OO.config.custom_personal_data_properties, null == OO ? void 0 : OO.config.disable_capture_url_hashes);
    var mQ = class {
        constructor(OO, DO, MO, TO) {
          this._onSessionIdCallback = OO => {
            const DO = this._getStored();
            if (DO && DO.sessionId === OO) return;
            const MO = {
              sessionId: OO,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [wD]: MO
            })
          }, this._instance = OO, this._sessionIdManager = DO, this._persistence = MO, this._sessionSourceParamGenerator = TO || BQ, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[wD]
        }
        getSetOnceProps() {
          var OO;
          const DO = null === (OO = this._getStored()) || void 0 === OO ? void 0 : OO.props;
          return DO ? "r" in DO ? Da(DO, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: DO.referringDomain,
            $pathname: DO.initialPathName,
            utm_source: DO.utm_source,
            utm_campaign: DO.utm_campaign,
            utm_medium: DO.utm_medium,
            utm_content: DO.utm_content,
            utm_term: DO.utm_term
          } : {}
        }
        getSessionProps() {
          const OO = {};
          return hI(BI(this.getSetOnceProps()), ((DO, MO) => {
            "$current_url" === MO && (MO = "url"), OO[`$session_entry_${EM(MO)}`] = DO
          })), OO
        }
      },
      FQ = class {
        on(OO, DO) {
          return this._events[OO] || (this._events[OO] = []), this._events[OO].push(DO), () => {
            this._events[OO] = this._events[OO].filter((OO => OO !== DO))
          }
        }
        emit(OO, DO) {
          for (const MO of this._events[OO] || []) MO(DO);
          for (const MO of this._events["*"] || []) MO(OO, DO)
        }
        constructor() {
          this._events = {}
        }
      };
    const tQ = dI("[SessionId]"),
      oQ = 864e5;
    var vQ = class {
      on(OO, DO) {
        return this._eventEmitter.on(OO, DO)
      }
      constructor(OO, DO, MO) {
        var TO;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new FQ, this._sessionHasBeenIdleTooLong = (OO, DO) => !(!yM(OO) || !yM(DO)) && Math.abs(OO - DO) > this.sessionTimeoutMs, !OO.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === OO.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = OO.config, this._persistence = OO.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = DO || Mu, this._windowIdGenerator = MO || Mu;
        const SO = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * oM(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, tQ.createLogger("session_idle_timeout_seconds"), 1800), OO.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + SO + "_window_id", this._primary_window_exists_storage_key = "ph_" + SO + "_primary_window_exists", this._canUseSessionStorage()) {
          const OO = Uu._parse(this._window_id_storage_key),
            DO = Uu._parse(this._primary_window_exists_storage_key);
          OO && !DO ? this._windowId = OO : Uu._remove(this._window_id_storage_key), Uu._set(this._primary_window_exists_storage_key, !0)
        }(null === (TO = this._config.bootstrap) || void 0 === TO ? void 0 : TO.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(OO) {
        return UM(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(OO), this._sessionId && OO(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((DO => DO !== OO))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Uu._is_supported()
      }
      _setWindowId(OO) {
        OO !== this._windowId && (this._windowId = OO, this._canUseSessionStorage() && Uu._set(this._window_id_storage_key, OO))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Uu._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(OO) {
        const DO = this._lastPersistedActivityTimestamp;
        return !RM(DO) && !RM(OO) && 5e3 > Math.abs(OO - DO)
      }
      _setSessionId(OO, DO, MO) {
        const TO = DO !== this._sessionActivityTimestamp,
          SO = !(OO !== this._sessionId || MO !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = MO, this._sessionActivityTimestamp = DO, this._sessionId = OO, SO && !TO || SO && this._isActivityChangeBelowGranularity(DO) || (this._lastPersistedActivityTimestamp = DO, this._persistence.register({
          [GO]: [DO, OO, MO]
        }))
      }
      _useCrossTabRefreshHardening() {
        var OO;
        const DO = null === (OO = this._config) || void 0 === OO ? void 0 : OO.persistence_save_debounce_ms;
        return yM(DO) && DO > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(GO) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var OO;
        if (RM(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, DO, MO] = this._getSessionId();
        DO === this._sessionId && MO === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [GO]: [this._sessionActivityTimestamp, null !== (OO = this._sessionId) && void 0 !== OO ? OO : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [OO] = this._getSessionId(), DO = yM(OO) ? OO : 0, MO = yM(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(DO, MO)
      }
      _isSessionIdleAfterCrossTabRefresh(OO) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(OO, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const OO = this._persistence.props[GO];
        return wM(OO) && 2 === OO.length && OO.push(OO[0]), OO || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const MO = (OO => {
              const DO = OO.replace(/-/g, "");
              if (32 !== DO.length) throw new Error("Not a valid UUID");
              if ("7" !== DO[12]) throw new Error("Not a UUIDv7");
              return parseInt(DO.substring(0, 12), 16)
            })(OO);
            return MO > DO + 6e4 ? void tQ.error("Bootstrap sessionID cannot be in the future") : MO
          } catch (OO) {
            return void tQ.error("Invalid sessionID in bootstrap", OO)
          }
        }(OO);
        return !UM(MO) && (DO ? this._pendingBootstrapSession = {
          sessionId: OO,
          sessionStartTimestamp: MO
        } : this._setSessionId(OO, (new Date).getTime(), MO), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && VD && (VD.removeEventListener(mD, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Uu._remove(this._primary_window_exists_storage_key)
        }, oI(VD, mD, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const TO = DO || (new Date).getTime(),
          SO = this._sessionId;
        if (MO) this._lastCookieSyncTimestamp = TO;
        else if (RM(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > TO || TO - this._lastCookieSyncTimestamp >= 1e3) {
          var HO, IO;
          null === (HO = (IO = this._persistence).syncCookieProperties) || void 0 === HO || HO.call(IO), this._lastCookieSyncTimestamp = TO
        }
        let [, uO, kO] = this._getSessionId();
        const aO = !UM(SO) && uO !== SO,
          QO = this._freshestActivityTimestamp();
        let LO = this._getWindowId();
        const gO = this._pendingBootstrapSession,
          zO = !!gO && (gO.sessionStartTimestamp > TO + 6e4 || TO - gO.sessionStartTimestamp > oQ),
          EO = gO ? zO : yM(kO) && Math.abs(TO - kO) > oQ;
        let PO = !1,
          xO = aO,
          XO = !uO || !!gO;
        const pO = uO;
        let wO = !XO && !OO && this._sessionHasBeenIdleTooLong(TO, QO);
        if (wO && (wO = this._isSessionIdleAfterCrossTabRefresh(TO), wO || tQ.info("cross-tab refresh kept the session alive", {
            sessionId: uO
          }), [, uO, kO] = this._getSessionId(), wO || (XO = !uO || !!gO)), XO || wO || EO) {
          xO = !1;
          const OO = gO && !zO;
          uO = OO ? gO.sessionId : this._sessionIdGenerator(), LO = this._windowIdGenerator(), tQ.info("new session ID assigned", {
            sessionId: uO,
            windowId: LO,
            bootstrapped: !!OO,
            changeReason: {
              noSessionId: XO,
              activityTimeout: wO,
              sessionPastMaximumLength: EO
            }
          }), kO = OO ? gO.sessionStartTimestamp : TO, this._pendingBootstrapSession = void 0, PO = !0
        } else LO || (LO = this._windowIdGenerator(), PO = !0), xO = xO || uO !== pO, xO && (tQ.info("adopted cross-tab session id", {
          sessionId: uO,
          windowId: LO
        }), PO = !0);
        const CO = yM(QO) && OO && !EO ? QO : TO,
          ZO = yM(kO) ? kO : (new Date).getTime();
        this._setWindowId(LO), this._setSessionId(uO, CO, ZO), OO || this._resetIdleTimer();
        const KO = {
          noSessionId: XO,
          activityTimeout: wO,
          sessionPastMaximumLength: EO,
          crossTabAdoption: xO
        };
        return PO && this._sessionIdChangedHandlers.forEach((OO => OO(uO, LO, KO))), {
          sessionId: uO,
          windowId: LO,
          sessionStartTimestamp: ZO,
          changeReason: PO ? KO : void 0,
          lastActivityTimestamp: QO
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const OO = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: OO
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const VQ = function(OO, DO) {
      if (!OO) return !1;
      const MO = OO.userAgent;
      if (MO && tM(MO, DO)) return !0;
      try {
        const MO = null == OO ? void 0 : OO.userAgentData;
        if ((null == MO ? void 0 : MO.brands) && MO.brands.some((OO => tM(null == OO ? void 0 : OO.brand, DO)))) return !0
      } catch (OO) {}
      return !!OO.webdriver
    };

    function bQ() {
      return (bQ = BM((function*() {
        const OO = null == GD ? void 0 : GD.userAgentData;
        if (null == OO ? void 0 : OO.getHighEntropyValues) try {
          const DO = yield OO.getHighEntropyValues(["model"]), MO = null == DO ? void 0 : DO.model;
          return sM(MO) && MO.length > 0 ? MO : void 0
        } catch (OO) {
          return void lI.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", OO)
        }
      }))).apply(this, arguments)
    }

    function GQ(OO, DO) {
      let MO = `$survey_${DO}/${OO.id}`;
      return OO.current_iteration && OO.current_iteration > 0 && (MO = `$survey_${DO}/${OO.id}/${OO.current_iteration}`), MO
    }

    function nQ(OO) {
      var DO;
      return !!(null === (DO = OO.conditions) || void 0 === DO || null === (DO = DO.events) || void 0 === DO || null === (DO = DO.values) || void 0 === DO ? void 0 : DO.length)
    }
    const OL = (OO, DO) => {
        if (!(OO => {
            try {
              new RegExp(OO)
            } catch (OO) {
              return !1
            }
            return !0
          })(DO)) return !1;
        try {
          return new RegExp(DO).test(OO)
        } catch (OO) {
          return !1
        }
      },
      DL = OO => OO.toLowerCase(),
      ML = {
        exact: (OO, DO) => DO.some((DO => OO.some((OO => DO === OO)))),
        is_not: (OO, DO) => DO.every((DO => OO.every((OO => DO !== OO)))),
        regex: (OO, DO) => DO.some((DO => OO.some((OO => OL(DO, OO))))),
        not_regex: (OO, DO) => DO.every((DO => OO.every((OO => !OL(DO, OO))))),
        icontains: (OO, DO) => DO.map(DL).some((DO => OO.map(DL).some((OO => DO.includes(OO))))),
        not_icontains: (OO, DO) => DO.map(DL).every((DO => OO.map(DL).every((OO => !DO.includes(OO))))),
        gt: (OO, DO) => DO.some((DO => {
          const MO = parseFloat(DO);
          return !isNaN(MO) && OO.some((OO => MO > parseFloat(OO)))
        })),
        lt: (OO, DO) => DO.some((DO => {
          const MO = parseFloat(DO);
          return !isNaN(MO) && OO.some((OO => MO < parseFloat(OO)))
        }))
      };

    function TL(OO, DO) {
      return !OO || Object.entries(OO).every((OO => {
        let [MO, TO] = OO;
        const SO = null == DO ? void 0 : DO[MO];
        if (null == SO) return !1;
        const HO = ML[TO.operator];
        return !!HO && HO(TO.values.map(String), [String(SO)])
      }))
    }

    function SL(OO, DO, MO) {
      return lk({
        distinct_id: OO,
        userPropertiesToSet: DO,
        userPropertiesToSetOnce: MO
      })
    }
    const HL = "custom",
      IL = "i.posthog.com",
      uL = /^\/static\//,
      kL = ["/s/", "/e/", "/i/"];
    var aL = class {
      constructor(OO) {
        this._regionCache = {}, this.instance = OO
      }
      get apiHost() {
        const OO = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === OO ? "https://us.i.posthog.com" : OO
      }
      get flagsApiHost() {
        const OO = this.instance.config.flags_api_host;
        return OO ? OO.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var OO;
        let DO = null === (OO = this.instance.config.ui_host) || void 0 === OO ? void 0 : OO.replace(/\/$/, "");
        return DO || (DO = this.apiHost.replace(`.${IL}`, ".posthog.com")), "https://app.posthog.com" === DO ? "https://us.posthog.com" : DO
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : HL), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(OO) {
        if (!uL.test(OO)) return;
        const DO = this.instance.config.asset_host;
        return "string" == typeof DO && DO.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(OO) {
        const DO = dk(OO);
        return DO ? DO.protocol + "//" + DO.host + DO.pathname : void 0
      }
      _prepareEndpoint(OO, DO, MO) {
        if ("ui" === OO) return MO;
        let TO = MO;
        const SO = this.instance.config.rewriteRequestPath;
        if (SO) {
          var HO;
          const OO = (null === (HO = dk(MO)) || void 0 === HO ? void 0 : HO.href) || MO;
          TO = SO(new URL(OO)).toString()
        }
        if (SO && "api" === OO && kL.some((OO => 0 === DO.indexOf(OO)))) {
          const OO = this._urlKey(TO);
          if (OO) {
            const DO = this.apiHost;
            let MO = this._ingestionEndpoints;
            (null == MO ? void 0 : MO.apiHost) === DO && MO.rewriteRequestPath === SO || (MO = {
              apiHost: DO,
              rewriteRequestPath: SO,
              urls: new Set
            }, this._ingestionEndpoints = MO), MO.urls.add(OO)
          }
        }
        return TO
      }
      isIngestionEndpoint(OO) {
        const DO = this._ingestionEndpoints,
          MO = this._urlKey(OO);
        return (null == DO ? void 0 : DO.apiHost) === this.apiHost && DO.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!MO && DO.urls.has(MO)
      }
      endpointFor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (DO && (DO = "/" === DO[0] ? DO : `/${DO}`), "ui" === OO) return this._prepareEndpoint(OO, DO, this.uiHost + DO);
        if ("flags" === OO) return this._prepareEndpoint(OO, DO, this.flagsApiHost + DO);
        if ("assets" === OO) {
          const MO = this._staticAssetHostOverride(DO);
          if (MO) return this._prepareEndpoint(OO, DO, `${MO}${DO}`)
        }
        if (this.region === HL) return this._prepareEndpoint(OO, DO, this.apiHost + DO);
        const MO = IL + DO;
        switch (OO) {
          case "assets":
            return this._prepareEndpoint(OO, DO, `https://${this.region}-assets.${MO}`);
          case "api":
            return this._prepareEndpoint(OO, DO, `https://${this.region}.${MO}`)
        }
      }
    };
    const QL = dI("[Surveys]"),
      LL = OO => {
        try {
          const DO = (OO => ((OO, DO) => `seenSurvey_${function(OO){return OO.current_iteration&&OO.current_iteration>0?`${OO.id}_${OO.current_iteration}`:OO.id}(DO)}`)(0, OO))(OO);
          if (localStorage.getItem(DO)) return;
          localStorage.setItem(DO, "true")
        } catch (OO) {
          QL.error("Failed to persist survey seen state", OO)
        }
      },
      gL = [wa, Za, Ca],
      zL = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: ea
      },
      EL = dI("[PostHog ExternalIntegrations]"),
      PL = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var xL = class {
      constructor(OO) {
        this._instance = OO
      }
      _loadScript(OO, DO) {
        var MO, TO;
        null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (TO = MO.loadExternalDependency) || void 0 === TO || TO.call(MO, this._instance, OO, (OO => {
          if (OO) return EL.error("failed to load script", OO);
          DO()
        }))
      }
      startIfEnabledOrStop() {
        var OO;
        for (const [SO, HO] of Object.entries(null !== (OO = this._instance.config.integrations) && void 0 !== OO ? OO : {})) {
          var DO, MO, TO;
          HO && !(null === (DO = uM.__PosthogExtensions__) || void 0 === DO || null === (DO = DO.integrations) || void 0 === DO ? void 0 : DO[SO]) && this._loadScript(PL[SO], (() => {
            var OO;
            null === (OO = uM.__PosthogExtensions__) || void 0 === OO || null === (OO = OO.integrations) || void 0 === OO || null === (OO = OO[SO]) || void 0 === OO || OO.start(this._instance)
          })), !HO && (null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (MO = MO.integrations) || void 0 === MO ? void 0 : MO[SO]) && (null === (TO = uM.__PosthogExtensions__) || void 0 === TO || null === (TO = TO.integrations) || void 0 === TO || null === (TO = TO[SO]) || void 0 === TO || TO.stop())
        }
      }
    };
    const XL = "autocapture",
      pL = "featureFlags",
      wL = "logs",
      CL = "surveys";
    var ZL = class {
        constructor(OO) {
          this._instance = OO
        }
        initialize() {}
        get(OO) {
          const DO = this._instance.persistence;
          if ("string" == typeof OO) return null == DO ? void 0 : DO.get_property(OO);
          const MO = {};
          for (const TO of OO) {
            const OO = null == DO ? void 0 : DO.get_property(TO);
            UM(OO) || (MO[TO] = OO)
          }
          return MO
        }
        set(OO, DO) {
          var MO;
          null === (MO = this._instance.persistence) || void 0 === MO || MO.register("string" == typeof OO ? {
            [OO]: DO
          } : OO)
        }
        remove(OO) {
          var DO;
          null === (DO = this._instance.persistence) || void 0 === DO || DO.unregister(OO)
        }
      },
      KL = class {
        constructor(OO) {
          this.instance = OO, this._logger = lI, this.kv = new ZL(OO), this.onEvent = OO => ia(this.instance._addCaptureHook(((DO, MO) => {
            if (MO) try {
              OO({
                event: DO,
                properties: MO.properties
              })
            } catch (OO) {
              this._logger.error("Browser extension event listener failed", OO)
            }
          }))), this.onRemoteConfig = OO => {
            const DO = DO => {
                try {
                  OO(DO)
                } catch (OO) {
                  this._logger.error("Browser extension remote config listener failed", OO)
                }
              },
              MO = this.instance._internalEventEmitter.on("extensionsRemoteConfig", DO);
            return this.instance._lastRemoteConfig && DO(this.instance._lastRemoteConfig), ia(MO)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var OO;
          return null !== (OO = this.instance.get_property("$device_id")) && void 0 !== OO ? OO : this.distinctId
        }
        get deviceId() {
          const OO = this.instance.get_property(sO);
          return "string" == typeof OO ? OO : void 0
        }
        get library() {
          return {
            name: HO.LIB_NAME,
            version: HO.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var OO, DO;
          return null !== (OO = null === (DO = this.instance.persistence) || void 0 === DO ? void 0 : DO.get_initial_props()) && void 0 !== OO ? OO : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var OO, DO, MO, TO, SO;
            const HO = null === (OO = this.instance.sessionManager) || void 0 === OO ? void 0 : OO.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (DO = null == HO ? void 0 : HO.sessionId) && void 0 !== DO ? DO : "",
              windowId: null !== (MO = null == HO ? void 0 : HO.windowId) && void 0 !== MO ? MO : "",
              sessionStartTimestamp: null !== (TO = null == HO ? void 0 : HO.sessionStartTimestamp) && void 0 !== TO ? TO : 0,
              lastActivityTimestamp: null !== (SO = null == HO ? void 0 : HO.lastActivityTimestamp) && void 0 !== SO ? SO : 0
            }
          } catch (OO) {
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
          return CM(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(OO) {
          let DO;
          switch (OO) {
            case pL:
            case "featureFlagsCommon":
              DO = this.instance.featureFlags;
              break;
            case wL:
              DO = this.instance.logs;
              break;
            case CL:
              DO = this.instance.surveys;
              break;
            case XL:
              DO = this.instance.autocapture
          }
          return DO
        }
        capture(OO, DO, MO) {
          MO ? this.instance.capture(OO, DO, {
            timestamp: MO.timestamp,
            uuid: MO.uuid,
            $set: MO.set,
            $set_once: MO.setOnce
          }) : this.instance.capture(OO, DO)
        }
        registerDynamicEventProperties(OO) {
          return ia(this.instance._registerExtensionEventProperties(OO))
        }
        sendRequest(OO) {
          var DO = this;
          return BM((function*(OO) {
            let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var TO;
            const SO = null !== (TO = MO.target) && void 0 !== TO ? TO : "api",
              HO = DO.instance.requestRouter.endpointFor(SO, OO),
              IO = "api" === SO && "/i/v1/logs" === OO,
              uO = {
                method: MO.method,
                url: MO.query ? UQ(HO, MO.query) : HO,
                data: MO.body,
                headers: MO.headers,
                timeout: MO.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: MO.transport,
                compression: MO.compression,
                compressionFallback: "flags" === MO.target && "best-available" === MO.compression ? aM.Base64 : void 0,
                timestampMode: MO.sentAt
              };
            return IO && (uO.batchKey = "logs"), "sendBeacon" === MO.transport ? (DO.instance._send_request(uO), {
              statusCode: 202
            }) : new Promise((OO => {
              uO.callback = OO, DO.instance._send_request(uO)
            }))
          })).apply(this, arguments)
        }
      };
    const UL = {};
    let sL = 0;
    const AL = () => {},
      RL = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      jL = "Surveys module not available",
      eL = "sanitize_properties is deprecated. Use before_send instead",
      yL = "Invalid value for property_denylist config: ",
      iL = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      YL = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      WL = OO => "$" === OO.charAt(0) && !gM(YL, OO),
      fL = /^[A-Za-z0-9_-]{1,400}$/,
      NL = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      lL = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      dL = ["token", "distinct_id", RD],
      qL = "posthog",
      hL = OO => {
        const DO = {};
        return OO && "unset" !== OO ? ("2025-11-30" > OO || (DO.strictMinimumDuration = !0), "2026-05-30" > OO || (DO.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > OO || (DO.streamNetworkBody = !0), "2026-08-30" > OO || (DO.captureJsonLd = !0), DO) : DO
      },
      rL = OO => {
        var DO;
        return pS({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: tI(null == nD ? void 0 : nD.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: AL,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != OO ? OO : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: OM && sM(null == OM ? void 0 : OM.search) && -1 !== OM.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == VD || null === (DO = VD.location) || void 0 === DO ? void 0 : DO.protocol),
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
          on_request_error(OO) {
            lI.error("Bad HTTP status: " + OO.statusCode + " " + OO.text)
          },
          get_device_id: OO => OO,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: BD,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: AL
        }, (OO => ({
          rageclick: OO && OO >= "2026-05-30" ? {
            content_ignorelist: mu,
            ignore_text_selection: !0
          } : !OO || "2025-11-30" > OO || {
            content_ignorelist: !0
          },
          capture_pageview: !OO || "2025-05-24" > OO || "history_change",
          session_recording: hL(OO),
          external_scripts_inject_target: OO && OO >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: OO && OO >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: OO && OO >= "2026-05-30" ? 250 : 0,
          split_storage: !(!OO || "2026-05-30" > OO),
          detect_google_search_app: !(!OO || "2026-05-30" > OO),
          disable_capture_url_hashes: !(!OO || "2026-06-25" > OO),
          cookieWinsOnConflict: !(!OO || "unset" === OO || "2026-08-29" > OO)
        }))(OO))
      },
      cL = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      JL = OO => {
        const DO = {};
        for (const [SO, HO] of cL) UM(OO[SO]) || (DO[HO] = OO[SO]);
        const MO = rI({}, DO, OO),
          TO = OO.__preview_external_dependency_versioned_paths;
        return UM(TO) || (UM(OO.strict_script_versioning) && (MO.strict_script_versioning = !!TO), sM(TO) && UM(OO.asset_host) && (MO.asset_host = TO)), wM(OO.property_blacklist) && (UM(OO.property_denylist) ? MO.property_denylist = OO.property_blacklist : wM(OO.property_denylist) ? MO.property_denylist = [...OO.property_blacklist, ...OO.property_denylist] : lI.error(yL + OO.property_denylist)), MO
      };
    var BL = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(OO) {
          lI.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = OO
        }
      },
      mL = class OO {
        _removeExtension(OO) {
          if (!OO) return;
          const DO = this._extensions.indexOf(OO); - 1 !== DO && this._extensions.splice(DO, 1)
        }
        _replaceExtension(OO, DO) {
          var MO;
          return this._removeExtension(OO), this._extensions.push(DO), null === (MO = DO.initialize) || void 0 === MO || MO.call(DO), DO
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const OO = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!OO && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let DO, MO, TO;
          OO ? (DO = `persistence is set to '${this.config.persistence}'`, MO = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", TO = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (DO = "persistence is disabled (disable_persistence is true)", MO = "on every page load", TO = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${DO} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${MO}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${TO}`)
        }
        _syncCookielessIdentity() {
          const OO = this.persistence;
          if (!OO || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || OO.load(!0);
          const DO = this.get_distinct_id();
          if (!DO || "$posthog_cookieless" === DO) {
            const DO = this.config.get_device_id(Mu());
            this.register({
              distinct_id: DO,
              $device_id: DO
            }), OO.set_property(pD, cD)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var OO, DO;
          return null !== (OO = null === (DO = this.featureFlags) || void 0 === DO ? void 0 : DO.hasLoadedFlags) && void 0 !== OO && OO
        }
        get flagsEndpointWasHit() {
          var OO, DO;
          return null !== (OO = null === (DO = this.featureFlags) || void 0 === DO ? void 0 : DO.hasLoadedFlags) && void 0 !== OO && OO
        }
        constructor() {
          var DO;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new BL, this._personProcessingSetOncePropertiesSent = !1, this.version = HO.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new FQ, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = rL(), this.SentryIntegration = Ak, this.sentryIntegration = OO => function(OO, DO) {
            const MO = sk(OO, DO);
            return {
              name: Uk,
              processEvent: OO => MO(OO)
            }
          }(this, OO), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new JQ(this), this.pageViewManager = new Rk(this), this.rateLimiter = new la(this), this.requestRouter = new aL(this), this.consent = new su(this), this.externalIntegrations = new xL(this);
          const MO = null !== (DO = OO.__defaultExtensionClasses) && void 0 !== DO ? DO : {};
          this.featureFlags = MO.featureFlags && new MO.featureFlags(this), this.toolbar = MO.toolbar && new MO.toolbar(this), this.surveys = MO.surveys && new MO.surveys(this), this.conversations = MO.conversations && new MO.conversations(this), this.logs = MO.logs && new MO.logs(this), this.metrics = MO.metrics && new MO.metrics(this), this.experiments = MO.experiments && new MO.experiments(this), this.exceptions = MO.exceptions && new MO.exceptions(this), this.people = {
            set: (OO, DO, MO) => {
              const TO = sM(OO) ? {
                [OO]: DO
              } : OO;
              this.setPersonProperties(TO), null == MO || MO({})
            },
            set_once: (OO, DO, MO) => {
              const TO = sM(OO) ? {
                [OO]: DO
              } : OO;
              this.setPersonProperties(void 0, TO), null == MO || MO({})
            }
          }, this.on("eventCaptured", (OO => lI.info(`send "${null==OO?void 0:OO.event}"`, OO)))
        }
        init(DO, MO, TO) {
          if (TO && TO !== qL) {
            var SO;
            const HO = null !== (SO = UL[TO]) && void 0 !== SO ? SO : new OO;
            return HO._init(DO, MO, TO), UL[TO] = HO, UL[qL][TO] = HO, HO
          }
          return this._init(DO, MO, TO)
        }
        _init(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            MO = arguments.length > 2 ? arguments[2] : void 0;
          var TO, SO, IO;
          const uO = sM(OO) ? OO.trim() : "";
          if (!uO) return lI.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var kO;
          if (this.__loaded) return uO !== (null === (kO = this.config) || void 0 === kO ? void 0 : kO.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${uO}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = rL(DO.defaults), DO.debug = this._checkLocalStorageForDebug(DO.debug), this._originalUserConfig = DO, this._triggered_notifs = [], DO.person_profiles ? this._initialPersonProfilesConfig = DO.person_profiles : DO.process_person && (this._initialPersonProfilesConfig = DO.process_person);
          const aO = rL(DO.defaults),
            QO = JL(DO),
            LO = rI({}, aO, QO, {
              name: MO,
              token: uO
            });
          ZM(aO.rageclick) && ZM(QO.rageclick) && (LO.rageclick = rI({}, aO.rageclick, QO.rageclick)), ZM(aO.session_recording) && ZM(QO.session_recording) && (LO.session_recording = rI({}, aO.session_recording, QO.session_recording)), this.set_config(LO), this.config.on_xhr_error && lI.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = DO.disable_compression ? void 0 : xa.GZipJS;
          const gO = this._is_persistence_disabled(),
            zO = !this._inCookielessMode();
          if (this.persistence = new Pa(this.config, gO, !0, zO), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Pa(pS(pS({}, this.config), {}, {
              persistence: "sessionStorage"
            }), gO, !1, zO), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !gO && Uu._is_supported()) {
            const OO = Uu._parse(this._sessionRegisteredPropertiesStorageKey);
            wM(OO) && OO.forEach((OO => {
              sM(OO) && this._sessionRegisteredPropKeys.add(OO)
            }))
          } else Uu._remove(this._sessionRegisteredPropertiesStorageKey);
          const EO = pS({}, this.persistence.props),
            PO = pS({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new hQ(((OO, DO) => this._send_retriable_request(OO, DO)), this.config.request_queue_config), this._retryQueue = new cQ(this), this.__request_queue = [];
          const xO = this._inCookielessMode();
          xO || (this.sessionManager = new vQ(this), this.sessionPropsManager = new mQ(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((OO, DO, MO) => {
            ((null == MO ? void 0 : MO.activityTimeout) || (null == MO ? void 0 : MO.sessionPastMaximumLength) || (null == MO ? void 0 : MO.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (lI.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(xO)
          }), 0)) : (lI.info("Initializing extensions synchronously"), this._initExtensions(xO)), HO.DEBUG = HO.DEBUG || this.config.debug, HO.DEBUG && lI.info("Starting in debug mode", {
            this: this,
            config: DO,
            thisC: pS({}, this.config),
            p: EO,
            s: PO
          }), this.config.identity_distinct_id && !(null === (TO = DO.bootstrap) || void 0 === TO ? void 0 : TO.distinctID) && (DO.bootstrap = pS(pS({}, DO.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const XO = null === (SO = DO.bootstrap) || void 0 === SO ? void 0 : SO.distinctID;
          if (this._hasStableInitialDistinctId = !!XO && !AM(XO), null === (IO = DO.bootstrap) || void 0 === IO ? void 0 : IO.distinctID) {
            const OO = DO.bootstrap.distinctID,
              MO = this.get_distinct_id(),
              TO = this.persistence.get_property(pD);
            if (DO.bootstrap.isIdentifiedID && null != MO && MO !== OO && "anonymous" === TO) this.identify(OO);
            else if (DO.bootstrap.isIdentifiedID && null != MO && MO !== OO && "identified" === TO) lI.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const MO = this.config.get_device_id(Mu()),
                TO = DO.bootstrap.isIdentifiedID ? MO : OO;
              this.persistence.set_property(pD, DO.bootstrap.isIdentifiedID ? JD : cD), this.register({
                distinct_id: OO,
                $device_id: TO
              })
            }
          }
          if (xO) this.register_once({
            distinct_id: AD,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const OO = this.config.get_device_id(Mu());
            this.register_once({
              distinct_id: OO,
              $device_id: OO
            }, ""), this.persistence.set_property(pD, cD)
          }
          return oI(VD, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), oI(VD, "pageshow", (() => {
            var OO;
            this._isPageUnloading = !1, this._isShutdown || null === (OO = this._retryQueue) || void 0 === OO || OO.resume()
          })), DO.segment ? Kk(this, (() => this._loaded())) : this._loaded(), CM(this.config._onCapture) && this.config._onCapture !== AL && (lI.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (OO => this.config._onCapture(OO.event, OO)))), this.config.ip && lI.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return bQ.apply(this, arguments)
          }().then((OO => {
            OO && this.register({
              [AO]: OO
            })
          })).catch(AL), this
        }
        _isSharedExtension(OO) {
          const DO = OO;
          return sM(DO.name) && CM(DO.setup)
        }
        _enrollExtension(OO, DO) {
          var MO = this;
          this._isSharedExtension(OO) ? DO.push(BM((function*() {
            try {
              yield OO.setup(MO._getBrowserClientAdapter())
            } catch (MO) {
              lI.error(`Failed to set up extension "${OO.name}"`, MO);
              try {
                var DO;
                yield null === (DO = OO.dispose) || void 0 === DO ? void 0 : DO.call(OO)
              } catch (DO) {
                lI.error(`Failed to dispose extension "${OO.name}"`, DO)
              }
            }
          }))) : this._extensions.push(OO)
        }
        _enrollFeatureFlags() {
          var DO, MO, TO, SO = this;
          const HO = null !== (DO = null === (MO = this.config.__extensionClasses) || void 0 === MO ? void 0 : MO.featureFlags) && void 0 !== DO ? DO : null === (TO = OO.__defaultExtensionClasses) || void 0 === TO ? void 0 : TO.featureFlags;
          var IO, uO, kO;
          if (HO)
            if (this.featureFlags && this.featureFlags instanceof HO || (null === (IO = this._featureFlagsReloadingUnsubscribe) || void 0 === IO || IO.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new HO(this)), CM(this.featureFlags.onReloading) && CM(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const OO = this.featureFlags;
                BM((function*() {
                  try {
                    yield OO.setup(SO._getBrowserClientAdapter())
                  } catch (DO) {
                    lI.error("Failed to set up feature flags", DO);
                    const TO = SO._featureFlagsReloadingUnsubscribe;
                    SO._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == TO || TO()
                    } catch (OO) {
                      lI.error("Failed to unsubscribe feature flag reloading", OO)
                    }
                    try {
                      yield OO.dispose()
                    } catch (OO) {
                      lI.error("Failed to dispose feature flags", OO)
                    }
                  }
                }))()
              }
            } else null === (uO = (kO = this.featureFlags).initialize) || void 0 === uO || uO.call(kO)
        }
        _initExtensions(DO) {
          const MO = performance.now(),
            TO = pS(pS({}, OO.__defaultExtensionClasses), this.config.__extensionClasses),
            SO = [];
          var HO, IO, uO, kO, aO, QO, LO, gO;
          TO.exceptions && this._extensions.push(this.exceptions = null !== (HO = this.exceptions) && void 0 !== HO ? HO : new TO.exceptions(this)), TO.historyAutocapture && this._extensions.push(this.historyAutocapture = new TO.historyAutocapture(this)), TO.tracingHeaders && this._extensions.push(this.tracingHeaders = new TO.tracingHeaders(this)), TO.siteApps && this._extensions.push(this.siteApps = new TO.siteApps(this)), TO.sessionRecording && !DO && this._extensions.push(this.sessionRecording = new TO.sessionRecording(this)), this.config.disable_scroll_properties || SO.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), TO.autocapture && this._enrollExtension(this.autocapture = new TO.autocapture(this), SO), TO.surveys && this._enrollExtension(this.surveys = null !== (IO = this.surveys) && void 0 !== IO ? IO : new TO.surveys(this), SO), TO.logs && this._enrollExtension(this.logs = null !== (uO = this.logs) && void 0 !== uO ? uO : new TO.logs(this), SO), TO.metrics && this._extensions.push(this.metrics = null !== (kO = this.metrics) && void 0 !== kO ? kO : new TO.metrics(this)), TO.conversations && this._extensions.push(this.conversations = null !== (aO = this.conversations) && void 0 !== aO ? aO : new TO.conversations(this)), TO.productTours && this._extensions.push(this.productTours = new TO.productTours(this)), TO.heatmaps && this._extensions.push(this.heatmaps = new TO.heatmaps(this)), TO.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new TO.webVitalsAutocapture(this)), TO.exceptionObserver && this._extensions.push(this.exceptionObserver = new TO.exceptionObserver(this)), TO.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new TO.deadClicksAutocapture(this, wk)), TO.toolbar && this._extensions.push(this.toolbar = null !== (QO = this.toolbar) && void 0 !== QO ? QO : new TO.toolbar(this)), TO.experiments && this._extensions.push(this.experiments = null !== (LO = this.experiments) && void 0 !== LO ? LO : new TO.experiments(this)), TO.webMCP && this._extensions.push(this.webMCP = null !== (gO = this.webMCP) && void 0 !== gO ? gO : new TO.webMCP(this)), this._extensions.forEach((OO => {
            OO.initialize && SO.push((() => {
              var DO;
              null === (DO = OO.initialize) || void 0 === DO || DO.call(OO)
            }))
          })), SO.push((() => {
            if (this._pendingRemoteConfig) {
              const OO = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((DO => {
                var MO;
                return null === (MO = DO.onRemoteConfig) || void 0 === MO ? void 0 : MO.call(DO, OO)
              }))
            }
          })), this._processInitTaskQueue(SO, MO)
        }
        _processInitTaskQueue(OO, DO) {
          for (; OO.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - DO >= 30 && OO.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(OO, DO)
            }), 0));
            const MO = OO.shift();
            if (MO) try {
              MO()
            } catch (OO) {
              lI.error("Error initializing extension:", OO)
            }
          }
          const MO = Math.round(performance.now() - DO);
          this.register_for_session({
            [jD]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [eD]: MO
          }), this.config.__preview_deferred_init_extensions && lI.info(`PostHog extensions initialized (${MO}ms)`)
        }
        _onRemoteConfig(OO) {
          if (!nD || !nD.body) return lI.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(OO)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = OO), this._lastRemoteConfig = OO, this.compression = void 0, OO.ok) {
            var DO;
            const MO = OO.config;
            MO.supportedCompression && !this.config.disable_compression && (this.compression = gM(MO.supportedCompression, xa.GZipJS) ? xa.GZipJS : gM(MO.supportedCompression, xa.Base64) ? xa.Base64 : void 0), (null === (DO = MO.analytics) || void 0 === DO ? void 0 : DO.endpoint) && (this.analyticsDefaultEndpoint = MO.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : BD
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", OO), this._extensions.forEach((DO => {
            var MO;
            return null === (MO = DO.onRemoteConfig) || void 0 === MO ? void 0 : MO.call(DO, OO)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (OO) {
            lI.critical("`loaded` function failed", OO)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == OM ? void 0 : OM.hostname)) {
            const OO = OM.hostname,
              DO = this.config.internal_or_test_user_hostname;
            ("string" == typeof DO ? OO === DO : DO.test(OO)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new qa(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var OO;
          this.is_capturing() && this.config.request_batching && (null === (OO = this._requestQueue) || void 0 === OO || OO.enable())
        }
        _dom_loaded() {
          this.is_capturing() && qI(this.__request_queue, (OO => this._send_retriable_request(OO))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var OO, DO, MO, TO, SO, HO;
          this._isPageUnloading = !0, null === (OO = this.surveys) || void 0 === OO || null === (DO = OO.handlePageUnload) || void 0 === DO || DO.call(OO), null === (MO = this.metrics) || void 0 === MO || MO.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(tD), null === (TO = this.logs) || void 0 === TO || TO.flushLogs("sendBeacon"), null === (SO = this._requestQueue) || void 0 === SO || SO.unload(), null === (HO = this._retryQueue) || void 0 === HO || HO.unload()) : this._shouldCapturePageleave() && this.capture(tD, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(OO) {
          qQ(this, OO)
        }
        _send_retriable_request(OO, DO) {
          this._retryQueue ? this._retryQueue.retriableRequest(OO, DO) : this._send_request(DO ? pS(pS({}, OO), {}, {
            transport: DO
          }) : OO)
        }
        _execute_array(OO) {
          sL++;
          try {
            let DO;
            const MO = [],
              TO = [],
              SO = [];
            qI(OO, (OO => {
              if (OO)
                if (DO = OO[0], wM(DO)) SO.push(OO);
                else if (CM(OO)) try {
                OO.call(this)
              } catch (DO) {
                lI.error("Error executing queued PostHog call", OO, DO)
              } else wM(OO) && "alias" === DO ? MO.push(OO) : wM(OO) && -1 !== DO.indexOf("capture") && CM(this[DO]) ? SO.push(OO) : TO.push(OO)
            }));
            const HO = function(OO, DO) {
              qI(OO, (function(OO) {
                try {
                  if (wM(OO[0])) {
                    let MO = DO;
                    hI(OO, (function(OO) {
                      MO = MO[OO[0]].apply(MO, OO.slice(1))
                    }))
                  } else DO[OO[0]].apply(DO, OO.slice(1))
                } catch (DO) {
                  lI.error("Error executing queued PostHog call", OO, DO)
                }
              }))
            };
            HO(MO, this), HO(TO, this), HO(SO, this)
          } finally {
            sL--
          }
        }
        push(DO) {
          if (sL > 0 && wM(DO) && sM(DO[0])) {
            const MO = OO.prototype[DO[0]];
            CM(MO) && MO.apply(this, DO.slice(1))
          } else this._execute_array([DO])
        }
        get _facebookClickIdChannel() {
          return {
            property: eO,
            persistenceKey: yO,
            cookieName: "_fbc",
            pattern: NL,
            register: (OO, DO) => {
              var MO;
              return null === (MO = this.persistence) || void 0 === MO ? void 0 : MO.register({
                [yO]: {
                  value: OO,
                  delivered: DO
                }
              })
            },
            unregister: () => {
              var OO;
              return null === (OO = this.persistence) || void 0 === OO ? void 0 : OO.unregister(yO)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: iO,
            persistenceKey: YO,
            cookieName: "_fbp",
            pattern: lL,
            register: (OO, DO) => {
              var MO;
              return null === (MO = this.persistence) || void 0 === MO ? void 0 : MO.register({
                [YO]: {
                  value: OO,
                  delivered: DO
                }
              })
            },
            unregister: () => {
              var OO;
              return null === (OO = this.persistence) || void 0 === OO ? void 0 : OO.unregister(YO)
            }
          }
        }
        _getPersistedMetaIdentifier(OO) {
          var DO;
          const MO = null === (DO = this.persistence) || void 0 === DO ? void 0 : DO.get_property(OO.persistenceKey);
          return sM(MO) && OO.pattern.test(MO) ? {
            value: MO,
            delivered: !1
          } : ZM(MO) && sM(MO.value) && OO.pattern.test(MO.value) ? {
            value: MO.value,
            delivered: !0 === MO.delivered
          } : void 0
        }
        _storeMetaIdentifier(OO, DO, MO) {
          return DO === (null == MO ? void 0 : MO.value) ? {
            value: DO,
            pending: !MO.delivered
          } : (OO.register(DO, !1), {
            value: DO,
            pending: !0
          })
        }
        _readMetaCookie(OO) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const DO = VI(OO.cookieName);
          return sM(DO) && OO.pattern.test(DO) ? DO : void 0
        }
        _updateFacebookClickId(OO, DO, MO, TO) {
          if (!this.persistence) return;
          const SO = this._facebookClickIdChannel;
          this.persistence.refreshKey(SO.persistenceKey);
          const HO = this._getPersistedMetaIdentifier(SO);
          if (TO) return void SO.unregister();
          if (MO) return sM(DO) && NL.test(DO) ? this._storeMetaIdentifier(SO, DO, HO) : void SO.unregister();
          const IO = sM(OO) && fL.test(OO) ? OO : void 0,
            uO = this._readMetaCookie(SO);
          return uO && ((OO, DO, MO) => {
            const TO = OO.split(".");
            if (DO) return TO[3] === DO;
            if (!MO) return !0;
            const SO = MO.value.split(".");
            return TO[3] === SO[3] || Number(TO[2]) > Number(SO[2])
          })(uO, IO, HO) ? this._storeMetaIdentifier(SO, uO, HO) : IO ? (null == HO ? void 0 : HO.value.split(".")[3]) === IO ? {
            value: HO.value,
            pending: !HO.delivered
          } : this._storeMetaIdentifier(SO, `fb.1.${Date.now()}.${IO}`, HO) : HO ? {
            value: HO.value,
            pending: !HO.delivered
          } : void 0
        }
        _updateFacebookBrowserId(OO, DO, MO) {
          if (!this.persistence) return;
          const TO = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(TO.persistenceKey);
          const SO = this._getPersistedMetaIdentifier(TO);
          if (MO) return void TO.unregister();
          if (DO) return sM(OO) && lL.test(OO) ? this._storeMetaIdentifier(TO, OO, SO) : void TO.unregister();
          const HO = this._readMetaCookie(TO);
          return HO ? this._storeMetaIdentifier(TO, HO, SO) : SO ? {
            value: SO.value,
            pending: !SO.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(OO, DO) {
          if (!this.persistence) return;
          this.persistence.refreshKey(OO.persistenceKey);
          const MO = this._getPersistedMetaIdentifier(OO);
          (null == MO ? void 0 : MO.value) !== DO || MO.delivered || OO.register(DO, !0)
        }
        capture(OO, DO, MO) {
          var TO, SO;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void lI.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (UM(OO) || !sM(OO)) return void lI.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === OO && this._inCookielessMode()) return;
          const HO = !this.config.opt_out_useragent_filter && this._is_bot();
          if (HO && !this.config.__preview_capture_bot_pageviews) return;
          const IO = (null == MO ? void 0 : MO.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == IO ? void 0 : IO.isRateLimited) return void lI.critical("This capture call is ignored due to client rate limiting.");
          let uO;
          (null == DO ? void 0 : DO.$current_url) && !sM(null == DO ? void 0 : DO.$current_url) && (lI.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == DO || delete DO.$current_url), "$exception" !== OO || (null == MO ? void 0 : MO._originatedFromCaptureException) || lI.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (uO = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const kO = new Date,
            aO = (null == MO ? void 0 : MO.timestamp) || kO,
            QO = kS(null == MO ? void 0 : MO.uuid, Mu);
          let LO = {
            uuid: QO,
            event: OO,
            properties: this.calculateEventProperties(OO, DO || {}, aO, QO)
          };
          "$pageview" === OO && this.config.__preview_capture_bot_pageviews && HO && (LO.event = "$bot_pageview", LO.properties.$browser_type = "bot"), IO && (LO.properties.$lib_rate_limit_remaining_tokens = IO.remainingTokens);
          const gO = "$feature_flag_called" === OO && !1 === LO.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == MO ? void 0 : MO.$set) && !gO && (LO.$set = null == MO ? void 0 : MO.$set);
          const zO = ZM(null == DO ? void 0 : DO.$set) ? DO.$set : void 0,
            EO = wM(null == DO ? void 0 : DO.$unset) ? DO.$unset : [],
            PO = (null == MO ? void 0 : MO.$unset) || [],
            xO = OO => {
              var DO;
              const TO = !!(null == MO ? void 0 : MO.$set) && OO in MO.$set;
              return {
                hasProvided: TO || !!zO && OO in zO,
                provided: TO ? null == MO || null === (DO = MO.$set) || void 0 === DO ? void 0 : DO[OO] : null == zO ? void 0 : zO[OO],
                unset: -1 !== EO.indexOf(OO) || -1 !== PO.indexOf(OO)
              }
            },
            XO = xO(eO),
            pO = xO(iO),
            wO = [{
              channel: this._facebookClickIdChannel,
              hasProvided: XO.hasProvided,
              update: this._updateFacebookClickId(null == uO ? void 0 : uO.fbclid, XO.provided, XO.hasProvided, XO.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: pO.hasProvided,
              update: this._updateFacebookBrowserId(pO.provided, pO.hasProvided, pO.unset)
            }];
          for (const {
              channel: eO,
              hasProvided: iO,
              update: YO
            }
            of wO) YO && !0 === LO.properties.$process_person_profile && YO.pending && !iO && !gO && (LO.$set = pS({
            [eO.property]: YO.value
          }, LO.$set));
          const CO = null == MO ? void 0 : MO.$unset;
          CO && (LO.$unset = CO);
          const ZO = gO ? void 0 : this._calculate_set_once_properties(null == MO ? void 0 : MO.$set_once, OO !== vD, OO === oD);
          if (ZO && (LO.$set_once = ZO), (null == MO ? void 0 : MO._noTruncate) || (KO = this.config.properties_string_max_length, LO = function(OO, DO) {
              const MO = new Set;
              return function OO(TO, SO) {
                if (TO !== Object(TO)) return DO ? DO(TO) : TO;
                if (MO.has(TO)) return;
                let HO;
                if (MO.add(TO), wM(TO)) HO = [], qI(TO, (DO => {
                  HO.push(OO(DO))
                }));
                else {
                  const DO = {};
                  hI(lM(TO) ? mI(TO) : TO, ((TO, SO) => {
                    MO.has(TO) || (DO[SO] = OO(TO, SO))
                  })), HO = DO
                }
                return HO
              }(OO)
            }(LO, (OO => sM(OO) ? OO.slice(0, KO) : OO))), LO.timestamp = aO, UM(null == MO ? void 0 : MO.timestamp) || (LO.properties.$event_time_override_provided = !0, LO.properties.$event_time_override_system_time = kO), gO && (LO.properties = function(OO) {
              let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const MO = {},
                TO = DO => {
                  void 0 !== OO[DO] && (MO[DO] = OO[DO])
                };
              return PH.forEach(TO), DO.forEach(TO), MO
            }(LO.properties, dL)), OO === Ua || OO === sa) {
            const MO = null == DO ? void 0 : DO[Aa],
              TO = null == DO ? void 0 : DO[Ra];
            LL({
              id: MO,
              current_iteration: TO
            }), LO.$set = pS(pS({}, LO.$set), {}, {
              [GQ({
                id: MO,
                current_iteration: TO
              }, OO === sa ? "responded" : "dismissed")]: !0
            })
          } else OO === Ka && (LO.$set = pS(pS({}, LO.$set), {}, {
            [ja]: (new Date).toISOString()
          }));
          var KO;
          if (OO === Ya) {
            const OO = null == DO ? void 0 : DO[fa];
            OO && (LO.$set = pS(pS({}, LO.$set), {}, {
              [`${Wa}/${OO}`]: (new Date).toISOString()
            }))
          }
          const UO = pS(pS({}, LO.properties.$set), LO.$set);
          if (KM(UO) || this.setPersonPropertiesForFlags(UO), !jM(this.config.before_send)) {
            const OO = this._runBeforeSend(LO);
            if (!OO) return;
            LO = OO, LO.uuid = kS(LO.uuid, Mu)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && WL(OO) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const sO = wO.filter((OO => {
            let {
              channel: DO,
              update: MO
            } = OO;
            var TO, SO, HO;
            const IO = null !== (TO = null === (SO = LO.$set) || void 0 === SO ? void 0 : SO[DO.property]) && void 0 !== TO ? TO : ZM(null === (HO = LO.properties) || void 0 === HO ? void 0 : HO.$set) ? LO.properties.$set[DO.property] : void 0;
            return (null == MO ? void 0 : MO.pending) && IO === MO.value
          }));
          this._internalEventEmitter.emit("eventCaptured", LO);
          const AO = null !== (TO = null == MO ? void 0 : MO._url) && void 0 !== TO ? TO : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            RO = "recordings" === (null == MO ? void 0 : MO._batchKey) || /\/s\/(?:\?|$)/.test(AO),
            jO = pS(pS(pS({
              method: "POST",
              url: AO,
              data: LO,
              compression: "best-available",
              preferSyncCompression: null == MO ? void 0 : MO.send_instantly,
              timestampMode: RO ? "body" : "capture-body",
              batchKey: null == MO ? void 0 : MO._batchKey
            }, RO && (null === (SO = LO.properties) || void 0 === SO ? void 0 : SO.$session_id) ? {
              batchGroup: LO.properties.$session_id + (LO.properties.$window_id ? `-${LO.properties.$window_id}` : "")
            } : {}), (null == MO ? void 0 : MO.transport) ? {
              transport: MO.transport
            } : {}), sO.length ? {
              fireCallbackOnDrop: !0,
              callback: OO => {
                if (OO.statusCode >= 200 && 300 > OO.statusCode)
                  for (const {
                      channel: DO,
                      update: MO
                    }
                    of sO) this._markMetaIdentifierDelivered(DO, MO.value)
              }
            } : {});
          if (!this.config.request_batching || MO && !(null == MO ? void 0 : MO._batchKey) || (null == MO ? void 0 : MO.send_instantly)) {
            var yO;
            let OO;
            !jO.transport && !jO.callback && KM(null !== (yO = this.config.request_headers) && void 0 !== yO ? yO : {}) && this._isPageUnloading && (OO = "sendBeacon"), this._send_retriable_request(jO, OO)
          } else this._requestQueue.enqueue(jO);
          return LO
        }
        _addCaptureHook(OO) {
          return this.on("eventCaptured", (DO => OO(DO.event, DO)))
        }
        getExtension(OO) {
          var DO;
          return null === (DO = this._browserClientAdapter) || void 0 === DO ? void 0 : DO.getExtension(OO)
        }
        _getBrowserClientAdapter() {
          var OO;
          return null !== (OO = this._browserClientAdapter) && void 0 !== OO ? OO : this._browserClientAdapter = new KL(this)
        }
        _registerExtensionEventProperties(OO) {
          this._extensionEventPropertyProducers.push(OO);
          let DO = !0;
          return () => {
            if (!DO) return;
            DO = !1;
            const MO = this._extensionEventPropertyProducers.indexOf(OO); - 1 !== MO && this._extensionEventPropertyProducers.splice(MO, 1)
          }
        }
        _processCookieIdentityChange() {
          let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var DO, MO, TO;
          return !!(null === (DO = this.persistence) || void 0 === DO ? void 0 : DO.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (TO = this.sessionPersistence) || void 0 === TO || TO.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (MO = this.featureFlags) || void 0 === MO || MO.reset(), OO && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(OO, DO, MO, TO, HO) {
          if (MO = MO || new Date, !this.persistence || !this.sessionPersistence) return DO;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const IO = HO ? void 0 : this.persistence.remove_event_timer(OO);
          let uO = pS({}, DO);
          if (uO.token = this.config.token, uO.$config_defaults = this.config.defaults, this._inCookielessMode() && (uO[RD] = !0), "$snapshot" === OO) {
            const OO = pS(pS({}, this.persistence.properties()), this.sessionPersistence.properties());
            return uO.distinct_id = OO.distinct_id, (!sM(uO.distinct_id) && !eM(uO.distinct_id) || AM(uO.distinct_id)) && lI.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), uO
          }
          const kO = function(OO, DO, MO) {
            let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var HO, IO, uO, kO;
            if (!HM) return {};
            const aO = OO ? [...ck, ...DO || []] : [],
              [QO, LO] = VT(HM),
              [gO, zO] = function(OO) {
                for (let DO = 0; OS.length > DO; DO++) {
                  const [MO, TO, SO] = OS[DO], HO = OO.match(MO);
                  if (HO) {
                    const DO = SO && OO.match(SO) || HO;
                    return [TO, (null == DO ? void 0 : DO[1]) || ""]
                  }
                }
                return ["", ""]
              }(HM),
              EO = function() {
                const OO = "u" > typeof navigator ? navigator : void 0;
                return (null == OO ? void 0 : OO.brave) ? {
                  brave: !0
                } : {}
              }(),
              PO = {};
            UM(MO) || (PO.detectGoogleSearchApp = MO);
            const xO = {},
              XO = null === (HO = navigator) || void 0 === HO || null === (HO = HO.userAgentData) || void 0 === HO ? void 0 : HO.platform,
              pO = null === (IO = navigator) || void 0 === IO ? void 0 : IO.maxTouchPoints,
              wO = null == VD || null === (uO = VD.screen) || void 0 === uO ? void 0 : uO.width,
              CO = null == VD || null === (kO = VD.screen) || void 0 === kO ? void 0 : kO.height,
              ZO = null == VD ? void 0 : VD.devicePixelRatio;
            UM(XO) || (xO.userAgentDataPlatform = XO), UM(pO) || (xO.maxTouchPoints = pO), UM(wO) || (xO.screenWidth = wO), UM(CO) || (xO.screenHeight = CO), UM(ZO) || (xO.devicePixelRatio = ZO);
            const KO = rI(BI({
              $os: QO,
              $os_version: LO,
              $browser: FT(HM, navigator.vendor, EO, PO),
              $webview_app: gO,
              $webview_app_version: zO,
              $device: bT(HM),
              $device_type: GT(HM, xO),
              $timezone: Yk(),
              $timezone_offset: Ma()
            }), {
              $current_url: hk(TO ? QS(null == OM ? void 0 : OM.href) : null == OM ? void 0 : OM.href, aO, Bk),
              $host: null == OM ? void 0 : OM.host,
              $pathname: null == OM ? void 0 : OM.pathname,
              $raw_user_agent: HM.length > 1e3 ? HM.substring(0, 997) + "..." : HM,
              $browser_version: oT(HM, navigator.vendor, EO, PO),
              $browser_language: Vk(),
              $browser_language_prefix: bk(),
              $screen_height: null == VD ? void 0 : VD.screen.height,
              $screen_width: null == VD ? void 0 : VD.screen.width,
              $viewport_height: null == VD ? void 0 : VD.innerHeight,
              $viewport_width: null == VD ? void 0 : VD.innerWidth,
              $lib: SO.LIB_NAME,
              $lib_version: SO.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return SO.SDK_DIST_CHANNEL && (KO.$sdk_dist_channel = SO.SDK_DIST_CHANNEL), KO
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: OO,
              windowId: DO
            } = this.sessionManager.checkAndGetSessionAndWindowId(HO, MO.getTime(), !0);
            uO.$session_id = OO, uO.$window_id = DO
          }
          this.sessionPropsManager && rI(uO, this.sessionPropsManager.getSessionProps());
          try {
            var aO;
            if (this.sessionRecording) {
              const DO = this.sessionRecording.sdkDebugProperties,
                MO = !this._replayDebugPropertiesPaused && WL(OO);
              for (const OO in DO)(MO || gM(iL, OO)) && (uO[OO] = DO[OO])
            }
            uO.$sdk_debug_retry_queue_size = null === (aO = this._retryQueue) || void 0 === aO ? void 0 : aO.length
          } catch (OO) {
            uO.$sdk_debug_error_capturing_properties = String(OO)
          }
          let QO;
          if (this.requestRouter.region === HL && (uO.$lib_custom_api_host = this.config.api_host), QO = "$pageview" !== OO || HO ? "$pageleave" !== OO || HO ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(MO) : this.pageViewManager.doPageView(MO, TO), uO = rI(uO, QO), "$pageview" === OO && nD && (uO.title = nD.title), !UM(IO)) {
            const OO = MO.getTime() - IO;
            uO.$duration = parseFloat((OO / 1e3).toFixed(3))
          }
          HM && this.config.opt_out_useragent_filter && (uO.$browser_type = this._is_bot() ? "bot" : "browser");
          const LO = this.persistence.properties(),
            gO = this.sessionPersistence.properties(),
            zO = uO.$groups,
            EO = LO.$groups;
          ZM(zO) && !KM(zO) && (uO.$groups = pS(pS({}, ZM(EO) ? EO : {}), zO)), hI(["$referrer", "$referring_domain"], (OO => {
            OO in LO && delete gO[OO]
          }));
          const PO = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const SO of this._extensionEventPropertyProducers.slice()) try {
              rI(PO, SO())
            } catch (OO) {
              lI.error("Failed to produce browser extension event properties", OO)
            }
          uO = rI({}, kO, LO, gO, pS(pS({}, PO), uO)), uO.$is_identified = this._isIdentified(), wM(this.config.property_denylist) ? hI(this.config.property_denylist, (function(OO) {
            delete uO[OO]
          })) : lI.error(yL + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const xO = this.config.sanitize_properties;
          xO && (lI.error(eL), uO = xO(uO, OO));
          const XO = this._hasPersonProcessing();
          return uO.$process_person_profile = XO, XO && !HO && this._requirePersonProcessing("_calculate_event_properties"), uO
        }
        _calculate_set_once_properties(OO) {
          let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var TO;
          if (!this.persistence || !this._hasPersonProcessing()) return OO;
          if (this._personProcessingSetOncePropertiesSent && !MO) return OO;
          const SO = this.persistence.get_initial_props(),
            HO = null === (TO = this.sessionPropsManager) || void 0 === TO ? void 0 : TO.getSetOnceProps();
          let IO = rI({}, SO, HO || {}, OO || {});
          const uO = this.config.sanitize_properties;
          return uO && (lI.error(eL), IO = uO(IO, "$set_once")), DO && (this._personProcessingSetOncePropertiesSent = !0), KM(IO) ? void 0 : IO
        }
        register(OO, DO) {
          var MO;
          null === (MO = this.persistence) || void 0 === MO || MO.register(OO, DO)
        }
        register_once(OO, DO, MO) {
          var TO;
          null === (TO = this.persistence) || void 0 === TO || TO.register_once(OO, DO, MO)
        }
        register_for_session(OO) {
          var DO, MO;
          null === (DO = this.persistence) || void 0 === DO || DO.syncCookieProperties(), this._processCookieIdentityChange(), null === (MO = this.sessionPersistence) || void 0 === MO || MO.register(OO), Object.keys(OO).forEach((OO => this._sessionRegisteredPropKeys.add(OO))), this._persistSessionRegisteredPropKeys()
        }
        unregister(OO) {
          var DO;
          null === (DO = this.persistence) || void 0 === DO || DO.unregister(OO)
        }
        unregister_for_session(OO) {
          var DO;
          null === (DO = this.sessionPersistence) || void 0 === DO || DO.unregister(OO), this._sessionRegisteredPropKeys.delete(OO), this._persistSessionRegisteredPropKeys()
        }
        _register_single(OO, DO) {
          this.register({
            [OO]: DO
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((OO => {
            var DO;
            null === (DO = this.sessionPersistence) || void 0 === DO || DO.unregister(OO)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var OO;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (OO = this.sessionPersistence) || void 0 === OO ? void 0 : OO._disabled) || !Uu._is_supported()) return void Uu._remove(this._sessionRegisteredPropertiesStorageKey);
          const DO = [];
          this._sessionRegisteredPropKeys.forEach((OO => DO.push(OO))), DO.length > 0 ? Uu._set(this._sessionRegisteredPropertiesStorageKey, DO) : Uu._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(OO, DO) {
          var MO;
          return null === (MO = this.featureFlags) || void 0 === MO ? void 0 : MO.getFeatureFlag(OO, DO)
        }
        getFeatureFlagPayload(OO) {
          var DO;
          return null === (DO = this.featureFlags) || void 0 === DO ? void 0 : DO.getFeatureFlagPayload(OO)
        }
        getFeatureFlagResult(OO, DO) {
          var MO;
          return null === (MO = this.featureFlags) || void 0 === MO ? void 0 : MO.getFeatureFlagResult(OO, DO)
        }
        getAllFeatureFlags() {
          var OO, DO;
          return null !== (OO = null === (DO = this.featureFlags) || void 0 === DO ? void 0 : DO.getAllFeatureFlags()) && void 0 !== OO ? OO : []
        }
        isFeatureEnabled(OO, DO) {
          var MO, TO;
          return null !== (MO = null === (TO = this.featureFlags) || void 0 === TO ? void 0 : TO.isFeatureEnabled(OO, DO)) && void 0 !== MO ? MO : null == DO ? void 0 : DO.defaultValue
        }
        reloadFeatureFlags() {
          var OO;
          null === (OO = this.featureFlags) || void 0 === OO || OO.reloadFeatureFlags()
        }
        updateFlags(OO, DO, MO) {
          var TO;
          null === (TO = this.featureFlags) || void 0 === TO || TO.updateFlags(OO, DO, MO)
        }
        updateEarlyAccessFeatureEnrollment(OO, DO, MO) {
          var TO;
          null === (TO = this.featureFlags) || void 0 === TO || TO.updateEarlyAccessFeatureEnrollment(OO, DO, MO)
        }
        getEarlyAccessFeatures(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            MO = arguments.length > 2 ? arguments[2] : void 0;
          var TO;
          return null === (TO = this.featureFlags) || void 0 === TO ? void 0 : TO.getEarlyAccessFeatures(OO, DO, MO)
        }
        on(OO, DO) {
          return this._internalEventEmitter.on(OO, DO)
        }
        onFeatureFlags(OO) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(OO) : (OO([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(OO) {
          return this.surveys ? this.surveys.onSurveysLoaded(OO) : (OO([], {
            isLoaded: !1,
            error: jL
          }), () => {})
        }
        onSessionId(OO) {
          var DO, MO;
          return null !== (DO = null === (MO = this.sessionManager) || void 0 === MO ? void 0 : MO.onSessionId(OO)) && void 0 !== DO ? DO : () => {}
        }
        getSurveys(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(OO, DO) : OO([], {
            isLoaded: !1,
            error: jL
          })
        }
        getActiveMatchingSurveys(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(OO, DO) : OO([], {
            isLoaded: !1,
            error: jL
          })
        }
        onActiveMatchingSurveysChanged(OO) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(OO) : (OO([], {
            isLoaded: !1,
            error: jL
          }), () => {})
        }
        renderSurvey(OO, DO) {
          var MO;
          null === (MO = this.surveys) || void 0 === MO || MO.renderSurvey(OO, DO)
        }
        displaySurvey(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zL;
          var MO;
          null === (MO = this.surveys) || void 0 === MO || MO.displaySurvey(OO, DO)
        }
        cancelPendingSurvey(OO) {
          var DO;
          null === (DO = this.surveys) || void 0 === DO || DO.cancelPendingSurvey(OO)
        }
        canRenderSurvey(OO) {
          var DO, MO;
          return null !== (DO = null === (MO = this.surveys) || void 0 === MO ? void 0 : MO.canRenderSurvey(OO)) && void 0 !== DO ? DO : {
            visible: !1,
            disabledReason: jL
          }
        }
        canRenderSurveyAsync(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var MO, TO;
          return null !== (MO = null === (TO = this.surveys) || void 0 === TO ? void 0 : TO.canRenderSurveyAsync(OO, DO)) && void 0 !== MO ? MO : Promise.resolve({
            visible: !1,
            disabledReason: jL
          })
        }
        _validateIdentifyId(OO) {
          return !OO || AM(OO) ? (lI.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === OO ? (lI.critical(`The string "${OO}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(OO.toLowerCase()) && !["undefined", "null"].includes(OO.toLowerCase()) || (lI.critical(`The string "${OO}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(OO, DO, MO) {
          if (!this.__loaded || !this.persistence) return lI.uninitializedWarning("posthog.identify");
          if (eM(OO) && (OO = OO.toString(), lI.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(OO)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const TO = this.get_distinct_id(),
            SO = this.persistence.syncCookieProperties() && this.get_distinct_id() !== TO,
            HO = this._processCookieIdentityChange(!1),
            IO = this.persistence._beginCookieSyncSuppression();
          let uO = !1;
          try {
            const TO = this.get_distinct_id();
            this.register({
              $user_id: OO
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: TO
            }, ""), OO !== TO && OO !== this.get_property("__alias") && (this.unregister(RO), this.register({
              distinct_id: OO
            }));
            const IO = (this.persistence.get_property("$user_state") || "anonymous") === cD,
              aO = OO !== TO,
              QO = !aO && IO;
            if (aO && IO) {
              var kO;
              const SO = this.config.reuseAnonymousId ? {
                distinct_id: OO
              } : {
                distinct_id: OO,
                $anon_distinct_id: TO
              };
              this.persistence.set_property(pD, JD), this.setPersonPropertiesForFlags({
                $set: DO || {},
                $set_once: MO || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", SO, {
                $set: DO || {},
                $set_once: MO || {}
              }) && (this._cachedPersonProperties = SL(OO, DO, MO)), null === (kO = this.featureFlags) || void 0 === kO || kO.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : TO)
            } else if (QO) {
              this.persistence.set_property(pD, JD);
              const TO = DO || {},
                SO = MO || {};
              this.setPersonPropertiesForFlags({
                $set: TO,
                $set_once: SO
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: TO,
                $set_once: SO
              }) && (this._cachedPersonProperties = SL(OO, DO, MO))
            } else(DO || MO) && this.setPersonProperties(DO, MO);
            aO || SO || HO ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(xO)) : QO && (DO || MO) && this.reloadFeatureFlags(), uO = !0
          } finally {
            IO && this.persistence._endCookieSyncSuppression(uO)
          }
        }
        setPersonProperties(OO, DO) {
          if (!OO && !DO) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const MO = SL(this.get_distinct_id(), OO, DO);
          this._cachedPersonProperties !== MO ? (this.setPersonPropertiesForFlags({
            $set: OO || {},
            $set_once: DO || {}
          }, !0), this.capture("$set", {
            $set: OO || {},
            $set_once: DO || {}
          }) && (this._cachedPersonProperties = MO)) : lI.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(OO) {
          var DO;
          const MO = (wM(OO) ? OO : [OO]).filter((OO => sM(OO) && OO.length > 0));
          0 !== MO.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (DO = this.featureFlags) || void 0 === DO || DO.unsetPersonPropertiesForFlags(MO, !0), this.capture("$set", {
            $unset: MO
          }), this._cachedPersonProperties = null)
        }
        group(OO, DO, MO) {
          var TO;
          if (!OO || !DO) return void lI.error("posthog.group requires a group type and group key");
          null === (TO = this.persistence) || void 0 === TO || TO.syncCookieProperties(), this._processCookieIdentityChange();
          const SO = this.getGroups(),
            HO = SO[OO] !== DO;
          if (HO && this.resetGroupPropertiesForFlags(OO), this.register({
              $groups: pS(pS({}, SO), {}, {
                [OO]: DO
              })
            }), (HO || MO) && this._hasPersonProcessing()) {
            const TO = {
              $group_type: OO,
              $group_key: DO
            };
            MO && (TO.$group_set = MO), this.capture(vD, TO)
          }
          MO && this.setGroupPropertiesForFlags({
            [OO]: MO
          }), HO && !MO && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(OO) {
          let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var MO;
          null === (MO = this.featureFlags) || void 0 === MO || MO.setPersonPropertiesForFlags(OO, DO)
        }
        resetPersonPropertiesForFlags() {
          let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var DO;
          null === (DO = this.featureFlags) || void 0 === DO || DO.resetPersonPropertiesForFlags(OO)
        }
        setGroupPropertiesForFlags(OO) {
          let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var MO;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (MO = this.featureFlags) || void 0 === MO || MO.setGroupPropertiesForFlags(OO, DO))
        }
        resetGroupPropertiesForFlags(OO) {
          var DO;
          null === (DO = this.featureFlags) || void 0 === DO || DO.resetGroupPropertiesForFlags(OO)
        }
        reset(OO) {
          const DO = iM(OO) ? OO : null == OO ? void 0 : OO.resetDeviceID,
            MO = iM(OO) || null == OO ? void 0 : OO.bootstrap;
          this._reset(DO, !1, MO)
        }
        _reset(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            MO = arguments.length > 2 ? arguments[2] : void 0;
          var TO, SO, HO, IO, uO, kO;
          if (lI.info("reset"), !this.__loaded) return lI.uninitializedWarning("posthog.reset");
          const aO = null == MO ? void 0 : MO.sessionID;
          this.config.bootstrap = MO || (null === (TO = this._originalUserConfig) || void 0 === TO ? void 0 : TO.bootstrap) || {}, null === (SO = this.featureFlags) || void 0 === SO || null === (HO = SO.updateConfig) || void 0 === HO || HO.call(SO, this.config, this._shouldDisableFlags());
          const QO = this.get_property(sO),
            LO = this.get_property(AO),
            gO = this.get_property(mO);
          null === (IO = this.sessionRecording) || void 0 === IO || IO.flushBeforeIdentityReset();
          const zO = this.is_capturing();
          DO || this.consent.reset(), DO || !zO || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const EO = null === (uO = this.persistence) || void 0 === uO || null === (kO = uO._beginCookieSyncSuppression) || void 0 === kO ? void 0 : kO.call(uO),
            PO = this._isConsentTransition;
          this._isConsentTransition = PO || DO;
          let xO = !1;
          try {
            var XO, pO, wO, CO, ZO, KO, UO, RO, jO, eO, yO, iO, YO;
            if (null === (XO = this.persistence) || void 0 === XO || XO.clear(), null === (pO = this.sessionPersistence) || void 0 === pO || pO.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), UM(gO) || null === (eO = this.persistence) || void 0 === eO || eO.register({
                $session_recording_remote_config: gO
              }), null === (wO = this.surveys) || void 0 === wO || wO.reset(), null === (CO = this.featureFlags) || void 0 === CO || CO.reset(), null === (ZO = this.conversations) || void 0 === ZO || ZO.reset(), null === (KO = this.logs) || void 0 === KO || KO.reset(), null === (UO = this.metrics) || void 0 === UO || UO.reset(), null === (RO = this.persistence) || void 0 === RO || RO.set_property("$user_state", "anonymous"), null === (jO = this.sessionManager) || void 0 === jO || jO.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: AD,
              $device_id: null
            }, "");
            else {
              const DO = this.config.get_device_id(Mu());
              this.register_once({
                distinct_id: DO,
                $device_id: OO ? DO : QO
              }, ""), OO || UM(LO) || this.register({
                [AO]: LO
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), MO && (MO.distinctID && !this._inCookielessMode() && (null === (YO = this.persistence) || void 0 === YO || YO.set_property("$user_state", MO.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: MO.distinctID
              })), null === (yO = this.featureFlags) || void 0 === yO || yO.initialize(), !jM(aO) && !(null === (iO = this.sessionManager) || void 0 === iO ? void 0 : iO.setBootstrapSessionId(aO, !0)))) {
              const OO = pS({}, MO);
              delete OO.sessionID, this.config.bootstrap = OO
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, xO = !0
          } finally {
            var WO, fO;
            this._isConsentTransition = PO, EO && (null === (WO = this.persistence) || void 0 === WO || null === (fO = WO._endCookieSyncSuppression) || void 0 === fO || fO.call(WO, xO))
          }
          this.reloadFeatureFlags()
        }
        shutdown(OO) {
          var DO = this;
          return BM((function*() {
            if (!DO.__loaded) return void lI.uninitializedWarning("posthog.shutdown");
            DO._isShutdown = !0, clearTimeout(DO._extensionInitTimeout), DO._extensionInitTimeout = void 0;
            const OO = DO._featureFlagsReloadingUnsubscribe;
            DO._featureFlagsReloadingUnsubscribe = void 0;
            for (const MO of [() => {
                var OO;
                return null === (OO = DO.sessionRecording) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = DO.logs) || void 0 === OO ? void 0 : OO.flushLogs("sendBeacon")
              }, () => {
                var OO;
                return null === (OO = DO.metrics) || void 0 === OO ? void 0 : OO.flush("sendBeacon")
              }, () => {
                var OO;
                return null === (OO = DO.metrics) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = DO.logs) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = DO.surveys) || void 0 === OO ? void 0 : OO.dispose()
              }, () => {
                var OO;
                return null === (OO = DO.autocapture) || void 0 === OO ? void 0 : OO.dispose()
              }, () => null == OO ? void 0 : OO(), () => {
                var OO;
                return null === (OO = DO._requestQueue) || void 0 === OO ? void 0 : OO.unload()
              }, () => {
                var OO;
                return null === (OO = DO._retryQueue) || void 0 === OO ? void 0 : OO.unload()
              }, () => {
                var OO;
                return null === (OO = DO.featureFlags) || void 0 === OO ? void 0 : OO.destroy()
              }, () => {
                var OO;
                return null === (OO = DO.persistence) || void 0 === OO ? void 0 : OO.destroy()
              }, () => {
                var OO;
                return null === (OO = DO.sessionPersistence) || void 0 === OO ? void 0 : OO.destroy()
              }]) try {
              const OO = MO();
              OO && CM(OO.then) && OO.then(void 0, (OO => {
                lI.error("Error during shutdown", OO)
              }))
            } catch (OO) {
              lI.error("Error during shutdown", OO)
            }
          }))()
        }
        setIdentity(OO, DO) {
          var MO;
          delete this.config.identity_claims, this.config.identity_distinct_id = OO, this.config.identity_hash = DO, this.alias(OO), null === (MO = this.conversations) || void 0 === MO || MO._onIdentityChanged()
        }
        clearIdentity() {
          var OO;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (OO = this.conversations) || void 0 === OO || OO._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var OO, DO;
          return null !== (OO = null === (DO = this.sessionManager) || void 0 === DO ? void 0 : DO.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== OO ? OO : ""
        }
        get_session_replay_url(OO) {
          if (!this.sessionManager) return "";
          const {
            sessionId: DO,
            sessionStartTimestamp: MO
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let TO = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${DO}`);
          if ((null == OO ? void 0 : OO.withTimestamp) && MO) {
            var SO;
            const DO = null !== (SO = OO.timestampLookBack) && void 0 !== SO ? SO : 10;
            if (!MO) return TO;
            TO += `?t=${Math.max(Math.floor(((new Date).getTime()-MO)/1e3)-DO,0)}`
          }
          return TO
        }
        alias(OO, DO) {
          return OO === this.get_property("$people_distinct_id") ? (lI.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (UM(DO) && (DO = this.get_distinct_id()), OO !== DO ? (this._register_single(RO, OO), this.capture("$create_alias", {
            alias: OO,
            distinct_id: DO
          })) : (lI.warn("alias matches current distinct_id - skipping api call."), this.identify(OO), -1)) : void 0
        }
        set_config(OO) {
          const DO = pS({}, this.config);
          if (ZM(OO)) {
            var MO, TO, SO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO;
            rI(this.config, JL(OO));
            const ZO = this._is_persistence_disabled();
            if (this.persistence) {
              const OO = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var XO, pO;
              if (OO && this.sessionPersistence !== this.persistence && (null === (XO = this.sessionPersistence) || void 0 === XO || XO.remove(), null === (pO = this.sessionPersistence) || void 0 === pO || pO.destroy()), this.persistence.update_config(this.config, DO, ZO), OO) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Pa(pS(pS({}, this.config), {}, {
                persistence: "sessionStorage"
              }), ZO, !1);
              else {
                var wO;
                null === (wO = this.sessionPersistence) || void 0 === wO || wO.update_config(pS(pS({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), pS(pS({}, DO), {}, {
                  persistence: "sessionStorage"
                }), ZO)
              }
            }
            const KO = this._checkLocalStorageForDebug(this.config.debug);
            var CO;
            iM(KO) && (this.config.debug = KO), iM(this.config.debug) && (this.config.debug ? (HO.DEBUG = !0, au._is_supported() && au._set("ph_debug", !0), lI.info("set_config", {
              config: OO,
              oldConfig: DO,
              newConfig: pS({}, this.config)
            })) : (HO.DEBUG = !1, au._is_supported() && au._remove("ph_debug"))), null === (MO = this.featureFlags) || void 0 === MO || null === (TO = MO.updateConfig) || void 0 === TO || TO.call(MO, this.config, this._shouldDisableFlags()), null === (SO = this.exceptionObserver) || void 0 === SO || SO.onConfigChange(), null === (IO = this.exceptions) || void 0 === IO || IO.onConfigChange(), null === (uO = this.metrics) || void 0 === uO || uO.onConfigChange(), null === (kO = this.webMCP) || void 0 === kO || kO.startIfEnabled(), null === (aO = this.sessionRecording) || void 0 === aO || aO.startIfEnabledOrStop(), null === (QO = this.tracingHeaders) || void 0 === QO || QO.startIfEnabledOrStop(), null === (LO = this.autocapture) || void 0 === LO || LO.startIfEnabled(), null === (gO = this.heatmaps) || void 0 === gO || gO.startIfEnabled(), ("capture_pageview" in OO || "disable_capture_url_hashes" in OO) && (null === (CO = this.historyAutocapture) || void 0 === CO || CO.startIfEnabledOrStop()), null === (zO = this.exceptionObserver) || void 0 === zO || zO.startIfEnabledOrStop(), null === (EO = this.deadClicksAutocapture) || void 0 === EO || EO.startIfEnabledOrStop(), null === (PO = this.surveys) || void 0 === PO || PO.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (xO = this.externalIntegrations) || void 0 === xO || xO.startIfEnabledOrStop(), !DO.segment && this.config.segment && this.persistence && Kk(this, AL, !1)
          }
        }
        _overrideSDKInfo(OO, DO) {
          HO.LIB_NAME = OO, HO.LIB_VERSION = DO
        }
        startSessionRecording(OO) {
          const DO = !0 === OO,
            MO = {
              sampling: DO || !!(null == OO ? void 0 : OO.sampling),
              linked_flag: DO || !!(null == OO ? void 0 : OO.linked_flag),
              url_trigger: DO || !!(null == OO ? void 0 : OO.url_trigger),
              event_trigger: DO || !!(null == OO ? void 0 : OO.event_trigger)
            };
          var TO, SO, HO, IO, uO;
          Object.values(MO).some(Boolean) && (null === (TO = this.sessionManager) || void 0 === TO || TO.checkAndGetSessionAndWindowId(), MO.sampling && (null === (SO = this.sessionRecording) || void 0 === SO || SO.overrideSampling()), MO.linked_flag && (null === (HO = this.sessionRecording) || void 0 === HO || HO.overrideLinkedFlag()), MO.url_trigger && (null === (IO = this.sessionRecording) || void 0 === IO || IO.overrideTrigger("url")), MO.event_trigger && (null === (uO = this.sessionRecording) || void 0 === uO || uO.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var OO;
          return !!(null === (OO = this.sessionRecording) || void 0 === OO ? void 0 : OO.started)
        }
        captureException(OO, DO) {
          try {
            if (!this.exceptions) return;
            const MO = this.exceptions.buildProperties(OO, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(pS(pS({}, MO), DO))
          } catch (OO) {
            return
          }
        }
        addExceptionStep(OO, DO) {
          var MO;
          null === (MO = this.exceptions) || void 0 === MO || MO.addExceptionStep(OO, DO)
        }
        captureLog(OO) {
          var DO;
          null === (DO = this.logs) || void 0 === DO || DO.captureLog(OO)
        }
        get logger() {
          var DO, MO;
          return null !== (DO = null === (MO = this.logs) || void 0 === MO ? void 0 : MO.logger) && void 0 !== DO ? DO : OO._noopLogger
        }
        startExceptionAutocapture(OO) {
          this.set_config({
            capture_exceptions: null == OO || OO
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(OO) {
          var DO, MO;
          return null !== (DO = null === (MO = this.toolbar) || void 0 === MO ? void 0 : MO.loadToolbar(OO)) && void 0 !== DO && DO
        }
        get_property(OO) {
          var DO;
          return null === (DO = this.persistence) || void 0 === DO ? void 0 : DO.props[OO]
        }
        getSessionProperty(OO) {
          var DO;
          return null === (DO = this.sessionPersistence) || void 0 === DO ? void 0 : DO.props[OO]
        }
        toString() {
          var OO;
          let DO = null !== (OO = this.config.name) && void 0 !== OO ? OO : qL;
          return DO !== qL && (DO = "posthog." + DO), DO
        }
        _isIdentified() {
          var OO, DO;
          return "identified" === (null === (OO = this.persistence) || void 0 === OO ? void 0 : OO.get_property("$user_state")) || "identified" === (null === (DO = this.sessionPersistence) || void 0 === DO ? void 0 : DO.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var OO, DO;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && KM(this.getGroups()) && !(null === (OO = this.persistence) || void 0 === OO || null === (OO = OO.props) || void 0 === OO ? void 0 : OO.__alias) && !(null === (DO = this.persistence) || void 0 === DO || null === (DO = DO.props) || void 0 === DO ? void 0 : DO.$epp))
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
        _requirePersonProcessing(OO) {
          return "never" === this.config.person_profiles ? (lI.error(OO + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(sD, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const OO = this.consent.isOptedOut();
          return this.config.disable_persistence || OO && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var OO, DO;
          const MO = this._is_persistence_disabled();
          var TO, SO, HO;
          return this.is_capturing() || null === (TO = this.logs) || void 0 === TO || TO._onOptOut(), (null === (OO = this.persistence) || void 0 === OO ? void 0 : OO._disabled) !== MO && (null === (SO = this.persistence) || void 0 === SO || SO.set_disabled(MO)), (null === (DO = this.sessionPersistence) || void 0 === DO ? void 0 : DO._disabled) !== MO && (null === (HO = this.sessionPersistence) || void 0 === HO || HO.set_disabled(MO)), this._persistSessionRegisteredPropKeys(), MO
        }
        opt_in_capturing(DO) {
          var MO;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var TO, SO, HO, IO, uO, kO;
              null === (TO = this.sessionRecording) || void 0 === TO || TO.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (SO = this.sessionManager) || void 0 === SO || SO.destroy(), null === (HO = this.pageViewManager) || void 0 === HO || HO.destroy(), this.sessionManager = new vQ(this), this.pageViewManager = new Rk(this), this.persistence && (this.sessionPropsManager = new mQ(this, this.sessionManager, this.persistence));
              const DO = null !== (IO = null === (uO = this.config.__extensionClasses) || void 0 === uO ? void 0 : uO.sessionRecording) && void 0 !== IO ? IO : null === (kO = OO.__defaultExtensionClasses) || void 0 === kO ? void 0 : kO.sessionRecording;
              var aO, QO;
              DO && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new DO(this)), this._lastRemoteConfig && (null === (aO = this.sessionRecording) || void 0 === aO || null === (QO = aO.onRemoteConfig) || void 0 === QO || QO.call(aO, this._lastRemoteConfig)))
            }
            var LO, gO;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (MO = this.sessionRecording) || void 0 === MO || MO.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (LO = this.surveys) || void 0 === LO || LO.loadIfEnabled()), (UM(null == DO ? void 0 : DO.captureEventName) || (null == DO ? void 0 : DO.captureEventName)) && this.capture(null !== (gO = null == DO ? void 0 : DO.captureEventName) && void 0 !== gO ? gO : "$opt_in", null == DO ? void 0 : DO.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else lI.warn(RL)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : lI.warn(RL)
        }
        _enterCookielessMode() {
          var OO, DO;
          const MO = this.sessionRecording;
          null == MO || MO.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: AD,
            $device_id: null
          }), this._removeExtension(MO), this.sessionRecording = void 0, null === (OO = this.sessionManager) || void 0 === OO || OO.destroy(), null === (DO = this.pageViewManager) || void 0 === DO || DO.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const OO = this.consent.consent;
          return 1 === OO ? "granted" : 0 === OO ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return GD ? VQ(GD, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          nD && ("visible" === nD.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(FD, {
            title: nD.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (nD.removeEventListener(ZO, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), oI(nD, ZO, this._visibilityStateListener)))
        }
        debug(OO) {
          !1 === OO ? (null == VD || VD.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == VD || VD.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const OO = this._originalUserConfig || {};
          return "advanced_disable_flags" in OO ? !!OO.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (lI.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(OO, DO, MO, TO, SO) {
            const HO = DO in OO && !jM(OO[DO]),
              IO = MO in OO && !jM(OO[MO]);
            return HO ? OO[DO] : !!IO && (SO && SO.warn(`Config field '${MO}' is deprecated. Please use '${DO}' instead. The old field will be removed in a future major version.`), OO[MO])
          }(OO, "advanced_disable_flags", "advanced_disable_decide", 0, lI)
        }
        _runBeforeSend(OO) {
          var DO;
          if (jM(this.config.before_send)) return OO;
          const MO = Object.keys(null !== (DO = OO.properties) && void 0 !== DO ? DO : {}).filter(WM),
            TO = wM(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let SO = OO;
          for (const HO of TO) try {
            if (SO = HO(SO), jM(SO)) {
              const DO = `Event '${OO.event}' was rejected in beforeSend function`;
              return YM(OO.event) ? lI.warn(`${DO}. This can cause unexpected behavior.`) : lI.info(DO), null
            }
            SO.properties && !KM(SO.properties) || lI.warn(`Event '${OO.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (DO) {
            return lI.error(`Error in beforeSend function for event '${OO.event}':`, DO), null
          }
          for (const HO of MO)
            if (SO.properties && jM(SO.properties[HO])) return lI.warn(`Event '${OO.event}' had its '${HO}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return SO
        }
        getPageViewId() {
          var OO;
          return null === (OO = this.pageViewManager._currentPageview) || void 0 === OO ? void 0 : OO.pageViewId
        }
        captureTraceFeedback(OO, DO) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(OO),
            $ai_feedback_text: DO
          })
        }
        captureTraceMetric(OO, DO, MO) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(OO),
            $ai_metric_name: DO,
            $ai_metric_value: String(MO)
          })
        }
        _checkLocalStorageForDebug(OO) {
          const DO = iM(OO) && !OO,
            MO = au._is_supported() && "true" === au._get("ph_debug");
          return !DO && (!!MO || OO)
        }
      };
    mL.__defaultExtensionClasses = {}, mL._noopLogger = (() => {
        const OO = () => {};
        return {
          trace: OO,
          debug: OO,
          info: OO,
          warn: OO,
          error: OO,
          fatal: OO
        }
      })(),
      function(OO, DO) {
        for (let MO = 0; DO.length > MO; MO++) OO.prototype[DO[MO]] = JI(OO.prototype[DO[MO]])
      }(mL, ["identify"]);
    var FL = class {
      constructor(OO) {
        this.disabled = !1 === OO;
        const DO = ZM(OO) ? OO : {};
        this.thresholdPx = DO.threshold_px || 30, this.timeoutMs = DO.timeout_ms || 1e3, this.clickCount = DO.click_count || 3, this.clicks = []
      }
      isRageClick(OO, DO, MO) {
        if (this.disabled) return !1;
        const TO = this.clicks[this.clicks.length - 1];
        if (TO && Math.abs(OO - TO.x) + Math.abs(DO - TO.y) < this.thresholdPx && this.timeoutMs > MO - TO.timestamp) {
          if (this.clicks.push({
              x: OO,
              y: DO,
              timestamp: MO
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: OO,
          y: DO,
          timestamp: MO
        }];
        return !1
      }
    };
    const tL = "$copy_autocapture",
      oL = dI("[AutoCapture]");

    function vL(OO, DO) {
      return DO.length > OO ? DO.slice(0, OO) + "..." : DO
    }

    function VL(OO) {
      if (OO.previousElementSibling) return OO.previousElementSibling;
      let DO = OO;
      do {
        DO = DO.previousSibling
      } while (DO && !ju(DO));
      return DO
    }
    var bL = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(OO) {
          var DO;
          if (!Tk(OO)) return !0;
          const MO = null !== (DO = this._refreshConfig().css_selector_ignorelist) && void 0 !== DO ? DO : Ju,
            TO = new Set;
          let SO = OO;
          for (; SO;) {
            if (TO.size >= 1e3 || TO.has(SO)) return !0;
            TO.add(SO);
            const OO = SO,
              DO = fu(OO);
            if (gM(DO, "ph-no-capture") || gM(DO, "ph-sensitive") || Sk(OO) || MO.some((DO => hu(OO, DO)))) return !0;
            const HO = SO.parentNode;
            SO = iu(HO) ? HO.host : HO && ju(HO) ? HO : null
          }
          return !1
        }
        _trackPointer(OO) {
          if (!this.isEnabled || "pointercancel" === OO.type) return void this._clearPointer();
          if ("pointerdown" === OO.type) {
            this._clearPointer();
            const MO = du(OO);
            var DO;
            return void(OO.isPrimary && 0 === OO.button && !OO.ctrlKey && MO && ju(MO) && (this._pointerDown = {
              target: MO,
              excluded: this._isExcludedPointerTarget(MO),
              id: OO.pointerId,
              x: OO.clientX,
              y: OO.clientY,
              released: !1,
              distinctId: null === (DO = this._client) || void 0 === DO ? void 0 : DO.distinctId
            }))
          }
          const MO = this._pointerDown;
          MO && (OO.pointerId !== MO.id || Math.abs(OO.clientX - MO.x) > 5 || Math.abs(OO.clientY - MO.y) > 5 ? this._clearPointer() : "pointerup" === OO.type && (MO.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(OO) {
          var DO;
          const MO = this._pointerDown;
          this._clearPointer();
          const TO = du(OO);
          if ((null == MO ? void 0 : MO.released) && MO.target.isConnected && MO.distinctId === (null === (DO = this._client) || void 0 === DO ? void 0 : DO.distinctId) && OO.pointerId === MO.id && (OO.detail > 0 || "touch" === OO.pointerType || "pen" === OO.pointerType) && 0 === OO.button && 5 >= Math.abs(OO.clientX - MO.x) && 5 >= Math.abs(OO.clientY - MO.y) && TO && (eu(TO, "html") || eu(TO, "body"))) {
            var SO;
            if (MO.excluded) return null;
            const OO = null !== (SO = this._refreshConfig().css_selector_ignorelist) && void 0 !== SO ? SO : Ju;
            return [TO, null == nD ? void 0 : nD.documentElement, null == nD ? void 0 : nD.body].some((DO => {
              if (!DO) return !1;
              const MO = fu(DO);
              return gM(MO, "ph-no-capture") || gM(MO, "ph-sensitive") || !Tk(DO) || Sk(DO) || OO.some((OO => hu(DO, OO)))
            })) ? null : MO.target
          }
        }
        constructor(OO) {
          this._configSource = OO, this.name = XL, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new FL(this._config.rageclick), this._elementSelectors = null
        }
        setup(OO) {
          this._compileUrlPatterns(), this._client = OO;
          const DO = OO.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? DO.dispose() : (this._remoteConfigSubscription = DO, this.startIfEnabled())
        }
        dispose() {
          var OO;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (OO = this._remoteConfigSubscription) || void 0 === OO || OO.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var OO, DO;
          return this._refreshConfig(), this._config.url_allowlist = null === (OO = this._config.url_allowlist) || void 0 === OO ? void 0 : OO.map((OO => new RegExp(OO))), this._config.url_ignorelist = null === (DO = this._config.url_ignorelist) || void 0 === DO ? void 0 : DO.map((OO => new RegExp(OO))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void oL.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!VD || !nD) return;
          const OO = this._domEventHandler = OO => {
            OO = OO || (null == VD ? void 0 : VD.event);
            try {
              if ("blur" === OO.type) return void this._clearPointer();
              if (0 === OO.type.indexOf("pointer")) return void this._trackPointer(OO);
              const DO = "click" === OO.type ? this._recoverClickTarget(OO) : void 0;
              if (RM(DO)) return;
              this._captureEvent(OO, "$autocapture", DO)
            } catch (OO) {
              oL.error("Failed to capture event", OO)
            }
          };
          if (oI(VD, "blur", OO), oI(nD, "submit", OO, {
              capture: !0
            }), oI(nD, "change", OO, {
              capture: !0
            }), oI(nD, "click", OO, {
              capture: !0
            }), hI(["pointerdown", "pointermove", "pointerup", "pointercancel"], (DO => {
              oI(nD, DO, OO, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const OO = this._copiedTextHandler = OO => {
              OO = OO || (null == VD ? void 0 : VD.event);
              try {
                this._captureEvent(OO, tL)
              } catch (OO) {
                oL.error("Failed to capture clipboard event", OO)
              }
            };
            oI(nD, "copy", OO, {
              capture: !0
            }), oI(nD, "cut", OO, {
              capture: !0
            }), oI(nD, "paste", OO, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == VD || VD.removeEventListener("blur", this._domEventHandler), hI(["pointerdown", "pointermove", "pointerup", "pointercancel"], (OO => {
            null == nD || nD.removeEventListener(OO, this._domEventHandler, !0)
          })), null == nD || nD.removeEventListener("submit", this._domEventHandler, !0), null == nD || nD.removeEventListener("change", this._domEventHandler, !0), null == nD || nD.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == nD || nD.removeEventListener("copy", this._copiedTextHandler, !0), null == nD || nD.removeEventListener("cut", this._copiedTextHandler, !0), null == nD || nD.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(OO) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !OO.ok) return void this.startIfEnabled();
          const DO = OO.config;
          DO.elementsChainAsString && (this._elementsChainAsString = DO.elementsChainAsString);
          const MO = DO.autocapture_opt_out;
          var TO;
          iM(MO) && (null === (TO = this._client) || void 0 === TO || TO.kv.set("$autocapture_disabled_server_side", MO), this._isDisabledServerSide = MO), this.startIfEnabled()
        }
        setElementSelectors(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          OO.size ? this._elementSelectorsByOwner.set(DO, new Set(OO)) : this._elementSelectorsByOwner.delete(DO);
          const MO = new Set;
          this._elementSelectorsByOwner.forEach((OO => {
            OO.forEach((OO => MO.add(OO)))
          })), this._elementSelectors = MO
        }
        getElementSelectors(OO, DO) {
          var MO;
          const TO = [];
          return null === (MO = this._elementSelectors) || void 0 === MO || MO.forEach((MO => {
            const SO = null == nD ? void 0 : nD.querySelectorAll(MO);
            null == SO || SO.forEach((SO => {
              OO !== SO && DO !== SO || gM(TO, MO) || TO.push(MO)
            }))
          })), TO
        }
        get isEnabled() {
          var OO, DO;
          if (this._disposed) return !1;
          const MO = null === (OO = this._client) || void 0 === OO ? void 0 : OO.kv.get(fO),
            TO = this._isDisabledServerSide,
            SO = this._refreshConfig();
          if (!SO.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const HO = SO.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (RM(TO) && !iM(MO) && !HO) return !1;
          const IO = null !== (DO = this._isDisabledServerSide) && void 0 !== DO ? DO : !!MO;
          return !!SO.enabled && !IO
        }
        _captureEvent(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            MO = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let TO = MO || du(OO);
          yu(TO) && (TO = TO.parentNode || null);
          const SO = this._compileUrlPatterns();
          var HO;
          "$autocapture" === DO && "click" === OO.type && OO instanceof MouseEvent && SO.rageclick && (null === (HO = this.rageclicks) || void 0 === HO ? void 0 : HO.isRageClick(OO.clientX, OO.clientY, OO.timeStamp || (new Date).getTime())) && Ok(TO, SO.rageclick) && this._captureEvent(OO, "$rageclick", MO);
          const IO = DO === tL,
            uO = IO ? pS(pS({}, SO), {}, {
              dom_event_allowlist: void 0
            }) : SO;
          if (TO && function(OO, DO, MO, TO, SO, HO) {
              var IO;
              if (!VD || Dk(OO)) return !1;
              if ((null == MO ? void 0 : MO.url_allowlist) && !Wu(MO.url_allowlist, HO)) return !1;
              if ((null == MO ? void 0 : MO.url_ignorelist) && Wu(MO.url_ignorelist, HO)) return !1;
              if (null == MO ? void 0 : MO.dom_event_allowlist) {
                const OO = MO.dom_event_allowlist;
                if (OO && !OO.some((OO => DO.type === OO))) return !1
              }
              const {
                parentIsUsefulElement: uO,
                targetElementList: kO
              } = Mk(OO, TO);
              if (! function(OO, DO) {
                  const MO = null == DO ? void 0 : DO.element_allowlist;
                  if (UM(MO)) return !0;
                  for (const TO of OO)
                    if (MO.some((OO => TO.tagName.toLowerCase() === OO))) return !0;
                  return !1
                }(kO, MO)) return !1;
              if (!ru(kO, null == MO ? void 0 : MO.css_selector_allowlist)) return !1;
              if (ru(kO, null !== (IO = null == MO ? void 0 : MO.css_selector_ignorelist) && void 0 !== IO ? IO : Ju)) return !1;
              try {
                const MO = VD.getComputedStyle(OO);
                if (MO && "pointer" === MO.getPropertyValue("cursor") && "click" === DO.type) return !0
              } catch (OO) {}
              const aO = OO.tagName.toLowerCase();
              switch (aO) {
                case "html":
                  return !1;
                case "form":
                  return (SO || ["submit"]).indexOf(DO.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (SO || ["change", "click"]).indexOf(DO.type) >= 0;
                default:
                  return uO ? (SO || ["click"]).indexOf(DO.type) >= 0 : (SO || ["click"]).indexOf(DO.type) >= 0 && (qu.indexOf(aO) > -1 || "true" === OO.getAttribute("contenteditable"))
              }
            }(TO, OO, uO, IO, IO ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: SO.getCurrentUrl
              }
            })) {
            var kO;
            const {
              props: MO,
              explicitNoCapture: HO,
              target: IO
            } = function(OO, DO) {
              let {
                e: MO,
                maskAllElementAttributes: TO,
                maskAllText: SO,
                elementAttributeIgnoreList: HO,
                elementsChainAsString: IO,
                disableCaptureUrlHashes: uO
              } = DO;
              var kO, aO;
              if (!ju(OO)) return {
                props: {}
              };
              const QO = [OO],
                LO = new Set([OO]);
              let gO = OO;
              for (; gO.parentNode && !eu(gO, "body") && 1e3 > QO.length;)
                if (iu(gO.parentNode)) {
                  const OO = gO.parentNode.host;
                  if (LO.has(OO)) break;
                  LO.add(OO), QO.push(OO), gO = OO
                } else {
                  if (!ju(gO.parentNode)) break;
                  if (LO.has(gO.parentNode)) break;
                  LO.add(gO.parentNode), QO.push(gO.parentNode), gO = gO.parentNode
                } const zO = "click" === MO.type && "http://www.w3.org/2000/svg" === OO.namespaceURI ? QO.findIndex((OO => eu(OO, "button") || eu(OO, "a"))) : -1;
              zO > 0 && (SO = SO || QO.slice(0, zO + 1).some((OO => !Tk(OO) || Sk(OO))));
              const EO = [],
                PO = {};
              let xO, XO = !1,
                pO = !1;
              if (hI(QO, (OO => {
                  const DO = Tk(OO);
                  if (eu(OO, "a") && !TO && !(null == HO ? void 0 : HO.includes("href"))) {
                    const MO = OO.getAttribute("href");
                    XO = !!(DO && MO && gk(MO)) && (uO ? QS(MO) : MO)
                  }
                  gM(fu(OO), "ph-no-capture") && (pO = !0), EO.push(function(OO, DO, MO, TO) {
                    let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const HO = OO.tagName.toLowerCase(),
                      IO = {
                        tag_name: HO
                      };
                    qu.indexOf(HO) > -1 && !MO && (IO.$el_text = "a" === HO.toLowerCase() || "button" === HO.toLowerCase() ? vL(1024, zk(OO)) : vL(1024, lu(OO)));
                    const uO = fu(OO);
                    DO || (null == TO ? void 0 : TO.includes("class")) || 0 >= uO.length || (IO.classes = uO.filter((function(OO) {
                      return "" !== OO
                    }))), hI(OO.attributes, (function(MO) {
                      var HO;
                      if ((!Sk(OO) || -1 !== ["name", "id", "class", "aria-label"].indexOf(MO.name)) && !(null == TO ? void 0 : TO.includes(MO.name)) && !DO && gk(MO.value) && (!sM(HO = MO.name) || "_ngcontent" !== HO.substring(0, 10) && "_nghost" !== HO.substring(0, 7))) {
                        let OO = MO.value;
                        "class" === MO.name && (OO = Yu(OO).join(" ")), IO["attr__" + MO.name] = vL(1024, "href" === MO.name && SO ? QS(OO) : OO)
                      }
                    }));
                    let kO = 1,
                      aO = 1,
                      QO = OO;
                    for (; QO = VL(QO);) kO++, QO.tagName === OO.tagName && aO++;
                    return IO.nth_child = kO, IO.nth_of_type = aO, IO
                  }(OO, TO, SO, HO, uO)), hI(function(OO) {
                    if (!Tk(OO)) return {};
                    const DO = {};
                    return hI(OO.attributes, (function(OO) {
                      if (OO.name && 0 === OO.name.indexOf("data-ph-capture-attribute")) {
                        const MO = OO.name.replace("data-ph-capture-attribute-", ""),
                          TO = OO.value;
                        MO && TO && gk(TO) && (DO[MO] = TO)
                      }
                    })), DO
                  }(OO), ((OO, DO) => {
                    ({}).hasOwnProperty.call(PO, DO) || (PO[DO] = OO)
                  }))
                })), pO) return {
                props: {},
                explicitNoCapture: pO
              };
              if (zO > 0 && (OO = QO[zO], EO.splice(0, zO)), SO || (EO[0].$el_text = eu(OO, "a") || eu(OO, "button") ? zk(OO) : lu(OO)), XO) {
                var wO, CO;
                EO[0].attr__href = XO;
                const OO = null === (wO = dk(XO)) || void 0 === wO ? void 0 : wO.host,
                  DO = null == VD || null === (CO = VD.location) || void 0 === CO ? void 0 : CO.host;
                OO && DO && OO !== DO && (xO = XO)
              }
              return {
                props: rI((KO = MO.type, {
                  $event_type: KO,
                  $ce_version: 1
                }), IO ? {} : {
                  $elements: EO
                }, {
                  $elements_chain: (ZO = EO, wM(ZO) ? function(OO) {
                    return OO.map((OO => {
                      var DO, MO;
                      let TO = "";
                      if (OO.tag_name && (TO += OO.tag_name), OO.attr_class) {
                        OO.attr_class.sort();
                        for (const DO of OO.attr_class) TO += `.${DO.replace(/"/g,"")}`
                      }
                      const SO = pS(pS(pS(pS({}, OO.text ? {
                          text: OO.text
                        } : {}), {}, {
                          "nth-child": null !== (DO = OO.nth_child) && void 0 !== DO ? DO : 0,
                          "nth-of-type": null !== (MO = OO.nth_of_type) && void 0 !== MO ? MO : 0
                        }, OO.href ? {
                          href: OO.href
                        } : {}), OO.attr_id ? {
                          attr_id: OO.attr_id
                        } : {}), OO.attributes),
                        HO = {};
                      return cI(SO).sort(((OO, DO) => {
                        let [MO] = OO, [TO] = DO;
                        return function(OO, DO) {
                          return DO > OO ? -1 : OO > DO ? 1 : 0
                        }(MO, TO)
                      })).forEach((OO => {
                        let [DO, MO] = OO;
                        return HO[Pk(DO.toString())] = Pk(MO.toString())
                      })), TO += ":", TO += cI(HO).map((OO => {
                        let [DO, MO] = OO;
                        return `${DO}="${MO}"`
                      })).join(""), TO
                    })).join(";")
                  }(function(OO) {
                    return OO.map((OO => {
                      var DO, MO;
                      const TO = {
                        text: null === (DO = OO.$el_text) || void 0 === DO ? void 0 : DO.slice(0, 400),
                        tag_name: OO.tag_name,
                        href: null === (MO = OO.attr__href) || void 0 === MO ? void 0 : MO.slice(0, 2048),
                        attr_class: xk(OO),
                        attr_id: OO.attr__id,
                        nth_child: OO.nth_child,
                        nth_of_type: OO.nth_of_type,
                        attributes: {}
                      };
                      return cI(OO).filter((OO => {
                        let [DO] = OO;
                        return 0 === DO.indexOf("attr__")
                      })).forEach((OO => {
                        let [DO, MO] = OO;
                        return TO.attributes[DO] = MO
                      })), TO
                    }))
                  }(ZO)) : "")
                }, (null === (kO = EO[0]) || void 0 === kO ? void 0 : kO.$el_text) ? {
                  $el_text: null === (aO = EO[0]) || void 0 === aO ? void 0 : aO.$el_text
                } : {}, xO && "click" === MO.type ? {
                  $external_click_url: xO
                } : {}, PO),
                target: OO
              };
              var ZO, KO
            }(TO, {
              e: OO,
              maskAllElementAttributes: SO.maskAllElementAttributes,
              maskAllText: SO.maskAllText,
              elementAttributeIgnoreList: SO.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: SO.disableCaptureUrlHashes
            });
            if (HO) return !1;
            const uO = this.getElementSelectors(TO, IO);
            if (uO && uO.length > 0 && (MO.$element_selectors = uO), DO === tL) {
              const DO = OO.type || "clipboard";
              if ("paste" !== DO) {
                var aO, QO;
                const OO = null == VD || null === (aO = VD.getSelection()) || void 0 === aO ? void 0 : aO.toString(),
                  DO = Nu(OO);
                if (!DO) return !1;
                MO.$selected_content = DO, MO.$clipboard_text_length = null !== (QO = null == OO ? void 0 : OO.length) && void 0 !== QO ? QO : 0
              }
              MO.$copy_type = DO
            }
            return null === (kO = this._client) || void 0 === kO || kO.capture(DO, MO), !0
          }
        }
        isBrowserSupported() {
          return CM(null == nD ? void 0 : nD.querySelectorAll)
        }
      },
      GL = class {
        constructor(OO) {
          this._instance = OO
        }
        refresh(OO) {
          const DO = this._instance.config,
            MO = ZM(DO.autocapture) ? DO.autocapture : void 0;
          OO.enabled = !!DO.autocapture, OO.rageclick = DO.rageclick, OO.maskAllElementAttributes = DO.mask_all_element_attributes, OO.maskAllText = DO.mask_all_text, OO.disableCaptureUrlHashes = DO.disable_capture_url_hashes, OO.getCurrentUrl = DO.get_current_url, OO.remoteRequestsDisabled = this._instance._shouldDisableFlags(), OO.url_allowlist = null == MO ? void 0 : MO.url_allowlist, OO.url_ignorelist = null == MO ? void 0 : MO.url_ignorelist, OO.dom_event_allowlist = null == MO ? void 0 : MO.dom_event_allowlist, OO.element_allowlist = null == MO ? void 0 : MO.element_allowlist, OO.css_selector_allowlist = null == MO ? void 0 : MO.css_selector_allowlist, OO.css_selector_ignorelist = null == MO ? void 0 : MO.css_selector_ignorelist, OO.element_attribute_ignorelist = null == MO ? void 0 : MO.element_attribute_ignorelist, OO.capture_copied_text = null == MO ? void 0 : MO.capture_copied_text
        }
      };
    const nL = dI("[ExceptionAutocapture]"),
      Og = () => {},
      Dg = OO => {
        var DO;
        if (CM(OO)) return null !== (DO = OO.__posthog_layer__) && void 0 !== DO ? DO : OO.__rrweb_layer__
      };

    function Mg(OO, DO, MO) {
      try {
        if (!(DO in OO)) return Og;
        const TO = {
            next: OO[DO]
          },
          SO = MO((function() {
            for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
            return TO.next.apply(this, DO)
          }));
        return CM(SO) && (SO.prototype = SO.prototype || {}, Object.defineProperties(SO, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: TO
          }
        })), OO[DO] = SO, () => {
          if (OO[DO] === SO) return void(OO[DO] = TO.next);
          let MO = OO[DO],
            HO = Dg(MO);
          for (; HO;) {
            if (HO.next === SO) return void(HO.next = TO.next);
            MO = HO.next, HO = Dg(MO)
          }
        }
      } catch (OO) {
        return Og
      }
    }
    const Tg = dI("[TracingHeaders]"),
      Sg = dI("[Web Vitals]"),
      Hg = 9e5,
      Ig = ["CLS", "FCP", "INP", "LCP"],
      ug = ["INP", "LCP"],
      kg = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      ag = "disabled",
      Qg = "lazy_loading",
      Lg = dI("[SessionRecording]"),
      gg = [yD, iD, YD, WD, fD, ND, lD, dD, qD],
      zg = dI("[Heatmaps]");

    function Eg(OO) {
      return ZM(OO) && "clientX" in OO && "clientY" in OO && eM(OO.clientX) && eM(OO.clientY)
    }
    const Pg = dI("[Product Tours]"),
      xg = OO => {
        var DO;
        return !OO.config.disable_product_tours && !!(null === (DO = OO.persistence) || void 0 === DO ? void 0 : DO.get_property(cO))
      },
      Xg = ["$set_once", "$set"],
      pg = dI("[SiteApps]"),
      wg = "Error while initializing PostHog app with config id ",
      Cg = (OO, DO) => (null == OO ? void 0 : OO.then) ? OO.then(DO) : DO(OO),
      Zg = "SDK is not enabled or survey functionality is not yet loaded",
      Kg = "Disabled. Not loading surveys.";
    var Ug = class {
      constructor(OO, DO) {
        this._configSource = OO, this._initialClientState = DO, this.name = CL, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = OO => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!OO.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), QL.warn("Remote config unavailable. Not loading surveys.");
          const DO = OO.config.surveys;
          if (jM(DO)) return QL.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = iM(DO) ? DO : DO.length > 0, QL.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = OO => {
          this._activeMatchingSurveyCallbacks.slice().forEach((DO => this._notifyActiveMatchingSurveyCallback(DO, OO)))
        }
      }
      setup(OO) {
        if (!this._disposed) return this._initializingClient = OO, Cg(OO.kv.initialize(), (() => {
          if (this._initializingClient !== OO || this._disposed) return;
          this._initializingClient = void 0, this._client = OO;
          const DO = OO.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? DO.dispose() : (this._remoteConfigSubscription = DO, this.loadIfEnabled())
        }))
      }
      dispose() {
        var OO, DO, MO, TO, SO;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (OO = this._remoteConfigSubscription) || void 0 === OO || OO.dispose(), this._remoteConfigSubscription = void 0, null === (DO = this._surveyEventReceiver) || void 0 === DO || DO.dispose(), this._surveyEventReceiver = null, null === (MO = this._surveyManager) || void 0 === MO || null === (TO = MO.dispose) || void 0 === TO || TO.call(MO), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((OO => {
          OO.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (SO = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === SO || SO.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((OO => clearTimeout(OO))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var OO, DO;
        null === (OO = this._surveyManager) || void 0 === OO || null === (DO = OO.clearInMemoryInProgressSurveyState) || void 0 === DO || DO.call(OO);
        try {
          var MO;
          null === (MO = this._surveyEventReceiver) || void 0 === MO || MO.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const OO = [];
          for (let DO = 0; DO < localStorage.length; DO++) {
            const MO = localStorage.key(DO);
            ((null == MO ? void 0 : MO.startsWith("seenSurvey_")) || (null == MO ? void 0 : MO.startsWith("inProgressSurvey_"))) && OO.push(MO)
          }
          OO.forEach((OO => localStorage.removeItem(OO)))
        } catch (OO) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const OO = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void QL.info("Already initializing surveys, skipping...");
        if (OO.disableSurveys) return void QL.info(Kg);
        if (OO.cookielessMode && this._configSource.isOptedOut()) return void QL.info("Not loading surveys in cookieless mode without consent.");
        const DO = this._configSource.getExtensions();
        if (!DO) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (UM(this._isSurveysEnabled) && !OO.advancedEnableSurveys) return;
        const MO = this._isSurveysEnabled || OO.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const OO = DO.generateSurveys;
          if (OO) return this._completeSurveyInitialization(OO, MO), void(this._isInitializingSurveys = !1);
          const TO = DO.loadExternalDependency;
          if (!TO) return this._handleSurveyLoadError(rD), void(this._isInitializingSurveys = !1);
          TO((OO => {
            try {
              if (this._disposed) return;
              const DO = this._configSource.getExtensions();
              OO || !(null == DO ? void 0 : DO.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", OO) : this._completeSurveyInitialization(DO.generateSurveys, MO)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (OO) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", OO), OO
        }
      }
      _completeSurveyInitialization(OO, DO) {
        var MO, TO;
        if (this._disposed) return;
        this._surveyManager = OO(DO), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const SO = null === (MO = null !== (TO = this._client) && void 0 !== TO ? TO : this._initialClientState) || void 0 === MO ? void 0 : MO.kv.get(ID);
        SO && this._registerEventOrActionBasedSurveys(SO), QL.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(OO, DO) {
        this._surveyInitializationFailed = !0, QL.error(OO, DO), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: OO
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: OO
        })
      }
      onSurveysLoaded(OO) {
        return this._surveyCallbacks.push(OO), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((DO => DO !== OO))
        }
      }
      getSurveys(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var MO;
        const TO = null !== (MO = this._client) && void 0 !== MO ? MO : this._initialClientState;
        if (!TO || this._disposed) return;
        if (this._config.disableSurveys) return QL.info(Kg), OO([]);
        const SO = TO.kv.get(ID);
        if (SO && !DO) return OO(SO, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((DO => {
          let {
            surveys: MO,
            context: TO
          } = DO;
          this._disposed || OO(MO, TO)
        })).catch((OO => QL.error("Error in survey callback", OO)));
        const HO = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: TO.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((OO => {
          try {
            return this._handleSurveyResponse(TO, OO)
          } catch (OO) {
            return QL.error("Error processing surveys response", OO), this._handleSurveyResponse(TO, {
              statusCode: 0,
              error: OO
            })
          }
        }), (OO => this._handleSurveyResponse(TO, {
          statusCode: 0,
          error: OO
        })));
        this._getSurveysInFlightPromise = HO;
        const IO = () => {
          this._getSurveysInFlightPromise === HO && (this._getSurveysInFlightPromise = null)
        };
        HO.then((DO => {
          IO(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(DO.context), OO(DO.surveys, DO.context))
        }), IO).catch((OO => QL.error("Error in survey callback", OO)))
      }
      _sendSurveysRequest(OO, DO) {
        const MO = this._client;
        return MO ? MO.sendRequest(OO, DO) : new Promise((OO => OO({
          statusCode: 0,
          error: new Error(Zg)
        })))
      }
      _handleSurveyResponse(OO, DO) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Zg
          }
        };
        const MO = DO.statusCode;
        if (200 !== MO || !DO.json) {
          const OO = `Surveys API could not be loaded, status: ${MO}`;
          return 0 !== MO ? QL.error(OO) : DO.error || QL.warn(OO), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: OO
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const TO = DO.json.surveys || [];
        return OO.kv.set({
          [ID]: TO,
          [uD]: Date.now()
        }), this._registerEventOrActionBasedSurveys(TO), {
          surveys: TO,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(OO) {
        var DO;
        const MO = OO.filter((OO => function(OO) {
          return !(!OO.start_date || OO.end_date)
        }(OO) && (nQ(OO) || function(OO) {
          var DO;
          return !!(null === (DO = OO.conditions) || void 0 === DO || null === (DO = DO.actions) || void 0 === DO || null === (DO = DO.values) || void 0 === DO ? void 0 : DO.length)
        }(OO))));
        null === (DO = this._surveyEventReceiver) || void 0 === DO || DO.replace(MO)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var OO, DO;
        const MO = null === (OO = null !== (DO = this._client) && void 0 !== DO ? DO : this._initialClientState) || void 0 === OO ? void 0 : OO.kv.get(uD);
        return eM(MO) && Date.now() - MO > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return eM(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(OO, DO) {
        var MO;
        const TO = {
          id: OO,
          current_iteration: null !== (MO = null == DO ? void 0 : DO.iteration) && void 0 !== MO ? MO : null
        };
        LL(TO);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (OO) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(OO) {
        for (const DO of this._surveyCallbacks) try {
          if (!OO.isLoaded) return DO([], OO);
          this.getSurveys(DO)
        } catch (OO) {
          QL.error("Error in survey callback", OO)
        }
      }
      getActiveMatchingSurveys(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!jM(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(OO, DO);
        QL.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(OO) {
        var DO, MO;
        if (this._disposed) return () => {};
        const TO = {
          callback: OO,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(TO), this._startActiveMatchingSurveyConditions();
        const SO = null === (DO = null !== (MO = this._client) && void 0 !== MO ? MO : this._initialClientState) || void 0 === DO ? void 0 : DO.kv.get(ID);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !SO && !jM(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(TO, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(TO), () => {
          var OO;
          TO.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((OO => OO !== TO)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (OO = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === OO || OO.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var OO, DO, MO;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (OO = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== OO || (this._activeMatchingSurveyConditionsUnsubscribe = null === (DO = (MO = this._configSource).onMatchingConditionsChanged) || void 0 === DO ? void 0 : DO.call(MO, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(OO, DO) {
        if (this._disposed || !OO.active) return;
        const MO = ++OO.revision,
          TO = TO => {
            if (!this._disposed && OO.active && MO === OO.revision) try {
              const MO = null != DO ? DO : {
                  isLoaded: !0
                },
                SO = JSON.stringify([TO, MO]);
              if (SO === OO.lastResult) return;
              OO.lastResult = SO, OO.callback(TO, MO)
            } catch (OO) {
              QL.error("Error in active matching surveys callback", OO)
            }
          };
        try {
          DO && !DO.isLoaded ? TO([]) : this.getActiveMatchingSurveys(TO)
        } catch (OO) {
          QL.error("Error in active matching surveys callback", OO)
        }
      }
      _getSurveyById(OO) {
        let DO = null;
        return this.getSurveys((MO => {
          var TO;
          DO = null !== (TO = MO.find((DO => DO.id === OO))) && void 0 !== TO ? TO : null
        })), DO
      }
      _checkSurveyEligibility(OO) {
        if (jM(this._surveyManager)) return {
          eligible: !1,
          reason: Zg
        };
        const DO = "string" == typeof OO ? this._getSurveyById(OO) : OO;
        return DO ? this._surveyManager.checkSurveyEligibility(DO) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(OO) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (jM(this._surveyManager)) return {
          eligible: !1,
          reason: Zg
        };
        const DO = "string" == typeof OO ? this._getSurveyById(OO) : OO;
        return DO ? this._surveyManager.checkSurveyRenderability(DO) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(OO) {
        if (jM(this._surveyManager)) return QL.warn("init was not called"), {
          visible: !1,
          disabledReason: Zg
        };
        const DO = this._checkSurveyRenderability(OO);
        return {
          visible: DO.eligible,
          disabledReason: DO.reason
        }
      }
      canRenderSurveyAsync(OO, DO) {
        return jM(this._surveyManager) ? (QL.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Zg
        })) : new Promise((MO => {
          this.getSurveys((DO => {
            var TO;
            const SO = null !== (TO = DO.find((DO => DO.id === OO))) && void 0 !== TO ? TO : null;
            if (SO) {
              const OO = this._checkSurveyRenderability(SO);
              MO({
                visible: OO.eligible,
                disabledReason: OO.reason
              })
            } else MO({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), DO)
        }))
      }
      renderSurvey(OO, DO, MO) {
        var TO;
        if (!this._configSource.isCapturing()) return;
        if (jM(this._surveyManager)) return void QL.warn("init was not called");
        const SO = "string" == typeof OO ? this._getSurveyById(OO) : OO;
        if (!(null == SO ? void 0 : SO.id)) return void QL.warn("Survey not found");
        if (!gL.includes(SO.type)) return void QL.warn(`Surveys of type ${SO.type} cannot be rendered in the app`);
        const HO = null == nD ? void 0 : nD.querySelector(DO);
        if (HO) {
          if (null === (TO = SO.appearance) || void 0 === TO ? void 0 : TO.surveyPopupDelaySeconds) {
            QL.info(`Rendering survey ${SO.id} with delay of ${SO.appearance.surveyPopupDelaySeconds} seconds`);
            const OO = setTimeout((() => {
              var DO, TO;
              this._renderTimeouts.delete(OO), !this._disposed && this._configSource.isCapturing() && (QL.info(`Rendering survey ${SO.id} with delay of ${null===(DO=SO.appearance)||void 0===DO?void 0:DO.surveyPopupDelaySeconds} seconds`), null === (TO = this._surveyManager) || void 0 === TO || TO.renderSurvey(SO, HO, MO), QL.info(`Survey ${SO.id} rendered`))
            }), 1e3 * SO.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(OO)
          }
          this._surveyManager.renderSurvey(SO, HO, MO)
        } else QL.warn("Survey element not found")
      }
      displaySurvey(OO, DO) {
        var MO;
        if (!this._configSource.isCapturing()) return;
        if (jM(this._surveyManager)) return void QL.warn("init was not called");
        const TO = this._getSurveyById(OO);
        if (!TO) return void QL.warn("Survey not found");
        let SO = TO;
        if ((null === (MO = TO.appearance) || void 0 === MO ? void 0 : MO.surveyPopupDelaySeconds) && DO.ignoreDelay && (SO = pS(pS({}, TO), {}, {
            appearance: pS(pS({}, TO.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), DO.displayType !== ea && DO.initialResponses && QL.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === DO.ignoreConditions) {
          const OO = this._checkSurveyEligibility(TO);
          if (!OO.eligible) return void QL.warn("Survey is not eligible to be displayed: ", OO.reason)
        }
        DO.displayType !== ya ? this._surveyManager.handlePopoverSurvey(SO, DO) : this.renderSurvey(SO, DO.selector, DO.properties)
      }
      cancelPendingSurvey(OO) {
        jM(this._surveyManager) ? QL.warn("init was not called") : this._surveyManager.cancelSurvey(OO)
      }
      handlePageUnload() {
        var OO, DO;
        null === (OO = this._surveyManager) || void 0 === OO || null === (DO = OO.handlePageUnload) || void 0 === DO || DO.call(OO)
      }
    };

    function sg(OO, DO, MO) {
      if (jM(OO)) return !1;
      switch (MO) {
        case "exact":
          return OO === DO;
        case "contains": {
          const MO = DO.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(MO, "i").test(OO)
        }
        case "regex":
          try {
            return new RegExp(DO).test(OO)
          } catch (OO) {
            return !1
          }
        default:
          return !1
      }
    }
    var Ag = class {
        constructor(OO) {
          this._instance = OO, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new FQ, this._checkStep = (OO, DO) => this._checkStepEvent(OO, DO) && this._checkStepUrl(OO, DO) && this._checkStepElement(OO, DO) && this._checkStepProperties(OO, DO), this._checkStepEvent = (OO, DO) => !(null == DO ? void 0 : DO.event) || (null == OO ? void 0 : OO.event) === (null == DO ? void 0 : DO.event)
        }
        init() {
          var OO, DO;
          UM(null === (OO = this._instance) || void 0 === OO ? void 0 : OO._addCaptureHook) || (this._captureHookUnsubscribe = null === (DO = this._instance) || void 0 === DO ? void 0 : DO._addCaptureHook(((OO, DO) => {
            this.on(OO, DO)
          })))
        }
        dispose() {
          var OO, DO;
          null === (OO = this._captureHookUnsubscribe) || void 0 === OO || OO.call(this), this._captureHookUnsubscribe = void 0, null === (DO = this._instance) || void 0 === DO || null === (DO = DO.autocapture) || void 0 === DO || DO.setElementSelectors(new Set, this), this._debugEventEmitter = new FQ
        }
        register(OO) {
          var DO, MO;
          if (!UM(null === (DO = this._instance) || void 0 === DO ? void 0 : DO._addCaptureHook) && (OO.forEach((OO => {
              var DO;
              this._actionRegistry.add(OO), null === (DO = OO.steps) || void 0 === DO || DO.forEach((OO => {
                this._actionEvents.add((null == OO ? void 0 : OO.event) || "")
              }))
            })), null === (MO = this._instance) || void 0 === MO ? void 0 : MO.autocapture)) {
            const OO = new Set;
            this._actionRegistry.forEach((DO => {
              var MO;
              null === (MO = DO.steps) || void 0 === MO || MO.forEach((DO => {
                (null == DO ? void 0 : DO.selector) && OO.add(DO.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(OO, this)
          }
        }
        replace(OO) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(OO)
        }
        on(OO, DO) {
          null != DO && 0 != OO.length && (this._actionEvents.has(OO) || this._actionEvents.has(DO.event)) && this._actionRegistry.forEach((OO => {
            this._checkAction(DO, OO) && this._debugEventEmitter.emit("actionCaptured", OO.name)
          }))
        }
        _addActionHook(OO) {
          this.onAction("actionCaptured", (DO => OO(DO)))
        }
        _checkAction(OO, DO) {
          if (null == (null == DO ? void 0 : DO.steps)) return !1;
          for (const MO of DO.steps)
            if (this._checkStep(OO, MO)) return !0;
          return !1
        }
        onAction(OO, DO) {
          return this._debugEventEmitter.on(OO, DO)
        }
        _checkStepUrl(OO, DO) {
          if (null == DO ? void 0 : DO.url) {
            var MO;
            const TO = null == OO || null === (MO = OO.properties) || void 0 === MO ? void 0 : MO.$current_url;
            if (!TO || "string" != typeof TO) return !1;
            if (!sg(TO, DO.url, DO.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(OO, DO) {
          return !!this._checkStepHref(OO, DO) && !!this._checkStepText(OO, DO) && !!this._checkStepSelector(OO, DO)
        }
        _checkStepHref(OO, DO) {
          var MO;
          if (!(null == DO ? void 0 : DO.href)) return !0;
          const TO = this._getElementsList(OO);
          if (TO.length > 0) return TO.some((OO => sg(OO.href, DO.href, DO.href_matching || "exact")));
          const SO = (null == OO || null === (MO = OO.properties) || void 0 === MO ? void 0 : MO.$elements_chain) || "";
          return !!SO && sg(function(OO) {
            const DO = OO.match(/(?::|")href="(.*?)"/);
            return DO ? DO[1] : ""
          }(SO), DO.href, DO.href_matching || "exact")
        }
        _checkStepText(OO, DO) {
          var MO;
          if (!(null == DO ? void 0 : DO.text)) return !0;
          const TO = this._getElementsList(OO);
          if (TO.length > 0) return TO.some((OO => sg(OO.text, DO.text, DO.text_matching || "exact") || sg(OO.$el_text, DO.text, DO.text_matching || "exact")));
          const SO = (null == OO || null === (MO = OO.properties) || void 0 === MO ? void 0 : MO.$elements_chain) || "";
          return !!SO && (HO = function(OO) {
            const DO = [],
              MO = /(?::|")text="(.*?)"/g;
            let TO;
            for (; !jM(TO = MO.exec(OO));) DO.includes(TO[1]) || DO.push(TO[1]);
            return DO
          }(SO), IO = DO.text, uO = DO.text_matching || "exact", HO.some((OO => sg(OO, IO, uO))));
          var HO, IO, uO
        }
        _checkStepSelector(OO, DO) {
          var MO, TO;
          if (!(null == DO ? void 0 : DO.selector)) return !0;
          const SO = null == OO || null === (MO = OO.properties) || void 0 === MO ? void 0 : MO.$element_selectors;
          if (null == SO ? void 0 : SO.includes(DO.selector)) return !0;
          const HO = (null == OO || null === (TO = OO.properties) || void 0 === TO ? void 0 : TO.$elements_chain) || "";
          if (DO.selector_regex && HO) try {
            return new RegExp(DO.selector_regex).test(HO)
          } catch (OO) {
            return !1
          }
          return !1
        }
        _getElementsList(OO) {
          var DO;
          return null == (null == OO || null === (DO = OO.properties) || void 0 === DO ? void 0 : DO.$elements) ? [] : null == OO ? void 0 : OO.properties.$elements
        }
        _checkStepProperties(OO, DO) {
          return !(null == DO ? void 0 : DO.properties) || 0 === DO.properties.length || TL(DO.properties.reduce(((OO, DO) => {
            const MO = wM(DO.value) ? DO.value.map(String) : null != DO.value ? [String(DO.value)] : [];
            return OO[DO.key] = {
              values: MO,
              operator: DO.operator || "exact"
            }, OO
          }), {}), null == OO ? void 0 : OO.properties)
        }
      },
      Rg = class {
        constructor(OO, DO) {
          var MO, TO;
          this._pendingActivatedItems = [], this._instance = OO, this._onActivationChanged = DO, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (MO = this._instance) || void 0 === MO || null === (TO = MO.onSessionId) || void 0 === TO ? void 0 : TO.call(MO, (OO => this._onSessionIdChanged(OO)))
        }
        _shouldPersistArmedActivation(OO) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(OO) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(OO, DO) {
          return !!OO && TL(OO.propertyFilters, null == DO ? void 0 : DO.properties)
        }
        _buildEventToItemMap(OO, DO) {
          const MO = new Map;
          return OO.forEach((OO => {
            var TO;
            null === (TO = OO.conditions) || void 0 === TO || null === (TO = TO[DO]) || void 0 === TO || null === (TO = TO.values) || void 0 === TO || TO.forEach((DO => {
              if (null == DO ? void 0 : DO.name) {
                const TO = MO.get(DO.name) || [];
                TO.push(OO.id), MO.set(DO.name, TO)
              }
            }))
          })), MO
        }
        _getMatchingItems(OO, DO, MO) {
          const TO = (MO === Xa ? this._eventToItems : this._cancelEventToItems).get(OO);
          let SO = [];
          return this._getItems((OO => {
            SO = OO.filter((OO => null == TO ? void 0 : TO.includes(OO.id)))
          })), SO.filter((TO => {
            var SO;
            const HO = null === (SO = TO.conditions) || void 0 === SO || null === (SO = SO[MO]) || void 0 === SO || null === (SO = SO.values) || void 0 === SO ? void 0 : SO.find((DO => DO.name === OO));
            return this._doesEventMatchFilter(HO, DO)
          }))
        }
        register(OO) {
          this._register(OO, !1)
        }
        replace(OO) {
          this._register(OO, !0)
        }
        _register(OO, DO) {
          var MO;
          UM(null === (MO = this._instance) || void 0 === MO ? void 0 : MO._addCaptureHook) || (this._setupEventBasedItems(OO, DO), this._setupActionBasedItems(OO, DO))
        }
        _setupActionBasedItems(OO, DO) {
          const MO = OO.filter((OO => {
            var DO;
            return null === (DO = OO.conditions) || void 0 === DO || null === (DO = DO.actions) || void 0 === DO || null === (DO = DO.values) || void 0 === DO ? void 0 : DO.length
          }));
          var TO;
          if (DO && this._actionToItems.clear(), 0 === MO.length) return void(DO && (null === (TO = this._actionMatcher) || void 0 === TO || TO.replace([])));
          this._actionMatcher || (this._actionMatcher = new Ag(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((OO => this.onAction(OO))));
          const SO = [];
          MO.forEach((OO => {
            var DO;
            null === (DO = OO.conditions) || void 0 === DO || null === (DO = DO.actions) || void 0 === DO || DO.values.forEach((DO => {
              if (SO.push(DO), DO.name) {
                var MO;
                const TO = null !== (MO = this._actionToItems.get(DO.name)) && void 0 !== MO ? MO : [];
                TO.includes(OO.id) || TO.push(OO.id), this._actionToItems.set(DO.name, TO)
              }
            }))
          })), DO ? this._actionMatcher.replace(SO) : this._actionMatcher.register(SO)
        }
        _mergeItemMaps(OO, DO) {
          DO.forEach(((DO, MO) => {
            var TO;
            const SO = null !== (TO = OO.get(MO)) && void 0 !== TO ? TO : [];
            DO.forEach((OO => {
              SO.includes(OO) || SO.push(OO)
            })), OO.set(MO, SO)
          }))
        }
        _setupEventBasedItems(OO, DO) {
          var MO, TO;
          const SO = OO.filter((OO => {
              var DO, MO;
              return (null === (DO = OO.conditions) || void 0 === DO ? void 0 : DO.events) && (null === (MO = OO.conditions) || void 0 === MO || null === (MO = MO.events) || void 0 === MO || null === (MO = MO.values) || void 0 === MO ? void 0 : MO.length) > 0
            })),
            HO = OO.filter((OO => {
              var DO, MO;
              return (null === (DO = OO.conditions) || void 0 === DO ? void 0 : DO.cancelEvents) && (null === (MO = OO.conditions) || void 0 === MO || null === (MO = MO.cancelEvents) || void 0 === MO || null === (MO = MO.values) || void 0 === MO ? void 0 : MO.length) > 0
            })),
            IO = this._buildEventToItemMap(OO, Xa),
            uO = this._buildEventToItemMap(OO, pa);
          DO ? (this._eventToItems = IO, this._cancelEventToItems = uO) : (this._mergeItemMaps(this._eventToItems, IO), this._mergeItemMaps(this._cancelEventToItems, uO)), (0 !== SO.length || 0 !== HO.length || OO.some((OO => {
            var DO;
            return null === (DO = OO.conditions) || void 0 === DO || null === (DO = DO.actions) || void 0 === DO || null === (DO = DO.values) || void 0 === DO ? void 0 : DO.length
          }))) && (null !== (MO = this._captureHookUnsubscribe) && void 0 !== MO || (this._captureHookUnsubscribe = null === (TO = this._instance) || void 0 === TO ? void 0 : TO._addCaptureHook(((OO, DO) => {
            this.onEvent(OO, DO)
          }))))
        }
        onEvent(OO, DO) {
          var MO, TO;
          const SO = this._getLogger(),
            HO = (null == DO || null === (MO = DO.properties) || void 0 === MO ? void 0 : MO.$survey_id) || (null == DO || null === (TO = DO.properties) || void 0 === TO ? void 0 : TO.$product_tour_id);
          if (HO && this.getActivatedIds().includes(HO)) {
            const MO = this._activationOutcome(OO, HO, DO);
            if ("consume" === MO) return SO.info("event consumed activated item, removing it", {
              event: OO,
              itemId: HO
            }), void this._deactivateItems([HO]);
            if ("persist" === MO) return SO.info("shown item promoted to persisted activation", {
              event: OO,
              itemId: HO
            }), this._persistActivation(HO), void this._clearActivationTimestamps([HO])
          }
          if (this._cancelEventToItems.has(OO)) {
            const MO = this._getMatchingItems(OO, DO, pa);
            MO.length > 0 && (SO.info("cancel event matched, cancelling items", {
              event: OO,
              itemsToCancel: MO.map((OO => OO.id))
            }), this._deactivateItems(MO.map((OO => OO.id))), MO.forEach((OO => this._cancelPendingItem(OO.id))))
          }
          if (!this._eventToItems.has(OO)) return;
          SO.info("event name matched", {
            event: OO,
            eventPayload: DO,
            items: this._eventToItems.get(OO)
          });
          const IO = this._getMatchingItems(OO, DO, Xa);
          this._activateItems(IO.map((OO => OO.id)))
        }
        onAction(OO) {
          this._actionToItems.has(OO) && this._activateItems(this._actionToItems.get(OO) || [])
        }
        _activateItems(OO) {
          var DO, MO;
          if (0 === OO.length) return;
          const TO = !!(null === (DO = this._instance) || void 0 === DO || null === (MO = DO.get_session_id) || void 0 === MO ? void 0 : MO.call(DO)),
            SO = [];
          for (const HO of OO) TO && this._shouldPersistArmedActivation(HO) ? this._persistActivation(HO) && this._recordActivationTimestamp(HO) : SO.push(HO);
          SO.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...SO])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(OO) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((DO => DO !== OO));
          const DO = this._getPersistedActivatedIds();
          return !DO.includes(OO) && (this._setActivatedItems([...DO, OO]), this._stampActivationSession(), !0)
        }
        _deactivateItems(OO) {
          const DO = new Set(OO);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((OO => !DO.has(OO)));
          const MO = this._getRawPersistedActivatedIds(),
            TO = MO.filter((OO => !DO.has(OO)));
          TO.length !== MO.length && (this._setActivatedItems(TO), 0 === TO.length && this._clearActivationSession()), this._clearActivationTimestamps(OO), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var OO;
            null === (OO = this._onActivationChanged) || void 0 === OO || OO.call(this)
          } catch (OO) {
            this._getLogger().error("Error while handling activated items change", OO)
          }
        }
        _getRawActivationTimestamps() {
          var OO;
          const DO = this._getActivationTimestampsKey();
          if (!DO) return {};
          const MO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.props[DO];
          return MO && "object" == typeof MO ? MO : {}
        }
        _recordActivationTimestamp(OO) {
          if (!this._getActivationTimestampsKey()) return;
          const DO = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(pS(pS({}, DO), {}, {
            [OO]: Date.now()
          }))
        }
        _clearActivationTimestamps(OO) {
          if (!this._getActivationTimestampsKey()) return;
          const DO = this._getRawActivationTimestamps(),
            MO = {};
          let TO = !1;
          for (const [SO, HO] of Object.entries(DO)) OO.includes(SO) ? TO = !0 : MO[SO] = HO;
          TO && (KM(MO) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(MO))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(OO) {
          if (!this._getPersistedActivatedIds().includes(OO)) return;
          const DO = this._getRawActivationTimestamps()[OO];
          return eM(DO) ? DO : void 0
        }
        _getRawPersistedActivatedIds() {
          var OO;
          const DO = this._getActivatedKey();
          return (null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.props[DO]) || []
        }
        _getPersistedActivatedIds() {
          var OO, DO, MO;
          const TO = this._getRawPersistedActivatedIds();
          if (0 === TO.length) return [];
          const SO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.props[this._getActivatedSessionKey()],
            HO = null === (DO = this._instance) || void 0 === DO || null === (MO = DO.get_session_id) || void 0 === MO ? void 0 : MO.call(DO);
          return HO && SO === HO ? TO : []
        }
        _stampActivationSession() {
          var OO, DO;
          const MO = null === (OO = this._instance) || void 0 === OO || null === (DO = OO.get_session_id) || void 0 === DO ? void 0 : DO.call(OO);
          MO && this._setActivatedSession(MO)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(OO) {
          var DO;
          const MO = null === (DO = this._instance) || void 0 === DO || null === (DO = DO.persistence) || void 0 === DO ? void 0 : DO.props[this._getActivatedSessionKey()];
          if (MO && MO !== OO) {
            const OO = this._getRawPersistedActivatedIds(),
              DO = this._getRawActivationTimestamps();
            OO.length > 0 && (this._setActivatedItems([]), OO.filter((OO => eM(DO[OO]))).forEach((OO => this._cancelPendingItem(OO)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), OO.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((OO => !this._isItemPermanentlyIneligible(OO)))
        }
        dispose() {
          var OO, DO, MO;
          null === (OO = this._sessionIdUnsubscribe) || void 0 === OO || OO.call(this), this._sessionIdUnsubscribe = void 0, null === (DO = this._captureHookUnsubscribe) || void 0 === DO || DO.call(this), this._captureHookUnsubscribe = void 0, null === (MO = this._actionMatcher) || void 0 === MO || MO.dispose(), this._actionMatcher = void 0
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
      jg = class extends Rg {
        constructor(OO, DO) {
          super(OO, DO)
        }
        _getActivatedKey() {
          return kD
        }
        _getActivatedSessionKey() {
          return aD
        }
        _getActivationTimestampsKey() {
          return QD
        }
        _writeActivationTimestamps(OO) {
          var DO;
          null === (DO = this._instance) || void 0 === DO || null === (DO = DO.persistence) || void 0 === DO || DO.register({
            $surveys_activated_timestamps: OO
          })
        }
        _clearActivationTimestampsStore() {
          var OO;
          null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO || OO.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(OO) {
          var DO;
          let MO;
          this._getItems((DO => {
            MO = DO.find((DO => DO.id === OO))
          }));
          const TO = null == MO || null === (DO = MO.appearance) || void 0 === DO ? void 0 : DO.surveyPopupDelaySeconds;
          return eM(TO) && TO > 0
        }
        _getShownEventName() {
          return Ka
        }
        _getItems(OO) {
          var DO;
          null === (DO = this._instance) || void 0 === DO || DO.getSurveys(OO)
        }
        _cancelPendingItem(OO) {
          var DO;
          null === (DO = this._instance) || void 0 === DO || DO.cancelPendingSurvey(OO)
        }
        _getLogger() {
          return QL
        }
        _setActivatedItems(OO) {
          var DO;
          null === (DO = this._instance) || void 0 === DO || null === (DO = DO.persistence) || void 0 === DO || DO.register({
            $surveys_activated: OO
          })
        }
        _setActivatedSession(OO) {
          var DO;
          null === (DO = this._instance) || void 0 === DO || null === (DO = DO.persistence) || void 0 === DO || DO.register({
            $surveys_activated_session: OO
          })
        }
        _clearActivatedSession() {
          var OO;
          null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO || OO.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(OO, DO, MO) {
          var TO;
          if (OO === sa && !1 === (null == MO || null === (TO = MO.properties) || void 0 === TO ? void 0 : TO.$survey_completed)) return "ignore";
          let SO;
          return this._getItems((OO => {
            SO = OO.find((OO => OO.id === DO))
          })), !SO || function(OO) {
            var DO;
            return nQ(OO) && !!(null === (DO = OO.conditions) || void 0 === DO || null === (DO = DO.events) || void 0 === DO ? void 0 : DO.repeatedActivation) || "always" === OO.schedule
          }(SO) ? OO === Ka ? "consume" : "ignore" : OO === Ka ? "persist" : OO === Ua || OO === sa ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      eg = class {
        constructor(OO) {
          this._instance = OO
        }
        initialize() {}
        get(OO) {
          if ("string" == typeof OO) return this._instance.get_property(OO);
          const DO = {};
          for (const MO of OO) {
            const OO = this._instance.get_property(MO);
            UM(OO) || (DO[MO] = OO)
          }
          return DO
        }
        set(OO, DO) {
          this._instance.register("string" == typeof OO ? {
            [OO]: DO
          } : OO)
        }
        remove(OO) {
          "string" != typeof OO ? OO.forEach((OO => this._instance.unregister(OO))) : this._instance.unregister(OO)
        }
      },
      yg = class {
        constructor(OO) {
          this._instance = OO
        }
        get() {
          const OO = this._instance.config;
          return {
            disableSurveys: OO.disable_surveys,
            cookielessMode: !!OO.cookieless_mode,
            advancedEnableSurveys: OO.advanced_enable_surveys,
            requestTimeoutMs: OO.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const OO = null == uM ? void 0 : uM.__PosthogExtensions__;
          if (!OO) return;
          const {
            generateSurveys: DO,
            loadExternalDependency: MO
          } = OO;
          return {
            generateSurveys: DO ? OO => DO(this._instance, OO) : void 0,
            loadExternalDependency: MO ? OO => MO(this._instance, "surveys", OO) : void 0
          }
        }
        createEventReceiver(OO) {
          return new jg(this._instance, OO)
        }
        onMatchingConditionsChanged(OO) {
          const DO = this._instance._addCaptureHook((DO => {
              "$pageview" !== DO && DO !== Ka && DO !== Ua && DO !== sa || OO()
            })),
            MO = () => OO();
          oI(VD, "PHSurveyShown", MO);
          let TO = !1;
          const SO = this._instance.onFeatureFlags((() => {
            TO && OO()
          }));
          return TO = !0, () => {
            TO = !1, DO(), SO(), null == VD || VD.removeEventListener("PHSurveyShown", MO)
          }
        }
      };
    const ig = (null == VD ? void 0 : VD.location) ? rk(VD.location.hash, "__posthog") || rk(location.hash, "state") : null,
      Yg = "_postHogToolbarParams",
      Wg = dI("[Toolbar]"),
      fg = dI("[FeatureFlags]"),
      Ng = dI("[FeatureFlags]", {
        debugEnabled: !0
      }),
      lg = "\" failed. Feature flags didn't load in time.",
      dg = [502, 504],
      qg = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      hg = "connection_error",
      rg = OO => {
        const DO = {};
        for (let MO = 0; OO.length > MO; MO++) DO[OO[MO]] = !0;
        return DO
      },
      cg = OO => {
        const DO = {};
        for (const [MO, TO] of cI(OO || {})) TO && (DO[MO] = TO);
        return DO
      };
    var Jg = class {
      constructor(OO) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = fg, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const OO = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, OO && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var OO, DO;
          const MO = this._refreshIntervalMs,
            TO = null !== (OO = this._dueRefreshIntervalMs) && void 0 !== OO ? OO : MO;
          UM(MO) || UM(TO) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (DO = this._lastRefreshAt) && void 0 !== DO ? DO : 0) < TO || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? MO : Math.min(2 * TO, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var OO;
          "visible" === (null === (OO = this._document) || void 0 === OO ? void 0 : OO.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = OO
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(OO) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (OO) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = OO, this._logger = OO.logger.createLogger("[FeatureFlags]"), Cg(OO.kv.initialize(), (() => {
          this._initializingClient === OO && (this._initializingClient = void 0, this._client = OO, this._finishSetup(OO))
        }))
      }
      _finishSetup(OO) {
        var DO;
        if (this._client === OO) return this._window && oI(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = OO.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (DO = this._crossTabPersistence) || void 0 === DO ? void 0 : DO.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var OO;
        const DO = this._config.refreshIntervalMs,
          MO = !this._config.remoteRequestsDisabled && this._document && !UM(DO) && DO > 0 ? DO : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = MO), MO !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), UM(MO) || (this._refreshIntervalMs = MO, this._dueRefreshIntervalMs = MO, this._scheduleNextRefresh(), (null === (OO = this._document) || void 0 === OO ? void 0 : OO.addEventListener) && (oI(this._document, ZO, this._onVisibilityChange), qI(qg, (OO => {
          oI(this._document, OO, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        UM(this._refreshIntervalMs) || (UM(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var OO, DO;
        UM(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (OO = this._document) || void 0 === OO || null === (DO = OO.removeEventListener) || void 0 === DO || DO.call(OO, "visibilitychange", this._onVisibilityChange), qI(qg, (OO => {
          var DO, MO;
          null === (DO = this._document) || void 0 === DO || null === (MO = DO.removeEventListener) || void 0 === MO || MO.call(DO, OO, this._onUserInteraction, {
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
        var OO, DO, MO;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "WO"), this._settleReloads(this._activeReloads, "WO"), this._client && (this._clearDebouncer(), null === (OO = this._dynamicProperties) || void 0 === OO || OO.dispose(), this._dynamicProperties = void 0, null === (DO = this._crossTabPersistenceUnsubscribe) || void 0 === DO || DO.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (MO = this._window) || void 0 === MO || MO.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(OO) {
        var DO;
        return this._bootstrapState && OO in this._bootstrapState ? this._bootstrapState[OO] : null === (DO = this._client) || void 0 === DO ? void 0 : DO.kv.get(OO)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var OO;
        return !UM(null === (OO = this._client) || void 0 === OO ? void 0 : OO.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(OO) {
        this._persist((() => {
          var DO;
          return null === (DO = this._client) || void 0 === DO ? void 0 : DO.kv.set(OO)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(OO, DO, MO) {
        if (!this._crossTabPersistence || !OO.$enabled_feature_flags) return;
        const TO = this._prop("$enabled_feature_flags") || {},
          SO = OO.$enabled_feature_flags || {},
          HO = DO.flags || DO.featureFlags,
          IO = DO.flags ? Object.entries(DO.flags).filter((OO => {
            let [, DO] = OO;
            return !(null == DO ? void 0 : DO.failed)
          })).map((OO => {
            let [DO] = OO;
            return DO
          })) : [],
          aO = !!DO.errorsWhileComputingFlags && !!DO.flags,
          EO = aO ? IO : MO && !wM(HO) ? Object.keys(HO || {}) : Array.from(new Set([...Object.keys(TO), ...Object.keys(SO)])),
          PO = this._prop("$feature_flag_payloads") || {},
          xO = OO.$feature_flag_payloads || {},
          XO = aO || MO ? EO : Array.from(new Set([...Object.keys(PO), ...Object.keys(xO)])),
          wO = !aO && !MO,
          CO = !!wO || EO,
          ZO = !!wO || XO,
          KO = {
            [uO]: CO,
            [zO]: CO,
            [pO]: ZO
          };
        OO.$feature_flag_details && (KO[kO] = CO);
        for (const uO of [LO, QO, gO]) UM(OO[uO]) || (KO[uO] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(KO)
      }
      _remove(OO) {
        this._persist((() => {
          var DO;
          return null === (DO = this._client) || void 0 === DO ? void 0 : DO.kv.remove(OO)
        }))
      }
      _persist(OO) {
        try {
          OO()
        } catch (OO) {
          this._logger.error("Failed to update feature flag persistence", OO)
        }
      }
      _rebuildEventProperties() {
        const OO = {};
        for (const TO of [uO, pO, LO, wO]) {
          const DO = this._prop(TO);
          UM(DO) || (OO[TO] = DO)
        }
        this._baseEventProperties = OO;
        const DO = pS({}, OO),
          MO = this._prop(zO);
        if (MO)
          for (const [TO, SO] of Object.entries(MO)) DO[`$feature/${TO}`] = SO;
        this._eventPropertiesWithFlagValues = DO
      }
      _isCacheStale() {
        const OO = this._config.cacheTtlMs;
        if (!OO || 0 >= OO) return !1;
        const DO = this._prop(QO);
        return "number" != typeof DO || Date.now() - DO > OO
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const OO = this._config.evaluationContexts;
        return (null == OO ? void 0 : OO.length) ? OO.filter((OO => {
          const DO = OO && "string" == typeof OO && OO.trim().length > 0;
          return DO || this._logger.error("Invalid evaluation context found:", OO, "Expected non-empty string"), DO
        })) : []
      }
      _getValidFlagKeys() {
        const OO = this._config.flagKeys;
        if (!UM(OO)) return OO.filter((OO => {
          const DO = OO && "string" == typeof OO && OO.trim().length > 0;
          return DO || this._logger.error("Invalid flag key found:", OO, "Expected non-empty string"), DO
        }))
      }
      initialize() {
        var OO, DO;
        const MO = this._config,
          TO = null !== (OO = null === (DO = MO.bootstrap) || void 0 === DO ? void 0 : DO.featureFlags) && void 0 !== OO ? OO : {};
        if (Object.keys(TO).length) {
          var SO, HO;
          const OO = null !== (SO = null === (HO = MO.bootstrap) || void 0 === HO ? void 0 : HO.featureFlagPayloads) && void 0 !== SO ? SO : {},
            DO = Object.keys(TO).filter((OO => !UM(TO[OO]))).reduce(((OO, DO) => (OO[DO] = TO[DO], OO)), {}),
            IO = Object.keys(OO).filter((OO => DO[OO])).reduce(((DO, MO) => (DO[MO] = OO[MO], DO)), {});
          return this._receivedFeatureFlags({
            featureFlags: DO,
            featureFlagPayloads: IO
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(OO, DO, MO) {
        var TO, SO;
        const HO = (null == MO ? void 0 : MO.merge) && null !== (TO = this._prop("$enabled_feature_flags")) && void 0 !== TO ? TO : {},
          IO = (null == MO ? void 0 : MO.merge) && null !== (SO = this._prop("$feature_flag_payloads")) && void 0 !== SO ? SO : {},
          uO = pS(pS({}, HO), OO),
          kO = pS(pS({}, IO), DO),
          aO = {};
        for (const [QO, LO] of Object.entries(uO)) aO[QO] = {
          key: QO,
          enabled: zH(LO),
          variant: EH(LO),
          reason: void 0,
          metadata: UM(null == kO ? void 0 : kO[QO]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: kO[QO]
          }
        };
        this._receivedFeatureFlags({
          flags: aO
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const OO = this._prop(kO),
          DO = this._prop(wO),
          MO = this._prop(CO);
        if (!MO && !DO) return OO || {};
        const TO = rI({}, OO || {}),
          SO = [...new Set([...Object.keys(MO || {}), ...Object.keys(DO || {})])];
        for (const uO of SO) {
          var HO, IO;
          const OO = TO[uO],
            SO = null == DO ? void 0 : DO[uO],
            kO = UM(SO) ? null !== (HO = null == OO ? void 0 : OO.enabled) && void 0 !== HO && HO : !!SO,
            aO = UM(SO) ? null == OO ? void 0 : OO.variant : "string" == typeof SO ? SO : void 0,
            QO = null == MO ? void 0 : MO[uO],
            LO = pS(pS({}, OO), {}, {
              enabled: kO,
              variant: kO ? null != aO ? aO : null == OO ? void 0 : OO.variant : void 0
            });
          kO !== (null == OO ? void 0 : OO.enabled) && (LO.original_enabled = null == OO ? void 0 : OO.enabled), aO !== (null == OO ? void 0 : OO.variant) && (LO.original_variant = null == OO ? void 0 : OO.variant), QO && (LO.metadata = pS(pS({}, null == OO ? void 0 : OO.metadata), {}, {
            payload: QO,
            original_payload: null == OO || null === (IO = OO.metadata) || void 0 === IO ? void 0 : IO.payload
          })), TO[uO] = LO
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: OO,
          overriddenPayloads: MO,
          finalDetails: TO
        }), this._override_warning = !0), TO
      }
      getAllFeatureFlags() {
        const OO = this.getFlagVariants(),
          DO = this.getFlagPayloads();
        return Object.keys(OO).map((MO => {
          const TO = OO[MO];
          return {
            key: MO,
            enabled: zH(TO),
            variant: EH(TO),
            payload: gH(DO[MO])
          }
        }))
      }
      getFlagVariants() {
        const OO = this._prop(zO),
          DO = this._prop(wO);
        if (!DO) return OO || {};
        const MO = rI({}, OO || {}),
          TO = Object.keys(DO);
        for (let SO = 0; TO.length > SO; SO++) MO[TO[SO]] = DO[TO[SO]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: OO,
          overriddenFlags: DO,
          finalFlags: MO
        }), this._override_warning = !0), MO
      }
      getFlagPayloads() {
        const OO = this._prop(pO),
          DO = this._prop(CO);
        if (!DO) return OO || {};
        const MO = rI({}, OO || {}),
          TO = Object.keys(DO);
        for (let SO = 0; TO.length > SO; SO++) MO[TO[SO]] = DO[TO[SO]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: OO,
          overriddenPayloads: DO,
          finalPayloads: MO
        }), this._override_warning = !0), MO
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((OO => {
          try {
            OO()
          } catch (OO) {
            this._logger.error("Error while running feature flags reloading callback", OO)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((OO => {
          this._pendingReloads.add(OO), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(OO, DO) {
        OO.forEach((OO => OO({
          status: DO
        }))), OO.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(OO) {
        return this._reloadingHandlers.push(OO), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((DO => DO !== OO))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(OO) {
        this.$anon_distinct_id = OO
      }
      setReloadingPaused(OO) {
        this._reloadingDisabled = OO
      }
      resetFlagCallReported() {
        this._remove(xO)
      }
      _callFlagsEndpoint(OO) {
        var DO;
        this._clearDebouncer();
        const MO = this._client;
        if (!MO || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const TO = {
          token: MO.projectToken,
          distinct_id: MO.distinctId,
          groups: MO.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: pS(pS(pS({}, MO.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: MO.library.name,
            $lib_version: MO.library.version
          }),
          group_properties: this._prop(EO),
          timezone: Yk()
        };
        UM(MO.deviceId) || (TO.$device_id = MO.deviceId), ((null == OO ? void 0 : OO.disableFlags) || this._config.featureFlagsDisabled) && (TO.disable_flags = !0);
        const SO = this._getValidEvaluationEnvironments();
        SO.length && (TO.evaluation_contexts = SO);
        const HO = this._getValidFlagKeys();
        UM(HO) || (TO.flag_keys = HO);
        const IO = this._config.onlyEvaluateSurveyFeatureFlags,
          uO = "/flags/?v=2" + (IO ? "&only_evaluate_survey_feature_flags=true" : ""),
          kO = this._requestGeneration,
          QO = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = QO, this._requestInFlight = !0;
        const LO = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          gO = OO => {
            var DO, MO;
            const SO = null !== (DO = OO.json) && void 0 !== DO ? DO : {},
              HO = 200 !== OO.statusCode;
            if (this._requestInFlight = !1, kO !== this._requestGeneration) return void LO();
            if (this._trackStatusZeroReachability(OO.statusCode), HO || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), TO.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(QO, "skipped");
            this._flagsLoadedFromRemote = !HO;
            const uO = [];
            OO.error ? uO.push(OO.error instanceof Error && "AbortError" === OO.error.name ? "timeout" : OO.error instanceof Error ? hg : "unknown_error") : 200 !== OO.statusCode && uO.push(`api_error_${OO.statusCode}`), SO.errorsWhileComputingFlags && uO.push("errors_while_computing_flags");
            const gO = !!(null === (MO = SO.quotaLimited) || void 0 === MO ? void 0 : MO.includes("feature_flags"));
            gO && uO.push("quota_limited"), this._set({
              [aO]: uO
            }), gO ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : TO.disable_flags || this._receivedFeatureFlags(SO, HO, {
              partialResponse: IO
            }), this._settleReloads(QO, TO.disable_flags ? "skipped" : uO.length || !SO.flags && !SO.featureFlags ? "error" : "loaded"), LO()
          },
          zO = OO => {
            this._requestInFlight = !1, kO === this._requestGeneration ? (this._set({
              [aO]: [hg]
            }), this._logger.error("Feature flag request failed", OO), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(QO, "error"), LO()) : LO()
          };
        let PO = null !== (DO = this._config.requestMaxRetries) && void 0 !== DO ? DO : 1;
        const xO = () => PO > 0 && kO === this._requestGeneration,
          XO = () => {
            if (kO !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(QO, "skipped"), void LO();
            try {
              MO.sendRequest(uO, {
                target: "flags",
                method: "POST",
                body: TO,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((OO => {
                if ((OO => dg.includes(OO.statusCode) || (OO => 0 === OO.statusCode && OO.error instanceof Error && "AbortError" === OO.error.name)(OO))(OO) && xO()) return PO--, void setTimeout(XO, 500);
                gO(OO)
              })).catch(zO)
            } catch (OO) {
              zO(OO)
            }
          };
        XO()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return fk(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(OO) {
        this._consecutiveStatusZeroFailures = Nk(OO, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var MO;
        if (DO.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + OO + lg);
        if (this._checkAndTriggerStaleRefresh()) return;
        const TO = this.getFeatureFlagResult(OO, DO);
        return null !== (MO = null == TO ? void 0 : TO.variant) && void 0 !== MO ? MO : null == TO ? void 0 : TO.enabled
      }
      getFeatureFlagDetails(OO) {
        return this.getFlagsWithDetails()[OO]
      }
      getFeatureFlagPayload(OO) {
        const DO = this.getFeatureFlagResult(OO, {
          send_event: !1
        });
        return null == DO ? void 0 : DO.payload
      }
      getFeatureFlagResult(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (DO.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + OO + lg);
        if (this._checkAndTriggerStaleRefresh()) return;
        const MO = this.getFlagVariants(),
          TO = OO in MO,
          SO = MO[OO],
          HO = this.getFlagPayloads()[OO],
          IO = String(SO),
          uO = this._prop("$feature_flag_request_id") || void 0,
          kO = this._prop("$feature_flag_evaluated_at") || void 0;
        let aO, QO = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var LO;
          const OO = null === (LO = this._client) || void 0 === LO || null === (LO = LO.session) || void 0 === LO ? void 0 : LO.sessionId,
            DO = this._prop(XO);
          OO && OO !== DO && (QO = {}, aO = OO)
        }
        if (!DO.send_event && "send_event" in DO) aO && this._set({
          [xO]: QO,
          [XO]: aO
        });
        else if (OO in QO && QO[OO].includes(IO)) aO && this._set({
          [xO]: QO,
          [XO]: aO
        });
        else {
          var gO, zO, EO, PO, pO, wO, CO, ZO, KO, UO, sO, AO, RO;
          wM(QO[OO]) ? QO[OO].push(IO) : QO[OO] = [IO], this._set(pS({
            [xO]: QO
          }, aO ? {
            [XO]: aO
          } : {}));
          const DO = this.getFeatureFlagDetails(OO),
            MO = [...null !== (gO = this._prop("$feature_flag_errors")) && void 0 !== gO ? gO : []];
          UM(SO) && MO.push("flag_missing");
          const TO = {
            $feature_flag: OO,
            $feature_flag_response: SO,
            $feature_flag_payload: null != HO ? HO : null,
            $feature_flag_request_id: uO,
            $feature_flag_evaluated_at: kO,
            $feature_flag_bootstrapped_response: null !== (zO = null === (EO = this._config.bootstrap) || void 0 === EO || null === (EO = EO.featureFlags) || void 0 === EO ? void 0 : EO[OO]) && void 0 !== zO ? zO : null,
            $feature_flag_bootstrapped_payload: null !== (PO = null === (pO = this._config.bootstrap) || void 0 === pO || null === (pO = pO.featureFlagPayloads) || void 0 === pO ? void 0 : pO[OO]) && void 0 !== PO ? PO : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          UM(null == DO || null === (wO = DO.metadata) || void 0 === wO ? void 0 : wO.has_experiment) || (TO.$feature_flag_has_experiment = DO.metadata.has_experiment), UM(null == DO || null === (CO = DO.metadata) || void 0 === CO ? void 0 : CO.version) || (TO.$feature_flag_version = DO.metadata.version);
          const LO = null !== (ZO = null == DO || null === (KO = DO.reason) || void 0 === KO ? void 0 : KO.description) && void 0 !== ZO ? ZO : null == DO || null === (UO = DO.reason) || void 0 === UO ? void 0 : UO.code;
          LO && (TO.$feature_flag_reason = LO), (null == DO || null === (sO = DO.metadata) || void 0 === sO ? void 0 : sO.id) && (TO.$feature_flag_id = DO.metadata.id), UM(null == DO ? void 0 : DO.original_variant) && UM(null == DO ? void 0 : DO.original_enabled) || (TO.$feature_flag_original_response = UM(DO.original_variant) ? DO.original_enabled : DO.original_variant), (null == DO || null === (AO = DO.metadata) || void 0 === AO ? void 0 : AO.original_payload) && (TO.$feature_flag_original_payload = null == DO || null === (RO = DO.metadata) || void 0 === RO ? void 0 : RO.original_payload), MO.length && (TO.$feature_flag_error = MO.join(",")), this._captureFeatureFlagCalled(TO)
        }
        return TO ? {
          key: OO,
          enabled: !!SO,
          variant: "string" == typeof SO ? SO : void 0,
          payload: gH(HO)
        } : void 0
      }
      _captureFeatureFlagCalled(OO) {
        try {
          var DO;
          null === (DO = this._client) || void 0 === DO || DO.capture("$feature_flag_called", OO)
        } catch (OO) {
          this._logger.error("Failed to capture feature flag call", OO)
        }
      }
      getRemoteConfigPayload(OO, DO) {
        this._getRemoteConfigPayload(OO, DO)
      }
      _getRemoteConfigPayload(OO, DO) {
        var MO = this;
        return BM((function*() {
          const TO = MO._client;
          if (!TO) return;
          const SO = {
              distinct_id: TO.distinctId,
              token: TO.projectToken,
              person_properties: {
                $lib: TO.library.name,
                $lib_version: TO.library.version
              }
            },
            HO = MO._getValidEvaluationEnvironments();
          HO.length && (SO.evaluation_contexts = HO);
          const IO = MO._getValidFlagKeys();
          let uO;
          UM(IO) || (SO.flag_keys = IO);
          try {
            var kO;
            const DO = null === (kO = (yield TO.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: SO,
              compression: MO._config.compression,
              sentAt: "body",
              timeoutMs: MO._config.requestTimeoutMs
            })).json) || void 0 === kO ? void 0 : kO.featureFlagPayloads;
            uO = (null == DO ? void 0 : DO[OO]) || void 0
          } catch (OO) {
            return void MO._logger.error("Remote config feature flag request failed", OO)
          }
          try {
            DO(uO)
          } catch (OO) {
            MO._logger.error("Remote config feature flag callback failed", OO)
          }
        }))()
      }
      isFeatureEnabled(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (DO.fresh && !this._flagsLoadedFromRemote) return DO.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + OO + lg), DO.defaultValue;
        const MO = this.getFeatureFlag(OO, DO);
        return UM(MO) ? DO.defaultValue : !!MO
      }
      addFeatureFlagsHandler(OO) {
        this.featureFlagEventHandlers.push(OO)
      }
      removeFeatureFlagsHandler(OO) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((DO => DO !== OO))
      }
      receivedFeatureFlags(OO, DO, MO) {
        this._receivedFeatureFlags(OO, DO, MO)
      }
      _receivedFeatureFlags(OO, DO, MO) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const TO = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            SO = arguments.length > 4 ? arguments[4] : void 0,
            HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fg;
          const IO = ((OO, DO) => {
              const MO = OO.flags;
              if (MO) {
                const DO = Object.fromEntries(Object.keys(MO).map((OO => {
                    var DO;
                    return [OO, null !== (DO = MO[OO].variant) && void 0 !== DO ? DO : MO[OO].enabled]
                  }))),
                  TO = Object.fromEntries(Object.keys(MO).filter((OO => MO[OO].enabled)).filter((OO => {
                    var DO;
                    return !UM(null === (DO = MO[OO].metadata) || void 0 === DO ? void 0 : DO.payload)
                  })).map((OO => {
                    var DO;
                    return [OO, null === (DO = MO[OO].metadata) || void 0 === DO ? void 0 : DO.payload]
                  })));
                return pS(pS({}, OO), {}, {
                  featureFlags: DO,
                  featureFlagPayloads: TO
                })
              }
              return OO.featureFlags && DO.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), OO
            })(OO, HO),
            aO = IO.flags,
            EO = IO.featureFlags,
            PO = IO.featureFlagPayloads;
          if (!EO) return;
          const xO = OO.requestId,
            XO = OO.evaluatedAt;
          if (wM(EO)) {
            HO.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const OO = {};
            if (EO)
              for (let DO = 0; EO.length > DO; DO++) OO[EO[DO]] = !0;
            return {
              [uO]: EO,
              [zO]: OO,
              [gO]: !1
            }
          }
          let wO = EO,
            CO = PO,
            ZO = aO;
          if (null == SO ? void 0 : SO.partialResponse) {
            const OO = Object.keys(wO),
              SO = CO || {};
            wO = pS(pS({}, DO), wO), CO = pS(pS({}, MO), SO), OO.forEach((OO => {
              OO in SO || null == CO || delete CO[OO]
            })), ZO = pS(pS({}, TO), ZO)
          } else if (OO.errorsWhileComputingFlags)
            if (aO) {
              const OO = new Set(Object.keys(aO).filter((OO => {
                var DO;
                return !(null === (DO = aO[OO]) || void 0 === DO ? void 0 : DO.failed)
              })));
              wO = pS(pS({}, DO), Object.fromEntries(Object.entries(wO).filter((DO => {
                let [MO] = DO;
                return OO.has(MO)
              }))));
              const SO = Object.fromEntries(Object.entries(CO || {}).filter((DO => {
                let [MO] = DO;
                return OO.has(MO)
              })));
              CO = pS(pS({}, MO), SO), OO.forEach((OO => {
                OO in SO || null == CO || delete CO[OO]
              })), ZO = pS(pS({}, TO), Object.fromEntries(Object.entries(ZO || {}).filter((DO => {
                let [MO] = DO;
                return OO.has(MO)
              }))))
            } else wO = pS(pS({}, DO), wO), CO = pS(pS({}, MO), CO), ZO = pS(pS({}, TO), ZO);
          return pS(pS({
            [uO]: Object.keys(cg(wO)),
            [zO]: wO || {},
            [pO]: CO || {},
            [kO]: ZO || {},
            [gO]: !0 === OO.minimalFlagCalledEvents
          }, xO ? {
            [LO]: xO
          } : {}), XO ? {
            [QO]: XO
          } : {})
        }(OO, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), MO, this._logger);
        if (TO)
          if (!1 === (null == MO ? void 0 : MO.persist)) {
            const OO = !UM(this._client.kv.get(zO));
            this._bootstrapState = TO, OO || this._set(TO)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(TO, OO, !!(null == MO ? void 0 : MO.partialResponse)), this._set(TO);
        else DO && this._fallBackToPersistedFlags();
        DO || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(DO)
      }
      override(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: OO,
          suppressWarning: DO
        })
      }
      overrideFeatureFlags(OO) {
        this._overrideFeatureFlags(OO)
      }
      _overrideFeatureFlags(OO) {
        if (this._client) {
          if (!1 === OO) return this._remove([wO, CO]), this._fireFeatureFlagsCallbacks(), void Ng.info("All overrides cleared");
          if (wM(OO)) return this._set({
            [wO]: rg(OO)
          }), this._fireFeatureFlagsCallbacks(), void Ng.info("Flag overrides set", {
            flags: OO
          });
          if (OO && "object" == typeof OO && ("flags" in OO || "payloads" in OO)) {
            var DO;
            const MO = OO;
            this._override_warning = Boolean(null !== (DO = MO.suppressWarning) && void 0 !== DO && DO);
            const TO = {},
              SO = MO.flags,
              HO = MO.payloads;
            return SO && (TO[wO] = wM(SO) ? rg(SO) : SO), HO && (TO[CO] = HO), Object.keys(TO).length && this._set(TO), !1 === SO && !1 === HO ? this._remove([wO, CO]) : !1 === SO ? this._remove(wO) : !1 === HO && this._remove(CO), this._fireFeatureFlagsCallbacks(), !1 === SO ? Ng.info("Flag overrides cleared") : SO && Ng.info("Flag overrides set", {
              flags: SO
            }), void(!1 === HO ? Ng.info("Payload overrides cleared") : HO && Ng.info("Payload overrides set", {
              payloads: HO
            }))
          }
          if (OO && "object" == typeof OO) return this._set({
            [wO]: OO
          }), this._fireFeatureFlagsCallbacks(), void Ng.info("Flag overrides set", {
            flags: OO
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: OO
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(OO) {
        if (this.addFeatureFlagsHandler(OO), this._hasLoadedFlags) {
          const {
            flags: DO,
            flagVariants: MO
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            OO(DO, MO)
          } catch (OO) {
            this._logger.error("Error while running feature flags callback", OO)
          }
        }
        return () => this.removeFeatureFlagsHandler(OO)
      }
      updateEarlyAccessFeatureEnrollment(OO, DO, MO) {
        var TO;
        const SO = (this._prop("$early_access_features") || []).find((DO => DO.flagKey === OO)),
          HO = {
            [`$feature_enrollment/${OO}`]: DO
          },
          IO = {
            $feature_flag: OO,
            $feature_enrollment: DO,
            $set: HO
          };
        SO && (IO.$early_access_feature_name = SO.name), MO && (IO.$feature_enrollment_stage = MO);
        const kO = pS(pS({}, this.getFlagVariants()), {}, {
          [OO]: DO
        });
        null === (TO = this._crossTabPersistence) || void 0 === TO || TO.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [OO],
          $enabled_feature_flags: [OO],
          $stored_person_properties: Object.keys(HO)
        }), this._set({
          [uO]: Object.keys(cg(kO)),
          [zO]: kO,
          [PO]: pS(pS({}, this._prop("$stored_person_properties") || {}), HO)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var aO;
          null === (aO = this._client) || void 0 === aO || aO.capture("$feature_enrollment_update", IO)
        } catch (OO) {
          this._logger.error("Failed to capture early access feature enrollment", OO)
        }
      }
      getEarlyAccessFeatures(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 ? arguments[2] : void 0;
        const TO = this._prop(IO);
        !TO || DO ? this._getEarlyAccessFeatures(OO, MO) : OO(TO)
      }
      _getEarlyAccessFeatures(OO, DO) {
        var MO = this;
        return BM((function*() {
          const TO = MO._client;
          if (!TO) return;
          const SO = DO ? `&${DO.map((OO=>`stage=${OO}`)).join("&")}` : "";
          let HO;
          try {
            const OO = yield TO.sendRequest(`/api/early_access_features/?token=${TO.projectToken}${SO}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!OO.json) return;
            HO = OO.json.earlyAccessFeatures, MO._set({
              [IO]: HO
            })
          } catch (OO) {
            return void MO._logger.error("Early access feature request failed", OO)
          }
          try {
            OO(HO)
          } catch (OO) {
            MO._logger.error("Early access feature callback failed", OO)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const OO = this.getFlags(),
          DO = this.getFlagVariants();
        return {
          flags: OO.filter((OO => DO[OO])),
          flagVariants: Object.keys(DO).filter((OO => DO[OO])).reduce(((OO, MO) => (OO[MO] = DO[MO], OO)), {})
        }
      }
      _fireFeatureFlagsCallbacks(OO) {
        this._rebuildEventProperties();
        const {
          flags: DO,
          flagVariants: MO
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((TO => {
          try {
            TO(DO, MO, {
              errorsLoading: OO
            })
          } catch (OO) {
            this._logger.error("Error while running feature flags callback", OO)
          }
        }))
      }
      setPersonPropertiesForFlags(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(OO, DO)
      }
      _setPersonPropertiesForFlags(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const MO = this._prop("$stored_person_properties") || {},
          TO = (null == OO ? void 0 : OO.$set) || ((null == OO ? void 0 : OO.$set_once) ? {} : OO),
          SO = null == OO ? void 0 : OO.$set_once,
          HO = {};
        if (SO)
          for (const IO in SO)({}).hasOwnProperty.call(SO, IO) && (IO in MO || (HO[IO] = SO[IO]));
        this._set({
          [PO]: pS(pS(pS({}, MO), HO), TO)
        }), DO && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const MO = pS({}, this._prop("$stored_person_properties") || {});
        OO.forEach((OO => {
          delete MO[OO]
        })), this._set({
          [PO]: MO
        }), DO && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(PO), OO && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const MO = this._prop("$stored_group_properties") || {},
          TO = pS({}, MO);
        for (const SO of Object.keys(OO)) TO[SO] = pS(pS({}, MO[SO]), OO[SO]);
        this._set({
          [EO]: TO
        }), DO && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(OO) {
        if (OO) {
          const DO = this._prop("$stored_group_properties") || {};
          this._set({
            [EO]: pS(pS({}, DO), {}, {
              [OO]: {}
            })
          })
        } else this._remove(EO)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "WO"), this._settleReloads(this._activeReloads, "WO"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Bg = dI("[FeatureFlags]");
    var mg = class {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(OO, DO)
      }
      update(OO, DO) {
        this._snapshot = ((OO, DO) => {
          var MO, TO, SO, HO, IO, uO, kO, aO;
          return {
            bootstrap: {
              featureFlags: null !== (MO = null === (TO = OO.bootstrap) || void 0 === TO ? void 0 : TO.featureFlags) && void 0 !== MO ? MO : void 0,
              featureFlagPayloads: null !== (SO = null === (HO = OO.bootstrap) || void 0 === HO ? void 0 : HO.featureFlagPayloads) && void 0 !== SO ? SO : void 0
            },
            remoteRequestsDisabled: DO,
            featureFlagsDisabled: !!OO.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!OO.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!OO.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: OO.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (IO = OO.remote_config_refresh_interval_ms) && void 0 !== IO ? IO : 3e5,
            idleRefreshBackoff: UM(OO.remote_config_refresh_interval_ms),
            requestTimeoutMs: OO.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (uO = OO.feature_flag_request_max_retries) && void 0 !== uO ? uO : 1),
            compression: OO.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (kO = null !== (aO = OO.evaluation_contexts) && void 0 !== aO ? aO : OO.evaluation_environments) && void 0 !== kO ? kO : [],
            flagKeys: wM(OO.flag_keys) ? OO.flag_keys : void 0
          }
        })(OO, DO), !OO.evaluation_environments || OO.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Bg.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), UM(OO.flag_keys) || wM(OO.flag_keys) || Bg.error("Invalid flag_keys found:", OO.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Fg = OO => lM(OO) && ("RangeError" === OO.name && 0 === OO.message.indexOf("Maximum call stack size exceeded") || "InternalError" === OO.name && "too much recursion" === OO.message),
      tg = dI("[Error tracking]"),
      og = "webkit-masked-url:",
      vg = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Vg = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", og],
      bg = ["__firefox__", "__gCrWeb"],
      Gg = "Refusing to render web experiment since the viewer is a likely bot",
      ng = {
        icontains: (OO, DO) => DO.toLowerCase().indexOf(OO.toLowerCase()) > -1,
        not_icontains: (OO, DO) => -1 === DO.toLowerCase().indexOf(OO.toLowerCase()),
        regex: (OO, DO) => OL(DO, OO),
        not_regex: (OO, DO) => !OL(DO, OO),
        exact: (OO, DO) => DO === OO,
        is_not: (OO, DO) => DO !== OO
      },
      Oz = dI("[Conversations]"),
      Dz = "Conversations not available yet.";

    function Mz(OO, DO) {
      var MO, TO, SO, HO, IO, uO, kO;
      const aO = null !== (MO = null == OO ? void 0 : OO.flushIntervalMs) && void 0 !== MO ? MO : 3e3,
        QO = null !== (TO = null == OO ? void 0 : OO.maxBufferSize) && void 0 !== TO ? TO : 100,
        LO = (null == DO ? void 0 : DO.consoleCapture) ? void 0 : null !== (SO = null == OO ? void 0 : OO.maxLogsPerInterval) && void 0 !== SO ? SO : 1e3,
        gO = UM(LO) ? Math.max(QO, 2048) : Math.max(QO, LO),
        zO = pS(pS({}, function() {
          let OO = "",
            DO = "";
          try {
            var MO;
            const TO = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              SO = null == TO || null === (MO = TO.navigator) || void 0 === MO ? void 0 : MO.userAgent;
            SO && ([OO, DO] = VT(SO))
          } catch (OO) {}
          return function(OO, DO) {
            const MO = function(OO) {
              if (OO) return {}.hasOwnProperty.call(wI, OO) ? wI[OO] : OO
            }(OO);
            return pS(pS({}, MO ? {
              "os.name": MO
            } : {}), DO ? {
              "os.version": DO
            } : {})
          }(OO, DO)
        }()), null == OO ? void 0 : OO.resourceAttributes);
      return {
        serviceName: null !== (HO = null !== (IO = null == zO ? void 0 : zO["service.name"]) && void 0 !== IO ? IO : null == OO ? void 0 : OO.serviceName) && void 0 !== HO ? HO : null == DO ? void 0 : DO.serviceNameDefault,
        serviceVersion: null !== (uO = null == zO ? void 0 : zO["service.version"]) && void 0 !== uO ? uO : null == OO ? void 0 : OO.serviceVersion,
        environment: null !== (kO = null == zO ? void 0 : zO["deployment.environment"]) && void 0 !== kO ? kO : null == OO ? void 0 : OO.environment,
        resourceAttributes: zO,
        beforeSend: null == OO ? void 0 : OO.beforeSend,
        flushIntervalMs: aO,
        maxBufferSize: QO,
        maxQueueSize: gO,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: aO,
        maxLogsPerInterval: LO,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Tz = ["debug", "log", "warn", "error", "info"],
      Sz = OO => {
        for (; null == OO ? void 0 : OO.__rrweb_original__;) OO = OO.__rrweb_original__;
        return OO
      },
      Hz = "console",
      Iz = "__posthogHandledLogsRequestError",
      uz = (OO, DO) => {
        const MO = OO instanceof Error ? OO : new Error(DO);
        return MO[Iz] = !0, MO
      },
      kz = OO => !!OO && "object" == typeof OO && !0 === OO[Iz];
    var az = class {
      get _coreLogger() {
        var OO = this;
        return pS(pS({}, this._logger), {}, {
          error: function() {
            for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
            MO.some(kz) || OO._logger.error(...MO)
          }
        })
      }
      constructor(OO, DO) {
        var MO;
        this._configSource = OO, this._getSdkContext = DO, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = dI("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var OO, DO;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (OO = this._core) || void 0 === OO || OO.onReconnect(), null === (DO = this._consoleCore) || void 0 === DO || DO.onReconnect())
        }, this._isLogsEnabled = !!(null === (MO = OO.get()) || void 0 === MO ? void 0 : MO.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (TO) {
            this._window = void 0
          }
          this._window && (oI(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(OO, DO, MO, TO) {
        this._listenForReconnect();
        const SO = Mz(this._configSource.get(), MO);
        return [new yI(this._createHost(OO, DO), SO, this._coreLogger, (() => this._getSdkContext()), (OO => OO()), void 0, TO), SO]
      }
      _getCore() {
        const OO = this._configSource.get();
        var DO;
        return this._core && this._resolvedFrom === OO || (null === (DO = this._core) || void 0 === DO || DO.reset(), this._resolvedFrom = OO, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (OO => {
          this._queue = OO
        }))), this._core
      }
      _getConsoleCore() {
        const OO = this._configSource.get();
        var DO;
        return this._consoleCore && this._consoleResolvedFrom === OO || (null === (DO = this._consoleCore) || void 0 === DO || DO.reset(), this._consoleResolvedFrom = OO, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (OO => {
          this._consoleQueue = OO
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Hz)), this._consoleCore
      }
      setup(OO) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = OO, this._logger = OO.logger.createLogger("[logs]"), Cg(OO.kv.initialize(), (() => {
          this._disposed || this._finishSetup(OO)
        }))
      }
      _finishSetup(OO) {
        var DO;
        this._listenForReconnect(), (null === (DO = this._configSource.get()) || void 0 === DO ? void 0 : DO.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && OO.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let MO = !1;
        const TO = OO.onRemoteConfig((OO => {
          var DO;
          MO = OO.ok && !0 === (null === (DO = OO.config.logs) || void 0 === DO ? void 0 : DO.captureConsoleLogs), this.onRemoteConfig(OO)
        }));
        this._disposed ? TO.dispose() : (this._remoteConfigSubscription = TO, MO || this.loadIfEnabled())
      }
      dispose() {
        var OO, DO, MO, TO, SO, HO, IO;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (OO = this._remoteConfigSubscription) || void 0 === OO || OO.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (DO = this._window) || void 0 === DO || DO.removeEventListener("online", this._onReconnect), null === (MO = this._consoleLogsDispose) || void 0 === MO || MO.call(this), this._consoleLogsDispose = void 0, null === (TO = this._core) || void 0 === TO || TO.clearQueue(), null === (SO = this._consoleCore) || void 0 === SO || SO.clearQueue(), null === (HO = this._core) || void 0 === HO || HO.reset(), null === (IO = this._consoleCore) || void 0 === IO || IO.reset())
      }
      onRemoteConfig(OO) {
        var DO, MO;
        if (this._disposed) return;
        const TO = OO.ok ? null === (DO = OO.config.logs) || void 0 === DO ? void 0 : DO.captureConsoleLogs : void 0;
        jM(TO) ? this._stopRecorderStartedByPersistedHint() : (null === (MO = this._client) || void 0 === MO || MO.kv.set(this._configSource.captureHintKey, !!TO), TO ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var OO, DO, MO, TO;
        this._stopConsoleRecorder(), null === (OO = this._core) || void 0 === OO || OO.clearQueue(), this._queue = [], null === (DO = this._core) || void 0 === DO || DO.reset(), null === (MO = this._consoleCore) || void 0 === MO || MO.clearQueue(), this._consoleQueue = [], null === (TO = this._consoleCore) || void 0 === TO || TO.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(OO) {
        !this._disposed && this._client && this._getCore().captureLog(OO)
      }
      captureConsoleLog(OO) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(OO)
      }
      captureBufferedConsoleLog(OO, DO, MO) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(OO, {
          context: DO,
          occurredAtMs: MO
        })
      }
      _onOptOut() {
        var OO;
        this._stopConsoleRecorder(), null === (OO = this._consoleCore) || void 0 === OO || OO.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var OO, DO = this;
        if (this._isRecordingConsole || !(null === (OO = this._window) || void 0 === OO ? void 0 : OO.console)) return;
        const MO = Mz(this._configSource.get()).maxBufferSize;
        let TO = !0;
        this._consoleRecorderUnpatchers.push((() => {
          TO = !1
        }));
        for (const SO of Tz) {
          let HO;
          try {
            HO = Sz(this._window.console[SO])
          } catch (OO) {
            continue
          }
          HO && this._consoleRecorderUnpatchers.push(Mg(this._window.console, SO, (OO => {
            const IO = function() {
              for (var HO = arguments.length, IO = new Array(HO), uO = 0; uO < HO; uO++) IO[uO] = arguments[uO];
              try {
                TO && DO._recordConsoleEntry(SO, IO, MO)
              } catch (SO) {}
              return OO.apply(DO._window.console, IO)
            };
            return IO.__rrweb_original__ = HO, IO
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(OO, DO, MO) {
        var TO;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== DO.length)
          if (null === (TO = this._client) || void 0 === TO ? void 0 : TO.canCapture) {
            if (MO > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: OO,
                  args: DO,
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
          for (const OO of this._consoleRecorderUnpatchers) OO();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const OO = this._consoleBuffer;
        return this._stopConsoleRecorder(), OO
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (OO, DO) => this.captureLog({
            body: OO,
            level: "trace",
            attributes: DO
          }),
          debug: (OO, DO) => this.captureLog({
            body: OO,
            level: "debug",
            attributes: DO
          }),
          info: (OO, DO) => this.captureLog({
            body: OO,
            level: "info",
            attributes: DO
          }),
          warn: (OO, DO) => this.captureLog({
            body: OO,
            level: "warn",
            attributes: DO
          }),
          error: (OO, DO) => this.captureLog({
            body: OO,
            level: "error",
            attributes: DO
          }),
          fatal: (OO, DO) => this.captureLog({
            body: OO,
            level: "fatal",
            attributes: DO
          })
        }), this._capture_logger
      }
      flushLogs(OO) {
        this._client && (OO ? this._flushViaTransport(OO) : (this._core && this._core.flush().catch((OO => this._logFlushError(OO))), this._consoleCore && this._consoleCore.flush().catch((OO => this._logFlushError(OO)))))
      }
      flush() {
        var OO = this;
        return BM((function*() {
          var DO, MO;
          const TO = null === (DO = OO._core) || void 0 === DO ? void 0 : DO.flush().catch((DO => OO._logFlushError(DO))),
            SO = null === (MO = OO._consoleCore) || void 0 === MO ? void 0 : MO.flush().catch((DO => OO._logFlushError(DO)));
          yield TO, yield SO
        }))()
      }
      _logFlushError(OO) {
        kz(OO) || this._logger.error("PostHog logs flush failed:", OO)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const OO = this._getConsoleLoader();
        if (OO) {
          this._isLoading = !0;
          try {
            OO(((OO, DO) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (OO || !DO) this._logger.error("Could not load logs script", OO), this._stopConsoleRecorder();
                else {
                  const OO = this._takeConsoleBuffer();
                  this._consoleLogsDispose = DO.initialize(this._client), this._isLoaded = !0, OO.length > 0 && DO.replay(this._client, OO)
                }
            }))
          } catch (OO) {
            throw this._isLoading = !1, OO
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(OO, DO) {
        const MO = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !MO.canCapture
          },
          getPersistedProperty: DO => DO === kM.LogsQueue ? OO() : void 0,
          setPersistedProperty(OO, MO) {
            OO === kM.LogsQueue && DO(null != MO ? MO : [])
          },
          _sendLogsBatch: OO => this._sendLogsBatch(OO),
          getLibraryId: () => MO.library.name,
          getLibraryVersion: () => MO.library.version
        }
      }
      _sendLogsBatch(OO) {
        return new Promise((DO => {
          if (fk(this._consecutiveStatusZeroFailures, 3)) return void DO({
            kind: "fatal",
            error: uz(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let MO = !1;
          const TO = OO => {
              MO || (MO = !0, clearTimeout(SO), DO(OO))
            },
            SO = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), TO({
                kind: "retry-later",
                error: uz(void 0, "logs request timed out")
              })
            }), 9e4),
            HO = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: OO,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((OO => {
            var DO;
            const MO = OO.statusCode;
            this._trackEndpointReachability(MO, HO), MO >= 200 && 300 > MO ? TO({
              kind: "ok"
            }) : 413 === MO ? TO({
              kind: "too-large"
            }) : 0 !== MO && 408 !== MO && 429 !== MO && 500 > MO ? TO({
              kind: "fatal",
              error: new Error(`logs request failed with status ${MO}`)
            }) : 0 === MO ? (OO.error || this._logger.warn("Logs request failed before receiving an HTTP response"), TO({
              kind: "retry-later",
              error: uz(OO.error, "logs request failed before receiving an HTTP response")
            })) : TO({
              kind: "retry-later",
              error: null !== (DO = OO.error) && void 0 !== DO ? DO : new Error(`logs request failed with status ${MO}`)
            })
          }), (OO => {
            TO({
              kind: "retry-later",
              error: OO
            })
          }))
        }))
      }
      _trackEndpointReachability(OO, DO) {
        (0 !== OO || DO) && (this._consecutiveStatusZeroFailures = Nk(OO, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(OO) {
        this._queue.length > 0 && this._drainQueueViaTransport(OO, this._queue, this._resolvedConfig, this._client.library.name, (OO => {
          this._queue = OO
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(OO, this._consoleQueue, this._consoleResolvedConfig, Hz, (OO => {
          this._consoleQueue = OO
        }))
      }
      _drainQueueViaTransport(OO, DO, MO, TO, SO) {
        if (0 === DO.length) return;
        const HO = DO.map((OO => OO.record));
        SO([]);
        const IO = AI(HO, sI(MO, this._client.library.name, this._client.library.version), TO, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: IO,
          compression: "best-available",
          transport: OO,
          timeoutMs: 6e4
        }).catch((OO => this._logFlushError(OO)))
      }
    };
    const Qz = dI("[NetworkMetrics]"),
      Lz = () => {
        var OO;
        return (null == VD || null === (OO = VD.performance) || void 0 === OO ? void 0 : OO.now) ? VD.performance.now() : Date.now()
      },
      gz = {
        "http:": 80,
        "https:": 443
      },
      zz = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Ez = (OO, DO) => {
        var MO;
        const TO = String(DO);
        return {
          method: String(OO).toUpperCase(),
          url: (null === (MO = dk(TO)) || void 0 === MO ? void 0 : MO.href) || TO
        }
      },
      Pz = function(OO, DO, MO, TO, SO, HO) {
        let IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var uO, kO;
          const aO = SO();
          if (!aO) return;
          const QO = MO || void 0,
            LO = Lz() - TO,
            gO = dk(DO.url);
          if (gO && "http:" !== gO.protocol && "https:" !== gO.protocol) return;
          const zO = {
              url: (null == gO ? void 0 : gO.href) || DO.url,
              method: DO.method
            },
            EO = CM(aO.name) ? aO.name(zO) : sM(aO.name) ? aO.name : "http.client.request.duration";
          if (!EO) return;
          const PO = IO && !QO ? void 0 : ((OO, DO) => OO ? 400 > OO ? void 0 : String(OO) : (null == DO ? void 0 : DO.name) || "_OTHER")(QO, HO),
            xO = pS(pS(pS(pS(pS({}, (OO => {
              const DO = zz.has(OO) ? OO : "_OTHER";
              return pS({
                "http.request.method": DO
              }, "_OTHER" === DO && OO !== DO ? {
                "http.request.method_original": OO
              } : {})
            })(zO.method)), gO ? (OO => {
              return {
                "server.address": OO.hostname.startsWith("[") && OO.hostname.endsWith("]") ? OO.hostname.slice(1, -1) : OO.hostname,
                "server.port": Number(OO.port) || gz[OO.protocol],
                "url.scheme": OO.protocol.slice(0, -1),
                "url.template": (DO = OO.pathname, DO.split("/").map((OO => (OO => /^\d+$/.test(OO) || OO.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(OO))(OO) ? ":id" : OO)).join("/"))
              };
              var DO
            })(gO) : {}), QO ? {
              "http.response.status_code": QO
            } : {}), PO ? {
              "error.type": PO
            } : {}), null === (uO = aO.attributes) || void 0 === uO ? void 0 : uO.call(aO, zO, {
              status: QO,
              durationMs: LO
            }));
          null === (kO = OO.metrics) || void 0 === kO || kO.histogram(EO, LO, {
            unit: "ms",
            attributes: xO
          })
        } catch (OO) {
          Qz.error("Failed to record network metric", OO)
        }
      },
      xz = () => {},
      Xz = (OO, DO) => CM(null == VD ? void 0 : VD.fetch) ? Mg(VD, "fetch", (MO => function() {
        for (var TO = arguments.length, SO = new Array(TO), HO = 0; HO < TO; HO++) SO[HO] = arguments[HO];
        const IO = Lz(),
          uO = MO.apply(this, SO);
        if (!DO()) return uO;
        try {
          var kO, aO, QO;
          const [MO, TO] = SO, HO = Ez(null !== (kO = null !== (aO = null == TO ? void 0 : TO.method) && void 0 !== aO ? aO : null == MO ? void 0 : MO.method) && void 0 !== kO ? kO : "GET", null !== (QO = null == MO ? void 0 : MO.url) && void 0 !== QO ? QO : MO);
          return uO.then((MO => (Pz(OO, HO, null == MO ? void 0 : MO.status, IO, DO, void 0, !0), MO)), (MO => {
            throw Pz(OO, HO, void 0, IO, DO, MO), MO
          }))
        } catch (OO) {
          return Qz.error("Failed to observe fetch", OO), uO
        }
      })) : xz,
      pz = (OO, DO) => {
        var MO;
        const TO = null == VD || null === (MO = VD.XMLHttpRequest) || void 0 === MO ? void 0 : MO.prototype;
        if (!TO) return xz;
        const SO = new WeakMap,
          HO = Mg(TO, "open", (OO => function() {
            for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
            try {
              (() => pQ.has(this))() || SO.set(this, Ez(MO[0], MO[1]))
            } catch (OO) {
              Qz.error("Failed to observe XHR open", OO)
            }
            return OO.apply(this, MO)
          })),
          IO = Mg(TO, "send", (MO => function() {
            let TO;
            try {
              const MO = SO.get(this);
              if (MO && DO()) {
                const SO = Lz();
                TO = () => {
                  this.removeEventListener("loadend", TO), Pz(OO, MO, this.status, SO, DO)
                }, oI(this, "loadend", TO)
              }
            } catch (OO) {
              Qz.error("Failed to observe XHR send", OO)
            }
            try {
              for (var HO = arguments.length, IO = new Array(HO), uO = 0; uO < HO; uO++) IO[uO] = arguments[uO];
              return MO.apply(this, IO)
            } catch (OO) {
              throw TO && this.removeEventListener("loadend", TO), OO
            }
          }));
        return () => {
          HO(), IO()
        }
      },
      wz = new WeakMap,
      Cz = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Zz = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Kz(OO) {
      if (OO) return !0 === OO ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== OO.intent,
        model: !1 !== OO.model
      }
    }

    function Uz(OO, DO) {
      return {}.hasOwnProperty.call(OO, DO)
    }

    function sz(OO, DO) {
      const MO = Object.create(OO);
      return DO && Object.defineProperty(MO, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: DO
      }), MO
    }

    function Az(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!sM(OO)) return;
      const TO = OO.trim();
      return TO ? (MO ? function(OO, DO) {
        return function(OO) {
          return OO.length >= 10240 && (jH.test(OO) || function(OO) {
            const DO = iH.exec(OO);
            if (!DO) return !1;
            let MO;
            try {
              MO = decodeURIComponent(OO.slice(DO[0].length))
            } catch (OO) {
              return !1
            }
            return YH.test(MO.replace(/[\r\n]/g, ""))
          }(OO) || yH.test(OO) && eH.test(OO))
        }(OO) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(OO, DO, MO) {
          const TO = 4 * MO.maxStringLength;
          if (OO.length > TO) {
            const SO = DO(OO.slice(0, function(OO, DO) {
              let MO = DO;
              for (; MO > 0 && !lH.test(OO[MO - 1]);) MO--;
              return MO
            }(OO, TO)));
            if (SO.length >= 2 * MO.maxStringLength) return SO + MO.truncationSuffix
          }
          return DO(OO)
        }(OO, (OO => function(OO) {
          return uI(OO, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(OO) {
          let DO = OO.replace(BH, " ");
          return DO = DO.replace(mH, RH), DO = DO.replace(FH, RH), DO = DO.replace(tH, `$1${RH}`), DO = DO.replace(vH, QI), DO = DO.replace(oH, RH), DO = DO.replace(bH, `$1${RH}`), DO = DO.replace(GH, `$1${RH}`), DO
        }(kI(OO)))), DO)
      }(TO, Zz) : TO).slice(0, DO) : void 0
    }

    function Rz(OO) {
      try {
        return ZM(OO) && !0 === OO.isError
      } catch (OO) {
        return !1
      }
    }
    const jz = {
        featureFlags: class extends Jg {
          constructor(OO) {
            const DO = new mg(OO.config, OO._shouldDisableFlags());
            super(DO), this.name = pL, this._instance = OO, this._mutableConfigSource = DO
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(OO, DO) {
            this._mutableConfigSource.update(OO, DO), this._onConfigUpdated()
          }
        }
      },
      ez = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var OO;
            return !!(null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO ? void 0 : OO.isStarted)
          }
          get status() {
            var OO, DO;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (OO = null === (DO = this._lazyLoadedSessionRecording) || void 0 === DO ? void 0 : DO.status) && void 0 !== OO ? OO : this._recordingStatus
          }
          constructor(OO) {
            if (this._instance = OO, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = ag, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var OO, DO;
                if (!(null == nD ? void 0 : nD.visibilityState) || "visible" === nD.visibilityState) return !0;
                const MO = null == VD || null === (OO = VD.performance) || void 0 === OO || null === (DO = OO.getEntriesByType) || void 0 === DO ? void 0 : DO.call(OO, "visibility-state");
                return !(null == MO ? void 0 : MO.length) || MO.some((OO => "visible" === OO.name))
              })(), this._onVisibilityChange = () => {
                var OO, DO;
                "visible" === (null == nD ? void 0 : nD.visibilityState) && (this._documentWasEverVisible = !0, null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || null === (DO = OO.setDocumentWasEverVisible) || void 0 === DO || DO.call(OO, !0))
              }, !this._instance.sessionManager) throw Lg.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == nD ? void 0 : nD.addEventListener) && oI(nD, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: OO = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var DO;
            this._sessionRecordingDisposed = !0, null == nD || null === (DO = nD.removeEventListener) || void 0 === DO || DO.call(nD, "visibilitychange", this._onVisibilityChange), OO ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var OO;
            const DO = !!(null === (OO = this._instance.get_property("$session_recording_remote_config")) || void 0 === OO ? void 0 : OO.enabled),
              MO = !this._config.disable_session_recording,
              TO = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return VD && DO && MO && !TO
          }
          startIfEnabledOrStop(OO) {
            var DO;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (DO = this._lazyLoadedSessionRecording) || void 0 === DO ? void 0 : DO.isStarted)) return;
            const MO = !UM(Object.assign) && !UM(Array.from);
            this._isRecordingEnabled && MO ? (this._lazyLoadAndStart(OO), Lg.info("starting")) : (this._recordingStatus = ag, this.stopRecording())
          }
          _lazyLoadAndStart(OO) {
            var DO, MO;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Qg), (null == uM || null === (DO = uM.__PosthogExtensions__) || void 0 === DO || null === (DO = DO.rrweb) || void 0 === DO ? void 0 : DO.record) && (null === (MO = uM.__PosthogExtensions__) || void 0 === MO ? void 0 : MO.initSessionRecording)) this._onScriptLoaded(OO);
              else {
                var TO, SO;
                const DO = this._instance.sessionManager;
                null === (TO = uM.__PosthogExtensions__) || void 0 === TO || null === (SO = TO.loadExternalDependency) || void 0 === SO || SO.call(TO, this._instance, this._scriptName, (MO => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === DO) return MO ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Lg.error("could not load recorder", MO)) : void this._onScriptLoaded(OO);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var OO, DO;
            null === (OO = this._persistFlagsOnSessionListener) || void 0 === OO || OO.call(this), this._persistFlagsOnSessionListener = void 0, null === (DO = this._lazyLoadedSessionRecording) || void 0 === DO || DO.stop()
          }
          _discardRecording() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var DO, MO;
            null === (DO = this._persistFlagsOnSessionListener) || void 0 === DO || DO.call(this), this._persistFlagsOnSessionListener = void 0, null === (MO = this._lazyLoadedSessionRecording) || void 0 === MO || MO.discard({
              discardProducerEvents: OO
            })
          }
          _resetSampling() {
            var OO, DO;
            null === (OO = this._persistence) || void 0 === OO || OO.unregister("$session_is_sampled"), null === (DO = this._persistence) || void 0 === DO || DO.unregister("$replay_sample_rate")
          }
          _validateSampleRate(OO, DO) {
            if (jM(OO)) return null;
            const MO = eM(OO) ? OO : parseFloat(OO);
            return "number" != typeof(TO = MO) || !Number.isFinite(TO) || 0 > TO || TO > 1 ? (Lg.warn(`${DO} must be between 0 and 1. Ignoring invalid value:`, OO), null) : MO;
            var TO
          }
          _persistRemoteConfig(OO) {
            if (this._persistence) {
              var DO, MO;
              const TO = this._persistence,
                SO = () => {
                  var DO;
                  const MO = !1 === OO.sessionRecording ? void 0 : OO.sessionRecording,
                    SO = this._validateSampleRate(null === (DO = this._config.session_recording) || void 0 === DO ? void 0 : DO.sampleRate, "session_recording.sampleRate"),
                    HO = this._validateSampleRate(null == MO ? void 0 : MO.sampleRate, "remote config sampleRate"),
                    IO = null != SO ? SO : HO;
                  jM(IO) && this._resetSampling();
                  const uO = null == MO ? void 0 : MO.minimumDurationMilliseconds;
                  TO.register({
                    [mO]: pS(pS({
                      cache_timestamp: Date.now(),
                      enabled: !!MO
                    }, MO), {}, {
                      networkPayloadCapture: pS({
                        capturePerformance: OO.capturePerformance
                      }, null == MO ? void 0 : MO.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == MO ? void 0 : MO.recordCanvas,
                        fps: null == MO ? void 0 : MO.canvasFps,
                        quality: null == MO ? void 0 : MO.canvasQuality
                      },
                      sampleRate: IO,
                      minimumDurationMilliseconds: UM(uO) ? null : uO,
                      endpoint: null == MO ? void 0 : MO.endpoint,
                      triggerMatchType: null == MO ? void 0 : MO.triggerMatchType,
                      masking: null == MO ? void 0 : MO.masking,
                      urlTriggers: null == MO ? void 0 : MO.urlTriggers,
                      version: null == MO ? void 0 : MO.version,
                      triggerGroups: null == MO ? void 0 : MO.triggerGroups
                    })
                  })
                };
              SO(), null === (DO = this._persistFlagsOnSessionListener) || void 0 === DO || DO.call(this), this._persistFlagsOnSessionListener = null === (MO = this._instance.sessionManager) || void 0 === MO ? void 0 : MO.onSessionId(SO)
            }
          }
          onRemoteConfig(OO) {
            const DO = OO.ok ? OO.config : void 0;
            return DO && "sessionRecording" in DO ? !1 === DO.sessionRecording ? (this._persistRemoteConfig(DO), void this._discardRecording()) : (this._persistRemoteConfig(DO), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [iD]: !0
            }), Lg.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var MO;
            (null === (MO = this._lazyLoadedSessionRecording) || void 0 === MO ? void 0 : MO.log) ? this._lazyLoadedSessionRecording.log(OO, DO): Lg.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var OO, DO;
            const MO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.persistence) || void 0 === OO ? void 0 : OO.get_property(mO);
            return (null == MO || null === (DO = MO.scriptConfig) || void 0 === DO ? void 0 : DO.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const OO = this._instance.get_property(mO);
            if (!OO) return !1;
            let DO;
            try {
              DO = "object" == typeof OO ? OO : JSON.parse(OO)
            } catch (OO) {
              return Lg.warn("persisted remote config for session recording is invalid and will be ignored", OO), !1
            }
            return !jM(DO.cache_timestamp) && 36e5 >= Date.now() - DO.cache_timestamp
          }
          _onScriptLoaded(OO) {
            var DO, MO, TO;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (DO = uM.__PosthogExtensions__) || void 0 === DO ? void 0 : DO.initSessionRecording)) return Lg.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [yD]: !0
              });
              var SO;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (SO = uM.__PosthogExtensions__) || void 0 === SO ? void 0 : SO.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Lg.info("persisted remote config is stale, requesting fresh config before starting"), void new qa(this._instance).load()
              }
              this._recordingStatus = Qg, null === (MO = (TO = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === MO || MO.call(TO, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(OO)
            } else this._recordingStatus = ag
          }
          onRRwebEmit(OO) {
            var DO, MO;
            null === (DO = this._lazyLoadedSessionRecording) || void 0 === DO || null === (MO = DO.onRRwebEmit) || void 0 === MO || MO.call(DO, OO)
          }
          overrideLinkedFlag() {
            var OO, DO;
            this._lazyLoadedSessionRecording || null === (DO = this._persistence) || void 0 === DO || DO.register({
              $replay_override_linked_flag: !0
            }), null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || OO.overrideLinkedFlag()
          }
          overrideSampling() {
            var OO, DO;
            this._lazyLoadedSessionRecording || null === (DO = this._persistence) || void 0 === DO || DO.register({
              $replay_override_sampling: !0
            }), null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || OO.overrideSampling()
          }
          overrideTrigger(OO) {
            var DO, MO;
            this._lazyLoadedSessionRecording || null === (MO = this._persistence) || void 0 === MO || MO.register({
              ["url" === OO ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (DO = this._lazyLoadedSessionRecording) || void 0 === DO || DO.overrideTrigger(OO)
          }
          get sdkDebugProperties() {
            var OO;
            const DO = {};
            for (const TO of gg) {
              var MO;
              const OO = null === (MO = this._instance.sessionPersistence) || void 0 === MO ? void 0 : MO.get_property(TO);
              UM(OO) || (DO[TO] = OO)
            }
            return pS(pS({}, DO), (null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO ? void 0 : OO.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(OO, DO) {
            var MO;
            return !!(null === (MO = this._lazyLoadedSessionRecording) || void 0 === MO ? void 0 : MO.tryAddCustomEvent(OO, DO))
          }
          flushBeforeIdentityReset() {
            var OO, DO;
            null === (OO = this._lazyLoadedSessionRecording) || void 0 === OO || null === (DO = OO.flushBeforeIdentityReset) || void 0 === DO || DO.call(OO)
          }
        }
      },
      yz = {
        autocapture: class extends bL {
          constructor(OO) {
            super(new GL(OO)), this.instance = OO
          }
        },
        historyAutocapture: class {
          constructor(OO) {
            this._isFlushingPageview = !1, this._instance = OO, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const OO = this._getCaptureOptions();
            return !!(OO.path || OO.search || this._shouldCaptureHashChanges(OO))
          }
          startIfEnabled() {
            this.isEnabled && (lI.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, lI.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            VD && VD.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(OO) {
            var DO;
            if (!VD || (null === (DO = VD.history[OO]) || void 0 === DO ? void 0 : DO.__posthog_wrapped__)) return;
            const MO = this;
            Mg(VD.history, OO, (DO => function(TO, SO, HO) {
              var IO;
              MO._isUrlChanging(HO) && MO._flushPendingPageview(), DO.call(this, TO, SO, HO), MO._capturePageview(OO, !MO._isFlushingPageview && "popstate" !== (null == VD || null === (IO = VD.event) || void 0 === IO ? void 0 : IO.type))
            }))
          }
          _getCurrentLocation() {
            const OO = null == VD ? void 0 : VD.location;
            if (null == OO ? void 0 : OO.pathname) return {
              pathname: OO.pathname,
              search: OO.search,
              hash: OO.hash
            }
          }
          _getCaptureOptions() {
            const OO = this._instance.config.capture_pageview;
            return "history_change" === OO ? {
              path: !0
            } : ZM(OO) ? OO : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(OO) {
            const DO = this._getCaptureOptions(),
              MO = this._lastLocation;
            return !(!MO || !(DO.path && OO.pathname !== MO.pathname || DO.search && OO.search !== MO.search || this._shouldCaptureHashChanges(DO) && OO.hash !== MO.hash))
          }
          _capturePageview(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              DO || this._flushPendingPageview();
              const MO = this._getCurrentLocation();
              if (!MO) return;
              if (this._hasLocationChanged(MO)) {
                const MO = () => this._instance.capture(FD, {
                  navigation_type: OO
                });
                DO ? (this._pendingPageview = MO, Promise.resolve().then((() => this._flushPendingPageview()))) : MO()
              }
              this._lastLocation = MO
            } catch (DO) {
              lI.error(`Error capturing ${OO} pageview`, DO)
            }
          }
          _isUrlChanging(OO) {
            var DO, MO;
            return !(jM(OO) || !VD) && (null === (DO = dk(String(OO))) || void 0 === DO ? void 0 : DO.href) !== (null === (MO = VD.location) || void 0 === MO ? void 0 : MO.href)
          }
          _flushPendingPageview() {
            const OO = this._pendingPageview;
            if (OO) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                OO()
              } catch (OO) {
                lI.error("Error capturing deferred pageview", OO)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const OO = () => {
              this._capturePageview("popstate")
            };
            oI(VD, "popstate", OO), this._popstateListener = () => {
              VD && VD.removeEventListener("popstate", OO)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const OO = () => {
              this._capturePageview("hashchange")
            };
            oI(VD, "hashchange", OO), this._hashchangeListener = () => {
              VD && VD.removeEventListener("hashchange", OO)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(OO) {
            var DO;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = OO, this._enabledServerSide = !!(null === (DO = this.instance.persistence) || void 0 === DO ? void 0 : DO.props[NO]), this.rageclicks = new FL(OO.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let OO = 5e3;
            return ZM(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (OO = this._config.capture_heatmaps.flush_interval_milliseconds), OO
          }
          get isEnabled() {
            return jM(this._config.capture_heatmaps) ? jM(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              zg.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var OO;
              clearInterval(null !== (OO = this._flushInterval) && void 0 !== OO ? OO : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const DO = OO.config;
            if (!("heatmaps" in DO)) return;
            const MO = !!DO.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [NO]: MO
            }), this._enabledServerSide = MO, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const OO = this._buffer;
            return this._buffer = void 0, OO
          }
          _onDeadClick(OO) {
            Eg(OO.originalEvent) && this._onClick(OO.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == nD ? void 0 : nD.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            VD && nD && (this._flushHandler = this._flush.bind(this), oI(VD, mD, this._flushHandler), this._onClickHandler = OO => this._onClick(OO || (null == VD ? void 0 : VD.event)), oI(nD, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = OO => this._onMouseMove(OO || (null == VD ? void 0 : VD.event)), oI(nD, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Ck(this.instance, pk, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), oI(nD, ZO, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var OO;
            VD && nD && (this._flushHandler && VD.removeEventListener(mD, this._flushHandler), this._onClickHandler && nD.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && nD.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && nD.removeEventListener(ZO, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (OO = this._deadClicksCapture) || void 0 === OO || OO.stop(), this._initialized = !1)
          }
          _getProperties(OO, DO) {
            const MO = this.instance.scrollManager.scrollY(),
              TO = this.instance.scrollManager.scrollX(),
              SO = this.instance.scrollManager.scrollElement(),
              HO = function(OO, DO, MO) {
                let TO = OO;
                for (; TO && ju(TO) && !eu(TO, "body");) {
                  if (TO === MO) return !1;
                  let uO;
                  try {
                    var SO, HO, IO;
                    uO = null === (SO = null !== (HO = null === (IO = TO.ownerDocument) || void 0 === IO ? void 0 : IO.defaultView) && void 0 !== HO ? HO : VD) || void 0 === SO ? void 0 : SO.getComputedStyle(TO).position
                  } catch (OO) {
                    return !1
                  }
                  if (gM(DO, uO)) return !0;
                  TO = cu(TO)
                }
                return !1
              }(du(OO), ["fixed", "sticky"], SO);
            return {
              x: OO.clientX + (HO ? 0 : TO),
              y: OO.clientY + (HO ? 0 : MO),
              target_fixed: HO,
              type: DO
            }
          }
          _onClick(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var MO;
            if (Ru(OO.target) || !Eg(OO)) return;
            const TO = this._getProperties(OO, DO);
            (null === (MO = this.rageclicks) || void 0 === MO ? void 0 : MO.isRageClick(OO.clientX, OO.clientY, (new Date).getTime())) && Ok(du(OO), this.instance.config.rageclick) && this._capture(pS(pS({}, TO), {}, {
              type: "rageclick"
            })), this._capture(TO)
          }
          _onMouseMove(OO) {
            !Ru(OO.target) && Eg(OO) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(OO, "mousemove"))
            }), 500))
          }
          _capture(OO) {
            if (!VD) return;
            const DO = this._config.disable_capture_url_hashes ? QS(VD.location.href) : VD.location.href,
              MO = this._config.custom_personal_data_properties,
              TO = this._config.mask_personal_data_properties ? [...ck, ...MO || []] : [],
              SO = hk(DO, TO, Bk);
            this._buffer = this._buffer || {}, this._buffer[SO] || (this._buffer[SO] = []), this._buffer[SO].push(OO)
          }
          _flush() {
            this._buffer && !KM(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Ck,
        webVitalsAutocapture: class {
          constructor(OO) {
            var DO;
            this._instance = OO, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", pS({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((OO, DO) => pS(pS({}, OO), {}, {
                [`$web_vitals_${DO.name}_event`]: pS({}, DO),
                [`$web_vitals_${DO.name}_value`]: DO.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = OO => {
              var DO;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, jM(null == OO ? void 0 : OO.name) || jM(null == OO ? void 0 : OO.value)) return void Sg.error("Invalid metric received", OO);
              const MO = "string" == typeof OO.navigationURL ? OO.navigationURL : void 0,
                TO = this._maskedURL(MO);
              if (UM(TO)) return;
              const SO = eM(OO.navigationId) || "string" == typeof OO.navigationId ? `navigation:${OO.navigationId}` : `url:${TO}`;
              if (this._maxAllowedValue && OO.value >= this._maxAllowedValue) return void Sg.error("Ignoring metric with value >= " + this._maxAllowedValue, OO);
              this._buffer.navigationKey !== SO && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), UM(this._buffer.navigationKey) && (this._buffer.navigationKey = SO, this._buffer.url = TO), this._buffer.firstMetricTimestamp = UM(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const HO = null === (DO = this._instance.sessionManager) || void 0 === DO ? void 0 : DO.checkAndGetSessionAndWindowId(!0),
                IO = pS(pS(pS({}, OO), MO ? {
                  navigationURL: TO
                } : {}), {}, {
                  $current_url: TO,
                  timestamp: Date.now()
                });
              if (delete IO.entries, ZM(OO.attribution) && this.attributionMetrics.indexOf(OO.name) > -1) {
                const DO = {};
                for (const MO of kg) {
                  const TO = "url" === MO && "string" == typeof OO.attribution[MO] ? this._maskedURL(OO.attribution[MO]) : OO.attribution[MO];
                  UM(TO) || (DO[MO] = TO)
                }
                IO.attribution = DO
              } else delete IO.attribution;
              UM(HO) || (IO.$session_id = HO.sessionId, IO.$window_id = HO.windowId), this._buffer.metrics.push(IO), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let OO, DO, MO, TO, SO = !1;
              const HO = uM.__PosthogExtensions__,
                IO = null == HO ? void 0 : HO.postHogWebVitalsCallbacksByFlavor,
                uO = (null == IO ? void 0 : IO[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && UM(IO) ? null == HO ? void 0 : HO.postHogWebVitalsCallbacks : void 0);
              if (!UM(uO)) {
                const HO = uO.withoutAttribution,
                  IO = this.attributionMetrics;
                SO = !UM(HO), OO = IO.indexOf("LCP") > -1 ? uO.onLCP : (null == HO ? void 0 : HO.onLCP) || uO.onLCP, DO = IO.indexOf("CLS") > -1 ? uO.onCLS : (null == HO ? void 0 : HO.onCLS) || uO.onCLS, MO = IO.indexOf("FCP") > -1 ? uO.onFCP : (null == HO ? void 0 : HO.onFCP) || uO.onFCP, TO = IO.indexOf("INP") > -1 ? uO.onINP : (null == HO ? void 0 : HO.onINP) || uO.onINP
              }
              if (!(OO && DO && MO && TO)) return void Sg.error("web vitals callbacks not loaded - not starting");
              const kO = {
                  reportSoftNavs: this.useSoftNavs
                },
                aO = SO && this.attributionMetrics.indexOf("INP") > -1 ? pS(pS({}, kO), {}, {
                  includeProcessedEventEntries: !1
                }) : kO;
              this.allowedMetrics.indexOf("LCP") > -1 && OO(this._addToBuffer.bind(this), kO), this.allowedMetrics.indexOf("CLS") > -1 && DO(this._addToBuffer.bind(this), kO), this.allowedMetrics.indexOf("FCP") > -1 && MO(this._addToBuffer.bind(this), kO), this.allowedMetrics.indexOf("INP") > -1 && TO(this._addToBuffer.bind(this), aO), this._initialized = !0
            }, this._enabledServerSide = !!(null === (DO = this._instance.persistence) || void 0 === DO ? void 0 : DO.props[hO]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var OO, DO;
            const MO = ZM(this._perfConfig) ? null === (OO = this._perfConfig) || void 0 === OO ? void 0 : OO.web_vitals_allowed_metrics : void 0;
            return jM(MO) ? (null === (DO = this._instance.persistence) || void 0 === DO ? void 0 : DO.props.$web_vitals_allowed_metrics) || Ig : MO
          }
          get flushToCaptureTimeoutMs() {
            return (ZM(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const OO = ZM(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return iM(OO) ? OO ? Ig : [] : wM(OO) ? OO : ug
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const OO = ZM(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != OO && OO
          }
          get _maxAllowedValue() {
            const OO = ZM(this._perfConfig) && eM(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Hg;
            return OO > 0 && 6e4 >= OO ? Hg : OO
          }
          get isEnabled() {
            const OO = null == OM ? void 0 : OM.protocol;
            if ("http:" !== OO && "https:" !== OO) return Sg.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const DO = ZM(this._perfConfig) ? this._perfConfig.web_vitals : iM(this._perfConfig) ? this._perfConfig : void 0;
            return iM(DO) ? DO : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Sg.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const DO = OO.config;
            if (!("capturePerformance" in DO)) return;
            const MO = ZM(DO.capturePerformance) && !!DO.capturePerformance.web_vitals,
              TO = ZM(DO.capturePerformance) ? DO.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [hO]: MO
            }), this._instance.persistence.register({
              [BO]: TO
            })), this._enabledServerSide = MO, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(OO) {
            var DO;
            const MO = uM.__PosthogExtensions__,
              TO = this._callbackFlavor,
              SO = null == MO ? void 0 : MO.postHogWebVitalsCallbacksByFlavor;
            (null == SO ? void 0 : SO[TO]) || "web-vitals" === TO && UM(SO) && (null == MO ? void 0 : MO.postHogWebVitalsCallbacks) ? OO() : null == MO || null === (DO = MO.loadExternalDependency) || void 0 === DO || DO.call(MO, this._instance, TO, (DO => {
              DO ? Sg.error("failed to load script", DO) : OO()
            }))
          }
          _maskedURL(OO) {
            const DO = OO || (null == VD ? void 0 : VD.location.href);
            if (!DO) return void Sg.error("Could not determine current URL");
            const MO = this._instance.config.disable_capture_url_hashes ? QS(DO) : DO,
              TO = this._instance.config.custom_personal_data_properties,
              SO = this._instance.config.mask_personal_data_properties ? [...ck, ...TO || []] : [];
            return hk(MO, SO, Bk)
          }
        }
      },
      iz = {
        exceptionObserver: class {
          constructor(OO) {
            var DO;
            this._startCapturing = () => {
              var OO;
              if (!VD || !this.isEnabled || !(null === (OO = uM.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.errorWrappingFunctions)) return;
              const DO = uM.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                MO = uM.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                TO = uM.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = DO(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = MO(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = TO(this.captureException.bind(this)))
              } catch (OO) {
                nL.error("failed to start", OO), this._stopCapturing()
              }
            }, this._instance = OO, this._remoteEnabled = !!(null === (DO = this._instance.persistence) || void 0 === DO ? void 0 : DO.props[lO]), this._rateLimiter = new vM(pS(pS({}, function() {
              let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var DO, MO, TO, SO;
              return {
                refillRate: null !== (DO = null !== (MO = OO.exceptionRateLimiterRefillRate) && void 0 !== MO ? MO : OO.__exceptionRateLimiterRefillRate) && void 0 !== DO ? DO : 1,
                bucketSize: null !== (TO = null !== (SO = OO.exceptionRateLimiterBucketSize) && void 0 !== SO ? SO : OO.__exceptionRateLimiterBucketSize) && void 0 !== TO ? TO : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: nL
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const OO = this._instance.config.capture_exceptions;
            let DO = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return ZM(OO) ? DO = pS(pS({}, DO), OO) : (UM(OO) ? this._remoteEnabled : OO) && (DO = pS(pS({}, DO), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), DO
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (nL.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(OO) {
            var DO, MO, TO;
            (null === (DO = uM.__PosthogExtensions__) || void 0 === DO ? void 0 : DO.errorWrappingFunctions) ? OO(): null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (TO = MO.loadExternalDependency) || void 0 === TO || TO.call(MO, this._instance, "exception-autocapture", (DO => {
              if (DO) return nL.error("failed to load script", DO);
              OO()
            }))
          }
          _stopCapturing() {
            var OO, DO, MO;
            null === (OO = this._unwrapOnError) || void 0 === OO || OO.call(this), this._unwrapOnError = void 0, null === (DO = this._unwrapUnhandledRejection) || void 0 === DO || DO.call(this), this._unwrapUnhandledRejection = void 0, null === (MO = this._unwrapConsoleError) || void 0 === MO || MO.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const DO = OO.config;
            "autocaptureExceptions" in DO && (this._remoteEnabled = !!DO.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [lO]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(OO) {
            try {
              var DO, MO, TO;
              const SO = null !== (DO = null == OO || null === (MO = OO.$exception_list) || void 0 === MO || null === (MO = MO[0]) || void 0 === MO ? void 0 : MO.type) && void 0 !== DO ? DO : "Exception";
              if (this._rateLimiter.consumeRateLimit(SO)) return void nL.info("Skipping exception capture because of client rate limiting.", {
                exception: SO
              });
              null === (TO = this._instance.exceptions) || void 0 === TO || TO.sendExceptionEvent(OO)
            } catch (OO) {}
          }
        },
        exceptions: class {
          constructor(OO) {
            var DO, MO;
            this._suppressionRules = [], this._errorPropertiesBuilder = new AS([new oS, new SH, new VS, new vS, new MH, new DH, new GS, new TH], function(OO) {
              for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
              return function(DO) {
                let TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const SO = [],
                  HO = DO.split("\n"),
                  IO = Math.min(HO.length, TO + 1e3),
                  uO = [];
                for (let QO = TO; IO > QO; QO++) {
                  const DO = HO[QO];
                  if (DO.length > 1024) continue;
                  const TO = hS.test(DO) ? DO.replace(hS, "$1") : DO;
                  if (!TO.match(/\S*Error: /)) {
                    for (const DO of MO) {
                      const MO = DO(TO, OO);
                      if (MO) {
                        SO.push(MO);
                        const OO = cS(SO);
                        if (OO) {
                          for (let DO = uO.length - 1; DO >= 0; DO--) {
                            const MO = uO[DO];
                            if (OO.start >= MO.start + MO.length) break;
                            uO.pop()
                          }
                          uO.push(OO)
                        }
                        break
                      }
                    }
                    if (FS(SO, uO) >= 50) break
                  }
                }
                const kO = [...uO].sort(((OO, DO) => DO.start - OO.start)),
                  aO = kO[kO.length - 1];
                if (aO) {
                  const OO = BS(SO, aO);
                  SO.splice(aO.start - OO, OO);
                  for (const DO of kO) DO.start -= OO
                }
                for (const OO of kO) JS(SO, OO);
                return uO.some((OO => 0 === OO.start && SO.length === OO.length)) && function(OO) {
                    const DO = OO.map((OO => `${OO.function}|${OO.filename}|${OO.lineno}|${OO.colno}|${OO.module}`));
                    let MO = 0;
                    for (let TO = 1; DO.length > TO; TO++) tS(DO, TO, MO) && (MO = TO);
                    OO.push(...OO.splice(0, MO))
                  }(SO),
                  function(OO) {
                    if (!OO.length) return [];
                    const DO = Array.from(OO);
                    return DO.reverse(), DO.slice(0, 50).map((OO => {
                      return pS(pS({}, OO), {}, {
                        filename: OO.filename || (MO = DO, MO[MO.length - 1] || {}).filename,
                        function: OO.function || "?"
                      });
                      var MO
                    }))
                  }(SO)
              }
            }("web:javascript", NS, qS)), this._instance = OO, this._suppressionRules = null !== (DO = null === (MO = this._instance.persistence) || void 0 === MO ? void 0 : MO.get_property("$error_tracking_suppression_rules")) && void 0 !== DO ? DO : [], this._exceptionStepsConfig = aH(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new QH(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = aH(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(OO) {
            var DO, MO, TO;
            if (!OO.ok) return;
            const SO = OO.config;
            if (!("errorTracking" in SO)) return;
            const HO = null !== (DO = null === (MO = SO.errorTracking) || void 0 === MO ? void 0 : MO.suppressionRules) && void 0 !== DO ? DO : [],
              IO = null === (TO = SO.errorTracking) || void 0 === TO ? void 0 : TO.captureExtensionExceptions;
            this._suppressionRules = HO, this._instance.persistence && this._instance.persistence.register({
              [dO]: this._suppressionRules,
              [qO]: IO
            })
          }
          get _captureExtensionExceptions() {
            var OO;
            const DO = !!this._instance.get_property(qO),
              MO = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (OO = null != MO ? MO : DO) && void 0 !== OO && OO
          }
          buildProperties(OO, DO) {
            return this._errorPropertiesBuilder.buildFromUnknown(OO, {
              syntheticException: null == DO ? void 0 : DO.syntheticException,
              mechanism: {
                handled: null == DO ? void 0 : DO.handled
              }
            })
          }
          addExceptionStep(OO, DO) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!sM(OO) || 0 === OO.trim().length) return void tg.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: MO,
                droppedKeys: TO
              } = function(OO) {
                if (!OO) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const DO = [];
                return {
                  sanitizedProperties: Object.keys(OO).reduce(((MO, TO) => uH.has(TO) ? (DO.push(TO), MO) : (MO[TO] = OO[TO], MO)), {}),
                  droppedKeys: DO
                }
              }(this._coerceExceptionStepProperties(DO));
              TO.length > 0 && tg.warn("Ignoring reserved exception step fields", {
                droppedKeys: TO
              }), this._exceptionStepsBuffer.add(pS({
                [HH]: OO,
                [IH]: (new Date).toISOString()
              }, MO))
            } catch (OO) {
              tg.error("Failed to add exception step. Ignoring breadcrumb.", OO)
            }
          }
          sendExceptionEvent(OO) {
            try {
              const DO = OO.$exception_list;
              if (this._isExceptionList(DO)) {
                if (this._matchesSuppressionRule(DO)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void tg.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(DO)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void tg.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(DO)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void tg.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(DO)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void tg.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const MO = this._exceptionStepsConfig.enabled && jM(OO.$exception_steps) ? this._addBufferedExceptionSteps(OO) : OO,
                TO = function() {
                  if ("u" > typeof process) {
                    var OO;
                    const DO = null === (OO = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === OO ? void 0 : OO.trim();
                    if (DO) return DO
                  }
                  const DO = globalThis._posthogReleaseId;
                  return "string" == typeof DO && DO.length > 0 ? DO : void 0
                }();
              TO && (MO.$release_id = TO);
              try {
                const OO = this._instance.capture("$exception", MO, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return OO && this._exceptionStepsBuffer.clear(), OO
              } catch (OO) {
                return Fg(OO) || tg.error("Failed to capture exception event. Dropping this exception.", OO), void this._exceptionStepsBuffer.clear()
              }
            } catch (OO) {
              return void(Fg(OO) || tg.error("Failed to process exception event. Ignoring this exception.", OO))
            }
          }
          _addBufferedExceptionSteps(OO) {
            try {
              const DO = this._exceptionStepsBuffer.getAttachable();
              return 0 === DO.length ? OO : pS(pS({}, OO), {}, {
                $exception_steps: DO
              })
            } catch (SO) {
              return tg.error("Failed to read buffered exception steps. Capturing exception without steps.", SO), OO
            }
          }
          _addDroppedExceptionStep(OO) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [HH]: OO,
              [IH]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(OO) {
            return ZM(OO) ? pS({}, OO) : {}
          }
          _getExceptionStepsConfig() {
            var OO, DO;
            return null !== (OO = null === (DO = this._instance.config.error_tracking) || void 0 === DO ? void 0 : DO.exception_steps) && void 0 !== OO ? OO : {}
          }
          _matchesSuppressionRule(OO) {
            if (0 === OO.length) return !1;
            try {
              const DO = OO.reduce(((OO, DO) => {
                let {
                  type: MO,
                  value: TO
                } = DO;
                return sM(MO) && MO.length > 0 && OO.$exception_types.push(MO), sM(TO) && TO.length > 0 && OO.$exception_values.push(TO), OO
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((OO => {
                const MO = OO.values.map((OO => {
                  const MO = ML[OO.operator],
                    TO = DO[OO.key];
                  if (!MO || !TO) return !1;
                  const SO = wM(OO.value) ? OO.value : [OO.value];
                  return SO.length > 0 && MO(SO, TO)
                }));
                return "OR" === OO.type ? MO.some(Boolean) : MO.every(Boolean)
              }))
            } catch (OO) {
              return tg.warn("Failed to evaluate suppression rules. Capturing the exception.", OO), !1
            }
          }
          _isExtensionException(OO) {
            const DO = OO.flatMap((OO => {
                var DO, MO;
                return null !== (DO = null === (MO = OO.stacktrace) || void 0 === MO ? void 0 : MO.frames) && void 0 !== DO ? DO : []
              })),
              MO = DO.filter((OO => {
                let {
                  filename: DO
                } = OO;
                return !!DO && Vg.some((OO => DO.startsWith(OO)))
              }));
            return 0 !== MO.length && (!MO.every((OO => {
              let {
                filename: DO
              } = OO;
              return !!DO && DO.startsWith(og)
            })) || OO.some((OO => {
              let {
                type: DO,
                value: MO
              } = OO;
              return "NoResponse" === DO || sM(MO) && vg.some((OO => {
                let {
                  value: DO,
                  exact: TO
                } = OO;
                return TO ? MO === DO : MO.includes(DO)
              }))
            })) && !DO.some((OO => {
              let {
                in_app: DO,
                filename: MO
              } = OO;
              return DO && !(null == MO ? void 0 : MO.startsWith(og))
            })))
          }
          _isInjectedBrowserScriptException(OO) {
            return OO.some((OO => {
              let {
                value: DO
              } = OO;
              return sM(DO) && bg.some((OO => DO.includes(OO)))
            }))
          }
          _isPostHogException(OO) {
            if (OO.length > 0) {
              var DO, MO, TO, SO;
              const HO = null !== (DO = null === (MO = OO[0].stacktrace) || void 0 === MO ? void 0 : MO.frames) && void 0 !== DO ? DO : [],
                IO = HO[HO.length - 1];
              return null !== (TO = null == IO || null === (SO = IO.filename) || void 0 === SO ? void 0 : SO.includes("posthog.com/static")) && void 0 !== TO && TO
            }
            return !1
          }
          _isExceptionList(OO) {
            return !jM(OO) && wM(OO)
          }
        }
      },
      Yz = pS({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(OO) {
            this._productTourManager = null, this._cachedTours = null, this._instance = OO
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(OO) {
            if (!OO.ok) return;
            const DO = OO.config;
            if ("productTours" in DO) {
              var MO, TO;
              if (this._persistence && this._persistence.register({
                  [cO]: !!DO.productTours
                }), !xg(this._instance)) return !this._productTourManager && jM(null === (MO = this._persistence) || void 0 === MO ? void 0 : MO.props.ph_product_tours) || Pg.info("product tours disabled; stopping and clearing cached tours"), null === (TO = this._productTourManager) || void 0 === TO || TO.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && xg(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(OO) {
            var DO, MO, TO;
            (null === (DO = uM.__PosthogExtensions__) || void 0 === DO ? void 0 : DO.generateProductTours) ? OO(): null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (TO = MO.loadExternalDependency) || void 0 === TO || TO.call(MO, this._instance, "product-tours", (DO => {
              DO ? Pg.error("Could not load product tours script", DO) : OO()
            }))
          }
          _startProductTours() {
            var OO;
            !this._productTourManager && (null === (OO = uM.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.generateProductTours) && (this._productTourManager = uM.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (wM(this._cachedTours) && !DO) return void OO(this._cachedTours, {
              isLoaded: !0
            });
            const MO = this._persistence;
            if (MO) {
              const TO = MO.props[LD];
              if (wM(TO) && !DO) return this._cachedTours = TO, void OO(TO, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: DO => {
                if (!xg(this._instance)) return void OO([], {
                  isLoaded: !0
                });
                const TO = DO.statusCode;
                if (200 !== TO || !DO.json) {
                  const MO = `Product Tours API could not be loaded, status: ${TO}`;
                  return 0 === TO ? DO.error || Pg.warn(MO) : Pg.error(MO), void OO([], {
                    isLoaded: !1,
                    error: MO
                  })
                }
                const SO = wM(DO.json.product_tours) ? DO.json.product_tours : [];
                this._cachedTours = SO, MO && MO.register({
                  [LD]: SO
                }), OO(SO, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(OO) {
            jM(this._productTourManager) ? OO([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(OO)
          }
          showProductTour(OO) {
            var DO;
            null === (DO = this._productTourManager) || void 0 === DO || DO.showTourById(OO)
          }
          previewTour(OO) {
            this._productTourManager ? this._productTourManager.previewTour(OO) : this._loadScript((() => {
              var DO;
              this._startProductTours(), null === (DO = this._productTourManager) || void 0 === DO || DO.previewTour(OO)
            }))
          }
          dismissProductTour() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.nextStep()
          }
          previousStep() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.previousStep()
          }
          clearCache() {
            var OO;
            this._cachedTours = null, null === (OO = this._persistence) || void 0 === OO || OO.unregister("ph_product_tours")
          }
          resetTour(OO) {
            var DO;
            null === (DO = this._productTourManager) || void 0 === DO || DO.resetTour(OO)
          }
          resetAllTours() {
            var OO;
            null === (OO = this._productTourManager) || void 0 === OO || OO.resetAllTours()
          }
          cancelPendingTour(OO) {
            var DO;
            null === (DO = this._productTourManager) || void 0 === DO || DO.cancelPendingTour(OO)
          }
        }
      }, jz),
      Wz = {
        siteApps: class {
          constructor(OO) {
            this._instance = OO, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(OO, DO) {
            if (!DO) return;
            const MO = this.globalsForEvent(DO);
            this._bufferedInvocations.push(MO), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var OO;
            return null === (OO = uM._POSTHOG_REMOTE_CONFIG) || void 0 === OO || null === (OO = OO[this._instance.config.token]) || void 0 === OO ? void 0 : OO.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const OO = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                OO(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(OO) {
            var DO, MO, TO, SO, HO, IO, uO;
            if (!OO) throw new Error("Event payload is required");
            const kO = {},
              aO = this._instance.get_property("$groups") || [],
              QO = this._instance.get_property("$stored_group_properties") || {};
            for (const [zO, EO] of Object.entries(QO)) kO[zO] = {
              id: aO[zO],
              type: zO,
              properties: EO
            };
            const {
              $set_once: LO,
              $set: gO
            } = OO;
            return {
              event: pS(pS({}, AH(OO, Xg)), {}, {
                properties: pS(pS(pS({}, OO.properties), gO ? {
                  $set: pS(pS({}, null !== (DO = null === (MO = OO.properties) || void 0 === MO ? void 0 : MO.$set) && void 0 !== DO ? DO : {}), gO)
                } : {}), LO ? {
                  $set_once: pS(pS({}, null !== (TO = null === (SO = OO.properties) || void 0 === SO ? void 0 : SO.$set_once) && void 0 !== TO ? TO : {}), LO)
                } : {}),
                elements_chain: null !== (HO = null === (IO = OO.properties) || void 0 === IO ? void 0 : IO.$elements_chain) && void 0 !== HO ? HO : "",
                distinct_id: null === (uO = OO.properties) || void 0 === uO ? void 0 : uO.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: kO
            }
          }
          _prepareElementForSiteApp(OO) {
            var DO;
            const MO = null === (DO = OO.tagName) || void 0 === DO ? void 0 : DO.toLowerCase();
            return "style" === MO && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(OO) || (pg.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === MO && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(OO) || (pg.error("prepare_external_dependency_script returned null"), null) : OO
          }
          _patchSiteAppElementInsertionMethods() {
            var OO, DO, MO, TO, SO, HO, IO, uO;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const kO = null == nD ? void 0 : nD.defaultView,
              aO = null == kO || null === (OO = kO.Node) || void 0 === OO ? void 0 : OO.prototype;
            if (!kO || !aO) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const QO = [],
              LO = this,
              gO = new WeakSet,
              zO = (OO, DO, MO) => {
                if (!(null == OO ? void 0 : OO[DO])) return;
                const TO = OO[DO];
                OO[DO] = MO(TO), QO.push((() => {
                  OO[DO] = TO
                }))
              },
              EO = OO => {
                if (gO.has(OO)) return OO;
                const DO = LO._prepareElementForSiteApp(OO);
                return DO && gO.add(DO), DO
              },
              PO = OO => OO.map((OO => "string" == typeof OO ? OO : EO(OO))).filter((OO => !RM(OO)));
            return zO(aO, "appendChild", (OO => function(DO) {
              const MO = EO(DO);
              return MO ? OO.call(this, MO) : DO
            })), zO(aO, "insertBefore", (OO => function(DO, MO) {
              const TO = EO(DO);
              return TO ? OO.call(this, TO, MO) : DO
            })), zO(aO, "replaceChild", (OO => function(DO, MO) {
              const TO = EO(DO);
              return TO ? OO.call(this, TO, MO) : MO
            })), [null === (DO = kO.Element) || void 0 === DO ? void 0 : DO.prototype, null === (MO = kO.Document) || void 0 === MO ? void 0 : MO.prototype, null === (TO = kO.DocumentFragment) || void 0 === TO ? void 0 : TO.prototype].forEach((OO => {
              zO(OO, "append", (OO => function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                return OO.apply(this, PO(MO))
              })), zO(OO, "prepend", (OO => function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                return OO.apply(this, PO(MO))
              }))
            })), [null === (SO = kO.Element) || void 0 === SO ? void 0 : SO.prototype, null === (HO = kO.CharacterData) || void 0 === HO ? void 0 : HO.prototype, null === (IO = kO.DocumentType) || void 0 === IO ? void 0 : IO.prototype].forEach((OO => {
              zO(OO, "before", (OO => function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                return OO.apply(this, PO(MO))
              })), zO(OO, "after", (OO => function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                return OO.apply(this, PO(MO))
              })), zO(OO, "replaceWith", (OO => function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                const SO = PO(MO);
                return MO.length && !SO.length ? void 0 : OO.apply(this, SO)
              }))
            })), zO(null === (uO = kO.Element) || void 0 === uO ? void 0 : uO.prototype, "insertAdjacentElement", (OO => function(DO, MO) {
              const TO = EO(MO);
              return TO ? OO.call(this, DO, TO) : null
            })), this._restoreSiteAppElementPatches = () => {
              QO.forEach((OO => OO())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let OO = !1;
            return () => {
              var DO;
              OO || (OO = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (DO = this._restoreSiteAppElementPatches) || void 0 === DO || DO.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(OO) {
            let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const MO = this._patchSiteAppElementInsertionMethods();
            try {
              const TO = OO(MO);
              return DO && MO(), TO
            } catch (OO) {
              throw MO(), OO
            }
          }
          setupSiteApp(OO) {
            const DO = this.apps[OO.id],
              MO = () => {
                var MO;
                !DO.errored && this._bufferedInvocations.length && (pg.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${OO.id}`), this._bufferedInvocations.forEach((OO => this._runWithPreparedSiteAppElements((() => {
                  var MO;
                  return null === (MO = DO.processEvent) || void 0 === MO ? void 0 : MO.call(DO, OO)
                })))), DO.processedBuffer = !0), Object.values(this.apps).every((OO => OO.processedBuffer || OO.errored)) && (null === (MO = this._stopBuffering) || void 0 === MO || MO.call(this))
              };
            let TO = !1;
            const SO = SO => {
              DO.errored = !SO, DO.loaded = !0, pg.info(`Site app with id ${OO.id} ${SO?"loaded":"errored"}`), TO && MO()
            };
            try {
              const {
                processEvent: MO
              } = this._runWithPreparedSiteAppElements((DO => OO.init({
                posthog: this._instance,
                callback(OO) {
                  DO(), SO(OO)
                }
              })), !1);
              MO && (DO.processEvent = MO), TO = !0
            } catch (DO) {
              pg.error(wg + OO.id, DO), SO(!1)
            }
            if (TO && DO.loaded) try {
              MO()
            } catch (MO) {
              pg.error(`Error while processing buffered events PostHog app with config id ${OO.id}`, MO), DO.errored = !0
            }
          }
          _setupSiteApps() {
            const OO = this.siteAppLoaders || [];
            for (const DO of OO) this.apps[DO.id] = {
              id: DO.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const DO of OO) this.setupSiteApp(DO)
          }
          _onCapturedEvent(OO) {
            if (0 === Object.keys(this.apps).length) return;
            const DO = this.globalsForEvent(OO);
            for (const MO of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var OO;
                return null === (OO = MO.processEvent) || void 0 === OO ? void 0 : OO.call(MO, DO)
              }))
            } catch (DO) {
              pg.error(`Error while processing event ${OO.event} for site app ${MO.id}`, DO)
            }
          }
          onRemoteConfig(OO) {
            var DO, MO, TO;
            if (null === (DO = this.siteAppLoaders) || void 0 === DO ? void 0 : DO.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (OO => this._onCapturedEvent(OO)))) : void pg.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (MO = this._stopBuffering) || void 0 === MO || MO.call(this), !OO.ok) return;
            const SO = OO.config;
            if (null === (TO = SO.siteApps) || void 0 === TO ? void 0 : TO.length)
              if (this.isEnabled)
                for (const {
                    id: uO,
                    url: kO
                  }
                  of SO.siteApps) {
                  var HO, IO;
                  uM[`__$$ph_site_app_${uO}`] = this._instance, null === (HO = uM.__PosthogExtensions__) || void 0 === HO || null === (IO = HO.loadSiteApp) || void 0 === IO || IO.call(HO, this._instance, kO, (OO => {
                    if (OO) return pg.error(wg + uO, OO)
                  }))
                } else pg.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      fz = {
        tracingHeaders: class {
          constructor(OO) {
            this._instance = OO, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const OO = this._syncHostnamesForPatch();
              var DO, MO;
              OO ? (UM(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (DO = uM.__PosthogExtensions__) || void 0 === DO || null === (DO = DO.tracingHeadersPatchFns) || void 0 === DO ? void 0 : DO._patchXHR(OO, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), UM(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (MO = MO.tracingHeadersPatchFns) || void 0 === MO ? void 0 : MO._patchFetch(OO, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(OO) {
            var DO, MO, TO;
            (null === (DO = uM.__PosthogExtensions__) || void 0 === DO ? void 0 : DO.tracingHeadersPatchFns) ? OO(): null === (MO = uM.__PosthogExtensions__) || void 0 === MO || null === (TO = MO.loadExternalDependency) || void 0 === TO || TO.call(MO, this._instance, "tracing-headers", (DO => {
              if (DO) return Tg.error("failed to load script", DO);
              OO()
            }))
          }
          _getConfiguredHostnames() {
            var OO, DO;
            return null !== (OO = null !== (DO = this._instance.config.tracing_headers) && void 0 !== DO ? DO : this._instance.config.addTracingHeaders) && void 0 !== OO ? OO : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const OO = this._getConfiguredHostnames();
            return wM(OO) ? (wM(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...OO) : this._hostnamesForPatch = [...OO], OO.length > 0 ? this._hostnamesForPatch : void 0) : (wM(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = OO || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var OO, DO;
            null === (OO = this._restoreXHRPatch) || void 0 === OO || OO.call(this), null === (DO = this._restoreFetchPatch) || void 0 === DO || DO.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Nz = pS({
        surveys: class extends Ug {
          constructor(OO) {
            var DO;
            super(new yg(OO), (DO = OO, {
              get projectToken() {
                return DO.config.token
              },
              kv: new eg(DO)
            })), this._instance = OO
          }
          _sendSurveysRequest(OO, DO) {
            const MO = DO.query ? UQ(OO, DO.query) : OO;
            return new Promise((OO => {
              var TO;
              this._instance._send_request({
                method: DO.method,
                url: this._instance.requestRouter.endpointFor(null !== (TO = DO.target) && void 0 !== TO ? TO : "api", MO),
                data: DO.body,
                headers: DO.headers,
                timeout: DO.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: DO.transport,
                compression: DO.compression,
                timestampMode: DO.sentAt,
                callback: OO
              })
            }))
          }
        }
      }, jz),
      lz = {
        toolbar: class {
          constructor(OO) {
            this.instance = OO
          }
          _setToolbarState(OO) {
            uM.ph_toolbar_state = OO
          }
          _getToolbarState() {
            var OO;
            return null !== (OO = uM.ph_toolbar_state) && void 0 !== OO ? OO : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var TO, SO;
            if (vI(this.instance.config)) return !1;
            if (!VD || !nD) return !1;
            OO = null !== (TO = OO) && void 0 !== TO ? TO : VD.location, MO = null !== (SO = MO) && void 0 !== SO ? SO : VD.history;
            try {
              if (!DO) {
                try {
                  VD.localStorage.setItem("test", "test"), VD.localStorage.removeItem("test")
                } catch (OO) {
                  return !1
                }
                DO = null == VD ? void 0 : VD.localStorage
              }
              const TO = ig || rk(OO.hash, "__posthog") || rk(OO.hash, "state");
              let SO;
              const HO = TO ? LS((() => JSON.parse(atob(decodeURIComponent(TO))))) || LS((() => JSON.parse(decodeURIComponent(TO)))) : null;
              return HO && "ph_authorize" === HO.action ? (SO = HO, SO.source = "url", SO && Object.keys(SO).length > 0 && (HO.desiredHash ? OO.hash = HO.desiredHash : MO ? MO.replaceState(MO.state, "", OO.pathname + OO.search) : OO.hash = "")) : (SO = JSON.parse(DO.getItem(Yg) || "{}"), SO.source = "localstorage", delete SO.userIntent), !(!SO.token || this.instance.config.token !== SO.token || (this.loadToolbar(SO), 0))
            } catch (OO) {
              return !1
            }
          }
          _callLoadToolbar(OO) {
            const DO = uM.ph_load_toolbar || uM.ph_load_editor;
            !jM(DO) && CM(DO) ? DO(OO, this.instance) : Wg.warn("No toolbar load function found")
          }
          loadToolbar(OO) {
            const DO = !!(null == nD ? void 0 : nD.getElementById("__POSTHOG_TOOLBAR__"));
            if (!VD || DO) return !1;
            const MO = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              TO = pS(pS({
                token: this.instance.config.token
              }, OO), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, MO ? {
                instrument: !1
              } : {});
            if (VD.localStorage.setItem(Yg, JSON.stringify(pS(pS({}, TO), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(TO);
            else if (0 === this._getToolbarState()) {
              var SO, HO;
              this._setToolbarState(1), null === (SO = uM.__PosthogExtensions__) || void 0 === SO || null === (HO = SO.loadExternalDependency) || void 0 === HO || HO.call(SO, this.instance, "toolbar", (OO => {
                if (OO) return Wg.error("[Toolbar] Failed to load", OO), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(TO)
              })), oI(VD, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(TO)
              }))
            }
            return !0
          }
          _loadEditor(OO) {
            return this.loadToolbar(OO)
          }
          maybeLoadEditor() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(OO, DO, MO)
          }
        }
      },
      dz = pS({
        experiments: class OO {
          get _config() {
            return this._instance.config
          }
          constructor(DO) {
            var MO = this;
            this._instance = DO, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let DO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              MO.getWebExperiments((DO => {
                OO._logInfo("retrieved web experiments from the server"), MO._flagToExperiments = new Map, DO.forEach((DO => {
                  if (DO.feature_flag_key) {
                    var TO;
                    MO._flagToExperiments && (OO._logInfo("setting flag key ", DO.feature_flag_key, " to web experiment ", DO), null === (TO = MO._flagToExperiments) || void 0 === TO || TO.set(DO.feature_flag_key, DO));
                    const SO = MO._instance.getFeatureFlag(DO.feature_flag_key);
                    sM(SO) && DO.variants[SO] && MO._applyTransforms(DO.name, SO, DO.variants[SO].transforms)
                  } else if (DO.variants)
                    for (const SO in DO.variants) {
                      const TO = DO.variants[SO];
                      OO._matchesTestVariant(TO, MO._instance) && MO._applyTransforms(DO.name, SO, TO.transforms)
                    }
                }))
              }), DO)
            }, this._instance.onFeatureFlags((OO => {
              this.onFeatureFlags(OO)
            }))
          }
          initialize() {}
          onFeatureFlags(DO) {
            if (this._is_bot()) OO._logInfo(Gg);
            else if (!this._config.disable_web_experiments) {
              if (jM(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              OO._logInfo("applying feature flags", DO), DO.forEach((OO => {
                var DO;
                if (this._flagToExperiments && (null === (DO = this._flagToExperiments) || void 0 === DO ? void 0 : DO.has(OO))) {
                  var MO;
                  const DO = this._instance.getFeatureFlag(OO),
                    TO = null === (MO = this._flagToExperiments) || void 0 === MO ? void 0 : MO.get(OO);
                  DO && (null == TO ? void 0 : TO.variants[DO]) && this._applyTransforms(TO.name, DO, TO.variants[DO].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const DO = OO.getWindowLocation();
            if (null == DO ? void 0 : DO.search) {
              const MO = qk(null == DO ? void 0 : DO.search, "__experiment_id"),
                TO = qk(null == DO ? void 0 : DO.search, "__experiment_variant");
              MO && TO && (OO._logInfo(`previewing web experiments ${MO} && ${TO}`), this.getWebExperiments((OO => {
                this._showPreviewWebExperiment(parseInt(MO), TO, OO)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(OO, DO, MO) {
            if (this._config.disable_web_experiments && !MO) return OO([]);
            const TO = this._instance.get_property("$web_experiments");
            if (TO && !DO) return OO(TO);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: DO => OO(200 === DO.statusCode && DO.json && DO.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(DO, MO, TO) {
            const SO = TO.filter((OO => OO.id === DO));
            SO && SO.length > 0 && (OO._logInfo(`Previewing web experiment [${SO[0].name}] with variant [${MO}]`), this._applyTransforms(SO[0].name, MO, SO[0].variants[MO].transforms))
          }
          static _matchesTestVariant(DO, MO) {
            return !jM(DO.conditions) && OO._matchUrlConditions(DO, MO) && OO._matchUTMConditions(DO)
          }
          static _matchUrlConditions(DO, MO) {
            var TO;
            if (jM(DO.conditions) || jM(null === (TO = DO.conditions) || void 0 === TO ? void 0 : TO.url)) return !0;
            const SO = OO.getWindowLocation();
            if (SO) {
              var HO, IO, uO;
              const OO = Au(MO, SO.href);
              return !(null === (HO = DO.conditions) || void 0 === HO ? void 0 : HO.url) || ng[null !== (IO = null === (uO = DO.conditions) || void 0 === uO ? void 0 : uO.urlMatchType) && void 0 !== IO ? IO : "icontains"](DO.conditions.url, OO)
            }
            return !1
          }
          static getWindowLocation() {
            return null == VD ? void 0 : VD.location
          }
          static _matchUTMConditions(OO) {
            var DO;
            if (jM(OO.conditions) || jM(null === (DO = OO.conditions) || void 0 === DO ? void 0 : DO.utm)) return !0;
            const MO = Fk();
            if (MO.utm_source) {
              var TO, SO, HO, IO, uO, kO, aO, QO;
              const DO = !(null === (TO = OO.conditions) || void 0 === TO || null === (TO = TO.utm) || void 0 === TO ? void 0 : TO.utm_campaign) || (null === (SO = OO.conditions) || void 0 === SO || null === (SO = SO.utm) || void 0 === SO ? void 0 : SO.utm_campaign) == MO.utm_campaign,
                LO = !(null === (HO = OO.conditions) || void 0 === HO || null === (HO = HO.utm) || void 0 === HO ? void 0 : HO.utm_source) || (null === (IO = OO.conditions) || void 0 === IO || null === (IO = IO.utm) || void 0 === IO ? void 0 : IO.utm_source) == MO.utm_source,
                gO = !(null === (uO = OO.conditions) || void 0 === uO || null === (uO = uO.utm) || void 0 === uO ? void 0 : uO.utm_medium) || (null === (kO = OO.conditions) || void 0 === kO || null === (kO = kO.utm) || void 0 === kO ? void 0 : kO.utm_medium) == MO.utm_medium,
                zO = !(null === (aO = OO.conditions) || void 0 === aO || null === (aO = aO.utm) || void 0 === aO ? void 0 : aO.utm_term) || (null === (QO = OO.conditions) || void 0 === QO || null === (QO = QO.utm) || void 0 === QO ? void 0 : QO.utm_term) == MO.utm_term;
              return DO && gO && zO && LO
            }
            return !1
          }
          static _logInfo(OO) {
            for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
            lI.info(`[WebExperiments] ${OO}`, MO)
          }
          _applyTransforms(DO, MO, TO) {
            this._is_bot() ? OO._logInfo(Gg) : "control" !== MO ? TO.forEach((TO => {
              if (TO.selector) {
                var SO;
                OO._logInfo(`applying transform of variant ${MO} for experiment ${DO} `, TO);
                const HO = null === (SO = document) || void 0 === SO ? void 0 : SO.querySelectorAll(TO.selector);
                null == HO || HO.forEach((OO => {
                  const DO = OO;
                  TO.html && (DO.innerHTML = TO.html), TO.css && DO.setAttribute("style", TO.css)
                }))
              }
            })) : OO._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return GD && this._instance ? VQ(GD, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, jz),
      qz = {
        conversations: class {
          constructor(OO) {
            this._instance = OO, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(OO) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = OO.ok, !OO.ok) return;
            const DO = OO.config.conversations;
            jM(DO) || (iM(DO) ? this._isConversationsEnabled = DO : (this._isConversationsEnabled = DO.enabled, this._remoteConfig = DO), this.loadIfEnabled())
          }
          reset() {
            var OO;
            null === (OO = this._conversationsManager) || void 0 === OO || OO.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (vI(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const OO = null == uM ? void 0 : uM.__PosthogExtensions__;
            if (OO && !UM(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const DO = OO.initConversations;
                  if (DO) return this._completeInitialization(DO), void(this._isInitializing = !1);
                  const MO = OO.loadExternalDependency;
                  if (!MO) return void this._handleLoadError(rD);
                  MO(this._instance, "conversations", (DO => {
                    DO || !OO.initConversations ? this._handleLoadError("Could not load conversations script", DO) : this._completeInitialization(OO.initConversations), this._isInitializing = !1
                  }))
                } catch (OO) {
                  this._handleLoadError("Error initializing conversations", OO), this._isInitializing = !1
                }
              } else Oz.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(OO) {
            if (this._remoteConfig) try {
              this._conversationsManager = OO(this._remoteConfig, this._instance), this._loadFailed = !1, Oz.info("Conversations loaded successfully")
            } catch (OO) {
              this._handleLoadError("Error completing conversations initialization", OO)
            } else Oz.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(OO, DO) {
            Oz.error(OO, DO), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Oz.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !RM(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : vI(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : UM(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? jM(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == uM ? void 0 : uM.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var OO, DO;
            return null !== (OO = null === (DO = this._conversationsManager) || void 0 === DO ? void 0 : DO.isVisible()) && void 0 !== OO && OO
          }
          sendMessage(OO, DO, MO) {
            var TO = this;
            return BM((function*() {
              return TO._conversationsManager ? TO._conversationsManager.sendMessage(OO, DO, MO) : (Oz.warn(Dz), null)
            }))()
          }
          getMessages(OO, DO) {
            var MO = this;
            return BM((function*() {
              return MO._conversationsManager ? MO._conversationsManager.getMessages(OO, DO) : (Oz.warn(Dz), null)
            }))()
          }
          markAsRead(OO) {
            var DO = this;
            return BM((function*() {
              return DO._conversationsManager ? DO._conversationsManager.markAsRead(OO) : (Oz.warn(Dz), null)
            }))()
          }
          getTickets(OO) {
            var DO = this;
            return BM((function*() {
              return DO._conversationsManager ? DO._conversationsManager.getTickets(OO) : (Oz.warn(Dz), null)
            }))()
          }
          requestRestoreLink(OO) {
            var DO = this;
            return BM((function*() {
              return DO._conversationsManager ? DO._conversationsManager.requestRestoreLink(OO) : (Oz.warn(Dz), null)
            }))()
          }
          restoreFromToken(OO) {
            var DO = this;
            return BM((function*() {
              return DO._conversationsManager ? DO._conversationsManager.restoreFromToken(OO) : (Oz.warn(Dz), null)
            }))()
          }
          restoreFromUrlToken() {
            var OO = this;
            return BM((function*() {
              return OO._conversationsManager ? OO._conversationsManager.restoreFromUrlToken() : (Oz.warn(Dz), null)
            }))()
          }
          getCurrentTicketId() {
            var OO, DO;
            return null !== (OO = null === (DO = this._conversationsManager) || void 0 === DO ? void 0 : DO.getCurrentTicketId()) && void 0 !== OO ? OO : null
          }
          getWidgetSessionId() {
            var OO, DO;
            return null !== (OO = null === (DO = this._conversationsManager) || void 0 === DO ? void 0 : DO.getWidgetSessionId()) && void 0 !== OO ? OO : null
          }
          _onIdentityChanged() {
            var OO;
            null === (OO = this._conversationsManager) || void 0 === OO || OO.setIdentity()
          }
          _onIdentityCleared() {
            var OO;
            null === (OO = this._conversationsManager) || void 0 === OO || OO.clearIdentity()
          }
        }
      },
      hz = {
        logs: class extends az {
          constructor(OO) {
            super({
              get() {
                var DO;
                return null == OO || null === (DO = OO.config) || void 0 === DO ? void 0 : DO.logs
              },
              captureHintKey: JO,
              get remoteConfigWillArrive() {
                var DO, MO;
                return !(null === (DO = OO._shouldDisableFlags) || void 0 === DO ? void 0 : DO.call(OO)) || !!(null === (MO = uM._POSTHOG_REMOTE_CONFIG) || void 0 === MO || null === (MO = MO[OO.config.token]) || void 0 === MO ? void 0 : MO.config)
              }
            }, (() => function(OO) {
              var DO;
              const MO = {};
              if (MO.distinctId = OO.get_distinct_id(), OO.sessionManager) {
                const {
                  sessionId: DO,
                  windowId: TO,
                  sessionStartTimestamp: SO,
                  lastActivityTimestamp: HO
                } = OO.sessionManager.checkAndGetSessionAndWindowId(!0);
                MO.sessionId = DO, MO.windowId = TO, jM(SO) || (MO.sessionStartTimestamp = SO), jM(HO) || (MO.lastActivityTimestamp = HO)
              }
              if ((null == uM || null === (DO = uM.location) || void 0 === DO ? void 0 : DO.href) && (MO.currentUrl = OO.config.disable_capture_url_hashes ? QS(uM.location.href) : uM.location.href), OO.featureFlags) {
                const DO = OO.featureFlags.getFlags();
                DO && DO.length > 0 && (MO.activeFeatureFlags = DO)
              }
              return MO
            }(OO))), this._instance = OO, this.name = wL, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const OO = dI("[logs]"),
              DO = null == uM ? void 0 : uM.__PosthogExtensions__;
            if (!DO) return void OO.error("PostHog Extensions not found.");
            const MO = DO.loadExternalDependency;
            if (MO) return OO => {
              MO(this._instance, "logs", (MO => {
                const TO = DO.logs;
                OO(MO, (null == TO ? void 0 : TO.initializeLogs) ? {
                  initialize: OO => TO.initializeLogs(OO),
                  replay(OO, DO) {
                    var MO;
                    return null === (MO = TO.replayConsoleBuffer) || void 0 === MO ? void 0 : MO.call(TO, OO, DO)
                  }
                } : void 0)
              }))
            };
            OO.error(rD)
          }
        }
      },
      rz = {
        metrics: class {
          constructor(OO) {
            this._instance = OO, this._logger = dI("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var OO;
            if (this._disposed) return;
            const DO = !!(null === (OO = this._instance.config.metrics) || void 0 === OO ? void 0 : OO.network);
            DO && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (OO => {
              let DO = !0;
              const MO = () => DO ? (OO => {
                  var DO;
                  const MO = null === (DO = OO.config.metrics) || void 0 === DO ? void 0 : DO.network;
                  return !0 === MO ? {} : MO || void 0
                })(OO) : void 0,
                TO = Xz(OO, MO),
                SO = pz(OO, MO);
              return () => {
                DO = !1, TO(), SO()
              }
            })(this._instance) : !DO && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var OO;
            const DO = null === (OO = this._instance) || void 0 === OO || null === (OO = OO.config) || void 0 === OO ? void 0 : OO.metrics;
            var MO;
            return this._core && this._resolvedFrom === DO || (null === (MO = this._core) || void 0 === MO || MO.reset(), this._resolvedFrom = DO, this._core = new fI(this._createHost(), function(OO) {
              var DO, MO, TO, SO, HO;
              const IO = null == OO ? void 0 : OO.resourceAttributes;
              return {
                serviceName: null !== (DO = null == IO ? void 0 : IO["service.name"]) && void 0 !== DO ? DO : null == OO ? void 0 : OO.serviceName,
                serviceVersion: null !== (MO = null == IO ? void 0 : IO["service.version"]) && void 0 !== MO ? MO : null == OO ? void 0 : OO.serviceVersion,
                environment: null !== (TO = null == IO ? void 0 : IO["deployment.environment"]) && void 0 !== TO ? TO : null == OO ? void 0 : OO.environment,
                resourceAttributes: IO,
                beforeSend: null == OO ? void 0 : OO.beforeSend,
                flushIntervalMs: null !== (SO = null == OO ? void 0 : OO.flushIntervalMs) && void 0 !== SO ? SO : 1e4,
                maxSeriesPerFlush: null !== (HO = null == OO ? void 0 : OO.maxSeriesPerFlush) && void 0 !== HO ? HO : 1e3
              }
            }(DO), this._logger)), this._core
          }
          count(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              MO = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(OO, DO, MO)
          }
          gauge(OO, DO, MO) {
            this._getCore().gauge(OO, DO, MO)
          }
          histogram(OO, DO, MO) {
            this._getCore().histogram(OO, DO, MO)
          }
          flush(OO) {
            if (!this._core) return Promise.resolve();
            if (OO) {
              const DO = this._core.drainWindow();
              return DO && this._sendMetricsBatch(DO, OO), Promise.resolve()
            }
            return this._core.flush().catch((OO => this._logger.error("PostHog metrics flush failed:", OO)))
          }
          reset() {
            var OO;
            null === (OO = this._core) || void 0 === OO || OO.reset()
          }
          dispose() {
            var OO, DO;
            this._disposed = !0, null === (OO = this._stopNetworkMetrics) || void 0 === OO || OO.call(this), this._stopNetworkMetrics = void 0, null === (DO = this._core) || void 0 === DO || DO.reset()
          }
          _createHost() {
            const OO = this._instance,
              DO = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !OO.is_capturing()
              },
              _sendMetricsBatch: OO => DO._sendMetricsBatch(OO),
              getLibraryId: () => HO.LIB_NAME,
              getLibraryVersion: () => HO.LIB_VERSION
            }
          }
          _sendMetricsBatch(OO, DO) {
            return new Promise((MO => {
              let TO = !1;
              const SO = OO => {
                  TO || (TO = !0, clearTimeout(HO), MO(OO))
                },
                HO = setTimeout((() => SO({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(pS(pS({
                method: "POST",
                url: this._metricsUrl(),
                data: OO,
                compression: "best-available",
                batchKey: "metrics"
              }, DO && {
                transport: DO
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(OO) {
                  const DO = OO.statusCode;
                  if (DO >= 200 && 300 > DO) SO({
                    kind: "ok"
                  });
                  else if (413 === DO) SO({
                    kind: "too-large"
                  });
                  else if (0 !== DO && 408 !== DO && 429 !== DO && 500 > DO) SO({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${DO}`)
                  });
                  else {
                    var MO;
                    SO({
                      kind: "retry-later",
                      error: null !== (MO = OO.error) && void 0 !== MO ? MO : new Error(`metrics request failed with status ${DO}`)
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
      cz = {
        webMCP: class {
          constructor(OO) {
            this._instance = OO, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const OO = null == nD ? void 0 : nD.modelContext;
            if (!OO || !CM(OO.registerTool)) return;
            const DO = wz.get(OO);
            if (DO) return DO.instances.add(this._instance), void(this._isPatched = !0);
            const MO = {
                instances: new Set([this._instance])
              },
              TO = OO.registerTool,
              SO = this;
            Mg(OO, "registerTool", (OO => {
              const DO = OO;
              return function(OO) {
                let TO = OO;
                for (var HO = arguments.length, IO = new Array(HO > 1 ? HO - 1 : 0), uO = 1; uO < HO; uO++) IO[uO - 1] = arguments[uO];
                try {
                  TO = SO._wrapTool(OO, MO)
                } catch (MO) {
                  return DO.call(this, OO, ...IO)
                }
                return DO.call(this, TO, ...IO)
              }
            })), OO.registerTool !== TO && (wz.set(OO, MO), this._isPatched = !0)
          }
          _wrapTool(OO, DO) {
            if (!OO || !CM(OO.execute)) return OO;
            const MO = OO.execute,
              TO = this,
              {
                tool: SO,
                injected: HO
              } = function(OO, DO) {
                const MO = {
                    intent: !1,
                    model: !1
                  },
                  TO = OO.inputSchema;
                if (! function(OO) {
                    return !!UM(OO) || ZM(OO) && Object.keys(OO).every((OO => Cz.has(OO) || OO.startsWith("x-"))) && !0 !== OO.additionalProperties && !ZM(OO.additionalProperties) && (!OO.type || "object" === OO.type) && (!OO.properties || ZM(OO.properties)) && (!OO.required || wM(OO.required))
                  }(TO)) return {
                  tool: sz(OO),
                  injected: MO
                };
                const SO = (null == TO ? void 0 : TO.properties) || {},
                  HO = OO => Uz(SO, OO) || wM(null == TO ? void 0 : TO.required) && TO.required.includes(OO);
                if (MO.intent = DO.intent && !HO("context"), MO.model = DO.model && !HO("llm_model"), !MO.intent && !MO.model) return {
                  tool: sz(OO),
                  injected: MO
                };
                const IO = pS({}, SO),
                  uO = wM(null == TO ? void 0 : TO.required) ? [...TO.required] : [];
                return MO.intent && (IO.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, uO.includes("context") || uO.push("context")), MO.model && (IO.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, uO.includes("llm_model") || uO.push("llm_model")), {
                  tool: sz(OO, pS(pS({}, TO), {}, {
                    type: (null == TO ? void 0 : TO.type) || "object",
                    properties: IO,
                    required: uO
                  })),
                  injected: MO
                }
              }(OO, function(OO) {
                const DO = {
                  intent: !1,
                  model: !1
                };
                for (const MO of OO.instances) {
                  const OO = Kz(MO.config.capture_webmcp);
                  DO.intent || (DO.intent = !0 === (null == OO ? void 0 : OO.intent)), DO.model || (DO.model = !0 === (null == OO ? void 0 : OO.model))
                }
                return DO
              }(DO));
            return Object.defineProperty(SO, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var IO = arguments.length, uO = new Array(IO), kO = 0; kO < IO; kO++) uO[kO] = arguments[kO];
                const aO = new Date,
                  QO = function(OO, DO) {
                    if (!ZM(OO)) return {};
                    try {
                      const MO = DO.intent ? Az(OO.context, 2048, !0) : void 0,
                        TO = DO.model ? Az(OO.llm_model, 256) : void 0;
                      return pS(pS({}, MO && "{}" !== MO ? {
                        intent: MO
                      } : {}), TO && "unknown" !== TO.toLowerCase() ? {
                        model: TO
                      } : {})
                    } catch (OO) {
                      return {}
                    }
                  }(uO[0], HO),
                  LO = function(OO, DO) {
                    const MO = OO[0];
                    if (!ZM(MO)) return OO;
                    try {
                      const TO = DO.intent && Uz(MO, "context"),
                        SO = DO.model && Uz(MO, "llm_model");
                      if (!TO && !SO) return OO;
                      const HO = pS({}, MO);
                      return TO && delete HO.context, SO && delete HO.llm_model, [HO, ...OO.slice(1)]
                    } catch (DO) {
                      return OO
                    }
                  }(uO, HO);
                let gO;
                try {
                  gO = MO.apply(this === SO ? OO : this, LO)
                } catch (OO) {
                  throw TO._captureToolCall(DO, SO, aO, !0, QO), OO
                }
                return (zO = gO) && "function" == typeof zO.then ? Promise.resolve(gO).then((OO => (TO._captureToolCall(DO, SO, aO, Rz(OO), QO), OO)), (OO => {
                  throw TO._captureToolCall(DO, SO, aO, !0, QO), OO
                })) : (TO._captureToolCall(DO, SO, aO, Rz(gO), QO), gO);
                var zO
              }
            }), SO
          }
          _captureToolCall(OO, DO, MO, TO, SO) {
            const HO = Date.now() - MO.getTime();
            for (const IO of OO.instances) {
              const uO = Kz(IO.config.capture_webmcp);
              if (uO) try {
                IO.capture("$mcp_tool_call", pS(pS({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: DO.name,
                  $mcp_resource_name: DO.name,
                  $mcp_tool_description: DO.description,
                  $mcp_server_name: null == OM ? void 0 : OM.hostname,
                  $mcp_duration_ms: HO,
                  $mcp_is_error: TO
                }, uO.intent && SO.intent ? {
                  $mcp_intent: SO.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), uO.model && SO.model ? {
                  $mcp_llm_model: SO.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: MO
                })
              } catch (OO) {
                continue
              }
            }
          }
        }
      };
    mL.__defaultExtensionClasses = pS({}, pS(pS(pS(pS(pS(pS(pS(pS(pS(pS(pS(pS(pS(pS({}, jz), ez), yz), iz), Yz), Wz), Nz), fz), lz), dz), qz), hz), rz), cz));
    const Jz = function() {
      HO.SDK_DIST_CHANNEL = "npm";
      const OO = UL[qL] = new mL;
      return function() {
        function OO() {
          OO.done || (OO.done = !0, dQ = !1, hI(UL, (function(OO) {
            OO._dom_loaded()
          })))
        }(null == nD ? void 0 : nD.addEventListener) ? "complete" === nD.readyState ? OO() : oI(nD, "DOMContentLoaded", OO, {
          capture: !1
        }): VD && lI.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), OO
    }()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);