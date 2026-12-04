export const id = 309;
export const ids = [309];
export const modules = {
  43060: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => iF,
      f: () => uo
    });
    const Ps = "0.9.4",
      as = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Ps
      };
    var Ys = as;
    const bs = "$early_access_features",
      gs = "$active_feature_flags",
      vs = "$feature_flag_details",
      Fs = "$feature_flag_errors",
      zs = "$feature_flag_evaluated_at",
      Xs = "$feature_flag_request_id",
      ds = "$minimal_flag_called_events",
      os = "$enabled_feature_flags",
      Bs = "$stored_group_properties",
      Os = "$stored_person_properties",
      is = "$flag_call_reported",
      Ds = "$flag_call_reported_session_id",
      ts = "$feature_flag_payloads",
      Gs = "$override_feature_flags",
      Zs = "$override_feature_flag_payloads",
      Us = "visibilitychange",
      Qs = "$people_distinct_id",
      Ws = "distinct_id",
      Es = "$device_id",
      cs = "$device_model",
      Ss = "__alias",
      ps = "__cmpns",
      Hs = "$fbc",
      Ks = "$fbc_persistence",
      ns = "$fbp",
      Is = "$fbp_persistence",
      ks = "__timers",
      xs = "$autocapture_disabled_server_side",
      Ls = "$heatmaps_enabled_server_side",
      Ts = "$exception_capture_enabled_server_side",
      ls = "$error_tracking_suppression_rules",
      As = "$error_tracking_capture_extension_exceptions",
      fs = "$web_vitals_enabled_server_side",
      Rs = "$dead_clicks_enabled_server_side",
      ys = "$product_tours_enabled_server_side",
      Cs = "$logs_capture_enabled_server_side",
      es = "$web_vitals_allowed_metrics",
      hs = "$session_recording_remote_config",
      Ns = "$session_recording_enabled_server_side",
      us = "$replay_sample_rate",
      Vs = "$replay_override_sampling",
      ws = "$replay_override_linked_flag",
      rs = "$replay_override_url_trigger",
      ms = "$replay_override_event_trigger",
      sM = "$sesid",
      MM = "$session_is_sampled",
      qM = "$session_past_minimum_duration",
      PM = "$session_recording_url_trigger_activated_session",
      aM = "$session_recording_event_trigger_activated_session",
      YM = "$debug_first_full_snapshot_timestamp",
      bM = "$sess_rec_flush_size",
      gM = "$groups",
      vM = "$surveys",
      FM = "$surveys_loaded_at",
      zM = "$surveys_activated",
      XM = "$surveys_activated_session",
      dM = "$surveys_activated_timestamps",
      oM = "ph_product_tours",
      BM = "$product_tours_activated",
      OM = "$product_tours_activated_session",
      JM = "$conversations_widget_session_id",
      iM = "$conversations_ticket_id",
      DM = "$conversations_widget_state",
      tM = "$conversations_user_traits",
      GM = "$user_state",
      ZM = "$client_session_props",
      UM = "$capture_rate_limit",
      QM = "$initial_campaign_params",
      WM = "$initial_referrer_info",
      EM = "$initial_person_info",
      cM = "$epp",
      SM = "$posthog_cookieless",
      pM = "$cookieless_mode",
      HM = "$sdk_debug_extensions_init_method",
      KM = "$sdk_debug_extensions_init_time_ms",
      nM = "$sdk_debug_recording_script_not_loaded",
      IM = "$sdk_debug_replay_stale_config",
      kM = "$sdk_debug_replay_event_trigger_status",
      xM = "$sdk_debug_replay_linked_flag_trigger_status",
      LM = "$sdk_debug_replay_matched_recording_trigger_groups",
      TM = "$sdk_debug_replay_pending_trigger_conditions",
      lM = "$sdk_debug_replay_remote_trigger_matching_config",
      AM = "$sdk_debug_replay_trigger_groups_count",
      fM = "$sdk_debug_replay_url_trigger_status",
      RM = "$session_recording_start_reason",
      yM = "PostHog loadExternalDependency extension not found.",
      CM = "anonymous",
      eM = "identified",
      hM = "identified_only",
      NM = "beforeunload",
      uM = "$pageview",
      VM = "$pageleave",
      wM = "$identify",
      rM = "$groupidentify",
      jM = "u" > typeof window ? window : void 0,
      mM = "u" > typeof globalThis ? globalThis : jM,
      sq = null == mM ? void 0 : mM.navigator,
      Mq = null == mM ? void 0 : mM.document,
      qq = null == mM ? void 0 : mM.location,
      Pq = null == mM ? void 0 : mM.fetch,
      aq = (null == mM ? void 0 : mM.XMLHttpRequest) && "withCredentials" in new mM.XMLHttpRequest ? mM.XMLHttpRequest : void 0,
      Yq = null == mM ? void 0 : mM.AbortController,
      bq = null == mM ? void 0 : mM.CompressionStream,
      gq = null == sq ? void 0 : sq.userAgent,
      vq = "undefined" != typeof globalThis ? globalThis : jM;
    vq && "undefined" == typeof self && (vq.self = vq), vq && "undefined" == typeof File && (vq.File = function() {});
    const Fq = null != jM ? jM : {};
    var zq = function(ss) {
        return ss.AnonymousId = "anonymous_id", ss.DistinctId = "distinct_id", ss.Props = "props", ss.EnablePersonProcessing = "enable_person_processing", ss.PersonMode = "person_mode", ss.FeatureFlagDetails = "feature_flag_details", ss.FeatureFlags = "feature_flags", ss.FeatureFlagPayloads = "feature_flag_payloads", ss.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ss.BootstrapFeatureFlags = "bootstrap_feature_flags", ss.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ss.OverrideFeatureFlags = "override_feature_flags", ss.Queue = "queue", ss.AiQueue = "ai_queue", ss.AiCaptureQueue = "ai_capture_queue", ss.LogsQueue = "logs_queue", ss.OptedOut = "opted_out", ss.SessionId = "session_id", ss.SessionStartTimestamp = "session_start_timestamp", ss.SessionLastTimestamp = "session_timestamp", ss.PersonProperties = "person_properties", ss.GroupProperties = "group_properties", ss.InstalledAppBuild = "installed_app_build", ss.InstalledAppVersion = "installed_app_version", ss.SessionReplay = "session_replay", ss.PushRegistered = "push_registered", ss.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ss.SurveyLastSeenDate = "survey_last_seen_date", ss.SurveysInProgress = "surveys_in_progress", ss.SurveysSeen = "surveys_seen", ss.Surveys = "surveys", ss.RemoteConfig = "remote_config", ss.FlagsEndpointWasHit = "flags_endpoint_was_hit", ss.DeviceId = "device_id", ss
      }({}),
      Xq = function(ss) {
        return ss.GZipJS = "gzip-js", ss.Base64 = "base64", ss
      }({});
    const dq = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      oq = ["token"];

    function Bq(ss, Ms) {
      return -1 !== ss.indexOf(Ms)
    }
    const Oq = function(ss) {
        return ss.trim()
      },
      Jq = function(ss) {
        return ss.replace(/^\$/, "")
      };

    function iq(ss) {
      var Ms;
      const qs = [];
      return null !== (Ms = JSON.stringify(ss, (function(ss, Ms) {
        if ("bigint" == typeof Ms) return Ms.toString();
        if ("function" != typeof Ms && "symbol" != typeof Ms) {
          if (Ms instanceof Error) return {
            name: Ms.name,
            message: Ms.message,
            stack: Ms.stack
          };
          if (Ms && "object" == typeof Ms) {
            for (; qs.length > 0 && qs[qs.length - 1] !== this;) qs.pop();
            if (qs.includes(Ms)) return "[Circular]";
            qs.push(Ms)
          }
          return Ms
        }
      }))) && void 0 !== Ms ? Ms : "null"
    }
    const Dq = Object.prototype,
      tq = Dq.hasOwnProperty,
      Gq = Dq.toString,
      Zq = Array.isArray || function(ss) {
        return "[object Array]" === Gq.call(ss)
      },
      Uq = ss => "function" == typeof ss,
      Qq = ss => ss === Object(ss) && !Zq(ss),
      Wq = ss => {
        if (Qq(ss)) {
          for (const Ms in ss)
            if (tq.call(ss, Ms)) return !1;
          return !0
        }
        return !1
      },
      Eq = ss => void 0 === ss,
      cq = ss => "[object String]" == Gq.call(ss),
      Sq = ss => cq(ss) && 0 === ss.trim().length,
      pq = ss => null === ss,
      Hq = ss => Eq(ss) || pq(ss),
      Kq = ss => "[object Number]" == Gq.call(ss) && ss == ss,
      nq = ss => Kq(ss) && ss > 0,
      Iq = ss => "[object Boolean]" === Gq.call(ss),
      kq = ss => Bq(dq, ss),
      xq = ss => Bq(oq, ss);

    function Lq(ss) {
      return null === ss || "object" != typeof ss
    }

    function Tq(ss, Ms) {
      return {}.toString.call(ss) === `[object ${Ms}]`
    }

    function lq(ss) {
      switch ({}.toString.call(ss)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return fq(ss, Error)
      }
    }

    function Aq(ss) {
      return "u" > typeof Event && fq(ss, Event)
    }

    function fq(ss, Ms) {
      try {
        return ss instanceof Ms
      } catch (ss) {
        return !1
      }
    }
    const Rq = [!0, "true", 1, "1", "yes"],
      yq = ss => Bq(Rq, ss),
      Cq = [!1, "false", 0, "0", "no"];

    function eq(ss, Ms, qs, Ps, as, Ys, bs) {
      try {
        var gs = ss[Ys](bs),
          vs = gs.value
      } catch (ss) {
        return void qs(ss)
      }
      gs.done ? Ms(vs) : Promise.resolve(vs).then(Ps, as)
    }

    function hq(ss) {
      return function() {
        var Ms = this,
          qs = arguments;
        return new Promise((function(Ps, as) {
          var Ys = ss.apply(Ms, qs);

          function bs(ss) {
            eq(Ys, Ps, as, bs, gs, "next", ss)
          }

          function gs(ss) {
            eq(Ys, Ps, as, bs, gs, "throw", ss)
          }
          bs(void 0)
        }))
      }
    }
    const Nq = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      uq = new Map,
      Vq = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ss) return !1;
        const qs = function(ss, Ms) {
            let qs = "";
            for (let Ps = 0; Ms.length > Ps; Ps++) {
              const ss = Ms[Ps];
              qs += ss.length + ":" + ss
            }
            return ss.length + ":" + ss + "|" + Ms.length + ":" + qs
          }(ss, Ms),
          Ps = uq.get(qs);
        if (void 0 !== Ps) return Ps;
        const as = ss.toLowerCase(),
          Ys = Nq.concat(Ms).some((ss => -1 !== as.indexOf(ss.toLowerCase())));
        return 256 > uq.size || uq.clear(), uq.set(qs, Ys), Ys
      };

    function wq(ss, Ms, qs, Ps, as) {
      return Ms > qs && (Ps.warn("min cannot be greater than max."), Ms = qs), Kq(ss) ? ss > qs ? (Ps.warn(" cannot be  greater than max: " + qs + ". Using max value instead."), qs) : Ms > ss ? (Ps.warn(" cannot be less than min: " + Ms + ". Using min value instead."), Ms) : ss : (Ps.warn(" must be a number. using max or fallback. max: " + qs + ", fallback: " + as), wq(null != as ? as : qs, Ms, qs, Ps))
    }
    var rq = class {
      constructor(ss) {
        this._buckets = {}, this._onBucketRateLimited = ss._onBucketRateLimited, this._bucketSize = wq(ss.bucketSize, 0, 100, ss._logger), this._refillRate = wq(ss.refillRate, 0, this._bucketSize, ss._logger), this._refillInterval = wq(ss.refillInterval, 0, 864e5, ss._logger)
      }
      _applyRefill(ss, Ms) {
        const qs = Math.floor((Ms - ss.lastAccess) / this._refillInterval);
        qs > 0 && (ss.tokens = Math.min(ss.tokens + qs * this._refillRate, this._bucketSize), ss.lastAccess = ss.lastAccess + qs * this._refillInterval)
      }
      consumeRateLimit(ss) {
        var Ms;
        const qs = Date.now(),
          Ps = String(ss);
        let as = this._buckets[Ps];
        return as ? this._applyRefill(as, qs) : (as = {
          tokens: this._bucketSize,
          lastAccess: qs
        }, this._buckets[Ps] = as), 0 === as.tokens || (as.tokens--, 0 === as.tokens && (null === (Ms = this._onBucketRateLimited) || void 0 === Ms || Ms.call(this, ss)), 0 === as.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const jq = "Mobile",
      mq = "Android",
      sP = "Tablet",
      MP = "Android Tablet",
      qP = "iPad",
      PP = "Apple Watch",
      aP = "Safari",
      YP = "BlackBerry",
      bP = "Samsung Internet",
      gP = "Chrome",
      vP = "Chrome iOS",
      FP = "Internet Explorer",
      zP = "Internet Explorer Mobile",
      XP = "Opera",
      dP = "Microsoft Edge",
      oP = "Firefox",
      BP = "Firefox iOS",
      OP = "Nintendo",
      JP = "PlayStation",
      iP = "Xbox",
      DP = "Android Mobile",
      tP = "Mobile Safari",
      GP = "Windows",
      ZP = "Windows Phone",
      UP = "Nokia",
      QP = "Ouya",
      WP = "Generic " + jq.toLowerCase(),
      EP = "Generic " + sP.toLowerCase(),
      cP = "Konqueror",
      SP = "Oculus Browser",
      pP = "Vivaldi",
      HP = "Yandex",
      KP = "Whale",
      nP = "DuckDuckGo",
      IP = "Pale Moon",
      kP = "Waterfox",
      xP = "Brave",
      LP = "Claude",
      TP = "Codex",
      lP = "ChatGPT",
      AP = "Google Search App",
      fP = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      RP = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      yP = new RegExp(iP, "i"),
      CP = new RegExp("PlayStation \\w+", "i"),
      eP = new RegExp("Nintendo \\w+", "i"),
      hP = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      NP = {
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
      uP = function(ss, Ms, qs, Ps) {
        Ms = Ms || "";
        const as = function(ss) {
          return (null == ss ? void 0 : ss.brave) ? xP : null
        }(qs);
        return as || ((null == Ps ? void 0 : Ps.detectGoogleSearchApp) && Bq(ss, "GSA/") ? AP : Bq(ss, " OPR/") && Bq(ss, "Mini") ? "Opera Mini" : Bq(ss, " OPR/") ? XP : hP.test(ss) ? YP : Bq(ss, "IEMobile") || Bq(ss, "WPDesktop") ? zP : Bq(ss, "OculusBrowser") ? SP : Bq(ss, "SamsungBrowser") ? bP : Bq(ss, "Edge") || Bq(ss, "Edg/") ? dP : Bq(ss, "Vivaldi/") ? pP : Bq(ss, "YaBrowser/") ? HP : Bq(ss, "Whale/") ? KP : Bq(ss, "DuckDuckGo/") || Bq(ss, "Ddg/") ? nP : Bq(ss, "Claude/") ? LP : Bq(ss, "Codex/") ? TP : Bq(ss, "ChatGPT/") ? lP : Bq(ss, "FBIOS") ? "Facebook Mobile" : Bq(ss, "UCWEB") || Bq(ss, "UCBrowser") ? "UC Browser" : Bq(ss, "CriOS") ? vP : Bq(ss, "CrMo") || Bq(ss, gP) ? gP : Bq(ss, mq) && Bq(ss, aP) ? DP : Bq(ss, "FxiOS") ? BP : Bq(ss.toLowerCase(), cP.toLowerCase()) ? cP : Bq(ss, "Brave/") ? xP : ((ss, Ms) => Ms && Bq(Ms, "Apple") || function(ss) {
          return Bq(ss, aP) && !Bq(ss, gP) && !Bq(ss, mq)
        }(ss))(ss, Ms) ? Bq(ss, jq) ? tP : aP : Bq(ss, "PaleMoon/") ? IP : Bq(ss, "Waterfox/") ? kP : Bq(ss, oP) ? oP : Bq(ss, "MSIE") || Bq(ss, "Trident/") ? FP : Bq(ss, "Gecko") ? oP : "")
      },
      VP = {
        [zP]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [dP]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [gP]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [vP]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [aP]: [fP],
        [tP]: [fP],
        [XP]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [oP]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [BP]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [cP]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [YP]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), fP],
        [DP]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [bP]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [SP]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [pP]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [HP]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [KP]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [xP]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [LP]: [RP],
        [TP]: [RP],
        [lP]: [RP],
        [nP]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [IP]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [kP]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [AP]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [FP]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      wP = function(ss, Ms, qs, Ps) {
        const as = uP(ss, Ms, qs, Ps),
          Ys = VP[as];
        if (Eq(Ys)) return null;
        for (let bs = 0; Ys.length > bs; bs++) {
          const Ms = ss.match(Ys[bs]);
          if (Ms) return parseFloat(Ms[Ms.length - 2])
        }
        return null
      },
      rP = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ss => [iP, ss && ss[1] || ""]],
        [new RegExp(OP, "i"), [OP, ""]],
        [new RegExp(JP, "i"), [JP, ""]],
        [hP, [YP, ""]],
        [new RegExp(GP, "i"), (ss, Ms) => {
          if (/Phone/.test(Ms) || /WPDesktop/.test(Ms)) return [ZP, ""];
          if (new RegExp(jq).test(Ms) && !/IEMobile\b/.test(Ms)) return ["Windows Mobile", ""];
          const qs = /Windows NT ([0-9.]+)/i.exec(Ms);
          if (qs && qs[1]) {
            let ss = NP[qs[1]] || "";
            return /arm/i.test(Ms) && (ss = "RT"), [GP, ss]
          }
          return [GP, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ss => ss && ss[3] ? ["iOS", [ss[3], ss[4], ss[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ss => {
          let Ms = "";
          return ss && ss.length >= 3 && (Ms = Eq(ss[2]) ? ss[3] : ss[2]), ["watchOS", Ms]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ss => ss && ss[2] ? [mq, [ss[2], ss[3], ss[4] || "0"].join(".")] : [mq, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ss => {
          const Ms = ["Mac OS X", ""];
          return ss && ss[1] && (Ms[1] = [ss[1], ss[2], ss[3] || "0"].join(".")), Ms
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      jP = function(ss) {
        for (let Ms = 0; rP.length > Ms; Ms++) {
          const [qs, Ps] = rP[Ms], as = qs.exec(ss), Ys = as && (Uq(Ps) ? Ps(as, ss) : Ps);
          if (Ys) return Ys
        }
        return ["", ""]
      },
      mP = function(ss) {
        return eP.test(ss) ? OP : CP.test(ss) ? JP : yP.test(ss) ? iP : new RegExp(QP, "i").test(ss) ? QP : new RegExp("(Windows Phone|WPDesktop)", "i").test(ss) ? ZP : /iPad/.test(ss) ? qP : /iPod/.test(ss) ? "iPod Touch" : /iPhone/.test(ss) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ss) ? PP : hP.test(ss) ? YP : /(kobo)\s(ereader|touch)/i.test(ss) ? "Kobo" : new RegExp(UP, "i").test(ss) ? UP : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ss) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ss) ? "Kindle Fire" : /(Android|ZTE)/i.test(ss) ? new RegExp(jq).test(ss) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ss) || /pixel[\daxl ]{1,6}/i.test(ss) && !/pixel c/i.test(ss) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ss) || /lmy47v/i.test(ss) && !/QTAQZ3/i.test(ss) ? mq : MP : new RegExp("(pda|Mobile)", "i").test(ss) ? WP : new RegExp(sP, "i").test(ss) && !new RegExp("Tablet pc", "i").test(ss) ? EP : ""
      },
      sa = function(ss, Ms) {
        var qs;
        const Ps = mP(ss);
        return Ps === qP || Ps === MP || "Kobo" === Ps || "Kindle Fire" === Ps || Ps === EP ? sP : Ps === OP || Ps === iP || Ps === JP || Ps === QP ? "Console" : Ps === PP ? "Wearable" : Ps ? jq : "Android" === (null == Ms ? void 0 : Ms.userAgentDataPlatform) && (null !== (qs = null == Ms ? void 0 : Ms.maxTouchPoints) && void 0 !== qs ? qs : 0) > 0 ? 600 > Math.min(null !== (as = null == Ms ? void 0 : Ms.screenWidth) && void 0 !== as ? as : 0, null !== (Ys = null == Ms ? void 0 : Ms.screenHeight) && void 0 !== Ys ? Ys : 0) / (null !== (bs = null == Ms ? void 0 : Ms.devicePixelRatio) && void 0 !== bs ? bs : 1) ? jq : sP : "Desktop";
        var as, Ys, bs
      },
      Ma = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      qa = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ma],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ma],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ma],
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
      Pa = "[Truncated]",
      aa = "[Unserializable]";

    function Ya(ss) {
      let Ms = "";
      for (let qs = 0; ss.length > qs; qs++) {
        const Ps = ss.charCodeAt(qs);
        if (55296 > Ps || Ps > 56319) Ms += 56320 > Ps || Ps > 57343 ? ss[qs] : "\ufffd";
        else {
          const Ps = ss.charCodeAt(qs + 1);
          56320 > Ps || Ps > 57343 ? Ms += "\ufffd" : (Ms += ss[qs] + ss[qs + 1], qs++)
        }
      }
      return Ms
    }

    function ba(ss, Ms) {
      if (!Ms) return ss;
      let qs = [];
      try {
        qs = Object.keys(Ms)
      } catch (ss) {
        qs = []
      }
      for (const Ps of qs) {
        let qs;
        try {
          qs = Ms[Ps]
        } catch (ss) {
          qs = aa
        }
        Object.defineProperty(ss, Ps, {
          value: qs,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ss
    }
    Date, Date;
    const ga = 3e5;
    var va = class {
      record(ss) {
        if ("too-large" === ss.kind) return;
        if ("retry-later" !== ss.kind) return void this.reset();
        if (!ss.retryAfterMs) return;
        const Ms = this.isOpen(),
          qs = Date.now(),
          Ps = Math.min(ss.retryAfterMs, ga);
        if (!Ms) return this._installedAt = qs, void(this._until = qs + Ps);
        this._until = Math.max(this._until, Math.min(qs + Ps, this._installedAt + ga))
      }
      remainingMs() {
        const ss = Date.now();
        if (this._installedAt - 5e3 > ss) return this.reset(), 0;
        const Ms = Math.min(ga, Math.max(0, this._until - ss));
        return 0 === Ms && this.reset(), Ms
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
    const Fa = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function za(ss, Ms) {
      return "string" == typeof(qs = ss) && Fa.test(qs) ? ss : Ms();
      var qs
    }

    function Xa(ss, Ms) {
      const qs = new Error(Ms);
      try {
        Object.defineProperty(qs, "name", {
          value: ss,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ss) {}
      return qs
    }

    function da(ss) {
      return ss ? ss.split("#")[0] : ss
    }

    function oa(ss) {
      try {
        return ss()
      } catch (ss) {
        return
      }
    }

    function Ba(ss, Ms) {
      const qs = setTimeout(ss, Ms);
      return null != qs && qs.unref && (null == qs || qs.unref()), qs
    }

    function Oa(ss, Ms, qs) {
      return Ja.apply(this, arguments)
    }

    function Ja() {
      return (Ja = hq((function*(ss, Ms, qs) {
        let Ps;
        try {
          return yield Promise.race([ss, new Promise(((ss, as) => {
            Ps = Ba((() => {
              try {
                null == qs || qs(), ss()
              } catch (ss) {
                as(ss)
              }
            }), Ms)
          }))])
        } finally {
          clearTimeout(Ps)
        }
      }))).apply(this, arguments)
    }

    function ia(ss) {
      return ia = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, ia(ss)
    }

    function Da(ss, Ms, qs) {
      return (Ms = function(ss) {
        var Ms = function(ss) {
          if ("object" != ia(ss) || !ss) return ss;
          var Ms = ss[Symbol.toPrimitive];
          if (void 0 !== Ms) {
            var qs = Ms.call(ss, "string");
            if ("object" != ia(qs)) return qs;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ss)
        }(ss);
        return "symbol" == ia(Ms) ? Ms : Ms + ""
      }(Ms)) in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function ta(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function Ga(ss) {
      for (var Ms = 1; arguments.length > Ms; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? ta(Object(qs), !0).forEach((function(Ms) {
          Da(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : ta(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }
    let Za, Ua, Qa, Wa;

    function Ea(ss) {
      var Ms;
      const qs = globalThis._posthogChunkIds,
        Ps = globalThis._debugIds;
      if (!qs && !Ps) return;
      const as = qs ? Object.keys(qs) : [],
        Ys = Ps ? Object.keys(Ps) : [];
      if (Wa && ca(qs, as, Ua) && ca(Ps, Ys, Qa)) return Wa;
      Ua = qs ? Ga({}, qs) : void 0, Qa = Ps ? Ga({}, Ps) : void 0, Wa = {}, null !== (Ms = Za) && void 0 !== Ms || (Za = {});
      const bs = (Ms, qs) => {
        for (const as of Ms) {
          const Ms = qs[as];
          if (!Ms) continue;
          const Ys = null == Za ? void 0 : Za[as];
          if (Ys) {
            Wa[Ys] = Ms;
            continue
          }
          const bs = ss(as);
          for (let ss = bs.length - 1; ss >= 0; ss--) {
            var Ps;
            const qs = null === (Ps = bs[ss]) || void 0 === Ps ? void 0 : Ps.filename;
            if (qs) {
              Wa[qs] = Ms, Za[as] = qs;
              break
            }
          }
        }
      };
      return Ps && bs(Ys, Ps), qs && bs(as, qs), Wa
    }

    function ca(ss, Ms, qs) {
      return ss && qs ? Ms.length === Object.keys(qs).length && Ms.every((Ms => ss[Ms] === qs[Ms])) : ss === qs
    }
    var Sa = class {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ss, this.stackParser = Ms, this.modifiers = qs
      }
      buildFromUnknown(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = Ms && Ms.mechanism || {
            handled: !0,
            type: "generic"
          },
          Ps = this.buildCoercingContext(qs, Ms, 0).apply(ss),
          as = this.buildParsingContext(Ms),
          Ys = this.parseStacktrace(Ps, as);
        return {
          $exception_list: this.convertToExceptionList(Ys, qs),
          $exception_level: "error"
        }
      }
      modifyFrames(ss) {
        var Ms = this;
        return hq((function*() {
          for (const qs of ss) qs.stacktrace && qs.stacktrace.frames && Zq(qs.stacktrace.frames) && (qs.stacktrace.frames = yield Ms.applyModifiers(qs.stacktrace.frames));
          return ss
        }))()
      }
      coerceFallback(ss) {
        var Ms;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Ms = ss.syntheticException) || void 0 === Ms ? void 0 : Ms.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ss, Ms) {
        var qs;
        let Ps, as;
        if (null != ss.cause && (Ps = this.parseStacktrace(ss.cause, Ms)), "" != ss.stack && null != ss.stack) try {
          as = this.applyChunkIds(this.stackParser(ss.stack, ss.synthetic ? Ms.skipFirstLines : 0), Ms.chunkIdMap)
        } catch (ss) {}
        return Ga(Ga({}, ss), {}, {
          cause: Ps,
          stack: as,
          errors: null === (qs = ss.errors) || void 0 === qs ? void 0 : qs.map((ss => this.parseStacktrace(ss, Ms)))
        })
      }
      applyChunkIds(ss, Ms) {
        return ss.map((ss => (ss.filename && Ms && (ss.chunk_id = Ms[ss.filename]), ss)))
      }
      applyCoercers(ss, Ms) {
        for (const qs of this.coercers)
          if (qs.match(ss)) return qs.coerce(ss, Ms);
        return this.coerceFallback(Ms)
      }
      applyModifiers(ss) {
        var Ms = this;
        return hq((function*() {
          let qs = ss;
          for (const ss of Ms.modifiers) qs = yield ss(qs);
          return qs
        }))()
      }
      convertToExceptionList(ss, Ms) {
        const qs = [],
          Ps = (ss, as, Ys) => {
            var bs;
            const gs = qs.length,
              vs = void 0 === as ? Ga(Ga({
                type: "string" == typeof Ms.type && Ms.type.length > 0 ? Ms.type : "generic"
              }, "boolean" == typeof Ms.handled ? {
                handled: Ms.handled
              } : void 0 === Ms.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Ms.synthetic ? Ms.synthetic : ss.synthetic,
                exception_id: gs
              }) : {
                type: "chained",
                source: Ys,
                synthetic: ss.synthetic,
                exception_id: gs,
                parent_id: as
              },
              Fs = {
                type: ss.type,
                value: ss.value,
                mechanism: vs
              };
            ss.stack && (Fs.stacktrace = {
              type: "raw",
              frames: ss.stack
            }), qs.push(Fs), ss.cause && Ps(ss.cause, gs, "cause");
            for (const Ms of null !== (bs = ss.errors) && void 0 !== bs ? bs : []) Ps(Ms, gs, "member")
          };
        return Ps(ss), qs
      }
      buildParsingContext(ss) {
        var Ms;
        return {
          chunkIdMap: Ea(this.stackParser),
          skipFirstLines: null !== (Ms = ss.skipFirstLines) && void 0 !== Ms ? Ms : 1
        }
      }
      getAggregateErrors(ss) {
        try {
          if (lq(ss)) {
            let qs = Object.getPrototypeOf(ss);
            for (let Ps = 0; qs && 100 > Ps; Ps++) {
              var Ms;
              const Ps = null === (Ms = Object.getOwnPropertyDescriptor(qs, "constructor")) || void 0 === Ms ? void 0 : Ms.value;
              if ("function" == typeof Ps && "AggregateError" === Ps.name) {
                const Ms = ss.errors;
                return Zq(Ms) ? Ms : void 0
              }
              qs = Object.getPrototypeOf(qs)
            }
          }
        } catch (ss) {}
      }
      buildCoercingContext(ss, Ms) {
        var qs = this;
        let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          as = 0,
          Ys = 0,
          bs = !1;
        const gs = new Set,
          vs = [],
          Fs = {},
          zs = function(ss, Ms) {
            let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const zs = Xs(Ms, Ps),
              ds = zs.apply;
            if (zs.apply = Ms => {
                vs.push(ss);
                try {
                  return ds(Ms)
                } finally {
                  vs.pop()
                }
              }, Ps > 4 || Ps > 0 && -1 !== vs.indexOf(ss)) return qs.coerceFallback(zs);
            const os = "object" == typeof ss && null !== ss || "function" == typeof ss;
            if (0 === Ps && as >= 50 || os && gs.has(ss)) return;
            os && gs.add(ss), 0 === Ps && as++;
            const Bs = qs.getAggregateErrors(ss);
            let Os, is;
            bs || (bs = !!Bs);
            try {
              if (Os = qs.applyCoercers(ss, zs), !Os) throw Fs
            } catch (ss) {
              if (ss === Fs) return void(0 === Ps && as--);
              if (!bs) throw ss;
              Os = qs.coerceFallback(zs)
            }
            if (!Bs || as >= 50) return Os;
            try {
              is = Bs.length
            } catch (ss) {
              return Os
            }
            if (!Number.isInteger(is) || 0 > is || is > 4294967295) return Os;
            const Ds = [];
            for (let bs = 0; 50 > as && 1e3 > Ys && is > bs; bs++) {
              let Ps;
              Ys++;
              try {
                Ps = zs.next(Bs[bs])
              } catch (ss) {
                as++, Ps = qs.coerceFallback(Xs(Ms + 1))
              }
              Ps && Ds.push(Ps)
            }
            return Ga(Ga({}, Os), {}, {
              errors: Ds
            })
          },
          Xs = function(qs) {
            let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Ga(Ga({}, Ms), {}, {
              syntheticException: 0 == qs ? Ms.syntheticException : void 0,
              mechanism: 0 == qs ? ss : {},
              apply(ss) {
                const Ms = zs(ss, qs, Ps + 1);
                if (!Ms) throw Fs;
                return Ms
              },
              next: ss => zs(ss, qs + 1)
            })
          },
          ds = Xs(Ps);
        return Ga(Ga({}, ds), {}, {
          apply: ss => {
            var Ms;
            return null !== (Ms = zs(ss, Ps)) && void 0 !== Ms ? Ms : this.coerceFallback(ds)
          }
        })
      }
    };
    const pa = /^([a-z][a-z0-9.+-]+):/i,
      Ha = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Ka(ss) {
      if (!ss || "<anonymous>" === ss) return !1;
      const Ms = pa.exec(ss);
      return !Ms || Ha.includes(Ms[1].toLowerCase())
    }

    function na(ss, Ms, qs, Ps, as) {
      const Ys = {
        platform: ss,
        filename: Ms,
        function: "<anonymous>" === qs ? "?" : qs,
        in_app: Ka(Ms)
      };
      return Eq(Ps) || (Ys.lineno = Ps), Eq(as) || (Ys.colno = as), Ys
    }
    const Ia = (ss, Ms) => {
        const qs = -1 !== ss.indexOf("safari-extension"),
          Ps = -1 !== ss.indexOf("safari-web-extension");
        return qs || Ps ? [-1 !== ss.indexOf("@") ? ss.split("@")[0] : "?", qs ? `safari-extension:${Ms}` : `safari-web-extension:${Ms}`] : [ss, Ms]
      },
      ka = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      xa = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      La = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ta = (ss, Ms) => {
        const qs = ka.exec(ss);
        if (qs) {
          const [, ss, Ps, as] = qs;
          return na(Ms, ss, "?", +Ps, +as)
        }
        const Ps = xa.exec(ss);
        if (Ps) {
          if (Ps[2] && 0 === Ps[2].indexOf("eval")) {
            const ss = La.exec(Ps[2]);
            ss && (Ps[2] = ss[1], Ps[3] = ss[2], Ps[4] = ss[3])
          }
          const [ss, qs] = Ia(Ps[1] || "?", Ps[2]);
          return na(Ms, qs, ss, Ps[3] ? +Ps[3] : void 0, Ps[4] ? +Ps[4] : void 0)
        }
      },
      la = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Aa = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      fa = (ss, Ms) => {
        const qs = la.exec(ss);
        if (qs) {
          if (qs[3] && qs[3].indexOf(" > eval") > -1) {
            const ss = Aa.exec(qs[3]);
            ss && (qs[1] = qs[1] || "eval", qs[3] = ss[1], qs[4] = ss[2], qs[5] = "")
          }
          let ss = qs[3],
            Ps = qs[1] || "?";
          return [Ps, ss] = Ia(Ps, ss), na(Ms, ss, Ps, qs[4] ? +qs[4] : void 0, qs[5] ? +qs[5] : void 0)
        }
      },
      Ra = /\(error: (.*)\)/;

    function ya(ss, Ms) {
      return ss.filename === Ms.filename && ss.function === Ms.function && ss.module === Ms.module && ss.lineno === Ms.lineno && ss.colno === Ms.colno
    }

    function Ca(ss) {
      for (let Ms = 1; 10 >= Ms; Ms++) {
        const qs = ss.length - 2 * Ms;
        if (0 > qs) break;
        let Ps = !0;
        for (let as = 0; Ms > as; as++)
          if (!ya(ss[qs + as], ss[qs + Ms + as])) {
            Ps = !1;
            break
          } if (Ps) {
          for (let Ps = 0; Ms > Ps; Ps++) ss[qs + Ps] = ss[qs + Ms + Ps];
          return ss.length = qs + Ms, {
            start: qs,
            length: Ms
          }
        }
      }
    }

    function ea(ss, Ms) {
      const qs = Ms.start + Ms.length,
        Ps = Na(ss, Ms);
      Ps && ss.splice(qs + Ps === ss.length ? qs : Ms.start, Ps)
    }

    function ha(ss, Ms) {
      let qs = Ms.start;
      for (; qs > 0 && ya(ss[qs - 1], ss[qs - 1 + Ms.length]);) qs--;
      return Ms.start - qs
    }

    function Na(ss, Ms) {
      const qs = Ms.start + Ms.length;
      let Ps = qs;
      for (; ss.length > Ps && ya(ss[Ps], ss[Ps - Ms.length]);) Ps++;
      return Ps - qs
    }

    function ua(ss, Ms) {
      const qs = Ms[0];
      let Ps = ss.length - (qs ? ha(ss, qs) : 0);
      for (const as of Ms) Ps -= Na(ss, as);
      return Ps
    }

    function Va(ss, Ms, qs) {
      for (let Ps = 0; ss.length > Ps; Ps++) {
        const as = ss[(Ms + Ps) % ss.length],
          Ys = ss[(qs + Ps) % ss.length];
        if (as !== Ys) return Ys > as
      }
      return !1
    }
    var wa = class {
        match(ss) {
          return this.isDOMException(ss) || this.isDOMError(ss)
        }
        coerce(ss, Ms) {
          const qs = cq(ss.stack);
          return {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: qs ? ss.stack : void 0,
            cause: ss.cause ? Ms.next(ss.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ss) {
          return this.isDOMError(ss) ? "DOMError" : "DOMException"
        }
        getValue(ss) {
          const Ms = ss.name || (this.isDOMError(ss) ? "DOMError" : "DOMException");
          return ss.message ? `${Ms}: ${ss.message}` : Ms
        }
        isDOMException(ss) {
          return Tq(ss, "DOMException")
        }
        isDOMError(ss) {
          return Tq(ss, "DOMError")
        }
      },
      ra = class {
        match(ss) {
          return lq(ss)
        }
        coerce(ss, Ms) {
          var qs;
          const Ps = this.getStack(ss),
            as = void 0 === Ps ? null === (qs = Ms.syntheticException) || void 0 === qs ? void 0 : qs.stack : void 0,
            Ys = !!as;
          return {
            type: this.getType(ss),
            value: this.getMessage(ss, Ms),
            stack: null != Ps ? Ps : as,
            cause: ss.cause ? Ms.next(ss.cause) : void 0,
            synthetic: Ys
          }
        }
        getType(ss) {
          return ss.name || ss.constructor.name
        }
        getMessage(ss, Ms) {
          const qs = ss.message;
          return String(qs.error && "string" == typeof qs.error.message ? qs.error.message : qs)
        }
        getStack(ss) {
          try {
            const Ms = ss.stacktrace;
            if ("string" == typeof Ms && Ms.length > 0) return Ms;
            const qs = ss.stack;
            return "string" == typeof qs && qs.length > 0 ? qs : void 0
          } catch (ss) {
            return
          }
        }
      },
      ja = class {
        match(ss) {
          return !!Tq(ss, "ErrorEvent") && (null != ss.error || this._hasUsableMessage(ss))
        }
        coerce(ss, Ms) {
          var qs;
          if (null != ss.error) return Ms.apply(ss.error);
          const Ps = Ms.apply(ss.message);
          return Ga(Ga({}, Ps), {}, {
            stack: null !== (qs = this._buildLocationStack(ss)) && void 0 !== qs ? qs : Ps.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ss) {
          return cq(ss.message) && ss.message.length > 0
        }
        _buildLocationStack(ss) {
          var Ms, qs;
          const Ps = ss,
            as = null !== (Ms = Ps.lineno) && void 0 !== Ms ? Ms : 0,
            Ys = null !== (qs = Ps.colno) && void 0 !== qs ? qs : 0;
          if (cq(Ps.filename) && 0 !== Ps.filename.length && 0 !== as) return `Error\n    at ${Ps.filename}:${as}:${Ys}`
        }
      };
    const ma = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var sY = class {
      match(ss) {
        return "string" == typeof ss
      }
      coerce(ss, Ms) {
        var qs;
        const [Ps, as] = this.getInfos(ss);
        return {
          type: null != Ps ? Ps : "Error",
          value: null != as ? as : ss,
          stack: null === (qs = Ms.syntheticException) || void 0 === qs ? void 0 : qs.stack,
          synthetic: !0
        }
      }
      getInfos(ss) {
        let Ms = "Error",
          qs = ss;
        const Ps = ss.match(ma);
        return Ps && (Ms = Ps[1], qs = Ps[2]), [Ms, qs]
      }
    };
    const MY = ["fatal", "error", "warning", "log", "info", "debug"];

    function qY(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const qs = Object.keys(ss);
      if (qs.sort(), !qs.length) return "[object has no keys]";
      for (let Ps = qs.length; Ps > 0; Ps--) {
        const ss = qs.slice(0, Ps).join(", ");
        if (Ms >= ss.length) return Ps === qs.length ? ss : ss.length > Ms ? `${ss.slice(0,Ms)}...` : ss
      }
      return ""
    }
    var PY = class {
        match(ss) {
          return "object" == typeof ss && null !== ss
        }
        coerce(ss, Ms) {
          var qs, Ps;
          const as = this.getErrorPropertyFromObject(ss);
          return as ? Ms.apply(as) : {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: null !== (qs = this.getStack(ss)) && void 0 !== qs ? qs : null === (Ps = Ms.syntheticException) || void 0 === Ps ? void 0 : Ps.stack,
            level: this.isSeverityLevel(ss.level) ? ss.level : "error",
            synthetic: !0
          }
        }
        getType(ss) {
          if (Aq(ss)) return ss.constructor.name;
          const Ms = "name" in ss ? ss.name : void 0;
          return cq(Ms) && !Sq(Ms) ? Ms : "Error"
        }
        getValue(ss) {
          if ("name" in ss && "string" == typeof ss.name) {
            let Ms = `'${ss.name}' captured as exception`;
            return "message" in ss && "string" == typeof ss.message && (Ms += ` with message: '${ss.message}'`), Ms
          }
          if ("message" in ss && "string" == typeof ss.message) return ss.message;
          const Ms = this.getObjectClassName(ss);
          return `${Ms&&"Object"!==Ms?`'${Ms}'`:"Object"} captured as exception with keys: ${qY(ss)}`
        }
        isSeverityLevel(ss) {
          return cq(ss) && !Sq(ss) && MY.indexOf(ss) >= 0
        }
        getStack(ss) {
          try {
            return cq(ss.stacktrace) && ss.stacktrace.length > 0 ? ss.stacktrace : cq(ss.stack) && ss.stack.length > 0 ? ss.stack : void 0
          } catch (ss) {
            return
          }
        }
        getErrorPropertyFromObject(ss) {
          for (const Ms in ss)
            if ({}.hasOwnProperty.call(ss, Ms)) {
              const qs = ss[Ms];
              if (lq(qs)) return qs
            }
        }
        getObjectClassName(ss) {
          try {
            const Ms = Object.getPrototypeOf(ss);
            return Ms ? Ms.constructor.name : void 0
          } catch (ss) {
            return
          }
        }
      },
      aY = class {
        match(ss) {
          return Aq(ss)
        }
        coerce(ss, Ms) {
          var qs;
          const Ps = ss.constructor.name;
          return {
            type: Ps,
            value: `${Ps} captured as exception with keys: ${qY(ss)}`,
            stack: null === (qs = Ms.syntheticException) || void 0 === qs ? void 0 : qs.stack,
            synthetic: !0
          }
        }
      },
      YY = class {
        match(ss) {
          return Lq(ss)
        }
        coerce(ss, Ms) {
          var qs;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ss)}`,
            stack: null === (qs = Ms.syntheticException) || void 0 === qs ? void 0 : qs.stack,
            synthetic: !0
          }
        }
      },
      bY = class {
        match(ss) {
          return Tq(ss, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ss)
        }
        isCustomEventWrappingRejection(ss) {
          if (!Aq(ss)) return !1;
          try {
            const Ms = ss.detail;
            return null != Ms && "object" == typeof Ms && "reason" in Ms
          } catch (ss) {
            return !1
          }
        }
        coerce(ss, Ms) {
          var qs;
          const Ps = this.getUnhandledRejectionReason(ss);
          return Lq(Ps) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Ps)}`,
            stack: null === (qs = Ms.syntheticException) || void 0 === qs ? void 0 : qs.stack,
            synthetic: !0
          } : Ms.apply(Ps)
        }
        getUnhandledRejectionReason(ss) {
          try {
            if ("reason" in ss) return ss.reason;
            if ("detail" in ss && null != ss.detail && "object" == typeof ss.detail && "reason" in ss.detail) return ss.detail.reason
          } catch (ss) {}
          return ss
        }
      };
    const gY = "$message",
      vY = "$timestamp",
      FY = new Set([gY, vY]),
      zY = {
        enabled: !0,
        max_bytes: 32768
      };

    function XY(ss) {
      var Ms;
      return ss ? {
        enabled: null !== (Ms = ss.enabled) && void 0 !== Ms ? Ms : zY.enabled,
        max_bytes: oY(ss.max_bytes, zY.max_bytes)
      } : Ga({}, zY)
    }
    var dY = class {
      constructor(ss) {
        this._entries = [], this._totalBytes = 0, this._config = XY(ss)
      }
      setConfig(ss) {
        this._config = XY(ss), this._trimToMaxBytes()
      }
      add(ss) {
        const Ms = function(ss) {
          let Ms;
          try {
            Ms = iq(ss)
          } catch (ss) {
            return
          }
          try {
            const ss = JSON.parse(Ms);
            if (!Qq(ss)) return;
            const qs = ss,
              Ps = qs[gY],
              as = qs[vY];
            if (!cq(Ps) || 0 === Ps.trim().length) return;
            if (!cq(as) && !Kq(as)) return;
            return {
              step: qs,
              json: Ms
            }
          } catch (ss) {
            return
          }
        }(ss);
        if (!Ms) return;
        const qs = function(ss) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ss).length;
          const Ms = encodeURIComponent(ss);
          let qs = 0;
          for (let Ps = 0; Ms.length > Ps; Ps++) "%" === Ms[Ps] ? (qs += 1, Ps += 2) : qs += 1;
          return qs
        }(Ms.json);
        qs > this._config.max_bytes || (this._entries.push({
          step: Ms.step,
          bytes: qs
        }), this._totalBytes += qs, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((ss => ss.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const ss = this._entries.shift();
          ss && (this._totalBytes -= ss.bytes)
        }
      }
    };

    function oY(ss, Ms) {
      if (!Kq(ss) || 1 / 0 === ss || -1 / 0 === ss) return Ms;
      const qs = Math.floor(ss);
      return 0 > qs ? Ms : qs
    }
    const BY = ss => {
      if ("string" != typeof ss) return ss;
      try {
        return JSON.parse(ss)
      } catch (as) {
        return ss
      }
    };

    function OY(ss) {
      return "string" == typeof ss || ss
    }

    function JY(ss) {
      return "string" == typeof ss ? ss : void 0
    }
    const iY = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      DY = "NativeGzipValidationError",
      tY = ss => ss.length >= 2 && 31 === ss[0] && 139 === ss[1],
      GY = (ss, Ms) => ss === Xq.GZipJS || Ms === Xq.GZipJS || "gzip" === Ms,
      ZY = ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : "");
    let UY;
    const QY = ss => {
        throw Xa(DY, `Native gzip produced invalid output: ${ss}`)
      },
      WY = (EY = hq((function*(ss, Ms) {
        18 > ss.size && QY("too-short");
        const qs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
        tY(qs) && 8 === qs[2] || QY("invalid-header");
        const Ps = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
        Ps.getUint32(0, !0) !== (ss => {
          const Ms = (() => {
            if (UY) return UY;
            UY = [];
            for (let ss = 0; 256 > ss; ss++) {
              let Ms = ss;
              for (let ss = 0; 8 > ss; ss++) Ms = 1 & Ms ? 3988292384 ^ Ms >>> 1 : Ms >>> 1;
              UY[ss] = Ms >>> 0
            }
            return UY
          })();
          let qs = 4294967295;
          for (let Ps = 0; ss.length > Ps; Ps++) qs = Ms[255 & (qs ^ ss[Ps])] ^ qs >>> 8;
          return (4294967295 ^ qs) >>> 0
        })(Ms) && QY("invalid-crc");
        const as = Ms.length >>> 0;
        Ps.getUint32(4, !0) !== as && QY("invalid-size")
      })), function(ss, Ms) {
        return EY.apply(this, arguments)
      });
    var EY;

    function cY() {
      return cY = hq((function*(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Ms = (new TextEncoder).encode(ss),
            qs = new globalThis.CompressionStream("gzip"),
            as = qs.writable.getWriter(),
            Ys = as.write(Ms).then((() => as.close())).catch((Ps = hq((function*(ss) {
              try {
                yield as.abort(ss)
              } catch (ss) {}
              throw ss
            })), function(ss) {
              return Ps.apply(this, arguments)
            })),
            bs = new Response(qs.readable).blob(),
            [gs] = yield Promise.all([bs, Ys]);
          return yield WY(gs, Ms), gs
        } catch (ss) {
          if (null == qs ? void 0 : qs.rethrow) throw ss;
          return Ms && console.error("Failed to gzip compress data", ss), null
        }
        var Ps
      })), cY.apply(this, arguments)
    }

    function SY(ss, Ms) {
      if (null == ss) return {};
      var qs, Ps, as = function(ss, Ms) {
        if (null == ss) return {};
        var qs = {};
        for (var Ps in ss)
          if ({}.hasOwnProperty.call(ss, Ps)) {
            if (Ms.includes(Ps)) continue;
            qs[Ps] = ss[Ps]
          } return qs
      }(ss, Ms);
      if (Object.getOwnPropertySymbols) {
        var Ys = Object.getOwnPropertySymbols(ss);
        for (Ps = 0; Ys.length > Ps; Ps++) Ms.includes(qs = Ys[Ps]) || {}.propertyIsEnumerable.call(ss, qs) && (as[qs] = ss[qs])
      }
      return as
    }
    const pY = "[redacted]",
      HY = /^[A-Za-z0-9+/\n\r]+=*$/,
      KY = /^[A-Za-z0-9_-]+={0,2}$/,
      nY = /[-_]/,
      IY = /^data:[^,\s]*;base64,/i,
      kY = /^[A-Za-z0-9+/_-]+={0,2}$/,
      xY = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      LY = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      TY = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      lY = /[\s<>"]/,
      AY = new RegExp(TY.source, "i"),
      fY = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      RY = new RegExp(`^${fY.source}`, "i"),
      yY = new RegExp(fY.source, "gi"),
      CY = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      eY = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      hY = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      NY = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      uY = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      VY = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      wY = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      rY = /\b\d(?:[ ./-]?\d){12,}\b/g,
      jY = /\d+/g,
      mY = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      sb = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function Mb(ss) {
      return function(ss) {
        return LY.test(ss)
      }(ss) || CY.test(ss) || eY.test(ss)
    }

    function qb(ss) {
      return ss.split("&", 129).length > 128
    }

    function Pb(ss, Ms, qs) {
      return Mb(ss) || Ms.includes(";") && function(ss) {
        return ss.split(";").some((ss => Mb(ss.split("=", 1)[0])))
      }(Ms) ? pY : AY.test(Ms) ? qs ? Fb(Ms, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : pY : Ms
    }

    function ab(ss, Ms) {
      const qs = new URLSearchParams;
      let Ps = !1,
        as = !1;
      for (const [Ys, bs] of new URLSearchParams(ss)) {
        const ss = zb(Ys),
          gs = zb(bs);
        Ps || (Ps = ss !== Ys || gs !== bs);
        const vs = Pb(ss, gs, Ms);
        Ps || (Ps = vs !== gs), as = Mb(ss) || vs !== gs, qs.append(ss, vs)
      }
      return {
        changed: Ps,
        lastFieldSensitive: as,
        serialized: qs.toString()
      }
    }

    function Yb(ss, Ms) {
      if (!ss.includes("=")) return {
        value: bb(ss, Ms),
        lastFieldSensitive: !1
      };
      const qs = ab(ss, Ms);
      return {
        value: qs.changed ? qs.serialized : ss,
        lastFieldSensitive: qs.lastFieldSensitive
      }
    }

    function bb(ss, Ms) {
      return Ms ? Fb(ss, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : AY.test(ss) ? pY : ss
    }

    function gb(ss, Ms, qs) {
      return "#" === ss ? !Ms.fragment && (Ms.fragment = !0) : "?" === ss && (Ms.fragment ? "=" !== qs && !Ms.fragmentQuery && (Ms.fragmentQuery = !0) : !Ms.query && (Ms.query = !0))
    }

    function vb(ss, Ms) {
      var qs;
      if (ss.length > 8192 && RY.test(ss)) return pY;
      const {
        address: Ps,
        suffix: as
      } = Ms.stripPunctuation ? function(ss) {
        let Ms = ss.length;
        for (; Ms > 0 && ".,;:!?)]}'".includes(ss[Ms - 1]);) Ms--;
        return {
          address: ss.slice(0, Ms),
          suffix: ss.slice(Ms)
        }
      }(ss) : {
        address: ss,
        suffix: ""
      };
      let Ys;
      try {
        Ys = new URL(Ps)
      } catch (ss) {
        return pY + as
      }
      const bs = Ys.search.slice(1),
        gs = "" !== Ys.hash,
        vs = function(ss) {
          const Ms = ss.slice(1),
            qs = Ms.indexOf("?");
          return 0 > qs ? {
            head: Ms,
            tail: null
          } : {
            head: Ms.slice(0, qs),
            tail: Ms.slice(qs + 1)
          }
        }(Ys.hash);
      if (qb(bs) || qb(vs.head) || qb(null !== (qs = vs.tail) && void 0 !== qs ? qs : "")) return pY + as;
      let Fs = !1;
      (Ys.username || Ys.password) && (Ys.username = pY, Ys.password = "", Fs = !0);
      const zs = ab(bs, Ms.allowNestedUrls);
      zs.changed && (Ys.search = zs.serialized, Fs = !0);
      const Xs = Yb(vs.head, Ms.allowNestedUrls),
        ds = null === vs.tail ? null : (os = vs.tail, Xs.lastFieldSensitive ? {
          value: "" === os ? "" : pY,
          lastFieldSensitive: !0
        } : Yb(os, Ms.allowNestedUrls));
      var os;
      const Bs = null === ds ? Xs.value : `${Xs.value}?${ds.value}`;
      Bs !== Ys.hash.slice(1) && (Ys.hash = Bs, Fs = !0);
      const Os = gs ? null != ds ? ds : Xs : zs;
      return (Fs ? zb(Ys.toString()) : Ps) + (Os.lastFieldSensitive ? "" : as)
    }

    function Fb(ss, Ms) {
      return ss.replace(TY, (qs => function(ss, Ms) {
        const qs = function(ss) {
          if (!ss.includes("://")) return [];
          const Ms = [...ss.matchAll(yY)].map((ss => ss.index)),
            qs = [],
            Ps = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let as = 0,
            Ys = !1,
            bs = "";
          for (let gs = 0; ss.length > gs && Ms.length > as; gs++) {
            Ms[as] === gs && (gs > 0 && "=" !== bs && qs.push(gs), as++);
            const vs = ss[gs];
            gb(vs, Ps, bs) ? (bs = vs, Ys = !0) : Ys && "=&".includes(vs) && (bs = vs)
          }
          return qs
        }(ss);
        if (0 === qs.length) return vb(ss, Ms);
        let Ps = "",
          as = 0;
        for (const Ys of qs) Ps += vb(ss.slice(as, Ys), Ga(Ga({}, Ms), {}, {
          stripPunctuation: !1
        })), as = Ys;
        return Ps + vb(ss.slice(as), Ms)
      }(qs, Ga(Ga({}, Ms), {}, {
        stripPunctuation: Ms.stripPunctuation && qs.length !== ss.length
      }))))
    }

    function zb(ss) {
      return ss.replace(xY, pY)
    }

    function Xb(ss) {
      let Ms = 0,
        qs = !1;
      for (let Ps = ss.length - 1; Ps >= 0; Ps--) {
        let as = ss.charCodeAt(Ps) - 48;
        if (0 > as || as > 9) return !1;
        qs && (as *= 2, as > 9 && (as -= 9)), Ms += as, qs = !qs
      }
      return Ms % 10 == 0
    }

    function db(ss) {
      const Ms = [];
      for (let Ys = jY.exec(ss); null !== Ys; Ys = jY.exec(ss)) Ms.push({
        digits: Ys[0],
        start: Ys.index,
        end: Ys.index + Ys[0].length
      });
      let qs = "",
        Ps = 0,
        as = 0;
      for (; Ms.length > as;) {
        let Ys = "",
          bs = -1;
        for (let ss = as; Ms.length > ss && (Ys += Ms[ss].digits, 19 >= Ys.length); ss++) Ys.length >= 13 && Xb(Ys) && (bs = ss);
        0 > bs ? as++ : (qs += ss.slice(Ps, Ms[as].start) + pY, Ps = Ms[bs].end, as = bs + 1)
      }
      return qs + ss.slice(Ps)
    }
    const ob = {}.propertyIsEnumerable;

    function Bb(ss, Ms) {
      try {
        return ib(ss, Ms, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ss) {
        return []
      }
    }

    function Ob(ss, Ms, qs, Ps) {
      if (0 >= qs.remainingNodes) return {
        stringValue: Pa
      };
      if (qs.remainingNodes--, Iq(ss)) return {
        boolValue: ss
      };
      if ("bigint" == typeof ss) return function(ss, Ms) {
        const qs = ss.toString(),
          Ps = BigInt("9223372036854775808");
        return ss >= Ps || -Ps > ss ? (null == Ms || Ms.debug(`Attribute ${qs} is outside the int64 range; encoding it as a string`), {
          stringValue: qs
        }) : {
          intValue: qs
        }
      }(ss, Ms);
      if ("number" == typeof ss) {
        if (!Number.isFinite(ss)) return {
          stringValue: String(ss)
        };
        if (Number.isInteger(ss)) {
          if (Number.isSafeInteger(ss)) return {
            intValue: String(ss)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(ss)
          };
          const qs = BigInt(ss).toString();
          return ss >= 0x8000000000000000 || -0x8000000000000000 > ss ? (null == Ms || Ms.debug(`Attribute ${qs} is outside the int64 range; encoding it as a string`), {
            stringValue: qs
          }) : {
            intValue: qs
          }
        }
        return {
          doubleValue: ss
        }
      }
      if ("string" == typeof ss) return {
        stringValue: Ya(ss)
      };
      if ("function" == typeof ss) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ss) return {
        stringValue: String(ss)
      };
      if ("object" == typeof ss && null !== ss) {
        if (qs.ancestors.has(ss)) return {
          stringValue: "[Circular]"
        };
        if (Ps >= 20) return {
          stringValue: Pa
        };
        if (ss instanceof Date) {
          const Ms = ss.getTime(),
            qs = Number.isFinite(Ms) ? ss.toISOString() : String(ss);
          return {
            stringValue: "string" == typeof qs ? Ya(qs) : String(qs)
          }
        }
        qs.ancestors.add(ss);
        try {
          try {
            const as = ss.toJSON;
            if ("function" == typeof as) return Ob(as.call(ss), Ms, qs, Ps + 1)
          } catch (ss) {}
          return Zq(ss) ? {
            arrayValue: {
              values: Jb(ss, Ms, qs, Ps + 1)
            }
          } : {
            kvlistValue: {
              values: ib(ss, Ms, qs, Ps + 1)
            }
          }
        } finally {
          qs.ancestors.delete(ss)
        }
      }
      return {
        stringValue: Ya(String(ss))
      }
    }

    function Jb(ss, Ms, qs, Ps) {
      const as = [],
        Ys = Math.min(ss.length, 1e3);
      let bs = 0;
      for (; Ys > bs && qs.remainingNodes > 0; bs++) try {
        const Ys = bs in ss ? ss[bs] : void 0;
        if (Hq(Ys)) continue;
        as.push(Ob(Ys, Ms, qs, Ps))
      } catch (ss) {
        as.push({
          stringValue: aa
        })
      }
      return ss.length > bs && as.push({
        stringValue: Pa
      }), as
    }

    function ib(ss, Ms, qs, Ps) {
      const as = [];
      for (const Ys in ss)
        if (ob.call(ss, Ys)) {
          if (!Ys) {
            null == Ms || Ms.debug("Dropping an attribute with an empty key");
            continue
          }
          if (as.length >= 1e3 || 0 >= qs.remainingNodes) {
            null == Ms || Ms.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const bs = ss[Ys];
            if (pq(bs) || Eq(bs)) continue;
            as.push({
              key: Ya(Ys),
              value: Ob(bs, Ms, qs, Ps)
            })
          } catch (ss) {
            as.push({
              key: Ya(Ys),
              value: {
                stringValue: aa
              }
            })
          }
        } return as
    }

    function Db(ss, Ms, qs) {
      return Ga(Ga(Ga(Ga({}, ba({}, ss.resourceAttributes)), {}, {
        "service.name": ss.serviceName || "unknown_service"
      }, ss.environment && {
        "deployment.environment": ss.environment
      }), ss.serviceVersion && {
        "service.version": ss.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Ms,
        "telemetry.sdk.version": qs
      })
    }
    const tb = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Gb(ss, Ms) {
      const qs = ba({}, ss),
        Ps = {};
      for (const as of tb)({}).hasOwnProperty.call(qs, as) && (Ps[as] = qs[as], delete qs[as]);
      return [...Bb(qs, Ms), ...Bb(Ps, Ms)]
    }
    const Zb = {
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
      Ub = {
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
      Qb = Ub.info;

    function Wb(ss) {
      try {
        return Ya(String(ss))
      } catch (ss) {
        return aa
      }
    }

    function Eb(ss, Ms, qs, Ps) {
      const as = ss.level || "info",
        {
          text: Ys,
          number: bs
        } = Ub[as] || Qb,
        gs = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ss) + "000000"
        }(Kq(Ps) ? Ps : void 0),
        vs = {};
      Ms.distinctId && (vs.posthogDistinctId = Ms.distinctId), Ms.sessionId && (vs.sessionId = Ms.sessionId), Ms.windowId && (vs["window.id"] = Ms.windowId), Hq(Ms.sessionStartTimestamp) || (vs.sessionStartTimestamp = String(Ms.sessionStartTimestamp)), Hq(Ms.lastActivityTimestamp) || (vs.lastActivityTimestamp = String(Ms.lastActivityTimestamp)), Ms.currentUrl && (vs["url.full"] = Ms.currentUrl), Ms.screenName && (vs["screen.name"] = Ms.screenName), Ms.appState && (vs["app.state"] = Ms.appState), Ms.activeFeatureFlags && Ms.activeFeatureFlags.length > 0 && (vs.feature_flags = Ms.activeFeatureFlags);
      const Fs = Ga({}, vs),
        zs = ss.attributes;
      if (zs) {
        let ss = [];
        try {
          ss = Object.keys(zs)
        } catch (Ms) {
          ss = []
        }
        for (const qs of ss) {
          let ss;
          try {
            ss = zs[qs]
          } catch (Ms) {
            ss = aa
          }
          Object.defineProperty(Fs, qs, {
            value: ss,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Xs = {
        timeUnixNano: gs,
        observedTimeUnixNano: gs,
        severityNumber: bs,
        severityText: Ys,
        body: {
          stringValue: Wb(ss.body)
        },
        attributes: Bb(Fs, qs)
      };
      return ss.trace_id && (Xs.traceId = ss.trace_id), ss.span_id && (Xs.spanId = ss.span_id), Eq(ss.trace_flags) || (Xs.flags = ss.trace_flags), Xs
    }

    function cb(ss, Ms, qs) {
      return Db(ss, Ms, qs)
    }

    function Sb(ss, Ms, qs, Ps) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Gb(Ms)
          },
          scopeLogs: [{
            scope: {
              name: qs,
              version: Ps
            },
            logRecords: ss
          }]
        }]
      }
    }
    var pb = class {
      constructor(ss) {
        this._onFire = ss, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ss) {
        this.clear(), this._firesAt = Date.now() + ss, this._timer = Ba((() => {
          this._timer = void 0, this._onFire()
        }), ss)
      }
      armNoEarlierThan(ss) {
        this._timer && Date.now() + ss <= this._firesAt || this.arm(ss)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Hb() {
      return .75 + .5 * Math.random()
    }

    function Kb(ss, Ms, qs, Ps) {
      const as = Math.min(Math.max(0, Ms - 1), 6),
        Ys = ss * Math.pow(2, as);
      return Math.round((void 0 === Ps ? Ys : Math.min(Ys, Math.max(Ps, ss))) * qs)
    }
    var nb = class {
      constructor(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          bs = arguments.length > 6 ? arguments[6] : void 0;
        var gs;
        this._instance = ss, this._config = Ms, this._logger = qs, this._getContext = Ps, this._onReady = as, this._waitForStoragePersist = Ys, this._scopeName = bs, this._flushTimer = new pb((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new va, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Ms.maxBufferSize, this._maxQueueSize = Math.max(null !== (gs = Ms.maxQueueSize) && void 0 !== gs ? gs : Ms.maxBufferSize, Ms.maxBufferSize), this._flushIntervalMs = Ms.flushIntervalMs, this._maxBatchRecordsPerPost = Ms.maxBatchRecordsPerPost, this._rateCapWindowMs = Ms.rateCapWindowMs, this._maxLogsPerInterval = Ms.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(zq.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ss, Ms) {
        var qs;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ss ? void 0 : ss.body)) return;
        const Ps = this._runBeforeSend(ss);
        if (null === Ps) return;
        if (!Ps.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const as = {
          record: Eb(Ps, null !== (qs = null == Ms ? void 0 : Ms.context) && void 0 !== qs ? qs : this._getContext(), this._logger, null == Ms ? void 0 : Ms.occurredAtMs)
        };
        this._onReady((() => this._enqueue(as)))
      }
      _runBeforeSend(ss) {
        const Ms = this._config.beforeSend;
        if (!Ms) return ss;
        const qs = Zq(Ms) ? Ms : [Ms];
        let Ps = ss;
        for (const as of qs) try {
          const ss = as(Ps);
          if (!ss) return this._logger.info("Log was rejected in beforeSend function"), null;
          Ps = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for log:", ss), null
        }
        return Ps
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ss = Date.now(),
          Ms = ss - this._intervalWindowStart;
        return this._rateCapWindowMs > Ms && Ms >= 0 || (this._intervalWindowStart = ss, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ss = this;
        return hq((function*() {
          if (!ss._instance.isDisabled) return ss._flushPromise || (ss._flushPromise = ss._flushInner().finally((() => {
            ss._flushPromise = null
          }))), ss._flushPromise
        }))()
      }
      _flushInner() {
        var ss = this;
        return hq((function*() {
          var Ms;
          ss._flushTimer.clear();
          let qs = null !== (Ms = ss._instance.getPersistedProperty(zq.LogsQueue)) && void 0 !== Ms ? Ms : [];
          if (0 === qs.length) return;
          const Ps = qs.length;
          let as = 0;
          for (; qs.length > 0 && Ps > as;) {
            var Ys, bs;
            const Ms = ss._queueGeneration;
            ss._evictedSinceAdvance = 0;
            const Ps = Math.min(qs.length, ss._maxBatchRecordsPerPost),
              gs = qs.slice(0, Ps),
              vs = Sb(gs.map((ss => ss.record)), ss._buildResourceAttributes(), null !== (Ys = ss._scopeName) && void 0 !== Ys ? Ys : ss._instance.getLibraryId(), ss._instance.getLibraryVersion()),
              Fs = yield ss._instance._sendLogsBatch(vs);
            if (ss._queueGeneration !== Ms) return;
            if ("too-large" === Fs.kind && gs.length > 1) ss._maxBatchRecordsPerPost = Math.max(1, Math.floor(gs.length / 2)), ss._logger.warn(`Logs batch of size ${gs.length} was too large for the ingestion endpoint, reducing batch size to ${ss._maxBatchRecordsPerPost}`);
            else {
              if (ss._retryAfter.record(Fs), ss._flushTimer.pending && ss._flushTimer.arm(Math.max(ss._flushIntervalMs, ss._retryAfter.remainingMs())), "retry-later" === Fs.kind) throw Fs.error;
              if ("too-large" === Fs.kind ? ss._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Fs.kind && ss._config.maxBatchRecordsPerPost > ss._maxBatchRecordsPerPost && (ss._maxBatchRecordsPerPost = Math.min(ss._config.maxBatchRecordsPerPost, ss._maxBatchRecordsPerPost + 1)), yield ss._persistQueueAdvance(gs.length), qs = null !== (bs = ss._instance.getPersistedProperty(zq.LogsQueue)) && void 0 !== bs ? bs : [], as += gs.length, "fatal" === Fs.kind) throw Fs.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ss) {
        var Ms = this;
        return hq((function*() {
          var qs;
          const Ps = Math.max(0, ss - Ms._evictedSinceAdvance),
            as = null !== (qs = Ms._instance.getPersistedProperty(zq.LogsQueue)) && void 0 !== qs ? qs : [];
          Ms._instance.setPersistedProperty(zq.LogsQueue, as.slice(Ps)), yield Ms._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return cb(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ss) {
        var Ms;
        if (this._instance.optedOut) return;
        const qs = null !== (Ms = this._instance.getPersistedProperty(zq.LogsQueue)) && void 0 !== Ms ? Ms : [];
        this._maxQueueSize > qs.length || (qs.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), qs.push(ss), this._instance.setPersistedProperty(zq.LogsQueue, qs), this._maxBufferSize > qs.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Kb(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ss = this._instance.getPersistedProperty(zq.LogsQueue);
        return !!ss && ss.length > 0
      }
      shutdown(ss) {
        var Ms = this;
        return hq((function*() {
          Ms._flushTimer.clear();
          const qs = Ms.flush().catch((() => {}));
          void 0 !== ss ? yield Oa(qs, ss): yield qs
        }))()
      }
      flushWithTimeout(ss) {
        var Ms = this;
        return hq((function*() {
          const qs = Ms.flush();
          yield Oa(qs, ss, (() => {
            qs.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ss => {
          this._consecutiveFlushFailures++, this._flushJitter = Hb(), this._logger.error("PostHog logs flush failed:", ss)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Ib = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function kb(ss) {
      return String(ss) + "000000"
    }

    function xb(ss, Ms, qs, Ps) {
      let as = "";
      return Ps && (as = Object.keys(Ps).sort().map((ss => `${JSON.stringify(ss)}:${JSON.stringify(Ps[ss])}`)).join(",")), `${ss}\0${Ms}\0${null!=qs?qs:""}\0${as}`
    }
    var Lb = class {
      constructor(ss, Ms, qs) {
        this._instance = ss, this._config = Ms, this._logger = qs, this._series = new Map, this._flushTimer = new pb((() => this.flush().catch((ss => {
          this._logger.error("Metrics flush failed:", ss)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new va, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ss,
          type: "count",
          value: Ms,
          unit: null == qs ? void 0 : qs.unit,
          attributes: null == qs ? void 0 : qs.attributes
        })
      }
      gauge(ss, Ms, qs) {
        this._capture({
          name: ss,
          type: "gauge",
          value: Ms,
          unit: null == qs ? void 0 : qs.unit,
          attributes: null == qs ? void 0 : qs.attributes
        })
      }
      histogram(ss, Ms, qs) {
        this._capture({
          name: ss,
          type: "histogram",
          value: Ms,
          unit: null == qs ? void 0 : qs.unit,
          attributes: null == qs ? void 0 : qs.attributes
        })
      }
      flush() {
        var ss = this;
        const Ms = this._flushPromise,
          qs = function() {
            var qs = hq((function*() {
              Ms && (yield Ms.catch((() => {}))), yield ss._doFlush()
            }));
            return function() {
              return qs.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === qs && (this._flushPromise = null)
          }));
        return this._flushPromise = qs, qs
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const ss = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(ss)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(ss) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Ms = this._runBeforeSend(ss);
        if (null === Ms) return;
        if (!Ms.name || "string" != typeof Ms.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Ms.value || !Number.isFinite(Ms.value)) return void this._logger.warn(`Dropping metric '${Ms.name}': value must be a finite number`);
        if ("count" === Ms.type && 0 > Ms.value) return void this._logger.warn(`Dropping count '${Ms.name}': counters are monotonic, value must be >= 0`);
        let qs, Ps;
        try {
          qs = Ms.attributes ? Ga({}, Ms.attributes) : void 0, Ps = xb(Ms.type, Ms.name, Ms.unit, qs)
        } catch (ss) {
          return void this._logger.warn(`Dropping metric '${Ms.name}': attributes could not be serialized`, ss)
        }
        let as = this._series.get(Ps);
        if (!as) {
          if (!this._admitNewSeries()) return;
          as = {
            name: Ms.name,
            type: Ms.type,
            unit: Ms.unit,
            attributes: qs,
            windowStartMs: Date.now()
          }, this._series.set(Ps, as)
        }
        const Ys = this._typeByName.get(Ms.name);
        void 0 === Ys ? this._typeByName.set(Ms.name, Ms.type) : Ys === Ms.type || this._typeCollisionWarned.has(Ms.name) || (this._typeCollisionWarned.add(Ms.name), this._logger.warn(`Metric name '${Ms.name}' is already used as a ${Ys}; recording it as a ${Ms.type} too will blend both series in charts. Use a distinct name.`)), this._fold(as, Ms.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ss, Ms) {
        switch (ss.type) {
          case "count":
            var qs;
            ss.total = (null !== (qs = ss.total) && void 0 !== qs ? qs : 0) + Ms;
            break;
          case "gauge":
            ss.last = Ms;
            break;
          case "histogram": {
            ss.hist || (ss.hist = {
              count: 0,
              sum: 0,
              min: Ms,
              max: Ms,
              bucketCounts: new Array(Ib.length + 1).fill(0)
            });
            const qs = ss.hist;
            qs.count += 1, qs.sum += Ms, qs.min = Math.min(qs.min, Ms), qs.max = Math.max(qs.max, Ms), qs.bucketCounts[function(ss, Ms) {
              for (let qs = 0; Ms.length > qs; qs++)
                if (Ms[qs] >= ss) return qs;
              return Ms.length
            }(Ms, Ib)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ss) {
        const Ms = this._config.beforeSend;
        if (!Ms) return ss;
        const qs = Zq(Ms) ? Ms : [Ms];
        let Ps = ss;
        for (const as of qs) try {
          const ss = as(Ps);
          if (!ss) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Ps = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for metric:", ss), null
        }
        return Ps
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Kb(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ss = this;
        return hq((function*() {
          if (ss._flushTimer.clear(), 0 === ss._series.size) return;
          const Ms = ss._series;
          ss._series = new Map, ss._seriesCapWarned = !1, ss._typeByName = new Map, ss._typeCollisionWarned = new Set;
          const qs = ss._generation,
            Ps = yield ss._instance._sendMetricsBatch(ss._buildPayload(Ms));
          if (qs === ss._generation) switch (ss._retryAfter.record(Ps), "retry-later" === Ps.kind ? (ss._consecutiveFlushFailures++, ss._flushJitter = Hb()) : (ss._consecutiveFlushFailures = 0, ss._flushJitter = 1), ss._flushTimer.pending && ss._flushTimer.arm(ss._nextFlushDelay()), Ps.kind) {
            case "ok":
              return;
            case "retry-later":
              return ss._mergeWindowBack(Ms), void ss._flushTimer.armNoEarlierThan(ss._nextFlushDelay());
            case "too-large":
              return void ss._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ss._logger.error("Failed to send metrics batch:", Ps.error)
          }
        }))()
      }
      _buildPayload(ss) {
        return Ms = this._buildMetrics(ss), qs = function(ss, Ms, qs) {
          return Db(ss, Ms, qs)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Ps = this._instance.getLibraryId(), as = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Gb(qs)
            },
            scopeMetrics: [{
              scope: {
                name: Ps,
                version: as
              },
              metrics: Ms
            }]
          }]
        };
        var Ms, qs, Ps, as
      }
      _buildMetrics(ss) {
        const Ms = kb(Date.now()),
          qs = new Map;
        for (const bs of ss.values()) {
          var Ps;
          const ss = xb(bs.type, bs.name, bs.unit, void 0);
          let gs = qs.get(ss);
          gs || (gs = Ga({
            name: bs.name
          }, bs.unit && {
            unit: bs.unit
          }), "count" === bs.type ? gs.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === bs.type ? gs.gauge = {
            dataPoints: []
          } : gs.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, qs.set(ss, gs));
          const vs = Bb(null !== (Ps = bs.attributes) && void 0 !== Ps ? Ps : {}, this._logger),
            Fs = kb(bs.windowStartMs);
          if ("count" === bs.type) {
            var as;
            const ss = {
              attributes: vs,
              startTimeUnixNano: Fs,
              timeUnixNano: Ms,
              asDouble: null !== (as = bs.total) && void 0 !== as ? as : 0
            };
            gs.sum.dataPoints.push(ss)
          } else if ("gauge" === bs.type) {
            var Ys;
            const ss = {
              attributes: vs,
              timeUnixNano: Ms,
              asDouble: null !== (Ys = bs.last) && void 0 !== Ys ? Ys : 0
            };
            gs.gauge.dataPoints.push(ss)
          } else bs.hist && gs.histogram.dataPoints.push({
            attributes: vs,
            startTimeUnixNano: Fs,
            timeUnixNano: Ms,
            count: bs.hist.count,
            sum: bs.hist.sum,
            min: bs.hist.min,
            max: bs.hist.max,
            bucketCounts: bs.hist.bucketCounts,
            explicitBounds: Ib
          })
        }
        return Array.from(qs.values())
      }
      _mergeWindowBack(ss) {
        for (const [Ps, as] of ss) {
          const ss = this._series.get(Ps);
          if (ss) switch (ss.windowStartMs = Math.min(ss.windowStartMs, as.windowStartMs), ss.type) {
            case "count":
              var Ms, qs;
              ss.total = (null !== (Ms = ss.total) && void 0 !== Ms ? Ms : 0) + (null !== (qs = as.total) && void 0 !== qs ? qs : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (as.hist)
                if (ss.hist) {
                  ss.hist.count += as.hist.count, ss.hist.sum += as.hist.sum, ss.hist.min = Math.min(ss.hist.min, as.hist.min), ss.hist.max = Math.max(ss.hist.max, as.hist.max);
                  for (let Ms = 0; ss.hist.bucketCounts.length > Ms; Ms++) ss.hist.bucketCounts[Ms] += as.hist.bucketCounts[Ms]
                } else ss.hist = as.hist
          } else this._admitNewSeries() && this._series.set(Ps, as)
        }
      }
    };
    const Tb = function(ss) {
        let {
          debugEnabled: Ms
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = {
          _log(qs) {
            let Ps;
            try {
              Ps = typeof window > "u" ? void 0 : window
            } catch (ss) {
              return
            }
            for (var Ys = arguments.length, bs = new Array(Ys > 1 ? Ys - 1 : 0), gs = 1; gs < Ys; gs++) bs[gs - 1] = arguments[gs];
            Ps && (as.DEBUG || Ps.POSTHOG_DEBUG || Ms) && !Eq(Ps.console) && Ps.console && ("__rrweb_original__" in Ps.console[qs] ? Ps.console[qs].__rrweb_original__ : Ps.console[qs])(ss, ...bs)
          },
          debug() {
            for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
            qs._log("debug", ...Ms)
          },
          info() {
            for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
            qs._log("log", ...Ms)
          },
          warn() {
            for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
            qs._log("warn", ...Ms)
          },
          error() {
            for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
            qs._log("error", ...Ms)
          },
          critical() {
            for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
            console.error(ss, ...qs)
          },
          uninitializedWarning(ss) {
            qs.error(`You must initialize PostHog before calling ${ss}`)
          },
          createLogger: (Ms, qs) => Tb(`${ss} ${Ms}`, qs)
        };
        return qs
      },
      lb = Tb("[PostHog.js]"),
      Ab = lb.createLogger;

    function fb(ss, Ms) {
      Zq(ss) && ss.forEach(Ms)
    }

    function Rb(ss, Ms) {
      if (!Hq(ss))
        if (Zq(ss)) ss.forEach(Ms);
        else if ((ss => ss instanceof FormData)(ss)) ss.forEach(((ss, qs) => Ms(ss, qs)));
      else
        for (const qs in ss) tq.call(ss, qs) && Ms(ss[qs], qs)
    }
    const yb = function(ss) {
      for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
      for (const as of qs)
        for (const Ms in as) void 0 !== as[Ms] && (ss[Ms] = as[Ms]);
      return ss
    };

    function Cb(ss) {
      const Ms = Object.keys(ss);
      let qs = Ms.length;
      const Ps = new Array(qs);
      for (; qs--;) Ps[qs] = [Ms[qs], ss[Ms[qs]]];
      return Ps
    }
    const eb = function(ss) {
        return function() {
          try {
            for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
            return ss.apply(this, qs)
          } catch (ss) {
            lb.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), lb.critical(ss)
          }
        }
      },
      hb = function(ss) {
        const Ms = {};
        return Rb(ss, (function(ss, qs) {
          (cq(ss) && ss.length > 0 || Kq(ss)) && (Ms[qs] = ss)
        })), Ms
      };

    function Nb(ss) {
      const Ms = Ga({}, ss);
      for (const qs of ["name", "message", "stack", "cause", "errors"]) try {
        qs in ss && (Ms[qs] = ss[qs])
      } catch (ss) {}
      return Ms
    }
    const ub = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Vb(ss) {
      const Ms = null == ss ? void 0 : ss.hostname;
      if (!cq(Ms)) return !1;
      const qs = Ms.split(".").slice(-2).join(".");
      for (const Ps of ub)
        if (qs === Ps) return !1;
      return !0
    }

    function wb(ss, Ms, qs, Ps) {
      const {
        capture: as = !1,
        passive: Ys = !0
      } = null != Ps ? Ps : {};
      null == ss || ss.addEventListener(Ms, qs, {
        capture: as,
        passive: Ys
      })
    }

    function rb(ss) {
      return "ph_toolbar_internal" === ss.name
    }
    const jb = ss => {
      if (Mq) {
        try {
          const Ms = ss + "=",
            qs = Mq.cookie.split(";").filter((ss => ss.length));
          for (let ss = 0; qs.length > ss; ss++) {
            let Ps = qs[ss];
            for (;
              " " == Ps.charAt(0);) Ps = Ps.substring(1, Ps.length);
            if (0 === Ps.indexOf(Ms)) return decodeURIComponent(Ps.substring(Ms.length, Ps.length))
          }
        } catch (ss) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ss) {
      return 0 > ss ? Math.ceil(ss) : Math.floor(ss)
    }), Number.isInteger || (Number.isInteger = function(ss) {
      return Kq(ss) && isFinite(ss) && Math.floor(ss) === ss
    });
    var mb = class ss {
        constructor(ss) {
          if (this.bytes = ss, 16 !== ss.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Ms, qs, Ps, as) {
          if (!Number.isInteger(Ms) || !Number.isInteger(qs) || !Number.isInteger(Ps) || !Number.isInteger(as) || 0 > Ms || 0 > qs || 0 > Ps || 0 > as || Ms > 0xffffffffffff || qs > 4095 || Ps > 1073741823 || as > 4294967295) throw new RangeError("invalid field value");
          const Ys = new Uint8Array(16);
          return Ys[0] = Ms / Math.pow(2, 40), Ys[1] = Ms / Math.pow(2, 32), Ys[2] = Ms / Math.pow(2, 24), Ys[3] = Ms / Math.pow(2, 16), Ys[4] = Ms / 256, Ys[5] = Ms, Ys[6] = 112 | qs >>> 8, Ys[7] = qs, Ys[8] = 128 | Ps >>> 24, Ys[9] = Ps >>> 16, Ys[10] = Ps >>> 8, Ys[11] = Ps, Ys[12] = as >>> 24, Ys[13] = as >>> 16, Ys[14] = as >>> 8, Ys[15] = as, new ss(Ys)
        }
        toString() {
          let ss = "";
          for (let Ms = 0; this.bytes.length > Ms; Ms++) ss = ss + (this.bytes[Ms] >>> 4).toString(16) + (15 & this.bytes[Ms]).toString(16), 3 !== Ms && 5 !== Ms && 7 !== Ms && 9 !== Ms || (ss += "-");
          if (36 !== ss.length) throw new Error("Invalid UUIDv7 was generated");
          return ss
        }
        clone() {
          return new ss(this.bytes.slice(0))
        }
        equals(ss) {
          return 0 === this.compareTo(ss)
        }
        compareTo(ss) {
          for (let Ms = 0; 16 > Ms; Ms++) {
            const qs = this.bytes[Ms] - ss.bytes[Ms];
            if (0 !== qs) return Math.sign(qs)
          }
          return 0
        }
      },
      sg = class {
        generate() {
          const ss = this.generateOrAbort();
          if (!Eq(ss)) return ss;
          {
            this._timestamp = 0;
            const ss = this.generateOrAbort();
            if (Eq(ss)) throw new Error("Could not generate UUID after timestamp reset");
            return ss
          }
        }
        generateOrAbort() {
          const ss = (() => {
            const ss = Date.now();
            return Kq(ss) && isFinite(ss) ? Math.min(Math.max(Math.floor(ss), 0), 0xffffffffffff) : 0
          })();
          if (ss > this._timestamp) this._timestamp = ss, this._resetCounter();
          else {
            if (this._timestamp >= ss + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return mb.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new qg
        }
      };
    let Mg = ss => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Ms = 0; ss.length > Ms; Ms++) ss[Ms] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ss
    };
    jM && !Eq(jM.crypto) && crypto.getRandomValues && (Mg = ss => crypto.getRandomValues(ss));
    var qg = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Mg(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Pg;
    const ag = () => Yg().toString(),
      Yg = () => (Pg || (Pg = new sg)).generate();
    let bg = "";
    const gg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let vg = null;
    const Fg = {
      _is_supported() {
        if (!pq(vg)) return vg;
        if (vg = !1, Mq) try {
          const ss = `__ph_cookie_support_${ag()}`;
          Fg._set(ss, "xyz"), vg = '"xyz"' === jb(ss), Fg._remove(ss)
        } catch (Ps) {
          vg = !1
        }
        return vg
      },
      _error(ss) {
        lb.error("cookieStore error: " + ss)
      },
      _get: jb,
      _parse(ss) {
        let Ms;
        try {
          Ms = JSON.parse(Fg._get(ss)) || {}
        } catch (ss) {}
        return Ms
      },
      _set(ss, Ms, qs, Ps, as) {
        if (!Mq) return !1;
        try {
          let Ys = "",
            bs = "";
          const gs = function(ss, Ms) {
            if (Ms) {
              let Ms = function(ss) {
                let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mq;
                if (bg) return bg;
                if (!Ms) return "";
                if (["localhost", "127.0.0.1"].includes(ss)) return "";
                const qs = ss.split(".");
                let Ps = Math.min(qs.length, 8);
                const as = "dmn_chk_" + ag();
                for (; !bg && Ps--;) {
                  const ss = qs.slice(Ps).join("."),
                    Ys = as + "=1;domain=." + ss + ";path=/";
                  Ms.cookie = Ys + ";max-age=3", Ms.cookie.includes(as) && (Ms.cookie = Ys + ";max-age=0", bg = ss)
                }
                return bg
              }(ss);
              if (!Ms) {
                const qs = (ss => {
                  const Ms = ss.match(gg);
                  return Ms ? Ms[0] : ""
                })(ss);
                qs !== Ms && lb.info("Warning: cookie subdomain discovery mismatch", qs, Ms), Ms = qs
              }
              return Ms ? "; domain=." + Ms : ""
            }
            return ""
          }(Mq.location.hostname, Ps);
          if (qs) {
            const ss = new Date;
            ss.setTime(ss.getTime() + 864e5 * qs), Ys = "; expires=" + ss.toUTCString()
          }
          as && (bs = "; secure");
          const vs = ss + "=" + encodeURIComponent(JSON.stringify(Ms)) + Ys + "; SameSite=Lax; path=/" + gs + bs;
          return vs.length > 3686.4 && lb.warn("cookieStore warning: large cookie, len=" + vs.length), Mq.cookie = vs, !0
        } catch (ss) {
          return !1
        }
      },
      _remove(ss, Ms) {
        if ((null == Mq ? void 0 : Mq.cookie) && (!Ms || !pq(jb(ss)))) try {
          Fg._set(ss, "", -1, Ms)
        } catch (ss) {
          return
        }
      }
    };
    let zg = null;
    const Xg = {
        _is_supported() {
          if (!pq(zg)) return zg;
          let ss = !0;
          if (Eq(jM)) ss = !1;
          else try {
            const Ms = "__mplssupport__";
            Xg._set(Ms, "xyz"), '"xyz"' !== Xg._get(Ms) && (ss = !1), Xg._remove(Ms)
          } catch (as) {
            ss = !1
          }
          return ss || lb.error("localStorage unsupported; falling back to cookie store"), zg = ss, ss
        },
        _error(ss) {
          lb.error("localStorage error: " + ss)
        },
        _get(ss) {
          try {
            return null == jM ? void 0 : jM.localStorage.getItem(ss)
          } catch (ss) {
            Xg._error(ss)
          }
          return null
        },
        _parse(ss) {
          try {
            return JSON.parse(Xg._get(ss)) || {}
          } catch (ss) {}
          return null
        },
        _set(ss, Ms) {
          try {
            return null == jM || jM.localStorage.setItem(ss, JSON.stringify(Ms)), !0
          } catch (ss) {
            Xg._error(ss)
          }
          return !1
        },
        _remove(ss) {
          try {
            null == jM || jM.localStorage.removeItem(ss)
          } catch (ss) {
            Xg._error(ss)
          }
        }
      },
      dg = [Os, gs, os, vs, ts, Xs, zs, Fs, is],
      og = [Es, Ws, sM, MM, cM, EM, Ks, GM],
      Bg = ss => ss + "_cpm",
      Og = ["__proto__", "constructor", "prototype"],
      Jg = ss => {
        if (!Qq(ss)) return {};
        const Ms = {};
        return Object.keys(ss).forEach((qs => {
          -1 === Og.indexOf(qs) && (Ms[qs] = ss[qs])
        })), Ms
      },
      ig = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const qs = {};
        return [...og, ...Ms].forEach((Ms => {
          const Ps = ss[Ms];
          Eq(Ps) || pq(Ps) || "" === Ps || (qs[Ms] = Ps)
        })), qs
      },
      Dg = ss => {
        let Ms = 5381,
          qs = 2166136261;
        for (let Ps = 0; ss.length > Ps; Ps++) {
          const as = ss.charCodeAt(Ps);
          Ms = 33 * Ms ^ as, qs = Math.imul(qs ^ as, 16777619)
        }
        return ss.length.toString(36) + "." + (Ms >>> 0).toString(36) + "." + (qs >>> 0).toString(36)
      },
      tg = (ss, Ms) => ({
        p: Ms,
        f: Dg(JSON.stringify(ss))
      }),
      Gg = (ss, Ms) => {
        if (!Ms) return {
          properties: [],
          isValid: !1
        };
        try {
          const qs = Fg._parse(Bg(ss)),
            Ps = (null == qs ? void 0 : qs.f) === Dg(Ms) && Zq(qs.p);
          return {
            properties: Ps ? qs.p : [],
            isValid: Ps
          }
        } catch (ss) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Zg = (ss, Ms) => Ms + "|" + (Fg._get(Bg(ss)) || ""),
      Ug = {},
      Qg = {
        _is_supported: () => !0,
        _error(ss) {
          lb.error("memoryStorage error: " + ss)
        },
        _get: ss => ss in Ug ? Ug[ss] : null,
        _parse: ss => ss in Ug ? Ug[ss] : null,
        _set: (ss, Ms) => (Ug[ss] = Ms, !0),
        _remove(ss) {
          delete Ug[ss]
        }
      };
    let Wg = null;
    const Eg = {
      _is_supported() {
        if (!pq(Wg)) return Wg;
        if (Wg = !0, Eq(jM)) Wg = !1;
        else try {
          const ss = "__support__";
          Eg._set(ss, "xyz"), '"xyz"' !== Eg._get(ss) && (Wg = !1), Eg._remove(ss)
        } catch (Ps) {
          Wg = !1
        }
        return Wg
      },
      _error(ss) {
        lb.error("sessionStorage error: ", ss)
      },
      _get(ss) {
        try {
          return null == jM ? void 0 : jM.sessionStorage.getItem(ss)
        } catch (ss) {
          Eg._error(ss)
        }
        return null
      },
      _parse(ss) {
        try {
          return JSON.parse(Eg._get(ss)) || null
        } catch (ss) {}
        return null
      },
      _set(ss, Ms) {
        try {
          return null == jM || jM.sessionStorage.setItem(ss, JSON.stringify(Ms)), !0
        } catch (ss) {
          Eg._error(ss)
        }
        return !1
      },
      _remove(ss) {
        try {
          null == jM || jM.sessionStorage.removeItem(ss)
        } catch (ss) {
          Eg._error(ss)
        }
      }
    };
    var cg = class {
      constructor(ss) {
        this._instance = ss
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
      optInOut(ss) {
        this.HO._set(this._storageKey, ss ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.HO._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ss,
          opt_out_capturing_cookie_prefix: Ms,
          consent_persistence_name: qs
        } = this._instance.config;
        return qs || (Ms ? Ms + ss : "__ph_opt_in_out_" + ss)
      }
      get _storedConsent() {
        const ss = this.HO._get(this._storageKey);
        return yq(ss) ? 1 : Bq(Cq, ss) ? 0 : -1
      }
      get HO() {
        const ss = this._config.opt_out_capturing_persistence_type,
          Ms = "localStorage" === ss ? Xg : Fg,
          qs = Ms._is_supported() ? Ms : Qg;
        if (!this._persistentStore || this._persistentStore !== qs) {
          this._persistentStore = qs;
          const Ms = "localStorage" === ss ? Fg : Xg;
          Ms._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(yq(Ms._get(this._storageKey))), Ms._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == sq ? void 0 : sq.doNotTrack, null == sq ? void 0 : sq.msDoNotTrack, Fq.doNotTrack, null == sq ? void 0 : sq.globalPrivacyControl].some((ss => yq(ss)))
      }
    };

    function Sg(ss, Ms) {
      var qs;
      const Ps = null == ss || null === (qs = ss.config) || void 0 === qs ? void 0 : qs.get_current_url;
      if (!Uq(Ps)) return Ms;
      try {
        const ss = Ps(Ms);
        return cq(ss) && ss ? ss : Ms
      } catch (ss) {
        return lb.error("Error in get_current_url, falling back to window.location.href", ss), Ms
      }
    }

    function pg(ss) {
      var Ms;
      return ss instanceof Element && ("__POSTHOG_TOOLBAR__" === ss.id || !!(null === (Ms = ss.closest) || void 0 === Ms ? void 0 : Ms.call(ss, ".toolbar-global-fade-container")))
    }

    function Hg(ss) {
      return !!ss && 1 === ss.nodeType
    }

    function Kg(ss, Ms) {
      return !!ss && !!ss.tagName && ss.tagName.toLowerCase() === Ms.toLowerCase()
    }

    function ng(ss) {
      return !!ss && 3 === ss.nodeType
    }

    function Ig(ss) {
      return !!ss && 11 === ss.nodeType && Hg(ss.host)
    }

    function kg(ss) {
      return ss ? Oq(ss).split(/\s+/) : []
    }

    function xg(ss, Ms) {
      const qs = function(ss) {
        var Ms;
        const qs = null == jM || null === (Ms = jM.location) || void 0 === Ms ? void 0 : Ms.href;
        return Eq(qs) ? void 0 : Sg(ss, qs)
      }(Ms);
      return !!(qs && ss && ss.some((ss => qs.match(ss))))
    }

    function Lg(ss) {
      let Ms = "";
      switch (typeof ss.className) {
        case "string":
          Ms = ss.className;
          break;
        case "object":
          Ms = (ss.className && "baseVal" in ss.className ? ss.className.baseVal : null) || ss.getAttribute("class") || "";
          break;
        default:
          Ms = ""
      }
      return kg(Ms)
    }

    function Tg(ss) {
      return Hq(ss) ? null : Oq(ss).split(/(\s+)/).filter((ss => Bv(ss))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function lg(ss) {
      let Ms = "";
      return Yv(ss) && !bv(ss) && ss.childNodes && ss.childNodes.length && Rb(ss.childNodes, (function(ss) {
        var qs;
        ng(ss) && ss.textContent && (Ms += null !== (qs = Tg(ss.textContent)) && void 0 !== qs ? qs : "")
      })), Oq(Ms)
    }

    function Ag(ss) {
      var Ms;
      return Eq(ss.target) ? ss.srcElement || null : (null === (Ms = ss.target) || void 0 === Ms ? void 0 : Ms.shadowRoot) ? ss.composedPath()[0] || null : ss.target || null
    }
    const fg = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Rg(ss, Ms) {
      const qs = ss.matches || ss.matchesSelector || ss.msMatchesSelector || ss.mozMatchesSelector || ss.webkitMatchesSelector || ss.oMatchesSelector;
      try {
        return !!qs && qs.call(ss, Ms)
      } catch (ss) {
        return !1
      }
    }

    function yg(ss, Ms) {
      if (Eq(Ms)) return !0;
      for (const qs of ss)
        if (Ms.some((ss => Rg(qs, ss)))) return !0;
      return !1
    }

    function Cg(ss) {
      const Ms = ss.parentNode;
      return !(!Ms || !Hg(Ms)) && Ms
    }
    const eg = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      hg = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Ng = [...hg, "+", "-", "\u2212", "\u2013"],
      ug = Ng.length + 10,
      Vg = ["button", "a", "input", "select", "textarea", "label"],
      wg = ["button", "link", "tab", "menuitem", "option"],
      rg = (ss, Ms) => /[a-z0-9]/i.test(Ms) ? Bq(Ng, Ms) ? new RegExp(`\\b${Ms}\\b`).test(ss) : ss.includes(Ms) : ss === Ms,
      jg = ss => Bq(Vg, ss.tagName.toLowerCase()) || Bq(wg, (ss.getAttribute("role") || "").toLowerCase());

    function mg(ss) {
      let Ms = "",
        qs = "";
      const Ps = ss => {
        Hg(ss) && Yv(ss) && !bv(ss) && (Ms += ` ${lg(ss)}`, qs = qs || ss.getAttribute("aria-label") || "", Rb(ss.childNodes, Ps))
      };
      Ps(ss), Ms = Oq(Ms.replace(/\s+/g, " "));
      const as = (Bv(Ms) ? Ms : "").toLowerCase(),
        Ys = ss.getAttribute("aria-label") || (as ? "" : qs);
      return {
        safeText: as,
        ariaLabel: Oq(Ys).toLowerCase()
      }
    }
    const sv = [".ph-no-rageclick", ".ph-no-capture"],
      Mv = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function qv(ss, Ms) {
      if (!jM || Pv(ss)) return !1;
      let qs, Ps, as;
      var Ys, bs;
      if (Iq(Ms) ? (qs = !!Ms && sv, Ps = void 0, as = !1) : (qs = null !== (Ys = null == Ms ? void 0 : Ms.css_selector_ignorelist) && void 0 !== Ys ? Ys : sv, Ps = null == Ms ? void 0 : Ms.content_ignorelist, as = null !== (bs = null == Ms ? void 0 : Ms.ignore_text_selection) && void 0 !== bs && bs), !1 === qs) return !1;
      if (as && function(ss) {
          return !(!ss || !Hg(ss)) && (!!Kg(ss, "textarea") || (Kg(ss, "input") ? Bq(Mv, (ss.getAttribute("type") || "").toLowerCase()) : function(ss) {
            var Ms;
            if (ss.isContentEditable) return !0;
            const qs = null === (Ms = ss.getAttribute) || void 0 === Ms ? void 0 : Ms.call(ss, "contenteditable");
            return "true" === qs || "" === qs
          }(ss)))
        }(ss)) return !1;
      const {
        targetElementList: gs
      } = av(ss, !1);
      return !(Ps && function(ss, Ms) {
        let qs, {
          safeText: Ps,
          ariaLabel: as
        } = Ms;
        if (!0 === ss) qs = hg;
        else {
          if (!Zq(ss)) return !1;
          if (ss.length > ug) return lb.error(`[PostHog] content_ignorelist array cannot exceed ${ug} items. Use css_selector_ignorelist for more complex matching.`), !1;
          qs = ss.map((ss => ss.toLowerCase()))
        }
        return qs.some((ss => rg(Ps, ss) || rg(as, ss)))
      }(Ps, function(ss, Ms) {
        for (const qs of Ms)
          if (jg(qs)) return mg(qs);
        for (const qs of Ms) {
          try {
            if ("pointer" !== (null == jM ? void 0 : jM.getComputedStyle(qs).getPropertyValue("cursor"))) break
          } catch (ss) {
            break
          }
          const Ms = mg(qs);
          if (Ms.safeText || Ms.ariaLabel) return Ms
        }
        return mg(ss)
      }(ss, gs)) || yg(gs, qs))
    }
    const Pv = ss => !ss || Kg(ss, "html") || !Hg(ss),
      av = (ss, Ms) => {
        if (!jM || Pv(ss)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let qs = !1;
        const Ps = [ss];
        let as = ss;
        for (; as.parentNode && !Kg(as, "body");) {
          if (Ig(as.parentNode)) {
            Ps.push(as.parentNode.host), as = as.parentNode.host;
            continue
          }
          const Ys = Cg(as);
          if (!Ys) break;
          if (Ms || fg.indexOf(Ys.tagName.toLowerCase()) > -1) qs = !0;
          else try {
            const ss = jM.getComputedStyle(Ys);
            ss && "pointer" === ss.getPropertyValue("cursor") && (qs = !0)
          } catch (ss) {}
          Ps.push(Ys), as = Ys
        }
        return {
          parentIsUsefulElement: qs,
          targetElementList: Ps
        }
      };

    function Yv(ss) {
      const Ms = new Set;
      let qs = 0;
      for (let Ys = ss; Ys.parentNode && !Kg(Ys, "body"); Ys = Ys.parentNode) {
        if (qs++ >= 1e3 || Ms.has(Ys)) return !1;
        Ms.add(Ys);
        const ss = Lg(Ys);
        if (Bq(ss, "ph-sensitive") || Bq(ss, "ph-no-capture")) return !1
      }
      if (Bq(Lg(ss), "ph-include")) return !0;
      const Ps = ss.type || "";
      if (cq(Ps)) switch (Ps.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const as = ss.name || ss.id || "";
      return !cq(as) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(as.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function bv(ss) {
      return !!(Kg(ss, "input") && !["button", "checkbox", "submit", "reset"].includes(ss.type) || Kg(ss, "select") || Kg(ss, "textarea") || "true" === ss.getAttribute("contenteditable"))
    }
    const gv = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      vv = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Fv = [16, 15, 14, 13],
      zv = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Xv = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      dv = /[0-9A-Za-z_]/;

    function ov(ss) {
      let Ms = 0,
        qs = !1;
      for (let Ps = ss.length - 1; Ps >= 0; Ps--) {
        let as = ss.charCodeAt(Ps) - 48;
        qs && (as *= 2, as > 9 && (as -= 9)), Ms += as, qs = !qs
      }
      return Ms % 10 == 0
    }

    function Bv(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Hq(ss)) return !1;
      if (cq(ss)) {
        if (ss = Oq(ss), Ms ? gv.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
            let Ms;
            for (vv.lastIndex = 0; Ms = vv.exec(ss);) {
              const ss = Ms[2];
              if (!ss) continue;
              const qs = ss.replace(/[- ]/g, "");
              for (let Ms = 0; qs.length > Ms; Ms++)
                for (const ss of Fv) {
                  const Ps = Ms + ss;
                  if (qs.length >= Ps) {
                    const ss = qs.slice(Ms, Ps);
                    if (gv.test(ss) && ov(ss)) return !0
                  }
                }
            }
            return !1
          }(ss)) return !1;
        if (Ms ? zv.test(ss) : function(ss) {
            let Ms;
            for (Xv.lastIndex = 0; Ms = Xv.exec(ss);) {
              const ss = Ms[1],
                qs = Ms[3];
              if (!(ss && qs && dv.test(ss) && dv.test(qs))) return !0
            }
            return !1
          }(ss)) return !1
      }
      return !0
    }

    function Ov(ss) {
      let Ms = lg(ss);
      return Ms = `${Ms} ${Jv(ss)}`.trim(), Bv(Ms) ? Ms : ""
    }

    function Jv(ss) {
      let Ms = "";
      return ss && ss.childNodes && ss.childNodes.length && Rb(ss.childNodes, (function(ss) {
        var qs;
        if (ss && "span" === (null === (qs = ss.tagName) || void 0 === qs ? void 0 : qs.toLowerCase())) try {
          const qs = lg(ss);
          Ms = `${Ms} ${qs}`.trim(), ss.childNodes && ss.childNodes.length && (Ms = `${Ms} ${Jv(ss)}`.trim())
        } catch (ss) {
          lb.error("[AutoCapture]", ss)
        }
      })), Ms
    }

    function iv(ss) {
      return ss.replace(/"|\\"/g, '\\"')
    }

    function Dv(ss) {
      const Ms = ss.attr__class;
      if (Ms) return Zq(Ms) ? Ms : kg(Ms)
    }
    const tv = Ab("[Dead Clicks]"),
      Gv = () => !0,
      Zv = ss => {
        var Ms;
        const qs = !!(null === (Ms = ss.instance.persistence) || void 0 === Ms ? void 0 : Ms.get_property(Rs)),
          Ps = ss.instance.config.capture_dead_clicks;
        return Iq(Ps) ? Ps : !!Qq(Ps) || qs
      };
    var Uv = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ss, Ms, qs) {
        this.instance = ss, this.isEnabled = Ms, this.onCapture = qs, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ss) {
        if (!ss.ok) return;
        const Ms = ss.config;
        "captureDeadClicks" in Ms && (this.instance.persistence && this.instance.persistence.register({
          [Rs]: Ms.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ss) {
        var Ms, qs, Ps;
        (null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms ? void 0 : Ms.initDeadClicksAutocapture) ? ss(): null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (Ps = qs.loadExternalDependency) || void 0 === Ps || Ps.call(qs, this.instance, "dead-clicks-autocapture", (Ms => {
          Ms ? tv.error("failed to load script", Ms) : ss()
        }))
      }
      _start() {
        var ss;
        if (Mq) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ss = Fq.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.initDeadClicksAutocapture)) {
            const ss = Qq(this.instance.config.capture_dead_clicks) ? Ga({}, this.instance.config.capture_dead_clicks) : {};
            ss.__onCapture = this.onCapture, this.onCapture && (ss.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Fq.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ss), this._lazyLoadedDeadClicksAutocapture.start(Mq), tv.info("starting...")
          }
        } else tv.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, tv.info("stopping..."))
      }
    };
    const Qv = Ab("[SegmentIntegration]");

    function Wv(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Ps = ss.config.segment;
      if (!Ps) return Ms();
      const {
        analytics: as,
        filterProperties: Ys
      } = (ss => Uq(ss.register))(bs = Ps) ? {
        analytics: bs
      } : bs;
      var bs;
      ! function(ss, Ms, qs, Ps) {
        const as = Ms => {
            const as = () => Ms.anonymousId() || ag();
            ss.config.get_device_id = as, Ps && Ms.id() && (ss.register({
              distinct_id: Ms.id(),
              $device_id: as()
            }), ss.persistence.set_property(GM, eM)), qs(Ps ? void 0 : Ms.anonymousId() || void 0)
          },
          Ys = Ms.user();
        "then" in Ys && Uq(Ys.then) ? Ys.then(as) : as(Ys)
      }(ss, as, (qs => {
        as.register(function(ss, Ms) {
          let {
            filterProperties: qs
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Qv.warn("This browser does not have Promise support, and can not use the segment integration");
          const Ps = (Ps, as) => {
            if (!as) return Ps;
            const Ys = !!Ms && Ps.event.anonymousId === Ms && !Ps.event.userId;
            Ys || Ps.event.userId || Ps.event.anonymousId === ss.get_distinct_id() || (Qv.info("No userId set, resetting PostHog"), ss.reset()), Ys || (Ms = void 0), Ps.event.userId && Ps.event.userId !== ss.get_distinct_id() && (Qv.info("UserId set, identifying with PostHog"), ss.identify(Ps.event.userId));
            let bs = ss.calculateEventProperties(as, Ps.event.properties);
            if (!Hq(qs)) {
              const ss = Ps.event.properties || {},
                Ms = {};
              for (const qs of Object.keys(bs)) tq.call(ss, qs) || (Ms[qs] = bs[qs]);
              const as = ((ss, Ms) => {
                const qs = Zq(ss) ? ss : [ss];
                let Ps = Ga({}, Ms);
                for (const as of qs) try {
                  if (Ps = as(Ps), Hq(Ps)) return null
                } catch (ss) {
                  return Qv.error("Error in Segment filterProperties:", ss), null
                }
                return Ps
              })(qs, Ms);
              if (Hq(as)) return Ps;
              bs = as
            }
            return Ps.event.properties = Object.assign({}, bs, Ps.event.properties), Ps
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ss => Ps(ss, ss.event.event),
            page: ss => Ps(ss, uM),
            identify: ss => Ps(ss, wM),
            screen: ss => Ps(ss, "$screen")
          }
        }(ss, qs, {
          filterProperties: Ys
        })).then((() => {
          Ms()
        }), (ss => {
          Qv.error("Failed to register the Segment integration", ss), Ms()
        }))
      }), qs)
    }
    const Ev = "posthog-js";

    function cv(ss) {
      let {
        organization: Ms,
        projectId: qs,
        prefix: Ps,
        severityAllowList: as = ["error"],
        sendExceptionsToPostHog: Ys = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return bs => {
        var gs, vs, Fs, zs, Xs;
        if ("*" !== as && !as.includes(bs.level) || !ss.__loaded) return bs;
        bs.tags || (bs.tags = {});
        const ds = ss.requestRouter.endpointFor("ui", `/project/${ss.config.token}/person/${ss.get_distinct_id()}`);
        bs.tags["PostHog Person URL"] = ds, ss.sessionRecordingStarted() && (bs.tags["PostHog Recording URL"] = ss.get_session_replay_url({
          withTimestamp: !0
        }));
        const os = (null === (gs = bs.exception) || void 0 === gs ? void 0 : gs.values) || [],
          Bs = os.map((ss => Ga(Ga({}, ss), {}, {
            stacktrace: ss.stacktrace ? Ga(Ga({}, ss.stacktrace), {}, {
              type: "raw",
              frames: (ss.stacktrace.frames || []).map((ss => Ga(Ga({}, ss), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Os = {
            $exception_message: (null === (vs = os[0]) || void 0 === vs ? void 0 : vs.value) || bs.message,
            $exception_type: null === (Fs = os[0]) || void 0 === Fs ? void 0 : Fs.type,
            $exception_level: bs.level,
            $exception_list: Bs,
            $sentry_event_id: bs.event_id,
            $sentry_exception: bs.exception,
            $sentry_exception_message: (null === (zs = os[0]) || void 0 === zs ? void 0 : zs.value) || bs.message,
            $sentry_exception_type: null === (Xs = os[0]) || void 0 === Xs ? void 0 : Xs.type,
            $sentry_tags: bs.tags
          };
        var is;
        return Ms && qs && (Os.$sentry_url = (Ps || "https://sentry.io/organizations/") + Ms + "/issues/?project=" + qs + "&query=" + bs.event_id), Ys && (null === (is = ss.exceptions) || void 0 === is || is.sendExceptionEvent(Os)), bs
      }
    }
    var Sv = class {
        constructor(ss, Ms, qs, Ps, as, Ys) {
          this.name = Ev, this.setupOnce = function(bs) {
            bs(cv(ss, {
              organization: Ms,
              projectId: qs,
              prefix: Ps,
              severityAllowList: as,
              sendExceptionsToPostHog: null == Ys || Ys
            }))
          }
        }
      },
      pv = class {
        constructor(ss) {
          this._onSessionIdChange = (ss, Ms, qs) => {
            qs && (qs.noSessionId || qs.activityTimeout || qs.sessionPastMaximumLength || qs.crossTabAdoption) && (lb.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ss,
              changeReason: qs
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = ss, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var ss;
          this._unsubscribeSessionId = null === (ss = this._instance.sessionManager) || void 0 === ss ? void 0 : ss.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var ss;
          null === (ss = this._unsubscribeSessionId) || void 0 === ss || ss.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(ss, Ms) {
          var qs;
          const Ps = this._previousPageViewProperties(ss, Ms);
          return this._currentPageview = {
            pathname: null !== (qs = null == jM ? void 0 : jM.location.pathname) && void 0 !== qs ? qs : "",
            pageViewId: Ms,
            timestamp: ss
          }, this._instance.scrollManager.resetContext(), Ps
        }
        doPageLeave(ss) {
          var Ms;
          return this._previousPageViewProperties(ss, null === (Ms = this._currentPageview) || void 0 === Ms ? void 0 : Ms.pageViewId)
        }
        doEvent() {
          var ss;
          return {
            $pageview_id: null === (ss = this._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
          }
        }
        _previousPageViewProperties(ss, Ms) {
          const qs = this._currentPageview;
          if (!qs) return {
            $pageview_id: Ms
          };
          let Ps = {
            $pageview_id: Ms,
            $prev_pageview_id: qs.pageViewId
          };
          const as = this._instance.scrollManager.getContext();
          if (as && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ss,
              lastScrollY: Ms,
              maxScrollY: qs,
              maxContentHeight: Ys,
              lastContentY: bs,
              maxContentY: gs
            } = as;
            if (!(Eq(ss) || Eq(Ms) || Eq(qs) || Eq(Ys) || Eq(bs) || Eq(gs))) {
              ss = Math.ceil(ss), Ms = Math.ceil(Ms), qs = Math.ceil(qs), Ys = Math.ceil(Ys), bs = Math.ceil(bs), gs = Math.ceil(gs);
              const as = ss > 1 ? wq(Ms / ss, 0, 1, lb) : 1,
                vs = ss > 1 ? wq(qs / ss, 0, 1, lb) : 1,
                Fs = Ys > 1 ? wq(bs / Ys, 0, 1, lb) : 1,
                zs = Ys > 1 ? wq(gs / Ys, 0, 1, lb) : 1;
              Ps = yb(Ps, {
                $prev_pageview_last_scroll: Ms,
                $prev_pageview_last_scroll_percentage: as,
                $prev_pageview_max_scroll: qs,
                $prev_pageview_max_scroll_percentage: vs,
                $prev_pageview_last_content: bs,
                $prev_pageview_last_content_percentage: Fs,
                $prev_pageview_max_content: gs,
                $prev_pageview_max_content_percentage: zs
              })
            }
          }
          return qs.pathname && (Ps.$prev_pageview_pathname = qs.pathname), qs.timestamp && (Ps.$prev_pageview_duration = (ss.getTime() - qs.timestamp.getTime()) / 1e3), Ps
        }
      };
    const Hv = ["flags", "surveys"],
      Kv = {
        [Qs]: {
          exposure: "hidden"
        },
        [Ss]: {
          exposure: "hidden"
        },
        [ps]: {
          exposure: "hidden"
        },
        [ks]: {
          exposure: "hidden"
        },
        [Ks]: {
          exposure: "hidden"
        },
        [Is]: {
          exposure: "hidden"
        },
        [xs]: {
          exposure: "event"
        },
        [Ls]: {
          exposure: "hidden"
        },
        [Cs]: {
          exposure: "hidden"
        },
        [Ts]: {
          exposure: "event"
        },
        [ls]: {
          exposure: "hidden"
        },
        [As]: {
          exposure: "event"
        },
        [fs]: {
          exposure: "event"
        },
        [Rs]: {
          exposure: "event"
        },
        [ys]: {
          exposure: "hidden"
        },
        [es]: {
          exposure: "event"
        },
        [hs]: {
          exposure: "hidden"
        },
        [Ns]: {
          exposure: "hidden"
        },
        [sM]: {
          exposure: "hidden"
        },
        [MM]: {
          exposure: "event"
        },
        [us]: {
          exposure: "event",
          shouldSkipFromEventProperties: ss => pq(ss)
        },
        [qM]: {
          exposure: "event"
        },
        [PM]: {
          exposure: "event"
        },
        [aM]: {
          exposure: "event"
        },
        [YM]: {
          exposure: "event"
        },
        [bM]: {
          exposure: "hidden"
        },
        [os]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [gs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [bs]: {
          exposure: "hidden"
        },
        [vs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ts]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Xs]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ds]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Gs]: {
          exposure: "hidden"
        },
        [Zs]: {
          exposure: "hidden"
        },
        [Os]: {
          exposure: "hidden"
        },
        [Bs]: {
          exposure: "hidden"
        },
        [vM]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [FM]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [zM]: {
          exposure: "event"
        },
        [XM]: {
          exposure: "hidden"
        },
        [dM]: {
          exposure: "hidden"
        },
        [oM]: {
          exposure: "hidden"
        },
        [BM]: {
          exposure: "hidden"
        },
        [OM]: {
          exposure: "hidden"
        },
        [JM]: {
          exposure: "event"
        },
        [iM]: {
          exposure: "event"
        },
        [DM]: {
          exposure: "event"
        },
        [tM]: {
          exposure: "event"
        },
        [is]: {
          exposure: "hidden"
        },
        [Ds]: {
          exposure: "hidden"
        },
        [gM]: {
          exposure: "event"
        },
        [Fs]: {
          exposure: "hidden"
        },
        [zs]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [GM]: {
          exposure: "hidden"
        },
        [ZM]: {
          exposure: "hidden"
        },
        [UM]: {
          exposure: "hidden"
        },
        [QM]: {
          exposure: "hidden"
        },
        [WM]: {
          exposure: "hidden"
        },
        [EM]: {
          exposure: "hidden"
        },
        [cM]: {
          exposure: "hidden"
        },
        [Vs]: {
          exposure: "event"
        },
        [ws]: {
          exposure: "event"
        },
        [rs]: {
          exposure: "event"
        },
        [ms]: {
          exposure: "event"
        },
        [HM]: {
          exposure: "event"
        },
        [KM]: {
          exposure: "event"
        },
        [nM]: {
          exposure: "hidden"
        },
        [IM]: {
          exposure: "hidden"
        },
        [kM]: {
          exposure: "hidden"
        },
        [xM]: {
          exposure: "hidden"
        },
        [LM]: {
          exposure: "hidden"
        },
        [TM]: {
          exposure: "hidden"
        },
        [lM]: {
          exposure: "hidden"
        },
        [AM]: {
          exposure: "hidden"
        },
        [fM]: {
          exposure: "hidden"
        },
        [RM]: {
          exposure: "event"
        }
      },
      nv = [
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
      Iv = ss => {
        const Ms = Kv[ss];
        if (Ms) return Ms;
        for (const [qs, Ps] of nv)
          if (0 === ss.indexOf(qs)) return Ps
      };

    function kv() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Ps) {
        return
      }
    }
    const xv = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Ps) {
          return !1
        }
      },
      Lv = (ss, Ms) => ss >= Ms && xv(),
      Tv = (ss, Ms, qs, Ps) => {
        if (0 === ss) {
          if (xv()) {
            const ss = Ms + 1;
            return ss === qs && Ps(), ss
          }
          return Ms
        }
        return 0
      },
      lv = (ss, Ms) => {
        try {
          let qs;
          return JSON.stringify(ss, ((ss, Ms) => {
            var Ps;
            return lq(Ms) ? (null !== (Ps = qs) && void 0 !== Ps || (qs = new WeakMap), qs.has(Ms) || qs.set(Ms, Nb(Ms)), qs.get(Ms)) : "bigint" == typeof Ms ? Ms.toString() : Ms
          }), Ms)
        } catch (Ms) {
          return iq(ss)
        }
      },
      Av = ss => {
        const Ms = null == Mq ? void 0 : Mq.createElement("a");
        return Eq(Ms) ? null : (Ms.href = ss, Ms)
      },
      fv = function(ss, Ms) {
        const qs = ((ss.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Ps;
        for (let as = 0; qs.length > as; as++) {
          const ss = qs[as].split("=");
          if (ss[0] === Ms) {
            Ps = ss;
            break
          }
        }
        if (!Zq(Ps) || 2 > Ps.length) return "";
        {
          let ss = Ps[1];
          try {
            ss = decodeURIComponent(ss)
          } catch (Ms) {
            lb.error("Skipping decoding for malformed query param: " + ss)
          }
          return ss.replace(/\+/g, " ")
        }
      },
      Rv = function(ss, Ms, qs) {
        if (!ss || !Ms || !Ms.length) return ss;
        const Ps = ss.split("#"),
          as = Ps[1],
          Ys = (Ps[0] || "").split("?"),
          bs = Ys[1],
          gs = Ys[0],
          vs = (bs || "").split("&"),
          Fs = [];
        for (let Xs = 0; vs.length > Xs; Xs++) {
          const ss = vs[Xs].split("=");
          Zq(ss) && (Ms.includes(ss[0]) ? Fs.push(ss[0] + "=" + qs) : Fs.push(vs[Xs]))
        }
        let zs = gs;
        return null != bs && (zs += "?" + Fs.join("&")), null != as && (zs += "#" + as), zs
      },
      yv = function(ss, Ms) {
        const qs = ss.match(new RegExp(Ms + "=([^&]*)"));
        return qs ? qs[1] : null
      },
      Cv = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      ev = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Cv],
      hv = "<masked>",
      Nv = ["li_fat_id"];

    function uv(ss, Ms, qs) {
      if (!Mq) return {};
      const Ps = Ms ? [...Cv, ...qs || []] : [],
        as = Vv(Rv(Mq.URL, Ps, hv), ss),
        Ys = function() {
          const ss = {};
          return Rb(Nv, (function(Ms) {
            const qs = jb(Ms);
            ss[Ms] = qs || null
          })), ss
        }();
      return yb(Ys, as)
    }

    function Vv(ss, Ms) {
      const qs = ev.concat(Ms || []),
        Ps = {};
      return Rb(qs, (function(Ms) {
        const qs = fv(ss, Ms);
        Ps[Ms] = qs || null
      })), Ps
    }

    function wv(ss) {
      const Ms = function(ss) {
          return ss ? 0 === ss.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ss.search("https?://(.*)bing.com") ? "bing" : 0 === ss.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ss.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ss),
        qs = "yahoo" != Ms ? "q" : "p",
        Ps = {};
      if (!pq(Ms)) {
        Ps.$search_engine = Ms;
        const ss = Mq ? fv(Mq.referrer, qs) : "";
        ss.length && (Ps.ph_keyword = ss)
      }
      return Ps
    }

    function rv() {
      return navigator.language || navigator.userLanguage
    }

    function jv() {
      const ss = rv();
      return "string" == typeof ss ? ss.split("-")[0] : void 0
    }
    const mv = "$direct";

    function sF() {
      return (null == Mq ? void 0 : Mq.referrer) || mv
    }

    function MF(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ps = ss ? [...Cv, ...Ms || []] : [],
        as = qs ? da(null == qq ? void 0 : qq.href) : null == qq ? void 0 : qq.href,
        Ys = null == as ? void 0 : as.substring(0, 1e3);
      return {
        r: sF().substring(0, 1e3),
        u: Ys ? Rv(Ys, Ps, hv) : void 0
      }
    }

    function qF(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var qs;
      const {
        r: Ps,
        u: as
      } = ss, Ys = Ms ? da(as) : as, bs = {
        $referrer: Ps,
        $referring_domain: null == Ps ? void 0 : Ps == mv ? mv : null === (qs = Av(Ps)) || void 0 === qs ? void 0 : qs.host
      };
      if (Ys) {
        bs.$current_url = Ys;
        const ss = Av(Ys);
        bs.$host = null == ss ? void 0 : ss.host, bs.$pathname = null == ss ? void 0 : ss.pathname;
        const Ms = Vv(Ys);
        yb(bs, Ms)
      }
      if (Ps) {
        const ss = wv(Ps);
        yb(bs, ss)
      }
      return bs
    }

    function PF() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Ps) {
        return
      }
    }
    const aF = {
        flags: zs,
        surveys: FM
      },
      YF = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      bF = ss => `${ss}_cookie_identity_change_pending`,
      gF = ss => {
        let Ms = "",
          qs = 0;
        for (const Ps of ss) {
          const ss = encodeURIComponent(JSON.stringify(Ps).slice(1, -1)).length;
          if (qs + ss > 1e3) break;
          Ms += Ps, qs += ss
        }
        return Ms
      },
      vF = "main",
      FF = [os, gs, vs, ts, Xs, zs, ds, Os],
      zF = ss => -1 !== FF.indexOf(ss),
      XF = [Ks, Is],
      dF = ss => -1 !== XF.indexOf(ss),
      oF = (ss, Ms) => {
        try {
          return JSON.stringify(ss) === JSON.stringify(Ms)
        } catch (Ys) {
          return ss === Ms
        }
      },
      BF = ss => {
        if (!ss) return {};
        const Ms = JSON.parse(ss);
        return Qq(Ms) ? Ms : {}
      },
      OF = (ss, Ms) => {
        Rb(ss, ((qs, Ps) => {
          const as = Iv(Ps);
          as && "event" !== as.exposure || {}.hasOwnProperty.call(Ms, Ps) || delete ss[Ps]
        }))
      };
    var JF = class {
      constructor(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ss.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ss, this._ownsSplitStorage = qs, this.props = {}, this._campaign_params_url = void 0, this._name = (ss => {
            let Ms = "";
            return ss.token && (Ms = ss.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ss.persistence_name ? "ph_" + ss.persistence_name : "ph_" + Ms + "_posthog"
          })(ss), this._disabled = ss.disable_persistence || !!Ms, this.HO = this._buildStorage(ss), this._splitStorage = this._resolveSplitStorage(ss), this.load(Ps), this._markLoadedCrossTabFeatureFlagChangesPending(), ss.debug && lb.info("Persistence loaded", ss.persistence, Ga({}, this.props)), this.update_config(ss, ss, Ms), this.save(), jM) {
          const ss = () => this.flush();
          wb(jM, "beforeunload", ss, {
            capture: !1
          }), wb(jM, "pagehide", ss, {
            capture: !1
          }), this._onStorage = ss => {
            if (this._splitStorageEligible && (!ss.storageArea || ss.storageArea === (null == jM ? void 0 : jM.localStorage)) && ss.key)
              if (ss.key !== this._name) {
                if (this._splitStorage) {
                  const Ms = Hv.find((Ms => ss.key === this._groupEntryName(Ms)));
                  Ms && this._syncCrossTabFeatureFlagProperties(ss.key, Ms)
                }
              } else this._syncCrossTabFeatureFlagProperties(ss.key, vF)
          }, wb(jM, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ss) {
        Object.entries(ss).forEach((ss => {
          let [Ms, qs] = ss;
          const Ps = this._pendingCrossTabFeatureFlagChanges.get(Ms);
          if (!zF(Ms) || !0 === Ps) return;
          if (!0 === qs) return void this._setCrossTabFeatureFlagChangesPending(Ms, !0);
          const as = new Set(Ps || []);
          qs.forEach((ss => as.add(ss))), as.size && this._setCrossTabFeatureFlagChangesPending(Ms, as)
        }))
      }
      onCrossTabFeatureFlagChange(ss) {
        return this._crossTabFeatureFlagHandlers.add(ss), () => this._crossTabFeatureFlagHandlers.delete(ss)
      }
      destroy() {
        this._onStorage && jM && (jM.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ss, Ms) {
        let qs, Ps, as = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Ps = Xg._get(ss), pq(Ps)) {
            const ss = this._slotWriteState(Ms);
            return ss.storageValue = null, Ms !== vF && (ss.persisted = !1), !1
          }
          qs = BF(Ps)
        } catch (ss) {
          return !1
        }
        const Ys = Ms === vF ? qs : Xg._parse(this._name);
        if (Ys && this._hasCrossTabFeatureFlagIdentityMismatch(Ys)) return !1;
        const bs = this._mergeCrossTabFeatureFlagProperties(qs, Ms, as);
        return Ms === vF && this._splitStorage && !oF(this._partitionProps().main, qs) || this._rememberCrossTabStorageFingerprint(qs, Ms, !0, Ps), bs
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ss) {
        const Ms = this.props[Ws],
          qs = ss[Ws];
        return !Eq(Ms) && !Eq(qs) && Ms !== qs
      }
      _rememberCrossTabStorageFingerprint(ss, Ms, qs, Ps) {
        const as = this._slotWriteState(Ms);
        as.storageValue = Ps, Ms !== vF && (as.persisted = qs);
        try {
          as.fingerprint = this._entryFingerprint(ss, Ms)
        } catch (ss) {
          as.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ss, Ms, qs) {
        let Ps = !1;
        return FF.forEach((qs => {
          var as;
          const Ys = null === (as = Iv(qs)) || void 0 === as ? void 0 : as.storageGroup;
          if (Ms === vF && this._splitStorage && Ys || Ms !== vF && Ys !== Ms) return;
          const bs = qs in ss,
            gs = this._mergePendingCrossTabFeatureFlagChanges(qs, bs ? ss[qs] : void 0),
            vs = this._pendingCrossTabFeatureFlagChanges.has(qs) ? qs in this.props : bs;
          vs === qs in this.props && oF(gs, this.props[qs]) || (vs ? this._setProp(qs, gs, !1) : this._deleteProp(qs, !1), Ps = !0)
        })), Ps && qs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())), Ps
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ss = Xg._get(this._name),
            Ms = this._slotWriteState(vF);
          let qs, Ps = !1,
            as = !1;
          if (ss !== Ms.storageValue)
            if (pq(ss)) Ms.storageValue = null;
            else {
              if (qs = BF(ss), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(qs), this._crossTabFeatureFlagIdentityMismatch) return !1;
              as = this._mergeCrossTabFeatureFlagProperties(qs, vF, !1), !this._splitStorage || oF(this._partitionProps().main, qs) ? this._rememberCrossTabStorageFingerprint(qs, vF, !0, ss) : Ms.storageValue = ss, Ps = !0
            } return this._splitStorage && Hv.forEach((ss => {
            const Ms = Xg._get(this._groupEntryName(ss)),
              Ys = this._slotWriteState(ss),
              bs = qs || {},
              gs = Ps && FF.some((Ms => {
                var qs;
                return (null === (qs = Iv(Ms)) || void 0 === qs ? void 0 : qs.storageGroup) === ss && Ms in bs
              }));
            if (Ms === Ys.storageValue && !gs) return;
            if (pq(Ms)) return Ys.storageValue = null, Ys.persisted = !1, void(gs && (as = this._mergeCrossTabFeatureFlagProperties(bs, ss, !1) || as));
            const vs = BF(Ms);
            as = this._mergeCrossTabFeatureFlagProperties(vs, ss, !1) || as, this._rememberCrossTabStorageFingerprint(vs, ss, !0, Ms)
          })), as
        } catch (Ps) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ss, Ms) {
        this._pendingCrossTabFeatureFlagChanges.set(ss, Ms);
        const qs = Iv(ss);
        (null == qs ? void 0 : qs.volatile) || (this._slotWriteState((this._splitStorage ? null == qs ? void 0 : qs.storageGroup : void 0) || vF).fingerprint = void 0, this._markGroupDirty(ss))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        FF.forEach((ss => this._pendingCrossTabFeatureFlagChanges.set(ss, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ss = Xg._get(this._name),
            Ms = BF(ss);
          this._slotWriteState(vF).storageValue = ss, FF.forEach((ss => {
            var qs;
            const Ps = this._splitStorage ? null === (qs = Iv(ss)) || void 0 === qs ? void 0 : qs.storageGroup : void 0,
              as = Ps ? Xg._get(this._groupEntryName(Ps)) : null;
            if (Ps) {
              const ss = this._slotWriteState(Ps);
              ss.storageValue = as, ss.persisted = !pq(as)
            }
            const Ys = Ps && !pq(as) ? BF(as) : Ms;
            ss in this.props ? this._markPendingCrossTabFeatureFlagChanges(ss, Ys[ss], this.props[ss]) : ss in Ys && this._setCrossTabFeatureFlagChangesPending(ss, !0)
          }))
        } catch (Ps) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ss, Ms) {
        const qs = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!qs) return Ms;
        if (!0 === qs) return this.props[ss];
        if ("$active_feature_flags" === ss) {
          const Ps = new Set(Zq(Ms) ? Ms : []),
            as = new Set(Zq(this.props[ss]) ? this.props[ss] : []);
          return qs.forEach((ss => as.has(ss) ? Ps.add(ss) : Ps.delete(ss))), Array.from(Ps)
        }
        const Ps = Qq(Ms) ? Ga({}, Ms) : {},
          as = Qq(this.props[ss]) ? this.props[ss] : {};
        return qs.forEach((ss => {
          ss in as ? Ps[ss] = as[ss] : delete Ps[ss]
        })), Ps
      }
      _markPendingCrossTabFeatureFlagChanges(ss, Ms, qs) {
        if (!zF(ss)) return;
        const Ps = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!0 === Ps) return;
        let as = Ms;
        if (this._splitStorageEligible) try {
          var Ys;
          const Ms = this._splitStorage ? null === (Ys = Iv(ss)) || void 0 === Ys ? void 0 : Ys.storageGroup : void 0,
            qs = Ms ? this._groupEntryName(Ms) : this._name;
          as = BF(Xg._get(qs))[ss]
        } catch (ss) {}
        const bs = new Set(Ps || []);
        if ("$active_feature_flags" === ss) {
          if (!Eq(Ms) && !Zq(Ms) || !Eq(as) && !Zq(as) || !Zq(qs)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
          const Ps = new Set(Ms || []),
            Ys = new Set(as || []),
            gs = new Set(qs);
          new Set([...Ps, ...gs]).forEach((ss => {
            Ps.has(ss) !== gs.has(ss) && bs.add(ss)
          })), bs.forEach((ss => {
            Ys.has(ss) === gs.has(ss) && bs.delete(ss)
          }))
        } else {
          if (!Qq(qs)) return void(oF(as, qs) ? this._pendingCrossTabFeatureFlagChanges.delete(ss) : this._setCrossTabFeatureFlagChangesPending(ss, !0));
          {
            if (!Eq(Ms) && !Qq(Ms) || Eq(Ms) && Wq(qs) && Eq(as)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
            const Ps = Qq(Ms) ? Ms : {},
              Ys = Qq(as) ? as : {};
            new Set([...Object.keys(Ps), ...Object.keys(qs)]).forEach((ss => {
              ss in Ps == ss in qs && oF(Ps[ss], qs[ss]) || bs.add(ss)
            })), bs.forEach((ss => {
              ss in Ys == ss in qs && oF(Ys[ss], qs[ss]) && bs.delete(ss)
            }))
          }
        }
        bs.size ? this._setCrossTabFeatureFlagChangesPending(ss, bs) : this._pendingCrossTabFeatureFlagChanges.delete(ss)
      }
      _saveDebounceMs() {
        var ss;
        const Ms = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return Kq(Ms) && Ms > 0 ? Ms : 0
      }
      _rememberCurrentCookieProperties(ss) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ss) try {
            const Ms = ig(ss, this._config.cookie_persisted_properties || []),
              qs = tg(Ms, this._config.cookie_persisted_properties || []),
              Ps = JSON.stringify(Ms) + "|" + JSON.stringify(qs),
              as = Fg._get(this._name) || void 0;
            as && Zg(this._name, as) === Ps && (this._lastSeenCookiePropertiesFingerprint = Ps, this._lastSeenMainCookieValue = as)
          } catch (ss) {} else try {
            const ss = Fg._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ss ? Zg(this._name, ss) : void 0, this._lastSeenMainCookieValue = ss
          } catch (ss) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ss) {
        let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !qs || this._cookieSyncSuppressed || !ss.cookieWinsOnConflict || "localstorage+cookie" !== ss.persistence.toLowerCase()) return !1;
        try {
          Ms = Fg._get(this._name) || void 0
        } catch (ss) {}
        if (!Ms || Ms === this._lastSeenMainCookieValue) return !1;
        const Ps = Zg(this._name, Ms);
        let as;
        try {
          as = Jg(JSON.parse(Ms))
        } catch (ss) {
          return !1
        }
        if ((Fg._get(this._name) || void 0) !== Ms) return !1;
        this._lastSeenCookiePropertiesFingerprint = Ps, this._lastSeenMainCookieValue = Ms;
        const Ys = Gg(this._name, Ms),
          bs = [...og, ...Ys.properties],
          ds = {};
        if (Object.keys(as).forEach((ss => {
            const Ms = as[ss];
            (Eq(Ms) || pq(Ms) || "" === Ms || "$user_state" === ss && "anonymous" !== Ms && "identified" !== Ms) && (ds[ss] = !0, delete as[ss])
          })), Wq(as)) return !1;
        const Ds = "distinct_id" in as || "anonymous" === as.$user_state || "identified" === as.$user_state,
          Gs = this.props,
          Zs = Gs[Ws],
          Us = Gs[GM],
          Qs = yb({}, Gs);
        [...og, ...ss.cookie_persisted_properties || []].forEach((ss => {
          if (-1 !== bs.indexOf(ss) && !(ss in as) && !ds[ss] && (Ds || "distinct_id" !== ss && "$user_state" !== ss)) {
            const Ms = Qs[ss];
            (Ys.isValid || -1 === og.indexOf(ss) || !1 !== Ms && 0 !== Ms) && delete Qs[ss]
          }
        })), this.props = yb(Qs, as), FF.forEach((ss => {
          const Ms = ss in this.props;
          ss in Gs === Ms && oF(Gs[ss], this.props[ss]) || (Ms ? this._markPendingCrossTabFeatureFlagChanges(ss, Gs[ss], this.props[ss]) : this._setCrossTabFeatureFlagChangesPending(ss, !0))
        })), !Ds || "$user_state" in as || "$user_state" in this.props || this._setProp(GM, CM);
        const Es = this.props[Ws],
          cs = this.props[GM];
        return !Ds || Es === Zs && cs === Us || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Eg._set(bF(this._name), !0), this._deleteProp(Os), this._deleteProp(gs), this._deleteProp(os), this._deleteProp(vs), this._deleteProp(ts), this._deleteProp(Xs), this._deleteProp(zs), this._deleteProp(Fs), this._deleteProp(is), "anonymous" !== cs || "identified" !== Us && "anonymous" !== as.$user_state && (Eq(Zs) || Es === Zs) || (OF(this.props, as), this._deleteProp(Bs)), "identified" === cs ? this.props.$user_id = Es : delete this.props.$user_id, this._deleteProp(Ss)), !0
      }
      consumeCookieIdentityChange() {
        const ss = bF(this._name),
          Ms = this._cookieIdentityChangePending || !!Eg._get(ss);
        return this._cookieIdentityChangePending = !1, Ms && Eg._remove(ss), Ms
      }
      _beginCookieSyncSuppression() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ss || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Eq(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[vF], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ss ? this._publishSuppressedCookieSnapshot() : Eq(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ss) {
        -1 === YF.indexOf(ss.persistence.toLowerCase()) && (lb.critical("Unknown persistence type " + ss.persistence + "; falling back to localStorage+cookie"), ss.persistence = "localStorage+cookie");
        const Ms = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Ps = [...og, ...ss];
          return Ga(Ga({}, Xg), {}, {
            _parse(ss) {
              try {
                let Ys, bs = {};
                try {
                  Ys = Fg._get(ss) || void 0, bs = Ys ? Jg(JSON.parse(Ys)) : {}
                } catch (ss) {}
                const gs = JSON.parse(Xg._get(ss) || "{}");
                let vs;
                if (Ms) {
                  const Ms = Gg(ss, Ys),
                    qs = [...og, ...Ms.properties],
                    Fs = {};
                  Object.keys(bs).forEach((ss => {
                    const Ms = bs[ss];
                    pq(Ms) || "" === Ms || "$user_state" === ss && "anonymous" !== Ms && "identified" !== Ms || (Fs[ss] = Ms)
                  }));
                  const zs = "distinct_id" in Fs || "anonymous" === Fs.$user_state || "identified" === Fs.$user_state;
                  if (Object.keys(Fs).length > 0) {
                    var as;
                    const ss = gs[Ws],
                      Ys = null !== (as = gs.$user_state) && void 0 !== as ? as : CM;
                    Ps.forEach((ss => {
                      if (-1 !== qs.indexOf(ss) && !(ss in bs) && (zs || "distinct_id" !== ss && "$user_state" !== ss)) {
                        const qs = gs[ss];
                        (Ms.isValid || -1 === og.indexOf(ss) || !1 !== qs && 0 !== qs) && delete gs[ss]
                      }
                    })), !zs || "$user_state" in bs || "$user_state" in gs || (gs[GM] = CM), !zs || ("distinct_id" in Fs ? Fs[Ws] : gs[Ws]) === ss && ("$user_state" in Fs ? Fs[GM] : gs[GM]) === Ys || (dg.forEach((ss => delete gs[ss])), "identified" === Fs.$user_state && "distinct_id" in Fs ? gs.$user_id = Fs[Ws] : delete gs.$user_id, "identified" !== Fs.$user_state && (delete gs[gM], delete gs[Bs]), delete gs.__alias)
                  }
                  vs = yb(gs, Fs)
                } else vs = yb(bs, gs);
                return qs() || Xg._set(ss, vs), vs
              } catch (ss) {}
              return null
            },
            _set(qs, Ps, as, Ys, bs, gs) {
              const vs = Xg._set(qs, Ps, void 0, void 0, gs);
              try {
                const Fs = ig(Ps, ss);
                if (Object.keys(Fs).length) {
                  if (Ms) {
                    const Ms = Bg(qs),
                      zs = tg(Fs, ss);
                    if (Fg._set(Ms, zs, as, Ys, bs, gs), Fg._get(Ms) !== JSON.stringify(zs)) {
                      Fg._remove(Ms, Ys);
                      const ss = ig(Ps);
                      return Fg._set(qs, ss, as, Ys, bs, gs), vs
                    }
                  }
                  Fg._set(qs, Fs, as, Ys, bs, gs)
                }
              } catch (ss) {
                Xg._error(ss)
              }
              return vs
            },
            _remove(ss, Ms) {
              try {
                null == jM || jM.localStorage.removeItem(ss), Fg._remove(ss, Ms), Fg._remove(Bg(ss), Ms)
              } catch (ss) {
                Xg._error(ss)
              }
            }
          })
        }(ss.cookie_persisted_properties || [], ss.cookieWinsOnConflict, (() => !!this._disabled));
        let qs, Ps = !1,
          as = !1;
        const Ys = ss.persistence.toLowerCase();
        return "localstorage" === Ys && Xg._is_supported() ? (qs = Xg, as = !0) : "localstorage+cookie" === Ys && Ms._is_supported() ? (qs = Ms, as = !0, Ps = !0) : "sessionstorage" === Ys && Eg._is_supported() ? qs = Eg : "memory" === Ys ? qs = Qg : "cookie" === Ys && Fg._is_supported() ? (qs = Fg, Ps = !0) : Ms._is_supported() ? (qs = Ms, as = !0, Ps = !0) : Fg._is_supported() ? (qs = Fg, Ps = !0) : qs = Qg, this._splitStorageEligible = as, this._storesIdentityInCookie = Ps, qs
      }
      _groupEntryName(ss) {
        return `${this._name}__${ss}`
      }
      _resolveSplitStorage(ss) {
        return this._splitStorageEligible && !!ss.split_storage
      }
      properties() {
        const ss = {};
        return Rb(this.props, ((Ms, qs) => {
          const Ps = Iv(qs);
          if (!Ps || "event" === Ps.exposure) {
            var as;
            if (null == Ps || null === (as = Ps.shouldSkipFromEventProperties) || void 0 === as ? void 0 : as.call(Ps, Ms)) return;
            ss[qs] = Ms
          }
        })), ss
      }
      load() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ss) return;
        const Ms = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          qs = Ms ? Xg._parse(this._name) : null;
        let Ps = {};
        if (Ms) try {
          Ps = Jg(Fg._parse(this._name)), Rb(Ps, ((ss, Ms) => {
            (Eq(ss) || pq(ss) || "" === ss) && delete Ps[Ms]
          }))
        } catch (ss) {}
        const as = this.HO._parse(this._name);
        if (as && (this.props = yb({}, as)), this._splitStorage && this._loadGroupEntries(), Ms && as) {
          var Ys, bs;
          const ss = null == qs ? void 0 : qs[Ws],
            Ms = null !== (Ys = null == qs ? void 0 : qs.$user_state) && void 0 !== Ys ? Ys : CM,
            gs = as[Ws],
            vs = null !== (bs = as.$user_state) && void 0 !== bs ? bs : CM;
          if (gs !== ss || vs !== Ms) {
            this._cookieIdentityChangePending = !0, this._disabled || Eg._set(bF(this._name), !0);
            const qs = yb({}, this.props);
            dg.forEach((ss => delete qs[ss])), "anonymous" !== vs || "identified" !== Ms && "anonymous" !== Ps.$user_state && (Eq(ss) || gs === ss) || (OF(qs, Ps), delete qs[Bs]), this.props = qs;
            const as = new Set;
            dg.forEach((ss => {
              var Ms;
              const qs = null === (Ms = Iv(ss)) || void 0 === Ms ? void 0 : Ms.storageGroup;
              qs && as.add(qs)
            })), as.forEach((ss => {
              if (this._disabled) return;
              const Ms = {};
              Rb(this.props, ((qs, Ps) => {
                var as;
                (null === (as = Iv(Ps)) || void 0 === as ? void 0 : as.storageGroup) === ss && (Ms[Ps] = qs)
              })), Wq(Ms) ? (Xg._remove(this._groupEntryName(ss)), this._slotState[ss] = {}) : Xg._set(this._groupEntryName(ss), Ms) && (this._slotState[ss] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Ms, ss)
              })
            }))
          }
        }
        Eg._get(bF(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ss of Hv) {
          const Ms = Xg._parse(this._groupEntryName(ss));
          if (Ms && !Wq(Ms)) {
            const qs = this._slotWriteState(ss);
            qs.persisted = !0, this._mainCarriesGroupKey(ss) || (qs.fingerprint = this._entryFingerprint(Ms, ss)), this._groupEntryIsStale(ss, Ms) || yb(this.props, Ms)
          }
        }
      }
      _mainCarriesGroupKey(ss) {
        return Object.keys(this.props).some((Ms => {
          var qs;
          return (null === (qs = Iv(Ms)) || void 0 === qs ? void 0 : qs.storageGroup) === ss
        }))
      }
      _groupEntryIsStale(ss, Ms) {
        const qs = aF[ss];
        if (!qs) return !1;
        const Ps = Ms[qs],
          as = this.props[qs];
        return Kq(Ps) && Kq(as) && as > Ps
      }
      refreshKey(ss) {
        var Ms;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ss)) return;
        const qs = this._splitStorage ? null === (Ms = Iv(ss)) || void 0 === Ms ? void 0 : Ms.storageGroup : void 0,
          Ps = qs ? Xg._parse(this._groupEntryName(qs)) : this.HO._parse(this._name);
        if (Ps && ss in Ps) this._setProp(ss, Ps[ss], !1);
        else {
          if (qs) {
            const Ms = this.HO._parse(this._name);
            if (Ms && ss in Ms) return void this._setProp(ss, Ms[ss], !1)
          }
          this._deleteProp(ss, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ss = this._saveDebounceMs();
        ss > 0 ? Eq(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ss)) : this._writeNow()
      }
      flush() {
        Eq(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ss) return;
        ss || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || XF.forEach((ss => this.refreshKey(ss))));
        const Ms = !ss && !this._storageMigrationInProgress;
        Ms || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const qs = !!Ms && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lb.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(qs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())));
        const Ps = this._writeEntry(this.HO, this._name, this.props, vF);
        "written" === Ps && this._rememberCurrentCookieProperties(this.props), "failed" !== Ps && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), qs && this._crossTabFeatureFlagHandlers.forEach((ss => ss()))
      }
      _writeNowSplit() {
        const {
          main: ss,
          groups: Ms
        } = this._partitionProps(), qs = this._writeEntry(this.HO, this._name, ss, vF);
        "written" === qs && this._rememberCurrentCookieProperties(ss), "failed" !== qs && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), FF.forEach((ss => {
          var Ms;
          (null === (Ms = Iv(ss)) || void 0 === Ms ? void 0 : Ms.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ss)
        })));
        for (const as of Hv) {
          var Ps;
          const ss = Ms[as];
          if (Wq(ss) && !(null === (Ps = this._slotState[as]) || void 0 === Ps ? void 0 : Ps.persisted)) {
            FF.forEach((ss => {
              var Ms;
              (null === (Ms = Iv(ss)) || void 0 === Ms ? void 0 : Ms.storageGroup) === as && this._pendingCrossTabFeatureFlagChanges.delete(ss)
            }));
            continue
          }
          const qs = this._writeEntry(Xg, this._groupEntryName(as), ss, as);
          "failed" !== qs && FF.forEach((ss => {
            const Ms = Iv(ss);
            (null == Ms ? void 0 : Ms.storageGroup) !== as || "written" !== qs && Ms.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ss)
          }))
        }
      }
      _partitionProps() {
        const ss = {},
          Ms = {
            flags: {},
            surveys: {}
          };
        return Rb(this.props, ((qs, Ps) => {
          var as;
          const Ys = null === (as = Iv(Ps)) || void 0 === as ? void 0 : as.storageGroup;
          Ys ? Ms[Ys][Ps] = qs : ss[Ps] = qs
        })), {
          main: ss,
          groups: Ms
        }
      }
      _entryFingerprint(ss, Ms) {
        if (Ms === vF) return JSON.stringify(ss) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const qs = {};
        return Rb(ss, ((ss, Ms) => {
          var Ps;
          qs[Ms] = (null === (Ps = Iv(Ms)) || void 0 === Ps ? void 0 : Ps.volatile) ? "__volatile__" : ss
        })), JSON.stringify(qs)
      }
      _writeEntry(ss, Ms, qs, Ps) {
        const as = this._slotWriteState(Ps);
        if (Ps !== vF && !as.mB && !Eq(as.fingerprint)) return "skipped";
        let Ys;
        try {
          if (Ys = this._entryFingerprint(qs, Ps), Ys === as.fingerprint) return as.mB = !1, "skipped"
        } catch (ss) {
          Ys = void 0
        }
        return ss._set(Ms, qs, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (as.mB = !1, Ps !== vF && (as.persisted = !0), Eq(Ys) || (as.fingerprint = Ys), this._splitStorageEligible && (as.storageValue = Xg._get(Ms)), "written") : (this._config.debug && lb.warn(`failed to persist storage entry "${Ms}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ss = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Eq(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.HO._remove(this._name, !1), this.HO._remove(this._name, !0), !ss && this._ownsSplitStorage)
          for (const Ms of Hv) Xg._remove(this._groupEntryName(Ms));
        ss ? delete this._slotState[vF] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ss, Ms, qs) {
        if (Qq(ss)) {
          this.syncCookieProperties(), Eq(Ms) && (Ms = "None"), this._expire_days = Eq(qs) ? this._default_expiry : qs;
          let Ps = !1;
          if (Rb(ss, ((ss, qs) => {
              this.props.hasOwnProperty(qs) && this.props[qs] !== Ms || (this._setProp(qs, ss), Ps = !0)
            })), Ps) return this.save(), !0
        }
        return !1
      }
      register(ss, Ms) {
        if (Qq(ss)) {
          this.syncCookieProperties(), this._expire_days = Eq(Ms) ? this._default_expiry : Ms;
          let qs = !1;
          if (Rb(ss, ((Ms, Ps) => {
              ss.hasOwnProperty(Ps) && (this.props[Ps] !== Ms || Qq(Ms) || Zq(Ms)) && (this._setProp(Ps, Ms), qs = !0)
            })), qs) return this.save(), !0
        }
        return !1
      }
      unregister(ss) {
        this.syncCookieProperties();
        const Ms = "string" == typeof ss ? [ss] : ss;
        let qs = !1;
        for (const Ps of Ms) Ps in this.props && (this._deleteProp(Ps), qs = !0);
        qs && this.save()
      }
      update_campaign_params() {
        const ss = null == Mq ? void 0 : Mq.URL;
        if (ss === this._campaign_params_url) return;
        const Ms = uv(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          qs = !Wq(hb(Ms));
        return qs && this.register(Ms), this._campaign_params_url = ss, qs ? Ms : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ss = null == Mq ? void 0 : Mq.referrer;
          return ss ? wv(ss) : {}
        }())
      }
      update_referrer_info() {
        var ss;
        this.register_once({
          $referrer: sF(),
          $referring_domain: (null == Mq ? void 0 : Mq.referrer) && (null === (ss = Av(Mq.referrer)) || void 0 === ss ? void 0 : ss.host) || mv
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ss = MF(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [EM]: this._storesIdentityInCookie ? {
            r: gF(ss.r),
            u: ss.u ? gF(ss.u) : void 0
          } : ss
        }, void 0)
      }
      get_initial_props() {
        const ss = {};
        Rb([WM, QM], (Ms => {
          const qs = this.props[Ms];
          qs && Rb(qs, (function(Ms, qs) {
            ss["$initial_" + Jq(qs)] = Ms
          }))
        }));
        const Ms = this.props[EM];
        if (Ms) {
          const qs = function(ss) {
            const Ms = qF(ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              qs = {};
            return Rb(Ms, (function(ss, Ms) {
              qs[`$initial_${Jq(Ms)}`] = ss
            })), qs
          }(Ms, this._config.disable_capture_url_hashes);
          yb(ss, qs)
        }
        return ss
      }
      safe_merge(ss) {
        return Rb(this.props, (function(Ms, qs) {
          qs in ss || (ss[qs] = Ms)
        })), ss
      }
      update_config(ss, Ms, qs) {
        const Ps = ss.persistence !== Ms.persistence,
          as = !((ss, Ms) => {
            if (ss.length !== Ms.length) return !1;
            const qs = [...ss].sort(),
              Ps = [...Ms].sort();
            return qs.every(((ss, Ms) => ss === Ps[Ms]))
          })(ss.cookie_persisted_properties || [], Ms.cookie_persisted_properties || []),
          Ys = Ps || as,
          bs = ss.cookieWinsOnConflict !== Ms.cookieWinsOnConflict,
          gs = ss.disable_persistence || !!qs,
          vs = !!this._disabled && !gs;
        gs || this._syncCookieProperties(Ms, vs), this._config = ss, !gs && (Ps || as || bs) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Ga(Ga({}, ss), {}, {
          cookie_persisted_properties: Ms.cookie_persisted_properties
        }), vs));
        const Fs = Ys || bs ? this._buildStorage(ss) : this.HO;
        this._truncateExistingPersonInfoForCookie();
        const zs = this._resolveSplitStorage(ss),
          Xs = Ys || zs !== this._splitStorage,
          ds = !gs && (Xs || ss.cross_subdomain_cookie !== this._cross_subdomain || ss.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(vs);
        this._storageMigrationInProgress = Xs;
        try {
          if (this._default_expiry = this._expire_days = ss.cookie_expiration, this.set_disabled(gs), this.set_cross_subdomain(ss.cross_subdomain_cookie), this.set_secure(ss.secure_cookie), Xs) {
            const ss = this.props;
            this.clear(), this.HO = Fs, this._splitStorage = zs, this.props = ss, this.save()
          } else bs && (this.HO = Fs, gs || (delete this._slotState[vF], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, ds && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ss = this.props[EM];
        if (!this._storesIdentityInCookie || !Qq(ss) || "string" != typeof ss.r) return;
        const Ms = gF(ss.r),
          qs = "string" == typeof ss.u ? gF(ss.u) : ss.u;
        Ms === ss.r && qs === ss.u || this._setProp(EM, Ga(Ga({}, ss), {}, {
          r: Ms,
          u: qs
        }))
      }
      set_disabled(ss) {
        this._disabled = ss, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(ss) {
        ss !== this._cross_subdomain && (this._cross_subdomain = ss, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(ss) {
        ss !== this._secure && (this._secure = ss, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(ss, Ms) {
        const qs = this.props.__timers || {};
        qs[ss] = Ms, this._setProp(ks, qs), this.save()
      }
      remove_event_timer(ss) {
        const Ms = this.props.__timers || {},
          qs = Ms[ss];
        return Eq(qs) || (delete Ms[ss], this._setProp(ks, Ms), this.save()), qs
      }
      get_property(ss) {
        return this.props[ss]
      }
      set_property(ss, Ms) {
        this._setProp(ss, Ms), this.save()
      }
      _setProp(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Ps;
        const as = this.props[ss];
        this.props[ss] = Ms, qs && ("distinct_id" !== ss && "$user_state" !== ss || as === Ms || (this._localIdentityChangePending = !0), dF(ss) && !oF(as, Ms) && this._metaIdentifierChangePending.add(ss), this._markPendingCrossTabFeatureFlagChanges(ss, as, Ms), (null === (Ps = Iv(ss)) || void 0 === Ps ? void 0 : Ps.volatile) || this._markGroupDirty(ss))
      }
      _deleteProp(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ss], Ms && (zF(ss) && this._setCrossTabFeatureFlagChangesPending(ss, !0), dF(ss) && this._metaIdentifierChangePending.add(ss), this._markGroupDirty(ss))
      }
      _markGroupDirty(ss) {
        var Ms;
        const qs = null === (Ms = Iv(ss)) || void 0 === Ms ? void 0 : Ms.storageGroup;
        qs && (this._slotWriteState(qs).mB = !0)
      }
      _slotWriteState(ss) {
        return this._slotState[ss] || (this._slotState[ss] = {})
      }
    };
    const iF = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      DF = "events",
      tF = "cancelEvents",
      GF = "popover",
      ZF = "api",
      UF = "widget",
      QF = "survey shown",
      WF = "survey dismissed",
      EF = "survey sent",
      cF = "$survey_id",
      SF = "$survey_iteration",
      pF = "$survey_last_seen_date",
      HF = "popover",
      KF = "inline";

    function nF(ss) {
      let Ms = !0;
      return {
        dispose() {
          if (Ms) {
            Ms = !1;
            const qs = ss();
            qs && Uq(qs.then) && qs.then(void 0, (() => {}))
          }
        }
      }
    }
    const IF = "product tour shown",
      kF = "$product_tour_last_seen_date",
      xF = "$product_tour_type",
      LF = Ab("[RateLimiter]");
    var TF = class {
      constructor(ss) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ss => {
          const Ms = ss.text;
          if (Ms && Ms.length) try {
            (JSON.parse(Ms).quota_limited || []).forEach((ss => {
              LF.info(`${ss||"events"} is quota limited.`), this.serverLimits[ss] = (new Date).getTime() + 6e4
            }))
          } catch (ss) {
            return void LF.warn(`could not rate limit - continuing. Error: "${null==ss?void 0:ss.message}"`, {
              text: Ms
            })
          }
        }, this.instance = ss, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var ss;
        return (null === (ss = this.instance.config.rate_limiting) || void 0 === ss ? void 0 : ss.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var ss;
        return Math.max((null === (ss = this.instance.config.rate_limiting) || void 0 === ss ? void 0 : ss.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Ms, qs, Ps;
        const {
          captureEventsBurstLimit: as,
          captureEventsPerSecond: Ys
        } = this, bs = (new Date).getTime(), gs = null !== (Ms = null === (qs = this.instance.persistence) || void 0 === qs ? void 0 : qs.get_property("$capture_rate_limit")) && void 0 !== Ms ? Ms : {
          tokens: as,
          last: bs
        };
        gs.tokens += (bs - gs.last) / 1e3 * Ys, gs.last = bs, gs.tokens > as && (gs.tokens = as);
        const vs = 1 > gs.tokens;
        if (vs || ss || (gs.tokens = Math.max(0, gs.tokens - 1)), vs && !ss) {
          const ss = (Kq(gs.dropped) ? gs.dropped : 0) + 1;
          gs.dropped = ss, !this.lastEventRateLimited && this._captureWarning(ss) && (gs.dropped = 0)
        }
        return this.lastEventRateLimited = vs, null === (Ps = this.instance.persistence) || void 0 === Ps || Ps.set_property("$capture_rate_limit", gs), {
          isRateLimited: vs,
          remainingTokens: gs.tokens
        }
      }
      _isPropertyAllowed(ss) {
        const Ms = this.instance.config.property_denylist;
        return !Zq(Ms) || !Ms.includes(ss)
      }
      _triggeringPage() {
        var ss;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == qq ? void 0 : qq.pathname)) return `${null!==(ss=qq.origin)&&void 0!==ss?ss:""}${qq.pathname}`
      }
      _captureWarning(ss) {
        var Ms, qs;
        const {
          captureEventsBurstLimit: Ps,
          captureEventsPerSecond: as
        } = this, Ys = this._triggeringPage(), bs = this._isPropertyAllowed("$session_id") ? null === (Ms = (qs = this.instance).get_session_id) || void 0 === Ms ? void 0 : Ms.call(qs) : void 0, gs = [`${ss} event(s) dropped since the last warning`, Ys ? `triggered on ${Ys}` : void 0, bs ? `session ${bs}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${gs}. Config is set to ${as} events per second and ${Ps} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ss) {
        const Ms = this.serverLimits[ss || "events"] || !1;
        return !1 !== Ms && (new Date).getTime() < Ms
      }
    };
    const lF = Ab("[RemoteConfig]");
    var AF = class {
      constructor(ss) {
        this._instance = ss
      }
      get remoteConfig() {
        var ss;
        return null === (ss = Fq._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.config
      }
      _loadRemoteConfigJs(ss) {
        var Ms, qs, Ps;
        (null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms ? void 0 : Ms.loadExternalDependency) ? null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (Ps = qs.loadExternalDependency) || void 0 === Ps || Ps.call(qs, this._instance, "remote-config", (() => ss(this.remoteConfig))): ss()
      }
      _loadRemoteConfigJSON(ss) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: ss
        })
      }
      load() {
        try {
          if (this.remoteConfig) return lF.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void lF.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ss => {
            if (!ss) return lF.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ss => {
              this._onRemoteConfig(ss.json, ss)
            }));
            this._onRemoteConfig(ss)
          }))
        } catch (Ps) {
          lF.error("Error loading remote config", Ps), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ss, Ms) {
        !ss && Ms && (0 === Ms.statusCode ? Ms.error || lF.warn("Failed to fetch remote config from PostHog.") : lF.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ss ? {
            ok: !0,
            config: ss
          } : {
            ok: !1
          })
        } catch (ss) {
          lF.error("Error applying remote config", ss)
        }
        if (!1 !== (null == ss ? void 0 : ss.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var qs;
          null === (qs = this._instance.featureFlags) || void 0 === qs || qs.ensureFlagsLoaded()
        } catch (ss) {
          lF.error("Error loading feature flags", ss)
        }
      }
    };
    var fF = Uint8Array,
      RF = Uint16Array,
      yF = Uint32Array,
      CF = new fF([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      eF = new fF([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      hF = new fF([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      NF = function(ss, Ms) {
        for (var qs = new RF(31), Ps = 0; 31 > Ps; ++Ps) qs[Ps] = Ms += 1 << ss[Ps - 1];
        var as = new yF(qs[30]);
        for (Ps = 1; 30 > Ps; ++Ps)
          for (var Ys = qs[Ps]; qs[Ps + 1] > Ys; ++Ys) as[Ys] = Ys - qs[Ps] << 5 | Ps;
        return [qs, as]
      },
      uF = NF(CF, 2),
      VF = uF[1];
    uF[0][28] = 258, VF[258] = 28;
    for (var wF = NF(eF, 0)[1], rF = new RF(32768), jF = 0; 32768 > jF; ++jF) {
      var mF = (43690 & jF) >>> 1 | (21845 & jF) << 1;
      rF[jF] = ((65280 & (mF = (61680 & (mF = (52428 & mF) >>> 2 | (13107 & mF) << 2)) >>> 4 | (3855 & mF) << 4)) >>> 8 | (255 & mF) << 8) >>> 1
    }
    var sz = function(ss, Ms, qs) {
        for (var Ps = ss.length, as = 0, Ys = new RF(Ms); Ps > as; ++as) ++Ys[ss[as] - 1];
        var bs, gs = new RF(Ms);
        for (as = 0; Ms > as; ++as) gs[as] = gs[as - 1] + Ys[as - 1] << 1;
        if (qs) {
          bs = new RF(1 << Ms);
          var vs = 15 - Ms;
          for (as = 0; Ps > as; ++as)
            if (ss[as])
              for (var Fs = as << 4 | ss[as], zs = Ms - ss[as], Xs = gs[ss[as] - 1]++ << zs, ds = Xs | (1 << zs) - 1; ds >= Xs; ++Xs) bs[rF[Xs] >>> vs] = Fs
        } else
          for (bs = new RF(Ps), as = 0; Ps > as; ++as) bs[as] = rF[gs[ss[as] - 1]++] >>> 15 - ss[as];
        return bs
      },
      Mz = new fF(288);
    for (jF = 0; 144 > jF; ++jF) Mz[jF] = 8;
    for (jF = 144; 256 > jF; ++jF) Mz[jF] = 9;
    for (jF = 256; 280 > jF; ++jF) Mz[jF] = 7;
    for (jF = 280; 288 > jF; ++jF) Mz[jF] = 8;
    var qz = new fF(32);
    for (jF = 0; 32 > jF; ++jF) qz[jF] = 5;
    var Pz = sz(Mz, 9, 0),
      az = sz(qz, 5, 0),
      Yz = function(ss) {
        return (ss / 8 | 0) + (7 & ss && 1)
      },
      bz = function(ss, Ms, qs) {
        (null == Ms || 0 > Ms) && (Ms = 0), (null == qs || qs > ss.length) && (qs = ss.length);
        var Ps = new(ss instanceof RF ? RF : ss instanceof yF ? yF : fF)(qs - Ms);
        return Ps.set(ss.subarray(Ms, qs)), Ps
      },
      gz = function(ss, Ms, qs) {
        var Ps = Ms / 8 | 0;
        ss[Ps] |= qs <<= 7 & Ms, ss[Ps + 1] |= qs >>> 8
      },
      vz = function(ss, Ms, qs) {
        var Ps = Ms / 8 | 0;
        ss[Ps] |= qs <<= 7 & Ms, ss[Ps + 1] |= qs >>> 8, ss[Ps + 2] |= qs >>> 16
      },
      Fz = function(ss, Ms) {
        for (var qs = [], Ps = 0; ss.length > Ps; ++Ps) ss[Ps] && qs.push({
          s: Ps,
          f: ss[Ps]
        });
        var as = qs.length,
          Ys = qs.slice();
        if (!as) return [new fF(0), 0];
        if (1 == as) {
          var bs = new fF(qs[0].s + 1);
          return bs[qs[0].s] = 1, [bs, 1]
        }
        qs.sort((function(ss, Ms) {
          return ss.f - Ms.f
        })), qs.push({
          s: -1,
          f: 25001
        });
        var gs = qs[0],
          vs = qs[1],
          Fs = 0,
          zs = 1,
          Xs = 2;
        for (qs[0] = {
            s: -1,
            f: gs.f + vs.f,
            l: gs,
            r: vs
          }; zs != as - 1;) gs = qs[qs[Xs].f > qs[Fs].f ? Fs++ : Xs++], vs = qs[Fs != zs && qs[Xs].f > qs[Fs].f ? Fs++ : Xs++], qs[zs++] = {
          s: -1,
          f: gs.f + vs.f,
          l: gs,
          r: vs
        };
        var ds = Ys[0].s;
        for (Ps = 1; as > Ps; ++Ps) Ys[Ps].s > ds && (ds = Ys[Ps].s);
        var os = new RF(ds + 1),
          Bs = zz(qs[zs - 1], os, 0);
        if (Bs > Ms) {
          Ps = 0;
          var Os = 0,
            is = Bs - Ms,
            Ds = 1 << is;
          for (Ys.sort((function(ss, Ms) {
              return os[Ms.s] - os[ss.s] || ss.f - Ms.f
            })); as > Ps; ++Ps) {
            var ts = Ys[Ps].s;
            if (Ms >= os[ts]) break;
            Os += Ds - (1 << Bs - os[ts]), os[ts] = Ms
          }
          for (Os >>>= is; Os > 0;) {
            var Gs = Ys[Ps].s;
            Ms > os[Gs] ? Os -= 1 << Ms - os[Gs]++ - 1 : ++Ps
          }
          for (; Ps >= 0 && Os; --Ps) {
            var Zs = Ys[Ps].s;
            os[Zs] == Ms && (--os[Zs], ++Os)
          }
          Bs = Ms
        }
        return [new fF(os), Bs]
      },
      zz = function(ss, Ms, qs) {
        return -1 == ss.s ? Math.max(zz(ss.l, Ms, qs + 1), zz(ss.r, Ms, qs + 1)) : Ms[ss.s] = qs
      },
      Xz = function(ss) {
        for (var Ms = ss.length; Ms && !ss[--Ms];);
        for (var qs = new RF(++Ms), Ps = 0, as = ss[0], Ys = 1, bs = function(ss) {
            qs[Ps++] = ss
          }, gs = 1; Ms >= gs; ++gs)
          if (ss[gs] == as && gs != Ms) ++Ys;
          else {
            if (!as && Ys > 2) {
              for (; Ys > 138; Ys -= 138) bs(32754);
              Ys > 2 && (bs(Ys > 10 ? Ys - 11 << 5 | 28690 : Ys - 3 << 5 | 12305), Ys = 0)
            } else if (Ys > 3) {
              for (bs(as), --Ys; Ys > 6; Ys -= 6) bs(8304);
              Ys > 2 && (bs(Ys - 3 << 5 | 8208), Ys = 0)
            }
            for (; Ys--;) bs(as);
            Ys = 1, as = ss[gs]
          } return [qs.subarray(0, Ps), Ms]
      },
      dz = function(ss, Ms) {
        for (var qs = 0, Ps = 0; Ms.length > Ps; ++Ps) qs += ss[Ps] * Ms[Ps];
        return qs
      },
      oz = function(ss, Ms, qs) {
        var Ps = qs.length,
          as = Yz(Ms + 2);
        ss[as] = 255 & Ps, ss[as + 1] = Ps >>> 8, ss[as + 2] = 255 ^ ss[as], ss[as + 3] = 255 ^ ss[as + 1];
        for (var Ys = 0; Ps > Ys; ++Ys) ss[as + Ys + 4] = qs[Ys];
        return 8 * (as + 4 + Ps)
      },
      Bz = function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        gz(Ms, zs++, qs), ++as[256];
        for (var Xs = Fz(as, 15), ds = Xs[0], os = Xs[1], Bs = Fz(Ys, 15), Os = Bs[0], is = Bs[1], Ds = Xz(ds), ts = Ds[0], Gs = Ds[1], Zs = Xz(Os), Us = Zs[0], Qs = Zs[1], Ws = new RF(19), Es = 0; ts.length > Es; ++Es) Ws[31 & ts[Es]]++;
        for (Es = 0; Us.length > Es; ++Es) Ws[31 & Us[Es]]++;
        for (var cs = Fz(Ws, 7), Ss = cs[0], ps = cs[1], Hs = 19; Hs > 4 && !Ss[hF[Hs - 1]]; --Hs);
        var Ks, ns, Is, ks, xs = Fs + 5 << 3,
          Ls = dz(as, Mz) + dz(Ys, qz) + bs,
          Ts = dz(as, ds) + dz(Ys, Os) + bs + 14 + 3 * Hs + dz(Ws, Ss) + (2 * Ws[16] + 3 * Ws[17] + 7 * Ws[18]);
        if (Ls >= xs && Ts >= xs) return oz(Ms, zs, ss.subarray(vs, vs + Fs));
        if (gz(Ms, zs, 1 + (Ls > Ts)), zs += 2, Ls > Ts) {
          Ks = sz(ds, os, 0), ns = ds, Is = sz(Os, is, 0), ks = Os;
          var ls = sz(Ss, ps, 0);
          for (gz(Ms, zs, Gs - 257), gz(Ms, zs + 5, Qs - 1), gz(Ms, zs + 10, Hs - 4), zs += 14, Es = 0; Hs > Es; ++Es) gz(Ms, zs + 3 * Es, Ss[hF[Es]]);
          zs += 3 * Hs;
          for (var As = [ts, Us], fs = 0; 2 > fs; ++fs) {
            var Rs = As[fs];
            for (Es = 0; Rs.length > Es; ++Es) gz(Ms, zs, ls[ys = 31 & Rs[Es]]), zs += Ss[ys], ys > 15 && (gz(Ms, zs, Rs[Es] >>> 5 & 127), zs += Rs[Es] >>> 12)
          }
        } else Ks = Pz, ns = Mz, Is = az, ks = qz;
        for (Es = 0; gs > Es; ++Es)
          if (Ps[Es] > 255) {
            var ys;
            vz(Ms, zs, Ks[257 + (ys = Ps[Es] >>> 18 & 31)]), zs += ns[ys + 257], ys > 7 && (gz(Ms, zs, Ps[Es] >>> 23 & 31), zs += CF[ys]);
            var Cs = 31 & Ps[Es];
            vz(Ms, zs, Is[Cs]), zs += ks[Cs], Cs > 3 && (vz(Ms, zs, Ps[Es] >>> 5 & 8191), zs += eF[Cs])
          } else vz(Ms, zs, Ks[Ps[Es]]), zs += ns[Ps[Es]];
        return vz(Ms, zs, Ks[256]), zs + ns[256]
      },
      Oz = new yF([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Jz = (new fF(0), function() {
        for (var ss = new yF(256), Ms = 0; 256 > Ms; ++Ms) {
          for (var qs = Ms, Ps = 9; --Ps;) qs = (1 & qs && 3988292384) ^ qs >>> 1;
          ss[Ms] = qs
        }
        return ss
      }()),
      iz = function(ss, Ms, qs) {
        for (; qs; ++Ms) ss[Ms] = qs, qs >>>= 8
      };
    const Dz = !!aq || !!Pq,
      tz = new WeakMap,
      Gz = "text/plain";
    let Zz = 0,
      Uz = !1;
    const Qz = (ss, Ms) => {
        const [qs, Ps] = ss.split("#"), [as, Ys] = qs.split("?");
        if (!Ys) return ss;
        const bs = Ys.split("&").filter((ss => ss.split("=")[0] !== Ms)).join("&");
        return `${as}${bs?`?${bs}`:""}${Ps?`#${Ps}`:""}`
      },
      Wz = function(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Ps;
        const [as, Ys] = ss.split("?"), bs = Ga({}, Ms), gs = null !== (Ps = null == Ys ? void 0 : Ys.split("&").map((ss => {
          var Ms;
          const [Ps, as] = ss.split("="), Ys = qs && null !== (Ms = bs[Ps]) && void 0 !== Ms ? Ms : as;
          return delete bs[Ps], `${Ps}=${Ys}`
        }))) && void 0 !== Ps ? Ps : [], vs = function(ss) {
          let Ms, qs, Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const as = [];
          return Rb(ss, (function(ss, Ps) {
            Eq(ss) || Eq(Ps) || "undefined" === Ps || (Ms = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), qs = encodeURIComponent(Ps), as[as.length] = qs + "=" + Ms)
          })), as.join(Ps)
        }(bs);
        return vs && gs.push(vs), gs.length > 0 ? `${as}?${gs.join("&")}` : as
      },
      Ez = ss => {
        if (ss._encodedBody) return ss._encodedBody;
        const {
          data: Ms,
          compression: qs
        } = ss;
        if (!Ms) return;
        if (qs === iF.GZipJS) {
          const ss = function(ss, Ms) {
            void 0 === Ms && (Ms = {});
            var qs = function() {
                var ss = 4294967295;
                return {
                  p(Ms) {
                    for (var qs = ss, Ps = 0; Ms.length > Ps; ++Ps) qs = Jz[255 & qs ^ Ms[Ps]] ^ qs >>> 8;
                    ss = qs
                  },
                  d: () => 4294967295 ^ ss
                }
              }(),
              Ps = ss.length;
            qs.p(ss);
            var as, Ys, bs, gs, vs = (gs = 10 + ((as = Ms).filename && as.filename.length + 1 || 0), function(ss, Ms, qs, Ps, as, Ys) {
                var bs = ss.length,
                  gs = new fF(Ps + bs + 5 * (1 + Math.floor(bs / 7e3)) + 8),
                  vs = gs.subarray(Ps, gs.length - 8),
                  Fs = 0;
                if (!Ms || 8 > bs)
                  for (var zs = 0; bs >= zs; zs += 65535) {
                    var Xs = zs + 65535;
                    bs > Xs ? Fs = oz(vs, Fs, ss.subarray(zs, Xs)) : (vs[zs] = Ys, Fs = oz(vs, Fs, ss.subarray(zs, bs)))
                  } else {
                    for (var ds = Oz[Ms - 1], os = ds >>> 13, Bs = 8191 & ds, Os = (1 << qs) - 1, is = new RF(32768), Ds = new RF(Os + 1), ts = Math.ceil(qs / 3), Gs = 2 * ts, Zs = function(Ms) {
                        return (ss[Ms] ^ ss[Ms + 1] << ts ^ ss[Ms + 2] << Gs) & Os
                      }, Us = new yF(25e3), Qs = new RF(288), Ws = new RF(32), Es = 0, cs = 0, Ss = (zs = 0, 0), ps = 0, Hs = 0; bs > zs; ++zs) {
                      var Ks = Zs(zs),
                        ns = 32767 & zs,
                        Is = Ds[Ks];
                      if (is[ns] = Is, Ds[Ks] = ns, zs >= ps) {
                        var ks = bs - zs;
                        if ((Es > 7e3 || Ss > 24576) && ks > 423) {
                          Fs = Bz(ss, vs, 0, Us, Qs, Ws, cs, Ss, Hs, zs - Hs, Fs), Ss = Es = cs = 0, Hs = zs;
                          for (var xs = 0; 286 > xs; ++xs) Qs[xs] = 0;
                          for (xs = 0; 30 > xs; ++xs) Ws[xs] = 0
                        }
                        var Ls = 2,
                          Ts = 0,
                          ls = Bs,
                          As = ns - Is & 32767;
                        if (ks > 2 && Ks == Zs(zs - As))
                          for (var fs = Math.min(os, ks) - 1, Rs = Math.min(32767, zs), ys = Math.min(258, ks); Rs >= As && --ls && ns != Is;) {
                            if (ss[zs + Ls] == ss[zs + Ls - As]) {
                              for (var Cs = 0; ys > Cs && ss[zs + Cs] == ss[zs + Cs - As]; ++Cs);
                              if (Cs > Ls) {
                                if (Ls = Cs, Ts = As, Cs > fs) break;
                                var es = Math.min(As, Cs - 2),
                                  hs = 0;
                                for (xs = 0; es > xs; ++xs) {
                                  var Ns = zs - As + xs + 32768 & 32767,
                                    us = Ns - is[Ns] + 32768 & 32767;
                                  us > hs && (hs = us, Is = Ns)
                                }
                              }
                            }
                            As += (ns = Is) - (Is = is[ns]) + 32768 & 32767
                          }
                        if (Ts) {
                          Us[Ss++] = 268435456 | VF[Ls] << 18 | wF[Ts];
                          var Vs = 31 & VF[Ls],
                            ws = 31 & wF[Ts];
                          cs += CF[Vs] + eF[ws], ++Qs[257 + Vs], ++Ws[ws], ps = zs + Ls, ++Es
                        } else Us[Ss++] = ss[zs], ++Qs[ss[zs]]
                      }
                    }
                    Fs = Bz(ss, vs, Ys, Us, Qs, Ws, cs, Ss, Hs, zs - Hs, Fs)
                  }
                return bz(gs, 0, Ps + Yz(Fs) + 8)
              }(Ys = ss, null == (bs = Ms).level ? 6 : bs.level, null == bs.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ys.length)))) : 12 + bs.mem, gs, 0, !0)),
              Fs = vs.length;
            return function(ss, Ms) {
              var qs = Ms.filename;
              if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > Ms.level ? 4 : 9 == Ms.level ? 2 : 0, ss[9] = 3, 0 != Ms.mtime && iz(ss, 4, Math.floor(new Date(Ms.mtime || Date.now()) / 1e3)), qs) {
                ss[3] = 8;
                for (var Ps = 0; qs.length >= Ps; ++Ps) ss[Ps + 10] = qs.charCodeAt(Ps)
              }
            }(vs, Ms), iz(vs, Fs - 8, qs.d()), iz(vs, Fs - 4, Ps), vs
          }(function(ss) {
            var Ms = ss.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
            for (var qs = new fF(ss.length + (ss.length >>> 1)), Ps = 0, as = function(ss) {
                qs[Ps++] = ss
              }, Ys = 0; Ms > Ys; ++Ys) {
              if (Ps + 5 > qs.length) {
                var bs = new fF(Ps + 8 + (Ms - Ys << 1));
                bs.set(qs), qs = bs
              }
              var gs = ss.charCodeAt(Ys);
              128 > gs ? as(gs) : 2048 > gs ? (as(192 | gs >>> 6), as(128 | 63 & gs)) : gs > 55295 && 57344 > gs ? (as(240 | (gs = 65536 + (1047552 & gs) | 1023 & ss.charCodeAt(++Ys)) >>> 18), as(128 | gs >>> 12 & 63), as(128 | gs >>> 6 & 63), as(128 | 63 & gs)) : (as(224 | gs >>> 12), as(128 | gs >>> 6 & 63), as(128 | 63 & gs))
            }
            return bz(qs, 0, Ps)
          }(lv(Ms)), {
            mtime: 0
          });
          return {
            contentType: Gz,
            body: ss.buffer.slice(ss.byteOffset, ss.byteOffset + ss.byteLength),
            estimatedSize: ss.byteLength
          }
        }
        if (qs === iF.Base64) {
          const ss = function(ss) {
              return ss ? btoa(encodeURIComponent(ss).replace(/%([0-9A-F]{2})/g, ((ss, Ms) => String.fromCharCode(parseInt(Ms, 16))))) : ss
            }(lv(Ms)),
            qs = (ss => "data=" + encodeURIComponent("string" == typeof ss ? ss : lv(ss)))(ss);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: qs,
            estimatedSize: new Blob([qs]).size
          }
        }
        const Ps = lv(Ms);
        return {
          contentType: "application/json",
          body: Ps,
          estimatedSize: new Blob([Ps]).size
        }
      },
      cz = ss => {
        const Ms = () => "sendBeacon" === ss.transport ? {
          url: Wz(ss.url, {
            compression: iF.Base64
          }),
          encodedBody: Ez(Ga(Ga({}, ss), {}, {
            compression: iF.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Qz(ss.url, "compression"),
          encodedBody: Ez(Ga(Ga({}, ss), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let qs;
        try {
          qs = Ez(ss)
        } catch (qs) {
          if (GY(ss.compression, fv(ss.url, "compression"))) return lb.error("Failed to gzip request body, sending uncompressed payload", qs), Ms();
          throw qs
        }
        return qs && GY(ss.compression, fv(ss.url, "compression")) && !((Ps = qs.body) instanceof ArrayBuffer ? tY(new Uint8Array(Ps)) : ArrayBuffer.isView(Ps) && tY(new Uint8Array(Ps.buffer, Ps.byteOffset, Ps.byteLength))) ? (Uz = !0, Ms()) : {
          url: ss.url,
          encodedBody: qs
        };
        var Ps
      },
      Sz = ss => {
        try {
          return cz(ss)
        } catch (Ys) {
          var Ms;
          return lb.error(Ys), void(null === (Ms = ss.callback) || void 0 === Ms || Ms.call(ss, {
            statusCode: 0,
            error: Ys
          }))
        }
      },
      pz = function() {
        var ss = hq((function*(ss) {
          const Ms = yield function(ss) {
            return cY.apply(this, arguments)
          }(lv(ss.data), Ys.DEBUG, {
            rethrow: !0
          });
          if (!Ms) return ss;
          const qs = yield Ms.arrayBuffer();
          return Ga(Ga({}, ss), {}, {
            _encodedBody: {
              contentType: Gz,
              body: qs,
              estimatedSize: qs.byteLength
            }
          })
        }));
        return function(Ms) {
          return ss.apply(this, arguments)
        }
      }(),
      Hz = /Failed to fetch|NetworkError|Load failed/i,
      Kz = ss => "TypeError" === (null == ss ? void 0 : ss.name) && Hz.test((null == ss ? void 0 : ss.message) || ""),
      nz = ss => {
        try {
          const Ms = function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ss || !ss) return;
            const qs = ss.trim(),
              Ps = /^\d+\s*,/.test(qs) ? qs.slice(0, qs.indexOf(",")).trim() : qs;
            if (/^\d+$/.test(Ps)) {
              const ss = 1e3 * Math.min(Number(Ps), 300);
              return ss > 0 ? ss : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Ps)) return;
            const as = /^\w{3} \w{3} /.test(Ps) ? Ps + " GMT" : Ps,
              Ys = Date.parse(as) - Ms;
            return Number.isFinite(Ys) && Ys > 0 ? Math.min(Ys, ga) : void 0
          }(ss());
          return Eq(Ms) ? void 0 : Math.min(Ms, 3e4)
        } catch (ss) {
          return
        }
      },
      Iz = ss => {
        const Ms = Sz(ss);
        if (!Ms) return;
        const qs = new aq;
        tz.set(qs, !0);
        const {
          url: Ps,
          encodedBody: as
        } = Ms;
        qs.open(ss.method || "GET", Ps, !0);
        const {
          contentType: Ys,
          body: bs
        } = null != as ? as : {};
        Rb(ss.headers, (function(ss, Ms) {
          qs.setRequestHeader(Ms, ss)
        })), Ys && qs.setRequestHeader("Content-Type", Ys), ss.timeout && (qs.timeout = ss.timeout), qs.onreadystatechange = () => {
          if (4 === qs.readyState) {
            var Ms;
            const Ps = {
              statusCode: qs.status,
              text: qs.responseText
            };
            if (200 === qs.status) try {
              Ps.json = JSON.parse(qs.responseText)
            } catch (ss) {}
            null === (Ms = ss.callback) || void 0 === Ms || Ms.call(ss, Ps, nz((() => qs.getResponseHeader("Retry-After"))))
          }
        }, qs.send(bs)
      },
      kz = ss => {
        const Ms = Sz(ss);
        if (!Ms) return;
        const {
          url: qs,
          encodedBody: Ps
        } = Ms, {
          contentType: as,
          body: Ys,
          estimatedSize: bs
        } = null != Ps ? Ps : {}, gs = new Headers;
        Rb(ss.headers, (function(ss, Ms) {
          gs.append(Ms, ss)
        })), as && gs.append("Content-Type", as);
        let vs = null,
          Fs = !1;
        if (Yq) {
          const Ms = new Yq;
          vs = {
            signal: Ms.signal,
            timeout: setTimeout((() => {
              Fs = !0;
              try {
                Ms.abort(Xa("AbortError", "PostHog request timed out" + ((qs = ss.timeout) ? ` after ${qs}ms` : "")))
              } catch (ss) {
                Xs(ss)
              }
              var qs
            }), ss.timeout)
          }
        }
        let zs = !1;
        const Xs = Ms => {
          var qs;
          zs || (zs = !0, Fs && "AbortError" === (null == Ms ? void 0 : Ms.name) || Kz(Ms) ? lb.warn(Ms) : lb.error(Ms), null === (qs = ss.callback) || void 0 === qs || qs.call(ss, {
            statusCode: 0,
            error: Ms
          }))
        };
        let ds = 0;
        const os = () => {
          Zz -= ds, ds = 0, vs && clearTimeout(vs.timeout)
        };
        try {
          const Ms = Ga({
              method: (null == ss ? void 0 : ss.method) || "GET",
              headers: gs,
              referrerPolicy: "strict-origin",
              body: Ys,
              signal: null == vs ? void 0 : vs.signal
            }, ss.fetchOptions),
            Ps = null != bs ? bs : Eq(Ys) ? 0 : void 0;
          Ms.keepalive = "POST" === Ms.method && !ss._keepaliveDisabled && !1 !== Ms.keepalive && Ms.body === Ys && !Eq(Ps) && Ps >= 0 && 52428.8 > Zz + Ps, Ms.keepalive && (ds = Ps, Zz += ds), Pq(qs, Ms).then((Ms => Ms.text().then((qs => {
            var Ps;
            if (zs) return;
            const as = {
              statusCode: Ms.status,
              text: qs
            };
            if (200 === Ms.status) try {
              as.json = JSON.parse(qs)
            } catch (ss) {
              lb.error(ss)
            }
            zs = !0, os(), null === (Ps = ss.callback) || void 0 === Ps || Ps.call(ss, as, nz((() => Ms.headers.get("Retry-After"))))
          })))).catch((ss => {
            os(), Xs(ss)
          })).finally(os)
        } catch (ss) {
          os(), Xs(ss)
        }
      },
      xz = ss => {
        try {
          var Ms;
          const {
            url: qs,
            encodedBody: Ps
          } = cz(ss), {
            contentType: as,
            body: Ys,
            estimatedSize: bs
          } = null != Ps ? Ps : {};
          if (!Ys) return;
          const gs = Ys instanceof Blob ? Ys : new Blob([Ys], {
            type: as
          });
          if (sq.sendBeacon(qs, gs)) return;
          const vs = Zq(ss.data) ? ss.data : null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.batch;
          if (Zq(vs) && vs.length > 1 && (null != bs ? bs : 0) > 16384) {
            const Ms = Math.ceil(vs.length / 2),
              qs = Ms => Zq(ss.data) ? Ms : Ga(Ga({}, ss.data), {}, {
                batch: Ms
              });
            return xz(Ga(Ga({}, ss), {}, {
              data: qs(vs.slice(0, Ms))
            })), void xz(Ga(Ga({}, ss), {}, {
              data: qs(vs.slice(Ms))
            }))
          }
          lb.warn(`Beacon of ~${null!=bs?bs:0} bytes was rejected by the browser, falling back to ${Pq?"fetch":"XHR"}`), Pq ? kz(Ga(Ga({}, ss), {}, {
            _keepaliveDisabled: !0
          })) : Iz(ss)
        } catch (ss) {
          lb.warn("Beacon send failed", ss)
        }
      },
      Lz = (ss, Ms, qs, Ps) => {
        const as = "query" === Ps ? "POST" === Ms ? "sent_at" : "_" : void 0;
        return Wz(qs === iF.GZipJS ? Qz(ss, "compression") : ss, Ga(Ga({}, as ? {
          [as]: Date.now().toString()
        } : {}), qs === iF.GZipJS ? {} : {
          compression: qs
        }))
      },
      Tz = (() => {
        const ss = [];
        return Pq && ss.push({
          transport: "fetch",
          method: kz
        }), aq && ss.push({
          transport: "XHR",
          method: Iz
        }), (null == sq ? void 0 : sq.sendBeacon) && ss.push({
          transport: "sendBeacon",
          method: xz
        }), ss
      })();
    let lz = !Dz && -1 === (null == gq ? void 0 : gq.indexOf("MSIE")) && -1 === (null == gq ? void 0 : gq.indexOf("Mozilla"));

    function Az(ss, Ms, qs) {
      var Ps, as, Ys;
      qs && (Ms = Ga(Ga({}, Ms), {}, {
        callback: ss => qs(ss)
      })), ss.__loaded ? lz ? ss.__request_queue.push(Ms) : ss.rateLimiter.isServerRateLimited(Ms.batchKey) ? Ms.fireCallbackOnDrop && (null === (as = Ms.callback) || void 0 === as || as.call(Ms, {
        statusCode: 429
      })) : (Ms.transport = Ms.transport || ss.config.api_transport, Ms.headers = Ga(Ga({}, ss.config.request_headers), Ms.headers), Ms.compression = "best-available" === Ms.compression ? null !== (Ps = ss.compression) && void 0 !== Ps ? Ps : Ms.compressionFallback : Ms.compression, (Eq(ss.config.disable_beacon) ? ss.config.__preview_disable_beacon : ss.config.disable_beacon) && (Ms.disableTransport = ["sendBeacon"]), Ms.fetchOptions = Ms.fetchOptions || ss.config.fetch_options, ((ss, Ms) => {
        var qs, Ps, as;
        const Ys = Ga(Ga({}, ss), {}, {
          callback: null != Ms ? Ms : Ms => {
            var qs;
            return null === (qs = ss.callback) || void 0 === qs ? void 0 : qs.call(ss, Ms)
          }
        });
        Ys.timeout = Ys.timeout || 6e4;
        const bs = null !== (qs = Ys.transport) && void 0 !== qs ? qs : "fetch";
        "sendBeacon" === bs && Eq(Ys.compression) && Ys.data && (Ys.compression = iF.Base64), "POST" === Ys.method && Ys.data && ("capture-body" === Ys.timestampMode ? Ys.data = (ss => {
          var Ms, qs;
          const Ps = (Zq(ss) ? ss : [ss]).map((ss => Ga(Ga({}, ss), ss.timestamp instanceof Date && !isNaN(ss.timestamp.getTime()) ? {
              timestamp: ss.timestamp.toISOString()
            } : {}))),
            as = Ps[0];
          return {
            api_key: null !== (Ms = null == as || null === (qs = as.properties) || void 0 === qs ? void 0 : qs.token) && void 0 !== Ms ? Ms : null == as ? void 0 : as.token,
            batch: Ps,
            sent_at: (new Date).toISOString()
          }
        })(Ys.data) : "body" === Ys.timestampMode && (Ys.data = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Zq(ss) ? ss.map((ss => Ga(Ga({}, ss), {}, {
            sent_at: Ms
          }))) : Ga(Ga({}, ss), {}, {
            sent_at: Ms
          })
        }(Ys.data))), Ys.url = Lz(Ys.url, Ys.method, Ys.compression, Ys.timestampMode);
        const gs = Tz.filter((ss => !Ys.disableTransport || !ss.transport || !Ys.disableTransport.includes(ss.transport))),
          vs = null !== (Ps = null === (as = function(ss, Ms) {
            for (let qs = 0; ss.length > qs; qs++)
              if (Ms(ss[qs])) return ss[qs]
          }(gs, (ss => ss.transport === bs))) || void 0 === as ? void 0 : as.method) && void 0 !== Ps ? Ps : gs[0].method;
        if (!vs) throw new Error("No available transport method");
        const Fs = ss => {
          try {
            vs(ss)
          } catch (ss) {
            var Ms;
            Kz(ss) ? lb.warn(ss) : lb.error(ss), null === (Ms = Ys.callback) || void 0 === Ms || Ms.call(Ys, {
              statusCode: 0,
              error: ss
            })
          }
        };
        "sendBeacon" !== bs && !Ys.preferSyncCompression && Ys.data && Ys.compression === iF.GZipJS && bq && "undefined" != typeof Promise && !Uz ? pz(Ys).then((ss => {
          Fs(ss)
        })).catch((Ms => {
          if (ZY(Ms)) return Uz = !0, void Fs(Ga(Ga({}, Ys), {}, {
            compression: void 0,
            url: Lz(ss.url, ss.method, void 0, ss.timestampMode)
          }));
          (ss => {
            if (!ss || "object" != typeof ss) return !1;
            const Ms = "name" in ss ? String(ss.name) : "";
            return ZY(ss) || Ms === DY
          })(Ms) && (Uz = !0), Fs(Ys)
        })) : Fs(Ys)
      })(Ms, ((Ps, as) => {
        var Ys, bs, gs;
        ss.rateLimiter.checkForLimiting(Ps), 400 > Ps.statusCode || null === (Ys = (bs = ss.config).on_request_error) || void 0 === Ys || Ys.call(bs, Ps), qs ? qs(Ps, as) : null === (gs = Ms.callback) || void 0 === gs || gs.call(Ms, Ps)
      }))) : Ms.fireCallbackOnDrop && (null === (Ys = Ms.callback) || void 0 === Ys || Ys.call(Ms, {
        statusCode: 0
      }))
    }
    var fz = class {
      constructor(ss, Ms) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = wq((null == Ms ? void 0 : Ms.flush_interval_ms) || 3e3, 250, 5e3, lb.createLogger("flush interval"), 3e3), this._sendRequest = ss
      }
      enqueue(ss) {
        this._queue.push(ss), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ss = this._queue.length > 0 ? this._formatQueue() : {},
          Ms = Object.values(ss);
        [...Ms.filter((ss => 0 === ss.url.indexOf("/e"))), ...Ms.filter((ss => 0 !== ss.url.indexOf("/e")))].map((ss => {
          this._sendRequestSafely(Ga(Ga({}, ss), {}, {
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
          const ss = this._formatQueue();
          for (const Ms in ss) this._sendRequestSafely(ss[Ms])
        }
      }
      _sendRequestSafely(ss, Ms) {
        try {
          this._sendRequest(ss, Ms)
        } catch (ss) {
          lb.error(ss)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ss = {},
          Ms = {};
        Rb(this._queue, (qs => {
          var Ps;
          const as = qs,
            Ys = ((as ? as.batchKey : null) || as.url) + (as.batchGroup ? `:${as.batchGroup}` : "");
          Eq(ss[Ys]) && (ss[Ys] = Ga(Ga({}, as), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Ms[Ys] = []), null === (Ps = ss[Ys].data) || void 0 === Ps || Ps.push(as.data), as.callback && Ms[Ys].push(as.callback)
        }));
        for (const qs in Ms) {
          const Ps = Ms[qs];
          Ps.length && (ss[qs].callback = ss => {
            for (const Ms of Ps) Ms(ss)
          })
        }
        return this._queue = [], ss
      }
    };
    const Rz = ["retriesPerformedSoFar"];
    var yz = class {
        constructor(ss) {
          this._instance = ss, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Eq(jM) && "onLine" in jM.navigator) {
            if (this._areWeOnline = jM.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, wb(jM, "online", this._onlineListener), wb(jM, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ss, Ms) {
          let {
            retriesPerformedSoFar: qs
          } = ss, Ps = SY(ss, Rz);
          nq(qs) && (Ps.url = Wz(Ps.url, {
            retry_count: qs
          })), Az(this._instance, Ms ? Ga(Ga({}, Ps), {}, {
            transport: Ms
          }) : Ps, ((ss, Ms) => {
            var as;
            if (200 !== ss.statusCode && (400 > ss.statusCode || ss.statusCode >= 500)) {
              if ((0 === ss.statusCode ? 3 : 10) > (null != qs ? qs : 0)) return void this._enqueue(Ga({
                retriesPerformedSoFar: qs
              }, Ps), Ms);
              0 === ss.statusCode && lb.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=qs?qs:0} retries.`)
            }
            null === (as = Ps.callback) || void 0 === as || as.call(Ps, ss)
          }))
        }
        _enqueue(ss, Ms) {
          const qs = ss.retriesPerformedSoFar || 0;
          ss.retriesPerformedSoFar = qs + 1;
          const Ps = Math.max(function(ss) {
              const Ms = 3e3 * Math.pow(2, ss),
                qs = Ms / 2,
                Ps = Math.min(18e5, Ms),
                as = (Math.random() - .5) * (Ps - qs);
              return Math.ceil(Ps + as)
            }(qs), null != Ms ? Ms : 0),
            as = Date.now() + Ps;
          this._queue.push({
            retryAt: as,
            requestOptions: ss
          });
          let Ys = `Enqueued failed request for retry in ${Ps}`;
          navigator.onLine || (Ys += " (Browser is offline)"), lb.warn(Ys), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ss = Date.now(),
            Ms = [],
            qs = this._queue.filter((qs => ss > qs.retryAt || (Ms.push(qs), !1)));
          if (this._queue = Ms, qs.length > 0)
            for (const {
                requestOptions: Ps
              }
              of qs) this.retriableRequest(Ps)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Eq(jM) || (this._onlineListener && (jM.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (jM.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ss
            }
            of this._queue) try {
            this._instance._send_request(Ga(Ga({}, ss), {}, {
              callback: Zq(ss.data) ? void 0 : ss.callback,
              transport: "sendBeacon"
            }))
          } catch (Ps) {
            lb.error(Ps)
          }
          this._queue = []
        }
      },
      Cz = class {
        constructor(ss) {
          this._instance = ss, this._updateScrollData = () => {
            var ss, Ms, qs, Ps;
            this._context || (this._context = {});
            const as = this.scrollElement(),
              Ys = this.scrollY(),
              bs = as ? Math.max(0, as.scrollHeight - as.clientHeight) : 0,
              gs = Ys + ((null == as ? void 0 : as.clientHeight) || 0),
              vs = (null == as ? void 0 : as.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Ys), this._context.maxScrollY = Math.max(Ys, null !== (ss = this._context.maxScrollY) && void 0 !== ss ? ss : 0), this._context.maxScrollHeight = Math.max(bs, null !== (Ms = this._context.maxScrollHeight) && void 0 !== Ms ? Ms : 0), this._context.lastContentY = gs, this._context.maxContentY = Math.max(gs, null !== (qs = this._context.maxContentY) && void 0 !== qs ? qs : 0), this._context.maxContentHeight = Math.max(vs, null !== (Ps = this._context.maxContentHeight) && void 0 !== Ps ? Ps : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const ss = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), ss
        }
        startMeasuringScrollPosition() {
          wb(jM, "scroll", this._updateScrollData, {
            capture: !0
          }), wb(jM, "scrollend", this._updateScrollData, {
            capture: !0
          }), wb(jM, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ss;
          if (!this._scrollRoot) return null == jM || null === (ss = jM.document) || void 0 === ss ? void 0 : ss.documentElement;
          {
            const ss = Zq(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const qs of ss) {
              var Ms;
              const ss = null == jM || null === (Ms = jM.document) || void 0 === Ms ? void 0 : Ms.querySelector(qs);
              if (ss) return ss
            }
          }
        }
        _scrollPosition(ss) {
          var Ms, qs;
          const Ps = "y" === ss ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ss = this.scrollElement();
            return ss && ss[Ps] || 0
          }
          return jM ? "y" === ss ? jM.scrollY || jM.pageYOffset || (null === (Ms = jM.document) || void 0 === Ms || null === (Ms = Ms.documentElement) || void 0 === Ms ? void 0 : Ms.scrollTop) || 0 : jM.scrollX || jM.pageXOffset || (null === (qs = jM.document) || void 0 === qs || null === (qs = qs.documentElement) || void 0 === qs ? void 0 : qs.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const ez = ss => MF(null == ss ? void 0 : ss.config.mask_personal_data_properties, null == ss ? void 0 : ss.config.custom_personal_data_properties, null == ss ? void 0 : ss.config.disable_capture_url_hashes);
    var hz = class {
        constructor(ss, Ms, qs, Ps) {
          this._onSessionIdCallback = ss => {
            const Ms = this._getStored();
            if (Ms && Ms.sessionId === ss) return;
            const qs = {
              sessionId: ss,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [ZM]: qs
            })
          }, this._instance = ss, this._sessionIdManager = Ms, this._persistence = qs, this._sessionSourceParamGenerator = Ps || ez, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[ZM]
        }
        getSetOnceProps() {
          var ss;
          const Ms = null === (ss = this._getStored()) || void 0 === ss ? void 0 : ss.props;
          return Ms ? "r" in Ms ? qF(Ms, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Ms.referringDomain,
            $pathname: Ms.initialPathName,
            utm_source: Ms.utm_source,
            utm_campaign: Ms.utm_campaign,
            utm_medium: Ms.utm_medium,
            utm_content: Ms.utm_content,
            utm_term: Ms.utm_term
          } : {}
        }
        getSessionProps() {
          const ss = {};
          return Rb(hb(this.getSetOnceProps()), ((Ms, qs) => {
            "$current_url" === qs && (qs = "url"), ss[`$session_entry_${Jq(qs)}`] = Ms
          })), ss
        }
      },
      Nz = class {
        on(ss, Ms) {
          return this._events[ss] || (this._events[ss] = []), this._events[ss].push(Ms), () => {
            this._events[ss] = this._events[ss].filter((ss => ss !== Ms))
          }
        }
        emit(ss, Ms) {
          for (const qs of this._events[ss] || []) qs(Ms);
          for (const qs of this._events["*"] || []) qs(ss, Ms)
        }
        constructor() {
          this._events = {}
        }
      };
    const uz = Ab("[SessionId]"),
      Vz = 864e5;
    var wz = class {
      on(ss, Ms) {
        return this._eventEmitter.on(ss, Ms)
      }
      constructor(ss, Ms, qs) {
        var Ps;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Nz, this._sessionHasBeenIdleTooLong = (ss, Ms) => !(!nq(ss) || !nq(Ms)) && Math.abs(ss - Ms) > this.sessionTimeoutMs, !ss.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ss.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ss.config, this._persistence = ss.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Ms || ag, this._windowIdGenerator = qs || ag;
        const as = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * wq(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, uz.createLogger("session_idle_timeout_seconds"), 1800), ss.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + as + "_window_id", this._primary_window_exists_storage_key = "ph_" + as + "_primary_window_exists", this._canUseSessionStorage()) {
          const ss = Eg._parse(this._window_id_storage_key),
            Ms = Eg._parse(this._primary_window_exists_storage_key);
          ss && !Ms ? this._windowId = ss : Eg._remove(this._window_id_storage_key), Eg._set(this._primary_window_exists_storage_key, !0)
        }(null === (Ps = this._config.bootstrap) || void 0 === Ps ? void 0 : Ps.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ss) {
        return Eq(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ss), this._sessionId && ss(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Ms => Ms !== ss))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Eg._is_supported()
      }
      _setWindowId(ss) {
        ss !== this._windowId && (this._windowId = ss, this._canUseSessionStorage() && Eg._set(this._window_id_storage_key, ss))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Eg._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ss) {
        const Ms = this._lastPersistedActivityTimestamp;
        return !pq(Ms) && !pq(ss) && 5e3 > Math.abs(ss - Ms)
      }
      _setSessionId(ss, Ms, qs) {
        const Ps = Ms !== this._sessionActivityTimestamp,
          as = !(ss !== this._sessionId || qs !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = qs, this._sessionActivityTimestamp = Ms, this._sessionId = ss, as && !Ps || as && this._isActivityChangeBelowGranularity(Ms) || (this._lastPersistedActivityTimestamp = Ms, this._persistence.register({
          [sM]: [Ms, ss, qs]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ss;
        const Ms = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return nq(Ms) && Ms > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(sM) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ss;
        if (pq(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Ms, qs] = this._getSessionId();
        Ms === this._sessionId && qs === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [sM]: [this._sessionActivityTimestamp, null !== (ss = this._sessionId) && void 0 !== ss ? ss : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ss] = this._getSessionId(), Ms = nq(ss) ? ss : 0, qs = nq(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Ms, qs)
      }
      _isSessionIdleAfterCrossTabRefresh(ss) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ss, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ss = this._persistence.props[sM];
        return Zq(ss) && 2 === ss.length && ss.push(ss[0]), ss || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const qs = (ss => {
              const Ms = ss.replace(/-/g, "");
              if (32 !== Ms.length) throw new Error("Not a valid UUID");
              if ("7" !== Ms[12]) throw new Error("Not a UUIDv7");
              return parseInt(Ms.substring(0, 12), 16)
            })(ss);
            return qs > Ms + 6e4 ? void uz.error("Bootstrap sessionID cannot be in the future") : qs
          } catch (ss) {
            return void uz.error("Invalid sessionID in bootstrap", ss)
          }
        }(ss);
        return !Eq(qs) && (Ms ? this._pendingBootstrapSession = {
          sessionId: ss,
          sessionStartTimestamp: qs
        } : this._setSessionId(ss, (new Date).getTime(), qs), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && jM && (jM.removeEventListener(NM, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Eg._remove(this._primary_window_exists_storage_key)
        }, wb(jM, NM, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Ps = Ms || (new Date).getTime(),
          as = this._sessionId;
        if (qs) this._lastCookieSyncTimestamp = Ps;
        else if (pq(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Ps || Ps - this._lastCookieSyncTimestamp >= 1e3) {
          var Ys, bs;
          null === (Ys = (bs = this._persistence).syncCookieProperties) || void 0 === Ys || Ys.call(bs), this._lastCookieSyncTimestamp = Ps
        }
        let [, gs, vs] = this._getSessionId();
        const Fs = !Eq(as) && gs !== as,
          zs = this._freshestActivityTimestamp();
        let Xs = this._getWindowId();
        const ds = this._pendingBootstrapSession,
          os = !!ds && (ds.sessionStartTimestamp > Ps + 6e4 || Ps - ds.sessionStartTimestamp > Vz),
          Bs = ds ? os : nq(vs) && Math.abs(Ps - vs) > Vz;
        let Os = !1,
          is = Fs,
          Ds = !gs || !!ds;
        const ts = gs;
        let Gs = !Ds && !ss && this._sessionHasBeenIdleTooLong(Ps, zs);
        if (Gs && (Gs = this._isSessionIdleAfterCrossTabRefresh(Ps), Gs || uz.info("cross-tab refresh kept the session alive", {
            sessionId: gs
          }), [, gs, vs] = this._getSessionId(), Gs || (Ds = !gs || !!ds)), Ds || Gs || Bs) {
          is = !1;
          const ss = ds && !os;
          gs = ss ? ds.sessionId : this._sessionIdGenerator(), Xs = this._windowIdGenerator(), uz.info("new session ID assigned", {
            sessionId: gs,
            windowId: Xs,
            bootstrapped: !!ss,
            changeReason: {
              noSessionId: Ds,
              activityTimeout: Gs,
              sessionPastMaximumLength: Bs
            }
          }), vs = ss ? ds.sessionStartTimestamp : Ps, this._pendingBootstrapSession = void 0, Os = !0
        } else Xs || (Xs = this._windowIdGenerator(), Os = !0), is = is || gs !== ts, is && (uz.info("adopted cross-tab session id", {
          sessionId: gs,
          windowId: Xs
        }), Os = !0);
        const Zs = nq(zs) && ss && !Bs ? zs : Ps,
          Us = nq(vs) ? vs : (new Date).getTime();
        this._setWindowId(Xs), this._setSessionId(gs, Zs, Us), ss || this._resetIdleTimer();
        const Qs = {
          noSessionId: Ds,
          activityTimeout: Gs,
          sessionPastMaximumLength: Bs,
          crossTabAdoption: is
        };
        return Os && this._sessionIdChangedHandlers.forEach((ss => ss(gs, Xs, Qs))), {
          sessionId: gs,
          windowId: Xs,
          sessionStartTimestamp: Us,
          changeReason: Os ? Qs : void 0,
          lastActivityTimestamp: zs
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const ss = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: ss
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const rz = function(ss, Ms) {
      if (!ss) return !1;
      const qs = ss.userAgent;
      if (qs && Vq(qs, Ms)) return !0;
      try {
        const qs = null == ss ? void 0 : ss.userAgentData;
        if ((null == qs ? void 0 : qs.brands) && qs.brands.some((ss => Vq(null == ss ? void 0 : ss.brand, Ms)))) return !0
      } catch (ss) {}
      return !!ss.webdriver
    };

    function jz() {
      return (jz = hq((function*() {
        const ss = null == sq ? void 0 : sq.userAgentData;
        if (null == ss ? void 0 : ss.getHighEntropyValues) try {
          const Ms = yield ss.getHighEntropyValues(["model"]), qs = null == Ms ? void 0 : Ms.model;
          return cq(qs) && qs.length > 0 ? qs : void 0
        } catch (ss) {
          return void lb.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ss)
        }
      }))).apply(this, arguments)
    }

    function mz(ss, Ms) {
      let qs = `$survey_${Ms}/${ss.id}`;
      return ss.current_iteration && ss.current_iteration > 0 && (qs = `$survey_${Ms}/${ss.id}/${ss.current_iteration}`), qs
    }

    function sX(ss) {
      var Ms;
      return !!(null === (Ms = ss.conditions) || void 0 === Ms || null === (Ms = Ms.events) || void 0 === Ms || null === (Ms = Ms.values) || void 0 === Ms ? void 0 : Ms.length)
    }
    const MX = (ss, Ms) => {
        if (!(ss => {
            try {
              new RegExp(ss)
            } catch (ss) {
              return !1
            }
            return !0
          })(Ms)) return !1;
        try {
          return new RegExp(Ms).test(ss)
        } catch (ss) {
          return !1
        }
      },
      qX = ss => ss.toLowerCase(),
      PX = {
        exact: (ss, Ms) => Ms.some((Ms => ss.some((ss => Ms === ss)))),
        is_not: (ss, Ms) => Ms.every((Ms => ss.every((ss => Ms !== ss)))),
        regex: (ss, Ms) => Ms.some((Ms => ss.some((ss => MX(Ms, ss))))),
        not_regex: (ss, Ms) => Ms.every((Ms => ss.every((ss => !MX(Ms, ss))))),
        icontains: (ss, Ms) => Ms.map(qX).some((Ms => ss.map(qX).some((ss => Ms.includes(ss))))),
        not_icontains: (ss, Ms) => Ms.map(qX).every((Ms => ss.map(qX).every((ss => !Ms.includes(ss))))),
        gt: (ss, Ms) => Ms.some((Ms => {
          const qs = parseFloat(Ms);
          return !isNaN(qs) && ss.some((ss => qs > parseFloat(ss)))
        })),
        lt: (ss, Ms) => Ms.some((Ms => {
          const qs = parseFloat(Ms);
          return !isNaN(qs) && ss.some((ss => qs < parseFloat(ss)))
        }))
      };

    function aX(ss, Ms) {
      return !ss || Object.entries(ss).every((ss => {
        let [qs, Ps] = ss;
        const as = null == Ms ? void 0 : Ms[qs];
        if (null == as) return !1;
        const Ys = PX[Ps.operator];
        return !!Ys && Ys(Ps.values.map(String), [String(as)])
      }))
    }

    function YX(ss, Ms, qs) {
      return lv({
        distinct_id: ss,
        userPropertiesToSet: Ms,
        userPropertiesToSetOnce: qs
      })
    }
    const bX = "custom",
      gX = "i.posthog.com",
      vX = /^\/static\//,
      FX = ["/s/", "/e/", "/i/"];
    var zX = class {
      constructor(ss) {
        this._regionCache = {}, this.instance = ss
      }
      get apiHost() {
        const ss = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === ss ? "https://us.i.posthog.com" : ss
      }
      get flagsApiHost() {
        const ss = this.instance.config.flags_api_host;
        return ss ? ss.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var ss;
        let Ms = null === (ss = this.instance.config.ui_host) || void 0 === ss ? void 0 : ss.replace(/\/$/, "");
        return Ms || (Ms = this.apiHost.replace(`.${gX}`, ".posthog.com")), "https://app.posthog.com" === Ms ? "https://us.posthog.com" : Ms
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : bX), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ss) {
        if (!vX.test(ss)) return;
        const Ms = this.instance.config.asset_host;
        return "string" == typeof Ms && Ms.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ss) {
        const Ms = Av(ss);
        return Ms ? Ms.protocol + "//" + Ms.host + Ms.pathname : void 0
      }
      _prepareEndpoint(ss, Ms, qs) {
        if ("ui" === ss) return qs;
        let Ps = qs;
        const as = this.instance.config.rewriteRequestPath;
        if (as) {
          var Ys;
          const ss = (null === (Ys = Av(qs)) || void 0 === Ys ? void 0 : Ys.href) || qs;
          Ps = as(new URL(ss)).toString()
        }
        if (as && "api" === ss && FX.some((ss => 0 === Ms.indexOf(ss)))) {
          const ss = this._urlKey(Ps);
          if (ss) {
            const Ms = this.apiHost;
            let qs = this._ingestionEndpoints;
            (null == qs ? void 0 : qs.apiHost) === Ms && qs.rewriteRequestPath === as || (qs = {
              apiHost: Ms,
              rewriteRequestPath: as,
              urls: new Set
            }, this._ingestionEndpoints = qs), qs.urls.add(ss)
          }
        }
        return Ps
      }
      isIngestionEndpoint(ss) {
        const Ms = this._ingestionEndpoints,
          qs = this._urlKey(ss);
        return (null == Ms ? void 0 : Ms.apiHost) === this.apiHost && Ms.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!qs && Ms.urls.has(qs)
      }
      endpointFor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Ms && (Ms = "/" === Ms[0] ? Ms : `/${Ms}`), "ui" === ss) return this._prepareEndpoint(ss, Ms, this.uiHost + Ms);
        if ("flags" === ss) return this._prepareEndpoint(ss, Ms, this.flagsApiHost + Ms);
        if ("assets" === ss) {
          const qs = this._staticAssetHostOverride(Ms);
          if (qs) return this._prepareEndpoint(ss, Ms, `${qs}${Ms}`)
        }
        if (this.region === bX) return this._prepareEndpoint(ss, Ms, this.apiHost + Ms);
        const qs = gX + Ms;
        switch (ss) {
          case "assets":
            return this._prepareEndpoint(ss, Ms, `https://${this.region}-assets.${qs}`);
          case "api":
            return this._prepareEndpoint(ss, Ms, `https://${this.region}.${qs}`)
        }
      }
    };
    const XX = Ab("[Surveys]"),
      dX = ss => {
        try {
          const Ms = (ss => ((ss, Ms) => `seenSurvey_${function(ss){return ss.current_iteration&&ss.current_iteration>0?`${ss.id}_${ss.current_iteration}`:ss.id}(Ms)}`)(0, ss))(ss);
          if (localStorage.getItem(Ms)) return;
          localStorage.setItem(Ms, "true")
        } catch (ss) {
          XX.error("Failed to persist survey seen state", ss)
        }
      },
      oX = [GF, UF, ZF],
      BX = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: HF
      },
      OX = Ab("[PostHog ExternalIntegrations]"),
      JX = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var iX = class {
      constructor(ss) {
        this._instance = ss
      }
      _loadScript(ss, Ms) {
        var qs, Ps;
        null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (Ps = qs.loadExternalDependency) || void 0 === Ps || Ps.call(qs, this._instance, ss, (ss => {
          if (ss) return OX.error("failed to load script", ss);
          Ms()
        }))
      }
      startIfEnabledOrStop() {
        var ss;
        for (const [as, Ys] of Object.entries(null !== (ss = this._instance.config.integrations) && void 0 !== ss ? ss : {})) {
          var Ms, qs, Ps;
          Ys && !(null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms || null === (Ms = Ms.integrations) || void 0 === Ms ? void 0 : Ms[as]) && this._loadScript(JX[as], (() => {
            var ss;
            null === (ss = Fq.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.integrations) || void 0 === ss || null === (ss = ss[as]) || void 0 === ss || ss.start(this._instance)
          })), !Ys && (null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (qs = qs.integrations) || void 0 === qs ? void 0 : qs[as]) && (null === (Ps = Fq.__PosthogExtensions__) || void 0 === Ps || null === (Ps = Ps.integrations) || void 0 === Ps || null === (Ps = Ps[as]) || void 0 === Ps || Ps.stop())
        }
      }
    };
    const DX = "autocapture",
      tX = "featureFlags",
      GX = "logs",
      ZX = "surveys";
    var UX = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          const Ms = this._instance.persistence;
          if ("string" == typeof ss) return null == Ms ? void 0 : Ms.get_property(ss);
          const qs = {};
          for (const Ps of ss) {
            const ss = null == Ms ? void 0 : Ms.get_property(Ps);
            Eq(ss) || (qs[Ps] = ss)
          }
          return qs
        }
        set(ss, Ms) {
          var qs;
          null === (qs = this._instance.persistence) || void 0 === qs || qs.register("string" == typeof ss ? {
            [ss]: Ms
          } : ss)
        }
        remove(ss) {
          var Ms;
          null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.unregister(ss)
        }
      },
      QX = class {
        constructor(ss) {
          this.instance = ss, this._logger = lb, this.kv = new UX(ss), this.onEvent = ss => nF(this.instance._addCaptureHook(((Ms, qs) => {
            if (qs) try {
              ss({
                event: Ms,
                properties: qs.properties
              })
            } catch (ss) {
              this._logger.error("Browser extension event listener failed", ss)
            }
          }))), this.onRemoteConfig = ss => {
            const Ms = Ms => {
                try {
                  ss(Ms)
                } catch (ss) {
                  this._logger.error("Browser extension remote config listener failed", ss)
                }
              },
              qs = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Ms);
            return this.instance._lastRemoteConfig && Ms(this.instance._lastRemoteConfig), nF(qs)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var ss;
          return null !== (ss = this.instance.get_property("$device_id")) && void 0 !== ss ? ss : this.distinctId
        }
        get deviceId() {
          const ss = this.instance.get_property(Es);
          return "string" == typeof ss ? ss : void 0
        }
        get library() {
          return {
            name: Ys.LIB_NAME,
            version: Ys.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.instance.persistence) || void 0 === Ms ? void 0 : Ms.get_initial_props()) && void 0 !== ss ? ss : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ss, Ms, qs, Ps, as;
            const Ys = null === (ss = this.instance.sessionManager) || void 0 === ss ? void 0 : ss.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Ms = null == Ys ? void 0 : Ys.sessionId) && void 0 !== Ms ? Ms : "",
              windowId: null !== (qs = null == Ys ? void 0 : Ys.windowId) && void 0 !== qs ? qs : "",
              sessionStartTimestamp: null !== (Ps = null == Ys ? void 0 : Ys.sessionStartTimestamp) && void 0 !== Ps ? Ps : 0,
              lastActivityTimestamp: null !== (as = null == Ys ? void 0 : Ys.lastActivityTimestamp) && void 0 !== as ? as : 0
            }
          } catch (ss) {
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
          return Uq(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ss) {
          let Ms;
          switch (ss) {
            case tX:
            case "featureFlagsCommon":
              Ms = this.instance.featureFlags;
              break;
            case GX:
              Ms = this.instance.logs;
              break;
            case ZX:
              Ms = this.instance.surveys;
              break;
            case DX:
              Ms = this.instance.autocapture
          }
          return Ms
        }
        capture(ss, Ms, qs) {
          qs ? this.instance.capture(ss, Ms, {
            timestamp: qs.timestamp,
            uuid: qs.uuid,
            $set: qs.set,
            $set_once: qs.setOnce
          }) : this.instance.capture(ss, Ms)
        }
        registerDynamicEventProperties(ss) {
          return nF(this.instance._registerExtensionEventProperties(ss))
        }
        sendRequest(ss) {
          var Ms = this;
          return hq((function*(ss) {
            let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Ps;
            const as = null !== (Ps = qs.target) && void 0 !== Ps ? Ps : "api",
              Ys = Ms.instance.requestRouter.endpointFor(as, ss),
              bs = "api" === as && "/i/v1/logs" === ss,
              gs = {
                method: qs.method,
                url: qs.query ? Wz(Ys, qs.query) : Ys,
                data: qs.body,
                headers: qs.headers,
                timeout: qs.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: qs.transport,
                compression: qs.compression,
                compressionFallback: "flags" === qs.target && "best-available" === qs.compression ? Xq.Base64 : void 0,
                timestampMode: qs.sentAt
              };
            return bs && (gs.batchKey = "logs"), "sendBeacon" === qs.transport ? (Ms.instance._send_request(gs), {
              statusCode: 202
            }) : new Promise((ss => {
              gs.callback = ss, Ms.instance._send_request(gs)
            }))
          })).apply(this, arguments)
        }
      };
    const WX = {};
    let EX = 0;
    const cX = () => {},
      SX = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      pX = "Surveys module not available",
      HX = "sanitize_properties is deprecated. Use before_send instead",
      KX = "Invalid value for property_denylist config: ",
      nX = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      IX = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      kX = ss => "$" === ss.charAt(0) && !Bq(IX, ss),
      xX = /^[A-Za-z0-9_-]{1,400}$/,
      LX = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      TX = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      lX = ["token", "distinct_id", pM],
      AX = "posthog",
      fX = ss => {
        const Ms = {};
        return ss && "unset" !== ss ? ("2025-11-30" > ss || (Ms.strictMinimumDuration = !0), "2026-05-30" > ss || (Ms.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ss || (Ms.streamNetworkBody = !0), "2026-08-30" > ss || (Ms.captureJsonLd = !0), Ms) : Ms
      },
      RX = ss => {
        var Ms;
        return Ga({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Vb(null == Mq ? void 0 : Mq.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: cX,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != ss ? ss : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: qq && cq(null == qq ? void 0 : qq.search) && -1 !== qq.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == jM || null === (Ms = jM.location) || void 0 === Ms ? void 0 : Ms.protocol),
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
          on_request_error(ss) {
            lb.error("Bad HTTP status: " + ss.statusCode + " " + ss.text)
          },
          get_device_id: ss => ss,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: hM,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: cX
        }, (ss => ({
          rageclick: ss && ss >= "2026-05-30" ? {
            content_ignorelist: Ng,
            ignore_text_selection: !0
          } : !ss || "2025-11-30" > ss || {
            content_ignorelist: !0
          },
          capture_pageview: !ss || "2025-05-24" > ss || "history_change",
          session_recording: fX(ss),
          external_scripts_inject_target: ss && ss >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ss && ss >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ss && ss >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ss || "2026-05-30" > ss),
          detect_google_search_app: !(!ss || "2026-05-30" > ss),
          disable_capture_url_hashes: !(!ss || "2026-06-25" > ss),
          cookieWinsOnConflict: !(!ss || "unset" === ss || "2026-08-29" > ss)
        }))(ss))
      },
      yX = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      CX = ss => {
        const Ms = {};
        for (const [as, Ys] of yX) Eq(ss[as]) || (Ms[Ys] = ss[as]);
        const qs = yb({}, Ms, ss),
          Ps = ss.__preview_external_dependency_versioned_paths;
        return Eq(Ps) || (Eq(ss.strict_script_versioning) && (qs.strict_script_versioning = !!Ps), cq(Ps) && Eq(ss.asset_host) && (qs.asset_host = Ps)), Zq(ss.property_blacklist) && (Eq(ss.property_denylist) ? qs.property_denylist = ss.property_blacklist : Zq(ss.property_denylist) ? qs.property_denylist = [...ss.property_blacklist, ...ss.property_denylist] : lb.error(KX + ss.property_denylist)), qs
      };
    var eX = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ss) {
          lb.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ss
        }
      },
      hX = class ss {
        _removeExtension(ss) {
          if (!ss) return;
          const Ms = this._extensions.indexOf(ss); - 1 !== Ms && this._extensions.splice(Ms, 1)
        }
        _replaceExtension(ss, Ms) {
          var qs;
          return this._removeExtension(ss), this._extensions.push(Ms), null === (qs = Ms.initialize) || void 0 === qs || qs.call(Ms), Ms
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const ss = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!ss && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Ms, qs, Ps;
          ss ? (Ms = `persistence is set to '${this.config.persistence}'`, qs = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Ps = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Ms = "persistence is disabled (disable_persistence is true)", qs = "on every page load", Ps = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Ms} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${qs}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Ps}`)
        }
        _syncCookielessIdentity() {
          const ss = this.persistence;
          if (!ss || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ss.load(!0);
          const Ms = this.get_distinct_id();
          if (!Ms || "$posthog_cookieless" === Ms) {
            const Ms = this.config.get_device_id(ag());
            this.register({
              distinct_id: Ms,
              $device_id: Ms
            }), ss.set_property(GM, CM)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.featureFlags) || void 0 === Ms ? void 0 : Ms.hasLoadedFlags) && void 0 !== ss && ss
        }
        get flagsEndpointWasHit() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.featureFlags) || void 0 === Ms ? void 0 : Ms.hasLoadedFlags) && void 0 !== ss && ss
        }
        constructor() {
          var Ms;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new eX, this._personProcessingSetOncePropertiesSent = !1, this.version = Ys.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Nz, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = RX(), this.SentryIntegration = Sv, this.sentryIntegration = ss => function(ss, Ms) {
            const qs = cv(ss, Ms);
            return {
              name: Ev,
              processEvent: ss => qs(ss)
            }
          }(this, ss), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Cz(this), this.pageViewManager = new pv(this), this.rateLimiter = new TF(this), this.requestRouter = new zX(this), this.consent = new cg(this), this.externalIntegrations = new iX(this);
          const qs = null !== (Ms = ss.__defaultExtensionClasses) && void 0 !== Ms ? Ms : {};
          this.featureFlags = qs.featureFlags && new qs.featureFlags(this), this.toolbar = qs.toolbar && new qs.toolbar(this), this.surveys = qs.surveys && new qs.surveys(this), this.conversations = qs.conversations && new qs.conversations(this), this.logs = qs.logs && new qs.logs(this), this.metrics = qs.metrics && new qs.metrics(this), this.experiments = qs.experiments && new qs.experiments(this), this.exceptions = qs.exceptions && new qs.exceptions(this), this.people = {
            set: (ss, Ms, qs) => {
              const Ps = cq(ss) ? {
                [ss]: Ms
              } : ss;
              this.setPersonProperties(Ps), null == qs || qs({})
            },
            set_once: (ss, Ms, qs) => {
              const Ps = cq(ss) ? {
                [ss]: Ms
              } : ss;
              this.setPersonProperties(void 0, Ps), null == qs || qs({})
            }
          }, this.on("eventCaptured", (ss => lb.info(`send "${null==ss?void 0:ss.event}"`, ss)))
        }
        init(Ms, qs, Ps) {
          if (Ps && Ps !== AX) {
            var as;
            const Ys = null !== (as = WX[Ps]) && void 0 !== as ? as : new ss;
            return Ys._init(Ms, qs, Ps), WX[Ps] = Ys, WX[AX][Ps] = Ys, Ys
          }
          return this._init(Ms, qs, Ps)
        }
        _init(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            qs = arguments.length > 2 ? arguments[2] : void 0;
          var Ps, as, bs;
          const gs = cq(ss) ? ss.trim() : "";
          if (!gs) return lb.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var vs;
          if (this.__loaded) return gs !== (null === (vs = this.config) || void 0 === vs ? void 0 : vs.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${gs}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = RX(Ms.defaults), Ms.debug = this._checkLocalStorageForDebug(Ms.debug), this._originalUserConfig = Ms, this._triggered_notifs = [], Ms.person_profiles ? this._initialPersonProfilesConfig = Ms.person_profiles : Ms.process_person && (this._initialPersonProfilesConfig = Ms.process_person);
          const Fs = RX(Ms.defaults),
            zs = CX(Ms),
            Xs = yb({}, Fs, zs, {
              name: qs,
              token: gs
            });
          Qq(Fs.rageclick) && Qq(zs.rageclick) && (Xs.rageclick = yb({}, Fs.rageclick, zs.rageclick)), Qq(Fs.session_recording) && Qq(zs.session_recording) && (Xs.session_recording = yb({}, Fs.session_recording, zs.session_recording)), this.set_config(Xs), this.config.on_xhr_error && lb.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Ms.disable_compression ? void 0 : iF.GZipJS;
          const ds = this._is_persistence_disabled(),
            os = !this._inCookielessMode();
          if (this.persistence = new JF(this.config, ds, !0, os), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new JF(Ga(Ga({}, this.config), {}, {
              persistence: "sessionStorage"
            }), ds, !1, os), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !ds && Eg._is_supported()) {
            const ss = Eg._parse(this._sessionRegisteredPropertiesStorageKey);
            Zq(ss) && ss.forEach((ss => {
              cq(ss) && this._sessionRegisteredPropKeys.add(ss)
            }))
          } else Eg._remove(this._sessionRegisteredPropertiesStorageKey);
          const Bs = Ga({}, this.persistence.props),
            Os = Ga({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new fz(((ss, Ms) => this._send_retriable_request(ss, Ms)), this.config.request_queue_config), this._retryQueue = new yz(this), this.__request_queue = [];
          const is = this._inCookielessMode();
          is || (this.sessionManager = new wz(this), this.sessionPropsManager = new hz(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ss, Ms, qs) => {
            ((null == qs ? void 0 : qs.activityTimeout) || (null == qs ? void 0 : qs.sessionPastMaximumLength) || (null == qs ? void 0 : qs.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (lb.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(is)
          }), 0)) : (lb.info("Initializing extensions synchronously"), this._initExtensions(is)), Ys.DEBUG = Ys.DEBUG || this.config.debug, Ys.DEBUG && lb.info("Starting in debug mode", {
            this: this,
            config: Ms,
            thisC: Ga({}, this.config),
            p: Bs,
            s: Os
          }), this.config.identity_distinct_id && !(null === (Ps = Ms.bootstrap) || void 0 === Ps ? void 0 : Ps.distinctID) && (Ms.bootstrap = Ga(Ga({}, Ms.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Ds = null === (as = Ms.bootstrap) || void 0 === as ? void 0 : as.distinctID;
          if (this._hasStableInitialDistinctId = !!Ds && !Sq(Ds), null === (bs = Ms.bootstrap) || void 0 === bs ? void 0 : bs.distinctID) {
            const ss = Ms.bootstrap.distinctID,
              qs = this.get_distinct_id(),
              Ps = this.persistence.get_property(GM);
            if (Ms.bootstrap.isIdentifiedID && null != qs && qs !== ss && "anonymous" === Ps) this.identify(ss);
            else if (Ms.bootstrap.isIdentifiedID && null != qs && qs !== ss && "identified" === Ps) lb.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const qs = this.config.get_device_id(ag()),
                Ps = Ms.bootstrap.isIdentifiedID ? qs : ss;
              this.persistence.set_property(GM, Ms.bootstrap.isIdentifiedID ? eM : CM), this.register({
                distinct_id: ss,
                $device_id: Ps
              })
            }
          }
          if (is) this.register_once({
            distinct_id: SM,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ss = this.config.get_device_id(ag());
            this.register_once({
              distinct_id: ss,
              $device_id: ss
            }, ""), this.persistence.set_property(GM, CM)
          }
          return wb(jM, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), wb(jM, "pageshow", (() => {
            var ss;
            this._isPageUnloading = !1, this._isShutdown || null === (ss = this._retryQueue) || void 0 === ss || ss.resume()
          })), Ms.segment ? Wv(this, (() => this._loaded())) : this._loaded(), Uq(this.config._onCapture) && this.config._onCapture !== cX && (lb.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ss => this.config._onCapture(ss.event, ss)))), this.config.ip && lb.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return jz.apply(this, arguments)
          }().then((ss => {
            ss && this.register({
              [cs]: ss
            })
          })).catch(cX), this
        }
        _isSharedExtension(ss) {
          const Ms = ss;
          return cq(Ms.name) && Uq(Ms.setup)
        }
        _enrollExtension(ss, Ms) {
          var qs = this;
          this._isSharedExtension(ss) ? Ms.push(hq((function*() {
            try {
              yield ss.setup(qs._getBrowserClientAdapter())
            } catch (qs) {
              lb.error(`Failed to set up extension "${ss.name}"`, qs);
              try {
                var Ms;
                yield null === (Ms = ss.dispose) || void 0 === Ms ? void 0 : Ms.call(ss)
              } catch (Ms) {
                lb.error(`Failed to dispose extension "${ss.name}"`, Ms)
              }
            }
          }))) : this._extensions.push(ss)
        }
        _enrollFeatureFlags() {
          var Ms, qs, Ps, as = this;
          const Ys = null !== (Ms = null === (qs = this.config.__extensionClasses) || void 0 === qs ? void 0 : qs.featureFlags) && void 0 !== Ms ? Ms : null === (Ps = ss.__defaultExtensionClasses) || void 0 === Ps ? void 0 : Ps.featureFlags;
          var bs, gs, vs;
          if (Ys)
            if (this.featureFlags && this.featureFlags instanceof Ys || (null === (bs = this._featureFlagsReloadingUnsubscribe) || void 0 === bs || bs.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Ys(this)), Uq(this.featureFlags.onReloading) && Uq(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ss = this.featureFlags;
                hq((function*() {
                  try {
                    yield ss.setup(as._getBrowserClientAdapter())
                  } catch (Ms) {
                    lb.error("Failed to set up feature flags", Ms);
                    const Ps = as._featureFlagsReloadingUnsubscribe;
                    as._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Ps || Ps()
                    } catch (ss) {
                      lb.error("Failed to unsubscribe feature flag reloading", ss)
                    }
                    try {
                      yield ss.dispose()
                    } catch (ss) {
                      lb.error("Failed to dispose feature flags", ss)
                    }
                  }
                }))()
              }
            } else null === (gs = (vs = this.featureFlags).initialize) || void 0 === gs || gs.call(vs)
        }
        _initExtensions(Ms) {
          const qs = performance.now(),
            Ps = Ga(Ga({}, ss.__defaultExtensionClasses), this.config.__extensionClasses),
            as = [];
          var Ys, bs, gs, vs, Fs, zs, Xs, ds;
          Ps.exceptions && this._extensions.push(this.exceptions = null !== (Ys = this.exceptions) && void 0 !== Ys ? Ys : new Ps.exceptions(this)), Ps.historyAutocapture && this._extensions.push(this.historyAutocapture = new Ps.historyAutocapture(this)), Ps.tracingHeaders && this._extensions.push(this.tracingHeaders = new Ps.tracingHeaders(this)), Ps.siteApps && this._extensions.push(this.siteApps = new Ps.siteApps(this)), Ps.sessionRecording && !Ms && this._extensions.push(this.sessionRecording = new Ps.sessionRecording(this)), this.config.disable_scroll_properties || as.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Ps.autocapture && this._enrollExtension(this.autocapture = new Ps.autocapture(this), as), Ps.surveys && this._enrollExtension(this.surveys = null !== (bs = this.surveys) && void 0 !== bs ? bs : new Ps.surveys(this), as), Ps.logs && this._enrollExtension(this.logs = null !== (gs = this.logs) && void 0 !== gs ? gs : new Ps.logs(this), as), Ps.metrics && this._extensions.push(this.metrics = null !== (vs = this.metrics) && void 0 !== vs ? vs : new Ps.metrics(this)), Ps.conversations && this._extensions.push(this.conversations = null !== (Fs = this.conversations) && void 0 !== Fs ? Fs : new Ps.conversations(this)), Ps.productTours && this._extensions.push(this.productTours = new Ps.productTours(this)), Ps.heatmaps && this._extensions.push(this.heatmaps = new Ps.heatmaps(this)), Ps.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Ps.webVitalsAutocapture(this)), Ps.exceptionObserver && this._extensions.push(this.exceptionObserver = new Ps.exceptionObserver(this)), Ps.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Ps.deadClicksAutocapture(this, Zv)), Ps.toolbar && this._extensions.push(this.toolbar = null !== (zs = this.toolbar) && void 0 !== zs ? zs : new Ps.toolbar(this)), Ps.experiments && this._extensions.push(this.experiments = null !== (Xs = this.experiments) && void 0 !== Xs ? Xs : new Ps.experiments(this)), Ps.webMCP && this._extensions.push(this.webMCP = null !== (ds = this.webMCP) && void 0 !== ds ? ds : new Ps.webMCP(this)), this._extensions.forEach((ss => {
            ss.initialize && as.push((() => {
              var Ms;
              null === (Ms = ss.initialize) || void 0 === Ms || Ms.call(ss)
            }))
          })), as.push((() => {
            if (this._pendingRemoteConfig) {
              const ss = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Ms => {
                var qs;
                return null === (qs = Ms.onRemoteConfig) || void 0 === qs ? void 0 : qs.call(Ms, ss)
              }))
            }
          })), this._processInitTaskQueue(as, qs)
        }
        _processInitTaskQueue(ss, Ms) {
          for (; ss.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Ms >= 30 && ss.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ss, Ms)
            }), 0));
            const qs = ss.shift();
            if (qs) try {
              qs()
            } catch (ss) {
              lb.error("Error initializing extension:", ss)
            }
          }
          const qs = Math.round(performance.now() - Ms);
          this.register_for_session({
            [HM]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [KM]: qs
          }), this.config.__preview_deferred_init_extensions && lb.info(`PostHog extensions initialized (${qs}ms)`)
        }
        _onRemoteConfig(ss) {
          if (!Mq || !Mq.body) return lb.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ss)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ss), this._lastRemoteConfig = ss, this.compression = void 0, ss.ok) {
            var Ms;
            const qs = ss.config;
            qs.supportedCompression && !this.config.disable_compression && (this.compression = Bq(qs.supportedCompression, iF.GZipJS) ? iF.GZipJS : Bq(qs.supportedCompression, iF.Base64) ? iF.Base64 : void 0), (null === (Ms = qs.analytics) || void 0 === Ms ? void 0 : Ms.endpoint) && (this.analyticsDefaultEndpoint = qs.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : hM
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ss), this._extensions.forEach((Ms => {
            var qs;
            return null === (qs = Ms.onRemoteConfig) || void 0 === qs ? void 0 : qs.call(Ms, ss)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ss) {
            lb.critical("`loaded` function failed", ss)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == qq ? void 0 : qq.hostname)) {
            const ss = qq.hostname,
              Ms = this.config.internal_or_test_user_hostname;
            ("string" == typeof Ms ? ss === Ms : Ms.test(ss)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new AF(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ss;
          this.is_capturing() && this.config.request_batching && (null === (ss = this._requestQueue) || void 0 === ss || ss.enable())
        }
        _dom_loaded() {
          this.is_capturing() && fb(this.__request_queue, (ss => this._send_retriable_request(ss))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ss, Ms, qs, Ps, as, Ys;
          this._isPageUnloading = !0, null === (ss = this.surveys) || void 0 === ss || null === (Ms = ss.handlePageUnload) || void 0 === Ms || Ms.call(ss), null === (qs = this.metrics) || void 0 === qs || qs.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(VM), null === (Ps = this.logs) || void 0 === Ps || Ps.flushLogs("sendBeacon"), null === (as = this._requestQueue) || void 0 === as || as.unload(), null === (Ys = this._retryQueue) || void 0 === Ys || Ys.unload()) : this._shouldCapturePageleave() && this.capture(VM, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ss) {
          Az(this, ss)
        }
        _send_retriable_request(ss, Ms) {
          this._retryQueue ? this._retryQueue.retriableRequest(ss, Ms) : this._send_request(Ms ? Ga(Ga({}, ss), {}, {
            transport: Ms
          }) : ss)
        }
        _execute_array(ss) {
          EX++;
          try {
            let Ms;
            const qs = [],
              Ps = [],
              as = [];
            fb(ss, (ss => {
              if (ss)
                if (Ms = ss[0], Zq(Ms)) as.push(ss);
                else if (Uq(ss)) try {
                ss.call(this)
              } catch (Ms) {
                lb.error("Error executing queued PostHog call", ss, Ms)
              } else Zq(ss) && "alias" === Ms ? qs.push(ss) : Zq(ss) && -1 !== Ms.indexOf("capture") && Uq(this[Ms]) ? as.push(ss) : Ps.push(ss)
            }));
            const Ys = function(ss, Ms) {
              fb(ss, (function(ss) {
                try {
                  if (Zq(ss[0])) {
                    let qs = Ms;
                    Rb(ss, (function(ss) {
                      qs = qs[ss[0]].apply(qs, ss.slice(1))
                    }))
                  } else Ms[ss[0]].apply(Ms, ss.slice(1))
                } catch (Ms) {
                  lb.error("Error executing queued PostHog call", ss, Ms)
                }
              }))
            };
            Ys(qs, this), Ys(Ps, this), Ys(as, this)
          } finally {
            EX--
          }
        }
        push(Ms) {
          if (EX > 0 && Zq(Ms) && cq(Ms[0])) {
            const qs = ss.prototype[Ms[0]];
            Uq(qs) && qs.apply(this, Ms.slice(1))
          } else this._execute_array([Ms])
        }
        get _facebookClickIdChannel() {
          return {
            property: Hs,
            persistenceKey: Ks,
            cookieName: "_fbc",
            pattern: LX,
            register: (ss, Ms) => {
              var qs;
              return null === (qs = this.persistence) || void 0 === qs ? void 0 : qs.register({
                [Ks]: {
                  value: ss,
                  delivered: Ms
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(Ks)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: ns,
            persistenceKey: Is,
            cookieName: "_fbp",
            pattern: TX,
            register: (ss, Ms) => {
              var qs;
              return null === (qs = this.persistence) || void 0 === qs ? void 0 : qs.register({
                [Is]: {
                  value: ss,
                  delivered: Ms
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(Is)
            }
          }
        }
        _getPersistedMetaIdentifier(ss) {
          var Ms;
          const qs = null === (Ms = this.persistence) || void 0 === Ms ? void 0 : Ms.get_property(ss.persistenceKey);
          return cq(qs) && ss.pattern.test(qs) ? {
            value: qs,
            delivered: !1
          } : Qq(qs) && cq(qs.value) && ss.pattern.test(qs.value) ? {
            value: qs.value,
            delivered: !0 === qs.delivered
          } : void 0
        }
        _storeMetaIdentifier(ss, Ms, qs) {
          return Ms === (null == qs ? void 0 : qs.value) ? {
            value: Ms,
            pending: !qs.delivered
          } : (ss.register(Ms, !1), {
            value: Ms,
            pending: !0
          })
        }
        _readMetaCookie(ss) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Ms = jb(ss.cookieName);
          return cq(Ms) && ss.pattern.test(Ms) ? Ms : void 0
        }
        _updateFacebookClickId(ss, Ms, qs, Ps) {
          if (!this.persistence) return;
          const as = this._facebookClickIdChannel;
          this.persistence.refreshKey(as.persistenceKey);
          const Ys = this._getPersistedMetaIdentifier(as);
          if (Ps) return void as.unregister();
          if (qs) return cq(Ms) && LX.test(Ms) ? this._storeMetaIdentifier(as, Ms, Ys) : void as.unregister();
          const bs = cq(ss) && xX.test(ss) ? ss : void 0,
            gs = this._readMetaCookie(as);
          return gs && ((ss, Ms, qs) => {
            const Ps = ss.split(".");
            if (Ms) return Ps[3] === Ms;
            if (!qs) return !0;
            const as = qs.value.split(".");
            return Ps[3] === as[3] || Number(Ps[2]) > Number(as[2])
          })(gs, bs, Ys) ? this._storeMetaIdentifier(as, gs, Ys) : bs ? (null == Ys ? void 0 : Ys.value.split(".")[3]) === bs ? {
            value: Ys.value,
            pending: !Ys.delivered
          } : this._storeMetaIdentifier(as, `fb.1.${Date.now()}.${bs}`, Ys) : Ys ? {
            value: Ys.value,
            pending: !Ys.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ss, Ms, qs) {
          if (!this.persistence) return;
          const Ps = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Ps.persistenceKey);
          const as = this._getPersistedMetaIdentifier(Ps);
          if (qs) return void Ps.unregister();
          if (Ms) return cq(ss) && TX.test(ss) ? this._storeMetaIdentifier(Ps, ss, as) : void Ps.unregister();
          const Ys = this._readMetaCookie(Ps);
          return Ys ? this._storeMetaIdentifier(Ps, Ys, as) : as ? {
            value: as.value,
            pending: !as.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ss, Ms) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ss.persistenceKey);
          const qs = this._getPersistedMetaIdentifier(ss);
          (null == qs ? void 0 : qs.value) !== Ms || qs.delivered || ss.register(Ms, !0)
        }
        capture(ss, Ms, qs) {
          var Ps, as;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void lb.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Eq(ss) || !cq(ss)) return void lb.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ss && this._inCookielessMode()) return;
          const Ys = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Ys && !this.config.__preview_capture_bot_pageviews) return;
          const bs = (null == qs ? void 0 : qs.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == bs ? void 0 : bs.isRateLimited) return void lb.critical("This capture call is ignored due to client rate limiting.");
          let gs;
          (null == Ms ? void 0 : Ms.$current_url) && !cq(null == Ms ? void 0 : Ms.$current_url) && (lb.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Ms || delete Ms.$current_url), "$exception" !== ss || (null == qs ? void 0 : qs._originatedFromCaptureException) || lb.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (gs = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const vs = new Date,
            Fs = (null == qs ? void 0 : qs.timestamp) || vs,
            zs = za(null == qs ? void 0 : qs.uuid, ag);
          let Xs = {
            uuid: zs,
            event: ss,
            properties: this.calculateEventProperties(ss, Ms || {}, Fs, zs)
          };
          "$pageview" === ss && this.config.__preview_capture_bot_pageviews && Ys && (Xs.event = "$bot_pageview", Xs.properties.$browser_type = "bot"), bs && (Xs.properties.$lib_rate_limit_remaining_tokens = bs.remainingTokens);
          const ds = "$feature_flag_called" === ss && !1 === Xs.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == qs ? void 0 : qs.$set) && !ds && (Xs.$set = null == qs ? void 0 : qs.$set);
          const os = Qq(null == Ms ? void 0 : Ms.$set) ? Ms.$set : void 0,
            Bs = Zq(null == Ms ? void 0 : Ms.$unset) ? Ms.$unset : [],
            Os = (null == qs ? void 0 : qs.$unset) || [],
            is = ss => {
              var Ms;
              const Ps = !!(null == qs ? void 0 : qs.$set) && ss in qs.$set;
              return {
                hasProvided: Ps || !!os && ss in os,
                provided: Ps ? null == qs || null === (Ms = qs.$set) || void 0 === Ms ? void 0 : Ms[ss] : null == os ? void 0 : os[ss],
                unset: -1 !== Bs.indexOf(ss) || -1 !== Os.indexOf(ss)
              }
            },
            Ds = is(Hs),
            ts = is(ns),
            Gs = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Ds.hasProvided,
              update: this._updateFacebookClickId(null == gs ? void 0 : gs.fbclid, Ds.provided, Ds.hasProvided, Ds.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: ts.hasProvided,
              update: this._updateFacebookBrowserId(ts.provided, ts.hasProvided, ts.unset)
            }];
          for (const {
              channel: Hs,
              hasProvided: ns,
              update: Is
            }
            of Gs) Is && !0 === Xs.properties.$process_person_profile && Is.pending && !ns && !ds && (Xs.$set = Ga({
            [Hs.property]: Is.value
          }, Xs.$set));
          const Zs = null == qs ? void 0 : qs.$unset;
          Zs && (Xs.$unset = Zs);
          const Us = ds ? void 0 : this._calculate_set_once_properties(null == qs ? void 0 : qs.$set_once, ss !== rM, ss === wM);
          if (Us && (Xs.$set_once = Us), (null == qs ? void 0 : qs._noTruncate) || (Qs = this.config.properties_string_max_length, Xs = function(ss, Ms) {
              const qs = new Set;
              return function ss(Ps, as) {
                if (Ps !== Object(Ps)) return Ms ? Ms(Ps) : Ps;
                if (qs.has(Ps)) return;
                let Ys;
                if (qs.add(Ps), Zq(Ps)) Ys = [], fb(Ps, (Ms => {
                  Ys.push(ss(Ms))
                }));
                else {
                  const Ms = {};
                  Rb(lq(Ps) ? Nb(Ps) : Ps, ((Ps, as) => {
                    qs.has(Ps) || (Ms[as] = ss(Ps, as))
                  })), Ys = Ms
                }
                return Ys
              }(ss)
            }(Xs, (ss => cq(ss) ? ss.slice(0, Qs) : ss))), Xs.timestamp = Fs, Eq(null == qs ? void 0 : qs.timestamp) || (Xs.properties.$event_time_override_provided = !0, Xs.properties.$event_time_override_system_time = vs), ds && (Xs.properties = function(ss) {
              let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const qs = {},
                Ps = Ms => {
                  void 0 !== ss[Ms] && (qs[Ms] = ss[Ms])
                };
              return iY.forEach(Ps), Ms.forEach(Ps), qs
            }(Xs.properties, lX)), ss === WF || ss === EF) {
            const qs = null == Ms ? void 0 : Ms[cF],
              Ps = null == Ms ? void 0 : Ms[SF];
            dX({
              id: qs,
              current_iteration: Ps
            }), Xs.$set = Ga(Ga({}, Xs.$set), {}, {
              [mz({
                id: qs,
                current_iteration: Ps
              }, ss === EF ? "responded" : "dismissed")]: !0
            })
          } else ss === QF && (Xs.$set = Ga(Ga({}, Xs.$set), {}, {
            [pF]: (new Date).toISOString()
          }));
          var Qs;
          if (ss === IF) {
            const ss = null == Ms ? void 0 : Ms[xF];
            ss && (Xs.$set = Ga(Ga({}, Xs.$set), {}, {
              [`${kF}/${ss}`]: (new Date).toISOString()
            }))
          }
          const Ws = Ga(Ga({}, Xs.properties.$set), Xs.$set);
          if (Wq(Ws) || this.setPersonPropertiesForFlags(Ws), !Hq(this.config.before_send)) {
            const ss = this._runBeforeSend(Xs);
            if (!ss) return;
            Xs = ss, Xs.uuid = za(Xs.uuid, ag)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && kX(ss) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Es = Gs.filter((ss => {
            let {
              channel: Ms,
              update: qs
            } = ss;
            var Ps, as, Ys;
            const bs = null !== (Ps = null === (as = Xs.$set) || void 0 === as ? void 0 : as[Ms.property]) && void 0 !== Ps ? Ps : Qq(null === (Ys = Xs.properties) || void 0 === Ys ? void 0 : Ys.$set) ? Xs.properties.$set[Ms.property] : void 0;
            return (null == qs ? void 0 : qs.pending) && bs === qs.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Xs);
          const cs = null !== (Ps = null == qs ? void 0 : qs._url) && void 0 !== Ps ? Ps : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Ss = "recordings" === (null == qs ? void 0 : qs._batchKey) || /\/s\/(?:\?|$)/.test(cs),
            ps = Ga(Ga(Ga({
              method: "POST",
              url: cs,
              data: Xs,
              compression: "best-available",
              preferSyncCompression: null == qs ? void 0 : qs.send_instantly,
              timestampMode: Ss ? "body" : "capture-body",
              batchKey: null == qs ? void 0 : qs._batchKey
            }, Ss && (null === (as = Xs.properties) || void 0 === as ? void 0 : as.$session_id) ? {
              batchGroup: Xs.properties.$session_id + (Xs.properties.$window_id ? `-${Xs.properties.$window_id}` : "")
            } : {}), (null == qs ? void 0 : qs.transport) ? {
              transport: qs.transport
            } : {}), Es.length ? {
              fireCallbackOnDrop: !0,
              callback: ss => {
                if (ss.statusCode >= 200 && 300 > ss.statusCode)
                  for (const {
                      channel: Ms,
                      update: qs
                    }
                    of Es) this._markMetaIdentifierDelivered(Ms, qs.value)
              }
            } : {});
          if (!this.config.request_batching || qs && !(null == qs ? void 0 : qs._batchKey) || (null == qs ? void 0 : qs.send_instantly)) {
            var Ks;
            let ss;
            !ps.transport && !ps.callback && Wq(null !== (Ks = this.config.request_headers) && void 0 !== Ks ? Ks : {}) && this._isPageUnloading && (ss = "sendBeacon"), this._send_retriable_request(ps, ss)
          } else this._requestQueue.enqueue(ps);
          return Xs
        }
        _addCaptureHook(ss) {
          return this.on("eventCaptured", (Ms => ss(Ms.event, Ms)))
        }
        getExtension(ss) {
          var Ms;
          return null === (Ms = this._browserClientAdapter) || void 0 === Ms ? void 0 : Ms.getExtension(ss)
        }
        _getBrowserClientAdapter() {
          var ss;
          return null !== (ss = this._browserClientAdapter) && void 0 !== ss ? ss : this._browserClientAdapter = new QX(this)
        }
        _registerExtensionEventProperties(ss) {
          this._extensionEventPropertyProducers.push(ss);
          let Ms = !0;
          return () => {
            if (!Ms) return;
            Ms = !1;
            const qs = this._extensionEventPropertyProducers.indexOf(ss); - 1 !== qs && this._extensionEventPropertyProducers.splice(qs, 1)
          }
        }
        _processCookieIdentityChange() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Ms, qs, Ps;
          return !!(null === (Ms = this.persistence) || void 0 === Ms ? void 0 : Ms.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Ps = this.sessionPersistence) || void 0 === Ps || Ps.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (qs = this.featureFlags) || void 0 === qs || qs.reset(), ss && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ss, Ms, qs, Ps, Ys) {
          if (qs = qs || new Date, !this.persistence || !this.sessionPersistence) return Ms;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const bs = Ys ? void 0 : this.persistence.remove_event_timer(ss);
          let gs = Ga({}, Ms);
          if (gs.token = this.config.token, gs.$config_defaults = this.config.defaults, this._inCookielessMode() && (gs[pM] = !0), "$snapshot" === ss) {
            const ss = Ga(Ga({}, this.persistence.properties()), this.sessionPersistence.properties());
            return gs.distinct_id = ss.distinct_id, (!cq(gs.distinct_id) && !Kq(gs.distinct_id) || Sq(gs.distinct_id)) && lb.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), gs
          }
          const vs = function(ss, Ms, qs) {
            let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Ys, bs, gs, vs;
            if (!gq) return {};
            const Fs = ss ? [...Cv, ...Ms || []] : [],
              [zs, Xs] = jP(gq),
              [ds, os] = function(ss) {
                for (let Ms = 0; qa.length > Ms; Ms++) {
                  const [qs, Ps, as] = qa[Ms], Ys = ss.match(qs);
                  if (Ys) {
                    const Ms = as && ss.match(as) || Ys;
                    return [Ps, (null == Ms ? void 0 : Ms[1]) || ""]
                  }
                }
                return ["", ""]
              }(gq),
              Bs = function() {
                const ss = "u" > typeof navigator ? navigator : void 0;
                return (null == ss ? void 0 : ss.brave) ? {
                  brave: !0
                } : {}
              }(),
              Os = {};
            Eq(qs) || (Os.detectGoogleSearchApp = qs);
            const is = {},
              Ds = null === (Ys = navigator) || void 0 === Ys || null === (Ys = Ys.userAgentData) || void 0 === Ys ? void 0 : Ys.platform,
              ts = null === (bs = navigator) || void 0 === bs ? void 0 : bs.maxTouchPoints,
              Gs = null == jM || null === (gs = jM.screen) || void 0 === gs ? void 0 : gs.width,
              Zs = null == jM || null === (vs = jM.screen) || void 0 === vs ? void 0 : vs.height,
              Us = null == jM ? void 0 : jM.devicePixelRatio;
            Eq(Ds) || (is.userAgentDataPlatform = Ds), Eq(ts) || (is.maxTouchPoints = ts), Eq(Gs) || (is.screenWidth = Gs), Eq(Zs) || (is.screenHeight = Zs), Eq(Us) || (is.devicePixelRatio = Us);
            const Qs = yb(hb({
              $os: zs,
              $os_version: Xs,
              $browser: uP(gq, navigator.vendor, Bs, Os),
              $webview_app: ds,
              $webview_app_version: os,
              $device: mP(gq),
              $device_type: sa(gq, is),
              $timezone: kv(),
              $timezone_offset: PF()
            }), {
              $current_url: Rv(Ps ? da(null == qq ? void 0 : qq.href) : null == qq ? void 0 : qq.href, Fs, hv),
              $host: null == qq ? void 0 : qq.host,
              $pathname: null == qq ? void 0 : qq.pathname,
              $raw_user_agent: gq.length > 1e3 ? gq.substring(0, 997) + "..." : gq,
              $browser_version: wP(gq, navigator.vendor, Bs, Os),
              $browser_language: rv(),
              $browser_language_prefix: jv(),
              $screen_height: null == jM ? void 0 : jM.screen.height,
              $screen_width: null == jM ? void 0 : jM.screen.width,
              $viewport_height: null == jM ? void 0 : jM.innerHeight,
              $viewport_width: null == jM ? void 0 : jM.innerWidth,
              $lib: as.LIB_NAME,
              $lib_version: as.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return as.SDK_DIST_CHANNEL && (Qs.$sdk_dist_channel = as.SDK_DIST_CHANNEL), Qs
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ss,
              windowId: Ms
            } = this.sessionManager.checkAndGetSessionAndWindowId(Ys, qs.getTime(), !0);
            gs.$session_id = ss, gs.$window_id = Ms
          }
          this.sessionPropsManager && yb(gs, this.sessionPropsManager.getSessionProps());
          try {
            var Fs;
            if (this.sessionRecording) {
              const Ms = this.sessionRecording.sdkDebugProperties,
                qs = !this._replayDebugPropertiesPaused && kX(ss);
              for (const ss in Ms)(qs || Bq(nX, ss)) && (gs[ss] = Ms[ss])
            }
            gs.$sdk_debug_retry_queue_size = null === (Fs = this._retryQueue) || void 0 === Fs ? void 0 : Fs.length
          } catch (ss) {
            gs.$sdk_debug_error_capturing_properties = String(ss)
          }
          let zs;
          if (this.requestRouter.region === bX && (gs.$lib_custom_api_host = this.config.api_host), zs = "$pageview" !== ss || Ys ? "$pageleave" !== ss || Ys ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(qs) : this.pageViewManager.doPageView(qs, Ps), gs = yb(gs, zs), "$pageview" === ss && Mq && (gs.title = Mq.title), !Eq(bs)) {
            const ss = qs.getTime() - bs;
            gs.$duration = parseFloat((ss / 1e3).toFixed(3))
          }
          gq && this.config.opt_out_useragent_filter && (gs.$browser_type = this._is_bot() ? "bot" : "browser");
          const Xs = this.persistence.properties(),
            ds = this.sessionPersistence.properties(),
            os = gs.$groups,
            Bs = Xs.$groups;
          Qq(os) && !Wq(os) && (gs.$groups = Ga(Ga({}, Qq(Bs) ? Bs : {}), os)), Rb(["$referrer", "$referring_domain"], (ss => {
            ss in Xs && delete ds[ss]
          }));
          const Os = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const as of this._extensionEventPropertyProducers.slice()) try {
              yb(Os, as())
            } catch (ss) {
              lb.error("Failed to produce browser extension event properties", ss)
            }
          gs = yb({}, vs, Xs, ds, Ga(Ga({}, Os), gs)), gs.$is_identified = this._isIdentified(), Zq(this.config.property_denylist) ? Rb(this.config.property_denylist, (function(ss) {
            delete gs[ss]
          })) : lb.error(KX + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const is = this.config.sanitize_properties;
          is && (lb.error(HX), gs = is(gs, ss));
          const Ds = this._hasPersonProcessing();
          return gs.$process_person_profile = Ds, Ds && !Ys && this._requirePersonProcessing("_calculate_event_properties"), gs
        }
        _calculate_set_once_properties(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Ps;
          if (!this.persistence || !this._hasPersonProcessing()) return ss;
          if (this._personProcessingSetOncePropertiesSent && !qs) return ss;
          const as = this.persistence.get_initial_props(),
            Ys = null === (Ps = this.sessionPropsManager) || void 0 === Ps ? void 0 : Ps.getSetOnceProps();
          let bs = yb({}, as, Ys || {}, ss || {});
          const gs = this.config.sanitize_properties;
          return gs && (lb.error(HX), bs = gs(bs, "$set_once")), Ms && (this._personProcessingSetOncePropertiesSent = !0), Wq(bs) ? void 0 : bs
        }
        register(ss, Ms) {
          var qs;
          null === (qs = this.persistence) || void 0 === qs || qs.register(ss, Ms)
        }
        register_once(ss, Ms, qs) {
          var Ps;
          null === (Ps = this.persistence) || void 0 === Ps || Ps.register_once(ss, Ms, qs)
        }
        register_for_session(ss) {
          var Ms, qs;
          null === (Ms = this.persistence) || void 0 === Ms || Ms.syncCookieProperties(), this._processCookieIdentityChange(), null === (qs = this.sessionPersistence) || void 0 === qs || qs.register(ss), Object.keys(ss).forEach((ss => this._sessionRegisteredPropKeys.add(ss))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ss) {
          var Ms;
          null === (Ms = this.persistence) || void 0 === Ms || Ms.unregister(ss)
        }
        unregister_for_session(ss) {
          var Ms;
          null === (Ms = this.sessionPersistence) || void 0 === Ms || Ms.unregister(ss), this._sessionRegisteredPropKeys.delete(ss), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ss, Ms) {
          this.register({
            [ss]: Ms
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ss => {
            var Ms;
            null === (Ms = this.sessionPersistence) || void 0 === Ms || Ms.unregister(ss)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ss;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ss = this.sessionPersistence) || void 0 === ss ? void 0 : ss._disabled) || !Eg._is_supported()) return void Eg._remove(this._sessionRegisteredPropertiesStorageKey);
          const Ms = [];
          this._sessionRegisteredPropKeys.forEach((ss => Ms.push(ss))), Ms.length > 0 ? Eg._set(this._sessionRegisteredPropertiesStorageKey, Ms) : Eg._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ss, Ms) {
          var qs;
          return null === (qs = this.featureFlags) || void 0 === qs ? void 0 : qs.getFeatureFlag(ss, Ms)
        }
        getFeatureFlagPayload(ss) {
          var Ms;
          return null === (Ms = this.featureFlags) || void 0 === Ms ? void 0 : Ms.getFeatureFlagPayload(ss)
        }
        getFeatureFlagResult(ss, Ms) {
          var qs;
          return null === (qs = this.featureFlags) || void 0 === qs ? void 0 : qs.getFeatureFlagResult(ss, Ms)
        }
        getAllFeatureFlags() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.featureFlags) || void 0 === Ms ? void 0 : Ms.getAllFeatureFlags()) && void 0 !== ss ? ss : []
        }
        isFeatureEnabled(ss, Ms) {
          var qs, Ps;
          return null !== (qs = null === (Ps = this.featureFlags) || void 0 === Ps ? void 0 : Ps.isFeatureEnabled(ss, Ms)) && void 0 !== qs ? qs : null == Ms ? void 0 : Ms.defaultValue
        }
        reloadFeatureFlags() {
          var ss;
          null === (ss = this.featureFlags) || void 0 === ss || ss.reloadFeatureFlags()
        }
        updateFlags(ss, Ms, qs) {
          var Ps;
          null === (Ps = this.featureFlags) || void 0 === Ps || Ps.updateFlags(ss, Ms, qs)
        }
        updateEarlyAccessFeatureEnrollment(ss, Ms, qs) {
          var Ps;
          null === (Ps = this.featureFlags) || void 0 === Ps || Ps.updateEarlyAccessFeatureEnrollment(ss, Ms, qs)
        }
        getEarlyAccessFeatures(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 ? arguments[2] : void 0;
          var Ps;
          return null === (Ps = this.featureFlags) || void 0 === Ps ? void 0 : Ps.getEarlyAccessFeatures(ss, Ms, qs)
        }
        on(ss, Ms) {
          return this._internalEventEmitter.on(ss, Ms)
        }
        onFeatureFlags(ss) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ss) : (ss([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ss) {
          return this.surveys ? this.surveys.onSurveysLoaded(ss) : (ss([], {
            isLoaded: !1,
            error: pX
          }), () => {})
        }
        onSessionId(ss) {
          var Ms, qs;
          return null !== (Ms = null === (qs = this.sessionManager) || void 0 === qs ? void 0 : qs.onSessionId(ss)) && void 0 !== Ms ? Ms : () => {}
        }
        getSurveys(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ss, Ms) : ss([], {
            isLoaded: !1,
            error: pX
          })
        }
        getActiveMatchingSurveys(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ss, Ms) : ss([], {
            isLoaded: !1,
            error: pX
          })
        }
        onActiveMatchingSurveysChanged(ss) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ss) : (ss([], {
            isLoaded: !1,
            error: pX
          }), () => {})
        }
        renderSurvey(ss, Ms) {
          var qs;
          null === (qs = this.surveys) || void 0 === qs || qs.renderSurvey(ss, Ms)
        }
        displaySurvey(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BX;
          var qs;
          null === (qs = this.surveys) || void 0 === qs || qs.displaySurvey(ss, Ms)
        }
        cancelPendingSurvey(ss) {
          var Ms;
          null === (Ms = this.surveys) || void 0 === Ms || Ms.cancelPendingSurvey(ss)
        }
        canRenderSurvey(ss) {
          var Ms, qs;
          return null !== (Ms = null === (qs = this.surveys) || void 0 === qs ? void 0 : qs.canRenderSurvey(ss)) && void 0 !== Ms ? Ms : {
            visible: !1,
            disabledReason: pX
          }
        }
        canRenderSurveyAsync(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var qs, Ps;
          return null !== (qs = null === (Ps = this.surveys) || void 0 === Ps ? void 0 : Ps.canRenderSurveyAsync(ss, Ms)) && void 0 !== qs ? qs : Promise.resolve({
            visible: !1,
            disabledReason: pX
          })
        }
        _validateIdentifyId(ss) {
          return !ss || Sq(ss) ? (lb.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ss ? (lb.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ss.toLowerCase()) && !["undefined", "null"].includes(ss.toLowerCase()) || (lb.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ss, Ms, qs) {
          if (!this.__loaded || !this.persistence) return lb.uninitializedWarning("posthog.identify");
          if (Kq(ss) && (ss = ss.toString(), lb.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ss)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Ps = this.get_distinct_id(),
            as = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Ps,
            Ys = this._processCookieIdentityChange(!1),
            bs = this.persistence._beginCookieSyncSuppression();
          let gs = !1;
          try {
            const Ps = this.get_distinct_id();
            this.register({
              $user_id: ss
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Ps
            }, ""), ss !== Ps && ss !== this.get_property("__alias") && (this.unregister(Ss), this.register({
              distinct_id: ss
            }));
            const bs = (this.persistence.get_property("$user_state") || "anonymous") === CM,
              Fs = ss !== Ps,
              zs = !Fs && bs;
            if (Fs && bs) {
              var vs;
              const as = this.config.reuseAnonymousId ? {
                distinct_id: ss
              } : {
                distinct_id: ss,
                $anon_distinct_id: Ps
              };
              this.persistence.set_property(GM, eM), this.setPersonPropertiesForFlags({
                $set: Ms || {},
                $set_once: qs || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", as, {
                $set: Ms || {},
                $set_once: qs || {}
              }) && (this._cachedPersonProperties = YX(ss, Ms, qs)), null === (vs = this.featureFlags) || void 0 === vs || vs.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Ps)
            } else if (zs) {
              this.persistence.set_property(GM, eM);
              const Ps = Ms || {},
                as = qs || {};
              this.setPersonPropertiesForFlags({
                $set: Ps,
                $set_once: as
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Ps,
                $set_once: as
              }) && (this._cachedPersonProperties = YX(ss, Ms, qs))
            } else(Ms || qs) && this.setPersonProperties(Ms, qs);
            Fs || as || Ys ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(is)) : zs && (Ms || qs) && this.reloadFeatureFlags(), gs = !0
          } finally {
            bs && this.persistence._endCookieSyncSuppression(gs)
          }
        }
        setPersonProperties(ss, Ms) {
          if (!ss && !Ms) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const qs = YX(this.get_distinct_id(), ss, Ms);
          this._cachedPersonProperties !== qs ? (this.setPersonPropertiesForFlags({
            $set: ss || {},
            $set_once: Ms || {}
          }, !0), this.capture("$set", {
            $set: ss || {},
            $set_once: Ms || {}
          }) && (this._cachedPersonProperties = qs)) : lb.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ss) {
          var Ms;
          const qs = (Zq(ss) ? ss : [ss]).filter((ss => cq(ss) && ss.length > 0));
          0 !== qs.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Ms = this.featureFlags) || void 0 === Ms || Ms.unsetPersonPropertiesForFlags(qs, !0), this.capture("$set", {
            $unset: qs
          }), this._cachedPersonProperties = null)
        }
        group(ss, Ms, qs) {
          var Ps;
          if (!ss || !Ms) return void lb.error("posthog.group requires a group type and group key");
          null === (Ps = this.persistence) || void 0 === Ps || Ps.syncCookieProperties(), this._processCookieIdentityChange();
          const as = this.getGroups(),
            Ys = as[ss] !== Ms;
          if (Ys && this.resetGroupPropertiesForFlags(ss), this.register({
              $groups: Ga(Ga({}, as), {}, {
                [ss]: Ms
              })
            }), (Ys || qs) && this._hasPersonProcessing()) {
            const Ps = {
              $group_type: ss,
              $group_key: Ms
            };
            qs && (Ps.$group_set = qs), this.capture(rM, Ps)
          }
          qs && this.setGroupPropertiesForFlags({
            [ss]: qs
          }), Ys && !qs && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var qs;
          null === (qs = this.featureFlags) || void 0 === qs || qs.setPersonPropertiesForFlags(ss, Ms)
        }
        resetPersonPropertiesForFlags() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Ms;
          null === (Ms = this.featureFlags) || void 0 === Ms || Ms.resetPersonPropertiesForFlags(ss)
        }
        setGroupPropertiesForFlags(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var qs;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (qs = this.featureFlags) || void 0 === qs || qs.setGroupPropertiesForFlags(ss, Ms))
        }
        resetGroupPropertiesForFlags(ss) {
          var Ms;
          null === (Ms = this.featureFlags) || void 0 === Ms || Ms.resetGroupPropertiesForFlags(ss)
        }
        reset(ss) {
          const Ms = Iq(ss) ? ss : null == ss ? void 0 : ss.resetDeviceID,
            qs = Iq(ss) || null == ss ? void 0 : ss.bootstrap;
          this._reset(Ms, !1, qs)
        }
        _reset(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 ? arguments[2] : void 0;
          var Ps, as, Ys, bs, gs, vs;
          if (lb.info("reset"), !this.__loaded) return lb.uninitializedWarning("posthog.reset");
          const Fs = null == qs ? void 0 : qs.sessionID;
          this.config.bootstrap = qs || (null === (Ps = this._originalUserConfig) || void 0 === Ps ? void 0 : Ps.bootstrap) || {}, null === (as = this.featureFlags) || void 0 === as || null === (Ys = as.updateConfig) || void 0 === Ys || Ys.call(as, this.config, this._shouldDisableFlags());
          const zs = this.get_property(Es),
            Xs = this.get_property(cs),
            ds = this.get_property(hs);
          null === (bs = this.sessionRecording) || void 0 === bs || bs.flushBeforeIdentityReset();
          const os = this.is_capturing();
          Ms || this.consent.reset(), Ms || !os || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Bs = null === (gs = this.persistence) || void 0 === gs || null === (vs = gs._beginCookieSyncSuppression) || void 0 === vs ? void 0 : vs.call(gs),
            Os = this._isConsentTransition;
          this._isConsentTransition = Os || Ms;
          let is = !1;
          try {
            var Ds, ts, Gs, Zs, Us, Qs, Ws, Ss, ps, Hs, Ks, ns, Is;
            if (null === (Ds = this.persistence) || void 0 === Ds || Ds.clear(), null === (ts = this.sessionPersistence) || void 0 === ts || ts.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Eq(ds) || null === (Hs = this.persistence) || void 0 === Hs || Hs.register({
                $session_recording_remote_config: ds
              }), null === (Gs = this.surveys) || void 0 === Gs || Gs.reset(), null === (Zs = this.featureFlags) || void 0 === Zs || Zs.reset(), null === (Us = this.conversations) || void 0 === Us || Us.reset(), null === (Qs = this.logs) || void 0 === Qs || Qs.reset(), null === (Ws = this.metrics) || void 0 === Ws || Ws.reset(), null === (Ss = this.persistence) || void 0 === Ss || Ss.set_property("$user_state", "anonymous"), null === (ps = this.sessionManager) || void 0 === ps || ps.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: SM,
              $device_id: null
            }, "");
            else {
              const Ms = this.config.get_device_id(ag());
              this.register_once({
                distinct_id: Ms,
                $device_id: ss ? Ms : zs
              }, ""), ss || Eq(Xs) || this.register({
                [cs]: Xs
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), qs && (qs.distinctID && !this._inCookielessMode() && (null === (Is = this.persistence) || void 0 === Is || Is.set_property("$user_state", qs.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: qs.distinctID
              })), null === (Ks = this.featureFlags) || void 0 === Ks || Ks.initialize(), !Hq(Fs) && !(null === (ns = this.sessionManager) || void 0 === ns ? void 0 : ns.setBootstrapSessionId(Fs, !0)))) {
              const ss = Ga({}, qs);
              delete ss.sessionID, this.config.bootstrap = ss
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, is = !0
          } finally {
            var ks, xs;
            this._isConsentTransition = Os, Bs && (null === (ks = this.persistence) || void 0 === ks || null === (xs = ks._endCookieSyncSuppression) || void 0 === xs || xs.call(ks, is))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ss) {
          var Ms = this;
          return hq((function*() {
            if (!Ms.__loaded) return void lb.uninitializedWarning("posthog.shutdown");
            Ms._isShutdown = !0, clearTimeout(Ms._extensionInitTimeout), Ms._extensionInitTimeout = void 0;
            const ss = Ms._featureFlagsReloadingUnsubscribe;
            Ms._featureFlagsReloadingUnsubscribe = void 0;
            for (const qs of [() => {
                var ss;
                return null === (ss = Ms.sessionRecording) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Ms.logs) || void 0 === ss ? void 0 : ss.flushLogs("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = Ms.metrics) || void 0 === ss ? void 0 : ss.flush("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = Ms.metrics) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Ms.logs) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Ms.surveys) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Ms.autocapture) || void 0 === ss ? void 0 : ss.dispose()
              }, () => null == ss ? void 0 : ss(), () => {
                var ss;
                return null === (ss = Ms._requestQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = Ms._retryQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = Ms.featureFlags) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = Ms.persistence) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = Ms.sessionPersistence) || void 0 === ss ? void 0 : ss.destroy()
              }]) try {
              const ss = qs();
              ss && Uq(ss.then) && ss.then(void 0, (ss => {
                lb.error("Error during shutdown", ss)
              }))
            } catch (ss) {
              lb.error("Error during shutdown", ss)
            }
          }))()
        }
        setIdentity(ss, Ms) {
          var qs;
          delete this.config.identity_claims, this.config.identity_distinct_id = ss, this.config.identity_hash = Ms, this.alias(ss), null === (qs = this.conversations) || void 0 === qs || qs._onIdentityChanged()
        }
        clearIdentity() {
          var ss;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ss = this.conversations) || void 0 === ss || ss._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.sessionManager) || void 0 === Ms ? void 0 : Ms.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ss ? ss : ""
        }
        get_session_replay_url(ss) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Ms,
            sessionStartTimestamp: qs
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Ps = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Ms}`);
          if ((null == ss ? void 0 : ss.withTimestamp) && qs) {
            var as;
            const Ms = null !== (as = ss.timestampLookBack) && void 0 !== as ? as : 10;
            if (!qs) return Ps;
            Ps += `?t=${Math.max(Math.floor(((new Date).getTime()-qs)/1e3)-Ms,0)}`
          }
          return Ps
        }
        alias(ss, Ms) {
          return ss === this.get_property("$people_distinct_id") ? (lb.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Eq(Ms) && (Ms = this.get_distinct_id()), ss !== Ms ? (this._register_single(Ss, ss), this.capture("$create_alias", {
            alias: ss,
            distinct_id: Ms
          })) : (lb.warn("alias matches current distinct_id - skipping api call."), this.identify(ss), -1)) : void 0
        }
        set_config(ss) {
          const Ms = Ga({}, this.config);
          if (Qq(ss)) {
            var qs, Ps, as, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is;
            yb(this.config, CX(ss));
            const Us = this._is_persistence_disabled();
            if (this.persistence) {
              const ss = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Ds, ts;
              if (ss && this.sessionPersistence !== this.persistence && (null === (Ds = this.sessionPersistence) || void 0 === Ds || Ds.remove(), null === (ts = this.sessionPersistence) || void 0 === ts || ts.destroy()), this.persistence.update_config(this.config, Ms, Us), ss) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new JF(Ga(Ga({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Us, !1);
              else {
                var Gs;
                null === (Gs = this.sessionPersistence) || void 0 === Gs || Gs.update_config(Ga(Ga({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Ga(Ga({}, Ms), {}, {
                  persistence: "sessionStorage"
                }), Us)
              }
            }
            const Qs = this._checkLocalStorageForDebug(this.config.debug);
            var Zs;
            Iq(Qs) && (this.config.debug = Qs), Iq(this.config.debug) && (this.config.debug ? (Ys.DEBUG = !0, Xg._is_supported() && Xg._set("ph_debug", !0), lb.info("set_config", {
              config: ss,
              oldConfig: Ms,
              newConfig: Ga({}, this.config)
            })) : (Ys.DEBUG = !1, Xg._is_supported() && Xg._remove("ph_debug"))), null === (qs = this.featureFlags) || void 0 === qs || null === (Ps = qs.updateConfig) || void 0 === Ps || Ps.call(qs, this.config, this._shouldDisableFlags()), null === (as = this.exceptionObserver) || void 0 === as || as.onConfigChange(), null === (bs = this.exceptions) || void 0 === bs || bs.onConfigChange(), null === (gs = this.metrics) || void 0 === gs || gs.onConfigChange(), null === (vs = this.webMCP) || void 0 === vs || vs.startIfEnabled(), null === (Fs = this.sessionRecording) || void 0 === Fs || Fs.startIfEnabledOrStop(), null === (zs = this.tracingHeaders) || void 0 === zs || zs.startIfEnabledOrStop(), null === (Xs = this.autocapture) || void 0 === Xs || Xs.startIfEnabled(), null === (ds = this.heatmaps) || void 0 === ds || ds.startIfEnabled(), ("capture_pageview" in ss || "disable_capture_url_hashes" in ss) && (null === (Zs = this.historyAutocapture) || void 0 === Zs || Zs.startIfEnabledOrStop()), null === (os = this.exceptionObserver) || void 0 === os || os.startIfEnabledOrStop(), null === (Bs = this.deadClicksAutocapture) || void 0 === Bs || Bs.startIfEnabledOrStop(), null === (Os = this.surveys) || void 0 === Os || Os.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (is = this.externalIntegrations) || void 0 === is || is.startIfEnabledOrStop(), !Ms.segment && this.config.segment && this.persistence && Wv(this, cX, !1)
          }
        }
        _overrideSDKInfo(ss, Ms) {
          Ys.LIB_NAME = ss, Ys.LIB_VERSION = Ms
        }
        startSessionRecording(ss) {
          const Ms = !0 === ss,
            qs = {
              sampling: Ms || !!(null == ss ? void 0 : ss.sampling),
              linked_flag: Ms || !!(null == ss ? void 0 : ss.linked_flag),
              url_trigger: Ms || !!(null == ss ? void 0 : ss.url_trigger),
              event_trigger: Ms || !!(null == ss ? void 0 : ss.event_trigger)
            };
          var Ps, as, Ys, bs, gs;
          Object.values(qs).some(Boolean) && (null === (Ps = this.sessionManager) || void 0 === Ps || Ps.checkAndGetSessionAndWindowId(), qs.sampling && (null === (as = this.sessionRecording) || void 0 === as || as.overrideSampling()), qs.linked_flag && (null === (Ys = this.sessionRecording) || void 0 === Ys || Ys.overrideLinkedFlag()), qs.url_trigger && (null === (bs = this.sessionRecording) || void 0 === bs || bs.overrideTrigger("url")), qs.event_trigger && (null === (gs = this.sessionRecording) || void 0 === gs || gs.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var ss;
          return !!(null === (ss = this.sessionRecording) || void 0 === ss ? void 0 : ss.started)
        }
        captureException(ss, Ms) {
          try {
            if (!this.exceptions) return;
            const qs = this.exceptions.buildProperties(ss, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Ga(Ga({}, qs), Ms))
          } catch (ss) {
            return
          }
        }
        addExceptionStep(ss, Ms) {
          var qs;
          null === (qs = this.exceptions) || void 0 === qs || qs.addExceptionStep(ss, Ms)
        }
        captureLog(ss) {
          var Ms;
          null === (Ms = this.logs) || void 0 === Ms || Ms.captureLog(ss)
        }
        get logger() {
          var Ms, qs;
          return null !== (Ms = null === (qs = this.logs) || void 0 === qs ? void 0 : qs.logger) && void 0 !== Ms ? Ms : ss._noopLogger
        }
        startExceptionAutocapture(ss) {
          this.set_config({
            capture_exceptions: null == ss || ss
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(ss) {
          var Ms, qs;
          return null !== (Ms = null === (qs = this.toolbar) || void 0 === qs ? void 0 : qs.loadToolbar(ss)) && void 0 !== Ms && Ms
        }
        get_property(ss) {
          var Ms;
          return null === (Ms = this.persistence) || void 0 === Ms ? void 0 : Ms.props[ss]
        }
        getSessionProperty(ss) {
          var Ms;
          return null === (Ms = this.sessionPersistence) || void 0 === Ms ? void 0 : Ms.props[ss]
        }
        toString() {
          var ss;
          let Ms = null !== (ss = this.config.name) && void 0 !== ss ? ss : AX;
          return Ms !== AX && (Ms = "posthog." + Ms), Ms
        }
        _isIdentified() {
          var ss, Ms;
          return "identified" === (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.get_property("$user_state")) || "identified" === (null === (Ms = this.sessionPersistence) || void 0 === Ms ? void 0 : Ms.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ss, Ms;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Wq(this.getGroups()) && !(null === (ss = this.persistence) || void 0 === ss || null === (ss = ss.props) || void 0 === ss ? void 0 : ss.__alias) && !(null === (Ms = this.persistence) || void 0 === Ms || null === (Ms = Ms.props) || void 0 === Ms ? void 0 : Ms.$epp))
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
        _requirePersonProcessing(ss) {
          return "never" === this.config.person_profiles ? (lb.error(ss + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(cM, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ss = this.consent.isOptedOut();
          return this.config.disable_persistence || ss && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ss, Ms;
          const qs = this._is_persistence_disabled();
          var Ps, as, Ys;
          return this.is_capturing() || null === (Ps = this.logs) || void 0 === Ps || Ps._onOptOut(), (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss._disabled) !== qs && (null === (as = this.persistence) || void 0 === as || as.set_disabled(qs)), (null === (Ms = this.sessionPersistence) || void 0 === Ms ? void 0 : Ms._disabled) !== qs && (null === (Ys = this.sessionPersistence) || void 0 === Ys || Ys.set_disabled(qs)), this._persistSessionRegisteredPropKeys(), qs
        }
        opt_in_capturing(Ms) {
          var qs;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Ps, as, Ys, bs, gs, vs;
              null === (Ps = this.sessionRecording) || void 0 === Ps || Ps.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (as = this.sessionManager) || void 0 === as || as.destroy(), null === (Ys = this.pageViewManager) || void 0 === Ys || Ys.destroy(), this.sessionManager = new wz(this), this.pageViewManager = new pv(this), this.persistence && (this.sessionPropsManager = new hz(this, this.sessionManager, this.persistence));
              const Ms = null !== (bs = null === (gs = this.config.__extensionClasses) || void 0 === gs ? void 0 : gs.sessionRecording) && void 0 !== bs ? bs : null === (vs = ss.__defaultExtensionClasses) || void 0 === vs ? void 0 : vs.sessionRecording;
              var Fs, zs;
              Ms && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Ms(this)), this._lastRemoteConfig && (null === (Fs = this.sessionRecording) || void 0 === Fs || null === (zs = Fs.onRemoteConfig) || void 0 === zs || zs.call(Fs, this._lastRemoteConfig)))
            }
            var Xs, ds;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (qs = this.sessionRecording) || void 0 === qs || qs.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Xs = this.surveys) || void 0 === Xs || Xs.loadIfEnabled()), (Eq(null == Ms ? void 0 : Ms.captureEventName) || (null == Ms ? void 0 : Ms.captureEventName)) && this.capture(null !== (ds = null == Ms ? void 0 : Ms.captureEventName) && void 0 !== ds ? ds : "$opt_in", null == Ms ? void 0 : Ms.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else lb.warn(SX)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : lb.warn(SX)
        }
        _enterCookielessMode() {
          var ss, Ms;
          const qs = this.sessionRecording;
          null == qs || qs.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: SM,
            $device_id: null
          }), this._removeExtension(qs), this.sessionRecording = void 0, null === (ss = this.sessionManager) || void 0 === ss || ss.destroy(), null === (Ms = this.pageViewManager) || void 0 === Ms || Ms.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const ss = this.consent.consent;
          return 1 === ss ? "granted" : 0 === ss ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return sq ? rz(sq, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Mq && ("visible" === Mq.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(uM, {
            title: Mq.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Mq.removeEventListener(Us, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), wb(Mq, Us, this._visibilityStateListener)))
        }
        debug(ss) {
          !1 === ss ? (null == jM || jM.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == jM || jM.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ss = this._originalUserConfig || {};
          return "advanced_disable_flags" in ss ? !!ss.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (lb.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ss, Ms, qs, Ps, as) {
            const Ys = Ms in ss && !Hq(ss[Ms]),
              bs = qs in ss && !Hq(ss[qs]);
            return Ys ? ss[Ms] : !!bs && (as && as.warn(`Config field '${qs}' is deprecated. Please use '${Ms}' instead. The old field will be removed in a future major version.`), ss[qs])
          }(ss, "advanced_disable_flags", "advanced_disable_decide", 0, lb)
        }
        _runBeforeSend(ss) {
          var Ms;
          if (Hq(this.config.before_send)) return ss;
          const qs = Object.keys(null !== (Ms = ss.properties) && void 0 !== Ms ? Ms : {}).filter(xq),
            Ps = Zq(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let as = ss;
          for (const Ys of Ps) try {
            if (as = Ys(as), Hq(as)) {
              const Ms = `Event '${ss.event}' was rejected in beforeSend function`;
              return kq(ss.event) ? lb.warn(`${Ms}. This can cause unexpected behavior.`) : lb.info(Ms), null
            }
            as.properties && !Wq(as.properties) || lb.warn(`Event '${ss.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Ms) {
            return lb.error(`Error in beforeSend function for event '${ss.event}':`, Ms), null
          }
          for (const Ys of qs)
            if (as.properties && Hq(as.properties[Ys])) return lb.warn(`Event '${ss.event}' had its '${Ys}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return as
        }
        getPageViewId() {
          var ss;
          return null === (ss = this.pageViewManager._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
        }
        captureTraceFeedback(ss, Ms) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ss),
            $ai_feedback_text: Ms
          })
        }
        captureTraceMetric(ss, Ms, qs) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ss),
            $ai_metric_name: Ms,
            $ai_metric_value: String(qs)
          })
        }
        _checkLocalStorageForDebug(ss) {
          const Ms = Iq(ss) && !ss,
            qs = Xg._is_supported() && "true" === Xg._get("ph_debug");
          return !Ms && (!!qs || ss)
        }
      };
    hX.__defaultExtensionClasses = {}, hX._noopLogger = (() => {
        const ss = () => {};
        return {
          trace: ss,
          debug: ss,
          info: ss,
          warn: ss,
          error: ss,
          fatal: ss
        }
      })(),
      function(ss, Ms) {
        for (let qs = 0; Ms.length > qs; qs++) ss.prototype[Ms[qs]] = eb(ss.prototype[Ms[qs]])
      }(hX, ["identify"]);
    var NX = class {
      constructor(ss) {
        this.disabled = !1 === ss;
        const Ms = Qq(ss) ? ss : {};
        this.thresholdPx = Ms.threshold_px || 30, this.timeoutMs = Ms.timeout_ms || 1e3, this.clickCount = Ms.click_count || 3, this.clicks = []
      }
      isRageClick(ss, Ms, qs) {
        if (this.disabled) return !1;
        const Ps = this.clicks[this.clicks.length - 1];
        if (Ps && Math.abs(ss - Ps.x) + Math.abs(Ms - Ps.y) < this.thresholdPx && this.timeoutMs > qs - Ps.timestamp) {
          if (this.clicks.push({
              x: ss,
              y: Ms,
              timestamp: qs
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ss,
          y: Ms,
          timestamp: qs
        }];
        return !1
      }
    };
    const uX = "$copy_autocapture",
      VX = Ab("[AutoCapture]");

    function wX(ss, Ms) {
      return Ms.length > ss ? Ms.slice(0, ss) + "..." : Ms
    }

    function rX(ss) {
      if (ss.previousElementSibling) return ss.previousElementSibling;
      let Ms = ss;
      do {
        Ms = Ms.previousSibling
      } while (Ms && !Hg(Ms));
      return Ms
    }
    var jX = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ss) {
          var Ms;
          if (!Yv(ss)) return !0;
          const qs = null !== (Ms = this._refreshConfig().css_selector_ignorelist) && void 0 !== Ms ? Ms : eg,
            Ps = new Set;
          let as = ss;
          for (; as;) {
            if (Ps.size >= 1e3 || Ps.has(as)) return !0;
            Ps.add(as);
            const ss = as,
              Ms = Lg(ss);
            if (Bq(Ms, "ph-no-capture") || Bq(Ms, "ph-sensitive") || bv(ss) || qs.some((Ms => Rg(ss, Ms)))) return !0;
            const Ys = as.parentNode;
            as = Ig(Ys) ? Ys.host : Ys && Hg(Ys) ? Ys : null
          }
          return !1
        }
        _trackPointer(ss) {
          if (!this.isEnabled || "pointercancel" === ss.type) return void this._clearPointer();
          if ("pointerdown" === ss.type) {
            this._clearPointer();
            const qs = Ag(ss);
            var Ms;
            return void(ss.isPrimary && 0 === ss.button && !ss.ctrlKey && qs && Hg(qs) && (this._pointerDown = {
              target: qs,
              excluded: this._isExcludedPointerTarget(qs),
              id: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              released: !1,
              distinctId: null === (Ms = this._client) || void 0 === Ms ? void 0 : Ms.distinctId
            }))
          }
          const qs = this._pointerDown;
          qs && (ss.pointerId !== qs.id || Math.abs(ss.clientX - qs.x) > 5 || Math.abs(ss.clientY - qs.y) > 5 ? this._clearPointer() : "pointerup" === ss.type && (qs.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ss) {
          var Ms;
          const qs = this._pointerDown;
          this._clearPointer();
          const Ps = Ag(ss);
          if ((null == qs ? void 0 : qs.released) && qs.target.isConnected && qs.distinctId === (null === (Ms = this._client) || void 0 === Ms ? void 0 : Ms.distinctId) && ss.pointerId === qs.id && (ss.detail > 0 || "touch" === ss.pointerType || "pen" === ss.pointerType) && 0 === ss.button && 5 >= Math.abs(ss.clientX - qs.x) && 5 >= Math.abs(ss.clientY - qs.y) && Ps && (Kg(Ps, "html") || Kg(Ps, "body"))) {
            var as;
            if (qs.excluded) return null;
            const ss = null !== (as = this._refreshConfig().css_selector_ignorelist) && void 0 !== as ? as : eg;
            return [Ps, null == Mq ? void 0 : Mq.documentElement, null == Mq ? void 0 : Mq.body].some((Ms => {
              if (!Ms) return !1;
              const qs = Lg(Ms);
              return Bq(qs, "ph-no-capture") || Bq(qs, "ph-sensitive") || !Yv(Ms) || bv(Ms) || ss.some((ss => Rg(Ms, ss)))
            })) ? null : qs.target
          }
        }
        constructor(ss) {
          this._configSource = ss, this.name = DX, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new NX(this._config.rageclick), this._elementSelectors = null
        }
        setup(ss) {
          this._compileUrlPatterns(), this._client = ss;
          const Ms = ss.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Ms.dispose() : (this._remoteConfigSubscription = Ms, this.startIfEnabled())
        }
        dispose() {
          var ss;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ss, Ms;
          return this._refreshConfig(), this._config.url_allowlist = null === (ss = this._config.url_allowlist) || void 0 === ss ? void 0 : ss.map((ss => new RegExp(ss))), this._config.url_ignorelist = null === (Ms = this._config.url_ignorelist) || void 0 === Ms ? void 0 : Ms.map((ss => new RegExp(ss))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void VX.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!jM || !Mq) return;
          const ss = this._domEventHandler = ss => {
            ss = ss || (null == jM ? void 0 : jM.event);
            try {
              if ("blur" === ss.type) return void this._clearPointer();
              if (0 === ss.type.indexOf("pointer")) return void this._trackPointer(ss);
              const Ms = "click" === ss.type ? this._recoverClickTarget(ss) : void 0;
              if (pq(Ms)) return;
              this._captureEvent(ss, "$autocapture", Ms)
            } catch (ss) {
              VX.error("Failed to capture event", ss)
            }
          };
          if (wb(jM, "blur", ss), wb(Mq, "submit", ss, {
              capture: !0
            }), wb(Mq, "change", ss, {
              capture: !0
            }), wb(Mq, "click", ss, {
              capture: !0
            }), Rb(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Ms => {
              wb(Mq, Ms, ss, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ss = this._copiedTextHandler = ss => {
              ss = ss || (null == jM ? void 0 : jM.event);
              try {
                this._captureEvent(ss, uX)
              } catch (ss) {
                VX.error("Failed to capture clipboard event", ss)
              }
            };
            wb(Mq, "copy", ss, {
              capture: !0
            }), wb(Mq, "cut", ss, {
              capture: !0
            }), wb(Mq, "paste", ss, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == jM || jM.removeEventListener("blur", this._domEventHandler), Rb(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ss => {
            null == Mq || Mq.removeEventListener(ss, this._domEventHandler, !0)
          })), null == Mq || Mq.removeEventListener("submit", this._domEventHandler, !0), null == Mq || Mq.removeEventListener("change", this._domEventHandler, !0), null == Mq || Mq.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Mq || Mq.removeEventListener("copy", this._copiedTextHandler, !0), null == Mq || Mq.removeEventListener("cut", this._copiedTextHandler, !0), null == Mq || Mq.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ss) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ss.ok) return void this.startIfEnabled();
          const Ms = ss.config;
          Ms.elementsChainAsString && (this._elementsChainAsString = Ms.elementsChainAsString);
          const qs = Ms.autocapture_opt_out;
          var Ps;
          Iq(qs) && (null === (Ps = this._client) || void 0 === Ps || Ps.kv.set("$autocapture_disabled_server_side", qs), this._isDisabledServerSide = qs), this.startIfEnabled()
        }
        setElementSelectors(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ss.size ? this._elementSelectorsByOwner.set(Ms, new Set(ss)) : this._elementSelectorsByOwner.delete(Ms);
          const qs = new Set;
          this._elementSelectorsByOwner.forEach((ss => {
            ss.forEach((ss => qs.add(ss)))
          })), this._elementSelectors = qs
        }
        getElementSelectors(ss, Ms) {
          var qs;
          const Ps = [];
          return null === (qs = this._elementSelectors) || void 0 === qs || qs.forEach((qs => {
            const as = null == Mq ? void 0 : Mq.querySelectorAll(qs);
            null == as || as.forEach((as => {
              ss !== as && Ms !== as || Bq(Ps, qs) || Ps.push(qs)
            }))
          })), Ps
        }
        get isEnabled() {
          var ss, Ms;
          if (this._disposed) return !1;
          const qs = null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get(xs),
            Ps = this._isDisabledServerSide,
            as = this._refreshConfig();
          if (!as.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Ys = as.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (pq(Ps) && !Iq(qs) && !Ys) return !1;
          const bs = null !== (Ms = this._isDisabledServerSide) && void 0 !== Ms ? Ms : !!qs;
          return !!as.enabled && !bs
        }
        _captureEvent(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            qs = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Ps = qs || Ag(ss);
          ng(Ps) && (Ps = Ps.parentNode || null);
          const as = this._compileUrlPatterns();
          var Ys;
          "$autocapture" === Ms && "click" === ss.type && ss instanceof MouseEvent && as.rageclick && (null === (Ys = this.rageclicks) || void 0 === Ys ? void 0 : Ys.isRageClick(ss.clientX, ss.clientY, ss.timeStamp || (new Date).getTime())) && qv(Ps, as.rageclick) && this._captureEvent(ss, "$rageclick", qs);
          const bs = Ms === uX,
            gs = bs ? Ga(Ga({}, as), {}, {
              dom_event_allowlist: void 0
            }) : as;
          if (Ps && function(ss, Ms, qs, Ps, as, Ys) {
              var bs;
              if (!jM || Pv(ss)) return !1;
              if ((null == qs ? void 0 : qs.url_allowlist) && !xg(qs.url_allowlist, Ys)) return !1;
              if ((null == qs ? void 0 : qs.url_ignorelist) && xg(qs.url_ignorelist, Ys)) return !1;
              if (null == qs ? void 0 : qs.dom_event_allowlist) {
                const ss = qs.dom_event_allowlist;
                if (ss && !ss.some((ss => Ms.type === ss))) return !1
              }
              const {
                parentIsUsefulElement: gs,
                targetElementList: vs
              } = av(ss, Ps);
              if (! function(ss, Ms) {
                  const qs = null == Ms ? void 0 : Ms.element_allowlist;
                  if (Eq(qs)) return !0;
                  for (const Ps of ss)
                    if (qs.some((ss => Ps.tagName.toLowerCase() === ss))) return !0;
                  return !1
                }(vs, qs)) return !1;
              if (!yg(vs, null == qs ? void 0 : qs.css_selector_allowlist)) return !1;
              if (yg(vs, null !== (bs = null == qs ? void 0 : qs.css_selector_ignorelist) && void 0 !== bs ? bs : eg)) return !1;
              try {
                const qs = jM.getComputedStyle(ss);
                if (qs && "pointer" === qs.getPropertyValue("cursor") && "click" === Ms.type) return !0
              } catch (ss) {}
              const Fs = ss.tagName.toLowerCase();
              switch (Fs) {
                case "html":
                  return !1;
                case "form":
                  return (as || ["submit"]).indexOf(Ms.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (as || ["change", "click"]).indexOf(Ms.type) >= 0;
                default:
                  return gs ? (as || ["click"]).indexOf(Ms.type) >= 0 : (as || ["click"]).indexOf(Ms.type) >= 0 && (fg.indexOf(Fs) > -1 || "true" === ss.getAttribute("contenteditable"))
              }
            }(Ps, ss, gs, bs, bs ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: as.getCurrentUrl
              }
            })) {
            var vs;
            const {
              props: qs,
              explicitNoCapture: Ys,
              target: bs
            } = function(ss, Ms) {
              let {
                e: qs,
                maskAllElementAttributes: Ps,
                maskAllText: as,
                elementAttributeIgnoreList: Ys,
                elementsChainAsString: bs,
                disableCaptureUrlHashes: gs
              } = Ms;
              var vs, Fs;
              if (!Hg(ss)) return {
                props: {}
              };
              const zs = [ss],
                Xs = new Set([ss]);
              let ds = ss;
              for (; ds.parentNode && !Kg(ds, "body") && 1e3 > zs.length;)
                if (Ig(ds.parentNode)) {
                  const ss = ds.parentNode.host;
                  if (Xs.has(ss)) break;
                  Xs.add(ss), zs.push(ss), ds = ss
                } else {
                  if (!Hg(ds.parentNode)) break;
                  if (Xs.has(ds.parentNode)) break;
                  Xs.add(ds.parentNode), zs.push(ds.parentNode), ds = ds.parentNode
                } const os = "click" === qs.type && "http://www.w3.org/2000/svg" === ss.namespaceURI ? zs.findIndex((ss => Kg(ss, "button") || Kg(ss, "a"))) : -1;
              os > 0 && (as = as || zs.slice(0, os + 1).some((ss => !Yv(ss) || bv(ss))));
              const Bs = [],
                Os = {};
              let is, Ds = !1,
                ts = !1;
              if (Rb(zs, (ss => {
                  const Ms = Yv(ss);
                  if (Kg(ss, "a") && !Ps && !(null == Ys ? void 0 : Ys.includes("href"))) {
                    const qs = ss.getAttribute("href");
                    Ds = !!(Ms && qs && Bv(qs)) && (gs ? da(qs) : qs)
                  }
                  Bq(Lg(ss), "ph-no-capture") && (ts = !0), Bs.push(function(ss, Ms, qs, Ps) {
                    let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Ys = ss.tagName.toLowerCase(),
                      bs = {
                        tag_name: Ys
                      };
                    fg.indexOf(Ys) > -1 && !qs && (bs.$el_text = "a" === Ys.toLowerCase() || "button" === Ys.toLowerCase() ? wX(1024, Ov(ss)) : wX(1024, lg(ss)));
                    const gs = Lg(ss);
                    Ms || (null == Ps ? void 0 : Ps.includes("class")) || 0 >= gs.length || (bs.classes = gs.filter((function(ss) {
                      return "" !== ss
                    }))), Rb(ss.attributes, (function(qs) {
                      var Ys;
                      if ((!bv(ss) || -1 !== ["name", "id", "class", "aria-label"].indexOf(qs.name)) && !(null == Ps ? void 0 : Ps.includes(qs.name)) && !Ms && Bv(qs.value) && (!cq(Ys = qs.name) || "_ngcontent" !== Ys.substring(0, 10) && "_nghost" !== Ys.substring(0, 7))) {
                        let ss = qs.value;
                        "class" === qs.name && (ss = kg(ss).join(" ")), bs["attr__" + qs.name] = wX(1024, "href" === qs.name && as ? da(ss) : ss)
                      }
                    }));
                    let vs = 1,
                      Fs = 1,
                      zs = ss;
                    for (; zs = rX(zs);) vs++, zs.tagName === ss.tagName && Fs++;
                    return bs.nth_child = vs, bs.nth_of_type = Fs, bs
                  }(ss, Ps, as, Ys, gs)), Rb(function(ss) {
                    if (!Yv(ss)) return {};
                    const Ms = {};
                    return Rb(ss.attributes, (function(ss) {
                      if (ss.name && 0 === ss.name.indexOf("data-ph-capture-attribute")) {
                        const qs = ss.name.replace("data-ph-capture-attribute-", ""),
                          Ps = ss.value;
                        qs && Ps && Bv(Ps) && (Ms[qs] = Ps)
                      }
                    })), Ms
                  }(ss), ((ss, Ms) => {
                    ({}).hasOwnProperty.call(Os, Ms) || (Os[Ms] = ss)
                  }))
                })), ts) return {
                props: {},
                explicitNoCapture: ts
              };
              if (os > 0 && (ss = zs[os], Bs.splice(0, os)), as || (Bs[0].$el_text = Kg(ss, "a") || Kg(ss, "button") ? Ov(ss) : lg(ss)), Ds) {
                var Gs, Zs;
                Bs[0].attr__href = Ds;
                const ss = null === (Gs = Av(Ds)) || void 0 === Gs ? void 0 : Gs.host,
                  Ms = null == jM || null === (Zs = jM.location) || void 0 === Zs ? void 0 : Zs.host;
                ss && Ms && ss !== Ms && (is = Ds)
              }
              return {
                props: yb((Qs = qs.type, {
                  $event_type: Qs,
                  $ce_version: 1
                }), bs ? {} : {
                  $elements: Bs
                }, {
                  $elements_chain: (Us = Bs, Zq(Us) ? function(ss) {
                    return ss.map((ss => {
                      var Ms, qs;
                      let Ps = "";
                      if (ss.tag_name && (Ps += ss.tag_name), ss.attr_class) {
                        ss.attr_class.sort();
                        for (const Ms of ss.attr_class) Ps += `.${Ms.replace(/"/g,"")}`
                      }
                      const as = Ga(Ga(Ga(Ga({}, ss.text ? {
                          text: ss.text
                        } : {}), {}, {
                          "nth-child": null !== (Ms = ss.nth_child) && void 0 !== Ms ? Ms : 0,
                          "nth-of-type": null !== (qs = ss.nth_of_type) && void 0 !== qs ? qs : 0
                        }, ss.href ? {
                          href: ss.href
                        } : {}), ss.attr_id ? {
                          attr_id: ss.attr_id
                        } : {}), ss.attributes),
                        Ys = {};
                      return Cb(as).sort(((ss, Ms) => {
                        let [qs] = ss, [Ps] = Ms;
                        return function(ss, Ms) {
                          return Ms > ss ? -1 : ss > Ms ? 1 : 0
                        }(qs, Ps)
                      })).forEach((ss => {
                        let [Ms, qs] = ss;
                        return Ys[iv(Ms.toString())] = iv(qs.toString())
                      })), Ps += ":", Ps += Cb(Ys).map((ss => {
                        let [Ms, qs] = ss;
                        return `${Ms}="${qs}"`
                      })).join(""), Ps
                    })).join(";")
                  }(function(ss) {
                    return ss.map((ss => {
                      var Ms, qs;
                      const Ps = {
                        text: null === (Ms = ss.$el_text) || void 0 === Ms ? void 0 : Ms.slice(0, 400),
                        tag_name: ss.tag_name,
                        href: null === (qs = ss.attr__href) || void 0 === qs ? void 0 : qs.slice(0, 2048),
                        attr_class: Dv(ss),
                        attr_id: ss.attr__id,
                        nth_child: ss.nth_child,
                        nth_of_type: ss.nth_of_type,
                        attributes: {}
                      };
                      return Cb(ss).filter((ss => {
                        let [Ms] = ss;
                        return 0 === Ms.indexOf("attr__")
                      })).forEach((ss => {
                        let [Ms, qs] = ss;
                        return Ps.attributes[Ms] = qs
                      })), Ps
                    }))
                  }(Us)) : "")
                }, (null === (vs = Bs[0]) || void 0 === vs ? void 0 : vs.$el_text) ? {
                  $el_text: null === (Fs = Bs[0]) || void 0 === Fs ? void 0 : Fs.$el_text
                } : {}, is && "click" === qs.type ? {
                  $external_click_url: is
                } : {}, Os),
                target: ss
              };
              var Us, Qs
            }(Ps, {
              e: ss,
              maskAllElementAttributes: as.maskAllElementAttributes,
              maskAllText: as.maskAllText,
              elementAttributeIgnoreList: as.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: as.disableCaptureUrlHashes
            });
            if (Ys) return !1;
            const gs = this.getElementSelectors(Ps, bs);
            if (gs && gs.length > 0 && (qs.$element_selectors = gs), Ms === uX) {
              const Ms = ss.type || "clipboard";
              if ("paste" !== Ms) {
                var Fs, zs;
                const ss = null == jM || null === (Fs = jM.getSelection()) || void 0 === Fs ? void 0 : Fs.toString(),
                  Ms = Tg(ss);
                if (!Ms) return !1;
                qs.$selected_content = Ms, qs.$clipboard_text_length = null !== (zs = null == ss ? void 0 : ss.length) && void 0 !== zs ? zs : 0
              }
              qs.$copy_type = Ms
            }
            return null === (vs = this._client) || void 0 === vs || vs.capture(Ms, qs), !0
          }
        }
        isBrowserSupported() {
          return Uq(null == Mq ? void 0 : Mq.querySelectorAll)
        }
      },
      mX = class {
        constructor(ss) {
          this._instance = ss
        }
        refresh(ss) {
          const Ms = this._instance.config,
            qs = Qq(Ms.autocapture) ? Ms.autocapture : void 0;
          ss.enabled = !!Ms.autocapture, ss.rageclick = Ms.rageclick, ss.maskAllElementAttributes = Ms.mask_all_element_attributes, ss.maskAllText = Ms.mask_all_text, ss.disableCaptureUrlHashes = Ms.disable_capture_url_hashes, ss.getCurrentUrl = Ms.get_current_url, ss.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ss.url_allowlist = null == qs ? void 0 : qs.url_allowlist, ss.url_ignorelist = null == qs ? void 0 : qs.url_ignorelist, ss.dom_event_allowlist = null == qs ? void 0 : qs.dom_event_allowlist, ss.element_allowlist = null == qs ? void 0 : qs.element_allowlist, ss.css_selector_allowlist = null == qs ? void 0 : qs.css_selector_allowlist, ss.css_selector_ignorelist = null == qs ? void 0 : qs.css_selector_ignorelist, ss.element_attribute_ignorelist = null == qs ? void 0 : qs.element_attribute_ignorelist, ss.capture_copied_text = null == qs ? void 0 : qs.capture_copied_text
        }
      };
    const sd = Ab("[ExceptionAutocapture]"),
      Md = () => {},
      qd = ss => {
        var Ms;
        if (Uq(ss)) return null !== (Ms = ss.__posthog_layer__) && void 0 !== Ms ? Ms : ss.__rrweb_layer__
      };

    function Pd(ss, Ms, qs) {
      try {
        if (!(Ms in ss)) return Md;
        const Ps = {
            next: ss[Ms]
          },
          as = qs((function() {
            for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
            return Ps.next.apply(this, Ms)
          }));
        return Uq(as) && (as.prototype = as.prototype || {}, Object.defineProperties(as, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Ps
          }
        })), ss[Ms] = as, () => {
          if (ss[Ms] === as) return void(ss[Ms] = Ps.next);
          let qs = ss[Ms],
            Ys = qd(qs);
          for (; Ys;) {
            if (Ys.next === as) return void(Ys.next = Ps.next);
            qs = Ys.next, Ys = qd(qs)
          }
        }
      } catch (ss) {
        return Md
      }
    }
    const Yd = Ab("[TracingHeaders]"),
      bd = Ab("[Web Vitals]"),
      gd = 9e5,
      vd = ["CLS", "FCP", "INP", "LCP"],
      Fd = ["INP", "LCP"],
      zd = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Xd = "disabled",
      dd = "lazy_loading",
      od = Ab("[SessionRecording]"),
      Bd = [nM, IM, kM, xM, LM, TM, lM, AM, fM],
      Od = Ab("[Heatmaps]");

    function Jd(ss) {
      return Qq(ss) && "clientX" in ss && "clientY" in ss && Kq(ss.clientX) && Kq(ss.clientY)
    }
    const Dd = Ab("[Product Tours]"),
      td = ss => {
        var Ms;
        return !ss.config.disable_product_tours && !!(null === (Ms = ss.persistence) || void 0 === Ms ? void 0 : Ms.get_property(ys))
      },
      Gd = ["$set_once", "$set"],
      Zd = Ab("[SiteApps]"),
      Ud = "Error while initializing PostHog app with config id ",
      Qd = (ss, Ms) => (null == ss ? void 0 : ss.then) ? ss.then(Ms) : Ms(ss),
      Wd = "SDK is not enabled or survey functionality is not yet loaded",
      Ed = "Disabled. Not loading surveys.";
    var cd = class {
      constructor(ss, Ms) {
        this._configSource = ss, this._initialClientState = Ms, this.name = ZX, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ss => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ss.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), XX.warn("Remote config unavailable. Not loading surveys.");
          const Ms = ss.config.surveys;
          if (Hq(Ms)) return XX.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Iq(Ms) ? Ms : Ms.length > 0, XX.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ss => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Ms => this._notifyActiveMatchingSurveyCallback(Ms, ss)))
        }
      }
      setup(ss) {
        if (!this._disposed) return this._initializingClient = ss, Qd(ss.kv.initialize(), (() => {
          if (this._initializingClient !== ss || this._disposed) return;
          this._initializingClient = void 0, this._client = ss;
          const Ms = ss.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Ms.dispose() : (this._remoteConfigSubscription = Ms, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ss, Ms, qs, Ps, as;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, null === (Ms = this._surveyEventReceiver) || void 0 === Ms || Ms.dispose(), this._surveyEventReceiver = null, null === (qs = this._surveyManager) || void 0 === qs || null === (Ps = qs.dispose) || void 0 === Ps || Ps.call(qs), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ss => {
          ss.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (as = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === as || as.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ss => clearTimeout(ss))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ss, Ms;
        null === (ss = this._surveyManager) || void 0 === ss || null === (Ms = ss.clearInMemoryInProgressSurveyState) || void 0 === Ms || Ms.call(ss);
        try {
          var qs;
          null === (qs = this._surveyEventReceiver) || void 0 === qs || qs.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ss = [];
          for (let Ms = 0; Ms < localStorage.length; Ms++) {
            const qs = localStorage.key(Ms);
            ((null == qs ? void 0 : qs.startsWith("seenSurvey_")) || (null == qs ? void 0 : qs.startsWith("inProgressSurvey_"))) && ss.push(qs)
          }
          ss.forEach((ss => localStorage.removeItem(ss)))
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ss = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void XX.info("Already initializing surveys, skipping...");
        if (ss.disableSurveys) return void XX.info(Ed);
        if (ss.cookielessMode && this._configSource.isOptedOut()) return void XX.info("Not loading surveys in cookieless mode without consent.");
        const Ms = this._configSource.getExtensions();
        if (!Ms) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Eq(this._isSurveysEnabled) && !ss.advancedEnableSurveys) return;
        const qs = this._isSurveysEnabled || ss.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ss = Ms.generateSurveys;
          if (ss) return this._completeSurveyInitialization(ss, qs), void(this._isInitializingSurveys = !1);
          const Ps = Ms.loadExternalDependency;
          if (!Ps) return this._handleSurveyLoadError(yM), void(this._isInitializingSurveys = !1);
          Ps((ss => {
            try {
              if (this._disposed) return;
              const Ms = this._configSource.getExtensions();
              ss || !(null == Ms ? void 0 : Ms.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ss) : this._completeSurveyInitialization(Ms.generateSurveys, qs)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ss) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ss), ss
        }
      }
      _completeSurveyInitialization(ss, Ms) {
        var qs, Ps;
        if (this._disposed) return;
        this._surveyManager = ss(Ms), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const as = null === (qs = null !== (Ps = this._client) && void 0 !== Ps ? Ps : this._initialClientState) || void 0 === qs ? void 0 : qs.kv.get(vM);
        as && this._registerEventOrActionBasedSurveys(as), XX.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ss, Ms) {
        this._surveyInitializationFailed = !0, XX.error(ss, Ms), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: ss
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: ss
        })
      }
      onSurveysLoaded(ss) {
        return this._surveyCallbacks.push(ss), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Ms => Ms !== ss))
        }
      }
      getSurveys(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var qs;
        const Ps = null !== (qs = this._client) && void 0 !== qs ? qs : this._initialClientState;
        if (!Ps || this._disposed) return;
        if (this._config.disableSurveys) return XX.info(Ed), ss([]);
        const as = Ps.kv.get(vM);
        if (as && !Ms) return ss(as, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Ms => {
          let {
            surveys: qs,
            context: Ps
          } = Ms;
          this._disposed || ss(qs, Ps)
        })).catch((ss => XX.error("Error in survey callback", ss)));
        const Ys = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Ps.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ss => {
          try {
            return this._handleSurveyResponse(Ps, ss)
          } catch (ss) {
            return XX.error("Error processing surveys response", ss), this._handleSurveyResponse(Ps, {
              statusCode: 0,
              error: ss
            })
          }
        }), (ss => this._handleSurveyResponse(Ps, {
          statusCode: 0,
          error: ss
        })));
        this._getSurveysInFlightPromise = Ys;
        const bs = () => {
          this._getSurveysInFlightPromise === Ys && (this._getSurveysInFlightPromise = null)
        };
        Ys.then((Ms => {
          bs(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Ms.context), ss(Ms.surveys, Ms.context))
        }), bs).catch((ss => XX.error("Error in survey callback", ss)))
      }
      _sendSurveysRequest(ss, Ms) {
        const qs = this._client;
        return qs ? qs.sendRequest(ss, Ms) : new Promise((ss => ss({
          statusCode: 0,
          error: new Error(Wd)
        })))
      }
      _handleSurveyResponse(ss, Ms) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Wd
          }
        };
        const qs = Ms.statusCode;
        if (200 !== qs || !Ms.json) {
          const ss = `Surveys API could not be loaded, status: ${qs}`;
          return 0 !== qs ? XX.error(ss) : Ms.error || XX.warn(ss), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ss
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Ps = Ms.json.surveys || [];
        return ss.kv.set({
          [vM]: Ps,
          [FM]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Ps), {
          surveys: Ps,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ss) {
        var Ms;
        const qs = ss.filter((ss => function(ss) {
          return !(!ss.start_date || ss.end_date)
        }(ss) && (sX(ss) || function(ss) {
          var Ms;
          return !!(null === (Ms = ss.conditions) || void 0 === Ms || null === (Ms = Ms.actions) || void 0 === Ms || null === (Ms = Ms.values) || void 0 === Ms ? void 0 : Ms.length)
        }(ss))));
        null === (Ms = this._surveyEventReceiver) || void 0 === Ms || Ms.replace(qs)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ss, Ms;
        const qs = null === (ss = null !== (Ms = this._client) && void 0 !== Ms ? Ms : this._initialClientState) || void 0 === ss ? void 0 : ss.kv.get(FM);
        return Kq(qs) && Date.now() - qs > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Kq(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ss, Ms) {
        var qs;
        const Ps = {
          id: ss,
          current_iteration: null !== (qs = null == Ms ? void 0 : Ms.iteration) && void 0 !== qs ? qs : null
        };
        dX(Ps);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ss) {
        for (const Ms of this._surveyCallbacks) try {
          if (!ss.isLoaded) return Ms([], ss);
          this.getSurveys(Ms)
        } catch (ss) {
          XX.error("Error in survey callback", ss)
        }
      }
      getActiveMatchingSurveys(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Hq(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ss, Ms);
        XX.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ss) {
        var Ms, qs;
        if (this._disposed) return () => {};
        const Ps = {
          callback: ss,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Ps), this._startActiveMatchingSurveyConditions();
        const as = null === (Ms = null !== (qs = this._client) && void 0 !== qs ? qs : this._initialClientState) || void 0 === Ms ? void 0 : Ms.kv.get(vM);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !as && !Hq(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Ps, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Ps), () => {
          var ss;
          Ps.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ss => ss !== Ps)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ss = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ss || ss.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ss, Ms, qs;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ss = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ss || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Ms = (qs = this._configSource).onMatchingConditionsChanged) || void 0 === Ms ? void 0 : Ms.call(qs, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ss, Ms) {
        if (this._disposed || !ss.active) return;
        const qs = ++ss.revision,
          Ps = Ps => {
            if (!this._disposed && ss.active && qs === ss.revision) try {
              const qs = null != Ms ? Ms : {
                  isLoaded: !0
                },
                as = JSON.stringify([Ps, qs]);
              if (as === ss.lastResult) return;
              ss.lastResult = as, ss.callback(Ps, qs)
            } catch (ss) {
              XX.error("Error in active matching surveys callback", ss)
            }
          };
        try {
          Ms && !Ms.isLoaded ? Ps([]) : this.getActiveMatchingSurveys(Ps)
        } catch (ss) {
          XX.error("Error in active matching surveys callback", ss)
        }
      }
      _getSurveyById(ss) {
        let Ms = null;
        return this.getSurveys((qs => {
          var Ps;
          Ms = null !== (Ps = qs.find((Ms => Ms.id === ss))) && void 0 !== Ps ? Ps : null
        })), Ms
      }
      _checkSurveyEligibility(ss) {
        if (Hq(this._surveyManager)) return {
          eligible: !1,
          reason: Wd
        };
        const Ms = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return Ms ? this._surveyManager.checkSurveyEligibility(Ms) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ss) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Hq(this._surveyManager)) return {
          eligible: !1,
          reason: Wd
        };
        const Ms = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return Ms ? this._surveyManager.checkSurveyRenderability(Ms) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ss) {
        if (Hq(this._surveyManager)) return XX.warn("init was not called"), {
          visible: !1,
          disabledReason: Wd
        };
        const Ms = this._checkSurveyRenderability(ss);
        return {
          visible: Ms.eligible,
          disabledReason: Ms.reason
        }
      }
      canRenderSurveyAsync(ss, Ms) {
        return Hq(this._surveyManager) ? (XX.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Wd
        })) : new Promise((qs => {
          this.getSurveys((Ms => {
            var Ps;
            const as = null !== (Ps = Ms.find((Ms => Ms.id === ss))) && void 0 !== Ps ? Ps : null;
            if (as) {
              const ss = this._checkSurveyRenderability(as);
              qs({
                visible: ss.eligible,
                disabledReason: ss.reason
              })
            } else qs({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Ms)
        }))
      }
      renderSurvey(ss, Ms, qs) {
        var Ps;
        if (!this._configSource.isCapturing()) return;
        if (Hq(this._surveyManager)) return void XX.warn("init was not called");
        const as = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        if (!(null == as ? void 0 : as.id)) return void XX.warn("Survey not found");
        if (!oX.includes(as.type)) return void XX.warn(`Surveys of type ${as.type} cannot be rendered in the app`);
        const Ys = null == Mq ? void 0 : Mq.querySelector(Ms);
        if (Ys) {
          if (null === (Ps = as.appearance) || void 0 === Ps ? void 0 : Ps.surveyPopupDelaySeconds) {
            XX.info(`Rendering survey ${as.id} with delay of ${as.appearance.surveyPopupDelaySeconds} seconds`);
            const ss = setTimeout((() => {
              var Ms, Ps;
              this._renderTimeouts.delete(ss), !this._disposed && this._configSource.isCapturing() && (XX.info(`Rendering survey ${as.id} with delay of ${null===(Ms=as.appearance)||void 0===Ms?void 0:Ms.surveyPopupDelaySeconds} seconds`), null === (Ps = this._surveyManager) || void 0 === Ps || Ps.renderSurvey(as, Ys, qs), XX.info(`Survey ${as.id} rendered`))
            }), 1e3 * as.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ss)
          }
          this._surveyManager.renderSurvey(as, Ys, qs)
        } else XX.warn("Survey element not found")
      }
      displaySurvey(ss, Ms) {
        var qs;
        if (!this._configSource.isCapturing()) return;
        if (Hq(this._surveyManager)) return void XX.warn("init was not called");
        const Ps = this._getSurveyById(ss);
        if (!Ps) return void XX.warn("Survey not found");
        let as = Ps;
        if ((null === (qs = Ps.appearance) || void 0 === qs ? void 0 : qs.surveyPopupDelaySeconds) && Ms.ignoreDelay && (as = Ga(Ga({}, Ps), {}, {
            appearance: Ga(Ga({}, Ps.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Ms.displayType !== HF && Ms.initialResponses && XX.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Ms.ignoreConditions) {
          const ss = this._checkSurveyEligibility(Ps);
          if (!ss.eligible) return void XX.warn("Survey is not eligible to be displayed: ", ss.reason)
        }
        Ms.displayType !== KF ? this._surveyManager.handlePopoverSurvey(as, Ms) : this.renderSurvey(as, Ms.selector, Ms.properties)
      }
      cancelPendingSurvey(ss) {
        Hq(this._surveyManager) ? XX.warn("init was not called") : this._surveyManager.cancelSurvey(ss)
      }
      handlePageUnload() {
        var ss, Ms;
        null === (ss = this._surveyManager) || void 0 === ss || null === (Ms = ss.handlePageUnload) || void 0 === Ms || Ms.call(ss)
      }
    };

    function Sd(ss, Ms, qs) {
      if (Hq(ss)) return !1;
      switch (qs) {
        case "exact":
          return ss === Ms;
        case "contains": {
          const qs = Ms.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(qs, "i").test(ss)
        }
        case "regex":
          try {
            return new RegExp(Ms).test(ss)
          } catch (ss) {
            return !1
          }
        default:
          return !1
      }
    }
    var pd = class {
        constructor(ss) {
          this._instance = ss, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Nz, this._checkStep = (ss, Ms) => this._checkStepEvent(ss, Ms) && this._checkStepUrl(ss, Ms) && this._checkStepElement(ss, Ms) && this._checkStepProperties(ss, Ms), this._checkStepEvent = (ss, Ms) => !(null == Ms ? void 0 : Ms.event) || (null == ss ? void 0 : ss.event) === (null == Ms ? void 0 : Ms.event)
        }
        init() {
          var ss, Ms;
          Eq(null === (ss = this._instance) || void 0 === ss ? void 0 : ss._addCaptureHook) || (this._captureHookUnsubscribe = null === (Ms = this._instance) || void 0 === Ms ? void 0 : Ms._addCaptureHook(((ss, Ms) => {
            this.on(ss, Ms)
          })))
        }
        dispose() {
          var ss, Ms;
          null === (ss = this._captureHookUnsubscribe) || void 0 === ss || ss.call(this), this._captureHookUnsubscribe = void 0, null === (Ms = this._instance) || void 0 === Ms || null === (Ms = Ms.autocapture) || void 0 === Ms || Ms.setElementSelectors(new Set, this), this._debugEventEmitter = new Nz
        }
        register(ss) {
          var Ms, qs;
          if (!Eq(null === (Ms = this._instance) || void 0 === Ms ? void 0 : Ms._addCaptureHook) && (ss.forEach((ss => {
              var Ms;
              this._actionRegistry.add(ss), null === (Ms = ss.steps) || void 0 === Ms || Ms.forEach((ss => {
                this._actionEvents.add((null == ss ? void 0 : ss.event) || "")
              }))
            })), null === (qs = this._instance) || void 0 === qs ? void 0 : qs.autocapture)) {
            const ss = new Set;
            this._actionRegistry.forEach((Ms => {
              var qs;
              null === (qs = Ms.steps) || void 0 === qs || qs.forEach((Ms => {
                (null == Ms ? void 0 : Ms.selector) && ss.add(Ms.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ss, this)
          }
        }
        replace(ss) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ss)
        }
        on(ss, Ms) {
          null != Ms && 0 != ss.length && (this._actionEvents.has(ss) || this._actionEvents.has(Ms.event)) && this._actionRegistry.forEach((ss => {
            this._checkAction(Ms, ss) && this._debugEventEmitter.emit("actionCaptured", ss.name)
          }))
        }
        _addActionHook(ss) {
          this.onAction("actionCaptured", (Ms => ss(Ms)))
        }
        _checkAction(ss, Ms) {
          if (null == (null == Ms ? void 0 : Ms.steps)) return !1;
          for (const qs of Ms.steps)
            if (this._checkStep(ss, qs)) return !0;
          return !1
        }
        onAction(ss, Ms) {
          return this._debugEventEmitter.on(ss, Ms)
        }
        _checkStepUrl(ss, Ms) {
          if (null == Ms ? void 0 : Ms.url) {
            var qs;
            const Ps = null == ss || null === (qs = ss.properties) || void 0 === qs ? void 0 : qs.$current_url;
            if (!Ps || "string" != typeof Ps) return !1;
            if (!Sd(Ps, Ms.url, Ms.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ss, Ms) {
          return !!this._checkStepHref(ss, Ms) && !!this._checkStepText(ss, Ms) && !!this._checkStepSelector(ss, Ms)
        }
        _checkStepHref(ss, Ms) {
          var qs;
          if (!(null == Ms ? void 0 : Ms.href)) return !0;
          const Ps = this._getElementsList(ss);
          if (Ps.length > 0) return Ps.some((ss => Sd(ss.href, Ms.href, Ms.href_matching || "exact")));
          const as = (null == ss || null === (qs = ss.properties) || void 0 === qs ? void 0 : qs.$elements_chain) || "";
          return !!as && Sd(function(ss) {
            const Ms = ss.match(/(?::|")href="(.*?)"/);
            return Ms ? Ms[1] : ""
          }(as), Ms.href, Ms.href_matching || "exact")
        }
        _checkStepText(ss, Ms) {
          var qs;
          if (!(null == Ms ? void 0 : Ms.text)) return !0;
          const Ps = this._getElementsList(ss);
          if (Ps.length > 0) return Ps.some((ss => Sd(ss.text, Ms.text, Ms.text_matching || "exact") || Sd(ss.$el_text, Ms.text, Ms.text_matching || "exact")));
          const as = (null == ss || null === (qs = ss.properties) || void 0 === qs ? void 0 : qs.$elements_chain) || "";
          return !!as && (Ys = function(ss) {
            const Ms = [],
              qs = /(?::|")text="(.*?)"/g;
            let Ps;
            for (; !Hq(Ps = qs.exec(ss));) Ms.includes(Ps[1]) || Ms.push(Ps[1]);
            return Ms
          }(as), bs = Ms.text, gs = Ms.text_matching || "exact", Ys.some((ss => Sd(ss, bs, gs))));
          var Ys, bs, gs
        }
        _checkStepSelector(ss, Ms) {
          var qs, Ps;
          if (!(null == Ms ? void 0 : Ms.selector)) return !0;
          const as = null == ss || null === (qs = ss.properties) || void 0 === qs ? void 0 : qs.$element_selectors;
          if (null == as ? void 0 : as.includes(Ms.selector)) return !0;
          const Ys = (null == ss || null === (Ps = ss.properties) || void 0 === Ps ? void 0 : Ps.$elements_chain) || "";
          if (Ms.selector_regex && Ys) try {
            return new RegExp(Ms.selector_regex).test(Ys)
          } catch (ss) {
            return !1
          }
          return !1
        }
        _getElementsList(ss) {
          var Ms;
          return null == (null == ss || null === (Ms = ss.properties) || void 0 === Ms ? void 0 : Ms.$elements) ? [] : null == ss ? void 0 : ss.properties.$elements
        }
        _checkStepProperties(ss, Ms) {
          return !(null == Ms ? void 0 : Ms.properties) || 0 === Ms.properties.length || aX(Ms.properties.reduce(((ss, Ms) => {
            const qs = Zq(Ms.value) ? Ms.value.map(String) : null != Ms.value ? [String(Ms.value)] : [];
            return ss[Ms.key] = {
              values: qs,
              operator: Ms.operator || "exact"
            }, ss
          }), {}), null == ss ? void 0 : ss.properties)
        }
      },
      Hd = class {
        constructor(ss, Ms) {
          var qs, Ps;
          this._pendingActivatedItems = [], this._instance = ss, this._onActivationChanged = Ms, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (qs = this._instance) || void 0 === qs || null === (Ps = qs.onSessionId) || void 0 === Ps ? void 0 : Ps.call(qs, (ss => this._onSessionIdChanged(ss)))
        }
        _shouldPersistArmedActivation(ss) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ss) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ss, Ms) {
          return !!ss && aX(ss.propertyFilters, null == Ms ? void 0 : Ms.properties)
        }
        _buildEventToItemMap(ss, Ms) {
          const qs = new Map;
          return ss.forEach((ss => {
            var Ps;
            null === (Ps = ss.conditions) || void 0 === Ps || null === (Ps = Ps[Ms]) || void 0 === Ps || null === (Ps = Ps.values) || void 0 === Ps || Ps.forEach((Ms => {
              if (null == Ms ? void 0 : Ms.name) {
                const Ps = qs.get(Ms.name) || [];
                Ps.push(ss.id), qs.set(Ms.name, Ps)
              }
            }))
          })), qs
        }
        _getMatchingItems(ss, Ms, qs) {
          const Ps = (qs === DF ? this._eventToItems : this._cancelEventToItems).get(ss);
          let as = [];
          return this._getItems((ss => {
            as = ss.filter((ss => null == Ps ? void 0 : Ps.includes(ss.id)))
          })), as.filter((Ps => {
            var as;
            const Ys = null === (as = Ps.conditions) || void 0 === as || null === (as = as[qs]) || void 0 === as || null === (as = as.values) || void 0 === as ? void 0 : as.find((Ms => Ms.name === ss));
            return this._doesEventMatchFilter(Ys, Ms)
          }))
        }
        register(ss) {
          this._register(ss, !1)
        }
        replace(ss) {
          this._register(ss, !0)
        }
        _register(ss, Ms) {
          var qs;
          Eq(null === (qs = this._instance) || void 0 === qs ? void 0 : qs._addCaptureHook) || (this._setupEventBasedItems(ss, Ms), this._setupActionBasedItems(ss, Ms))
        }
        _setupActionBasedItems(ss, Ms) {
          const qs = ss.filter((ss => {
            var Ms;
            return null === (Ms = ss.conditions) || void 0 === Ms || null === (Ms = Ms.actions) || void 0 === Ms || null === (Ms = Ms.values) || void 0 === Ms ? void 0 : Ms.length
          }));
          var Ps;
          if (Ms && this._actionToItems.clear(), 0 === qs.length) return void(Ms && (null === (Ps = this._actionMatcher) || void 0 === Ps || Ps.replace([])));
          this._actionMatcher || (this._actionMatcher = new pd(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ss => this.onAction(ss))));
          const as = [];
          qs.forEach((ss => {
            var Ms;
            null === (Ms = ss.conditions) || void 0 === Ms || null === (Ms = Ms.actions) || void 0 === Ms || Ms.values.forEach((Ms => {
              if (as.push(Ms), Ms.name) {
                var qs;
                const Ps = null !== (qs = this._actionToItems.get(Ms.name)) && void 0 !== qs ? qs : [];
                Ps.includes(ss.id) || Ps.push(ss.id), this._actionToItems.set(Ms.name, Ps)
              }
            }))
          })), Ms ? this._actionMatcher.replace(as) : this._actionMatcher.register(as)
        }
        _mergeItemMaps(ss, Ms) {
          Ms.forEach(((Ms, qs) => {
            var Ps;
            const as = null !== (Ps = ss.get(qs)) && void 0 !== Ps ? Ps : [];
            Ms.forEach((ss => {
              as.includes(ss) || as.push(ss)
            })), ss.set(qs, as)
          }))
        }
        _setupEventBasedItems(ss, Ms) {
          var qs, Ps;
          const as = ss.filter((ss => {
              var Ms, qs;
              return (null === (Ms = ss.conditions) || void 0 === Ms ? void 0 : Ms.events) && (null === (qs = ss.conditions) || void 0 === qs || null === (qs = qs.events) || void 0 === qs || null === (qs = qs.values) || void 0 === qs ? void 0 : qs.length) > 0
            })),
            Ys = ss.filter((ss => {
              var Ms, qs;
              return (null === (Ms = ss.conditions) || void 0 === Ms ? void 0 : Ms.cancelEvents) && (null === (qs = ss.conditions) || void 0 === qs || null === (qs = qs.cancelEvents) || void 0 === qs || null === (qs = qs.values) || void 0 === qs ? void 0 : qs.length) > 0
            })),
            bs = this._buildEventToItemMap(ss, DF),
            gs = this._buildEventToItemMap(ss, tF);
          Ms ? (this._eventToItems = bs, this._cancelEventToItems = gs) : (this._mergeItemMaps(this._eventToItems, bs), this._mergeItemMaps(this._cancelEventToItems, gs)), (0 !== as.length || 0 !== Ys.length || ss.some((ss => {
            var Ms;
            return null === (Ms = ss.conditions) || void 0 === Ms || null === (Ms = Ms.actions) || void 0 === Ms || null === (Ms = Ms.values) || void 0 === Ms ? void 0 : Ms.length
          }))) && (null !== (qs = this._captureHookUnsubscribe) && void 0 !== qs || (this._captureHookUnsubscribe = null === (Ps = this._instance) || void 0 === Ps ? void 0 : Ps._addCaptureHook(((ss, Ms) => {
            this.onEvent(ss, Ms)
          }))))
        }
        onEvent(ss, Ms) {
          var qs, Ps;
          const as = this._getLogger(),
            Ys = (null == Ms || null === (qs = Ms.properties) || void 0 === qs ? void 0 : qs.$survey_id) || (null == Ms || null === (Ps = Ms.properties) || void 0 === Ps ? void 0 : Ps.$product_tour_id);
          if (Ys && this.getActivatedIds().includes(Ys)) {
            const qs = this._activationOutcome(ss, Ys, Ms);
            if ("consume" === qs) return as.info("event consumed activated item, removing it", {
              event: ss,
              itemId: Ys
            }), void this._deactivateItems([Ys]);
            if ("persist" === qs) return as.info("shown item promoted to persisted activation", {
              event: ss,
              itemId: Ys
            }), this._persistActivation(Ys), void this._clearActivationTimestamps([Ys])
          }
          if (this._cancelEventToItems.has(ss)) {
            const qs = this._getMatchingItems(ss, Ms, tF);
            qs.length > 0 && (as.info("cancel event matched, cancelling items", {
              event: ss,
              itemsToCancel: qs.map((ss => ss.id))
            }), this._deactivateItems(qs.map((ss => ss.id))), qs.forEach((ss => this._cancelPendingItem(ss.id))))
          }
          if (!this._eventToItems.has(ss)) return;
          as.info("event name matched", {
            event: ss,
            eventPayload: Ms,
            items: this._eventToItems.get(ss)
          });
          const bs = this._getMatchingItems(ss, Ms, DF);
          this._activateItems(bs.map((ss => ss.id)))
        }
        onAction(ss) {
          this._actionToItems.has(ss) && this._activateItems(this._actionToItems.get(ss) || [])
        }
        _activateItems(ss) {
          var Ms, qs;
          if (0 === ss.length) return;
          const Ps = !!(null === (Ms = this._instance) || void 0 === Ms || null === (qs = Ms.get_session_id) || void 0 === qs ? void 0 : qs.call(Ms)),
            as = [];
          for (const Ys of ss) Ps && this._shouldPersistArmedActivation(Ys) ? this._persistActivation(Ys) && this._recordActivationTimestamp(Ys) : as.push(Ys);
          as.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...as])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ss) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Ms => Ms !== ss));
          const Ms = this._getPersistedActivatedIds();
          return !Ms.includes(ss) && (this._setActivatedItems([...Ms, ss]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ss) {
          const Ms = new Set(ss);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ss => !Ms.has(ss)));
          const qs = this._getRawPersistedActivatedIds(),
            Ps = qs.filter((ss => !Ms.has(ss)));
          Ps.length !== qs.length && (this._setActivatedItems(Ps), 0 === Ps.length && this._clearActivationSession()), this._clearActivationTimestamps(ss), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var ss;
            null === (ss = this._onActivationChanged) || void 0 === ss || ss.call(this)
          } catch (ss) {
            this._getLogger().error("Error while handling activated items change", ss)
          }
        }
        _getRawActivationTimestamps() {
          var ss;
          const Ms = this._getActivationTimestampsKey();
          if (!Ms) return {};
          const qs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[Ms];
          return qs && "object" == typeof qs ? qs : {}
        }
        _recordActivationTimestamp(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const Ms = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Ga(Ga({}, Ms), {}, {
            [ss]: Date.now()
          }))
        }
        _clearActivationTimestamps(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const Ms = this._getRawActivationTimestamps(),
            qs = {};
          let Ps = !1;
          for (const [as, Ys] of Object.entries(Ms)) ss.includes(as) ? Ps = !0 : qs[as] = Ys;
          Ps && (Wq(qs) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(qs))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ss) {
          if (!this._getPersistedActivatedIds().includes(ss)) return;
          const Ms = this._getRawActivationTimestamps()[ss];
          return Kq(Ms) ? Ms : void 0
        }
        _getRawPersistedActivatedIds() {
          var ss;
          const Ms = this._getActivatedKey();
          return (null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[Ms]) || []
        }
        _getPersistedActivatedIds() {
          var ss, Ms, qs;
          const Ps = this._getRawPersistedActivatedIds();
          if (0 === Ps.length) return [];
          const as = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[this._getActivatedSessionKey()],
            Ys = null === (Ms = this._instance) || void 0 === Ms || null === (qs = Ms.get_session_id) || void 0 === qs ? void 0 : qs.call(Ms);
          return Ys && as === Ys ? Ps : []
        }
        _stampActivationSession() {
          var ss, Ms;
          const qs = null === (ss = this._instance) || void 0 === ss || null === (Ms = ss.get_session_id) || void 0 === Ms ? void 0 : Ms.call(ss);
          qs && this._setActivatedSession(qs)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ss) {
          var Ms;
          const qs = null === (Ms = this._instance) || void 0 === Ms || null === (Ms = Ms.persistence) || void 0 === Ms ? void 0 : Ms.props[this._getActivatedSessionKey()];
          if (qs && qs !== ss) {
            const ss = this._getRawPersistedActivatedIds(),
              Ms = this._getRawActivationTimestamps();
            ss.length > 0 && (this._setActivatedItems([]), ss.filter((ss => Kq(Ms[ss]))).forEach((ss => this._cancelPendingItem(ss)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ss.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ss => !this._isItemPermanentlyIneligible(ss)))
        }
        dispose() {
          var ss, Ms, qs;
          null === (ss = this._sessionIdUnsubscribe) || void 0 === ss || ss.call(this), this._sessionIdUnsubscribe = void 0, null === (Ms = this._captureHookUnsubscribe) || void 0 === Ms || Ms.call(this), this._captureHookUnsubscribe = void 0, null === (qs = this._actionMatcher) || void 0 === qs || qs.dispose(), this._actionMatcher = void 0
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
      Kd = class extends Hd {
        constructor(ss, Ms) {
          super(ss, Ms)
        }
        _getActivatedKey() {
          return zM
        }
        _getActivatedSessionKey() {
          return XM
        }
        _getActivationTimestampsKey() {
          return dM
        }
        _writeActivationTimestamps(ss) {
          var Ms;
          null === (Ms = this._instance) || void 0 === Ms || null === (Ms = Ms.persistence) || void 0 === Ms || Ms.register({
            $surveys_activated_timestamps: ss
          })
        }
        _clearActivationTimestampsStore() {
          var ss;
          null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss || ss.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ss) {
          var Ms;
          let qs;
          this._getItems((Ms => {
            qs = Ms.find((Ms => Ms.id === ss))
          }));
          const Ps = null == qs || null === (Ms = qs.appearance) || void 0 === Ms ? void 0 : Ms.surveyPopupDelaySeconds;
          return Kq(Ps) && Ps > 0
        }
        _getShownEventName() {
          return QF
        }
        _getItems(ss) {
          var Ms;
          null === (Ms = this._instance) || void 0 === Ms || Ms.getSurveys(ss)
        }
        _cancelPendingItem(ss) {
          var Ms;
          null === (Ms = this._instance) || void 0 === Ms || Ms.cancelPendingSurvey(ss)
        }
        _getLogger() {
          return XX
        }
        _setActivatedItems(ss) {
          var Ms;
          null === (Ms = this._instance) || void 0 === Ms || null === (Ms = Ms.persistence) || void 0 === Ms || Ms.register({
            $surveys_activated: ss
          })
        }
        _setActivatedSession(ss) {
          var Ms;
          null === (Ms = this._instance) || void 0 === Ms || null === (Ms = Ms.persistence) || void 0 === Ms || Ms.register({
            $surveys_activated_session: ss
          })
        }
        _clearActivatedSession() {
          var ss;
          null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss || ss.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(ss, Ms, qs) {
          var Ps;
          if (ss === EF && !1 === (null == qs || null === (Ps = qs.properties) || void 0 === Ps ? void 0 : Ps.$survey_completed)) return "ignore";
          let as;
          return this._getItems((ss => {
            as = ss.find((ss => ss.id === Ms))
          })), !as || function(ss) {
            var Ms;
            return sX(ss) && !!(null === (Ms = ss.conditions) || void 0 === Ms || null === (Ms = Ms.events) || void 0 === Ms ? void 0 : Ms.repeatedActivation) || "always" === ss.schedule
          }(as) ? ss === QF ? "consume" : "ignore" : ss === QF ? "persist" : ss === WF || ss === EF ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      nd = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          if ("string" == typeof ss) return this._instance.get_property(ss);
          const Ms = {};
          for (const qs of ss) {
            const ss = this._instance.get_property(qs);
            Eq(ss) || (Ms[qs] = ss)
          }
          return Ms
        }
        set(ss, Ms) {
          this._instance.register("string" == typeof ss ? {
            [ss]: Ms
          } : ss)
        }
        remove(ss) {
          "string" != typeof ss ? ss.forEach((ss => this._instance.unregister(ss))) : this._instance.unregister(ss)
        }
      },
      Id = class {
        constructor(ss) {
          this._instance = ss
        }
        get() {
          const ss = this._instance.config;
          return {
            disableSurveys: ss.disable_surveys,
            cookielessMode: !!ss.cookieless_mode,
            advancedEnableSurveys: ss.advanced_enable_surveys,
            requestTimeoutMs: ss.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const ss = null == Fq ? void 0 : Fq.__PosthogExtensions__;
          if (!ss) return;
          const {
            generateSurveys: Ms,
            loadExternalDependency: qs
          } = ss;
          return {
            generateSurveys: Ms ? ss => Ms(this._instance, ss) : void 0,
            loadExternalDependency: qs ? ss => qs(this._instance, "surveys", ss) : void 0
          }
        }
        createEventReceiver(ss) {
          return new Kd(this._instance, ss)
        }
        onMatchingConditionsChanged(ss) {
          const Ms = this._instance._addCaptureHook((Ms => {
              "$pageview" !== Ms && Ms !== QF && Ms !== WF && Ms !== EF || ss()
            })),
            qs = () => ss();
          wb(jM, "PHSurveyShown", qs);
          let Ps = !1;
          const as = this._instance.onFeatureFlags((() => {
            Ps && ss()
          }));
          return Ps = !0, () => {
            Ps = !1, Ms(), as(), null == jM || jM.removeEventListener("PHSurveyShown", qs)
          }
        }
      };
    const kd = (null == jM ? void 0 : jM.location) ? yv(jM.location.hash, "__posthog") || yv(location.hash, "state") : null,
      xd = "_postHogToolbarParams",
      Ld = Ab("[Toolbar]"),
      Td = Ab("[FeatureFlags]"),
      ld = Ab("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Ad = "\" failed. Feature flags didn't load in time.",
      fd = [502, 504],
      Rd = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      yd = "connection_error",
      Cd = ss => {
        const Ms = {};
        for (let qs = 0; ss.length > qs; qs++) Ms[ss[qs]] = !0;
        return Ms
      },
      ed = ss => {
        const Ms = {};
        for (const [qs, Ps] of Cb(ss || {})) Ps && (Ms[qs] = Ps);
        return Ms
      };
    var hd = class {
      constructor(ss) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Td, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ss = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ss && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ss, Ms;
          const qs = this._refreshIntervalMs,
            Ps = null !== (ss = this._dueRefreshIntervalMs) && void 0 !== ss ? ss : qs;
          Eq(qs) || Eq(Ps) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Ms = this._lastRefreshAt) && void 0 !== Ms ? Ms : 0) < Ps || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? qs : Math.min(2 * Ps, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var ss;
          "visible" === (null === (ss = this._document) || void 0 === ss ? void 0 : ss.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = ss
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(ss) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (ss) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = ss, this._logger = ss.logger.createLogger("[FeatureFlags]"), Qd(ss.kv.initialize(), (() => {
          this._initializingClient === ss && (this._initializingClient = void 0, this._client = ss, this._finishSetup(ss))
        }))
      }
      _finishSetup(ss) {
        var Ms;
        if (this._client === ss) return this._window && wb(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ss.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Ms = this._crossTabPersistence) || void 0 === Ms ? void 0 : Ms.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ss;
        const Ms = this._config.refreshIntervalMs,
          qs = !this._config.remoteRequestsDisabled && this._document && !Eq(Ms) && Ms > 0 ? Ms : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = qs), qs !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Eq(qs) || (this._refreshIntervalMs = qs, this._dueRefreshIntervalMs = qs, this._scheduleNextRefresh(), (null === (ss = this._document) || void 0 === ss ? void 0 : ss.addEventListener) && (wb(this._document, Us, this._onVisibilityChange), fb(Rd, (ss => {
          wb(this._document, ss, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Eq(this._refreshIntervalMs) || (Eq(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ss, Ms;
        Eq(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ss = this._document) || void 0 === ss || null === (Ms = ss.removeEventListener) || void 0 === Ms || Ms.call(ss, "visibilitychange", this._onVisibilityChange), fb(Rd, (ss => {
          var Ms, qs;
          null === (Ms = this._document) || void 0 === Ms || null === (qs = Ms.removeEventListener) || void 0 === qs || qs.call(Ms, ss, this._onUserInteraction, {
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
        var ss, Ms, qs;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "PM"), this._settleReloads(this._activeReloads, "PM"), this._client && (this._clearDebouncer(), null === (ss = this._dynamicProperties) || void 0 === ss || ss.dispose(), this._dynamicProperties = void 0, null === (Ms = this._crossTabPersistenceUnsubscribe) || void 0 === Ms || Ms.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (qs = this._window) || void 0 === qs || qs.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ss) {
        var Ms;
        return this._bootstrapState && ss in this._bootstrapState ? this._bootstrapState[ss] : null === (Ms = this._client) || void 0 === Ms ? void 0 : Ms.kv.get(ss)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ss;
        return !Eq(null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ss) {
        this._persist((() => {
          var Ms;
          return null === (Ms = this._client) || void 0 === Ms ? void 0 : Ms.kv.set(ss)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ss, Ms, qs) {
        if (!this._crossTabPersistence || !ss.$enabled_feature_flags) return;
        const Ps = this._prop("$enabled_feature_flags") || {},
          as = ss.$enabled_feature_flags || {},
          Ys = Ms.flags || Ms.featureFlags,
          bs = Ms.flags ? Object.entries(Ms.flags).filter((ss => {
            let [, Ms] = ss;
            return !(null == Ms ? void 0 : Ms.failed)
          })).map((ss => {
            let [Ms] = ss;
            return Ms
          })) : [],
          Fs = !!Ms.errorsWhileComputingFlags && !!Ms.flags,
          Bs = Fs ? bs : qs && !Zq(Ys) ? Object.keys(Ys || {}) : Array.from(new Set([...Object.keys(Ps), ...Object.keys(as)])),
          Os = this._prop("$feature_flag_payloads") || {},
          is = ss.$feature_flag_payloads || {},
          Ds = Fs || qs ? Bs : Array.from(new Set([...Object.keys(Os), ...Object.keys(is)])),
          Gs = !Fs && !qs,
          Zs = !!Gs || Bs,
          Us = !!Gs || Ds,
          Qs = {
            [gs]: Zs,
            [os]: Zs,
            [ts]: Us
          };
        ss.$feature_flag_details && (Qs[vs] = Zs);
        for (const gs of [Xs, zs, ds]) Eq(ss[gs]) || (Qs[gs] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Qs)
      }
      _remove(ss) {
        this._persist((() => {
          var Ms;
          return null === (Ms = this._client) || void 0 === Ms ? void 0 : Ms.kv.remove(ss)
        }))
      }
      _persist(ss) {
        try {
          ss()
        } catch (ss) {
          this._logger.error("Failed to update feature flag persistence", ss)
        }
      }
      _rebuildEventProperties() {
        const ss = {};
        for (const Ps of [gs, ts, Xs, Gs]) {
          const Ms = this._prop(Ps);
          Eq(Ms) || (ss[Ps] = Ms)
        }
        this._baseEventProperties = ss;
        const Ms = Ga({}, ss),
          qs = this._prop(os);
        if (qs)
          for (const [Ps, as] of Object.entries(qs)) Ms[`$feature/${Ps}`] = as;
        this._eventPropertiesWithFlagValues = Ms
      }
      _isCacheStale() {
        const ss = this._config.cacheTtlMs;
        if (!ss || 0 >= ss) return !1;
        const Ms = this._prop(zs);
        return "number" != typeof Ms || Date.now() - Ms > ss
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ss = this._config.evaluationContexts;
        return (null == ss ? void 0 : ss.length) ? ss.filter((ss => {
          const Ms = ss && "string" == typeof ss && ss.trim().length > 0;
          return Ms || this._logger.error("Invalid evaluation context found:", ss, "Expected non-empty string"), Ms
        })) : []
      }
      _getValidFlagKeys() {
        const ss = this._config.flagKeys;
        if (!Eq(ss)) return ss.filter((ss => {
          const Ms = ss && "string" == typeof ss && ss.trim().length > 0;
          return Ms || this._logger.error("Invalid flag key found:", ss, "Expected non-empty string"), Ms
        }))
      }
      initialize() {
        var ss, Ms;
        const qs = this._config,
          Ps = null !== (ss = null === (Ms = qs.bootstrap) || void 0 === Ms ? void 0 : Ms.featureFlags) && void 0 !== ss ? ss : {};
        if (Object.keys(Ps).length) {
          var as, Ys;
          const ss = null !== (as = null === (Ys = qs.bootstrap) || void 0 === Ys ? void 0 : Ys.featureFlagPayloads) && void 0 !== as ? as : {},
            Ms = Object.keys(Ps).filter((ss => !Eq(Ps[ss]))).reduce(((ss, Ms) => (ss[Ms] = Ps[Ms], ss)), {}),
            bs = Object.keys(ss).filter((ss => Ms[ss])).reduce(((Ms, qs) => (Ms[qs] = ss[qs], Ms)), {});
          return this._receivedFeatureFlags({
            featureFlags: Ms,
            featureFlagPayloads: bs
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ss, Ms, qs) {
        var Ps, as;
        const Ys = (null == qs ? void 0 : qs.merge) && null !== (Ps = this._prop("$enabled_feature_flags")) && void 0 !== Ps ? Ps : {},
          bs = (null == qs ? void 0 : qs.merge) && null !== (as = this._prop("$feature_flag_payloads")) && void 0 !== as ? as : {},
          gs = Ga(Ga({}, Ys), ss),
          vs = Ga(Ga({}, bs), Ms),
          Fs = {};
        for (const [zs, Xs] of Object.entries(gs)) Fs[zs] = {
          key: zs,
          enabled: OY(Xs),
          variant: JY(Xs),
          reason: void 0,
          metadata: Eq(null == vs ? void 0 : vs[zs]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: vs[zs]
          }
        };
        this._receivedFeatureFlags({
          flags: Fs
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ss = this._prop(vs),
          Ms = this._prop(Gs),
          qs = this._prop(Zs);
        if (!qs && !Ms) return ss || {};
        const Ps = yb({}, ss || {}),
          as = [...new Set([...Object.keys(qs || {}), ...Object.keys(Ms || {})])];
        for (const gs of as) {
          var Ys, bs;
          const ss = Ps[gs],
            as = null == Ms ? void 0 : Ms[gs],
            vs = Eq(as) ? null !== (Ys = null == ss ? void 0 : ss.enabled) && void 0 !== Ys && Ys : !!as,
            Fs = Eq(as) ? null == ss ? void 0 : ss.variant : "string" == typeof as ? as : void 0,
            zs = null == qs ? void 0 : qs[gs],
            Xs = Ga(Ga({}, ss), {}, {
              enabled: vs,
              variant: vs ? null != Fs ? Fs : null == ss ? void 0 : ss.variant : void 0
            });
          vs !== (null == ss ? void 0 : ss.enabled) && (Xs.original_enabled = null == ss ? void 0 : ss.enabled), Fs !== (null == ss ? void 0 : ss.variant) && (Xs.original_variant = null == ss ? void 0 : ss.variant), zs && (Xs.metadata = Ga(Ga({}, null == ss ? void 0 : ss.metadata), {}, {
            payload: zs,
            original_payload: null == ss || null === (bs = ss.metadata) || void 0 === bs ? void 0 : bs.payload
          })), Ps[gs] = Xs
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ss,
          overriddenPayloads: qs,
          finalDetails: Ps
        }), this._override_warning = !0), Ps
      }
      getAllFeatureFlags() {
        const ss = this.getFlagVariants(),
          Ms = this.getFlagPayloads();
        return Object.keys(ss).map((qs => {
          const Ps = ss[qs];
          return {
            key: qs,
            enabled: OY(Ps),
            variant: JY(Ps),
            payload: BY(Ms[qs])
          }
        }))
      }
      getFlagVariants() {
        const ss = this._prop(os),
          Ms = this._prop(Gs);
        if (!Ms) return ss || {};
        const qs = yb({}, ss || {}),
          Ps = Object.keys(Ms);
        for (let as = 0; Ps.length > as; as++) qs[Ps[as]] = Ms[Ps[as]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ss,
          overriddenFlags: Ms,
          finalFlags: qs
        }), this._override_warning = !0), qs
      }
      getFlagPayloads() {
        const ss = this._prop(ts),
          Ms = this._prop(Zs);
        if (!Ms) return ss || {};
        const qs = yb({}, ss || {}),
          Ps = Object.keys(Ms);
        for (let as = 0; Ps.length > as; as++) qs[Ps[as]] = Ms[Ps[as]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ss,
          overriddenPayloads: Ms,
          finalPayloads: qs
        }), this._override_warning = !0), qs
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((ss => {
          try {
            ss()
          } catch (ss) {
            this._logger.error("Error while running feature flags reloading callback", ss)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((ss => {
          this._pendingReloads.add(ss), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(ss, Ms) {
        ss.forEach((ss => ss({
          status: Ms
        }))), ss.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ss) {
        return this._reloadingHandlers.push(ss), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Ms => Ms !== ss))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(ss) {
        this.$anon_distinct_id = ss
      }
      setReloadingPaused(ss) {
        this._reloadingDisabled = ss
      }
      resetFlagCallReported() {
        this._remove(is)
      }
      _callFlagsEndpoint(ss) {
        var Ms;
        this._clearDebouncer();
        const qs = this._client;
        if (!qs || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Ps = {
          token: qs.projectToken,
          distinct_id: qs.distinctId,
          groups: qs.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Ga(Ga(Ga({}, qs.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: qs.library.name,
            $lib_version: qs.library.version
          }),
          group_properties: this._prop(Bs),
          timezone: kv()
        };
        Eq(qs.deviceId) || (Ps.$device_id = qs.deviceId), ((null == ss ? void 0 : ss.disableFlags) || this._config.featureFlagsDisabled) && (Ps.disable_flags = !0);
        const as = this._getValidEvaluationEnvironments();
        as.length && (Ps.evaluation_contexts = as);
        const Ys = this._getValidFlagKeys();
        Eq(Ys) || (Ps.flag_keys = Ys);
        const bs = this._config.onlyEvaluateSurveyFeatureFlags,
          gs = "/flags/?v=2" + (bs ? "&only_evaluate_survey_feature_flags=true" : ""),
          vs = this._requestGeneration,
          zs = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = zs, this._requestInFlight = !0;
        const Xs = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          ds = ss => {
            var Ms, qs;
            const as = null !== (Ms = ss.json) && void 0 !== Ms ? Ms : {},
              Ys = 200 !== ss.statusCode;
            if (this._requestInFlight = !1, vs !== this._requestGeneration) return void Xs();
            if (this._trackStatusZeroReachability(ss.statusCode), Ys || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Ps.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(zs, "skipped");
            this._flagsLoadedFromRemote = !Ys;
            const gs = [];
            ss.error ? gs.push(ss.error instanceof Error && "AbortError" === ss.error.name ? "timeout" : ss.error instanceof Error ? yd : "unknown_error") : 200 !== ss.statusCode && gs.push(`api_error_${ss.statusCode}`), as.errorsWhileComputingFlags && gs.push("errors_while_computing_flags");
            const ds = !!(null === (qs = as.quotaLimited) || void 0 === qs ? void 0 : qs.includes("feature_flags"));
            ds && gs.push("quota_limited"), this._set({
              [Fs]: gs
            }), ds ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Ps.disable_flags || this._receivedFeatureFlags(as, Ys, {
              partialResponse: bs
            }), this._settleReloads(zs, Ps.disable_flags ? "skipped" : gs.length || !as.flags && !as.featureFlags ? "error" : "loaded"), Xs()
          },
          os = ss => {
            this._requestInFlight = !1, vs === this._requestGeneration ? (this._set({
              [Fs]: [yd]
            }), this._logger.error("Feature flag request failed", ss), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(zs, "error"), Xs()) : Xs()
          };
        let Os = null !== (Ms = this._config.requestMaxRetries) && void 0 !== Ms ? Ms : 1;
        const is = () => Os > 0 && vs === this._requestGeneration,
          Ds = () => {
            if (vs !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(zs, "skipped"), void Xs();
            try {
              qs.sendRequest(gs, {
                target: "flags",
                method: "POST",
                body: Ps,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ss => {
                if ((ss => fd.includes(ss.statusCode) || (ss => 0 === ss.statusCode && ss.error instanceof Error && "AbortError" === ss.error.name)(ss))(ss) && is()) return Os--, void setTimeout(Ds, 500);
                ds(ss)
              })).catch(os)
            } catch (ss) {
              os(ss)
            }
          };
        Ds()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Lv(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ss) {
        this._consecutiveStatusZeroFailures = Tv(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var qs;
        if (Ms.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ss + Ad);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Ps = this.getFeatureFlagResult(ss, Ms);
        return null !== (qs = null == Ps ? void 0 : Ps.variant) && void 0 !== qs ? qs : null == Ps ? void 0 : Ps.enabled
      }
      getFeatureFlagDetails(ss) {
        return this.getFlagsWithDetails()[ss]
      }
      getFeatureFlagPayload(ss) {
        const Ms = this.getFeatureFlagResult(ss, {
          send_event: !1
        });
        return null == Ms ? void 0 : Ms.payload
      }
      getFeatureFlagResult(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Ms.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ss + Ad);
        if (this._checkAndTriggerStaleRefresh()) return;
        const qs = this.getFlagVariants(),
          Ps = ss in qs,
          as = qs[ss],
          Ys = this.getFlagPayloads()[ss],
          bs = String(as),
          gs = this._prop("$feature_flag_request_id") || void 0,
          vs = this._prop("$feature_flag_evaluated_at") || void 0;
        let Fs, zs = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Xs;
          const ss = null === (Xs = this._client) || void 0 === Xs || null === (Xs = Xs.session) || void 0 === Xs ? void 0 : Xs.sessionId,
            Ms = this._prop(Ds);
          ss && ss !== Ms && (zs = {}, Fs = ss)
        }
        if (!Ms.send_event && "send_event" in Ms) Fs && this._set({
          [is]: zs,
          [Ds]: Fs
        });
        else if (ss in zs && zs[ss].includes(bs)) Fs && this._set({
          [is]: zs,
          [Ds]: Fs
        });
        else {
          var ds, os, Bs, Os, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss;
          Zq(zs[ss]) ? zs[ss].push(bs) : zs[ss] = [bs], this._set(Ga({
            [is]: zs
          }, Fs ? {
            [Ds]: Fs
          } : {}));
          const Ms = this.getFeatureFlagDetails(ss),
            qs = [...null !== (ds = this._prop("$feature_flag_errors")) && void 0 !== ds ? ds : []];
          Eq(as) && qs.push("flag_missing");
          const Ps = {
            $feature_flag: ss,
            $feature_flag_response: as,
            $feature_flag_payload: null != Ys ? Ys : null,
            $feature_flag_request_id: gs,
            $feature_flag_evaluated_at: vs,
            $feature_flag_bootstrapped_response: null !== (os = null === (Bs = this._config.bootstrap) || void 0 === Bs || null === (Bs = Bs.featureFlags) || void 0 === Bs ? void 0 : Bs[ss]) && void 0 !== os ? os : null,
            $feature_flag_bootstrapped_payload: null !== (Os = null === (ts = this._config.bootstrap) || void 0 === ts || null === (ts = ts.featureFlagPayloads) || void 0 === ts ? void 0 : ts[ss]) && void 0 !== Os ? Os : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Eq(null == Ms || null === (Gs = Ms.metadata) || void 0 === Gs ? void 0 : Gs.has_experiment) || (Ps.$feature_flag_has_experiment = Ms.metadata.has_experiment), Eq(null == Ms || null === (Zs = Ms.metadata) || void 0 === Zs ? void 0 : Zs.version) || (Ps.$feature_flag_version = Ms.metadata.version);
          const Xs = null !== (Us = null == Ms || null === (Qs = Ms.reason) || void 0 === Qs ? void 0 : Qs.description) && void 0 !== Us ? Us : null == Ms || null === (Ws = Ms.reason) || void 0 === Ws ? void 0 : Ws.code;
          Xs && (Ps.$feature_flag_reason = Xs), (null == Ms || null === (Es = Ms.metadata) || void 0 === Es ? void 0 : Es.id) && (Ps.$feature_flag_id = Ms.metadata.id), Eq(null == Ms ? void 0 : Ms.original_variant) && Eq(null == Ms ? void 0 : Ms.original_enabled) || (Ps.$feature_flag_original_response = Eq(Ms.original_variant) ? Ms.original_enabled : Ms.original_variant), (null == Ms || null === (cs = Ms.metadata) || void 0 === cs ? void 0 : cs.original_payload) && (Ps.$feature_flag_original_payload = null == Ms || null === (Ss = Ms.metadata) || void 0 === Ss ? void 0 : Ss.original_payload), qs.length && (Ps.$feature_flag_error = qs.join(",")), this._captureFeatureFlagCalled(Ps)
        }
        return Ps ? {
          key: ss,
          enabled: !!as,
          variant: "string" == typeof as ? as : void 0,
          payload: BY(Ys)
        } : void 0
      }
      _captureFeatureFlagCalled(ss) {
        try {
          var Ms;
          null === (Ms = this._client) || void 0 === Ms || Ms.capture("$feature_flag_called", ss)
        } catch (ss) {
          this._logger.error("Failed to capture feature flag call", ss)
        }
      }
      getRemoteConfigPayload(ss, Ms) {
        this._getRemoteConfigPayload(ss, Ms)
      }
      _getRemoteConfigPayload(ss, Ms) {
        var qs = this;
        return hq((function*() {
          const Ps = qs._client;
          if (!Ps) return;
          const as = {
              distinct_id: Ps.distinctId,
              token: Ps.projectToken,
              person_properties: {
                $lib: Ps.library.name,
                $lib_version: Ps.library.version
              }
            },
            Ys = qs._getValidEvaluationEnvironments();
          Ys.length && (as.evaluation_contexts = Ys);
          const bs = qs._getValidFlagKeys();
          let gs;
          Eq(bs) || (as.flag_keys = bs);
          try {
            var vs;
            const Ms = null === (vs = (yield Ps.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: as,
              compression: qs._config.compression,
              sentAt: "body",
              timeoutMs: qs._config.requestTimeoutMs
            })).json) || void 0 === vs ? void 0 : vs.featureFlagPayloads;
            gs = (null == Ms ? void 0 : Ms[ss]) || void 0
          } catch (ss) {
            return void qs._logger.error("Remote config feature flag request failed", ss)
          }
          try {
            Ms(gs)
          } catch (ss) {
            qs._logger.error("Remote config feature flag callback failed", ss)
          }
        }))()
      }
      isFeatureEnabled(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Ms.fresh && !this._flagsLoadedFromRemote) return Ms.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ss + Ad), Ms.defaultValue;
        const qs = this.getFeatureFlag(ss, Ms);
        return Eq(qs) ? Ms.defaultValue : !!qs
      }
      addFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers.push(ss)
      }
      removeFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Ms => Ms !== ss))
      }
      receivedFeatureFlags(ss, Ms, qs) {
        this._receivedFeatureFlags(ss, Ms, qs)
      }
      _receivedFeatureFlags(ss, Ms, qs) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Ps = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            as = arguments.length > 4 ? arguments[4] : void 0,
            Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Td;
          const bs = ((ss, Ms) => {
              const qs = ss.flags;
              if (qs) {
                const Ms = Object.fromEntries(Object.keys(qs).map((ss => {
                    var Ms;
                    return [ss, null !== (Ms = qs[ss].variant) && void 0 !== Ms ? Ms : qs[ss].enabled]
                  }))),
                  Ps = Object.fromEntries(Object.keys(qs).filter((ss => qs[ss].enabled)).filter((ss => {
                    var Ms;
                    return !Eq(null === (Ms = qs[ss].metadata) || void 0 === Ms ? void 0 : Ms.payload)
                  })).map((ss => {
                    var Ms;
                    return [ss, null === (Ms = qs[ss].metadata) || void 0 === Ms ? void 0 : Ms.payload]
                  })));
                return Ga(Ga({}, ss), {}, {
                  featureFlags: Ms,
                  featureFlagPayloads: Ps
                })
              }
              return ss.featureFlags && Ms.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ss
            })(ss, Ys),
            Fs = bs.flags,
            Bs = bs.featureFlags,
            Os = bs.featureFlagPayloads;
          if (!Bs) return;
          const is = ss.requestId,
            Ds = ss.evaluatedAt;
          if (Zq(Bs)) {
            Ys.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ss = {};
            if (Bs)
              for (let Ms = 0; Bs.length > Ms; Ms++) ss[Bs[Ms]] = !0;
            return {
              [gs]: Bs,
              [os]: ss,
              [ds]: !1
            }
          }
          let Gs = Bs,
            Zs = Os,
            Us = Fs;
          if (null == as ? void 0 : as.partialResponse) {
            const ss = Object.keys(Gs),
              as = Zs || {};
            Gs = Ga(Ga({}, Ms), Gs), Zs = Ga(Ga({}, qs), as), ss.forEach((ss => {
              ss in as || null == Zs || delete Zs[ss]
            })), Us = Ga(Ga({}, Ps), Us)
          } else if (ss.errorsWhileComputingFlags)
            if (Fs) {
              const ss = new Set(Object.keys(Fs).filter((ss => {
                var Ms;
                return !(null === (Ms = Fs[ss]) || void 0 === Ms ? void 0 : Ms.failed)
              })));
              Gs = Ga(Ga({}, Ms), Object.fromEntries(Object.entries(Gs).filter((Ms => {
                let [qs] = Ms;
                return ss.has(qs)
              }))));
              const as = Object.fromEntries(Object.entries(Zs || {}).filter((Ms => {
                let [qs] = Ms;
                return ss.has(qs)
              })));
              Zs = Ga(Ga({}, qs), as), ss.forEach((ss => {
                ss in as || null == Zs || delete Zs[ss]
              })), Us = Ga(Ga({}, Ps), Object.fromEntries(Object.entries(Us || {}).filter((Ms => {
                let [qs] = Ms;
                return ss.has(qs)
              }))))
            } else Gs = Ga(Ga({}, Ms), Gs), Zs = Ga(Ga({}, qs), Zs), Us = Ga(Ga({}, Ps), Us);
          return Ga(Ga({
            [gs]: Object.keys(ed(Gs)),
            [os]: Gs || {},
            [ts]: Zs || {},
            [vs]: Us || {},
            [ds]: !0 === ss.minimalFlagCalledEvents
          }, is ? {
            [Xs]: is
          } : {}), Ds ? {
            [zs]: Ds
          } : {})
        }(ss, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), qs, this._logger);
        if (Ps)
          if (!1 === (null == qs ? void 0 : qs.persist)) {
            const ss = !Eq(this._client.kv.get(os));
            this._bootstrapState = Ps, ss || this._set(Ps)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Ps, ss, !!(null == qs ? void 0 : qs.partialResponse)), this._set(Ps);
        else Ms && this._fallBackToPersistedFlags();
        Ms || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Ms)
      }
      override(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ss,
          suppressWarning: Ms
        })
      }
      overrideFeatureFlags(ss) {
        this._overrideFeatureFlags(ss)
      }
      _overrideFeatureFlags(ss) {
        if (this._client) {
          if (!1 === ss) return this._remove([Gs, Zs]), this._fireFeatureFlagsCallbacks(), void ld.info("All overrides cleared");
          if (Zq(ss)) return this._set({
            [Gs]: Cd(ss)
          }), this._fireFeatureFlagsCallbacks(), void ld.info("Flag overrides set", {
            flags: ss
          });
          if (ss && "object" == typeof ss && ("flags" in ss || "payloads" in ss)) {
            var Ms;
            const qs = ss;
            this._override_warning = Boolean(null !== (Ms = qs.suppressWarning) && void 0 !== Ms && Ms);
            const Ps = {},
              as = qs.flags,
              Ys = qs.payloads;
            return as && (Ps[Gs] = Zq(as) ? Cd(as) : as), Ys && (Ps[Zs] = Ys), Object.keys(Ps).length && this._set(Ps), !1 === as && !1 === Ys ? this._remove([Gs, Zs]) : !1 === as ? this._remove(Gs) : !1 === Ys && this._remove(Zs), this._fireFeatureFlagsCallbacks(), !1 === as ? ld.info("Flag overrides cleared") : as && ld.info("Flag overrides set", {
              flags: as
            }), void(!1 === Ys ? ld.info("Payload overrides cleared") : Ys && ld.info("Payload overrides set", {
              payloads: Ys
            }))
          }
          if (ss && "object" == typeof ss) return this._set({
            [Gs]: ss
          }), this._fireFeatureFlagsCallbacks(), void ld.info("Flag overrides set", {
            flags: ss
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: ss
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(ss) {
        if (this.addFeatureFlagsHandler(ss), this._hasLoadedFlags) {
          const {
            flags: Ms,
            flagVariants: qs
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ss(Ms, qs)
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }
        return () => this.removeFeatureFlagsHandler(ss)
      }
      updateEarlyAccessFeatureEnrollment(ss, Ms, qs) {
        var Ps;
        const as = (this._prop("$early_access_features") || []).find((Ms => Ms.flagKey === ss)),
          Ys = {
            [`$feature_enrollment/${ss}`]: Ms
          },
          bs = {
            $feature_flag: ss,
            $feature_enrollment: Ms,
            $set: Ys
          };
        as && (bs.$early_access_feature_name = as.name), qs && (bs.$feature_enrollment_stage = qs);
        const vs = Ga(Ga({}, this.getFlagVariants()), {}, {
          [ss]: Ms
        });
        null === (Ps = this._crossTabPersistence) || void 0 === Ps || Ps.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ss],
          $enabled_feature_flags: [ss],
          $stored_person_properties: Object.keys(Ys)
        }), this._set({
          [gs]: Object.keys(ed(vs)),
          [os]: vs,
          [Os]: Ga(Ga({}, this._prop("$stored_person_properties") || {}), Ys)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Fs;
          null === (Fs = this._client) || void 0 === Fs || Fs.capture("$feature_enrollment_update", bs)
        } catch (ss) {
          this._logger.error("Failed to capture early access feature enrollment", ss)
        }
      }
      getEarlyAccessFeatures(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = this._prop(bs);
        !Ps || Ms ? this._getEarlyAccessFeatures(ss, qs) : ss(Ps)
      }
      _getEarlyAccessFeatures(ss, Ms) {
        var qs = this;
        return hq((function*() {
          const Ps = qs._client;
          if (!Ps) return;
          const as = Ms ? `&${Ms.map((ss=>`stage=${ss}`)).join("&")}` : "";
          let Ys;
          try {
            const ss = yield Ps.sendRequest(`/api/early_access_features/?token=${Ps.projectToken}${as}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ss.json) return;
            Ys = ss.json.earlyAccessFeatures, qs._set({
              [bs]: Ys
            })
          } catch (ss) {
            return void qs._logger.error("Early access feature request failed", ss)
          }
          try {
            ss(Ys)
          } catch (ss) {
            qs._logger.error("Early access feature callback failed", ss)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ss = this.getFlags(),
          Ms = this.getFlagVariants();
        return {
          flags: ss.filter((ss => Ms[ss])),
          flagVariants: Object.keys(Ms).filter((ss => Ms[ss])).reduce(((ss, qs) => (ss[qs] = Ms[qs], ss)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ss) {
        this._rebuildEventProperties();
        const {
          flags: Ms,
          flagVariants: qs
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Ps => {
          try {
            Ps(Ms, qs, {
              errorsLoading: ss
            })
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }))
      }
      setPersonPropertiesForFlags(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ss, Ms)
      }
      _setPersonPropertiesForFlags(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = this._prop("$stored_person_properties") || {},
          Ps = (null == ss ? void 0 : ss.$set) || ((null == ss ? void 0 : ss.$set_once) ? {} : ss),
          as = null == ss ? void 0 : ss.$set_once,
          Ys = {};
        if (as)
          for (const bs in as)({}).hasOwnProperty.call(as, bs) && (bs in qs || (Ys[bs] = as[bs]));
        this._set({
          [Os]: Ga(Ga(Ga({}, qs), Ys), Ps)
        }), Ms && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = Ga({}, this._prop("$stored_person_properties") || {});
        ss.forEach((ss => {
          delete qs[ss]
        })), this._set({
          [Os]: qs
        }), Ms && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Os), ss && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = this._prop("$stored_group_properties") || {},
          Ps = Ga({}, qs);
        for (const as of Object.keys(ss)) Ps[as] = Ga(Ga({}, qs[as]), ss[as]);
        this._set({
          [Bs]: Ps
        }), Ms && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ss) {
        if (ss) {
          const Ms = this._prop("$stored_group_properties") || {};
          this._set({
            [Bs]: Ga(Ga({}, Ms), {}, {
              [ss]: {}
            })
          })
        } else this._remove(Bs)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "PM"), this._settleReloads(this._activeReloads, "PM"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Nd = Ab("[FeatureFlags]");
    var ud = class {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ss, Ms)
      }
      update(ss, Ms) {
        this._snapshot = ((ss, Ms) => {
          var qs, Ps, as, Ys, bs, gs, vs, Fs;
          return {
            bootstrap: {
              featureFlags: null !== (qs = null === (Ps = ss.bootstrap) || void 0 === Ps ? void 0 : Ps.featureFlags) && void 0 !== qs ? qs : void 0,
              featureFlagPayloads: null !== (as = null === (Ys = ss.bootstrap) || void 0 === Ys ? void 0 : Ys.featureFlagPayloads) && void 0 !== as ? as : void 0
            },
            remoteRequestsDisabled: Ms,
            featureFlagsDisabled: !!ss.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ss.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ss.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ss.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (bs = ss.remote_config_refresh_interval_ms) && void 0 !== bs ? bs : 3e5,
            idleRefreshBackoff: Eq(ss.remote_config_refresh_interval_ms),
            requestTimeoutMs: ss.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (gs = ss.feature_flag_request_max_retries) && void 0 !== gs ? gs : 1),
            compression: ss.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (vs = null !== (Fs = ss.evaluation_contexts) && void 0 !== Fs ? Fs : ss.evaluation_environments) && void 0 !== vs ? vs : [],
            flagKeys: Zq(ss.flag_keys) ? ss.flag_keys : void 0
          }
        })(ss, Ms), !ss.evaluation_environments || ss.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Nd.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Eq(ss.flag_keys) || Zq(ss.flag_keys) || Nd.error("Invalid flag_keys found:", ss.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Vd = ss => lq(ss) && ("RangeError" === ss.name && 0 === ss.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ss.name && "too much recursion" === ss.message),
      wd = Ab("[Error tracking]"),
      rd = "webkit-masked-url:",
      jd = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      md = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", rd],
      so = ["__firefox__", "__gCrWeb"],
      Mo = "Refusing to render web experiment since the viewer is a likely bot",
      qo = {
        icontains: (ss, Ms) => Ms.toLowerCase().indexOf(ss.toLowerCase()) > -1,
        not_icontains: (ss, Ms) => -1 === Ms.toLowerCase().indexOf(ss.toLowerCase()),
        regex: (ss, Ms) => MX(Ms, ss),
        not_regex: (ss, Ms) => !MX(Ms, ss),
        exact: (ss, Ms) => Ms === ss,
        is_not: (ss, Ms) => Ms !== ss
      },
      Po = Ab("[Conversations]"),
      ao = "Conversations not available yet.";

    function Yo(ss, Ms) {
      var qs, Ps, as, Ys, bs, gs, vs;
      const Fs = null !== (qs = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== qs ? qs : 3e3,
        zs = null !== (Ps = null == ss ? void 0 : ss.maxBufferSize) && void 0 !== Ps ? Ps : 100,
        Xs = (null == Ms ? void 0 : Ms.consoleCapture) ? void 0 : null !== (as = null == ss ? void 0 : ss.maxLogsPerInterval) && void 0 !== as ? as : 1e3,
        ds = Eq(Xs) ? Math.max(zs, 2048) : Math.max(zs, Xs),
        os = Ga(Ga({}, function() {
          let ss = "",
            Ms = "";
          try {
            var qs;
            const Ps = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              as = null == Ps || null === (qs = Ps.navigator) || void 0 === qs ? void 0 : qs.userAgent;
            as && ([ss, Ms] = jP(as))
          } catch (ss) {}
          return function(ss, Ms) {
            const qs = function(ss) {
              if (ss) return {}.hasOwnProperty.call(Zb, ss) ? Zb[ss] : ss
            }(ss);
            return Ga(Ga({}, qs ? {
              "os.name": qs
            } : {}), Ms ? {
              "os.version": Ms
            } : {})
          }(ss, Ms)
        }()), null == ss ? void 0 : ss.resourceAttributes);
      return {
        serviceName: null !== (Ys = null !== (bs = null == os ? void 0 : os["service.name"]) && void 0 !== bs ? bs : null == ss ? void 0 : ss.serviceName) && void 0 !== Ys ? Ys : null == Ms ? void 0 : Ms.serviceNameDefault,
        serviceVersion: null !== (gs = null == os ? void 0 : os["service.version"]) && void 0 !== gs ? gs : null == ss ? void 0 : ss.serviceVersion,
        environment: null !== (vs = null == os ? void 0 : os["deployment.environment"]) && void 0 !== vs ? vs : null == ss ? void 0 : ss.environment,
        resourceAttributes: os,
        beforeSend: null == ss ? void 0 : ss.beforeSend,
        flushIntervalMs: Fs,
        maxBufferSize: zs,
        maxQueueSize: ds,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Fs,
        maxLogsPerInterval: Xs,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const bo = ["debug", "log", "warn", "error", "info"],
      go = ss => {
        for (; null == ss ? void 0 : ss.__rrweb_original__;) ss = ss.__rrweb_original__;
        return ss
      },
      vo = "console",
      Fo = "__posthogHandledLogsRequestError",
      zo = (ss, Ms) => {
        const qs = ss instanceof Error ? ss : new Error(Ms);
        return qs[Fo] = !0, qs
      },
      Xo = ss => !!ss && "object" == typeof ss && !0 === ss[Fo];
    var oo = class {
      get _coreLogger() {
        var ss = this;
        return Ga(Ga({}, this._logger), {}, {
          error: function() {
            for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
            qs.some(Xo) || ss._logger.error(...qs)
          }
        })
      }
      constructor(ss, Ms) {
        var qs;
        this._configSource = ss, this._getSdkContext = Ms, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Ab("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ss, Ms;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ss = this._core) || void 0 === ss || ss.onReconnect(), null === (Ms = this._consoleCore) || void 0 === Ms || Ms.onReconnect())
        }, this._isLogsEnabled = !!(null === (qs = ss.get()) || void 0 === qs ? void 0 : qs.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Ps) {
            this._window = void 0
          }
          this._window && (wb(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ss, Ms, qs, Ps) {
        this._listenForReconnect();
        const as = Yo(this._configSource.get(), qs);
        return [new nb(this._createHost(ss, Ms), as, this._coreLogger, (() => this._getSdkContext()), (ss => ss()), void 0, Ps), as]
      }
      _getCore() {
        const ss = this._configSource.get();
        var Ms;
        return this._core && this._resolvedFrom === ss || (null === (Ms = this._core) || void 0 === Ms || Ms.reset(), this._resolvedFrom = ss, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ss => {
          this._queue = ss
        }))), this._core
      }
      _getConsoleCore() {
        const ss = this._configSource.get();
        var Ms;
        return this._consoleCore && this._consoleResolvedFrom === ss || (null === (Ms = this._consoleCore) || void 0 === Ms || Ms.reset(), this._consoleResolvedFrom = ss, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ss => {
          this._consoleQueue = ss
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, vo)), this._consoleCore
      }
      setup(ss) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ss, this._logger = ss.logger.createLogger("[logs]"), Qd(ss.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ss)
        }))
      }
      _finishSetup(ss) {
        var Ms;
        this._listenForReconnect(), (null === (Ms = this._configSource.get()) || void 0 === Ms ? void 0 : Ms.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ss.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let qs = !1;
        const Ps = ss.onRemoteConfig((ss => {
          var Ms;
          qs = ss.ok && !0 === (null === (Ms = ss.config.logs) || void 0 === Ms ? void 0 : Ms.captureConsoleLogs), this.onRemoteConfig(ss)
        }));
        this._disposed ? Ps.dispose() : (this._remoteConfigSubscription = Ps, qs || this.loadIfEnabled())
      }
      dispose() {
        var ss, Ms, qs, Ps, as, Ys, bs;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Ms = this._window) || void 0 === Ms || Ms.removeEventListener("online", this._onReconnect), null === (qs = this._consoleLogsDispose) || void 0 === qs || qs.call(this), this._consoleLogsDispose = void 0, null === (Ps = this._core) || void 0 === Ps || Ps.clearQueue(), null === (as = this._consoleCore) || void 0 === as || as.clearQueue(), null === (Ys = this._core) || void 0 === Ys || Ys.reset(), null === (bs = this._consoleCore) || void 0 === bs || bs.reset())
      }
      onRemoteConfig(ss) {
        var Ms, qs;
        if (this._disposed) return;
        const Ps = ss.ok ? null === (Ms = ss.config.logs) || void 0 === Ms ? void 0 : Ms.captureConsoleLogs : void 0;
        Hq(Ps) ? this._stopRecorderStartedByPersistedHint() : (null === (qs = this._client) || void 0 === qs || qs.kv.set(this._configSource.captureHintKey, !!Ps), Ps ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ss, Ms, qs, Ps;
        this._stopConsoleRecorder(), null === (ss = this._core) || void 0 === ss || ss.clearQueue(), this._queue = [], null === (Ms = this._core) || void 0 === Ms || Ms.reset(), null === (qs = this._consoleCore) || void 0 === qs || qs.clearQueue(), this._consoleQueue = [], null === (Ps = this._consoleCore) || void 0 === Ps || Ps.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ss) {
        !this._disposed && this._client && this._getCore().captureLog(ss)
      }
      captureConsoleLog(ss) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss)
      }
      captureBufferedConsoleLog(ss, Ms, qs) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss, {
          context: Ms,
          occurredAtMs: qs
        })
      }
      _onOptOut() {
        var ss;
        this._stopConsoleRecorder(), null === (ss = this._consoleCore) || void 0 === ss || ss.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var ss, Ms = this;
        if (this._isRecordingConsole || !(null === (ss = this._window) || void 0 === ss ? void 0 : ss.console)) return;
        const qs = Yo(this._configSource.get()).maxBufferSize;
        let Ps = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Ps = !1
        }));
        for (const as of bo) {
          let Ys;
          try {
            Ys = go(this._window.console[as])
          } catch (ss) {
            continue
          }
          Ys && this._consoleRecorderUnpatchers.push(Pd(this._window.console, as, (ss => {
            const bs = function() {
              for (var Ys = arguments.length, bs = new Array(Ys), gs = 0; gs < Ys; gs++) bs[gs] = arguments[gs];
              try {
                Ps && Ms._recordConsoleEntry(as, bs, qs)
              } catch (as) {}
              return ss.apply(Ms._window.console, bs)
            };
            return bs.__rrweb_original__ = Ys, bs
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ss, Ms, qs) {
        var Ps;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Ms.length)
          if (null === (Ps = this._client) || void 0 === Ps ? void 0 : Ps.canCapture) {
            if (qs > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ss,
                  args: Ms,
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
          for (const ss of this._consoleRecorderUnpatchers) ss();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const ss = this._consoleBuffer;
        return this._stopConsoleRecorder(), ss
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (ss, Ms) => this.captureLog({
            body: ss,
            level: "trace",
            attributes: Ms
          }),
          debug: (ss, Ms) => this.captureLog({
            body: ss,
            level: "debug",
            attributes: Ms
          }),
          info: (ss, Ms) => this.captureLog({
            body: ss,
            level: "info",
            attributes: Ms
          }),
          warn: (ss, Ms) => this.captureLog({
            body: ss,
            level: "warn",
            attributes: Ms
          }),
          error: (ss, Ms) => this.captureLog({
            body: ss,
            level: "error",
            attributes: Ms
          }),
          fatal: (ss, Ms) => this.captureLog({
            body: ss,
            level: "fatal",
            attributes: Ms
          })
        }), this._capture_logger
      }
      flushLogs(ss) {
        this._client && (ss ? this._flushViaTransport(ss) : (this._core && this._core.flush().catch((ss => this._logFlushError(ss))), this._consoleCore && this._consoleCore.flush().catch((ss => this._logFlushError(ss)))))
      }
      flush() {
        var ss = this;
        return hq((function*() {
          var Ms, qs;
          const Ps = null === (Ms = ss._core) || void 0 === Ms ? void 0 : Ms.flush().catch((Ms => ss._logFlushError(Ms))),
            as = null === (qs = ss._consoleCore) || void 0 === qs ? void 0 : qs.flush().catch((Ms => ss._logFlushError(Ms)));
          yield Ps, yield as
        }))()
      }
      _logFlushError(ss) {
        Xo(ss) || this._logger.error("PostHog logs flush failed:", ss)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ss = this._getConsoleLoader();
        if (ss) {
          this._isLoading = !0;
          try {
            ss(((ss, Ms) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ss || !Ms) this._logger.error("Could not load logs script", ss), this._stopConsoleRecorder();
                else {
                  const ss = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Ms.initialize(this._client), this._isLoaded = !0, ss.length > 0 && Ms.replay(this._client, ss)
                }
            }))
          } catch (ss) {
            throw this._isLoading = !1, ss
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ss, Ms) {
        const qs = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !qs.canCapture
          },
          getPersistedProperty: Ms => Ms === zq.LogsQueue ? ss() : void 0,
          setPersistedProperty(ss, qs) {
            ss === zq.LogsQueue && Ms(null != qs ? qs : [])
          },
          _sendLogsBatch: ss => this._sendLogsBatch(ss),
          getLibraryId: () => qs.library.name,
          getLibraryVersion: () => qs.library.version
        }
      }
      _sendLogsBatch(ss) {
        return new Promise((Ms => {
          if (Lv(this._consecutiveStatusZeroFailures, 3)) return void Ms({
            kind: "fatal",
            error: zo(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let qs = !1;
          const Ps = ss => {
              qs || (qs = !0, clearTimeout(as), Ms(ss))
            },
            as = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Ps({
                kind: "retry-later",
                error: zo(void 0, "logs request timed out")
              })
            }), 9e4),
            Ys = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ss,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ss => {
            var Ms;
            const qs = ss.statusCode;
            this._trackEndpointReachability(qs, Ys), qs >= 200 && 300 > qs ? Ps({
              kind: "ok"
            }) : 413 === qs ? Ps({
              kind: "too-large"
            }) : 0 !== qs && 408 !== qs && 429 !== qs && 500 > qs ? Ps({
              kind: "fatal",
              error: new Error(`logs request failed with status ${qs}`)
            }) : 0 === qs ? (ss.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Ps({
              kind: "retry-later",
              error: zo(ss.error, "logs request failed before receiving an HTTP response")
            })) : Ps({
              kind: "retry-later",
              error: null !== (Ms = ss.error) && void 0 !== Ms ? Ms : new Error(`logs request failed with status ${qs}`)
            })
          }), (ss => {
            Ps({
              kind: "retry-later",
              error: ss
            })
          }))
        }))
      }
      _trackEndpointReachability(ss, Ms) {
        (0 !== ss || Ms) && (this._consecutiveStatusZeroFailures = Tv(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ss) {
        this._queue.length > 0 && this._drainQueueViaTransport(ss, this._queue, this._resolvedConfig, this._client.library.name, (ss => {
          this._queue = ss
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ss, this._consoleQueue, this._consoleResolvedConfig, vo, (ss => {
          this._consoleQueue = ss
        }))
      }
      _drainQueueViaTransport(ss, Ms, qs, Ps, as) {
        if (0 === Ms.length) return;
        const Ys = Ms.map((ss => ss.record));
        as([]);
        const bs = Sb(Ys, cb(qs, this._client.library.name, this._client.library.version), Ps, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: bs,
          compression: "best-available",
          transport: ss,
          timeoutMs: 6e4
        }).catch((ss => this._logFlushError(ss)))
      }
    };
    const Bo = Ab("[NetworkMetrics]"),
      Oo = () => {
        var ss;
        return (null == jM || null === (ss = jM.performance) || void 0 === ss ? void 0 : ss.now) ? jM.performance.now() : Date.now()
      },
      Jo = {
        "http:": 80,
        "https:": 443
      },
      io = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Do = (ss, Ms) => {
        var qs;
        const Ps = String(Ms);
        return {
          method: String(ss).toUpperCase(),
          url: (null === (qs = Av(Ps)) || void 0 === qs ? void 0 : qs.href) || Ps
        }
      },
      to = function(ss, Ms, qs, Ps, as, Ys) {
        let bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var gs, vs;
          const Fs = as();
          if (!Fs) return;
          const zs = qs || void 0,
            Xs = Oo() - Ps,
            ds = Av(Ms.url);
          if (ds && "http:" !== ds.protocol && "https:" !== ds.protocol) return;
          const os = {
              url: (null == ds ? void 0 : ds.href) || Ms.url,
              method: Ms.method
            },
            Bs = Uq(Fs.name) ? Fs.name(os) : cq(Fs.name) ? Fs.name : "http.client.request.duration";
          if (!Bs) return;
          const Os = bs && !zs ? void 0 : ((ss, Ms) => ss ? 400 > ss ? void 0 : String(ss) : (null == Ms ? void 0 : Ms.name) || "_OTHER")(zs, Ys),
            is = Ga(Ga(Ga(Ga(Ga({}, (ss => {
              const Ms = io.has(ss) ? ss : "_OTHER";
              return Ga({
                "http.request.method": Ms
              }, "_OTHER" === Ms && ss !== Ms ? {
                "http.request.method_original": ss
              } : {})
            })(os.method)), ds ? (ss => {
              return {
                "server.address": ss.hostname.startsWith("[") && ss.hostname.endsWith("]") ? ss.hostname.slice(1, -1) : ss.hostname,
                "server.port": Number(ss.port) || Jo[ss.protocol],
                "url.scheme": ss.protocol.slice(0, -1),
                "url.template": (Ms = ss.pathname, Ms.split("/").map((ss => (ss => /^\d+$/.test(ss) || ss.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ss))(ss) ? ":id" : ss)).join("/"))
              };
              var Ms
            })(ds) : {}), zs ? {
              "http.response.status_code": zs
            } : {}), Os ? {
              "error.type": Os
            } : {}), null === (gs = Fs.attributes) || void 0 === gs ? void 0 : gs.call(Fs, os, {
              status: zs,
              durationMs: Xs
            }));
          null === (vs = ss.metrics) || void 0 === vs || vs.histogram(Bs, Xs, {
            unit: "ms",
            attributes: is
          })
        } catch (ss) {
          Bo.error("Failed to record network metric", ss)
        }
      },
      Go = () => {},
      Zo = (ss, Ms) => Uq(null == jM ? void 0 : jM.fetch) ? Pd(jM, "fetch", (qs => function() {
        for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
        const bs = Oo(),
          gs = qs.apply(this, as);
        if (!Ms()) return gs;
        try {
          var vs, Fs, zs;
          const [qs, Ps] = as, Ys = Do(null !== (vs = null !== (Fs = null == Ps ? void 0 : Ps.method) && void 0 !== Fs ? Fs : null == qs ? void 0 : qs.method) && void 0 !== vs ? vs : "GET", null !== (zs = null == qs ? void 0 : qs.url) && void 0 !== zs ? zs : qs);
          return gs.then((qs => (to(ss, Ys, null == qs ? void 0 : qs.status, bs, Ms, void 0, !0), qs)), (qs => {
            throw to(ss, Ys, void 0, bs, Ms, qs), qs
          }))
        } catch (ss) {
          return Bo.error("Failed to observe fetch", ss), gs
        }
      })) : Go,
      Uo = (ss, Ms) => {
        var qs;
        const Ps = null == jM || null === (qs = jM.XMLHttpRequest) || void 0 === qs ? void 0 : qs.prototype;
        if (!Ps) return Go;
        const as = new WeakMap,
          Ys = Pd(Ps, "open", (ss => function() {
            for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
            try {
              (() => tz.has(this))() || as.set(this, Do(qs[0], qs[1]))
            } catch (ss) {
              Bo.error("Failed to observe XHR open", ss)
            }
            return ss.apply(this, qs)
          })),
          bs = Pd(Ps, "send", (qs => function() {
            let Ps;
            try {
              const qs = as.get(this);
              if (qs && Ms()) {
                const as = Oo();
                Ps = () => {
                  this.removeEventListener("loadend", Ps), to(ss, qs, this.status, as, Ms)
                }, wb(this, "loadend", Ps)
              }
            } catch (ss) {
              Bo.error("Failed to observe XHR send", ss)
            }
            try {
              for (var Ys = arguments.length, bs = new Array(Ys), gs = 0; gs < Ys; gs++) bs[gs] = arguments[gs];
              return qs.apply(this, bs)
            } catch (ss) {
              throw Ps && this.removeEventListener("loadend", Ps), ss
            }
          }));
        return () => {
          Ys(), bs()
        }
      },
      Qo = new WeakMap,
      Wo = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Eo = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function co(ss) {
      if (ss) return !0 === ss ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ss.intent,
        model: !1 !== ss.model
      }
    }

    function So(ss, Ms) {
      return {}.hasOwnProperty.call(ss, Ms)
    }

    function po(ss, Ms) {
      const qs = Object.create(ss);
      return Ms && Object.defineProperty(qs, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Ms
      }), qs
    }

    function Ho(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!cq(ss)) return;
      const Ps = ss.trim();
      return Ps ? (qs ? function(ss, Ms) {
        return function(ss) {
          return ss.length >= 10240 && (HY.test(ss) || function(ss) {
            const Ms = IY.exec(ss);
            if (!Ms) return !1;
            let qs;
            try {
              qs = decodeURIComponent(ss.slice(Ms[0].length))
            } catch (ss) {
              return !1
            }
            return kY.test(qs.replace(/[\r\n]/g, ""))
          }(ss) || nY.test(ss) && KY.test(ss))
        }(ss) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ss, Ms, qs) {
          const Ps = 4 * qs.maxStringLength;
          if (ss.length > Ps) {
            const as = Ms(ss.slice(0, function(ss, Ms) {
              let qs = Ms;
              for (; qs > 0 && !lY.test(ss[qs - 1]);) qs--;
              return qs
            }(ss, Ps)));
            if (as.length >= 2 * qs.maxStringLength) return as + qs.truncationSuffix
          }
          return Ms(ss)
        }(ss, (ss => function(ss) {
          return Fb(ss, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ss) {
          let Ms = ss.replace(hY, " ");
          return Ms = Ms.replace(NY, pY), Ms = Ms.replace(uY, pY), Ms = Ms.replace(VY, `$1${pY}`), Ms = Ms.replace(rY, db), Ms = Ms.replace(wY, pY), Ms = Ms.replace(mY, `$1${pY}`), Ms = Ms.replace(sb, `$1${pY}`), Ms
        }(zb(ss)))), Ms)
      }(Ps, Eo) : Ps).slice(0, Ms) : void 0
    }

    function Ko(ss) {
      try {
        return Qq(ss) && !0 === ss.isError
      } catch (ss) {
        return !1
      }
    }
    const no = {
        featureFlags: class extends hd {
          constructor(ss) {
            const Ms = new ud(ss.config, ss._shouldDisableFlags());
            super(Ms), this.name = tX, this._instance = ss, this._mutableConfigSource = Ms
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ss, Ms) {
            this._mutableConfigSource.update(ss, Ms), this._onConfigUpdated()
          }
        }
      },
      Io = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var ss;
            return !!(null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss ? void 0 : ss.isStarted)
          }
          get status() {
            var ss, Ms;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ss = null === (Ms = this._lazyLoadedSessionRecording) || void 0 === Ms ? void 0 : Ms.status) && void 0 !== ss ? ss : this._recordingStatus
          }
          constructor(ss) {
            if (this._instance = ss, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Xd, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ss, Ms;
                if (!(null == Mq ? void 0 : Mq.visibilityState) || "visible" === Mq.visibilityState) return !0;
                const qs = null == jM || null === (ss = jM.performance) || void 0 === ss || null === (Ms = ss.getEntriesByType) || void 0 === Ms ? void 0 : Ms.call(ss, "visibility-state");
                return !(null == qs ? void 0 : qs.length) || qs.some((ss => "visible" === ss.name))
              })(), this._onVisibilityChange = () => {
                var ss, Ms;
                "visible" === (null == Mq ? void 0 : Mq.visibilityState) && (this._documentWasEverVisible = !0, null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (Ms = ss.setDocumentWasEverVisible) || void 0 === Ms || Ms.call(ss, !0))
              }, !this._instance.sessionManager) throw od.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Mq ? void 0 : Mq.addEventListener) && wb(Mq, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ss = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Ms;
            this._sessionRecordingDisposed = !0, null == Mq || null === (Ms = Mq.removeEventListener) || void 0 === Ms || Ms.call(Mq, "visibilitychange", this._onVisibilityChange), ss ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ss;
            const Ms = !!(null === (ss = this._instance.get_property("$session_recording_remote_config")) || void 0 === ss ? void 0 : ss.enabled),
              qs = !this._config.disable_session_recording,
              Ps = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return jM && Ms && qs && !Ps
          }
          startIfEnabledOrStop(ss) {
            var Ms;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Ms = this._lazyLoadedSessionRecording) || void 0 === Ms ? void 0 : Ms.isStarted)) return;
            const qs = !Eq(Object.assign) && !Eq(Array.from);
            this._isRecordingEnabled && qs ? (this._lazyLoadAndStart(ss), od.info("starting")) : (this._recordingStatus = Xd, this.stopRecording())
          }
          _lazyLoadAndStart(ss) {
            var Ms, qs;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = dd), (null == Fq || null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms || null === (Ms = Ms.rrweb) || void 0 === Ms ? void 0 : Ms.record) && (null === (qs = Fq.__PosthogExtensions__) || void 0 === qs ? void 0 : qs.initSessionRecording)) this._onScriptLoaded(ss);
              else {
                var Ps, as;
                const Ms = this._instance.sessionManager;
                null === (Ps = Fq.__PosthogExtensions__) || void 0 === Ps || null === (as = Ps.loadExternalDependency) || void 0 === as || as.call(Ps, this._instance, this._scriptName, (qs => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Ms) return qs ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), od.error("could not load recorder", qs)) : void this._onScriptLoaded(ss);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ss, Ms;
            null === (ss = this._persistFlagsOnSessionListener) || void 0 === ss || ss.call(this), this._persistFlagsOnSessionListener = void 0, null === (Ms = this._lazyLoadedSessionRecording) || void 0 === Ms || Ms.stop()
          }
          _discardRecording() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Ms, qs;
            null === (Ms = this._persistFlagsOnSessionListener) || void 0 === Ms || Ms.call(this), this._persistFlagsOnSessionListener = void 0, null === (qs = this._lazyLoadedSessionRecording) || void 0 === qs || qs.discard({
              discardProducerEvents: ss
            })
          }
          _resetSampling() {
            var ss, Ms;
            null === (ss = this._persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (Ms = this._persistence) || void 0 === Ms || Ms.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ss, Ms) {
            if (Hq(ss)) return null;
            const qs = Kq(ss) ? ss : parseFloat(ss);
            return "number" != typeof(Ps = qs) || !Number.isFinite(Ps) || 0 > Ps || Ps > 1 ? (od.warn(`${Ms} must be between 0 and 1. Ignoring invalid value:`, ss), null) : qs;
            var Ps
          }
          _persistRemoteConfig(ss) {
            if (this._persistence) {
              var Ms, qs;
              const Ps = this._persistence,
                as = () => {
                  var Ms;
                  const qs = !1 === ss.sessionRecording ? void 0 : ss.sessionRecording,
                    as = this._validateSampleRate(null === (Ms = this._config.session_recording) || void 0 === Ms ? void 0 : Ms.sampleRate, "session_recording.sampleRate"),
                    Ys = this._validateSampleRate(null == qs ? void 0 : qs.sampleRate, "remote config sampleRate"),
                    bs = null != as ? as : Ys;
                  Hq(bs) && this._resetSampling();
                  const gs = null == qs ? void 0 : qs.minimumDurationMilliseconds;
                  Ps.register({
                    [hs]: Ga(Ga({
                      cache_timestamp: Date.now(),
                      enabled: !!qs
                    }, qs), {}, {
                      networkPayloadCapture: Ga({
                        capturePerformance: ss.capturePerformance
                      }, null == qs ? void 0 : qs.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == qs ? void 0 : qs.recordCanvas,
                        fps: null == qs ? void 0 : qs.canvasFps,
                        quality: null == qs ? void 0 : qs.canvasQuality
                      },
                      sampleRate: bs,
                      minimumDurationMilliseconds: Eq(gs) ? null : gs,
                      endpoint: null == qs ? void 0 : qs.endpoint,
                      triggerMatchType: null == qs ? void 0 : qs.triggerMatchType,
                      masking: null == qs ? void 0 : qs.masking,
                      urlTriggers: null == qs ? void 0 : qs.urlTriggers,
                      version: null == qs ? void 0 : qs.version,
                      triggerGroups: null == qs ? void 0 : qs.triggerGroups
                    })
                  })
                };
              as(), null === (Ms = this._persistFlagsOnSessionListener) || void 0 === Ms || Ms.call(this), this._persistFlagsOnSessionListener = null === (qs = this._instance.sessionManager) || void 0 === qs ? void 0 : qs.onSessionId(as)
            }
          }
          onRemoteConfig(ss) {
            const Ms = ss.ok ? ss.config : void 0;
            return Ms && "sessionRecording" in Ms ? !1 === Ms.sessionRecording ? (this._persistRemoteConfig(Ms), void this._discardRecording()) : (this._persistRemoteConfig(Ms), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [IM]: !0
            }), od.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var qs;
            (null === (qs = this._lazyLoadedSessionRecording) || void 0 === qs ? void 0 : qs.log) ? this._lazyLoadedSessionRecording.log(ss, Ms): od.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ss, Ms;
            const qs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.get_property(hs);
            return (null == qs || null === (Ms = qs.scriptConfig) || void 0 === Ms ? void 0 : Ms.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ss = this._instance.get_property(hs);
            if (!ss) return !1;
            let Ms;
            try {
              Ms = "object" == typeof ss ? ss : JSON.parse(ss)
            } catch (ss) {
              return od.warn("persisted remote config for session recording is invalid and will be ignored", ss), !1
            }
            return !Hq(Ms.cache_timestamp) && 36e5 >= Date.now() - Ms.cache_timestamp
          }
          _onScriptLoaded(ss) {
            var Ms, qs, Ps;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms ? void 0 : Ms.initSessionRecording)) return od.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [nM]: !0
              });
              var as;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (as = Fq.__PosthogExtensions__) || void 0 === as ? void 0 : as.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", od.info("persisted remote config is stale, requesting fresh config before starting"), void new AF(this._instance).load()
              }
              this._recordingStatus = dd, null === (qs = (Ps = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === qs || qs.call(Ps, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ss)
            } else this._recordingStatus = Xd
          }
          onRRwebEmit(ss) {
            var Ms, qs;
            null === (Ms = this._lazyLoadedSessionRecording) || void 0 === Ms || null === (qs = Ms.onRRwebEmit) || void 0 === qs || qs.call(Ms, ss)
          }
          overrideLinkedFlag() {
            var ss, Ms;
            this._lazyLoadedSessionRecording || null === (Ms = this._persistence) || void 0 === Ms || Ms.register({
              $replay_override_linked_flag: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideLinkedFlag()
          }
          overrideSampling() {
            var ss, Ms;
            this._lazyLoadedSessionRecording || null === (Ms = this._persistence) || void 0 === Ms || Ms.register({
              $replay_override_sampling: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideSampling()
          }
          overrideTrigger(ss) {
            var Ms, qs;
            this._lazyLoadedSessionRecording || null === (qs = this._persistence) || void 0 === qs || qs.register({
              ["url" === ss ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Ms = this._lazyLoadedSessionRecording) || void 0 === Ms || Ms.overrideTrigger(ss)
          }
          get sdkDebugProperties() {
            var ss;
            const Ms = {};
            for (const Ps of Bd) {
              var qs;
              const ss = null === (qs = this._instance.sessionPersistence) || void 0 === qs ? void 0 : qs.get_property(Ps);
              Eq(ss) || (Ms[Ps] = ss)
            }
            return Ga(Ga({}, Ms), (null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss ? void 0 : ss.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ss, Ms) {
            var qs;
            return !!(null === (qs = this._lazyLoadedSessionRecording) || void 0 === qs ? void 0 : qs.tryAddCustomEvent(ss, Ms))
          }
          flushBeforeIdentityReset() {
            var ss, Ms;
            null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (Ms = ss.flushBeforeIdentityReset) || void 0 === Ms || Ms.call(ss)
          }
        }
      },
      ko = {
        autocapture: class extends jX {
          constructor(ss) {
            super(new mX(ss)), this.instance = ss
          }
        },
        historyAutocapture: class {
          constructor(ss) {
            this._isFlushingPageview = !1, this._instance = ss, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const ss = this._getCaptureOptions();
            return !!(ss.path || ss.search || this._shouldCaptureHashChanges(ss))
          }
          startIfEnabled() {
            this.isEnabled && (lb.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, lb.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            jM && jM.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ss) {
            var Ms;
            if (!jM || (null === (Ms = jM.history[ss]) || void 0 === Ms ? void 0 : Ms.__posthog_wrapped__)) return;
            const qs = this;
            Pd(jM.history, ss, (Ms => function(Ps, as, Ys) {
              var bs;
              qs._isUrlChanging(Ys) && qs._flushPendingPageview(), Ms.call(this, Ps, as, Ys), qs._capturePageview(ss, !qs._isFlushingPageview && "popstate" !== (null == jM || null === (bs = jM.event) || void 0 === bs ? void 0 : bs.type))
            }))
          }
          _getCurrentLocation() {
            const ss = null == jM ? void 0 : jM.location;
            if (null == ss ? void 0 : ss.pathname) return {
              pathname: ss.pathname,
              search: ss.search,
              hash: ss.hash
            }
          }
          _getCaptureOptions() {
            const ss = this._instance.config.capture_pageview;
            return "history_change" === ss ? {
              path: !0
            } : Qq(ss) ? ss : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ss) {
            const Ms = this._getCaptureOptions(),
              qs = this._lastLocation;
            return !(!qs || !(Ms.path && ss.pathname !== qs.pathname || Ms.search && ss.search !== qs.search || this._shouldCaptureHashChanges(Ms) && ss.hash !== qs.hash))
          }
          _capturePageview(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Ms || this._flushPendingPageview();
              const qs = this._getCurrentLocation();
              if (!qs) return;
              if (this._hasLocationChanged(qs)) {
                const qs = () => this._instance.capture(uM, {
                  navigation_type: ss
                });
                Ms ? (this._pendingPageview = qs, Promise.resolve().then((() => this._flushPendingPageview()))) : qs()
              }
              this._lastLocation = qs
            } catch (Ms) {
              lb.error(`Error capturing ${ss} pageview`, Ms)
            }
          }
          _isUrlChanging(ss) {
            var Ms, qs;
            return !(Hq(ss) || !jM) && (null === (Ms = Av(String(ss))) || void 0 === Ms ? void 0 : Ms.href) !== (null === (qs = jM.location) || void 0 === qs ? void 0 : qs.href)
          }
          _flushPendingPageview() {
            const ss = this._pendingPageview;
            if (ss) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ss()
              } catch (ss) {
                lb.error("Error capturing deferred pageview", ss)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const ss = () => {
              this._capturePageview("popstate")
            };
            wb(jM, "popstate", ss), this._popstateListener = () => {
              jM && jM.removeEventListener("popstate", ss)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ss = () => {
              this._capturePageview("hashchange")
            };
            wb(jM, "hashchange", ss), this._hashchangeListener = () => {
              jM && jM.removeEventListener("hashchange", ss)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ss) {
            var Ms;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ss, this._enabledServerSide = !!(null === (Ms = this.instance.persistence) || void 0 === Ms ? void 0 : Ms.props[Ls]), this.rageclicks = new NX(ss.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ss = 5e3;
            return Qq(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ss = this._config.capture_heatmaps.flush_interval_milliseconds), ss
          }
          get isEnabled() {
            return Hq(this._config.capture_heatmaps) ? Hq(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Od.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ss;
              clearInterval(null !== (ss = this._flushInterval) && void 0 !== ss ? ss : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Ms = ss.config;
            if (!("heatmaps" in Ms)) return;
            const qs = !!Ms.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Ls]: qs
            }), this._enabledServerSide = qs, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ss = this._buffer;
            return this._buffer = void 0, ss
          }
          _onDeadClick(ss) {
            Jd(ss.originalEvent) && this._onClick(ss.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Mq ? void 0 : Mq.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            jM && Mq && (this._flushHandler = this._flush.bind(this), wb(jM, NM, this._flushHandler), this._onClickHandler = ss => this._onClick(ss || (null == jM ? void 0 : jM.event)), wb(Mq, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ss => this._onMouseMove(ss || (null == jM ? void 0 : jM.event)), wb(Mq, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Uv(this.instance, Gv, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), wb(Mq, Us, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ss;
            jM && Mq && (this._flushHandler && jM.removeEventListener(NM, this._flushHandler), this._onClickHandler && Mq.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Mq.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Mq.removeEventListener(Us, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ss = this._deadClicksCapture) || void 0 === ss || ss.stop(), this._initialized = !1)
          }
          _getProperties(ss, Ms) {
            const qs = this.instance.scrollManager.scrollY(),
              Ps = this.instance.scrollManager.scrollX(),
              as = this.instance.scrollManager.scrollElement(),
              Ys = function(ss, Ms, qs) {
                let Ps = ss;
                for (; Ps && Hg(Ps) && !Kg(Ps, "body");) {
                  if (Ps === qs) return !1;
                  let gs;
                  try {
                    var as, Ys, bs;
                    gs = null === (as = null !== (Ys = null === (bs = Ps.ownerDocument) || void 0 === bs ? void 0 : bs.defaultView) && void 0 !== Ys ? Ys : jM) || void 0 === as ? void 0 : as.getComputedStyle(Ps).position
                  } catch (ss) {
                    return !1
                  }
                  if (Bq(Ms, gs)) return !0;
                  Ps = Cg(Ps)
                }
                return !1
              }(Ag(ss), ["fixed", "sticky"], as);
            return {
              x: ss.clientX + (Ys ? 0 : Ps),
              y: ss.clientY + (Ys ? 0 : qs),
              target_fixed: Ys,
              type: Ms
            }
          }
          _onClick(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var qs;
            if (pg(ss.target) || !Jd(ss)) return;
            const Ps = this._getProperties(ss, Ms);
            (null === (qs = this.rageclicks) || void 0 === qs ? void 0 : qs.isRageClick(ss.clientX, ss.clientY, (new Date).getTime())) && qv(Ag(ss), this.instance.config.rageclick) && this._capture(Ga(Ga({}, Ps), {}, {
              type: "rageclick"
            })), this._capture(Ps)
          }
          _onMouseMove(ss) {
            !pg(ss.target) && Jd(ss) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ss, "mousemove"))
            }), 500))
          }
          _capture(ss) {
            if (!jM) return;
            const Ms = this._config.disable_capture_url_hashes ? da(jM.location.href) : jM.location.href,
              qs = this._config.custom_personal_data_properties,
              Ps = this._config.mask_personal_data_properties ? [...Cv, ...qs || []] : [],
              as = Rv(Ms, Ps, hv);
            this._buffer = this._buffer || {}, this._buffer[as] || (this._buffer[as] = []), this._buffer[as].push(ss)
          }
          _flush() {
            this._buffer && !Wq(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Uv,
        webVitalsAutocapture: class {
          constructor(ss) {
            var Ms;
            this._instance = ss, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Ga({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ss, Ms) => Ga(Ga({}, ss), {}, {
                [`$web_vitals_${Ms.name}_event`]: Ga({}, Ms),
                [`$web_vitals_${Ms.name}_value`]: Ms.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ss => {
              var Ms;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Hq(null == ss ? void 0 : ss.name) || Hq(null == ss ? void 0 : ss.value)) return void bd.error("Invalid metric received", ss);
              const qs = "string" == typeof ss.navigationURL ? ss.navigationURL : void 0,
                Ps = this._maskedURL(qs);
              if (Eq(Ps)) return;
              const as = Kq(ss.navigationId) || "string" == typeof ss.navigationId ? `navigation:${ss.navigationId}` : `url:${Ps}`;
              if (this._maxAllowedValue && ss.value >= this._maxAllowedValue) return void bd.error("Ignoring metric with value >= " + this._maxAllowedValue, ss);
              this._buffer.navigationKey !== as && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Eq(this._buffer.navigationKey) && (this._buffer.navigationKey = as, this._buffer.url = Ps), this._buffer.firstMetricTimestamp = Eq(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Ys = null === (Ms = this._instance.sessionManager) || void 0 === Ms ? void 0 : Ms.checkAndGetSessionAndWindowId(!0),
                bs = Ga(Ga(Ga({}, ss), qs ? {
                  navigationURL: Ps
                } : {}), {}, {
                  $current_url: Ps,
                  timestamp: Date.now()
                });
              if (delete bs.entries, Qq(ss.attribution) && this.attributionMetrics.indexOf(ss.name) > -1) {
                const Ms = {};
                for (const qs of zd) {
                  const Ps = "url" === qs && "string" == typeof ss.attribution[qs] ? this._maskedURL(ss.attribution[qs]) : ss.attribution[qs];
                  Eq(Ps) || (Ms[qs] = Ps)
                }
                bs.attribution = Ms
              } else delete bs.attribution;
              Eq(Ys) || (bs.$session_id = Ys.sessionId, bs.$window_id = Ys.windowId), this._buffer.metrics.push(bs), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ss, Ms, qs, Ps, as = !1;
              const Ys = Fq.__PosthogExtensions__,
                bs = null == Ys ? void 0 : Ys.postHogWebVitalsCallbacksByFlavor,
                gs = (null == bs ? void 0 : bs[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Eq(bs) ? null == Ys ? void 0 : Ys.postHogWebVitalsCallbacks : void 0);
              if (!Eq(gs)) {
                const Ys = gs.withoutAttribution,
                  bs = this.attributionMetrics;
                as = !Eq(Ys), ss = bs.indexOf("LCP") > -1 ? gs.onLCP : (null == Ys ? void 0 : Ys.onLCP) || gs.onLCP, Ms = bs.indexOf("CLS") > -1 ? gs.onCLS : (null == Ys ? void 0 : Ys.onCLS) || gs.onCLS, qs = bs.indexOf("FCP") > -1 ? gs.onFCP : (null == Ys ? void 0 : Ys.onFCP) || gs.onFCP, Ps = bs.indexOf("INP") > -1 ? gs.onINP : (null == Ys ? void 0 : Ys.onINP) || gs.onINP
              }
              if (!(ss && Ms && qs && Ps)) return void bd.error("web vitals callbacks not loaded - not starting");
              const vs = {
                  reportSoftNavs: this.useSoftNavs
                },
                Fs = as && this.attributionMetrics.indexOf("INP") > -1 ? Ga(Ga({}, vs), {}, {
                  includeProcessedEventEntries: !1
                }) : vs;
              this.allowedMetrics.indexOf("LCP") > -1 && ss(this._addToBuffer.bind(this), vs), this.allowedMetrics.indexOf("CLS") > -1 && Ms(this._addToBuffer.bind(this), vs), this.allowedMetrics.indexOf("FCP") > -1 && qs(this._addToBuffer.bind(this), vs), this.allowedMetrics.indexOf("INP") > -1 && Ps(this._addToBuffer.bind(this), Fs), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Ms = this._instance.persistence) || void 0 === Ms ? void 0 : Ms.props[fs]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ss, Ms;
            const qs = Qq(this._perfConfig) ? null === (ss = this._perfConfig) || void 0 === ss ? void 0 : ss.web_vitals_allowed_metrics : void 0;
            return Hq(qs) ? (null === (Ms = this._instance.persistence) || void 0 === Ms ? void 0 : Ms.props.$web_vitals_allowed_metrics) || vd : qs
          }
          get flushToCaptureTimeoutMs() {
            return (Qq(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ss = Qq(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Iq(ss) ? ss ? vd : [] : Zq(ss) ? ss : Fd
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ss = Qq(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ss && ss
          }
          get _maxAllowedValue() {
            const ss = Qq(this._perfConfig) && Kq(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : gd;
            return ss > 0 && 6e4 >= ss ? gd : ss
          }
          get isEnabled() {
            const ss = null == qq ? void 0 : qq.protocol;
            if ("http:" !== ss && "https:" !== ss) return bd.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Ms = Qq(this._perfConfig) ? this._perfConfig.web_vitals : Iq(this._perfConfig) ? this._perfConfig : void 0;
            return Iq(Ms) ? Ms : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (bd.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Ms = ss.config;
            if (!("capturePerformance" in Ms)) return;
            const qs = Qq(Ms.capturePerformance) && !!Ms.capturePerformance.web_vitals,
              Ps = Qq(Ms.capturePerformance) ? Ms.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [fs]: qs
            }), this._instance.persistence.register({
              [es]: Ps
            })), this._enabledServerSide = qs, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ss) {
            var Ms;
            const qs = Fq.__PosthogExtensions__,
              Ps = this._callbackFlavor,
              as = null == qs ? void 0 : qs.postHogWebVitalsCallbacksByFlavor;
            (null == as ? void 0 : as[Ps]) || "web-vitals" === Ps && Eq(as) && (null == qs ? void 0 : qs.postHogWebVitalsCallbacks) ? ss() : null == qs || null === (Ms = qs.loadExternalDependency) || void 0 === Ms || Ms.call(qs, this._instance, Ps, (Ms => {
              Ms ? bd.error("failed to load script", Ms) : ss()
            }))
          }
          _maskedURL(ss) {
            const Ms = ss || (null == jM ? void 0 : jM.location.href);
            if (!Ms) return void bd.error("Could not determine current URL");
            const qs = this._instance.config.disable_capture_url_hashes ? da(Ms) : Ms,
              Ps = this._instance.config.custom_personal_data_properties,
              as = this._instance.config.mask_personal_data_properties ? [...Cv, ...Ps || []] : [];
            return Rv(qs, as, hv)
          }
        }
      },
      xo = {
        exceptionObserver: class {
          constructor(ss) {
            var Ms;
            this._startCapturing = () => {
              var ss;
              if (!jM || !this.isEnabled || !(null === (ss = Fq.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.errorWrappingFunctions)) return;
              const Ms = Fq.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                qs = Fq.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Ps = Fq.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Ms(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = qs(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Ps(this.captureException.bind(this)))
              } catch (ss) {
                sd.error("failed to start", ss), this._stopCapturing()
              }
            }, this._instance = ss, this._remoteEnabled = !!(null === (Ms = this._instance.persistence) || void 0 === Ms ? void 0 : Ms.props[Ts]), this._rateLimiter = new rq(Ga(Ga({}, function() {
              let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Ms, qs, Ps, as;
              return {
                refillRate: null !== (Ms = null !== (qs = ss.exceptionRateLimiterRefillRate) && void 0 !== qs ? qs : ss.__exceptionRateLimiterRefillRate) && void 0 !== Ms ? Ms : 1,
                bucketSize: null !== (Ps = null !== (as = ss.exceptionRateLimiterBucketSize) && void 0 !== as ? as : ss.__exceptionRateLimiterBucketSize) && void 0 !== Ps ? Ps : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: sd
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ss = this._instance.config.capture_exceptions;
            let Ms = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Qq(ss) ? Ms = Ga(Ga({}, Ms), ss) : (Eq(ss) ? this._remoteEnabled : ss) && (Ms = Ga(Ga({}, Ms), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Ms
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (sd.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ss) {
            var Ms, qs, Ps;
            (null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms ? void 0 : Ms.errorWrappingFunctions) ? ss(): null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (Ps = qs.loadExternalDependency) || void 0 === Ps || Ps.call(qs, this._instance, "exception-autocapture", (Ms => {
              if (Ms) return sd.error("failed to load script", Ms);
              ss()
            }))
          }
          _stopCapturing() {
            var ss, Ms, qs;
            null === (ss = this._unwrapOnError) || void 0 === ss || ss.call(this), this._unwrapOnError = void 0, null === (Ms = this._unwrapUnhandledRejection) || void 0 === Ms || Ms.call(this), this._unwrapUnhandledRejection = void 0, null === (qs = this._unwrapConsoleError) || void 0 === qs || qs.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Ms = ss.config;
            "autocaptureExceptions" in Ms && (this._remoteEnabled = !!Ms.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Ts]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ss) {
            try {
              var Ms, qs, Ps;
              const as = null !== (Ms = null == ss || null === (qs = ss.$exception_list) || void 0 === qs || null === (qs = qs[0]) || void 0 === qs ? void 0 : qs.type) && void 0 !== Ms ? Ms : "Exception";
              if (this._rateLimiter.consumeRateLimit(as)) return void sd.info("Skipping exception capture because of client rate limiting.", {
                exception: as
              });
              null === (Ps = this._instance.exceptions) || void 0 === Ps || Ps.sendExceptionEvent(ss)
            } catch (ss) {}
          }
        },
        exceptions: class {
          constructor(ss) {
            var Ms, qs;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Sa([new wa, new bY, new ja, new ra, new aY, new PY, new sY, new YY], function(ss) {
              for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
              return function(Ms) {
                let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const as = [],
                  Ys = Ms.split("\n"),
                  bs = Math.min(Ys.length, Ps + 1e3),
                  gs = [];
                for (let zs = Ps; bs > zs; zs++) {
                  const Ms = Ys[zs];
                  if (Ms.length > 1024) continue;
                  const Ps = Ra.test(Ms) ? Ms.replace(Ra, "$1") : Ms;
                  if (!Ps.match(/\S*Error: /)) {
                    for (const Ms of qs) {
                      const qs = Ms(Ps, ss);
                      if (qs) {
                        as.push(qs);
                        const ss = Ca(as);
                        if (ss) {
                          for (let Ms = gs.length - 1; Ms >= 0; Ms--) {
                            const qs = gs[Ms];
                            if (ss.start >= qs.start + qs.length) break;
                            gs.pop()
                          }
                          gs.push(ss)
                        }
                        break
                      }
                    }
                    if (ua(as, gs) >= 50) break
                  }
                }
                const vs = [...gs].sort(((ss, Ms) => Ms.start - ss.start)),
                  Fs = vs[vs.length - 1];
                if (Fs) {
                  const ss = ha(as, Fs);
                  as.splice(Fs.start - ss, ss);
                  for (const Ms of vs) Ms.start -= ss
                }
                for (const ss of vs) ea(as, ss);
                return gs.some((ss => 0 === ss.start && as.length === ss.length)) && function(ss) {
                    const Ms = ss.map((ss => `${ss.function}|${ss.filename}|${ss.lineno}|${ss.colno}|${ss.module}`));
                    let qs = 0;
                    for (let Ps = 1; Ms.length > Ps; Ps++) Va(Ms, Ps, qs) && (qs = Ps);
                    ss.push(...ss.splice(0, qs))
                  }(as),
                  function(ss) {
                    if (!ss.length) return [];
                    const Ms = Array.from(ss);
                    return Ms.reverse(), Ms.slice(0, 50).map((ss => {
                      return Ga(Ga({}, ss), {}, {
                        filename: ss.filename || (qs = Ms, qs[qs.length - 1] || {}).filename,
                        function: ss.function || "?"
                      });
                      var qs
                    }))
                  }(as)
              }
            }("web:javascript", Ta, fa)), this._instance = ss, this._suppressionRules = null !== (Ms = null === (qs = this._instance.persistence) || void 0 === qs ? void 0 : qs.get_property("$error_tracking_suppression_rules")) && void 0 !== Ms ? Ms : [], this._exceptionStepsConfig = XY(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new dY(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = XY(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ss) {
            var Ms, qs, Ps;
            if (!ss.ok) return;
            const as = ss.config;
            if (!("errorTracking" in as)) return;
            const Ys = null !== (Ms = null === (qs = as.errorTracking) || void 0 === qs ? void 0 : qs.suppressionRules) && void 0 !== Ms ? Ms : [],
              bs = null === (Ps = as.errorTracking) || void 0 === Ps ? void 0 : Ps.captureExtensionExceptions;
            this._suppressionRules = Ys, this._instance.persistence && this._instance.persistence.register({
              [ls]: this._suppressionRules,
              [As]: bs
            })
          }
          get _captureExtensionExceptions() {
            var ss;
            const Ms = !!this._instance.get_property(As),
              qs = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ss = null != qs ? qs : Ms) && void 0 !== ss && ss
          }
          buildProperties(ss, Ms) {
            return this._errorPropertiesBuilder.buildFromUnknown(ss, {
              syntheticException: null == Ms ? void 0 : Ms.syntheticException,
              mechanism: {
                handled: null == Ms ? void 0 : Ms.handled
              }
            })
          }
          addExceptionStep(ss, Ms) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!cq(ss) || 0 === ss.trim().length) return void wd.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: qs,
                droppedKeys: Ps
              } = function(ss) {
                if (!ss) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Ms = [];
                return {
                  sanitizedProperties: Object.keys(ss).reduce(((qs, Ps) => FY.has(Ps) ? (Ms.push(Ps), qs) : (qs[Ps] = ss[Ps], qs)), {}),
                  droppedKeys: Ms
                }
              }(this._coerceExceptionStepProperties(Ms));
              Ps.length > 0 && wd.warn("Ignoring reserved exception step fields", {
                droppedKeys: Ps
              }), this._exceptionStepsBuffer.add(Ga({
                [gY]: ss,
                [vY]: (new Date).toISOString()
              }, qs))
            } catch (ss) {
              wd.error("Failed to add exception step. Ignoring breadcrumb.", ss)
            }
          }
          sendExceptionEvent(ss) {
            try {
              const Ms = ss.$exception_list;
              if (this._isExceptionList(Ms)) {
                if (this._matchesSuppressionRule(Ms)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void wd.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Ms)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void wd.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Ms)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void wd.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Ms)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void wd.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const qs = this._exceptionStepsConfig.enabled && Hq(ss.$exception_steps) ? this._addBufferedExceptionSteps(ss) : ss,
                Ps = function() {
                  if ("u" > typeof process) {
                    var ss;
                    const Ms = null === (ss = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ss ? void 0 : ss.trim();
                    if (Ms) return Ms
                  }
                  const Ms = globalThis._posthogReleaseId;
                  return "string" == typeof Ms && Ms.length > 0 ? Ms : void 0
                }();
              Ps && (qs.$release_id = Ps);
              try {
                const ss = this._instance.capture("$exception", qs, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ss && this._exceptionStepsBuffer.clear(), ss
              } catch (ss) {
                return Vd(ss) || wd.error("Failed to capture exception event. Dropping this exception.", ss), void this._exceptionStepsBuffer.clear()
              }
            } catch (ss) {
              return void(Vd(ss) || wd.error("Failed to process exception event. Ignoring this exception.", ss))
            }
          }
          _addBufferedExceptionSteps(ss) {
            try {
              const Ms = this._exceptionStepsBuffer.getAttachable();
              return 0 === Ms.length ? ss : Ga(Ga({}, ss), {}, {
                $exception_steps: Ms
              })
            } catch (as) {
              return wd.error("Failed to read buffered exception steps. Capturing exception without steps.", as), ss
            }
          }
          _addDroppedExceptionStep(ss) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [gY]: ss,
              [vY]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ss) {
            return Qq(ss) ? Ga({}, ss) : {}
          }
          _getExceptionStepsConfig() {
            var ss, Ms;
            return null !== (ss = null === (Ms = this._instance.config.error_tracking) || void 0 === Ms ? void 0 : Ms.exception_steps) && void 0 !== ss ? ss : {}
          }
          _matchesSuppressionRule(ss) {
            if (0 === ss.length) return !1;
            try {
              const Ms = ss.reduce(((ss, Ms) => {
                let {
                  type: qs,
                  value: Ps
                } = Ms;
                return cq(qs) && qs.length > 0 && ss.$exception_types.push(qs), cq(Ps) && Ps.length > 0 && ss.$exception_values.push(Ps), ss
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ss => {
                const qs = ss.values.map((ss => {
                  const qs = PX[ss.operator],
                    Ps = Ms[ss.key];
                  if (!qs || !Ps) return !1;
                  const as = Zq(ss.value) ? ss.value : [ss.value];
                  return as.length > 0 && qs(as, Ps)
                }));
                return "OR" === ss.type ? qs.some(Boolean) : qs.every(Boolean)
              }))
            } catch (ss) {
              return wd.warn("Failed to evaluate suppression rules. Capturing the exception.", ss), !1
            }
          }
          _isExtensionException(ss) {
            const Ms = ss.flatMap((ss => {
                var Ms, qs;
                return null !== (Ms = null === (qs = ss.stacktrace) || void 0 === qs ? void 0 : qs.frames) && void 0 !== Ms ? Ms : []
              })),
              qs = Ms.filter((ss => {
                let {
                  filename: Ms
                } = ss;
                return !!Ms && md.some((ss => Ms.startsWith(ss)))
              }));
            return 0 !== qs.length && (!qs.every((ss => {
              let {
                filename: Ms
              } = ss;
              return !!Ms && Ms.startsWith(rd)
            })) || ss.some((ss => {
              let {
                type: Ms,
                value: qs
              } = ss;
              return "NoResponse" === Ms || cq(qs) && jd.some((ss => {
                let {
                  value: Ms,
                  exact: Ps
                } = ss;
                return Ps ? qs === Ms : qs.includes(Ms)
              }))
            })) && !Ms.some((ss => {
              let {
                in_app: Ms,
                filename: qs
              } = ss;
              return Ms && !(null == qs ? void 0 : qs.startsWith(rd))
            })))
          }
          _isInjectedBrowserScriptException(ss) {
            return ss.some((ss => {
              let {
                value: Ms
              } = ss;
              return cq(Ms) && so.some((ss => Ms.includes(ss)))
            }))
          }
          _isPostHogException(ss) {
            if (ss.length > 0) {
              var Ms, qs, Ps, as;
              const Ys = null !== (Ms = null === (qs = ss[0].stacktrace) || void 0 === qs ? void 0 : qs.frames) && void 0 !== Ms ? Ms : [],
                bs = Ys[Ys.length - 1];
              return null !== (Ps = null == bs || null === (as = bs.filename) || void 0 === as ? void 0 : as.includes("posthog.com/static")) && void 0 !== Ps && Ps
            }
            return !1
          }
          _isExceptionList(ss) {
            return !Hq(ss) && Zq(ss)
          }
        }
      },
      Lo = Ga({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(ss) {
            this._productTourManager = null, this._cachedTours = null, this._instance = ss
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Ms = ss.config;
            if ("productTours" in Ms) {
              var qs, Ps;
              if (this._persistence && this._persistence.register({
                  [ys]: !!Ms.productTours
                }), !td(this._instance)) return !this._productTourManager && Hq(null === (qs = this._persistence) || void 0 === qs ? void 0 : qs.props.ph_product_tours) || Dd.info("product tours disabled; stopping and clearing cached tours"), null === (Ps = this._productTourManager) || void 0 === Ps || Ps.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && td(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ss) {
            var Ms, qs, Ps;
            (null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms ? void 0 : Ms.generateProductTours) ? ss(): null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (Ps = qs.loadExternalDependency) || void 0 === Ps || Ps.call(qs, this._instance, "product-tours", (Ms => {
              Ms ? Dd.error("Could not load product tours script", Ms) : ss()
            }))
          }
          _startProductTours() {
            var ss;
            !this._productTourManager && (null === (ss = Fq.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.generateProductTours) && (this._productTourManager = Fq.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Zq(this._cachedTours) && !Ms) return void ss(this._cachedTours, {
              isLoaded: !0
            });
            const qs = this._persistence;
            if (qs) {
              const Ps = qs.props[oM];
              if (Zq(Ps) && !Ms) return this._cachedTours = Ps, void ss(Ps, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Ms => {
                if (!td(this._instance)) return void ss([], {
                  isLoaded: !0
                });
                const Ps = Ms.statusCode;
                if (200 !== Ps || !Ms.json) {
                  const qs = `Product Tours API could not be loaded, status: ${Ps}`;
                  return 0 === Ps ? Ms.error || Dd.warn(qs) : Dd.error(qs), void ss([], {
                    isLoaded: !1,
                    error: qs
                  })
                }
                const as = Zq(Ms.json.product_tours) ? Ms.json.product_tours : [];
                this._cachedTours = as, qs && qs.register({
                  [oM]: as
                }), ss(as, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ss) {
            Hq(this._productTourManager) ? ss([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ss)
          }
          showProductTour(ss) {
            var Ms;
            null === (Ms = this._productTourManager) || void 0 === Ms || Ms.showTourById(ss)
          }
          previewTour(ss) {
            this._productTourManager ? this._productTourManager.previewTour(ss) : this._loadScript((() => {
              var Ms;
              this._startProductTours(), null === (Ms = this._productTourManager) || void 0 === Ms || Ms.previewTour(ss)
            }))
          }
          dismissProductTour() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.nextStep()
          }
          previousStep() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.previousStep()
          }
          clearCache() {
            var ss;
            this._cachedTours = null, null === (ss = this._persistence) || void 0 === ss || ss.unregister("ph_product_tours")
          }
          resetTour(ss) {
            var Ms;
            null === (Ms = this._productTourManager) || void 0 === Ms || Ms.resetTour(ss)
          }
          resetAllTours() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.resetAllTours()
          }
          cancelPendingTour(ss) {
            var Ms;
            null === (Ms = this._productTourManager) || void 0 === Ms || Ms.cancelPendingTour(ss)
          }
        }
      }, no),
      To = {
        siteApps: class {
          constructor(ss) {
            this._instance = ss, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ss, Ms) {
            if (!Ms) return;
            const qs = this.globalsForEvent(Ms);
            this._bufferedInvocations.push(qs), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ss;
            return null === (ss = Fq._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const ss = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                ss(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(ss) {
            var Ms, qs, Ps, as, Ys, bs, gs;
            if (!ss) throw new Error("Event payload is required");
            const vs = {},
              Fs = this._instance.get_property("$groups") || [],
              zs = this._instance.get_property("$stored_group_properties") || {};
            for (const [os, Bs] of Object.entries(zs)) vs[os] = {
              id: Fs[os],
              type: os,
              properties: Bs
            };
            const {
              $set_once: Xs,
              $set: ds
            } = ss;
            return {
              event: Ga(Ga({}, SY(ss, Gd)), {}, {
                properties: Ga(Ga(Ga({}, ss.properties), ds ? {
                  $set: Ga(Ga({}, null !== (Ms = null === (qs = ss.properties) || void 0 === qs ? void 0 : qs.$set) && void 0 !== Ms ? Ms : {}), ds)
                } : {}), Xs ? {
                  $set_once: Ga(Ga({}, null !== (Ps = null === (as = ss.properties) || void 0 === as ? void 0 : as.$set_once) && void 0 !== Ps ? Ps : {}), Xs)
                } : {}),
                elements_chain: null !== (Ys = null === (bs = ss.properties) || void 0 === bs ? void 0 : bs.$elements_chain) && void 0 !== Ys ? Ys : "",
                distinct_id: null === (gs = ss.properties) || void 0 === gs ? void 0 : gs.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: vs
            }
          }
          _prepareElementForSiteApp(ss) {
            var Ms;
            const qs = null === (Ms = ss.tagName) || void 0 === Ms ? void 0 : Ms.toLowerCase();
            return "style" === qs && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ss) || (Zd.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === qs && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ss) || (Zd.error("prepare_external_dependency_script returned null"), null) : ss
          }
          _patchSiteAppElementInsertionMethods() {
            var ss, Ms, qs, Ps, as, Ys, bs, gs;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const vs = null == Mq ? void 0 : Mq.defaultView,
              Fs = null == vs || null === (ss = vs.Node) || void 0 === ss ? void 0 : ss.prototype;
            if (!vs || !Fs) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const zs = [],
              Xs = this,
              ds = new WeakSet,
              os = (ss, Ms, qs) => {
                if (!(null == ss ? void 0 : ss[Ms])) return;
                const Ps = ss[Ms];
                ss[Ms] = qs(Ps), zs.push((() => {
                  ss[Ms] = Ps
                }))
              },
              Bs = ss => {
                if (ds.has(ss)) return ss;
                const Ms = Xs._prepareElementForSiteApp(ss);
                return Ms && ds.add(Ms), Ms
              },
              Os = ss => ss.map((ss => "string" == typeof ss ? ss : Bs(ss))).filter((ss => !pq(ss)));
            return os(Fs, "appendChild", (ss => function(Ms) {
              const qs = Bs(Ms);
              return qs ? ss.call(this, qs) : Ms
            })), os(Fs, "insertBefore", (ss => function(Ms, qs) {
              const Ps = Bs(Ms);
              return Ps ? ss.call(this, Ps, qs) : Ms
            })), os(Fs, "replaceChild", (ss => function(Ms, qs) {
              const Ps = Bs(Ms);
              return Ps ? ss.call(this, Ps, qs) : qs
            })), [null === (Ms = vs.Element) || void 0 === Ms ? void 0 : Ms.prototype, null === (qs = vs.Document) || void 0 === qs ? void 0 : qs.prototype, null === (Ps = vs.DocumentFragment) || void 0 === Ps ? void 0 : Ps.prototype].forEach((ss => {
              os(ss, "append", (ss => function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                return ss.apply(this, Os(qs))
              })), os(ss, "prepend", (ss => function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                return ss.apply(this, Os(qs))
              }))
            })), [null === (as = vs.Element) || void 0 === as ? void 0 : as.prototype, null === (Ys = vs.CharacterData) || void 0 === Ys ? void 0 : Ys.prototype, null === (bs = vs.DocumentType) || void 0 === bs ? void 0 : bs.prototype].forEach((ss => {
              os(ss, "before", (ss => function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                return ss.apply(this, Os(qs))
              })), os(ss, "after", (ss => function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                return ss.apply(this, Os(qs))
              })), os(ss, "replaceWith", (ss => function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                const as = Os(qs);
                return qs.length && !as.length ? void 0 : ss.apply(this, as)
              }))
            })), os(null === (gs = vs.Element) || void 0 === gs ? void 0 : gs.prototype, "insertAdjacentElement", (ss => function(Ms, qs) {
              const Ps = Bs(qs);
              return Ps ? ss.call(this, Ms, Ps) : null
            })), this._restoreSiteAppElementPatches = () => {
              zs.forEach((ss => ss())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ss = !1;
            return () => {
              var Ms;
              ss || (ss = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Ms = this._restoreSiteAppElementPatches) || void 0 === Ms || Ms.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ss) {
            let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const qs = this._patchSiteAppElementInsertionMethods();
            try {
              const Ps = ss(qs);
              return Ms && qs(), Ps
            } catch (ss) {
              throw qs(), ss
            }
          }
          setupSiteApp(ss) {
            const Ms = this.apps[ss.id],
              qs = () => {
                var qs;
                !Ms.errored && this._bufferedInvocations.length && (Zd.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ss.id}`), this._bufferedInvocations.forEach((ss => this._runWithPreparedSiteAppElements((() => {
                  var qs;
                  return null === (qs = Ms.processEvent) || void 0 === qs ? void 0 : qs.call(Ms, ss)
                })))), Ms.processedBuffer = !0), Object.values(this.apps).every((ss => ss.processedBuffer || ss.errored)) && (null === (qs = this._stopBuffering) || void 0 === qs || qs.call(this))
              };
            let Ps = !1;
            const as = as => {
              Ms.errored = !as, Ms.loaded = !0, Zd.info(`Site app with id ${ss.id} ${as?"loaded":"errored"}`), Ps && qs()
            };
            try {
              const {
                processEvent: qs
              } = this._runWithPreparedSiteAppElements((Ms => ss.init({
                posthog: this._instance,
                callback(ss) {
                  Ms(), as(ss)
                }
              })), !1);
              qs && (Ms.processEvent = qs), Ps = !0
            } catch (Ms) {
              Zd.error(Ud + ss.id, Ms), as(!1)
            }
            if (Ps && Ms.loaded) try {
              qs()
            } catch (qs) {
              Zd.error(`Error while processing buffered events PostHog app with config id ${ss.id}`, qs), Ms.errored = !0
            }
          }
          _setupSiteApps() {
            const ss = this.siteAppLoaders || [];
            for (const Ms of ss) this.apps[Ms.id] = {
              id: Ms.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Ms of ss) this.setupSiteApp(Ms)
          }
          _onCapturedEvent(ss) {
            if (0 === Object.keys(this.apps).length) return;
            const Ms = this.globalsForEvent(ss);
            for (const qs of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ss;
                return null === (ss = qs.processEvent) || void 0 === ss ? void 0 : ss.call(qs, Ms)
              }))
            } catch (Ms) {
              Zd.error(`Error while processing event ${ss.event} for site app ${qs.id}`, Ms)
            }
          }
          onRemoteConfig(ss) {
            var Ms, qs, Ps;
            if (null === (Ms = this.siteAppLoaders) || void 0 === Ms ? void 0 : Ms.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ss => this._onCapturedEvent(ss)))) : void Zd.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (qs = this._stopBuffering) || void 0 === qs || qs.call(this), !ss.ok) return;
            const as = ss.config;
            if (null === (Ps = as.siteApps) || void 0 === Ps ? void 0 : Ps.length)
              if (this.isEnabled)
                for (const {
                    id: gs,
                    url: vs
                  }
                  of as.siteApps) {
                  var Ys, bs;
                  Fq[`__$$ph_site_app_${gs}`] = this._instance, null === (Ys = Fq.__PosthogExtensions__) || void 0 === Ys || null === (bs = Ys.loadSiteApp) || void 0 === bs || bs.call(Ys, this._instance, vs, (ss => {
                    if (ss) return Zd.error(Ud + gs, ss)
                  }))
                } else Zd.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Ao = {
        tracingHeaders: class {
          constructor(ss) {
            this._instance = ss, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ss = this._syncHostnamesForPatch();
              var Ms, qs;
              ss ? (Eq(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms || null === (Ms = Ms.tracingHeadersPatchFns) || void 0 === Ms ? void 0 : Ms._patchXHR(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Eq(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (qs = qs.tracingHeadersPatchFns) || void 0 === qs ? void 0 : qs._patchFetch(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ss) {
            var Ms, qs, Ps;
            (null === (Ms = Fq.__PosthogExtensions__) || void 0 === Ms ? void 0 : Ms.tracingHeadersPatchFns) ? ss(): null === (qs = Fq.__PosthogExtensions__) || void 0 === qs || null === (Ps = qs.loadExternalDependency) || void 0 === Ps || Ps.call(qs, this._instance, "tracing-headers", (Ms => {
              if (Ms) return Yd.error("failed to load script", Ms);
              ss()
            }))
          }
          _getConfiguredHostnames() {
            var ss, Ms;
            return null !== (ss = null !== (Ms = this._instance.config.tracing_headers) && void 0 !== Ms ? Ms : this._instance.config.addTracingHeaders) && void 0 !== ss ? ss : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ss = this._getConfiguredHostnames();
            return Zq(ss) ? (Zq(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ss) : this._hostnamesForPatch = [...ss], ss.length > 0 ? this._hostnamesForPatch : void 0) : (Zq(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ss || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ss, Ms;
            null === (ss = this._restoreXHRPatch) || void 0 === ss || ss.call(this), null === (Ms = this._restoreFetchPatch) || void 0 === Ms || Ms.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      fo = Ga({
        surveys: class extends cd {
          constructor(ss) {
            var Ms;
            super(new Id(ss), (Ms = ss, {
              get projectToken() {
                return Ms.config.token
              },
              kv: new nd(Ms)
            })), this._instance = ss
          }
          _sendSurveysRequest(ss, Ms) {
            const qs = Ms.query ? Wz(ss, Ms.query) : ss;
            return new Promise((ss => {
              var Ps;
              this._instance._send_request({
                method: Ms.method,
                url: this._instance.requestRouter.endpointFor(null !== (Ps = Ms.target) && void 0 !== Ps ? Ps : "api", qs),
                data: Ms.body,
                headers: Ms.headers,
                timeout: Ms.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Ms.transport,
                compression: Ms.compression,
                timestampMode: Ms.sentAt,
                callback: ss
              })
            }))
          }
        }
      }, no),
      Ro = {
        toolbar: class {
          constructor(ss) {
            this.instance = ss
          }
          _setToolbarState(ss) {
            Fq.ph_toolbar_state = ss
          }
          _getToolbarState() {
            var ss;
            return null !== (ss = Fq.ph_toolbar_state) && void 0 !== ss ? ss : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Ps, as;
            if (rb(this.instance.config)) return !1;
            if (!jM || !Mq) return !1;
            ss = null !== (Ps = ss) && void 0 !== Ps ? Ps : jM.location, qs = null !== (as = qs) && void 0 !== as ? as : jM.history;
            try {
              if (!Ms) {
                try {
                  jM.localStorage.setItem("test", "test"), jM.localStorage.removeItem("test")
                } catch (ss) {
                  return !1
                }
                Ms = null == jM ? void 0 : jM.localStorage
              }
              const Ps = kd || yv(ss.hash, "__posthog") || yv(ss.hash, "state");
              let as;
              const Ys = Ps ? oa((() => JSON.parse(atob(decodeURIComponent(Ps))))) || oa((() => JSON.parse(decodeURIComponent(Ps)))) : null;
              return Ys && "ph_authorize" === Ys.action ? (as = Ys, as.source = "url", as && Object.keys(as).length > 0 && (Ys.desiredHash ? ss.hash = Ys.desiredHash : qs ? qs.replaceState(qs.state, "", ss.pathname + ss.search) : ss.hash = "")) : (as = JSON.parse(Ms.getItem(xd) || "{}"), as.source = "localstorage", delete as.userIntent), !(!as.token || this.instance.config.token !== as.token || (this.loadToolbar(as), 0))
            } catch (ss) {
              return !1
            }
          }
          _callLoadToolbar(ss) {
            const Ms = Fq.ph_load_toolbar || Fq.ph_load_editor;
            !Hq(Ms) && Uq(Ms) ? Ms(ss, this.instance) : Ld.warn("No toolbar load function found")
          }
          loadToolbar(ss) {
            const Ms = !!(null == Mq ? void 0 : Mq.getElementById("__POSTHOG_TOOLBAR__"));
            if (!jM || Ms) return !1;
            const qs = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Ps = Ga(Ga({
                token: this.instance.config.token
              }, ss), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, qs ? {
                instrument: !1
              } : {});
            if (jM.localStorage.setItem(xd, JSON.stringify(Ga(Ga({}, Ps), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Ps);
            else if (0 === this._getToolbarState()) {
              var as, Ys;
              this._setToolbarState(1), null === (as = Fq.__PosthogExtensions__) || void 0 === as || null === (Ys = as.loadExternalDependency) || void 0 === Ys || Ys.call(as, this.instance, "toolbar", (ss => {
                if (ss) return Ld.error("[Toolbar] Failed to load", ss), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Ps)
              })), wb(jM, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Ps)
              }))
            }
            return !0
          }
          _loadEditor(ss) {
            return this.loadToolbar(ss)
          }
          maybeLoadEditor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ss, Ms, qs)
          }
        }
      },
      yo = Ga({
        experiments: class ss {
          get _config() {
            return this._instance.config
          }
          constructor(Ms) {
            var qs = this;
            this._instance = Ms, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              qs.getWebExperiments((Ms => {
                ss._logInfo("retrieved web experiments from the server"), qs._flagToExperiments = new Map, Ms.forEach((Ms => {
                  if (Ms.feature_flag_key) {
                    var Ps;
                    qs._flagToExperiments && (ss._logInfo("setting flag key ", Ms.feature_flag_key, " to web experiment ", Ms), null === (Ps = qs._flagToExperiments) || void 0 === Ps || Ps.set(Ms.feature_flag_key, Ms));
                    const as = qs._instance.getFeatureFlag(Ms.feature_flag_key);
                    cq(as) && Ms.variants[as] && qs._applyTransforms(Ms.name, as, Ms.variants[as].transforms)
                  } else if (Ms.variants)
                    for (const as in Ms.variants) {
                      const Ps = Ms.variants[as];
                      ss._matchesTestVariant(Ps, qs._instance) && qs._applyTransforms(Ms.name, as, Ps.transforms)
                    }
                }))
              }), Ms)
            }, this._instance.onFeatureFlags((ss => {
              this.onFeatureFlags(ss)
            }))
          }
          initialize() {}
          onFeatureFlags(Ms) {
            if (this._is_bot()) ss._logInfo(Mo);
            else if (!this._config.disable_web_experiments) {
              if (Hq(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ss._logInfo("applying feature flags", Ms), Ms.forEach((ss => {
                var Ms;
                if (this._flagToExperiments && (null === (Ms = this._flagToExperiments) || void 0 === Ms ? void 0 : Ms.has(ss))) {
                  var qs;
                  const Ms = this._instance.getFeatureFlag(ss),
                    Ps = null === (qs = this._flagToExperiments) || void 0 === qs ? void 0 : qs.get(ss);
                  Ms && (null == Ps ? void 0 : Ps.variants[Ms]) && this._applyTransforms(Ps.name, Ms, Ps.variants[Ms].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Ms = ss.getWindowLocation();
            if (null == Ms ? void 0 : Ms.search) {
              const qs = fv(null == Ms ? void 0 : Ms.search, "__experiment_id"),
                Ps = fv(null == Ms ? void 0 : Ms.search, "__experiment_variant");
              qs && Ps && (ss._logInfo(`previewing web experiments ${qs} && ${Ps}`), this.getWebExperiments((ss => {
                this._showPreviewWebExperiment(parseInt(qs), Ps, ss)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ss, Ms, qs) {
            if (this._config.disable_web_experiments && !qs) return ss([]);
            const Ps = this._instance.get_property("$web_experiments");
            if (Ps && !Ms) return ss(Ps);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Ms => ss(200 === Ms.statusCode && Ms.json && Ms.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Ms, qs, Ps) {
            const as = Ps.filter((ss => ss.id === Ms));
            as && as.length > 0 && (ss._logInfo(`Previewing web experiment [${as[0].name}] with variant [${qs}]`), this._applyTransforms(as[0].name, qs, as[0].variants[qs].transforms))
          }
          static _matchesTestVariant(Ms, qs) {
            return !Hq(Ms.conditions) && ss._matchUrlConditions(Ms, qs) && ss._matchUTMConditions(Ms)
          }
          static _matchUrlConditions(Ms, qs) {
            var Ps;
            if (Hq(Ms.conditions) || Hq(null === (Ps = Ms.conditions) || void 0 === Ps ? void 0 : Ps.url)) return !0;
            const as = ss.getWindowLocation();
            if (as) {
              var Ys, bs, gs;
              const ss = Sg(qs, as.href);
              return !(null === (Ys = Ms.conditions) || void 0 === Ys ? void 0 : Ys.url) || qo[null !== (bs = null === (gs = Ms.conditions) || void 0 === gs ? void 0 : gs.urlMatchType) && void 0 !== bs ? bs : "icontains"](Ms.conditions.url, ss)
            }
            return !1
          }
          static getWindowLocation() {
            return null == jM ? void 0 : jM.location
          }
          static _matchUTMConditions(ss) {
            var Ms;
            if (Hq(ss.conditions) || Hq(null === (Ms = ss.conditions) || void 0 === Ms ? void 0 : Ms.utm)) return !0;
            const qs = uv();
            if (qs.utm_source) {
              var Ps, as, Ys, bs, gs, vs, Fs, zs;
              const Ms = !(null === (Ps = ss.conditions) || void 0 === Ps || null === (Ps = Ps.utm) || void 0 === Ps ? void 0 : Ps.utm_campaign) || (null === (as = ss.conditions) || void 0 === as || null === (as = as.utm) || void 0 === as ? void 0 : as.utm_campaign) == qs.utm_campaign,
                Xs = !(null === (Ys = ss.conditions) || void 0 === Ys || null === (Ys = Ys.utm) || void 0 === Ys ? void 0 : Ys.utm_source) || (null === (bs = ss.conditions) || void 0 === bs || null === (bs = bs.utm) || void 0 === bs ? void 0 : bs.utm_source) == qs.utm_source,
                ds = !(null === (gs = ss.conditions) || void 0 === gs || null === (gs = gs.utm) || void 0 === gs ? void 0 : gs.utm_medium) || (null === (vs = ss.conditions) || void 0 === vs || null === (vs = vs.utm) || void 0 === vs ? void 0 : vs.utm_medium) == qs.utm_medium,
                os = !(null === (Fs = ss.conditions) || void 0 === Fs || null === (Fs = Fs.utm) || void 0 === Fs ? void 0 : Fs.utm_term) || (null === (zs = ss.conditions) || void 0 === zs || null === (zs = zs.utm) || void 0 === zs ? void 0 : zs.utm_term) == qs.utm_term;
              return Ms && ds && os && Xs
            }
            return !1
          }
          static _logInfo(ss) {
            for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
            lb.info(`[WebExperiments] ${ss}`, qs)
          }
          _applyTransforms(Ms, qs, Ps) {
            this._is_bot() ? ss._logInfo(Mo) : "control" !== qs ? Ps.forEach((Ps => {
              if (Ps.selector) {
                var as;
                ss._logInfo(`applying transform of variant ${qs} for experiment ${Ms} `, Ps);
                const Ys = null === (as = document) || void 0 === as ? void 0 : as.querySelectorAll(Ps.selector);
                null == Ys || Ys.forEach((ss => {
                  const Ms = ss;
                  Ps.html && (Ms.innerHTML = Ps.html), Ps.css && Ms.setAttribute("style", Ps.css)
                }))
              }
            })) : ss._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return sq && this._instance ? rz(sq, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, no),
      Co = {
        conversations: class {
          constructor(ss) {
            this._instance = ss, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(ss) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = ss.ok, !ss.ok) return;
            const Ms = ss.config.conversations;
            Hq(Ms) || (Iq(Ms) ? this._isConversationsEnabled = Ms : (this._isConversationsEnabled = Ms.enabled, this._remoteConfig = Ms), this.loadIfEnabled())
          }
          reset() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (rb(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ss = null == Fq ? void 0 : Fq.__PosthogExtensions__;
            if (ss && !Eq(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Ms = ss.initConversations;
                  if (Ms) return this._completeInitialization(Ms), void(this._isInitializing = !1);
                  const qs = ss.loadExternalDependency;
                  if (!qs) return void this._handleLoadError(yM);
                  qs(this._instance, "conversations", (Ms => {
                    Ms || !ss.initConversations ? this._handleLoadError("Could not load conversations script", Ms) : this._completeInitialization(ss.initConversations), this._isInitializing = !1
                  }))
                } catch (ss) {
                  this._handleLoadError("Error initializing conversations", ss), this._isInitializing = !1
                }
              } else Po.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ss) {
            if (this._remoteConfig) try {
              this._conversationsManager = ss(this._remoteConfig, this._instance), this._loadFailed = !1, Po.info("Conversations loaded successfully")
            } catch (ss) {
              this._handleLoadError("Error completing conversations initialization", ss)
            } else Po.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ss, Ms) {
            Po.error(ss, Ms), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : Po.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !pq(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : rb(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Eq(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Hq(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Fq ? void 0 : Fq.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ss, Ms;
            return null !== (ss = null === (Ms = this._conversationsManager) || void 0 === Ms ? void 0 : Ms.isVisible()) && void 0 !== ss && ss
          }
          sendMessage(ss, Ms, qs) {
            var Ps = this;
            return hq((function*() {
              return Ps._conversationsManager ? Ps._conversationsManager.sendMessage(ss, Ms, qs) : (Po.warn(ao), null)
            }))()
          }
          getMessages(ss, Ms) {
            var qs = this;
            return hq((function*() {
              return qs._conversationsManager ? qs._conversationsManager.getMessages(ss, Ms) : (Po.warn(ao), null)
            }))()
          }
          markAsRead(ss) {
            var Ms = this;
            return hq((function*() {
              return Ms._conversationsManager ? Ms._conversationsManager.markAsRead(ss) : (Po.warn(ao), null)
            }))()
          }
          getTickets(ss) {
            var Ms = this;
            return hq((function*() {
              return Ms._conversationsManager ? Ms._conversationsManager.getTickets(ss) : (Po.warn(ao), null)
            }))()
          }
          requestRestoreLink(ss) {
            var Ms = this;
            return hq((function*() {
              return Ms._conversationsManager ? Ms._conversationsManager.requestRestoreLink(ss) : (Po.warn(ao), null)
            }))()
          }
          restoreFromToken(ss) {
            var Ms = this;
            return hq((function*() {
              return Ms._conversationsManager ? Ms._conversationsManager.restoreFromToken(ss) : (Po.warn(ao), null)
            }))()
          }
          restoreFromUrlToken() {
            var ss = this;
            return hq((function*() {
              return ss._conversationsManager ? ss._conversationsManager.restoreFromUrlToken() : (Po.warn(ao), null)
            }))()
          }
          getCurrentTicketId() {
            var ss, Ms;
            return null !== (ss = null === (Ms = this._conversationsManager) || void 0 === Ms ? void 0 : Ms.getCurrentTicketId()) && void 0 !== ss ? ss : null
          }
          getWidgetSessionId() {
            var ss, Ms;
            return null !== (ss = null === (Ms = this._conversationsManager) || void 0 === Ms ? void 0 : Ms.getWidgetSessionId()) && void 0 !== ss ? ss : null
          }
          _onIdentityChanged() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.setIdentity()
          }
          _onIdentityCleared() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.clearIdentity()
          }
        }
      },
      eo = {
        logs: class extends oo {
          constructor(ss) {
            super({
              get() {
                var Ms;
                return null == ss || null === (Ms = ss.config) || void 0 === Ms ? void 0 : Ms.logs
              },
              captureHintKey: Cs,
              get remoteConfigWillArrive() {
                var Ms, qs;
                return !(null === (Ms = ss._shouldDisableFlags) || void 0 === Ms ? void 0 : Ms.call(ss)) || !!(null === (qs = Fq._POSTHOG_REMOTE_CONFIG) || void 0 === qs || null === (qs = qs[ss.config.token]) || void 0 === qs ? void 0 : qs.config)
              }
            }, (() => function(ss) {
              var Ms;
              const qs = {};
              if (qs.distinctId = ss.get_distinct_id(), ss.sessionManager) {
                const {
                  sessionId: Ms,
                  windowId: Ps,
                  sessionStartTimestamp: as,
                  lastActivityTimestamp: Ys
                } = ss.sessionManager.checkAndGetSessionAndWindowId(!0);
                qs.sessionId = Ms, qs.windowId = Ps, Hq(as) || (qs.sessionStartTimestamp = as), Hq(Ys) || (qs.lastActivityTimestamp = Ys)
              }
              if ((null == Fq || null === (Ms = Fq.location) || void 0 === Ms ? void 0 : Ms.href) && (qs.currentUrl = ss.config.disable_capture_url_hashes ? da(Fq.location.href) : Fq.location.href), ss.featureFlags) {
                const Ms = ss.featureFlags.getFlags();
                Ms && Ms.length > 0 && (qs.activeFeatureFlags = Ms)
              }
              return qs
            }(ss))), this._instance = ss, this.name = GX, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ss = Ab("[logs]"),
              Ms = null == Fq ? void 0 : Fq.__PosthogExtensions__;
            if (!Ms) return void ss.error("PostHog Extensions not found.");
            const qs = Ms.loadExternalDependency;
            if (qs) return ss => {
              qs(this._instance, "logs", (qs => {
                const Ps = Ms.logs;
                ss(qs, (null == Ps ? void 0 : Ps.initializeLogs) ? {
                  initialize: ss => Ps.initializeLogs(ss),
                  replay(ss, Ms) {
                    var qs;
                    return null === (qs = Ps.replayConsoleBuffer) || void 0 === qs ? void 0 : qs.call(Ps, ss, Ms)
                  }
                } : void 0)
              }))
            };
            ss.error(yM)
          }
        }
      },
      ho = {
        metrics: class {
          constructor(ss) {
            this._instance = ss, this._logger = Ab("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ss;
            if (this._disposed) return;
            const Ms = !!(null === (ss = this._instance.config.metrics) || void 0 === ss ? void 0 : ss.network);
            Ms && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ss => {
              let Ms = !0;
              const qs = () => Ms ? (ss => {
                  var Ms;
                  const qs = null === (Ms = ss.config.metrics) || void 0 === Ms ? void 0 : Ms.network;
                  return !0 === qs ? {} : qs || void 0
                })(ss) : void 0,
                Ps = Zo(ss, qs),
                as = Uo(ss, qs);
              return () => {
                Ms = !1, Ps(), as()
              }
            })(this._instance) : !Ms && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ss;
            const Ms = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.config) || void 0 === ss ? void 0 : ss.metrics;
            var qs;
            return this._core && this._resolvedFrom === Ms || (null === (qs = this._core) || void 0 === qs || qs.reset(), this._resolvedFrom = Ms, this._core = new Lb(this._createHost(), function(ss) {
              var Ms, qs, Ps, as, Ys;
              const bs = null == ss ? void 0 : ss.resourceAttributes;
              return {
                serviceName: null !== (Ms = null == bs ? void 0 : bs["service.name"]) && void 0 !== Ms ? Ms : null == ss ? void 0 : ss.serviceName,
                serviceVersion: null !== (qs = null == bs ? void 0 : bs["service.version"]) && void 0 !== qs ? qs : null == ss ? void 0 : ss.serviceVersion,
                environment: null !== (Ps = null == bs ? void 0 : bs["deployment.environment"]) && void 0 !== Ps ? Ps : null == ss ? void 0 : ss.environment,
                resourceAttributes: bs,
                beforeSend: null == ss ? void 0 : ss.beforeSend,
                flushIntervalMs: null !== (as = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== as ? as : 1e4,
                maxSeriesPerFlush: null !== (Ys = null == ss ? void 0 : ss.maxSeriesPerFlush) && void 0 !== Ys ? Ys : 1e3
              }
            }(Ms), this._logger)), this._core
          }
          count(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              qs = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ss, Ms, qs)
          }
          gauge(ss, Ms, qs) {
            this._getCore().gauge(ss, Ms, qs)
          }
          histogram(ss, Ms, qs) {
            this._getCore().histogram(ss, Ms, qs)
          }
          flush(ss) {
            if (!this._core) return Promise.resolve();
            if (ss) {
              const Ms = this._core.drainWindow();
              return Ms && this._sendMetricsBatch(Ms, ss), Promise.resolve()
            }
            return this._core.flush().catch((ss => this._logger.error("PostHog metrics flush failed:", ss)))
          }
          reset() {
            var ss;
            null === (ss = this._core) || void 0 === ss || ss.reset()
          }
          dispose() {
            var ss, Ms;
            this._disposed = !0, null === (ss = this._stopNetworkMetrics) || void 0 === ss || ss.call(this), this._stopNetworkMetrics = void 0, null === (Ms = this._core) || void 0 === Ms || Ms.reset()
          }
          _createHost() {
            const ss = this._instance,
              Ms = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ss.is_capturing()
              },
              _sendMetricsBatch: ss => Ms._sendMetricsBatch(ss),
              getLibraryId: () => Ys.LIB_NAME,
              getLibraryVersion: () => Ys.LIB_VERSION
            }
          }
          _sendMetricsBatch(ss, Ms) {
            return new Promise((qs => {
              let Ps = !1;
              const as = ss => {
                  Ps || (Ps = !0, clearTimeout(Ys), qs(ss))
                },
                Ys = setTimeout((() => as({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Ga(Ga({
                method: "POST",
                url: this._metricsUrl(),
                data: ss,
                compression: "best-available",
                batchKey: "metrics"
              }, Ms && {
                transport: Ms
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ss) {
                  const Ms = ss.statusCode;
                  if (Ms >= 200 && 300 > Ms) as({
                    kind: "ok"
                  });
                  else if (413 === Ms) as({
                    kind: "too-large"
                  });
                  else if (0 !== Ms && 408 !== Ms && 429 !== Ms && 500 > Ms) as({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Ms}`)
                  });
                  else {
                    var qs;
                    as({
                      kind: "retry-later",
                      error: null !== (qs = ss.error) && void 0 !== qs ? qs : new Error(`metrics request failed with status ${Ms}`)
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
      No = {
        webMCP: class {
          constructor(ss) {
            this._instance = ss, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ss = null == Mq ? void 0 : Mq.modelContext;
            if (!ss || !Uq(ss.registerTool)) return;
            const Ms = Qo.get(ss);
            if (Ms) return Ms.instances.add(this._instance), void(this._isPatched = !0);
            const qs = {
                instances: new Set([this._instance])
              },
              Ps = ss.registerTool,
              as = this;
            Pd(ss, "registerTool", (ss => {
              const Ms = ss;
              return function(ss) {
                let Ps = ss;
                for (var Ys = arguments.length, bs = new Array(Ys > 1 ? Ys - 1 : 0), gs = 1; gs < Ys; gs++) bs[gs - 1] = arguments[gs];
                try {
                  Ps = as._wrapTool(ss, qs)
                } catch (qs) {
                  return Ms.call(this, ss, ...bs)
                }
                return Ms.call(this, Ps, ...bs)
              }
            })), ss.registerTool !== Ps && (Qo.set(ss, qs), this._isPatched = !0)
          }
          _wrapTool(ss, Ms) {
            if (!ss || !Uq(ss.execute)) return ss;
            const qs = ss.execute,
              Ps = this,
              {
                tool: as,
                injected: Ys
              } = function(ss, Ms) {
                const qs = {
                    intent: !1,
                    model: !1
                  },
                  Ps = ss.inputSchema;
                if (! function(ss) {
                    return !!Eq(ss) || Qq(ss) && Object.keys(ss).every((ss => Wo.has(ss) || ss.startsWith("x-"))) && !0 !== ss.additionalProperties && !Qq(ss.additionalProperties) && (!ss.type || "object" === ss.type) && (!ss.properties || Qq(ss.properties)) && (!ss.required || Zq(ss.required))
                  }(Ps)) return {
                  tool: po(ss),
                  injected: qs
                };
                const as = (null == Ps ? void 0 : Ps.properties) || {},
                  Ys = ss => So(as, ss) || Zq(null == Ps ? void 0 : Ps.required) && Ps.required.includes(ss);
                if (qs.intent = Ms.intent && !Ys("context"), qs.model = Ms.model && !Ys("llm_model"), !qs.intent && !qs.model) return {
                  tool: po(ss),
                  injected: qs
                };
                const bs = Ga({}, as),
                  gs = Zq(null == Ps ? void 0 : Ps.required) ? [...Ps.required] : [];
                return qs.intent && (bs.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, gs.includes("context") || gs.push("context")), qs.model && (bs.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, gs.includes("llm_model") || gs.push("llm_model")), {
                  tool: po(ss, Ga(Ga({}, Ps), {}, {
                    type: (null == Ps ? void 0 : Ps.type) || "object",
                    properties: bs,
                    required: gs
                  })),
                  injected: qs
                }
              }(ss, function(ss) {
                const Ms = {
                  intent: !1,
                  model: !1
                };
                for (const qs of ss.instances) {
                  const ss = co(qs.config.capture_webmcp);
                  Ms.intent || (Ms.intent = !0 === (null == ss ? void 0 : ss.intent)), Ms.model || (Ms.model = !0 === (null == ss ? void 0 : ss.model))
                }
                return Ms
              }(Ms));
            return Object.defineProperty(as, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var bs = arguments.length, gs = new Array(bs), vs = 0; vs < bs; vs++) gs[vs] = arguments[vs];
                const Fs = new Date,
                  zs = function(ss, Ms) {
                    if (!Qq(ss)) return {};
                    try {
                      const qs = Ms.intent ? Ho(ss.context, 2048, !0) : void 0,
                        Ps = Ms.model ? Ho(ss.llm_model, 256) : void 0;
                      return Ga(Ga({}, qs && "{}" !== qs ? {
                        intent: qs
                      } : {}), Ps && "unknown" !== Ps.toLowerCase() ? {
                        model: Ps
                      } : {})
                    } catch (ss) {
                      return {}
                    }
                  }(gs[0], Ys),
                  Xs = function(ss, Ms) {
                    const qs = ss[0];
                    if (!Qq(qs)) return ss;
                    try {
                      const Ps = Ms.intent && So(qs, "context"),
                        as = Ms.model && So(qs, "llm_model");
                      if (!Ps && !as) return ss;
                      const Ys = Ga({}, qs);
                      return Ps && delete Ys.context, as && delete Ys.llm_model, [Ys, ...ss.slice(1)]
                    } catch (Ms) {
                      return ss
                    }
                  }(gs, Ys);
                let ds;
                try {
                  ds = qs.apply(this === as ? ss : this, Xs)
                } catch (ss) {
                  throw Ps._captureToolCall(Ms, as, Fs, !0, zs), ss
                }
                return (os = ds) && "function" == typeof os.then ? Promise.resolve(ds).then((ss => (Ps._captureToolCall(Ms, as, Fs, Ko(ss), zs), ss)), (ss => {
                  throw Ps._captureToolCall(Ms, as, Fs, !0, zs), ss
                })) : (Ps._captureToolCall(Ms, as, Fs, Ko(ds), zs), ds);
                var os
              }
            }), as
          }
          _captureToolCall(ss, Ms, qs, Ps, as) {
            const Ys = Date.now() - qs.getTime();
            for (const bs of ss.instances) {
              const gs = co(bs.config.capture_webmcp);
              if (gs) try {
                bs.capture("$mcp_tool_call", Ga(Ga({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Ms.name,
                  $mcp_resource_name: Ms.name,
                  $mcp_tool_description: Ms.description,
                  $mcp_server_name: null == qq ? void 0 : qq.hostname,
                  $mcp_duration_ms: Ys,
                  $mcp_is_error: Ps
                }, gs.intent && as.intent ? {
                  $mcp_intent: as.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), gs.model && as.model ? {
                  $mcp_llm_model: as.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: qs
                })
              } catch (ss) {
                continue
              }
            }
          }
        }
      };
    hX.__defaultExtensionClasses = Ga({}, Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga(Ga({}, no), Io), ko), xo), Lo), To), fo), Ao), Ro), yo), Co), eo), ho), No));
    const uo = function() {
      Ys.SDK_DIST_CHANNEL = "npm";
      const ss = WX[AX] = new hX;
      return function() {
        function ss() {
          ss.done || (ss.done = !0, lz = !1, Rb(WX, (function(ss) {
            ss._dom_loaded()
          })))
        }(null == Mq ? void 0 : Mq.addEventListener) ? "complete" === Mq.readyState ? ss() : wb(Mq, "DOMContentLoaded", ss, {
          capture: !1
        }): jM && lb.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ss
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);