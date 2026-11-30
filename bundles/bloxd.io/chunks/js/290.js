export const id = 290;
export const ids = [290];
export const modules = {
  41936: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Nv,
      e: () => bB
    });
    const Ts = "0.9.4",
      ws = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Ts
      };
    var Ds = ws;
    const Ks = "$early_access_features",
      ls = "$active_feature_flags",
      Fs = "$feature_flag_details",
      vs = "$feature_flag_errors",
      Us = "$feature_flag_evaluated_at",
      Hs = "$feature_flag_request_id",
      as = "$minimal_flag_called_events",
      Bs = "$enabled_feature_flags",
      Os = "$stored_group_properties",
      As = "$stored_person_properties",
      Ms = "$flag_call_reported",
      ys = "$flag_call_reported_session_id",
      es = "$feature_flag_payloads",
      ns = "$override_feature_flags",
      Ns = "$override_feature_flag_payloads",
      cs = "visibilitychange",
      Gs = "$people_distinct_id",
      Cs = "distinct_id",
      ks = "$device_id",
      hs = "$device_model",
      Zs = "__alias",
      Ls = "__cmpns",
      ds = "$fbc",
      ts = "$fbc_persistence",
      rs = "$fbp",
      us = "$fbp_persistence",
      Is = "__timers",
      ps = "$autocapture_disabled_server_side",
      xs = "$heatmaps_enabled_server_side",
      qs = "$exception_capture_enabled_server_side",
      ms = "$error_tracking_suppression_rules",
      is = "$error_tracking_capture_extension_exceptions",
      Vs = "$web_vitals_enabled_server_side",
      Es = "$dead_clicks_enabled_server_side",
      zs = "$product_tours_enabled_server_side",
      Ys = "$logs_capture_enabled_server_side",
      gs = "$web_vitals_allowed_metrics",
      bs = "$session_recording_remote_config",
      Ws = "$session_recording_enabled_server_side",
      Xs = "$replay_sample_rate",
      Rs = "$replay_override_sampling",
      Ps = "$replay_override_linked_flag",
      os = "$replay_override_url_trigger",
      Ss = "$replay_override_event_trigger",
      sQ = "$sesid",
      QQ = "$session_is_sampled",
      fQ = "$session_past_minimum_duration",
      TQ = "$session_recording_url_trigger_activated_session",
      wQ = "$session_recording_event_trigger_activated_session",
      DQ = "$debug_first_full_snapshot_timestamp",
      KQ = "$sess_rec_flush_size",
      lQ = "$groups",
      FQ = "$surveys",
      vQ = "$surveys_loaded_at",
      UQ = "$surveys_activated",
      HQ = "$surveys_activated_session",
      aQ = "$surveys_activated_timestamps",
      BQ = "ph_product_tours",
      OQ = "$product_tours_activated",
      AQ = "$product_tours_activated_session",
      MQ = "$conversations_widget_session_id",
      yQ = "$conversations_ticket_id",
      eQ = "$conversations_widget_state",
      nQ = "$conversations_user_traits",
      NQ = "$user_state",
      cQ = "$client_session_props",
      GQ = "$capture_rate_limit",
      jQ = "$initial_campaign_params",
      CQ = "$initial_referrer_info",
      kQ = "$initial_person_info",
      hQ = "$epp",
      ZQ = "$posthog_cookieless",
      LQ = "$cookieless_mode",
      dQ = "$sdk_debug_extensions_init_method",
      tQ = "$sdk_debug_extensions_init_time_ms",
      JQ = "$sdk_debug_recording_script_not_loaded",
      rQ = "$sdk_debug_replay_stale_config",
      uQ = "$sdk_debug_replay_event_trigger_status",
      IQ = "$sdk_debug_replay_linked_flag_trigger_status",
      pQ = "$sdk_debug_replay_matched_recording_trigger_groups",
      xQ = "$sdk_debug_replay_pending_trigger_conditions",
      qQ = "$sdk_debug_replay_remote_trigger_matching_config",
      mQ = "$sdk_debug_replay_trigger_groups_count",
      iQ = "$sdk_debug_replay_url_trigger_status",
      VQ = "$session_recording_start_reason",
      EQ = "PostHog loadExternalDependency extension not found.",
      zQ = "anonymous",
      YQ = "identified",
      gQ = "identified_only",
      bQ = "beforeunload",
      WQ = "$pageview",
      XQ = "$pageleave",
      RQ = "$identify",
      PQ = "$groupidentify",
      oQ = "u" > typeof window ? window : void 0,
      SQ = "u" > typeof globalThis ? globalThis : oQ,
      sf = null == SQ ? void 0 : SQ.navigator,
      Qf = null == SQ ? void 0 : SQ.document,
      ff = null == SQ ? void 0 : SQ.location,
      Tf = null == SQ ? void 0 : SQ.fetch,
      wf = (null == SQ ? void 0 : SQ.XMLHttpRequest) && "withCredentials" in new SQ.XMLHttpRequest ? SQ.XMLHttpRequest : void 0,
      Df = null == SQ ? void 0 : SQ.AbortController,
      Kf = null == SQ ? void 0 : SQ.CompressionStream,
      lf = null == sf ? void 0 : sf.userAgent,
      Ff = "undefined" != typeof globalThis ? globalThis : oQ;
    Ff && "undefined" == typeof self && (Ff.self = Ff), Ff && "undefined" == typeof File && (Ff.File = function() {});
    const vf = null != oQ ? oQ : {};
    var Uf = function(ss) {
        return ss.AnonymousId = "anonymous_id", ss.DistinctId = "distinct_id", ss.Props = "props", ss.EnablePersonProcessing = "enable_person_processing", ss.PersonMode = "person_mode", ss.FeatureFlagDetails = "feature_flag_details", ss.FeatureFlags = "feature_flags", ss.FeatureFlagPayloads = "feature_flag_payloads", ss.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", ss.BootstrapFeatureFlags = "bootstrap_feature_flags", ss.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", ss.OverrideFeatureFlags = "override_feature_flags", ss.Queue = "queue", ss.AiQueue = "ai_queue", ss.AiCaptureQueue = "ai_capture_queue", ss.LogsQueue = "logs_queue", ss.OptedOut = "opted_out", ss.SessionId = "session_id", ss.SessionStartTimestamp = "session_start_timestamp", ss.SessionLastTimestamp = "session_timestamp", ss.PersonProperties = "person_properties", ss.GroupProperties = "group_properties", ss.InstalledAppBuild = "installed_app_build", ss.InstalledAppVersion = "installed_app_version", ss.SessionReplay = "session_replay", ss.PushRegistered = "push_registered", ss.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", ss.SurveyLastSeenDate = "survey_last_seen_date", ss.SurveysInProgress = "surveys_in_progress", ss.SurveysSeen = "surveys_seen", ss.Surveys = "surveys", ss.RemoteConfig = "remote_config", ss.FlagsEndpointWasHit = "flags_endpoint_was_hit", ss.DeviceId = "device_id", ss
      }({}),
      Hf = function(ss) {
        return ss.GZipJS = "gzip-js", ss.Base64 = "base64", ss
      }({});
    const af = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Bf = ["token"];

    function Of(ss, Qs) {
      return -1 !== ss.indexOf(Qs)
    }
    const Af = function(ss) {
        return ss.trim()
      },
      Mf = function(ss) {
        return ss.replace(/^\$/, "")
      };

    function yf(ss) {
      var Qs;
      const fs = [];
      return null !== (Qs = JSON.stringify(ss, (function(ss, Qs) {
        if ("bigint" == typeof Qs) return Qs.toString();
        if ("function" != typeof Qs && "symbol" != typeof Qs) {
          if (Qs instanceof Error) return {
            name: Qs.name,
            message: Qs.message,
            stack: Qs.stack
          };
          if (Qs && "object" == typeof Qs) {
            for (; fs.length > 0 && fs[fs.length - 1] !== this;) fs.pop();
            if (fs.includes(Qs)) return "[Circular]";
            fs.push(Qs)
          }
          return Qs
        }
      }))) && void 0 !== Qs ? Qs : "null"
    }
    const ef = Object.prototype,
      nf = ef.hasOwnProperty,
      Nf = ef.toString,
      Gf = Array.isArray || function(ss) {
        return "[object Array]" === Nf.call(ss)
      },
      jf = ss => "function" == typeof ss,
      Cf = ss => ss === Object(ss) && !Gf(ss),
      kf = ss => {
        if (Cf(ss)) {
          for (const Qs in ss)
            if (nf.call(ss, Qs)) return !1;
          return !0
        }
        return !1
      },
      hf = ss => void 0 === ss,
      Zf = ss => "[object String]" == Nf.call(ss),
      Lf = ss => Zf(ss) && 0 === ss.trim().length,
      df = ss => null === ss,
      tf = ss => hf(ss) || df(ss),
      Jf = ss => "[object Number]" == Nf.call(ss) && ss == ss,
      rf = ss => Jf(ss) && ss > 0,
      uf = ss => "[object Boolean]" === Nf.call(ss),
      If = ss => Of(af, ss),
      pf = ss => Of(Bf, ss);

    function xf(ss) {
      return null === ss || "object" != typeof ss
    }

    function qf(ss, Qs) {
      return {}.toString.call(ss) === `[object ${Qs}]`
    }

    function mf(ss) {
      switch ({}.toString.call(ss)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Ef(ss, Error)
      }
    }

    function Vf(ss) {
      return "u" > typeof Event && Ef(ss, Event)
    }

    function Ef(ss, Qs) {
      try {
        return ss instanceof Qs
      } catch (ss) {
        return !1
      }
    }
    const zf = [!0, "true", 1, "1", "yes"],
      Yf = ss => Of(zf, ss),
      gf = [!1, "false", 0, "0", "no"];

    function bf(ss, Qs, fs, Ts, ws, Ds, Ks) {
      try {
        var ls = ss[Ds](Ks),
          Fs = ls.value
      } catch (ss) {
        return void fs(ss)
      }
      ls.done ? Qs(Fs) : Promise.resolve(Fs).then(Ts, ws)
    }

    function Wf(ss) {
      return function() {
        var Qs = this,
          fs = arguments;
        return new Promise((function(Ts, ws) {
          var Ds = ss.apply(Qs, fs);

          function Ks(ss) {
            bf(Ds, Ts, ws, Ks, ls, "next", ss)
          }

          function ls(ss) {
            bf(Ds, Ts, ws, Ks, ls, "throw", ss)
          }
          Ks(void 0)
        }))
      }
    }
    const Xf = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Rf = new Map,
      Pf = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!ss) return !1;
        const fs = function(ss, Qs) {
            let fs = "";
            for (let Ts = 0; Qs.length > Ts; Ts++) {
              const ss = Qs[Ts];
              fs += ss.length + ":" + ss
            }
            return ss.length + ":" + ss + "|" + Qs.length + ":" + fs
          }(ss, Qs),
          Ts = Rf.get(fs);
        if (void 0 !== Ts) return Ts;
        const ws = ss.toLowerCase(),
          Ds = Xf.concat(Qs).some((ss => -1 !== ws.indexOf(ss.toLowerCase())));
        return 256 > Rf.size || Rf.clear(), Rf.set(fs, Ds), Ds
      };

    function of(ss, Qs, fs, Ts, ws) {
      return Qs > fs && (Ts.warn("min cannot be greater than max."), Qs = fs), Jf(ss) ? ss > fs ? (Ts.warn(" cannot be  greater than max: " + fs + ". Using max value instead."), fs) : Qs > ss ? (Ts.warn(" cannot be less than min: " + Qs + ". Using min value instead."), Qs) : ss : (Ts.warn(" must be a number. using max or fallback. max: " + fs + ", fallback: " + ws), of(null != ws ? ws : fs, Qs, fs, Ts))
    }
    var Sf = class {
      constructor(ss) {
        this._buckets = {}, this._onBucketRateLimited = ss._onBucketRateLimited, this._bucketSize = of(ss.bucketSize, 0, 100, ss._logger), this._refillRate = of(ss.refillRate, 0, this._bucketSize, ss._logger), this._refillInterval = of(ss.refillInterval, 0, 864e5, ss._logger)
      }
      _applyRefill(ss, Qs) {
        const fs = Math.floor((Qs - ss.lastAccess) / this._refillInterval);
        fs > 0 && (ss.tokens = Math.min(ss.tokens + fs * this._refillRate, this._bucketSize), ss.lastAccess = ss.lastAccess + fs * this._refillInterval)
      }
      consumeRateLimit(ss) {
        var Qs;
        const fs = Date.now(),
          Ts = String(ss);
        let ws = this._buckets[Ts];
        return ws ? this._applyRefill(ws, fs) : (ws = {
          tokens: this._bucketSize,
          lastAccess: fs
        }, this._buckets[Ts] = ws), 0 === ws.tokens || (ws.tokens--, 0 === ws.tokens && (null === (Qs = this._onBucketRateLimited) || void 0 === Qs || Qs.call(this, ss)), 0 === ws.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const sT = "Mobile",
      QT = "Android",
      fT = "Tablet",
      TT = "Android Tablet",
      wT = "iPad",
      DT = "Apple Watch",
      KT = "Safari",
      lT = "BlackBerry",
      FT = "Samsung Internet",
      vT = "Chrome",
      UT = "Chrome iOS",
      HT = "Internet Explorer",
      aT = "Internet Explorer Mobile",
      BT = "Opera",
      OT = "Microsoft Edge",
      AT = "Firefox",
      MT = "Firefox iOS",
      yT = "Nintendo",
      eT = "PlayStation",
      nT = "Xbox",
      NT = "Android Mobile",
      cT = "Mobile Safari",
      GT = "Windows",
      jT = "Windows Phone",
      CT = "Nokia",
      kT = "Ouya",
      hT = "Generic " + sT.toLowerCase(),
      ZT = "Generic " + fT.toLowerCase(),
      LT = "Konqueror",
      dT = "Oculus Browser",
      tT = "Vivaldi",
      JT = "Yandex",
      rT = "Whale",
      uT = "DuckDuckGo",
      IT = "Pale Moon",
      pT = "Waterfox",
      xT = "Brave",
      qT = "Claude",
      mT = "Codex",
      iT = "ChatGPT",
      VT = "Google Search App",
      ET = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      zT = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      YT = new RegExp(nT, "i"),
      gT = new RegExp("PlayStation \\w+", "i"),
      bT = new RegExp("Nintendo \\w+", "i"),
      WT = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      XT = {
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
      RT = function(ss, Qs, fs, Ts) {
        Qs = Qs || "";
        const ws = function(ss) {
          return (null == ss ? void 0 : ss.brave) ? xT : null
        }(fs);
        return ws || ((null == Ts ? void 0 : Ts.detectGoogleSearchApp) && Of(ss, "GSA/") ? VT : Of(ss, " OPR/") && Of(ss, "Mini") ? "Opera Mini" : Of(ss, " OPR/") ? BT : WT.test(ss) ? lT : Of(ss, "IEMobile") || Of(ss, "WPDesktop") ? aT : Of(ss, "OculusBrowser") ? dT : Of(ss, "SamsungBrowser") ? FT : Of(ss, "Edge") || Of(ss, "Edg/") ? OT : Of(ss, "Vivaldi/") ? tT : Of(ss, "YaBrowser/") ? JT : Of(ss, "Whale/") ? rT : Of(ss, "DuckDuckGo/") || Of(ss, "Ddg/") ? uT : Of(ss, "Claude/") ? qT : Of(ss, "Codex/") ? mT : Of(ss, "ChatGPT/") ? iT : Of(ss, "FBIOS") ? "Facebook Mobile" : Of(ss, "UCWEB") || Of(ss, "UCBrowser") ? "UC Browser" : Of(ss, "CriOS") ? UT : Of(ss, "CrMo") || Of(ss, vT) ? vT : Of(ss, QT) && Of(ss, KT) ? NT : Of(ss, "FxiOS") ? MT : Of(ss.toLowerCase(), LT.toLowerCase()) ? LT : Of(ss, "Brave/") ? xT : ((ss, Qs) => Qs && Of(Qs, "Apple") || function(ss) {
          return Of(ss, KT) && !Of(ss, vT) && !Of(ss, QT)
        }(ss))(ss, Qs) ? Of(ss, sT) ? cT : KT : Of(ss, "PaleMoon/") ? IT : Of(ss, "Waterfox/") ? pT : Of(ss, AT) ? AT : Of(ss, "MSIE") || Of(ss, "Trident/") ? HT : Of(ss, "Gecko") ? AT : "")
      },
      PT = {
        [aT]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [OT]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [vT]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [UT]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [KT]: [ET],
        [cT]: [ET],
        [BT]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [AT]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [MT]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [LT]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [lT]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), ET],
        [NT]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [FT]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [dT]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [tT]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [JT]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [rT]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [xT]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [qT]: [zT],
        [mT]: [zT],
        [iT]: [zT],
        [uT]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [IT]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [pT]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [VT]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [HT]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      oT = function(ss, Qs, fs, Ts) {
        const ws = RT(ss, Qs, fs, Ts),
          Ds = PT[ws];
        if (hf(Ds)) return null;
        for (let Ks = 0; Ds.length > Ks; Ks++) {
          const Qs = ss.match(Ds[Ks]);
          if (Qs) return parseFloat(Qs[Qs.length - 2])
        }
        return null
      },
      ST = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ss => [nT, ss && ss[1] || ""]],
        [new RegExp(yT, "i"), [yT, ""]],
        [new RegExp(eT, "i"), [eT, ""]],
        [WT, [lT, ""]],
        [new RegExp(GT, "i"), (ss, Qs) => {
          if (/Phone/.test(Qs) || /WPDesktop/.test(Qs)) return [jT, ""];
          if (new RegExp(sT).test(Qs) && !/IEMobile\b/.test(Qs)) return ["Windows Mobile", ""];
          const fs = /Windows NT ([0-9.]+)/i.exec(Qs);
          if (fs && fs[1]) {
            let ss = XT[fs[1]] || "";
            return /arm/i.test(Qs) && (ss = "RT"), [GT, ss]
          }
          return [GT, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ss => ss && ss[3] ? ["iOS", [ss[3], ss[4], ss[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ss => {
          let Qs = "";
          return ss && ss.length >= 3 && (Qs = hf(ss[2]) ? ss[3] : ss[2]), ["watchOS", Qs]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ss => ss && ss[2] ? [QT, [ss[2], ss[3], ss[4] || "0"].join(".")] : [QT, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ss => {
          const Qs = ["Mac OS X", ""];
          return ss && ss[1] && (Qs[1] = [ss[1], ss[2], ss[3] || "0"].join(".")), Qs
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      sw = function(ss) {
        for (let Qs = 0; ST.length > Qs; Qs++) {
          const [fs, Ts] = ST[Qs], ws = fs.exec(ss), Ds = ws && (jf(Ts) ? Ts(ws, ss) : Ts);
          if (Ds) return Ds
        }
        return ["", ""]
      },
      Qw = function(ss) {
        return bT.test(ss) ? yT : gT.test(ss) ? eT : YT.test(ss) ? nT : new RegExp(kT, "i").test(ss) ? kT : new RegExp("(Windows Phone|WPDesktop)", "i").test(ss) ? jT : /iPad/.test(ss) ? wT : /iPod/.test(ss) ? "iPod Touch" : /iPhone/.test(ss) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(ss) ? DT : WT.test(ss) ? lT : /(kobo)\s(ereader|touch)/i.test(ss) ? "Kobo" : new RegExp(CT, "i").test(ss) ? CT : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(ss) || /(kf[a-z]+)( bui|\)).+silk\//i.test(ss) ? "Kindle Fire" : /(Android|ZTE)/i.test(ss) ? new RegExp(sT).test(ss) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(ss) || /pixel[\daxl ]{1,6}/i.test(ss) && !/pixel c/i.test(ss) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(ss) || /lmy47v/i.test(ss) && !/QTAQZ3/i.test(ss) ? QT : TT : new RegExp("(pda|Mobile)", "i").test(ss) ? hT : new RegExp(fT, "i").test(ss) && !new RegExp("Tablet pc", "i").test(ss) ? ZT : ""
      },
      fw = function(ss, Qs) {
        var fs;
        const Ts = Qw(ss);
        return Ts === wT || Ts === TT || "Kobo" === Ts || "Kindle Fire" === Ts || Ts === ZT ? fT : Ts === yT || Ts === nT || Ts === eT || Ts === kT ? "Console" : Ts === DT ? "Wearable" : Ts ? sT : "Android" === (null == Qs ? void 0 : Qs.userAgentDataPlatform) && (null !== (fs = null == Qs ? void 0 : Qs.maxTouchPoints) && void 0 !== fs ? fs : 0) > 0 ? 600 > Math.min(null !== (ws = null == Qs ? void 0 : Qs.screenWidth) && void 0 !== ws ? ws : 0, null !== (Ds = null == Qs ? void 0 : Qs.screenHeight) && void 0 !== Ds ? Ds : 0) / (null !== (Ks = null == Qs ? void 0 : Qs.devicePixelRatio) && void 0 !== Ks ? Ks : 1) ? sT : fT : "Desktop";
        var ws, Ds, Ks
      },
      Tw = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      ww = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Tw],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Tw],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Tw],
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
      Dw = "[Truncated]",
      Kw = "[Unserializable]";

    function lw(ss) {
      let Qs = "";
      for (let fs = 0; ss.length > fs; fs++) {
        const Ts = ss.charCodeAt(fs);
        if (55296 > Ts || Ts > 56319) Qs += 56320 > Ts || Ts > 57343 ? ss[fs] : "\ufffd";
        else {
          const Ts = ss.charCodeAt(fs + 1);
          56320 > Ts || Ts > 57343 ? Qs += "\ufffd" : (Qs += ss[fs] + ss[fs + 1], fs++)
        }
      }
      return Qs
    }

    function Fw(ss, Qs) {
      if (!Qs) return ss;
      let fs = [];
      try {
        fs = Object.keys(Qs)
      } catch (ss) {
        fs = []
      }
      for (const Ts of fs) {
        let fs;
        try {
          fs = Qs[Ts]
        } catch (ss) {
          fs = Kw
        }
        Object.defineProperty(ss, Ts, {
          value: fs,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return ss
    }
    Date, Date;
    const vw = 3e5;
    var Uw = class {
      record(ss) {
        if ("too-large" === ss.kind) return;
        if ("retry-later" !== ss.kind) return void this.reset();
        if (!ss.retryAfterMs) return;
        const Qs = this.isOpen(),
          fs = Date.now(),
          Ts = Math.min(ss.retryAfterMs, vw);
        if (!Qs) return this._installedAt = fs, void(this._until = fs + Ts);
        this._until = Math.max(this._until, Math.min(fs + Ts, this._installedAt + vw))
      }
      remainingMs() {
        const ss = Date.now();
        if (this._installedAt - 5e3 > ss) return this.reset(), 0;
        const Qs = Math.min(vw, Math.max(0, this._until - ss));
        return 0 === Qs && this.reset(), Qs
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
    const Hw = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function aw(ss, Qs) {
      return "string" == typeof(fs = ss) && Hw.test(fs) ? ss : Qs();
      var fs
    }

    function Bw(ss, Qs) {
      const fs = new Error(Qs);
      try {
        Object.defineProperty(fs, "name", {
          value: ss,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (ss) {}
      return fs
    }

    function Ow(ss) {
      return ss ? ss.split("#")[0] : ss
    }

    function Aw(ss) {
      try {
        return ss()
      } catch (ss) {
        return
      }
    }

    function Mw(ss, Qs) {
      const fs = setTimeout(ss, Qs);
      return null != fs && fs.unref && (null == fs || fs.unref()), fs
    }

    function yw(ss, Qs, fs) {
      return ew.apply(this, arguments)
    }

    function ew() {
      return (ew = Wf((function*(ss, Qs, fs) {
        let Ts;
        try {
          return yield Promise.race([ss, new Promise(((ss, ws) => {
            Ts = Mw((() => {
              try {
                null == fs || fs(), ss()
              } catch (ss) {
                ws(ss)
              }
            }), Qs)
          }))])
        } finally {
          clearTimeout(Ts)
        }
      }))).apply(this, arguments)
    }

    function nw(ss) {
      return nw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, nw(ss)
    }

    function Nw(ss, Qs, fs) {
      return (Qs = function(ss) {
        var Qs = function(ss) {
          if ("object" != nw(ss) || !ss) return ss;
          var Qs = ss[Symbol.toPrimitive];
          if (void 0 !== Qs) {
            var fs = Qs.call(ss, "string");
            if ("object" != nw(fs)) return fs;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(ss)
        }(ss);
        return "symbol" == nw(Qs) ? Qs : Qs + ""
      }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function Gw(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function jw(ss) {
      for (var Qs = 1; arguments.length > Qs; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Gw(Object(fs), !0).forEach((function(Qs) {
          Nw(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Gw(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }
    let Cw, kw, hw, Zw;

    function Lw(ss) {
      var Qs;
      const fs = globalThis._posthogChunkIds,
        Ts = globalThis._debugIds;
      if (!fs && !Ts) return;
      const ws = fs ? Object.keys(fs) : [],
        Ds = Ts ? Object.keys(Ts) : [];
      if (Zw && dw(fs, ws, kw) && dw(Ts, Ds, hw)) return Zw;
      kw = fs ? jw({}, fs) : void 0, hw = Ts ? jw({}, Ts) : void 0, Zw = {}, null !== (Qs = Cw) && void 0 !== Qs || (Cw = {});
      const Ks = (Qs, fs) => {
        for (const ws of Qs) {
          const Qs = fs[ws];
          if (!Qs) continue;
          const Ds = null == Cw ? void 0 : Cw[ws];
          if (Ds) {
            Zw[Ds] = Qs;
            continue
          }
          const Ks = ss(ws);
          for (let ss = Ks.length - 1; ss >= 0; ss--) {
            var Ts;
            const fs = null === (Ts = Ks[ss]) || void 0 === Ts ? void 0 : Ts.filename;
            if (fs) {
              Zw[fs] = Qs, Cw[ws] = fs;
              break
            }
          }
        }
      };
      return Ts && Ks(Ds, Ts), fs && Ks(ws, fs), Zw
    }

    function dw(ss, Qs, fs) {
      return ss && fs ? Qs.length === Object.keys(fs).length && Qs.every((Qs => ss[Qs] === fs[Qs])) : ss === fs
    }
    var tw = class {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = ss, this.stackParser = Qs, this.modifiers = fs
      }
      buildFromUnknown(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = Qs && Qs.mechanism || {
            handled: !0,
            type: "generic"
          },
          Ts = this.buildCoercingContext(fs, Qs, 0).apply(ss),
          ws = this.buildParsingContext(Qs),
          Ds = this.parseStacktrace(Ts, ws);
        return {
          $exception_list: this.convertToExceptionList(Ds, fs),
          $exception_level: "error"
        }
      }
      modifyFrames(ss) {
        var Qs = this;
        return Wf((function*() {
          for (const fs of ss) fs.stacktrace && fs.stacktrace.frames && Gf(fs.stacktrace.frames) && (fs.stacktrace.frames = yield Qs.applyModifiers(fs.stacktrace.frames));
          return ss
        }))()
      }
      coerceFallback(ss) {
        var Qs;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Qs = ss.syntheticException) || void 0 === Qs ? void 0 : Qs.stack,
          synthetic: !0
        }
      }
      parseStacktrace(ss, Qs) {
        var fs;
        let Ts, ws;
        if (null != ss.cause && (Ts = this.parseStacktrace(ss.cause, Qs)), "" != ss.stack && null != ss.stack) try {
          ws = this.applyChunkIds(this.stackParser(ss.stack, ss.synthetic ? Qs.skipFirstLines : 0), Qs.chunkIdMap)
        } catch (ss) {}
        return jw(jw({}, ss), {}, {
          cause: Ts,
          stack: ws,
          errors: null === (fs = ss.errors) || void 0 === fs ? void 0 : fs.map((ss => this.parseStacktrace(ss, Qs)))
        })
      }
      applyChunkIds(ss, Qs) {
        return ss.map((ss => (ss.filename && Qs && (ss.chunk_id = Qs[ss.filename]), ss)))
      }
      applyCoercers(ss, Qs) {
        for (const fs of this.coercers)
          if (fs.match(ss)) return fs.coerce(ss, Qs);
        return this.coerceFallback(Qs)
      }
      applyModifiers(ss) {
        var Qs = this;
        return Wf((function*() {
          let fs = ss;
          for (const ss of Qs.modifiers) fs = yield ss(fs);
          return fs
        }))()
      }
      convertToExceptionList(ss, Qs) {
        const fs = [],
          Ts = (ss, ws, Ds) => {
            var Ks;
            const ls = fs.length,
              Fs = void 0 === ws ? jw(jw({
                type: "string" == typeof Qs.type && Qs.type.length > 0 ? Qs.type : "generic"
              }, "boolean" == typeof Qs.handled ? {
                handled: Qs.handled
              } : void 0 === Qs.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Qs.synthetic ? Qs.synthetic : ss.synthetic,
                exception_id: ls
              }) : {
                type: "chained",
                source: Ds,
                synthetic: ss.synthetic,
                exception_id: ls,
                parent_id: ws
              },
              vs = {
                type: ss.type,
                value: ss.value,
                mechanism: Fs
              };
            ss.stack && (vs.stacktrace = {
              type: "raw",
              frames: ss.stack
            }), fs.push(vs), ss.cause && Ts(ss.cause, ls, "cause");
            for (const Qs of null !== (Ks = ss.errors) && void 0 !== Ks ? Ks : []) Ts(Qs, ls, "member")
          };
        return Ts(ss), fs
      }
      buildParsingContext(ss) {
        var Qs;
        return {
          chunkIdMap: Lw(this.stackParser),
          skipFirstLines: null !== (Qs = ss.skipFirstLines) && void 0 !== Qs ? Qs : 1
        }
      }
      getAggregateErrors(ss) {
        try {
          if (mf(ss)) {
            let fs = Object.getPrototypeOf(ss);
            for (let Ts = 0; fs && 100 > Ts; Ts++) {
              var Qs;
              const Ts = null === (Qs = Object.getOwnPropertyDescriptor(fs, "constructor")) || void 0 === Qs ? void 0 : Qs.value;
              if ("function" == typeof Ts && "AggregateError" === Ts.name) {
                const Qs = ss.errors;
                return Gf(Qs) ? Qs : void 0
              }
              fs = Object.getPrototypeOf(fs)
            }
          }
        } catch (ss) {}
      }
      buildCoercingContext(ss, Qs) {
        var fs = this;
        let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ws = 0,
          Ds = 0,
          Ks = !1;
        const ls = new Set,
          Fs = [],
          vs = {},
          Us = function(ss, Qs) {
            let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Us = Hs(Qs, Ts),
              as = Us.apply;
            if (Us.apply = Qs => {
                Fs.push(ss);
                try {
                  return as(Qs)
                } finally {
                  Fs.pop()
                }
              }, Ts > 4 || Ts > 0 && -1 !== Fs.indexOf(ss)) return fs.coerceFallback(Us);
            const Bs = "object" == typeof ss && null !== ss || "function" == typeof ss;
            if (0 === Ts && ws >= 50 || Bs && ls.has(ss)) return;
            Bs && ls.add(ss), 0 === Ts && ws++;
            const Os = fs.getAggregateErrors(ss);
            let As, Ms;
            Ks || (Ks = !!Os);
            try {
              if (As = fs.applyCoercers(ss, Us), !As) throw vs
            } catch (ss) {
              if (ss === vs) return void(0 === Ts && ws--);
              if (!Ks) throw ss;
              As = fs.coerceFallback(Us)
            }
            if (!Os || ws >= 50) return As;
            try {
              Ms = Os.length
            } catch (ss) {
              return As
            }
            if (!Number.isInteger(Ms) || 0 > Ms || Ms > 4294967295) return As;
            const ys = [];
            for (let Ks = 0; 50 > ws && 1e3 > Ds && Ms > Ks; Ks++) {
              let Ts;
              Ds++;
              try {
                Ts = Us.next(Os[Ks])
              } catch (ss) {
                ws++, Ts = fs.coerceFallback(Hs(Qs + 1))
              }
              Ts && ys.push(Ts)
            }
            return jw(jw({}, As), {}, {
              errors: ys
            })
          },
          Hs = function(fs) {
            let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return jw(jw({}, Qs), {}, {
              syntheticException: 0 == fs ? Qs.syntheticException : void 0,
              mechanism: 0 == fs ? ss : {},
              apply(ss) {
                const Qs = Us(ss, fs, Ts + 1);
                if (!Qs) throw vs;
                return Qs
              },
              next: ss => Us(ss, fs + 1)
            })
          },
          as = Hs(Ts);
        return jw(jw({}, as), {}, {
          apply: ss => {
            var Qs;
            return null !== (Qs = Us(ss, Ts)) && void 0 !== Qs ? Qs : this.coerceFallback(as)
          }
        })
      }
    };
    const Jw = /^([a-z][a-z0-9.+-]+):/i,
      rw = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function uw(ss) {
      if (!ss || "<anonymous>" === ss) return !1;
      const Qs = Jw.exec(ss);
      return !Qs || rw.includes(Qs[1].toLowerCase())
    }

    function Iw(ss, Qs, fs, Ts, ws) {
      const Ds = {
        platform: ss,
        filename: Qs,
        function: "<anonymous>" === fs ? "?" : fs,
        in_app: uw(Qs)
      };
      return hf(Ts) || (Ds.lineno = Ts), hf(ws) || (Ds.colno = ws), Ds
    }
    const pw = (ss, Qs) => {
        const fs = -1 !== ss.indexOf("safari-extension"),
          Ts = -1 !== ss.indexOf("safari-web-extension");
        return fs || Ts ? [-1 !== ss.indexOf("@") ? ss.split("@")[0] : "?", fs ? `safari-extension:${Qs}` : `safari-web-extension:${Qs}`] : [ss, Qs]
      },
      xw = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      qw = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      mw = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      iw = (ss, Qs) => {
        const fs = xw.exec(ss);
        if (fs) {
          const [, ss, Ts, ws] = fs;
          return Iw(Qs, ss, "?", +Ts, +ws)
        }
        const Ts = qw.exec(ss);
        if (Ts) {
          if (Ts[2] && 0 === Ts[2].indexOf("eval")) {
            const ss = mw.exec(Ts[2]);
            ss && (Ts[2] = ss[1], Ts[3] = ss[2], Ts[4] = ss[3])
          }
          const [ss, fs] = pw(Ts[1] || "?", Ts[2]);
          return Iw(Qs, fs, ss, Ts[3] ? +Ts[3] : void 0, Ts[4] ? +Ts[4] : void 0)
        }
      },
      Vw = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ew = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      zw = (ss, Qs) => {
        const fs = Vw.exec(ss);
        if (fs) {
          if (fs[3] && fs[3].indexOf(" > eval") > -1) {
            const ss = Ew.exec(fs[3]);
            ss && (fs[1] = fs[1] || "eval", fs[3] = ss[1], fs[4] = ss[2], fs[5] = "")
          }
          let ss = fs[3],
            Ts = fs[1] || "?";
          return [Ts, ss] = pw(Ts, ss), Iw(Qs, ss, Ts, fs[4] ? +fs[4] : void 0, fs[5] ? +fs[5] : void 0)
        }
      },
      Yw = /\(error: (.*)\)/;

    function gw(ss, Qs) {
      return ss.filename === Qs.filename && ss.function === Qs.function && ss.module === Qs.module && ss.lineno === Qs.lineno && ss.colno === Qs.colno
    }

    function bw(ss) {
      for (let Qs = 1; 10 >= Qs; Qs++) {
        const fs = ss.length - 2 * Qs;
        if (0 > fs) break;
        let Ts = !0;
        for (let ws = 0; Qs > ws; ws++)
          if (!gw(ss[fs + ws], ss[fs + Qs + ws])) {
            Ts = !1;
            break
          } if (Ts) {
          for (let Ts = 0; Qs > Ts; Ts++) ss[fs + Ts] = ss[fs + Qs + Ts];
          return ss.length = fs + Qs, {
            start: fs,
            length: Qs
          }
        }
      }
    }

    function Ww(ss, Qs) {
      const fs = Qs.start + Qs.length,
        Ts = Rw(ss, Qs);
      Ts && ss.splice(fs + Ts === ss.length ? fs : Qs.start, Ts)
    }

    function Xw(ss, Qs) {
      let fs = Qs.start;
      for (; fs > 0 && gw(ss[fs - 1], ss[fs - 1 + Qs.length]);) fs--;
      return Qs.start - fs
    }

    function Rw(ss, Qs) {
      const fs = Qs.start + Qs.length;
      let Ts = fs;
      for (; ss.length > Ts && gw(ss[Ts], ss[Ts - Qs.length]);) Ts++;
      return Ts - fs
    }

    function Pw(ss, Qs) {
      const fs = Qs[0];
      let Ts = ss.length - (fs ? Xw(ss, fs) : 0);
      for (const ws of Qs) Ts -= Rw(ss, ws);
      return Ts
    }

    function ow(ss, Qs, fs) {
      for (let Ts = 0; ss.length > Ts; Ts++) {
        const ws = ss[(Qs + Ts) % ss.length],
          Ds = ss[(fs + Ts) % ss.length];
        if (ws !== Ds) return Ds > ws
      }
      return !1
    }
    var Sw = class {
        match(ss) {
          return this.isDOMException(ss) || this.isDOMError(ss)
        }
        coerce(ss, Qs) {
          const fs = Zf(ss.stack);
          return {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: fs ? ss.stack : void 0,
            cause: ss.cause ? Qs.next(ss.cause) : void 0,
            synthetic: !1
          }
        }
        getType(ss) {
          return this.isDOMError(ss) ? "DOMError" : "DOMException"
        }
        getValue(ss) {
          const Qs = ss.name || (this.isDOMError(ss) ? "DOMError" : "DOMException");
          return ss.message ? `${Qs}: ${ss.message}` : Qs
        }
        isDOMException(ss) {
          return qf(ss, "DOMException")
        }
        isDOMError(ss) {
          return qf(ss, "DOMError")
        }
      },
      sD = class {
        match(ss) {
          return mf(ss)
        }
        coerce(ss, Qs) {
          var fs;
          const Ts = this.getStack(ss),
            ws = void 0 === Ts ? null === (fs = Qs.syntheticException) || void 0 === fs ? void 0 : fs.stack : void 0,
            Ds = !!ws;
          return {
            type: this.getType(ss),
            value: this.getMessage(ss, Qs),
            stack: null != Ts ? Ts : ws,
            cause: ss.cause ? Qs.next(ss.cause) : void 0,
            synthetic: Ds
          }
        }
        getType(ss) {
          return ss.name || ss.constructor.name
        }
        getMessage(ss, Qs) {
          const fs = ss.message;
          return String(fs.error && "string" == typeof fs.error.message ? fs.error.message : fs)
        }
        getStack(ss) {
          try {
            const Qs = ss.stacktrace;
            if ("string" == typeof Qs && Qs.length > 0) return Qs;
            const fs = ss.stack;
            return "string" == typeof fs && fs.length > 0 ? fs : void 0
          } catch (ss) {
            return
          }
        }
      },
      QD = class {
        match(ss) {
          return !!qf(ss, "ErrorEvent") && (null != ss.error || this._hasUsableMessage(ss))
        }
        coerce(ss, Qs) {
          var fs;
          if (null != ss.error) return Qs.apply(ss.error);
          const Ts = Qs.apply(ss.message);
          return jw(jw({}, Ts), {}, {
            stack: null !== (fs = this._buildLocationStack(ss)) && void 0 !== fs ? fs : Ts.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(ss) {
          return Zf(ss.message) && ss.message.length > 0
        }
        _buildLocationStack(ss) {
          var Qs, fs;
          const Ts = ss,
            ws = null !== (Qs = Ts.lineno) && void 0 !== Qs ? Qs : 0,
            Ds = null !== (fs = Ts.colno) && void 0 !== fs ? fs : 0;
          if (Zf(Ts.filename) && 0 !== Ts.filename.length && 0 !== ws) return `Error\n    at ${Ts.filename}:${ws}:${Ds}`
        }
      };
    const fD = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var TD = class {
      match(ss) {
        return "string" == typeof ss
      }
      coerce(ss, Qs) {
        var fs;
        const [Ts, ws] = this.getInfos(ss);
        return {
          type: null != Ts ? Ts : "Error",
          value: null != ws ? ws : ss,
          stack: null === (fs = Qs.syntheticException) || void 0 === fs ? void 0 : fs.stack,
          synthetic: !0
        }
      }
      getInfos(ss) {
        let Qs = "Error",
          fs = ss;
        const Ts = ss.match(fD);
        return Ts && (Qs = Ts[1], fs = Ts[2]), [Qs, fs]
      }
    };
    const wD = ["fatal", "error", "warning", "log", "info", "debug"];

    function DD(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const fs = Object.keys(ss);
      if (fs.sort(), !fs.length) return "[object has no keys]";
      for (let Ts = fs.length; Ts > 0; Ts--) {
        const ss = fs.slice(0, Ts).join(", ");
        if (Qs >= ss.length) return Ts === fs.length ? ss : ss.length > Qs ? `${ss.slice(0,Qs)}...` : ss
      }
      return ""
    }
    var KD = class {
        match(ss) {
          return "object" == typeof ss && null !== ss
        }
        coerce(ss, Qs) {
          var fs, Ts;
          const ws = this.getErrorPropertyFromObject(ss);
          return ws ? Qs.apply(ws) : {
            type: this.getType(ss),
            value: this.getValue(ss),
            stack: null !== (fs = this.getStack(ss)) && void 0 !== fs ? fs : null === (Ts = Qs.syntheticException) || void 0 === Ts ? void 0 : Ts.stack,
            level: this.isSeverityLevel(ss.level) ? ss.level : "error",
            synthetic: !0
          }
        }
        getType(ss) {
          if (Vf(ss)) return ss.constructor.name;
          const Qs = "name" in ss ? ss.name : void 0;
          return Zf(Qs) && !Lf(Qs) ? Qs : "Error"
        }
        getValue(ss) {
          if ("name" in ss && "string" == typeof ss.name) {
            let Qs = `'${ss.name}' captured as exception`;
            return "message" in ss && "string" == typeof ss.message && (Qs += ` with message: '${ss.message}'`), Qs
          }
          if ("message" in ss && "string" == typeof ss.message) return ss.message;
          const Qs = this.getObjectClassName(ss);
          return `${Qs&&"Object"!==Qs?`'${Qs}'`:"Object"} captured as exception with keys: ${DD(ss)}`
        }
        isSeverityLevel(ss) {
          return Zf(ss) && !Lf(ss) && wD.indexOf(ss) >= 0
        }
        getStack(ss) {
          try {
            return Zf(ss.stacktrace) && ss.stacktrace.length > 0 ? ss.stacktrace : Zf(ss.stack) && ss.stack.length > 0 ? ss.stack : void 0
          } catch (ss) {
            return
          }
        }
        getErrorPropertyFromObject(ss) {
          for (const Qs in ss)
            if ({}.hasOwnProperty.call(ss, Qs)) {
              const fs = ss[Qs];
              if (mf(fs)) return fs
            }
        }
        getObjectClassName(ss) {
          try {
            const Qs = Object.getPrototypeOf(ss);
            return Qs ? Qs.constructor.name : void 0
          } catch (ss) {
            return
          }
        }
      },
      lD = class {
        match(ss) {
          return Vf(ss)
        }
        coerce(ss, Qs) {
          var fs;
          const Ts = ss.constructor.name;
          return {
            type: Ts,
            value: `${Ts} captured as exception with keys: ${DD(ss)}`,
            stack: null === (fs = Qs.syntheticException) || void 0 === fs ? void 0 : fs.stack,
            synthetic: !0
          }
        }
      },
      FD = class {
        match(ss) {
          return xf(ss)
        }
        coerce(ss, Qs) {
          var fs;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(ss)}`,
            stack: null === (fs = Qs.syntheticException) || void 0 === fs ? void 0 : fs.stack,
            synthetic: !0
          }
        }
      },
      vD = class {
        match(ss) {
          return qf(ss, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ss)
        }
        isCustomEventWrappingRejection(ss) {
          if (!Vf(ss)) return !1;
          try {
            const Qs = ss.detail;
            return null != Qs && "object" == typeof Qs && "reason" in Qs
          } catch (ss) {
            return !1
          }
        }
        coerce(ss, Qs) {
          var fs;
          const Ts = this.getUnhandledRejectionReason(ss);
          return xf(Ts) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Ts)}`,
            stack: null === (fs = Qs.syntheticException) || void 0 === fs ? void 0 : fs.stack,
            synthetic: !0
          } : Qs.apply(Ts)
        }
        getUnhandledRejectionReason(ss) {
          try {
            if ("reason" in ss) return ss.reason;
            if ("detail" in ss && null != ss.detail && "object" == typeof ss.detail && "reason" in ss.detail) return ss.detail.reason
          } catch (ss) {}
          return ss
        }
      };
    const UD = "$message",
      HD = "$timestamp",
      aD = new Set([UD, HD]),
      BD = {
        enabled: !0,
        max_bytes: 32768
      };

    function OD(ss) {
      var Qs;
      return ss ? {
        enabled: null !== (Qs = ss.enabled) && void 0 !== Qs ? Qs : BD.enabled,
        max_bytes: MD(ss.max_bytes, BD.max_bytes)
      } : jw({}, BD)
    }
    var AD = class {
      constructor(ss) {
        this._entries = [], this._totalBytes = 0, this._config = OD(ss)
      }
      setConfig(ss) {
        this._config = OD(ss), this._trimToMaxBytes()
      }
      add(ss) {
        const Qs = function(ss) {
          let Qs;
          try {
            Qs = yf(ss)
          } catch (ss) {
            return
          }
          try {
            const ss = JSON.parse(Qs);
            if (!Cf(ss)) return;
            const fs = ss,
              Ts = fs[UD],
              ws = fs[HD];
            if (!Zf(Ts) || 0 === Ts.trim().length) return;
            if (!Zf(ws) && !Jf(ws)) return;
            return {
              step: fs,
              json: Qs
            }
          } catch (ss) {
            return
          }
        }(ss);
        if (!Qs) return;
        const fs = function(ss) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ss).length;
          const Qs = encodeURIComponent(ss);
          let fs = 0;
          for (let Ts = 0; Qs.length > Ts; Ts++) "%" === Qs[Ts] ? (fs += 1, Ts += 2) : fs += 1;
          return fs
        }(Qs.json);
        fs > this._config.max_bytes || (this._entries.push({
          step: Qs.step,
          bytes: fs
        }), this._totalBytes += fs, this._trimToMaxBytes())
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

    function MD(ss, Qs) {
      if (!Jf(ss) || 1 / 0 === ss || -1 / 0 === ss) return Qs;
      const fs = Math.floor(ss);
      return 0 > fs ? Qs : fs
    }
    const yD = ss => {
      if ("string" != typeof ss) return ss;
      try {
        return JSON.parse(ss)
      } catch (ws) {
        return ss
      }
    };

    function eD(ss) {
      return "string" == typeof ss || ss
    }

    function nD(ss) {
      return "string" == typeof ss ? ss : void 0
    }
    const ND = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      cD = "NativeGzipValidationError",
      GD = ss => ss.length >= 2 && 31 === ss[0] && 139 === ss[1],
      jD = (ss, Qs) => ss === Hf.GZipJS || Qs === Hf.GZipJS || "gzip" === Qs,
      CD = ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : "");
    let kD;
    const hD = ss => {
        throw Bw(cD, `Native gzip produced invalid output: ${ss}`)
      },
      ZD = (LD = Wf((function*(ss, Qs) {
        18 > ss.size && hD("too-short");
        const fs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
        GD(fs) && 8 === fs[2] || hD("invalid-header");
        const Ts = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
        Ts.getUint32(0, !0) !== (ss => {
          const Qs = (() => {
            if (kD) return kD;
            kD = [];
            for (let ss = 0; 256 > ss; ss++) {
              let Qs = ss;
              for (let ss = 0; 8 > ss; ss++) Qs = 1 & Qs ? 3988292384 ^ Qs >>> 1 : Qs >>> 1;
              kD[ss] = Qs >>> 0
            }
            return kD
          })();
          let fs = 4294967295;
          for (let Ts = 0; ss.length > Ts; Ts++) fs = Qs[255 & (fs ^ ss[Ts])] ^ fs >>> 8;
          return (4294967295 ^ fs) >>> 0
        })(Qs) && hD("invalid-crc");
        const ws = Qs.length >>> 0;
        Ts.getUint32(4, !0) !== ws && hD("invalid-size")
      })), function(ss, Qs) {
        return LD.apply(this, arguments)
      });
    var LD;

    function dD() {
      return dD = Wf((function*(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Qs = (new TextEncoder).encode(ss),
            fs = new globalThis.CompressionStream("gzip"),
            ws = fs.writable.getWriter(),
            Ds = ws.write(Qs).then((() => ws.close())).catch((Ts = Wf((function*(ss) {
              try {
                yield ws.abort(ss)
              } catch (ss) {}
              throw ss
            })), function(ss) {
              return Ts.apply(this, arguments)
            })),
            Ks = new Response(fs.readable).blob(),
            [ls] = yield Promise.all([Ks, Ds]);
          return yield ZD(ls, Qs), ls
        } catch (ss) {
          if (null == fs ? void 0 : fs.rethrow) throw ss;
          return Qs && console.error("Failed to gzip compress data", ss), null
        }
        var Ts
      })), dD.apply(this, arguments)
    }

    function tD(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if ({}.hasOwnProperty.call(ss, Ts)) {
            if (Qs.includes(Ts)) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ds.length > Ts; Ts++) Qs.includes(fs = Ds[Ts]) || {}.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    const JD = "[redacted]",
      rD = /^[A-Za-z0-9+/\n\r]+=*$/,
      uD = /^[A-Za-z0-9_-]+={0,2}$/,
      ID = /[-_]/,
      pD = /^data:[^,\s]*;base64,/i,
      xD = /^[A-Za-z0-9+/_-]+={0,2}$/,
      qD = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      mD = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      iD = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      VD = /[\s<>"]/,
      ED = new RegExp(iD.source, "i"),
      zD = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      YD = new RegExp(`^${zD.source}`, "i"),
      gD = new RegExp(zD.source, "gi"),
      bD = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      WD = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      XD = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      RD = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      PD = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      oD = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      SD = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      sK = /\b\d(?:[ ./-]?\d){12,}\b/g,
      QK = /\d+/g,
      fK = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      TK = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function wK(ss) {
      return function(ss) {
        return mD.test(ss)
      }(ss) || bD.test(ss) || WD.test(ss)
    }

    function DK(ss) {
      return ss.split("&", 129).length > 128
    }

    function KK(ss, Qs, fs) {
      return wK(ss) || Qs.includes(";") && function(ss) {
        return ss.split(";").some((ss => wK(ss.split("=", 1)[0])))
      }(Qs) ? JD : ED.test(Qs) ? fs ? aK(Qs, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : JD : Qs
    }

    function lK(ss, Qs) {
      const fs = new URLSearchParams;
      let Ts = !1,
        ws = !1;
      for (const [Ds, Ks] of new URLSearchParams(ss)) {
        const ss = BK(Ds),
          ls = BK(Ks);
        Ts || (Ts = ss !== Ds || ls !== Ks);
        const Fs = KK(ss, ls, Qs);
        Ts || (Ts = Fs !== ls), ws = wK(ss) || Fs !== ls, fs.append(ss, Fs)
      }
      return {
        changed: Ts,
        lastFieldSensitive: ws,
        serialized: fs.toString()
      }
    }

    function FK(ss, Qs) {
      if (!ss.includes("=")) return {
        value: vK(ss, Qs),
        lastFieldSensitive: !1
      };
      const fs = lK(ss, Qs);
      return {
        value: fs.changed ? fs.serialized : ss,
        lastFieldSensitive: fs.lastFieldSensitive
      }
    }

    function vK(ss, Qs) {
      return Qs ? aK(ss, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ED.test(ss) ? JD : ss
    }

    function UK(ss, Qs, fs) {
      return "#" === ss ? !Qs.fragment && (Qs.fragment = !0) : "?" === ss && (Qs.fragment ? "=" !== fs && !Qs.fragmentQuery && (Qs.fragmentQuery = !0) : !Qs.query && (Qs.query = !0))
    }

    function HK(ss, Qs) {
      var fs;
      if (ss.length > 8192 && YD.test(ss)) return JD;
      const {
        address: Ts,
        suffix: ws
      } = Qs.stripPunctuation ? function(ss) {
        let Qs = ss.length;
        for (; Qs > 0 && ".,;:!?)]}'".includes(ss[Qs - 1]);) Qs--;
        return {
          address: ss.slice(0, Qs),
          suffix: ss.slice(Qs)
        }
      }(ss) : {
        address: ss,
        suffix: ""
      };
      let Ds;
      try {
        Ds = new URL(Ts)
      } catch (ss) {
        return JD + ws
      }
      const Ks = Ds.search.slice(1),
        ls = "" !== Ds.hash,
        Fs = function(ss) {
          const Qs = ss.slice(1),
            fs = Qs.indexOf("?");
          return 0 > fs ? {
            head: Qs,
            tail: null
          } : {
            head: Qs.slice(0, fs),
            tail: Qs.slice(fs + 1)
          }
        }(Ds.hash);
      if (DK(Ks) || DK(Fs.head) || DK(null !== (fs = Fs.tail) && void 0 !== fs ? fs : "")) return JD + ws;
      let vs = !1;
      (Ds.username || Ds.password) && (Ds.username = JD, Ds.password = "", vs = !0);
      const Us = lK(Ks, Qs.allowNestedUrls);
      Us.changed && (Ds.search = Us.serialized, vs = !0);
      const Hs = FK(Fs.head, Qs.allowNestedUrls),
        as = null === Fs.tail ? null : (Bs = Fs.tail, Hs.lastFieldSensitive ? {
          value: "" === Bs ? "" : JD,
          lastFieldSensitive: !0
        } : FK(Bs, Qs.allowNestedUrls));
      var Bs;
      const Os = null === as ? Hs.value : `${Hs.value}?${as.value}`;
      Os !== Ds.hash.slice(1) && (Ds.hash = Os, vs = !0);
      const As = ls ? null != as ? as : Hs : Us;
      return (vs ? BK(Ds.toString()) : Ts) + (As.lastFieldSensitive ? "" : ws)
    }

    function aK(ss, Qs) {
      return ss.replace(iD, (fs => function(ss, Qs) {
        const fs = function(ss) {
          if (!ss.includes("://")) return [];
          const Qs = [...ss.matchAll(gD)].map((ss => ss.index)),
            fs = [],
            Ts = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let ws = 0,
            Ds = !1,
            Ks = "";
          for (let ls = 0; ss.length > ls && Qs.length > ws; ls++) {
            Qs[ws] === ls && (ls > 0 && "=" !== Ks && fs.push(ls), ws++);
            const Fs = ss[ls];
            UK(Fs, Ts, Ks) ? (Ks = Fs, Ds = !0) : Ds && "=&".includes(Fs) && (Ks = Fs)
          }
          return fs
        }(ss);
        if (0 === fs.length) return HK(ss, Qs);
        let Ts = "",
          ws = 0;
        for (const Ds of fs) Ts += HK(ss.slice(ws, Ds), jw(jw({}, Qs), {}, {
          stripPunctuation: !1
        })), ws = Ds;
        return Ts + HK(ss.slice(ws), Qs)
      }(fs, jw(jw({}, Qs), {}, {
        stripPunctuation: Qs.stripPunctuation && fs.length !== ss.length
      }))))
    }

    function BK(ss) {
      return ss.replace(qD, JD)
    }

    function OK(ss) {
      let Qs = 0,
        fs = !1;
      for (let Ts = ss.length - 1; Ts >= 0; Ts--) {
        let ws = ss.charCodeAt(Ts) - 48;
        if (0 > ws || ws > 9) return !1;
        fs && (ws *= 2, ws > 9 && (ws -= 9)), Qs += ws, fs = !fs
      }
      return Qs % 10 == 0
    }

    function AK(ss) {
      const Qs = [];
      for (let Ds = QK.exec(ss); null !== Ds; Ds = QK.exec(ss)) Qs.push({
        digits: Ds[0],
        start: Ds.index,
        end: Ds.index + Ds[0].length
      });
      let fs = "",
        Ts = 0,
        ws = 0;
      for (; Qs.length > ws;) {
        let Ds = "",
          Ks = -1;
        for (let ss = ws; Qs.length > ss && (Ds += Qs[ss].digits, 19 >= Ds.length); ss++) Ds.length >= 13 && OK(Ds) && (Ks = ss);
        0 > Ks ? ws++ : (fs += ss.slice(Ts, Qs[ws].start) + JD, Ts = Qs[Ks].end, ws = Ks + 1)
      }
      return fs + ss.slice(Ts)
    }
    const MK = {}.propertyIsEnumerable;

    function yK(ss, Qs) {
      try {
        return NK(ss, Qs, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (ss) {
        return []
      }
    }

    function eK(ss, Qs, fs, Ts) {
      if (0 >= fs.remainingNodes) return {
        stringValue: Dw
      };
      if (fs.remainingNodes--, uf(ss)) return {
        boolValue: ss
      };
      if ("bigint" == typeof ss) return function(ss, Qs) {
        const fs = ss.toString(),
          Ts = BigInt("9223372036854775808");
        return ss >= Ts || -Ts > ss ? (null == Qs || Qs.debug(`Attribute ${fs} is outside the int64 range; encoding it as a string`), {
          stringValue: fs
        }) : {
          intValue: fs
        }
      }(ss, Qs);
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
          const fs = BigInt(ss).toString();
          return ss >= 0x8000000000000000 || -0x8000000000000000 > ss ? (null == Qs || Qs.debug(`Attribute ${fs} is outside the int64 range; encoding it as a string`), {
            stringValue: fs
          }) : {
            intValue: fs
          }
        }
        return {
          doubleValue: ss
        }
      }
      if ("string" == typeof ss) return {
        stringValue: lw(ss)
      };
      if ("function" == typeof ss) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof ss) return {
        stringValue: String(ss)
      };
      if ("object" == typeof ss && null !== ss) {
        if (fs.ancestors.has(ss)) return {
          stringValue: "[Circular]"
        };
        if (Ts >= 20) return {
          stringValue: Dw
        };
        if (ss instanceof Date) {
          const Qs = ss.getTime(),
            fs = Number.isFinite(Qs) ? ss.toISOString() : String(ss);
          return {
            stringValue: "string" == typeof fs ? lw(fs) : String(fs)
          }
        }
        fs.ancestors.add(ss);
        try {
          try {
            const ws = ss.toJSON;
            if ("function" == typeof ws) return eK(ws.call(ss), Qs, fs, Ts + 1)
          } catch (ss) {}
          return Gf(ss) ? {
            arrayValue: {
              values: nK(ss, Qs, fs, Ts + 1)
            }
          } : {
            kvlistValue: {
              values: NK(ss, Qs, fs, Ts + 1)
            }
          }
        } finally {
          fs.ancestors.delete(ss)
        }
      }
      return {
        stringValue: lw(String(ss))
      }
    }

    function nK(ss, Qs, fs, Ts) {
      const ws = [],
        Ds = Math.min(ss.length, 1e3);
      let Ks = 0;
      for (; Ds > Ks && fs.remainingNodes > 0; Ks++) try {
        const Ds = Ks in ss ? ss[Ks] : void 0;
        if (tf(Ds)) continue;
        ws.push(eK(Ds, Qs, fs, Ts))
      } catch (ss) {
        ws.push({
          stringValue: Kw
        })
      }
      return ss.length > Ks && ws.push({
        stringValue: Dw
      }), ws
    }

    function NK(ss, Qs, fs, Ts) {
      const ws = [];
      for (const Ds in ss)
        if (MK.call(ss, Ds)) {
          if (!Ds) {
            null == Qs || Qs.debug("Dropping an attribute with an empty key");
            continue
          }
          if (ws.length >= 1e3 || 0 >= fs.remainingNodes) {
            null == Qs || Qs.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Ks = ss[Ds];
            if (df(Ks) || hf(Ks)) continue;
            ws.push({
              key: lw(Ds),
              value: eK(Ks, Qs, fs, Ts)
            })
          } catch (ss) {
            ws.push({
              key: lw(Ds),
              value: {
                stringValue: Kw
              }
            })
          }
        } return ws
    }

    function cK(ss, Qs, fs) {
      return jw(jw(jw(jw({}, Fw({}, ss.resourceAttributes)), {}, {
        "service.name": ss.serviceName || "unknown_service"
      }, ss.environment && {
        "deployment.environment": ss.environment
      }), ss.serviceVersion && {
        "service.version": ss.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Qs,
        "telemetry.sdk.version": fs
      })
    }
    const GK = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function jK(ss, Qs) {
      const fs = Fw({}, ss),
        Ts = {};
      for (const ws of GK)({}).hasOwnProperty.call(fs, ws) && (Ts[ws] = fs[ws], delete fs[ws]);
      return [...yK(fs, Qs), ...yK(Ts, Qs)]
    }
    const CK = {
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
      kK = {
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
      hK = kK.info;

    function ZK(ss) {
      try {
        return lw(String(ss))
      } catch (ss) {
        return Kw
      }
    }

    function LK(ss, Qs, fs, Ts) {
      const ws = ss.level || "info",
        {
          text: Ds,
          number: Ks
        } = kK[ws] || hK,
        ls = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(ss) + "000000"
        }(Jf(Ts) ? Ts : void 0),
        Fs = {};
      Qs.distinctId && (Fs.posthogDistinctId = Qs.distinctId), Qs.sessionId && (Fs.sessionId = Qs.sessionId), Qs.windowId && (Fs["window.id"] = Qs.windowId), tf(Qs.sessionStartTimestamp) || (Fs.sessionStartTimestamp = String(Qs.sessionStartTimestamp)), tf(Qs.lastActivityTimestamp) || (Fs.lastActivityTimestamp = String(Qs.lastActivityTimestamp)), Qs.currentUrl && (Fs["url.full"] = Qs.currentUrl), Qs.screenName && (Fs["screen.name"] = Qs.screenName), Qs.appState && (Fs["app.state"] = Qs.appState), Qs.activeFeatureFlags && Qs.activeFeatureFlags.length > 0 && (Fs.feature_flags = Qs.activeFeatureFlags);
      const vs = jw({}, Fs),
        Us = ss.attributes;
      if (Us) {
        let ss = [];
        try {
          ss = Object.keys(Us)
        } catch (Qs) {
          ss = []
        }
        for (const fs of ss) {
          let ss;
          try {
            ss = Us[fs]
          } catch (Qs) {
            ss = Kw
          }
          Object.defineProperty(vs, fs, {
            value: ss,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Hs = {
        timeUnixNano: ls,
        observedTimeUnixNano: ls,
        severityNumber: Ks,
        severityText: Ds,
        body: {
          stringValue: ZK(ss.body)
        },
        attributes: yK(vs, fs)
      };
      return ss.trace_id && (Hs.traceId = ss.trace_id), ss.span_id && (Hs.spanId = ss.span_id), hf(ss.trace_flags) || (Hs.flags = ss.trace_flags), Hs
    }

    function dK(ss, Qs, fs) {
      return cK(ss, Qs, fs)
    }

    function tK(ss, Qs, fs, Ts) {
      return {
        resourceLogs: [{
          resource: {
            attributes: jK(Qs)
          },
          scopeLogs: [{
            scope: {
              name: fs,
              version: Ts
            },
            logRecords: ss
          }]
        }]
      }
    }
    var JK = class {
      constructor(ss) {
        this._onFire = ss, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(ss) {
        this.clear(), this._firesAt = Date.now() + ss, this._timer = Mw((() => {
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

    function rK() {
      return .75 + .5 * Math.random()
    }

    function uK(ss, Qs, fs, Ts) {
      const ws = Math.min(Math.max(0, Qs - 1), 6),
        Ds = ss * Math.pow(2, ws);
      return Math.round((void 0 === Ts ? Ds : Math.min(Ds, Math.max(Ts, ss))) * fs)
    }
    var IK = class {
      constructor(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Ks = arguments.length > 6 ? arguments[6] : void 0;
        var ls;
        this._instance = ss, this._config = Qs, this._logger = fs, this._getContext = Ts, this._onReady = ws, this._waitForStoragePersist = Ds, this._scopeName = Ks, this._flushTimer = new JK((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Uw, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Qs.maxBufferSize, this._maxQueueSize = Math.max(null !== (ls = Qs.maxQueueSize) && void 0 !== ls ? ls : Qs.maxBufferSize, Qs.maxBufferSize), this._flushIntervalMs = Qs.flushIntervalMs, this._maxBatchRecordsPerPost = Qs.maxBatchRecordsPerPost, this._rateCapWindowMs = Qs.rateCapWindowMs, this._maxLogsPerInterval = Qs.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Uf.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(ss, Qs) {
        var fs;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == ss ? void 0 : ss.body)) return;
        const Ts = this._runBeforeSend(ss);
        if (null === Ts) return;
        if (!Ts.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const ws = {
          record: LK(Ts, null !== (fs = null == Qs ? void 0 : Qs.context) && void 0 !== fs ? fs : this._getContext(), this._logger, null == Qs ? void 0 : Qs.occurredAtMs)
        };
        this._onReady((() => this._enqueue(ws)))
      }
      _runBeforeSend(ss) {
        const Qs = this._config.beforeSend;
        if (!Qs) return ss;
        const fs = Gf(Qs) ? Qs : [Qs];
        let Ts = ss;
        for (const ws of fs) try {
          const ss = ws(Ts);
          if (!ss) return this._logger.info("Log was rejected in beforeSend function"), null;
          Ts = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for log:", ss), null
        }
        return Ts
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const ss = Date.now(),
          Qs = ss - this._intervalWindowStart;
        return this._rateCapWindowMs > Qs && Qs >= 0 || (this._intervalWindowStart = ss, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var ss = this;
        return Wf((function*() {
          if (!ss._instance.isDisabled) return ss._flushPromise || (ss._flushPromise = ss._flushInner().finally((() => {
            ss._flushPromise = null
          }))), ss._flushPromise
        }))()
      }
      _flushInner() {
        var ss = this;
        return Wf((function*() {
          var Qs;
          ss._flushTimer.clear();
          let fs = null !== (Qs = ss._instance.getPersistedProperty(Uf.LogsQueue)) && void 0 !== Qs ? Qs : [];
          if (0 === fs.length) return;
          const Ts = fs.length;
          let ws = 0;
          for (; fs.length > 0 && Ts > ws;) {
            var Ds, Ks;
            const Qs = ss._queueGeneration;
            ss._evictedSinceAdvance = 0;
            const Ts = Math.min(fs.length, ss._maxBatchRecordsPerPost),
              ls = fs.slice(0, Ts),
              Fs = tK(ls.map((ss => ss.record)), ss._buildResourceAttributes(), null !== (Ds = ss._scopeName) && void 0 !== Ds ? Ds : ss._instance.getLibraryId(), ss._instance.getLibraryVersion()),
              vs = yield ss._instance._sendLogsBatch(Fs);
            if (ss._queueGeneration !== Qs) return;
            if ("too-large" === vs.kind && ls.length > 1) ss._maxBatchRecordsPerPost = Math.max(1, Math.floor(ls.length / 2)), ss._logger.warn(`Logs batch of size ${ls.length} was too large for the ingestion endpoint, reducing batch size to ${ss._maxBatchRecordsPerPost}`);
            else {
              if (ss._retryAfter.record(vs), ss._flushTimer.pending && ss._flushTimer.arm(Math.max(ss._flushIntervalMs, ss._retryAfter.remainingMs())), "retry-later" === vs.kind) throw vs.error;
              if ("too-large" === vs.kind ? ss._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === vs.kind && ss._config.maxBatchRecordsPerPost > ss._maxBatchRecordsPerPost && (ss._maxBatchRecordsPerPost = Math.min(ss._config.maxBatchRecordsPerPost, ss._maxBatchRecordsPerPost + 1)), yield ss._persistQueueAdvance(ls.length), fs = null !== (Ks = ss._instance.getPersistedProperty(Uf.LogsQueue)) && void 0 !== Ks ? Ks : [], ws += ls.length, "fatal" === vs.kind) throw vs.error
            }
          }
        }))()
      }
      _persistQueueAdvance(ss) {
        var Qs = this;
        return Wf((function*() {
          var fs;
          const Ts = Math.max(0, ss - Qs._evictedSinceAdvance),
            ws = null !== (fs = Qs._instance.getPersistedProperty(Uf.LogsQueue)) && void 0 !== fs ? fs : [];
          Qs._instance.setPersistedProperty(Uf.LogsQueue, ws.slice(Ts)), yield Qs._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return dK(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(ss) {
        var Qs;
        if (this._instance.optedOut) return;
        const fs = null !== (Qs = this._instance.getPersistedProperty(Uf.LogsQueue)) && void 0 !== Qs ? Qs : [];
        this._maxQueueSize > fs.length || (fs.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), fs.push(ss), this._instance.setPersistedProperty(Uf.LogsQueue, fs), this._maxBufferSize > fs.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(uK(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const ss = this._instance.getPersistedProperty(Uf.LogsQueue);
        return !!ss && ss.length > 0
      }
      shutdown(ss) {
        var Qs = this;
        return Wf((function*() {
          Qs._flushTimer.clear();
          const fs = Qs.flush().catch((() => {}));
          void 0 !== ss ? yield yw(fs, ss): yield fs
        }))()
      }
      flushWithTimeout(ss) {
        var Qs = this;
        return Wf((function*() {
          const fs = Qs.flush();
          yield yw(fs, ss, (() => {
            fs.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (ss => {
          this._consecutiveFlushFailures++, this._flushJitter = rK(), this._logger.error("PostHog logs flush failed:", ss)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const pK = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function xK(ss) {
      return String(ss) + "000000"
    }

    function qK(ss, Qs, fs, Ts) {
      let ws = "";
      return Ts && (ws = Object.keys(Ts).sort().map((ss => `${JSON.stringify(ss)}:${JSON.stringify(Ts[ss])}`)).join(",")), `${ss}\0${Qs}\0${null!=fs?fs:""}\0${ws}`
    }
    var mK = class {
      constructor(ss, Qs, fs) {
        this._instance = ss, this._config = Qs, this._logger = fs, this._series = new Map, this._flushTimer = new JK((() => this.flush().catch((ss => {
          this._logger.error("Metrics flush failed:", ss)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Uw, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: ss,
          type: "count",
          value: Qs,
          unit: null == fs ? void 0 : fs.unit,
          attributes: null == fs ? void 0 : fs.attributes
        })
      }
      gauge(ss, Qs, fs) {
        this._capture({
          name: ss,
          type: "gauge",
          value: Qs,
          unit: null == fs ? void 0 : fs.unit,
          attributes: null == fs ? void 0 : fs.attributes
        })
      }
      histogram(ss, Qs, fs) {
        this._capture({
          name: ss,
          type: "histogram",
          value: Qs,
          unit: null == fs ? void 0 : fs.unit,
          attributes: null == fs ? void 0 : fs.attributes
        })
      }
      flush() {
        var ss = this;
        const Qs = this._flushPromise,
          fs = function() {
            var fs = Wf((function*() {
              Qs && (yield Qs.catch((() => {}))), yield ss._doFlush()
            }));
            return function() {
              return fs.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === fs && (this._flushPromise = null)
          }));
        return this._flushPromise = fs, fs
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
        const Qs = this._runBeforeSend(ss);
        if (null === Qs) return;
        if (!Qs.name || "string" != typeof Qs.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Qs.value || !Number.isFinite(Qs.value)) return void this._logger.warn(`Dropping metric '${Qs.name}': value must be a finite number`);
        if ("count" === Qs.type && 0 > Qs.value) return void this._logger.warn(`Dropping count '${Qs.name}': counters are monotonic, value must be >= 0`);
        let fs, Ts;
        try {
          fs = Qs.attributes ? jw({}, Qs.attributes) : void 0, Ts = qK(Qs.type, Qs.name, Qs.unit, fs)
        } catch (ss) {
          return void this._logger.warn(`Dropping metric '${Qs.name}': attributes could not be serialized`, ss)
        }
        let ws = this._series.get(Ts);
        if (!ws) {
          if (!this._admitNewSeries()) return;
          ws = {
            name: Qs.name,
            type: Qs.type,
            unit: Qs.unit,
            attributes: fs,
            windowStartMs: Date.now()
          }, this._series.set(Ts, ws)
        }
        const Ds = this._typeByName.get(Qs.name);
        void 0 === Ds ? this._typeByName.set(Qs.name, Qs.type) : Ds === Qs.type || this._typeCollisionWarned.has(Qs.name) || (this._typeCollisionWarned.add(Qs.name), this._logger.warn(`Metric name '${Qs.name}' is already used as a ${Ds}; recording it as a ${Qs.type} too will blend both series in charts. Use a distinct name.`)), this._fold(ws, Qs.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(ss, Qs) {
        switch (ss.type) {
          case "count":
            var fs;
            ss.total = (null !== (fs = ss.total) && void 0 !== fs ? fs : 0) + Qs;
            break;
          case "gauge":
            ss.last = Qs;
            break;
          case "histogram": {
            ss.hist || (ss.hist = {
              count: 0,
              sum: 0,
              min: Qs,
              max: Qs,
              bucketCounts: new Array(pK.length + 1).fill(0)
            });
            const fs = ss.hist;
            fs.count += 1, fs.sum += Qs, fs.min = Math.min(fs.min, Qs), fs.max = Math.max(fs.max, Qs), fs.bucketCounts[function(ss, Qs) {
              for (let fs = 0; Qs.length > fs; fs++)
                if (Qs[fs] >= ss) return fs;
              return Qs.length
            }(Qs, pK)] += 1;
            break
          }
        }
      }
      _runBeforeSend(ss) {
        const Qs = this._config.beforeSend;
        if (!Qs) return ss;
        const fs = Gf(Qs) ? Qs : [Qs];
        let Ts = ss;
        for (const ws of fs) try {
          const ss = ws(Ts);
          if (!ss) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Ts = ss
        } catch (ss) {
          return this._logger.error("Error in beforeSend function for metric:", ss), null
        }
        return Ts
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(uK(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var ss = this;
        return Wf((function*() {
          if (ss._flushTimer.clear(), 0 === ss._series.size) return;
          const Qs = ss._series;
          ss._series = new Map, ss._seriesCapWarned = !1, ss._typeByName = new Map, ss._typeCollisionWarned = new Set;
          const fs = ss._generation,
            Ts = yield ss._instance._sendMetricsBatch(ss._buildPayload(Qs));
          if (fs === ss._generation) switch (ss._retryAfter.record(Ts), "retry-later" === Ts.kind ? (ss._consecutiveFlushFailures++, ss._flushJitter = rK()) : (ss._consecutiveFlushFailures = 0, ss._flushJitter = 1), ss._flushTimer.pending && ss._flushTimer.arm(ss._nextFlushDelay()), Ts.kind) {
            case "ok":
              return;
            case "retry-later":
              return ss._mergeWindowBack(Qs), void ss._flushTimer.armNoEarlierThan(ss._nextFlushDelay());
            case "too-large":
              return void ss._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void ss._logger.error("Failed to send metrics batch:", Ts.error)
          }
        }))()
      }
      _buildPayload(ss) {
        return Qs = this._buildMetrics(ss), fs = function(ss, Qs, fs) {
          return cK(ss, Qs, fs)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Ts = this._instance.getLibraryId(), ws = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: jK(fs)
            },
            scopeMetrics: [{
              scope: {
                name: Ts,
                version: ws
              },
              metrics: Qs
            }]
          }]
        };
        var Qs, fs, Ts, ws
      }
      _buildMetrics(ss) {
        const Qs = xK(Date.now()),
          fs = new Map;
        for (const Ks of ss.values()) {
          var Ts;
          const ss = qK(Ks.type, Ks.name, Ks.unit, void 0);
          let ls = fs.get(ss);
          ls || (ls = jw({
            name: Ks.name
          }, Ks.unit && {
            unit: Ks.unit
          }), "count" === Ks.type ? ls.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Ks.type ? ls.gauge = {
            dataPoints: []
          } : ls.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, fs.set(ss, ls));
          const Fs = yK(null !== (Ts = Ks.attributes) && void 0 !== Ts ? Ts : {}, this._logger),
            vs = xK(Ks.windowStartMs);
          if ("count" === Ks.type) {
            var ws;
            const ss = {
              attributes: Fs,
              startTimeUnixNano: vs,
              timeUnixNano: Qs,
              asDouble: null !== (ws = Ks.total) && void 0 !== ws ? ws : 0
            };
            ls.sum.dataPoints.push(ss)
          } else if ("gauge" === Ks.type) {
            var Ds;
            const ss = {
              attributes: Fs,
              timeUnixNano: Qs,
              asDouble: null !== (Ds = Ks.last) && void 0 !== Ds ? Ds : 0
            };
            ls.gauge.dataPoints.push(ss)
          } else Ks.hist && ls.histogram.dataPoints.push({
            attributes: Fs,
            startTimeUnixNano: vs,
            timeUnixNano: Qs,
            count: Ks.hist.count,
            sum: Ks.hist.sum,
            min: Ks.hist.min,
            max: Ks.hist.max,
            bucketCounts: Ks.hist.bucketCounts,
            explicitBounds: pK
          })
        }
        return Array.from(fs.values())
      }
      _mergeWindowBack(ss) {
        for (const [Ts, ws] of ss) {
          const ss = this._series.get(Ts);
          if (ss) switch (ss.windowStartMs = Math.min(ss.windowStartMs, ws.windowStartMs), ss.type) {
            case "count":
              var Qs, fs;
              ss.total = (null !== (Qs = ss.total) && void 0 !== Qs ? Qs : 0) + (null !== (fs = ws.total) && void 0 !== fs ? fs : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (ws.hist)
                if (ss.hist) {
                  ss.hist.count += ws.hist.count, ss.hist.sum += ws.hist.sum, ss.hist.min = Math.min(ss.hist.min, ws.hist.min), ss.hist.max = Math.max(ss.hist.max, ws.hist.max);
                  for (let Qs = 0; ss.hist.bucketCounts.length > Qs; Qs++) ss.hist.bucketCounts[Qs] += ws.hist.bucketCounts[Qs]
                } else ss.hist = ws.hist
          } else this._admitNewSeries() && this._series.set(Ts, ws)
        }
      }
    };
    const iK = function(ss) {
        let {
          debugEnabled: Qs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = {
          _log(fs) {
            let Ts;
            try {
              Ts = typeof window > "u" ? void 0 : window
            } catch (ss) {
              return
            }
            for (var Ds = arguments.length, Ks = new Array(Ds > 1 ? Ds - 1 : 0), ls = 1; ls < Ds; ls++) Ks[ls - 1] = arguments[ls];
            Ts && (ws.DEBUG || Ts.POSTHOG_DEBUG || Qs) && !hf(Ts.console) && Ts.console && ("__rrweb_original__" in Ts.console[fs] ? Ts.console[fs].__rrweb_original__ : Ts.console[fs])(ss, ...Ks)
          },
          debug() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            fs._log("debug", ...Qs)
          },
          info() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            fs._log("log", ...Qs)
          },
          warn() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            fs._log("warn", ...Qs)
          },
          error() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            fs._log("error", ...Qs)
          },
          critical() {
            for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
            console.error(ss, ...fs)
          },
          uninitializedWarning(ss) {
            fs.error(`You must initialize PostHog before calling ${ss}`)
          },
          createLogger: (Qs, fs) => iK(`${ss} ${Qs}`, fs)
        };
        return fs
      },
      VK = iK("[PostHog.js]"),
      EK = VK.createLogger;

    function zK(ss, Qs) {
      Gf(ss) && ss.forEach(Qs)
    }

    function YK(ss, Qs) {
      if (!tf(ss))
        if (Gf(ss)) ss.forEach(Qs);
        else if ((ss => ss instanceof FormData)(ss)) ss.forEach(((ss, fs) => Qs(ss, fs)));
      else
        for (const fs in ss) nf.call(ss, fs) && Qs(ss[fs], fs)
    }
    const gK = function(ss) {
      for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
      for (const ws of fs)
        for (const Qs in ws) void 0 !== ws[Qs] && (ss[Qs] = ws[Qs]);
      return ss
    };

    function bK(ss) {
      const Qs = Object.keys(ss);
      let fs = Qs.length;
      const Ts = new Array(fs);
      for (; fs--;) Ts[fs] = [Qs[fs], ss[Qs[fs]]];
      return Ts
    }
    const WK = function(ss) {
        return function() {
          try {
            for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
            return ss.apply(this, fs)
          } catch (ss) {
            VK.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), VK.critical(ss)
          }
        }
      },
      XK = function(ss) {
        const Qs = {};
        return YK(ss, (function(ss, fs) {
          (Zf(ss) && ss.length > 0 || Jf(ss)) && (Qs[fs] = ss)
        })), Qs
      };

    function RK(ss) {
      const Qs = jw({}, ss);
      for (const fs of ["name", "message", "stack", "cause", "errors"]) try {
        fs in ss && (Qs[fs] = ss[fs])
      } catch (ss) {}
      return Qs
    }
    const PK = ["herokuapp.com", "vercel.app", "netlify.app"];

    function oK(ss) {
      const Qs = null == ss ? void 0 : ss.hostname;
      if (!Zf(Qs)) return !1;
      const fs = Qs.split(".").slice(-2).join(".");
      for (const Ts of PK)
        if (fs === Ts) return !1;
      return !0
    }

    function SK(ss, Qs, fs, Ts) {
      const {
        capture: ws = !1,
        passive: Ds = !0
      } = null != Ts ? Ts : {};
      null == ss || ss.addEventListener(Qs, fs, {
        capture: ws,
        passive: Ds
      })
    }

    function sl(ss) {
      return "ph_toolbar_internal" === ss.name
    }
    const Ql = ss => {
      if (Qf) {
        try {
          const Qs = ss + "=",
            fs = Qf.cookie.split(";").filter((ss => ss.length));
          for (let ss = 0; fs.length > ss; ss++) {
            let Ts = fs[ss];
            for (;
              " " == Ts.charAt(0);) Ts = Ts.substring(1, Ts.length);
            if (0 === Ts.indexOf(Qs)) return decodeURIComponent(Ts.substring(Qs.length, Ts.length))
          }
        } catch (ss) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(ss) {
      return 0 > ss ? Math.ceil(ss) : Math.floor(ss)
    }), Number.isInteger || (Number.isInteger = function(ss) {
      return Jf(ss) && isFinite(ss) && Math.floor(ss) === ss
    });
    var fl = class ss {
        constructor(ss) {
          if (this.bytes = ss, 16 !== ss.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Qs, fs, Ts, ws) {
          if (!Number.isInteger(Qs) || !Number.isInteger(fs) || !Number.isInteger(Ts) || !Number.isInteger(ws) || 0 > Qs || 0 > fs || 0 > Ts || 0 > ws || Qs > 0xffffffffffff || fs > 4095 || Ts > 1073741823 || ws > 4294967295) throw new RangeError("invalid field value");
          const Ds = new Uint8Array(16);
          return Ds[0] = Qs / Math.pow(2, 40), Ds[1] = Qs / Math.pow(2, 32), Ds[2] = Qs / Math.pow(2, 24), Ds[3] = Qs / Math.pow(2, 16), Ds[4] = Qs / 256, Ds[5] = Qs, Ds[6] = 112 | fs >>> 8, Ds[7] = fs, Ds[8] = 128 | Ts >>> 24, Ds[9] = Ts >>> 16, Ds[10] = Ts >>> 8, Ds[11] = Ts, Ds[12] = ws >>> 24, Ds[13] = ws >>> 16, Ds[14] = ws >>> 8, Ds[15] = ws, new ss(Ds)
        }
        toString() {
          let ss = "";
          for (let Qs = 0; this.bytes.length > Qs; Qs++) ss = ss + (this.bytes[Qs] >>> 4).toString(16) + (15 & this.bytes[Qs]).toString(16), 3 !== Qs && 5 !== Qs && 7 !== Qs && 9 !== Qs || (ss += "-");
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
          for (let Qs = 0; 16 > Qs; Qs++) {
            const fs = this.bytes[Qs] - ss.bytes[Qs];
            if (0 !== fs) return Math.sign(fs)
          }
          return 0
        }
      },
      Tl = class {
        generate() {
          const ss = this.generateOrAbort();
          if (!hf(ss)) return ss;
          {
            this._timestamp = 0;
            const ss = this.generateOrAbort();
            if (hf(ss)) throw new Error("Could not generate UUID after timestamp reset");
            return ss
          }
        }
        generateOrAbort() {
          const ss = (() => {
            const ss = Date.now();
            return Jf(ss) && isFinite(ss) ? Math.min(Math.max(Math.floor(ss), 0), 0xffffffffffff) : 0
          })();
          if (ss > this._timestamp) this._timestamp = ss, this._resetCounter();
          else {
            if (this._timestamp >= ss + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return fl.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Dl
        }
      };
    let wl = ss => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Qs = 0; ss.length > Qs; Qs++) ss[Qs] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return ss
    };
    oQ && !hf(oQ.crypto) && crypto.getRandomValues && (wl = ss => crypto.getRandomValues(ss));
    var Dl = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (wl(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Kl;
    const ll = () => Fl().toString(),
      Fl = () => (Kl || (Kl = new Tl)).generate();
    let vl = "";
    const Ul = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Hl = null;
    const al = {
      _is_supported() {
        if (!df(Hl)) return Hl;
        if (Hl = !1, Qf) try {
          const ss = `__ph_cookie_support_${ll()}`;
          al._set(ss, "xyz"), Hl = '"xyz"' === Ql(ss), al._remove(ss)
        } catch (Ts) {
          Hl = !1
        }
        return Hl
      },
      _error(ss) {
        VK.error("cookieStore error: " + ss)
      },
      _get: Ql,
      _parse(ss) {
        let Qs;
        try {
          Qs = JSON.parse(al._get(ss)) || {}
        } catch (ss) {}
        return Qs
      },
      _set(ss, Qs, fs, Ts, ws) {
        if (!Qf) return !1;
        try {
          let Ds = "",
            Ks = "";
          const ls = function(ss, Qs) {
            if (Qs) {
              let Qs = function(ss) {
                let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qf;
                if (vl) return vl;
                if (!Qs) return "";
                if (["localhost", "127.0.0.1"].includes(ss)) return "";
                const fs = ss.split(".");
                let Ts = Math.min(fs.length, 8);
                const ws = "dmn_chk_" + ll();
                for (; !vl && Ts--;) {
                  const ss = fs.slice(Ts).join("."),
                    Ds = ws + "=1;domain=." + ss + ";path=/";
                  Qs.cookie = Ds + ";max-age=3", Qs.cookie.includes(ws) && (Qs.cookie = Ds + ";max-age=0", vl = ss)
                }
                return vl
              }(ss);
              if (!Qs) {
                const fs = (ss => {
                  const Qs = ss.match(Ul);
                  return Qs ? Qs[0] : ""
                })(ss);
                fs !== Qs && VK.info("Warning: cookie subdomain discovery mismatch", fs, Qs), Qs = fs
              }
              return Qs ? "; domain=." + Qs : ""
            }
            return ""
          }(Qf.location.hostname, Ts);
          if (fs) {
            const ss = new Date;
            ss.setTime(ss.getTime() + 864e5 * fs), Ds = "; expires=" + ss.toUTCString()
          }
          ws && (Ks = "; secure");
          const Fs = ss + "=" + encodeURIComponent(JSON.stringify(Qs)) + Ds + "; SameSite=Lax; path=/" + ls + Ks;
          return Fs.length > 3686.4 && VK.warn("cookieStore warning: large cookie, len=" + Fs.length), Qf.cookie = Fs, !0
        } catch (ss) {
          return !1
        }
      },
      _remove(ss, Qs) {
        if ((null == Qf ? void 0 : Qf.cookie) && (!Qs || !df(Ql(ss)))) try {
          al._set(ss, "", -1, Qs)
        } catch (ss) {
          return
        }
      }
    };
    let Bl = null;
    const Ol = {
        _is_supported() {
          if (!df(Bl)) return Bl;
          let ss = !0;
          if (hf(oQ)) ss = !1;
          else try {
            const Qs = "__mplssupport__";
            Ol._set(Qs, "xyz"), '"xyz"' !== Ol._get(Qs) && (ss = !1), Ol._remove(Qs)
          } catch (ws) {
            ss = !1
          }
          return ss || VK.error("localStorage unsupported; falling back to cookie store"), Bl = ss, ss
        },
        _error(ss) {
          VK.error("localStorage error: " + ss)
        },
        _get(ss) {
          try {
            return null == oQ ? void 0 : oQ.localStorage.getItem(ss)
          } catch (ss) {
            Ol._error(ss)
          }
          return null
        },
        _parse(ss) {
          try {
            return JSON.parse(Ol._get(ss)) || {}
          } catch (ss) {}
          return null
        },
        _set(ss, Qs) {
          try {
            return null == oQ || oQ.localStorage.setItem(ss, JSON.stringify(Qs)), !0
          } catch (ss) {
            Ol._error(ss)
          }
          return !1
        },
        _remove(ss) {
          try {
            null == oQ || oQ.localStorage.removeItem(ss)
          } catch (ss) {
            Ol._error(ss)
          }
        }
      },
      Al = [As, ls, Bs, Fs, es, Hs, Us, vs, Ms],
      Ml = [ks, Cs, sQ, QQ, hQ, kQ, ts, NQ],
      yl = ss => ss + "_cpm",
      el = ["__proto__", "constructor", "prototype"],
      nl = ss => {
        if (!Cf(ss)) return {};
        const Qs = {};
        return Object.keys(ss).forEach((fs => {
          -1 === el.indexOf(fs) && (Qs[fs] = ss[fs])
        })), Qs
      },
      Nl = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const fs = {};
        return [...Ml, ...Qs].forEach((Qs => {
          const Ts = ss[Qs];
          hf(Ts) || df(Ts) || "" === Ts || (fs[Qs] = Ts)
        })), fs
      },
      cl = ss => {
        let Qs = 5381,
          fs = 2166136261;
        for (let Ts = 0; ss.length > Ts; Ts++) {
          const ws = ss.charCodeAt(Ts);
          Qs = 33 * Qs ^ ws, fs = Math.imul(fs ^ ws, 16777619)
        }
        return ss.length.toString(36) + "." + (Qs >>> 0).toString(36) + "." + (fs >>> 0).toString(36)
      },
      Gl = (ss, Qs) => ({
        p: Qs,
        f: cl(JSON.stringify(ss))
      }),
      jl = (ss, Qs) => {
        if (!Qs) return {
          properties: [],
          isValid: !1
        };
        try {
          const fs = al._parse(yl(ss)),
            Ts = (null == fs ? void 0 : fs.f) === cl(Qs) && Gf(fs.p);
          return {
            properties: Ts ? fs.p : [],
            isValid: Ts
          }
        } catch (ss) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Cl = (ss, Qs) => Qs + "|" + (al._get(yl(ss)) || ""),
      kl = {},
      hl = {
        _is_supported: () => !0,
        _error(ss) {
          VK.error("memoryStorage error: " + ss)
        },
        _get: ss => ss in kl ? kl[ss] : null,
        _parse: ss => ss in kl ? kl[ss] : null,
        _set: (ss, Qs) => (kl[ss] = Qs, !0),
        _remove(ss) {
          delete kl[ss]
        }
      };
    let Zl = null;
    const Ll = {
      _is_supported() {
        if (!df(Zl)) return Zl;
        if (Zl = !0, hf(oQ)) Zl = !1;
        else try {
          const ss = "__support__";
          Ll._set(ss, "xyz"), '"xyz"' !== Ll._get(ss) && (Zl = !1), Ll._remove(ss)
        } catch (Ts) {
          Zl = !1
        }
        return Zl
      },
      _error(ss) {
        VK.error("sessionStorage error: ", ss)
      },
      _get(ss) {
        try {
          return null == oQ ? void 0 : oQ.sessionStorage.getItem(ss)
        } catch (ss) {
          Ll._error(ss)
        }
        return null
      },
      _parse(ss) {
        try {
          return JSON.parse(Ll._get(ss)) || null
        } catch (ss) {}
        return null
      },
      _set(ss, Qs) {
        try {
          return null == oQ || oQ.sessionStorage.setItem(ss, JSON.stringify(Qs)), !0
        } catch (ss) {
          Ll._error(ss)
        }
        return !1
      },
      _remove(ss) {
        try {
          null == oQ || oQ.sessionStorage.removeItem(ss)
        } catch (ss) {
          Ll._error(ss)
        }
      }
    };
    var dl = class {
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
        this.AA._set(this._storageKey, ss ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.AA._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: ss,
          opt_out_capturing_cookie_prefix: Qs,
          consent_persistence_name: fs
        } = this._instance.config;
        return fs || (Qs ? Qs + ss : "__ph_opt_in_out_" + ss)
      }
      get _storedConsent() {
        const ss = this.AA._get(this._storageKey);
        return Yf(ss) ? 1 : Of(gf, ss) ? 0 : -1
      }
      get AA() {
        const ss = this._config.opt_out_capturing_persistence_type,
          Qs = "localStorage" === ss ? Ol : al,
          fs = Qs._is_supported() ? Qs : hl;
        if (!this._persistentStore || this._persistentStore !== fs) {
          this._persistentStore = fs;
          const Qs = "localStorage" === ss ? al : Ol;
          Qs._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Yf(Qs._get(this._storageKey))), Qs._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == sf ? void 0 : sf.doNotTrack, null == sf ? void 0 : sf.msDoNotTrack, vf.doNotTrack, null == sf ? void 0 : sf.globalPrivacyControl].some((ss => Yf(ss)))
      }
    };

    function tl(ss, Qs) {
      var fs;
      const Ts = null == ss || null === (fs = ss.config) || void 0 === fs ? void 0 : fs.get_current_url;
      if (!jf(Ts)) return Qs;
      try {
        const ss = Ts(Qs);
        return Zf(ss) && ss ? ss : Qs
      } catch (ss) {
        return VK.error("Error in get_current_url, falling back to window.location.href", ss), Qs
      }
    }

    function Jl(ss) {
      var Qs;
      return ss instanceof Element && ("__POSTHOG_TOOLBAR__" === ss.id || !!(null === (Qs = ss.closest) || void 0 === Qs ? void 0 : Qs.call(ss, ".toolbar-global-fade-container")))
    }

    function rl(ss) {
      return !!ss && 1 === ss.nodeType
    }

    function ul(ss, Qs) {
      return !!ss && !!ss.tagName && ss.tagName.toLowerCase() === Qs.toLowerCase()
    }

    function Il(ss) {
      return !!ss && 3 === ss.nodeType
    }

    function pl(ss) {
      return !!ss && 11 === ss.nodeType && rl(ss.host)
    }

    function xl(ss) {
      return ss ? Af(ss).split(/\s+/) : []
    }

    function ql(ss, Qs) {
      const fs = function(ss) {
        var Qs;
        const fs = null == oQ || null === (Qs = oQ.location) || void 0 === Qs ? void 0 : Qs.href;
        return hf(fs) ? void 0 : tl(ss, fs)
      }(Qs);
      return !!(fs && ss && ss.some((ss => fs.match(ss))))
    }

    function ml(ss) {
      let Qs = "";
      switch (typeof ss.className) {
        case "string":
          Qs = ss.className;
          break;
        case "object":
          Qs = (ss.className && "baseVal" in ss.className ? ss.className.baseVal : null) || ss.getAttribute("class") || "";
          break;
        default:
          Qs = ""
      }
      return xl(Qs)
    }

    function il(ss) {
      return tf(ss) ? null : Af(ss).split(/(\s+)/).filter((ss => yF(ss))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Vl(ss) {
      let Qs = "";
      return FF(ss) && !vF(ss) && ss.childNodes && ss.childNodes.length && YK(ss.childNodes, (function(ss) {
        var fs;
        Il(ss) && ss.textContent && (Qs += null !== (fs = il(ss.textContent)) && void 0 !== fs ? fs : "")
      })), Af(Qs)
    }

    function El(ss) {
      var Qs;
      return hf(ss.target) ? ss.srcElement || null : (null === (Qs = ss.target) || void 0 === Qs ? void 0 : Qs.shadowRoot) ? ss.composedPath()[0] || null : ss.target || null
    }
    const zl = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Yl(ss, Qs) {
      const fs = ss.matches || ss.matchesSelector || ss.msMatchesSelector || ss.mozMatchesSelector || ss.webkitMatchesSelector || ss.oMatchesSelector;
      try {
        return !!fs && fs.call(ss, Qs)
      } catch (ss) {
        return !1
      }
    }

    function gl(ss, Qs) {
      if (hf(Qs)) return !0;
      for (const fs of ss)
        if (Qs.some((ss => Yl(fs, ss)))) return !0;
      return !1
    }

    function bl(ss) {
      const Qs = ss.parentNode;
      return !(!Qs || !rl(Qs)) && Qs
    }
    const Wl = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Xl = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Rl = [...Xl, "+", "-", "\u2212", "\u2013"],
      Pl = Rl.length + 10,
      ol = ["button", "a", "input", "select", "textarea", "label"],
      Sl = ["button", "link", "tab", "menuitem", "option"],
      sF = (ss, Qs) => /[a-z0-9]/i.test(Qs) ? Of(Rl, Qs) ? new RegExp(`\\b${Qs}\\b`).test(ss) : ss.includes(Qs) : ss === Qs,
      QF = ss => Of(ol, ss.tagName.toLowerCase()) || Of(Sl, (ss.getAttribute("role") || "").toLowerCase());

    function fF(ss) {
      let Qs = "",
        fs = "";
      const Ts = ss => {
        rl(ss) && FF(ss) && !vF(ss) && (Qs += ` ${Vl(ss)}`, fs = fs || ss.getAttribute("aria-label") || "", YK(ss.childNodes, Ts))
      };
      Ts(ss), Qs = Af(Qs.replace(/\s+/g, " "));
      const ws = (yF(Qs) ? Qs : "").toLowerCase(),
        Ds = ss.getAttribute("aria-label") || (ws ? "" : fs);
      return {
        safeText: ws,
        ariaLabel: Af(Ds).toLowerCase()
      }
    }
    const TF = [".ph-no-rageclick", ".ph-no-capture"],
      wF = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function DF(ss, Qs) {
      if (!oQ || KF(ss)) return !1;
      let fs, Ts, ws;
      var Ds, Ks;
      if (uf(Qs) ? (fs = !!Qs && TF, Ts = void 0, ws = !1) : (fs = null !== (Ds = null == Qs ? void 0 : Qs.css_selector_ignorelist) && void 0 !== Ds ? Ds : TF, Ts = null == Qs ? void 0 : Qs.content_ignorelist, ws = null !== (Ks = null == Qs ? void 0 : Qs.ignore_text_selection) && void 0 !== Ks && Ks), !1 === fs) return !1;
      if (ws && function(ss) {
          return !(!ss || !rl(ss)) && (!!ul(ss, "textarea") || (ul(ss, "input") ? Of(wF, (ss.getAttribute("type") || "").toLowerCase()) : function(ss) {
            var Qs;
            if (ss.isContentEditable) return !0;
            const fs = null === (Qs = ss.getAttribute) || void 0 === Qs ? void 0 : Qs.call(ss, "contenteditable");
            return "true" === fs || "" === fs
          }(ss)))
        }(ss)) return !1;
      const {
        targetElementList: ls
      } = lF(ss, !1);
      return !(Ts && function(ss, Qs) {
        let fs, {
          safeText: Ts,
          ariaLabel: ws
        } = Qs;
        if (!0 === ss) fs = Xl;
        else {
          if (!Gf(ss)) return !1;
          if (ss.length > Pl) return VK.error(`[PostHog] content_ignorelist array cannot exceed ${Pl} items. Use css_selector_ignorelist for more complex matching.`), !1;
          fs = ss.map((ss => ss.toLowerCase()))
        }
        return fs.some((ss => sF(Ts, ss) || sF(ws, ss)))
      }(Ts, function(ss, Qs) {
        for (const fs of Qs)
          if (QF(fs)) return fF(fs);
        for (const fs of Qs) {
          try {
            if ("pointer" !== (null == oQ ? void 0 : oQ.getComputedStyle(fs).getPropertyValue("cursor"))) break
          } catch (ss) {
            break
          }
          const Qs = fF(fs);
          if (Qs.safeText || Qs.ariaLabel) return Qs
        }
        return fF(ss)
      }(ss, ls)) || gl(ls, fs))
    }
    const KF = ss => !ss || ul(ss, "html") || !rl(ss),
      lF = (ss, Qs) => {
        if (!oQ || KF(ss)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let fs = !1;
        const Ts = [ss];
        let ws = ss;
        for (; ws.parentNode && !ul(ws, "body");) {
          if (pl(ws.parentNode)) {
            Ts.push(ws.parentNode.host), ws = ws.parentNode.host;
            continue
          }
          const Ds = bl(ws);
          if (!Ds) break;
          if (Qs || zl.indexOf(Ds.tagName.toLowerCase()) > -1) fs = !0;
          else try {
            const ss = oQ.getComputedStyle(Ds);
            ss && "pointer" === ss.getPropertyValue("cursor") && (fs = !0)
          } catch (ss) {}
          Ts.push(Ds), ws = Ds
        }
        return {
          parentIsUsefulElement: fs,
          targetElementList: Ts
        }
      };

    function FF(ss) {
      const Qs = new Set;
      let fs = 0;
      for (let Ds = ss; Ds.parentNode && !ul(Ds, "body"); Ds = Ds.parentNode) {
        if (fs++ >= 1e3 || Qs.has(Ds)) return !1;
        Qs.add(Ds);
        const ss = ml(Ds);
        if (Of(ss, "ph-sensitive") || Of(ss, "ph-no-capture")) return !1
      }
      if (Of(ml(ss), "ph-include")) return !0;
      const Ts = ss.type || "";
      if (Zf(Ts)) switch (Ts.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const ws = ss.name || ss.id || "";
      return !Zf(ws) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(ws.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function vF(ss) {
      return !!(ul(ss, "input") && !["button", "checkbox", "submit", "reset"].includes(ss.type) || ul(ss, "select") || ul(ss, "textarea") || "true" === ss.getAttribute("contenteditable"))
    }
    const UF = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      HF = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      aF = [16, 15, 14, 13],
      BF = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      OF = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      AF = /[0-9A-Za-z_]/;

    function MF(ss) {
      let Qs = 0,
        fs = !1;
      for (let Ts = ss.length - 1; Ts >= 0; Ts--) {
        let ws = ss.charCodeAt(Ts) - 48;
        fs && (ws *= 2, ws > 9 && (ws -= 9)), Qs += ws, fs = !fs
      }
      return Qs % 10 == 0
    }

    function yF(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tf(ss)) return !1;
      if (Zf(ss)) {
        if (ss = Af(ss), Qs ? UF.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
            let Qs;
            for (HF.lastIndex = 0; Qs = HF.exec(ss);) {
              const ss = Qs[2];
              if (!ss) continue;
              const fs = ss.replace(/[- ]/g, "");
              for (let Qs = 0; fs.length > Qs; Qs++)
                for (const ss of aF) {
                  const Ts = Qs + ss;
                  if (fs.length >= Ts) {
                    const ss = fs.slice(Qs, Ts);
                    if (UF.test(ss) && MF(ss)) return !0
                  }
                }
            }
            return !1
          }(ss)) return !1;
        if (Qs ? BF.test(ss) : function(ss) {
            let Qs;
            for (OF.lastIndex = 0; Qs = OF.exec(ss);) {
              const ss = Qs[1],
                fs = Qs[3];
              if (!(ss && fs && AF.test(ss) && AF.test(fs))) return !0
            }
            return !1
          }(ss)) return !1
      }
      return !0
    }

    function eF(ss) {
      let Qs = Vl(ss);
      return Qs = `${Qs} ${nF(ss)}`.trim(), yF(Qs) ? Qs : ""
    }

    function nF(ss) {
      let Qs = "";
      return ss && ss.childNodes && ss.childNodes.length && YK(ss.childNodes, (function(ss) {
        var fs;
        if (ss && "span" === (null === (fs = ss.tagName) || void 0 === fs ? void 0 : fs.toLowerCase())) try {
          const fs = Vl(ss);
          Qs = `${Qs} ${fs}`.trim(), ss.childNodes && ss.childNodes.length && (Qs = `${Qs} ${nF(ss)}`.trim())
        } catch (ss) {
          VK.error("[AutoCapture]", ss)
        }
      })), Qs
    }

    function NF(ss) {
      return ss.replace(/"|\\"/g, '\\"')
    }

    function cF(ss) {
      const Qs = ss.attr__class;
      if (Qs) return Gf(Qs) ? Qs : xl(Qs)
    }
    const GF = EK("[Dead Clicks]"),
      jF = () => !0,
      CF = ss => {
        var Qs;
        const fs = !!(null === (Qs = ss.instance.persistence) || void 0 === Qs ? void 0 : Qs.get_property(Es)),
          Ts = ss.instance.config.capture_dead_clicks;
        return uf(Ts) ? Ts : !!Cf(Ts) || fs
      };
    var kF = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(ss, Qs, fs) {
        this.instance = ss, this.isEnabled = Qs, this.onCapture = fs, this.startIfEnabledOrStop()
      }
      onRemoteConfig(ss) {
        if (!ss.ok) return;
        const Qs = ss.config;
        "captureDeadClicks" in Qs && (this.instance.persistence && this.instance.persistence.register({
          [Es]: Qs.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(ss) {
        var Qs, fs, Ts;
        (null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs ? void 0 : Qs.initDeadClicksAutocapture) ? ss(): null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (Ts = fs.loadExternalDependency) || void 0 === Ts || Ts.call(fs, this.instance, "dead-clicks-autocapture", (Qs => {
          Qs ? GF.error("failed to load script", Qs) : ss()
        }))
      }
      _start() {
        var ss;
        if (Qf) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (ss = vf.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.initDeadClicksAutocapture)) {
            const ss = Cf(this.instance.config.capture_dead_clicks) ? jw({}, this.instance.config.capture_dead_clicks) : {};
            ss.__onCapture = this.onCapture, this.onCapture && (ss.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = vf.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ss), this._lazyLoadedDeadClicksAutocapture.start(Qf), GF.info("starting...")
          }
        } else GF.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, GF.info("stopping..."))
      }
    };
    const hF = EK("[SegmentIntegration]");

    function ZF(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Ts = ss.config.segment;
      if (!Ts) return Qs();
      const {
        analytics: ws,
        filterProperties: Ds
      } = (ss => jf(ss.register))(Ks = Ts) ? {
        analytics: Ks
      } : Ks;
      var Ks;
      ! function(ss, Qs, fs, Ts) {
        const ws = Qs => {
            const ws = () => Qs.anonymousId() || ll();
            ss.config.get_device_id = ws, Ts && Qs.id() && (ss.register({
              distinct_id: Qs.id(),
              $device_id: ws()
            }), ss.persistence.set_property(NQ, YQ)), fs(Ts ? void 0 : Qs.anonymousId() || void 0)
          },
          Ds = Qs.user();
        "then" in Ds && jf(Ds.then) ? Ds.then(ws) : ws(Ds)
      }(ss, ws, (fs => {
        ws.register(function(ss, Qs) {
          let {
            filterProperties: fs
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || hF.warn("This browser does not have Promise support, and can not use the segment integration");
          const Ts = (Ts, ws) => {
            if (!ws) return Ts;
            const Ds = !!Qs && Ts.event.anonymousId === Qs && !Ts.event.userId;
            Ds || Ts.event.userId || Ts.event.anonymousId === ss.get_distinct_id() || (hF.info("No userId set, resetting PostHog"), ss.reset()), Ds || (Qs = void 0), Ts.event.userId && Ts.event.userId !== ss.get_distinct_id() && (hF.info("UserId set, identifying with PostHog"), ss.identify(Ts.event.userId));
            let Ks = ss.calculateEventProperties(ws, Ts.event.properties);
            if (!tf(fs)) {
              const ss = Ts.event.properties || {},
                Qs = {};
              for (const fs of Object.keys(Ks)) nf.call(ss, fs) || (Qs[fs] = Ks[fs]);
              const ws = ((ss, Qs) => {
                const fs = Gf(ss) ? ss : [ss];
                let Ts = jw({}, Qs);
                for (const ws of fs) try {
                  if (Ts = ws(Ts), tf(Ts)) return null
                } catch (ss) {
                  return hF.error("Error in Segment filterProperties:", ss), null
                }
                return Ts
              })(fs, Qs);
              if (tf(ws)) return Ts;
              Ks = ws
            }
            return Ts.event.properties = Object.assign({}, Ks, Ts.event.properties), Ts
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: ss => Ts(ss, ss.event.event),
            page: ss => Ts(ss, WQ),
            identify: ss => Ts(ss, RQ),
            screen: ss => Ts(ss, "$screen")
          }
        }(ss, fs, {
          filterProperties: Ds
        })).then((() => {
          Qs()
        }), (ss => {
          hF.error("Failed to register the Segment integration", ss), Qs()
        }))
      }), fs)
    }
    const LF = "posthog-js";

    function dF(ss) {
      let {
        organization: Qs,
        projectId: fs,
        prefix: Ts,
        severityAllowList: ws = ["error"],
        sendExceptionsToPostHog: Ds = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Ks => {
        var ls, Fs, vs, Us, Hs;
        if ("*" !== ws && !ws.includes(Ks.level) || !ss.__loaded) return Ks;
        Ks.tags || (Ks.tags = {});
        const as = ss.requestRouter.endpointFor("ui", `/project/${ss.config.token}/person/${ss.get_distinct_id()}`);
        Ks.tags["PostHog Person URL"] = as, ss.sessionRecordingStarted() && (Ks.tags["PostHog Recording URL"] = ss.get_session_replay_url({
          withTimestamp: !0
        }));
        const Bs = (null === (ls = Ks.exception) || void 0 === ls ? void 0 : ls.values) || [],
          Os = Bs.map((ss => jw(jw({}, ss), {}, {
            stacktrace: ss.stacktrace ? jw(jw({}, ss.stacktrace), {}, {
              type: "raw",
              frames: (ss.stacktrace.frames || []).map((ss => jw(jw({}, ss), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          As = {
            $exception_message: (null === (Fs = Bs[0]) || void 0 === Fs ? void 0 : Fs.value) || Ks.message,
            $exception_type: null === (vs = Bs[0]) || void 0 === vs ? void 0 : vs.type,
            $exception_level: Ks.level,
            $exception_list: Os,
            $sentry_event_id: Ks.event_id,
            $sentry_exception: Ks.exception,
            $sentry_exception_message: (null === (Us = Bs[0]) || void 0 === Us ? void 0 : Us.value) || Ks.message,
            $sentry_exception_type: null === (Hs = Bs[0]) || void 0 === Hs ? void 0 : Hs.type,
            $sentry_tags: Ks.tags
          };
        var Ms;
        return Qs && fs && (As.$sentry_url = (Ts || "https://sentry.io/organizations/") + Qs + "/issues/?project=" + fs + "&query=" + Ks.event_id), Ds && (null === (Ms = ss.exceptions) || void 0 === Ms || Ms.sendExceptionEvent(As)), Ks
      }
    }
    var tF = class {
        constructor(ss, Qs, fs, Ts, ws, Ds) {
          this.name = LF, this.setupOnce = function(Ks) {
            Ks(dF(ss, {
              organization: Qs,
              projectId: fs,
              prefix: Ts,
              severityAllowList: ws,
              sendExceptionsToPostHog: null == Ds || Ds
            }))
          }
        }
      },
      JF = class {
        constructor(ss) {
          this._onSessionIdChange = (ss, Qs, fs) => {
            fs && (fs.noSessionId || fs.activityTimeout || fs.sessionPastMaximumLength || fs.crossTabAdoption) && (VK.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: ss,
              changeReason: fs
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
        doPageView(ss, Qs) {
          var fs;
          const Ts = this._previousPageViewProperties(ss, Qs);
          return this._currentPageview = {
            pathname: null !== (fs = null == oQ ? void 0 : oQ.location.pathname) && void 0 !== fs ? fs : "",
            pageViewId: Qs,
            timestamp: ss
          }, this._instance.scrollManager.resetContext(), Ts
        }
        doPageLeave(ss) {
          var Qs;
          return this._previousPageViewProperties(ss, null === (Qs = this._currentPageview) || void 0 === Qs ? void 0 : Qs.pageViewId)
        }
        doEvent() {
          var ss;
          return {
            $pageview_id: null === (ss = this._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
          }
        }
        _previousPageViewProperties(ss, Qs) {
          const fs = this._currentPageview;
          if (!fs) return {
            $pageview_id: Qs
          };
          let Ts = {
            $pageview_id: Qs,
            $prev_pageview_id: fs.pageViewId
          };
          const ws = this._instance.scrollManager.getContext();
          if (ws && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: ss,
              lastScrollY: Qs,
              maxScrollY: fs,
              maxContentHeight: Ds,
              lastContentY: Ks,
              maxContentY: ls
            } = ws;
            if (!(hf(ss) || hf(Qs) || hf(fs) || hf(Ds) || hf(Ks) || hf(ls))) {
              ss = Math.ceil(ss), Qs = Math.ceil(Qs), fs = Math.ceil(fs), Ds = Math.ceil(Ds), Ks = Math.ceil(Ks), ls = Math.ceil(ls);
              const ws = ss > 1 ? of(Qs / ss, 0, 1, VK) : 1,
                Fs = ss > 1 ? of(fs / ss, 0, 1, VK) : 1,
                vs = Ds > 1 ? of(Ks / Ds, 0, 1, VK) : 1,
                Us = Ds > 1 ? of(ls / Ds, 0, 1, VK) : 1;
              Ts = gK(Ts, {
                $prev_pageview_last_scroll: Qs,
                $prev_pageview_last_scroll_percentage: ws,
                $prev_pageview_max_scroll: fs,
                $prev_pageview_max_scroll_percentage: Fs,
                $prev_pageview_last_content: Ks,
                $prev_pageview_last_content_percentage: vs,
                $prev_pageview_max_content: ls,
                $prev_pageview_max_content_percentage: Us
              })
            }
          }
          return fs.pathname && (Ts.$prev_pageview_pathname = fs.pathname), fs.timestamp && (Ts.$prev_pageview_duration = (ss.getTime() - fs.timestamp.getTime()) / 1e3), Ts
        }
      };
    const rF = ["flags", "surveys"],
      uF = {
        [Gs]: {
          exposure: "hidden"
        },
        [Zs]: {
          exposure: "hidden"
        },
        [Ls]: {
          exposure: "hidden"
        },
        [Is]: {
          exposure: "hidden"
        },
        [ts]: {
          exposure: "hidden"
        },
        [us]: {
          exposure: "hidden"
        },
        [ps]: {
          exposure: "event"
        },
        [xs]: {
          exposure: "hidden"
        },
        [Ys]: {
          exposure: "hidden"
        },
        [qs]: {
          exposure: "event"
        },
        [ms]: {
          exposure: "hidden"
        },
        [is]: {
          exposure: "event"
        },
        [Vs]: {
          exposure: "event"
        },
        [Es]: {
          exposure: "event"
        },
        [zs]: {
          exposure: "hidden"
        },
        [gs]: {
          exposure: "event"
        },
        [bs]: {
          exposure: "hidden"
        },
        [Ws]: {
          exposure: "hidden"
        },
        [sQ]: {
          exposure: "hidden"
        },
        [QQ]: {
          exposure: "event"
        },
        [Xs]: {
          exposure: "event",
          shouldSkipFromEventProperties: ss => df(ss)
        },
        [fQ]: {
          exposure: "event"
        },
        [TQ]: {
          exposure: "event"
        },
        [wQ]: {
          exposure: "event"
        },
        [DQ]: {
          exposure: "event"
        },
        [KQ]: {
          exposure: "hidden"
        },
        [Bs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ls]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ks]: {
          exposure: "hidden"
        },
        [Fs]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [es]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Hs]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [as]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ns]: {
          exposure: "hidden"
        },
        [Ns]: {
          exposure: "hidden"
        },
        [As]: {
          exposure: "hidden"
        },
        [Os]: {
          exposure: "hidden"
        },
        [FQ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [vQ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [UQ]: {
          exposure: "event"
        },
        [HQ]: {
          exposure: "hidden"
        },
        [aQ]: {
          exposure: "hidden"
        },
        [BQ]: {
          exposure: "hidden"
        },
        [OQ]: {
          exposure: "hidden"
        },
        [AQ]: {
          exposure: "hidden"
        },
        [MQ]: {
          exposure: "event"
        },
        [yQ]: {
          exposure: "event"
        },
        [eQ]: {
          exposure: "event"
        },
        [nQ]: {
          exposure: "event"
        },
        [Ms]: {
          exposure: "hidden"
        },
        [ys]: {
          exposure: "hidden"
        },
        [lQ]: {
          exposure: "event"
        },
        [vs]: {
          exposure: "hidden"
        },
        [Us]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [NQ]: {
          exposure: "hidden"
        },
        [cQ]: {
          exposure: "hidden"
        },
        [GQ]: {
          exposure: "hidden"
        },
        [jQ]: {
          exposure: "hidden"
        },
        [CQ]: {
          exposure: "hidden"
        },
        [kQ]: {
          exposure: "hidden"
        },
        [hQ]: {
          exposure: "hidden"
        },
        [Rs]: {
          exposure: "event"
        },
        [Ps]: {
          exposure: "event"
        },
        [os]: {
          exposure: "event"
        },
        [Ss]: {
          exposure: "event"
        },
        [dQ]: {
          exposure: "event"
        },
        [tQ]: {
          exposure: "event"
        },
        [JQ]: {
          exposure: "hidden"
        },
        [rQ]: {
          exposure: "hidden"
        },
        [uQ]: {
          exposure: "hidden"
        },
        [IQ]: {
          exposure: "hidden"
        },
        [pQ]: {
          exposure: "hidden"
        },
        [xQ]: {
          exposure: "hidden"
        },
        [qQ]: {
          exposure: "hidden"
        },
        [mQ]: {
          exposure: "hidden"
        },
        [iQ]: {
          exposure: "hidden"
        },
        [VQ]: {
          exposure: "event"
        }
      },
      IF = [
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
      pF = ss => {
        const Qs = uF[ss];
        if (Qs) return Qs;
        for (const [fs, Ts] of IF)
          if (0 === ss.indexOf(fs)) return Ts
      };

    function xF() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Ts) {
        return
      }
    }
    const qF = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Ts) {
          return !1
        }
      },
      mF = (ss, Qs) => ss >= Qs && qF(),
      iF = (ss, Qs, fs, Ts) => {
        if (0 === ss) {
          if (qF()) {
            const ss = Qs + 1;
            return ss === fs && Ts(), ss
          }
          return Qs
        }
        return 0
      },
      VF = (ss, Qs) => {
        try {
          let fs;
          return JSON.stringify(ss, ((ss, Qs) => {
            var Ts;
            return mf(Qs) ? (null !== (Ts = fs) && void 0 !== Ts || (fs = new WeakMap), fs.has(Qs) || fs.set(Qs, RK(Qs)), fs.get(Qs)) : "bigint" == typeof Qs ? Qs.toString() : Qs
          }), Qs)
        } catch (Qs) {
          return yf(ss)
        }
      },
      EF = ss => {
        const Qs = null == Qf ? void 0 : Qf.createElement("a");
        return hf(Qs) ? null : (Qs.href = ss, Qs)
      },
      zF = function(ss, Qs) {
        const fs = ((ss.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Ts;
        for (let ws = 0; fs.length > ws; ws++) {
          const ss = fs[ws].split("=");
          if (ss[0] === Qs) {
            Ts = ss;
            break
          }
        }
        if (!Gf(Ts) || 2 > Ts.length) return "";
        {
          let ss = Ts[1];
          try {
            ss = decodeURIComponent(ss)
          } catch (Qs) {
            VK.error("Skipping decoding for malformed query param: " + ss)
          }
          return ss.replace(/\+/g, " ")
        }
      },
      YF = function(ss, Qs, fs) {
        if (!ss || !Qs || !Qs.length) return ss;
        const Ts = ss.split("#"),
          ws = Ts[1],
          Ds = (Ts[0] || "").split("?"),
          Ks = Ds[1],
          ls = Ds[0],
          Fs = (Ks || "").split("&"),
          vs = [];
        for (let Hs = 0; Fs.length > Hs; Hs++) {
          const ss = Fs[Hs].split("=");
          Gf(ss) && (Qs.includes(ss[0]) ? vs.push(ss[0] + "=" + fs) : vs.push(Fs[Hs]))
        }
        let Us = ls;
        return null != Ks && (Us += "?" + vs.join("&")), null != ws && (Us += "#" + ws), Us
      },
      gF = function(ss, Qs) {
        const fs = ss.match(new RegExp(Qs + "=([^&]*)"));
        return fs ? fs[1] : null
      },
      bF = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      WF = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...bF],
      XF = "<masked>",
      RF = ["li_fat_id"];

    function PF(ss, Qs, fs) {
      if (!Qf) return {};
      const Ts = Qs ? [...bF, ...fs || []] : [],
        ws = oF(YF(Qf.URL, Ts, XF), ss),
        Ds = function() {
          const ss = {};
          return YK(RF, (function(Qs) {
            const fs = Ql(Qs);
            ss[Qs] = fs || null
          })), ss
        }();
      return gK(Ds, ws)
    }

    function oF(ss, Qs) {
      const fs = WF.concat(Qs || []),
        Ts = {};
      return YK(fs, (function(Qs) {
        const fs = zF(ss, Qs);
        Ts[Qs] = fs || null
      })), Ts
    }

    function SF(ss) {
      const Qs = function(ss) {
          return ss ? 0 === ss.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ss.search("https?://(.*)bing.com") ? "bing" : 0 === ss.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ss.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(ss),
        fs = "yahoo" != Qs ? "q" : "p",
        Ts = {};
      if (!df(Qs)) {
        Ts.$search_engine = Qs;
        const ss = Qf ? zF(Qf.referrer, fs) : "";
        ss.length && (Ts.ph_keyword = ss)
      }
      return Ts
    }

    function sv() {
      return navigator.language || navigator.userLanguage
    }

    function Qv() {
      const ss = sv();
      return "string" == typeof ss ? ss.split("-")[0] : void 0
    }
    const fv = "$direct";

    function Tv() {
      return (null == Qf ? void 0 : Qf.referrer) || fv
    }

    function wv(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ts = ss ? [...bF, ...Qs || []] : [],
        ws = fs ? Ow(null == ff ? void 0 : ff.href) : null == ff ? void 0 : ff.href,
        Ds = null == ws ? void 0 : ws.substring(0, 1e3);
      return {
        r: Tv().substring(0, 1e3),
        u: Ds ? YF(Ds, Ts, XF) : void 0
      }
    }

    function Dv(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var fs;
      const {
        r: Ts,
        u: ws
      } = ss, Ds = Qs ? Ow(ws) : ws, Ks = {
        $referrer: Ts,
        $referring_domain: null == Ts ? void 0 : Ts == fv ? fv : null === (fs = EF(Ts)) || void 0 === fs ? void 0 : fs.host
      };
      if (Ds) {
        Ks.$current_url = Ds;
        const ss = EF(Ds);
        Ks.$host = null == ss ? void 0 : ss.host, Ks.$pathname = null == ss ? void 0 : ss.pathname;
        const Qs = oF(Ds);
        gK(Ks, Qs)
      }
      if (Ts) {
        const ss = SF(Ts);
        gK(Ks, ss)
      }
      return Ks
    }

    function Kv() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Ts) {
        return
      }
    }
    const lv = {
        flags: Us,
        surveys: vQ
      },
      Fv = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      vv = ss => `${ss}_cookie_identity_change_pending`,
      Uv = ss => {
        let Qs = "",
          fs = 0;
        for (const Ts of ss) {
          const ss = encodeURIComponent(JSON.stringify(Ts).slice(1, -1)).length;
          if (fs + ss > 1e3) break;
          Qs += Ts, fs += ss
        }
        return Qs
      },
      Hv = "main",
      av = [Bs, ls, Fs, es, Hs, Us, as, As],
      Bv = ss => -1 !== av.indexOf(ss),
      Ov = [ts, us],
      Av = ss => -1 !== Ov.indexOf(ss),
      Mv = (ss, Qs) => {
        try {
          return JSON.stringify(ss) === JSON.stringify(Qs)
        } catch (Ds) {
          return ss === Qs
        }
      },
      yv = ss => {
        if (!ss) return {};
        const Qs = JSON.parse(ss);
        return Cf(Qs) ? Qs : {}
      },
      ev = (ss, Qs) => {
        YK(ss, ((fs, Ts) => {
          const ws = pF(Ts);
          ws && "event" !== ws.exposure || {}.hasOwnProperty.call(Qs, Ts) || delete ss[Ts]
        }))
      };
    var nv = class {
      constructor(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !ss.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = ss, this._ownsSplitStorage = fs, this.props = {}, this._campaign_params_url = void 0, this._name = (ss => {
            let Qs = "";
            return ss.token && (Qs = ss.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), ss.persistence_name ? "ph_" + ss.persistence_name : "ph_" + Qs + "_posthog"
          })(ss), this._disabled = ss.disable_persistence || !!Qs, this.AA = this._buildStorage(ss), this._splitStorage = this._resolveSplitStorage(ss), this.load(Ts), this._markLoadedCrossTabFeatureFlagChangesPending(), ss.debug && VK.info("Persistence loaded", ss.persistence, jw({}, this.props)), this.update_config(ss, ss, Qs), this.save(), oQ) {
          const ss = () => this.flush();
          SK(oQ, "beforeunload", ss, {
            capture: !1
          }), SK(oQ, "pagehide", ss, {
            capture: !1
          }), this._onStorage = ss => {
            if (this._splitStorageEligible && (!ss.storageArea || ss.storageArea === (null == oQ ? void 0 : oQ.localStorage)) && ss.key)
              if (ss.key !== this._name) {
                if (this._splitStorage) {
                  const Qs = rF.find((Qs => ss.key === this._groupEntryName(Qs)));
                  Qs && this._syncCrossTabFeatureFlagProperties(ss.key, Qs)
                }
              } else this._syncCrossTabFeatureFlagProperties(ss.key, Hv)
          }, SK(oQ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(ss) {
        Object.entries(ss).forEach((ss => {
          let [Qs, fs] = ss;
          const Ts = this._pendingCrossTabFeatureFlagChanges.get(Qs);
          if (!Bv(Qs) || !0 === Ts) return;
          if (!0 === fs) return void this._setCrossTabFeatureFlagChangesPending(Qs, !0);
          const ws = new Set(Ts || []);
          fs.forEach((ss => ws.add(ss))), ws.size && this._setCrossTabFeatureFlagChangesPending(Qs, ws)
        }))
      }
      onCrossTabFeatureFlagChange(ss) {
        return this._crossTabFeatureFlagHandlers.add(ss), () => this._crossTabFeatureFlagHandlers.delete(ss)
      }
      destroy() {
        this._onStorage && oQ && (oQ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(ss, Qs) {
        let fs, Ts, ws = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Ts = Ol._get(ss), df(Ts)) {
            const ss = this._slotWriteState(Qs);
            return ss.storageValue = null, Qs !== Hv && (ss.persisted = !1), !1
          }
          fs = yv(Ts)
        } catch (ss) {
          return !1
        }
        const Ds = Qs === Hv ? fs : Ol._parse(this._name);
        if (Ds && this._hasCrossTabFeatureFlagIdentityMismatch(Ds)) return !1;
        const Ks = this._mergeCrossTabFeatureFlagProperties(fs, Qs, ws);
        return Qs === Hv && this._splitStorage && !Mv(this._partitionProps().main, fs) || this._rememberCrossTabStorageFingerprint(fs, Qs, !0, Ts), Ks
      }
      _hasCrossTabFeatureFlagIdentityMismatch(ss) {
        const Qs = this.props[Cs],
          fs = ss[Cs];
        return !hf(Qs) && !hf(fs) && Qs !== fs
      }
      _rememberCrossTabStorageFingerprint(ss, Qs, fs, Ts) {
        const ws = this._slotWriteState(Qs);
        ws.storageValue = Ts, Qs !== Hv && (ws.persisted = fs);
        try {
          ws.fingerprint = this._entryFingerprint(ss, Qs)
        } catch (ss) {
          ws.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(ss, Qs, fs) {
        let Ts = !1;
        return av.forEach((fs => {
          var ws;
          const Ds = null === (ws = pF(fs)) || void 0 === ws ? void 0 : ws.storageGroup;
          if (Qs === Hv && this._splitStorage && Ds || Qs !== Hv && Ds !== Qs) return;
          const Ks = fs in ss,
            ls = this._mergePendingCrossTabFeatureFlagChanges(fs, Ks ? ss[fs] : void 0),
            Fs = this._pendingCrossTabFeatureFlagChanges.has(fs) ? fs in this.props : Ks;
          Fs === fs in this.props && Mv(ls, this.props[fs]) || (Fs ? this._setProp(fs, ls, !1) : this._deleteProp(fs, !1), Ts = !0)
        })), Ts && fs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())), Ts
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const ss = Ol._get(this._name),
            Qs = this._slotWriteState(Hv);
          let fs, Ts = !1,
            ws = !1;
          if (ss !== Qs.storageValue)
            if (df(ss)) Qs.storageValue = null;
            else {
              if (fs = yv(ss), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(fs), this._crossTabFeatureFlagIdentityMismatch) return !1;
              ws = this._mergeCrossTabFeatureFlagProperties(fs, Hv, !1), !this._splitStorage || Mv(this._partitionProps().main, fs) ? this._rememberCrossTabStorageFingerprint(fs, Hv, !0, ss) : Qs.storageValue = ss, Ts = !0
            } return this._splitStorage && rF.forEach((ss => {
            const Qs = Ol._get(this._groupEntryName(ss)),
              Ds = this._slotWriteState(ss),
              Ks = fs || {},
              ls = Ts && av.some((Qs => {
                var fs;
                return (null === (fs = pF(Qs)) || void 0 === fs ? void 0 : fs.storageGroup) === ss && Qs in Ks
              }));
            if (Qs === Ds.storageValue && !ls) return;
            if (df(Qs)) return Ds.storageValue = null, Ds.persisted = !1, void(ls && (ws = this._mergeCrossTabFeatureFlagProperties(Ks, ss, !1) || ws));
            const Fs = yv(Qs);
            ws = this._mergeCrossTabFeatureFlagProperties(Fs, ss, !1) || ws, this._rememberCrossTabStorageFingerprint(Fs, ss, !0, Qs)
          })), ws
        } catch (Ts) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(ss, Qs) {
        this._pendingCrossTabFeatureFlagChanges.set(ss, Qs);
        const fs = pF(ss);
        (null == fs ? void 0 : fs.volatile) || (this._slotWriteState((this._splitStorage ? null == fs ? void 0 : fs.storageGroup : void 0) || Hv).fingerprint = void 0, this._markGroupDirty(ss))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        av.forEach((ss => this._pendingCrossTabFeatureFlagChanges.set(ss, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const ss = Ol._get(this._name),
            Qs = yv(ss);
          this._slotWriteState(Hv).storageValue = ss, av.forEach((ss => {
            var fs;
            const Ts = this._splitStorage ? null === (fs = pF(ss)) || void 0 === fs ? void 0 : fs.storageGroup : void 0,
              ws = Ts ? Ol._get(this._groupEntryName(Ts)) : null;
            if (Ts) {
              const ss = this._slotWriteState(Ts);
              ss.storageValue = ws, ss.persisted = !df(ws)
            }
            const Ds = Ts && !df(ws) ? yv(ws) : Qs;
            ss in this.props ? this._markPendingCrossTabFeatureFlagChanges(ss, Ds[ss], this.props[ss]) : ss in Ds && this._setCrossTabFeatureFlagChangesPending(ss, !0)
          }))
        } catch (Ts) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(ss, Qs) {
        const fs = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!fs) return Qs;
        if (!0 === fs) return this.props[ss];
        if ("$active_feature_flags" === ss) {
          const Ts = new Set(Gf(Qs) ? Qs : []),
            ws = new Set(Gf(this.props[ss]) ? this.props[ss] : []);
          return fs.forEach((ss => ws.has(ss) ? Ts.add(ss) : Ts.delete(ss))), Array.from(Ts)
        }
        const Ts = Cf(Qs) ? jw({}, Qs) : {},
          ws = Cf(this.props[ss]) ? this.props[ss] : {};
        return fs.forEach((ss => {
          ss in ws ? Ts[ss] = ws[ss] : delete Ts[ss]
        })), Ts
      }
      _markPendingCrossTabFeatureFlagChanges(ss, Qs, fs) {
        if (!Bv(ss)) return;
        const Ts = this._pendingCrossTabFeatureFlagChanges.get(ss);
        if (!0 === Ts) return;
        let ws = Qs;
        if (this._splitStorageEligible) try {
          var Ds;
          const Qs = this._splitStorage ? null === (Ds = pF(ss)) || void 0 === Ds ? void 0 : Ds.storageGroup : void 0,
            fs = Qs ? this._groupEntryName(Qs) : this._name;
          ws = yv(Ol._get(fs))[ss]
        } catch (ss) {}
        const Ks = new Set(Ts || []);
        if ("$active_feature_flags" === ss) {
          if (!hf(Qs) && !Gf(Qs) || !hf(ws) && !Gf(ws) || !Gf(fs)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
          const Ts = new Set(Qs || []),
            Ds = new Set(ws || []),
            ls = new Set(fs);
          new Set([...Ts, ...ls]).forEach((ss => {
            Ts.has(ss) !== ls.has(ss) && Ks.add(ss)
          })), Ks.forEach((ss => {
            Ds.has(ss) === ls.has(ss) && Ks.delete(ss)
          }))
        } else {
          if (!Cf(fs)) return void(Mv(ws, fs) ? this._pendingCrossTabFeatureFlagChanges.delete(ss) : this._setCrossTabFeatureFlagChangesPending(ss, !0));
          {
            if (!hf(Qs) && !Cf(Qs) || hf(Qs) && kf(fs) && hf(ws)) return void this._setCrossTabFeatureFlagChangesPending(ss, !0);
            const Ts = Cf(Qs) ? Qs : {},
              Ds = Cf(ws) ? ws : {};
            new Set([...Object.keys(Ts), ...Object.keys(fs)]).forEach((ss => {
              ss in Ts == ss in fs && Mv(Ts[ss], fs[ss]) || Ks.add(ss)
            })), Ks.forEach((ss => {
              ss in Ds == ss in fs && Mv(Ds[ss], fs[ss]) && Ks.delete(ss)
            }))
          }
        }
        Ks.size ? this._setCrossTabFeatureFlagChangesPending(ss, Ks) : this._pendingCrossTabFeatureFlagChanges.delete(ss)
      }
      _saveDebounceMs() {
        var ss;
        const Qs = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return Jf(Qs) && Qs > 0 ? Qs : 0
      }
      _rememberCurrentCookieProperties(ss) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (ss) try {
            const Qs = Nl(ss, this._config.cookie_persisted_properties || []),
              fs = Gl(Qs, this._config.cookie_persisted_properties || []),
              Ts = JSON.stringify(Qs) + "|" + JSON.stringify(fs),
              ws = al._get(this._name) || void 0;
            ws && Cl(this._name, ws) === Ts && (this._lastSeenCookiePropertiesFingerprint = Ts, this._lastSeenMainCookieValue = ws)
          } catch (ss) {} else try {
            const ss = al._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = ss ? Cl(this._name, ss) : void 0, this._lastSeenMainCookieValue = ss
          } catch (ss) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(ss) {
        let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !fs || this._cookieSyncSuppressed || !ss.cookieWinsOnConflict || "localstorage+cookie" !== ss.persistence.toLowerCase()) return !1;
        try {
          Qs = al._get(this._name) || void 0
        } catch (ss) {}
        if (!Qs || Qs === this._lastSeenMainCookieValue) return !1;
        const Ts = Cl(this._name, Qs);
        let ws;
        try {
          ws = nl(JSON.parse(Qs))
        } catch (ss) {
          return !1
        }
        if ((al._get(this._name) || void 0) !== Qs) return !1;
        this._lastSeenCookiePropertiesFingerprint = Ts, this._lastSeenMainCookieValue = Qs;
        const Ds = jl(this._name, Qs),
          Ks = [...Ml, ...Ds.properties],
          as = {};
        if (Object.keys(ws).forEach((ss => {
            const Qs = ws[ss];
            (hf(Qs) || df(Qs) || "" === Qs || "$user_state" === ss && "anonymous" !== Qs && "identified" !== Qs) && (as[ss] = !0, delete ws[ss])
          })), kf(ws)) return !1;
        const ys = "distinct_id" in ws || "anonymous" === ws.$user_state || "identified" === ws.$user_state,
          ns = this.props,
          Ns = ns[Cs],
          cs = ns[NQ],
          Gs = gK({}, ns);
        [...Ml, ...ss.cookie_persisted_properties || []].forEach((ss => {
          if (-1 !== Ks.indexOf(ss) && !(ss in ws) && !as[ss] && (ys || "distinct_id" !== ss && "$user_state" !== ss)) {
            const Qs = Gs[ss];
            (Ds.isValid || -1 === Ml.indexOf(ss) || !1 !== Qs && 0 !== Qs) && delete Gs[ss]
          }
        })), this.props = gK(Gs, ws), av.forEach((ss => {
          const Qs = ss in this.props;
          ss in ns === Qs && Mv(ns[ss], this.props[ss]) || (Qs ? this._markPendingCrossTabFeatureFlagChanges(ss, ns[ss], this.props[ss]) : this._setCrossTabFeatureFlagChangesPending(ss, !0))
        })), !ys || "$user_state" in ws || "$user_state" in this.props || this._setProp(NQ, zQ);
        const ks = this.props[Cs],
          hs = this.props[NQ];
        return !ys || ks === Ns && hs === cs || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Ll._set(vv(this._name), !0), this._deleteProp(As), this._deleteProp(ls), this._deleteProp(Bs), this._deleteProp(Fs), this._deleteProp(es), this._deleteProp(Hs), this._deleteProp(Us), this._deleteProp(vs), this._deleteProp(Ms), "anonymous" !== hs || "identified" !== cs && "anonymous" !== ws.$user_state && (hf(Ns) || ks === Ns) || (ev(this.props, ws), this._deleteProp(Os)), "identified" === hs ? this.props.$user_id = ks : delete this.props.$user_id, this._deleteProp(Zs)), !0
      }
      consumeCookieIdentityChange() {
        const ss = vv(this._name),
          Qs = this._cookieIdentityChangePending || !!Ll._get(ss);
        return this._cookieIdentityChangePending = !1, Qs && Ll._remove(ss), Qs
      }
      _beginCookieSyncSuppression() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !ss || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (hf(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Hv], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          ss ? this._publishSuppressedCookieSnapshot() : hf(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(ss) {
        -1 === Fv.indexOf(ss.persistence.toLowerCase()) && (VK.critical("Unknown persistence type " + ss.persistence + "; falling back to localStorage+cookie"), ss.persistence = "localStorage+cookie");
        const Qs = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Ts = [...Ml, ...ss];
          return jw(jw({}, Ol), {}, {
            _parse(ss) {
              try {
                let Ds, Ks = {};
                try {
                  Ds = al._get(ss) || void 0, Ks = Ds ? nl(JSON.parse(Ds)) : {}
                } catch (ss) {}
                const ls = JSON.parse(Ol._get(ss) || "{}");
                let Fs;
                if (Qs) {
                  const Qs = jl(ss, Ds),
                    fs = [...Ml, ...Qs.properties],
                    vs = {};
                  Object.keys(Ks).forEach((ss => {
                    const Qs = Ks[ss];
                    df(Qs) || "" === Qs || "$user_state" === ss && "anonymous" !== Qs && "identified" !== Qs || (vs[ss] = Qs)
                  }));
                  const Us = "distinct_id" in vs || "anonymous" === vs.$user_state || "identified" === vs.$user_state;
                  if (Object.keys(vs).length > 0) {
                    var ws;
                    const ss = ls[Cs],
                      Ds = null !== (ws = ls.$user_state) && void 0 !== ws ? ws : zQ;
                    Ts.forEach((ss => {
                      if (-1 !== fs.indexOf(ss) && !(ss in Ks) && (Us || "distinct_id" !== ss && "$user_state" !== ss)) {
                        const fs = ls[ss];
                        (Qs.isValid || -1 === Ml.indexOf(ss) || !1 !== fs && 0 !== fs) && delete ls[ss]
                      }
                    })), !Us || "$user_state" in Ks || "$user_state" in ls || (ls[NQ] = zQ), !Us || ("distinct_id" in vs ? vs[Cs] : ls[Cs]) === ss && ("$user_state" in vs ? vs[NQ] : ls[NQ]) === Ds || (Al.forEach((ss => delete ls[ss])), "identified" === vs.$user_state && "distinct_id" in vs ? ls.$user_id = vs[Cs] : delete ls.$user_id, "identified" !== vs.$user_state && (delete ls[lQ], delete ls[Os]), delete ls.__alias)
                  }
                  Fs = gK(ls, vs)
                } else Fs = gK(Ks, ls);
                return fs() || Ol._set(ss, Fs), Fs
              } catch (ss) {}
              return null
            },
            _set(fs, Ts, ws, Ds, Ks, ls) {
              const Fs = Ol._set(fs, Ts, void 0, void 0, ls);
              try {
                const vs = Nl(Ts, ss);
                if (Object.keys(vs).length) {
                  if (Qs) {
                    const Qs = yl(fs),
                      Us = Gl(vs, ss);
                    if (al._set(Qs, Us, ws, Ds, Ks, ls), al._get(Qs) !== JSON.stringify(Us)) {
                      al._remove(Qs, Ds);
                      const ss = Nl(Ts);
                      return al._set(fs, ss, ws, Ds, Ks, ls), Fs
                    }
                  }
                  al._set(fs, vs, ws, Ds, Ks, ls)
                }
              } catch (ss) {
                Ol._error(ss)
              }
              return Fs
            },
            _remove(ss, Qs) {
              try {
                null == oQ || oQ.localStorage.removeItem(ss), al._remove(ss, Qs), al._remove(yl(ss), Qs)
              } catch (ss) {
                Ol._error(ss)
              }
            }
          })
        }(ss.cookie_persisted_properties || [], ss.cookieWinsOnConflict, (() => !!this._disabled));
        let fs, Ts = !1,
          ws = !1;
        const Ds = ss.persistence.toLowerCase();
        return "localstorage" === Ds && Ol._is_supported() ? (fs = Ol, ws = !0) : "localstorage+cookie" === Ds && Qs._is_supported() ? (fs = Qs, ws = !0, Ts = !0) : "sessionstorage" === Ds && Ll._is_supported() ? fs = Ll : "memory" === Ds ? fs = hl : "cookie" === Ds && al._is_supported() ? (fs = al, Ts = !0) : Qs._is_supported() ? (fs = Qs, ws = !0, Ts = !0) : al._is_supported() ? (fs = al, Ts = !0) : fs = hl, this._splitStorageEligible = ws, this._storesIdentityInCookie = Ts, fs
      }
      _groupEntryName(ss) {
        return `${this._name}__${ss}`
      }
      _resolveSplitStorage(ss) {
        return this._splitStorageEligible && !!ss.split_storage
      }
      properties() {
        const ss = {};
        return YK(this.props, ((Qs, fs) => {
          const Ts = pF(fs);
          if (!Ts || "event" === Ts.exposure) {
            var ws;
            if (null == Ts || null === (ws = Ts.shouldSkipFromEventProperties) || void 0 === ws ? void 0 : ws.call(Ts, Qs)) return;
            ss[fs] = Qs
          }
        })), ss
      }
      load() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !ss) return;
        const Qs = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          fs = Qs ? Ol._parse(this._name) : null;
        let Ts = {};
        if (Qs) try {
          Ts = nl(al._parse(this._name)), YK(Ts, ((ss, Qs) => {
            (hf(ss) || df(ss) || "" === ss) && delete Ts[Qs]
          }))
        } catch (ss) {}
        const ws = this.AA._parse(this._name);
        if (ws && (this.props = gK({}, ws)), this._splitStorage && this._loadGroupEntries(), Qs && ws) {
          var Ds, Ks;
          const ss = null == fs ? void 0 : fs[Cs],
            Qs = null !== (Ds = null == fs ? void 0 : fs.$user_state) && void 0 !== Ds ? Ds : zQ,
            ls = ws[Cs],
            Fs = null !== (Ks = ws.$user_state) && void 0 !== Ks ? Ks : zQ;
          if (ls !== ss || Fs !== Qs) {
            this._cookieIdentityChangePending = !0, this._disabled || Ll._set(vv(this._name), !0);
            const fs = gK({}, this.props);
            Al.forEach((ss => delete fs[ss])), "anonymous" !== Fs || "identified" !== Qs && "anonymous" !== Ts.$user_state && (hf(ss) || ls === ss) || (ev(fs, Ts), delete fs[Os]), this.props = fs;
            const ws = new Set;
            Al.forEach((ss => {
              var Qs;
              const fs = null === (Qs = pF(ss)) || void 0 === Qs ? void 0 : Qs.storageGroup;
              fs && ws.add(fs)
            })), ws.forEach((ss => {
              if (this._disabled) return;
              const Qs = {};
              YK(this.props, ((fs, Ts) => {
                var ws;
                (null === (ws = pF(Ts)) || void 0 === ws ? void 0 : ws.storageGroup) === ss && (Qs[Ts] = fs)
              })), kf(Qs) ? (Ol._remove(this._groupEntryName(ss)), this._slotState[ss] = {}) : Ol._set(this._groupEntryName(ss), Qs) && (this._slotState[ss] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Qs, ss)
              })
            }))
          }
        }
        Ll._get(vv(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const ss of rF) {
          const Qs = Ol._parse(this._groupEntryName(ss));
          if (Qs && !kf(Qs)) {
            const fs = this._slotWriteState(ss);
            fs.persisted = !0, this._mainCarriesGroupKey(ss) || (fs.fingerprint = this._entryFingerprint(Qs, ss)), this._groupEntryIsStale(ss, Qs) || gK(this.props, Qs)
          }
        }
      }
      _mainCarriesGroupKey(ss) {
        return Object.keys(this.props).some((Qs => {
          var fs;
          return (null === (fs = pF(Qs)) || void 0 === fs ? void 0 : fs.storageGroup) === ss
        }))
      }
      _groupEntryIsStale(ss, Qs) {
        const fs = lv[ss];
        if (!fs) return !1;
        const Ts = Qs[fs],
          ws = this.props[fs];
        return Jf(Ts) && Jf(ws) && ws > Ts
      }
      refreshKey(ss) {
        var Qs;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(ss)) return;
        const fs = this._splitStorage ? null === (Qs = pF(ss)) || void 0 === Qs ? void 0 : Qs.storageGroup : void 0,
          Ts = fs ? Ol._parse(this._groupEntryName(fs)) : this.AA._parse(this._name);
        if (Ts && ss in Ts) this._setProp(ss, Ts[ss], !1);
        else {
          if (fs) {
            const Qs = this.AA._parse(this._name);
            if (Qs && ss in Qs) return void this._setProp(ss, Qs[ss], !1)
          }
          this._deleteProp(ss, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const ss = this._saveDebounceMs();
        ss > 0 ? hf(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), ss)) : this._writeNow()
      }
      flush() {
        hf(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !ss) return;
        ss || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Ov.forEach((ss => this.refreshKey(ss))));
        const Qs = !ss && !this._storageMigrationInProgress;
        Qs || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const fs = !!Qs && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && VK.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(fs && this._crossTabFeatureFlagHandlers.forEach((ss => ss())));
        const Ts = this._writeEntry(this.AA, this._name, this.props, Hv);
        "written" === Ts && this._rememberCurrentCookieProperties(this.props), "failed" !== Ts && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), fs && this._crossTabFeatureFlagHandlers.forEach((ss => ss()))
      }
      _writeNowSplit() {
        const {
          main: ss,
          groups: Qs
        } = this._partitionProps(), fs = this._writeEntry(this.AA, this._name, ss, Hv);
        "written" === fs && this._rememberCurrentCookieProperties(ss), "failed" !== fs && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), av.forEach((ss => {
          var Qs;
          (null === (Qs = pF(ss)) || void 0 === Qs ? void 0 : Qs.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(ss)
        })));
        for (const ws of rF) {
          var Ts;
          const ss = Qs[ws];
          if (kf(ss) && !(null === (Ts = this._slotState[ws]) || void 0 === Ts ? void 0 : Ts.persisted)) {
            av.forEach((ss => {
              var Qs;
              (null === (Qs = pF(ss)) || void 0 === Qs ? void 0 : Qs.storageGroup) === ws && this._pendingCrossTabFeatureFlagChanges.delete(ss)
            }));
            continue
          }
          const fs = this._writeEntry(Ol, this._groupEntryName(ws), ss, ws);
          "failed" !== fs && av.forEach((ss => {
            const Qs = pF(ss);
            (null == Qs ? void 0 : Qs.storageGroup) !== ws || "written" !== fs && Qs.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ss)
          }))
        }
      }
      _partitionProps() {
        const ss = {},
          Qs = {
            flags: {},
            surveys: {}
          };
        return YK(this.props, ((fs, Ts) => {
          var ws;
          const Ds = null === (ws = pF(Ts)) || void 0 === ws ? void 0 : ws.storageGroup;
          Ds ? Qs[Ds][Ts] = fs : ss[Ts] = fs
        })), {
          main: ss,
          groups: Qs
        }
      }
      _entryFingerprint(ss, Qs) {
        if (Qs === Hv) return JSON.stringify(ss) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const fs = {};
        return YK(ss, ((ss, Qs) => {
          var Ts;
          fs[Qs] = (null === (Ts = pF(Qs)) || void 0 === Ts ? void 0 : Ts.volatile) ? "__volatile__" : ss
        })), JSON.stringify(fs)
      }
      _writeEntry(ss, Qs, fs, Ts) {
        const ws = this._slotWriteState(Ts);
        if (Ts !== Hv && !ws.qO && !hf(ws.fingerprint)) return "skipped";
        let Ds;
        try {
          if (Ds = this._entryFingerprint(fs, Ts), Ds === ws.fingerprint) return ws.qO = !1, "skipped"
        } catch (ss) {
          Ds = void 0
        }
        return ss._set(Qs, fs, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (ws.qO = !1, Ts !== Hv && (ws.persisted = !0), hf(Ds) || (ws.fingerprint = Ds), this._splitStorageEligible && (ws.storageValue = Ol._get(Qs)), "written") : (this._config.debug && VK.warn(`failed to persist storage entry "${Qs}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: ss = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), hf(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.AA._remove(this._name, !1), this.AA._remove(this._name, !0), !ss && this._ownsSplitStorage)
          for (const Qs of rF) Ol._remove(this._groupEntryName(Qs));
        ss ? delete this._slotState[Hv] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(ss, Qs, fs) {
        if (Cf(ss)) {
          this.syncCookieProperties(), hf(Qs) && (Qs = "None"), this._expire_days = hf(fs) ? this._default_expiry : fs;
          let Ts = !1;
          if (YK(ss, ((ss, fs) => {
              this.props.hasOwnProperty(fs) && this.props[fs] !== Qs || (this._setProp(fs, ss), Ts = !0)
            })), Ts) return this.save(), !0
        }
        return !1
      }
      register(ss, Qs) {
        if (Cf(ss)) {
          this.syncCookieProperties(), this._expire_days = hf(Qs) ? this._default_expiry : Qs;
          let fs = !1;
          if (YK(ss, ((Qs, Ts) => {
              ss.hasOwnProperty(Ts) && (this.props[Ts] !== Qs || Cf(Qs) || Gf(Qs)) && (this._setProp(Ts, Qs), fs = !0)
            })), fs) return this.save(), !0
        }
        return !1
      }
      unregister(ss) {
        this.syncCookieProperties();
        const Qs = "string" == typeof ss ? [ss] : ss;
        let fs = !1;
        for (const Ts of Qs) Ts in this.props && (this._deleteProp(Ts), fs = !0);
        fs && this.save()
      }
      update_campaign_params() {
        const ss = null == Qf ? void 0 : Qf.URL;
        if (ss === this._campaign_params_url) return;
        const Qs = PF(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          fs = !kf(XK(Qs));
        return fs && this.register(Qs), this._campaign_params_url = ss, fs ? Qs : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const ss = null == Qf ? void 0 : Qf.referrer;
          return ss ? SF(ss) : {}
        }())
      }
      update_referrer_info() {
        var ss;
        this.register_once({
          $referrer: Tv(),
          $referring_domain: (null == Qf ? void 0 : Qf.referrer) && (null === (ss = EF(Qf.referrer)) || void 0 === ss ? void 0 : ss.host) || fv
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const ss = wv(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [kQ]: this._storesIdentityInCookie ? {
            r: Uv(ss.r),
            u: ss.u ? Uv(ss.u) : void 0
          } : ss
        }, void 0)
      }
      get_initial_props() {
        const ss = {};
        YK([CQ, jQ], (Qs => {
          const fs = this.props[Qs];
          fs && YK(fs, (function(Qs, fs) {
            ss["$initial_" + Mf(fs)] = Qs
          }))
        }));
        const Qs = this.props[kQ];
        if (Qs) {
          const fs = function(ss) {
            const Qs = Dv(ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              fs = {};
            return YK(Qs, (function(ss, Qs) {
              fs[`$initial_${Mf(Qs)}`] = ss
            })), fs
          }(Qs, this._config.disable_capture_url_hashes);
          gK(ss, fs)
        }
        return ss
      }
      safe_merge(ss) {
        return YK(this.props, (function(Qs, fs) {
          fs in ss || (ss[fs] = Qs)
        })), ss
      }
      update_config(ss, Qs, fs) {
        const Ts = ss.persistence !== Qs.persistence,
          ws = !((ss, Qs) => {
            if (ss.length !== Qs.length) return !1;
            const fs = [...ss].sort(),
              Ts = [...Qs].sort();
            return fs.every(((ss, Qs) => ss === Ts[Qs]))
          })(ss.cookie_persisted_properties || [], Qs.cookie_persisted_properties || []),
          Ds = Ts || ws,
          Ks = ss.cookieWinsOnConflict !== Qs.cookieWinsOnConflict,
          ls = ss.disable_persistence || !!fs,
          Fs = !!this._disabled && !ls;
        ls || this._syncCookieProperties(Qs, Fs), this._config = ss, !ls && (Ts || ws || Ks) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(jw(jw({}, ss), {}, {
          cookie_persisted_properties: Qs.cookie_persisted_properties
        }), Fs));
        const vs = Ds || Ks ? this._buildStorage(ss) : this.AA;
        this._truncateExistingPersonInfoForCookie();
        const Us = this._resolveSplitStorage(ss),
          Hs = Ds || Us !== this._splitStorage,
          as = !ls && (Hs || ss.cross_subdomain_cookie !== this._cross_subdomain || ss.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Fs);
        this._storageMigrationInProgress = Hs;
        try {
          if (this._default_expiry = this._expire_days = ss.cookie_expiration, this.set_disabled(ls), this.set_cross_subdomain(ss.cross_subdomain_cookie), this.set_secure(ss.secure_cookie), Hs) {
            const ss = this.props;
            this.clear(), this.AA = vs, this._splitStorage = Us, this.props = ss, this.save()
          } else Ks && (this.AA = vs, ls || (delete this._slotState[Hv], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, as && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const ss = this.props[kQ];
        if (!this._storesIdentityInCookie || !Cf(ss) || "string" != typeof ss.r) return;
        const Qs = Uv(ss.r),
          fs = "string" == typeof ss.u ? Uv(ss.u) : ss.u;
        Qs === ss.r && fs === ss.u || this._setProp(kQ, jw(jw({}, ss), {}, {
          r: Qs,
          u: fs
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
      set_event_timer(ss, Qs) {
        const fs = this.props.__timers || {};
        fs[ss] = Qs, this._setProp(Is, fs), this.save()
      }
      remove_event_timer(ss) {
        const Qs = this.props.__timers || {},
          fs = Qs[ss];
        return hf(fs) || (delete Qs[ss], this._setProp(Is, Qs), this.save()), fs
      }
      get_property(ss) {
        return this.props[ss]
      }
      set_property(ss, Qs) {
        this._setProp(ss, Qs), this.save()
      }
      _setProp(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Ts;
        const ws = this.props[ss];
        this.props[ss] = Qs, fs && ("distinct_id" !== ss && "$user_state" !== ss || ws === Qs || (this._localIdentityChangePending = !0), Av(ss) && !Mv(ws, Qs) && this._metaIdentifierChangePending.add(ss), this._markPendingCrossTabFeatureFlagChanges(ss, ws, Qs), (null === (Ts = pF(ss)) || void 0 === Ts ? void 0 : Ts.volatile) || this._markGroupDirty(ss))
      }
      _deleteProp(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[ss], Qs && (Bv(ss) && this._setCrossTabFeatureFlagChangesPending(ss, !0), Av(ss) && this._metaIdentifierChangePending.add(ss), this._markGroupDirty(ss))
      }
      _markGroupDirty(ss) {
        var Qs;
        const fs = null === (Qs = pF(ss)) || void 0 === Qs ? void 0 : Qs.storageGroup;
        fs && (this._slotWriteState(fs).qO = !0)
      }
      _slotWriteState(ss) {
        return this._slotState[ss] || (this._slotState[ss] = {})
      }
    };
    const Nv = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      cv = "events",
      Gv = "cancelEvents",
      jv = "popover",
      Cv = "api",
      kv = "widget",
      hv = "survey shown",
      Zv = "survey dismissed",
      Lv = "survey sent",
      dv = "$survey_id",
      tv = "$survey_iteration",
      Jv = "$survey_last_seen_date",
      rv = "popover",
      uv = "inline";

    function Iv(ss) {
      let Qs = !0;
      return {
        dispose() {
          if (Qs) {
            Qs = !1;
            const fs = ss();
            fs && jf(fs.then) && fs.then(void 0, (() => {}))
          }
        }
      }
    }
    const pv = "product tour shown",
      xv = "$product_tour_last_seen_date",
      qv = "$product_tour_type",
      mv = EK("[RateLimiter]");
    var iv = class {
      constructor(ss) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ss => {
          const Qs = ss.text;
          if (Qs && Qs.length) try {
            (JSON.parse(Qs).quota_limited || []).forEach((ss => {
              mv.info(`${ss||"events"} is quota limited.`), this.serverLimits[ss] = (new Date).getTime() + 6e4
            }))
          } catch (ss) {
            return void mv.warn(`could not rate limit - continuing. Error: "${null==ss?void 0:ss.message}"`, {
              text: Qs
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
        var Qs, fs, Ts;
        const {
          captureEventsBurstLimit: ws,
          captureEventsPerSecond: Ds
        } = this, Ks = (new Date).getTime(), ls = null !== (Qs = null === (fs = this.instance.persistence) || void 0 === fs ? void 0 : fs.get_property("$capture_rate_limit")) && void 0 !== Qs ? Qs : {
          tokens: ws,
          last: Ks
        };
        ls.tokens += (Ks - ls.last) / 1e3 * Ds, ls.last = Ks, ls.tokens > ws && (ls.tokens = ws);
        const Fs = 1 > ls.tokens;
        if (Fs || ss || (ls.tokens = Math.max(0, ls.tokens - 1)), Fs && !ss) {
          const ss = (Jf(ls.dropped) ? ls.dropped : 0) + 1;
          ls.dropped = ss, !this.lastEventRateLimited && this._captureWarning(ss) && (ls.dropped = 0)
        }
        return this.lastEventRateLimited = Fs, null === (Ts = this.instance.persistence) || void 0 === Ts || Ts.set_property("$capture_rate_limit", ls), {
          isRateLimited: Fs,
          remainingTokens: ls.tokens
        }
      }
      _isPropertyAllowed(ss) {
        const Qs = this.instance.config.property_denylist;
        return !Gf(Qs) || !Qs.includes(ss)
      }
      _triggeringPage() {
        var ss;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == ff ? void 0 : ff.pathname)) return `${null!==(ss=ff.origin)&&void 0!==ss?ss:""}${ff.pathname}`
      }
      _captureWarning(ss) {
        var Qs, fs;
        const {
          captureEventsBurstLimit: Ts,
          captureEventsPerSecond: ws
        } = this, Ds = this._triggeringPage(), Ks = this._isPropertyAllowed("$session_id") ? null === (Qs = (fs = this.instance).get_session_id) || void 0 === Qs ? void 0 : Qs.call(fs) : void 0, ls = [`${ss} event(s) dropped since the last warning`, Ds ? `triggered on ${Ds}` : void 0, Ks ? `session ${Ks}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${ls}. Config is set to ${ws} events per second and ${Ts} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(ss) {
        const Qs = this.serverLimits[ss || "events"] || !1;
        return !1 !== Qs && (new Date).getTime() < Qs
      }
    };
    const Vv = EK("[RemoteConfig]");
    var Ev = class {
      constructor(ss) {
        this._instance = ss
      }
      get remoteConfig() {
        var ss;
        return null === (ss = vf._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.config
      }
      _loadRemoteConfigJs(ss) {
        var Qs, fs, Ts;
        (null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs ? void 0 : Qs.loadExternalDependency) ? null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (Ts = fs.loadExternalDependency) || void 0 === Ts || Ts.call(fs, this._instance, "remote-config", (() => ss(this.remoteConfig))): ss()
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
          if (this.remoteConfig) return Vv.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Vv.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((ss => {
            if (!ss) return Vv.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ss => {
              this._onRemoteConfig(ss.json, ss)
            }));
            this._onRemoteConfig(ss)
          }))
        } catch (Ts) {
          Vv.error("Error loading remote config", Ts), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(ss, Qs) {
        !ss && Qs && (0 === Qs.statusCode ? Qs.error || Vv.warn("Failed to fetch remote config from PostHog.") : Vv.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(ss ? {
            ok: !0,
            config: ss
          } : {
            ok: !1
          })
        } catch (ss) {
          Vv.error("Error applying remote config", ss)
        }
        if (!1 !== (null == ss ? void 0 : ss.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var fs;
          null === (fs = this._instance.featureFlags) || void 0 === fs || fs.ensureFlagsLoaded()
        } catch (ss) {
          Vv.error("Error loading feature flags", ss)
        }
      }
    };
    var zv = Uint8Array,
      Yv = Uint16Array,
      gv = Uint32Array,
      bv = new zv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Wv = new zv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Xv = new zv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Rv = function(ss, Qs) {
        for (var fs = new Yv(31), Ts = 0; 31 > Ts; ++Ts) fs[Ts] = Qs += 1 << ss[Ts - 1];
        var ws = new gv(fs[30]);
        for (Ts = 1; 30 > Ts; ++Ts)
          for (var Ds = fs[Ts]; fs[Ts + 1] > Ds; ++Ds) ws[Ds] = Ds - fs[Ts] << 5 | Ts;
        return [fs, ws]
      },
      Pv = Rv(bv, 2),
      ov = Pv[1];
    Pv[0][28] = 258, ov[258] = 28;
    for (var Sv = Rv(Wv, 0)[1], sU = new Yv(32768), QU = 0; 32768 > QU; ++QU) {
      var fU = (43690 & QU) >>> 1 | (21845 & QU) << 1;
      sU[QU] = ((65280 & (fU = (61680 & (fU = (52428 & fU) >>> 2 | (13107 & fU) << 2)) >>> 4 | (3855 & fU) << 4)) >>> 8 | (255 & fU) << 8) >>> 1
    }
    var TU = function(ss, Qs, fs) {
        for (var Ts = ss.length, ws = 0, Ds = new Yv(Qs); Ts > ws; ++ws) ++Ds[ss[ws] - 1];
        var Ks, ls = new Yv(Qs);
        for (ws = 0; Qs > ws; ++ws) ls[ws] = ls[ws - 1] + Ds[ws - 1] << 1;
        if (fs) {
          Ks = new Yv(1 << Qs);
          var Fs = 15 - Qs;
          for (ws = 0; Ts > ws; ++ws)
            if (ss[ws])
              for (var vs = ws << 4 | ss[ws], Us = Qs - ss[ws], Hs = ls[ss[ws] - 1]++ << Us, as = Hs | (1 << Us) - 1; as >= Hs; ++Hs) Ks[sU[Hs] >>> Fs] = vs
        } else
          for (Ks = new Yv(Ts), ws = 0; Ts > ws; ++ws) Ks[ws] = sU[ls[ss[ws] - 1]++] >>> 15 - ss[ws];
        return Ks
      },
      wU = new zv(288);
    for (QU = 0; 144 > QU; ++QU) wU[QU] = 8;
    for (QU = 144; 256 > QU; ++QU) wU[QU] = 9;
    for (QU = 256; 280 > QU; ++QU) wU[QU] = 7;
    for (QU = 280; 288 > QU; ++QU) wU[QU] = 8;
    var DU = new zv(32);
    for (QU = 0; 32 > QU; ++QU) DU[QU] = 5;
    var KU = TU(wU, 9, 0),
      lU = TU(DU, 5, 0),
      FU = function(ss) {
        return (ss / 8 | 0) + (7 & ss && 1)
      },
      vU = function(ss, Qs, fs) {
        (null == Qs || 0 > Qs) && (Qs = 0), (null == fs || fs > ss.length) && (fs = ss.length);
        var Ts = new(ss instanceof Yv ? Yv : ss instanceof gv ? gv : zv)(fs - Qs);
        return Ts.set(ss.subarray(Qs, fs)), Ts
      },
      UU = function(ss, Qs, fs) {
        var Ts = Qs / 8 | 0;
        ss[Ts] |= fs <<= 7 & Qs, ss[Ts + 1] |= fs >>> 8
      },
      HU = function(ss, Qs, fs) {
        var Ts = Qs / 8 | 0;
        ss[Ts] |= fs <<= 7 & Qs, ss[Ts + 1] |= fs >>> 8, ss[Ts + 2] |= fs >>> 16
      },
      aU = function(ss, Qs) {
        for (var fs = [], Ts = 0; ss.length > Ts; ++Ts) ss[Ts] && fs.push({
          s: Ts,
          f: ss[Ts]
        });
        var ws = fs.length,
          Ds = fs.slice();
        if (!ws) return [new zv(0), 0];
        if (1 == ws) {
          var Ks = new zv(fs[0].s + 1);
          return Ks[fs[0].s] = 1, [Ks, 1]
        }
        fs.sort((function(ss, Qs) {
          return ss.f - Qs.f
        })), fs.push({
          s: -1,
          f: 25001
        });
        var ls = fs[0],
          Fs = fs[1],
          vs = 0,
          Us = 1,
          Hs = 2;
        for (fs[0] = {
            s: -1,
            f: ls.f + Fs.f,
            l: ls,
            r: Fs
          }; Us != ws - 1;) ls = fs[fs[Hs].f > fs[vs].f ? vs++ : Hs++], Fs = fs[vs != Us && fs[Hs].f > fs[vs].f ? vs++ : Hs++], fs[Us++] = {
          s: -1,
          f: ls.f + Fs.f,
          l: ls,
          r: Fs
        };
        var as = Ds[0].s;
        for (Ts = 1; ws > Ts; ++Ts) Ds[Ts].s > as && (as = Ds[Ts].s);
        var Bs = new Yv(as + 1),
          Os = BU(fs[Us - 1], Bs, 0);
        if (Os > Qs) {
          Ts = 0;
          var As = 0,
            Ms = Os - Qs,
            ys = 1 << Ms;
          for (Ds.sort((function(ss, Qs) {
              return Bs[Qs.s] - Bs[ss.s] || ss.f - Qs.f
            })); ws > Ts; ++Ts) {
            var es = Ds[Ts].s;
            if (Qs >= Bs[es]) break;
            As += ys - (1 << Os - Bs[es]), Bs[es] = Qs
          }
          for (As >>>= Ms; As > 0;) {
            var ns = Ds[Ts].s;
            Qs > Bs[ns] ? As -= 1 << Qs - Bs[ns]++ - 1 : ++Ts
          }
          for (; Ts >= 0 && As; --Ts) {
            var Ns = Ds[Ts].s;
            Bs[Ns] == Qs && (--Bs[Ns], ++As)
          }
          Os = Qs
        }
        return [new zv(Bs), Os]
      },
      BU = function(ss, Qs, fs) {
        return -1 == ss.s ? Math.max(BU(ss.l, Qs, fs + 1), BU(ss.r, Qs, fs + 1)) : Qs[ss.s] = fs
      },
      OU = function(ss) {
        for (var Qs = ss.length; Qs && !ss[--Qs];);
        for (var fs = new Yv(++Qs), Ts = 0, ws = ss[0], Ds = 1, Ks = function(ss) {
            fs[Ts++] = ss
          }, ls = 1; Qs >= ls; ++ls)
          if (ss[ls] == ws && ls != Qs) ++Ds;
          else {
            if (!ws && Ds > 2) {
              for (; Ds > 138; Ds -= 138) Ks(32754);
              Ds > 2 && (Ks(Ds > 10 ? Ds - 11 << 5 | 28690 : Ds - 3 << 5 | 12305), Ds = 0)
            } else if (Ds > 3) {
              for (Ks(ws), --Ds; Ds > 6; Ds -= 6) Ks(8304);
              Ds > 2 && (Ks(Ds - 3 << 5 | 8208), Ds = 0)
            }
            for (; Ds--;) Ks(ws);
            Ds = 1, ws = ss[ls]
          } return [fs.subarray(0, Ts), Qs]
      },
      AU = function(ss, Qs) {
        for (var fs = 0, Ts = 0; Qs.length > Ts; ++Ts) fs += ss[Ts] * Qs[Ts];
        return fs
      },
      MU = function(ss, Qs, fs) {
        var Ts = fs.length,
          ws = FU(Qs + 2);
        ss[ws] = 255 & Ts, ss[ws + 1] = Ts >>> 8, ss[ws + 2] = 255 ^ ss[ws], ss[ws + 3] = 255 ^ ss[ws + 1];
        for (var Ds = 0; Ts > Ds; ++Ds) ss[ws + Ds + 4] = fs[Ds];
        return 8 * (ws + 4 + Ts)
      },
      yU = function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        UU(Qs, Us++, fs), ++ws[256];
        for (var Hs = aU(ws, 15), as = Hs[0], Bs = Hs[1], Os = aU(Ds, 15), As = Os[0], Ms = Os[1], ys = OU(as), es = ys[0], ns = ys[1], Ns = OU(As), cs = Ns[0], Gs = Ns[1], Cs = new Yv(19), ks = 0; es.length > ks; ++ks) Cs[31 & es[ks]]++;
        for (ks = 0; cs.length > ks; ++ks) Cs[31 & cs[ks]]++;
        for (var hs = aU(Cs, 7), Zs = hs[0], Ls = hs[1], ds = 19; ds > 4 && !Zs[Xv[ds - 1]]; --ds);
        var ts, rs, us, Is, ps = vs + 5 << 3,
          xs = AU(ws, wU) + AU(Ds, DU) + Ks,
          qs = AU(ws, as) + AU(Ds, As) + Ks + 14 + 3 * ds + AU(Cs, Zs) + (2 * Cs[16] + 3 * Cs[17] + 7 * Cs[18]);
        if (xs >= ps && qs >= ps) return MU(Qs, Us, ss.subarray(Fs, Fs + vs));
        if (UU(Qs, Us, 1 + (xs > qs)), Us += 2, xs > qs) {
          ts = TU(as, Bs, 0), rs = as, us = TU(As, Ms, 0), Is = As;
          var ms = TU(Zs, Ls, 0);
          for (UU(Qs, Us, ns - 257), UU(Qs, Us + 5, Gs - 1), UU(Qs, Us + 10, ds - 4), Us += 14, ks = 0; ds > ks; ++ks) UU(Qs, Us + 3 * ks, Zs[Xv[ks]]);
          Us += 3 * ds;
          for (var is = [es, cs], Vs = 0; 2 > Vs; ++Vs) {
            var Es = is[Vs];
            for (ks = 0; Es.length > ks; ++ks) UU(Qs, Us, ms[zs = 31 & Es[ks]]), Us += Zs[zs], zs > 15 && (UU(Qs, Us, Es[ks] >>> 5 & 127), Us += Es[ks] >>> 12)
          }
        } else ts = KU, rs = wU, us = lU, Is = DU;
        for (ks = 0; ls > ks; ++ks)
          if (Ts[ks] > 255) {
            var zs;
            HU(Qs, Us, ts[257 + (zs = Ts[ks] >>> 18 & 31)]), Us += rs[zs + 257], zs > 7 && (UU(Qs, Us, Ts[ks] >>> 23 & 31), Us += bv[zs]);
            var Ys = 31 & Ts[ks];
            HU(Qs, Us, us[Ys]), Us += Is[Ys], Ys > 3 && (HU(Qs, Us, Ts[ks] >>> 5 & 8191), Us += Wv[Ys])
          } else HU(Qs, Us, ts[Ts[ks]]), Us += rs[Ts[ks]];
        return HU(Qs, Us, ts[256]), Us + rs[256]
      },
      eU = new gv([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      nU = (new zv(0), function() {
        for (var ss = new gv(256), Qs = 0; 256 > Qs; ++Qs) {
          for (var fs = Qs, Ts = 9; --Ts;) fs = (1 & fs && 3988292384) ^ fs >>> 1;
          ss[Qs] = fs
        }
        return ss
      }()),
      NU = function(ss, Qs, fs) {
        for (; fs; ++Qs) ss[Qs] = fs, fs >>>= 8
      };
    const cU = !!wf || !!Tf,
      GU = new WeakMap,
      jU = "text/plain";
    let CU = 0,
      kU = !1;
    const hU = (ss, Qs) => {
        const [fs, Ts] = ss.split("#"), [ws, Ds] = fs.split("?");
        if (!Ds) return ss;
        const Ks = Ds.split("&").filter((ss => ss.split("=")[0] !== Qs)).join("&");
        return `${ws}${Ks?`?${Ks}`:""}${Ts?`#${Ts}`:""}`
      },
      ZU = function(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Ts;
        const [ws, Ds] = ss.split("?"), Ks = jw({}, Qs), ls = null !== (Ts = null == Ds ? void 0 : Ds.split("&").map((ss => {
          var Qs;
          const [Ts, ws] = ss.split("="), Ds = fs && null !== (Qs = Ks[Ts]) && void 0 !== Qs ? Qs : ws;
          return delete Ks[Ts], `${Ts}=${Ds}`
        }))) && void 0 !== Ts ? Ts : [], Fs = function(ss) {
          let Qs, fs, Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ws = [];
          return YK(ss, (function(ss, Ts) {
            hf(ss) || hf(Ts) || "undefined" === Ts || (Qs = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), fs = encodeURIComponent(Ts), ws[ws.length] = fs + "=" + Qs)
          })), ws.join(Ts)
        }(Ks);
        return Fs && ls.push(Fs), ls.length > 0 ? `${ws}?${ls.join("&")}` : ws
      },
      LU = ss => {
        if (ss._encodedBody) return ss._encodedBody;
        const {
          data: Qs,
          compression: fs
        } = ss;
        if (!Qs) return;
        if (fs === Nv.GZipJS) {
          const ss = function(ss, Qs) {
            void 0 === Qs && (Qs = {});
            var fs = function() {
                var ss = 4294967295;
                return {
                  p(Qs) {
                    for (var fs = ss, Ts = 0; Qs.length > Ts; ++Ts) fs = nU[255 & fs ^ Qs[Ts]] ^ fs >>> 8;
                    ss = fs
                  },
                  d: () => 4294967295 ^ ss
                }
              }(),
              Ts = ss.length;
            fs.p(ss);
            var ws, Ds, Ks, ls, Fs = (ls = 10 + ((ws = Qs).filename && ws.filename.length + 1 || 0), function(ss, Qs, fs, Ts, ws, Ds) {
                var Ks = ss.length,
                  ls = new zv(Ts + Ks + 5 * (1 + Math.floor(Ks / 7e3)) + 8),
                  Fs = ls.subarray(Ts, ls.length - 8),
                  vs = 0;
                if (!Qs || 8 > Ks)
                  for (var Us = 0; Ks >= Us; Us += 65535) {
                    var Hs = Us + 65535;
                    Ks > Hs ? vs = MU(Fs, vs, ss.subarray(Us, Hs)) : (Fs[Us] = Ds, vs = MU(Fs, vs, ss.subarray(Us, Ks)))
                  } else {
                    for (var as = eU[Qs - 1], Bs = as >>> 13, Os = 8191 & as, As = (1 << fs) - 1, Ms = new Yv(32768), ys = new Yv(As + 1), es = Math.ceil(fs / 3), ns = 2 * es, Ns = function(Qs) {
                        return (ss[Qs] ^ ss[Qs + 1] << es ^ ss[Qs + 2] << ns) & As
                      }, cs = new gv(25e3), Gs = new Yv(288), Cs = new Yv(32), ks = 0, hs = 0, Zs = (Us = 0, 0), Ls = 0, ds = 0; Ks > Us; ++Us) {
                      var ts = Ns(Us),
                        rs = 32767 & Us,
                        us = ys[ts];
                      if (Ms[rs] = us, ys[ts] = rs, Us >= Ls) {
                        var Is = Ks - Us;
                        if ((ks > 7e3 || Zs > 24576) && Is > 423) {
                          vs = yU(ss, Fs, 0, cs, Gs, Cs, hs, Zs, ds, Us - ds, vs), Zs = ks = hs = 0, ds = Us;
                          for (var ps = 0; 286 > ps; ++ps) Gs[ps] = 0;
                          for (ps = 0; 30 > ps; ++ps) Cs[ps] = 0
                        }
                        var xs = 2,
                          qs = 0,
                          ms = Os,
                          is = rs - us & 32767;
                        if (Is > 2 && ts == Ns(Us - is))
                          for (var Vs = Math.min(Bs, Is) - 1, Es = Math.min(32767, Us), zs = Math.min(258, Is); Es >= is && --ms && rs != us;) {
                            if (ss[Us + xs] == ss[Us + xs - is]) {
                              for (var Ys = 0; zs > Ys && ss[Us + Ys] == ss[Us + Ys - is]; ++Ys);
                              if (Ys > xs) {
                                if (xs = Ys, qs = is, Ys > Vs) break;
                                var gs = Math.min(is, Ys - 2),
                                  bs = 0;
                                for (ps = 0; gs > ps; ++ps) {
                                  var Ws = Us - is + ps + 32768 & 32767,
                                    Xs = Ws - Ms[Ws] + 32768 & 32767;
                                  Xs > bs && (bs = Xs, us = Ws)
                                }
                              }
                            }
                            is += (rs = us) - (us = Ms[rs]) + 32768 & 32767
                          }
                        if (qs) {
                          cs[Zs++] = 268435456 | ov[xs] << 18 | Sv[qs];
                          var Rs = 31 & ov[xs],
                            Ps = 31 & Sv[qs];
                          hs += bv[Rs] + Wv[Ps], ++Gs[257 + Rs], ++Cs[Ps], Ls = Us + xs, ++ks
                        } else cs[Zs++] = ss[Us], ++Gs[ss[Us]]
                      }
                    }
                    vs = yU(ss, Fs, Ds, cs, Gs, Cs, hs, Zs, ds, Us - ds, vs)
                  }
                return vU(ls, 0, Ts + FU(vs) + 8)
              }(Ds = ss, null == (Ks = Qs).level ? 6 : Ks.level, null == Ks.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ds.length)))) : 12 + Ks.mem, ls, 0, !0)),
              vs = Fs.length;
            return function(ss, Qs) {
              var fs = Qs.filename;
              if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > Qs.level ? 4 : 9 == Qs.level ? 2 : 0, ss[9] = 3, 0 != Qs.mtime && NU(ss, 4, Math.floor(new Date(Qs.mtime || Date.now()) / 1e3)), fs) {
                ss[3] = 8;
                for (var Ts = 0; fs.length >= Ts; ++Ts) ss[Ts + 10] = fs.charCodeAt(Ts)
              }
            }(Fs, Qs), NU(Fs, vs - 8, fs.d()), NU(Fs, vs - 4, Ts), Fs
          }(function(ss) {
            var Qs = ss.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
            for (var fs = new zv(ss.length + (ss.length >>> 1)), Ts = 0, ws = function(ss) {
                fs[Ts++] = ss
              }, Ds = 0; Qs > Ds; ++Ds) {
              if (Ts + 5 > fs.length) {
                var Ks = new zv(Ts + 8 + (Qs - Ds << 1));
                Ks.set(fs), fs = Ks
              }
              var ls = ss.charCodeAt(Ds);
              128 > ls ? ws(ls) : 2048 > ls ? (ws(192 | ls >>> 6), ws(128 | 63 & ls)) : ls > 55295 && 57344 > ls ? (ws(240 | (ls = 65536 + (1047552 & ls) | 1023 & ss.charCodeAt(++Ds)) >>> 18), ws(128 | ls >>> 12 & 63), ws(128 | ls >>> 6 & 63), ws(128 | 63 & ls)) : (ws(224 | ls >>> 12), ws(128 | ls >>> 6 & 63), ws(128 | 63 & ls))
            }
            return vU(fs, 0, Ts)
          }(VF(Qs)), {
            mtime: 0
          });
          return {
            contentType: jU,
            body: ss.buffer.slice(ss.byteOffset, ss.byteOffset + ss.byteLength),
            estimatedSize: ss.byteLength
          }
        }
        if (fs === Nv.Base64) {
          const ss = function(ss) {
              return ss ? btoa(encodeURIComponent(ss).replace(/%([0-9A-F]{2})/g, ((ss, Qs) => String.fromCharCode(parseInt(Qs, 16))))) : ss
            }(VF(Qs)),
            fs = (ss => "data=" + encodeURIComponent("string" == typeof ss ? ss : VF(ss)))(ss);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: fs,
            estimatedSize: new Blob([fs]).size
          }
        }
        const Ts = VF(Qs);
        return {
          contentType: "application/json",
          body: Ts,
          estimatedSize: new Blob([Ts]).size
        }
      },
      dU = ss => {
        const Qs = () => "sendBeacon" === ss.transport ? {
          url: ZU(ss.url, {
            compression: Nv.Base64
          }),
          encodedBody: LU(jw(jw({}, ss), {}, {
            compression: Nv.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: hU(ss.url, "compression"),
          encodedBody: LU(jw(jw({}, ss), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let fs;
        try {
          fs = LU(ss)
        } catch (fs) {
          if (jD(ss.compression, zF(ss.url, "compression"))) return VK.error("Failed to gzip request body, sending uncompressed payload", fs), Qs();
          throw fs
        }
        return fs && jD(ss.compression, zF(ss.url, "compression")) && !((Ts = fs.body) instanceof ArrayBuffer ? GD(new Uint8Array(Ts)) : ArrayBuffer.isView(Ts) && GD(new Uint8Array(Ts.buffer, Ts.byteOffset, Ts.byteLength))) ? (kU = !0, Qs()) : {
          url: ss.url,
          encodedBody: fs
        };
        var Ts
      },
      tU = ss => {
        try {
          return dU(ss)
        } catch (Ds) {
          var Qs;
          return VK.error(Ds), void(null === (Qs = ss.callback) || void 0 === Qs || Qs.call(ss, {
            statusCode: 0,
            error: Ds
          }))
        }
      },
      JU = function() {
        var ss = Wf((function*(ss) {
          const Qs = yield function(ss) {
            return dD.apply(this, arguments)
          }(VF(ss.data), Ds.DEBUG, {
            rethrow: !0
          });
          if (!Qs) return ss;
          const fs = yield Qs.arrayBuffer();
          return jw(jw({}, ss), {}, {
            _encodedBody: {
              contentType: jU,
              body: fs,
              estimatedSize: fs.byteLength
            }
          })
        }));
        return function(Qs) {
          return ss.apply(this, arguments)
        }
      }(),
      rU = /Failed to fetch|NetworkError|Load failed/i,
      uU = ss => "TypeError" === (null == ss ? void 0 : ss.name) && rU.test((null == ss ? void 0 : ss.message) || ""),
      IU = ss => {
        try {
          const Qs = function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof ss || !ss) return;
            const fs = ss.trim(),
              Ts = /^\d+\s*,/.test(fs) ? fs.slice(0, fs.indexOf(",")).trim() : fs;
            if (/^\d+$/.test(Ts)) {
              const ss = 1e3 * Math.min(Number(Ts), 300);
              return ss > 0 ? ss : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Ts)) return;
            const ws = /^\w{3} \w{3} /.test(Ts) ? Ts + " GMT" : Ts,
              Ds = Date.parse(ws) - Qs;
            return Number.isFinite(Ds) && Ds > 0 ? Math.min(Ds, vw) : void 0
          }(ss());
          return hf(Qs) ? void 0 : Math.min(Qs, 3e4)
        } catch (ss) {
          return
        }
      },
      pU = ss => {
        const Qs = tU(ss);
        if (!Qs) return;
        const fs = new wf;
        GU.set(fs, !0);
        const {
          url: Ts,
          encodedBody: ws
        } = Qs;
        fs.open(ss.method || "GET", Ts, !0);
        const {
          contentType: Ds,
          body: Ks
        } = null != ws ? ws : {};
        YK(ss.headers, (function(ss, Qs) {
          fs.setRequestHeader(Qs, ss)
        })), Ds && fs.setRequestHeader("Content-Type", Ds), ss.timeout && (fs.timeout = ss.timeout), fs.onreadystatechange = () => {
          if (4 === fs.readyState) {
            var Qs;
            const Ts = {
              statusCode: fs.status,
              text: fs.responseText
            };
            if (200 === fs.status) try {
              Ts.json = JSON.parse(fs.responseText)
            } catch (ss) {}
            null === (Qs = ss.callback) || void 0 === Qs || Qs.call(ss, Ts, IU((() => fs.getResponseHeader("Retry-After"))))
          }
        }, fs.send(Ks)
      },
      xU = ss => {
        const Qs = tU(ss);
        if (!Qs) return;
        const {
          url: fs,
          encodedBody: Ts
        } = Qs, {
          contentType: ws,
          body: Ds,
          estimatedSize: Ks
        } = null != Ts ? Ts : {}, ls = new Headers;
        YK(ss.headers, (function(ss, Qs) {
          ls.append(Qs, ss)
        })), ws && ls.append("Content-Type", ws);
        let Fs = null,
          vs = !1;
        if (Df) {
          const Qs = new Df;
          Fs = {
            signal: Qs.signal,
            timeout: setTimeout((() => {
              vs = !0;
              try {
                Qs.abort(Bw("AbortError", "PostHog request timed out" + ((fs = ss.timeout) ? ` after ${fs}ms` : "")))
              } catch (ss) {
                Hs(ss)
              }
              var fs
            }), ss.timeout)
          }
        }
        let Us = !1;
        const Hs = Qs => {
          var fs;
          Us || (Us = !0, vs && "AbortError" === (null == Qs ? void 0 : Qs.name) || uU(Qs) ? VK.warn(Qs) : VK.error(Qs), null === (fs = ss.callback) || void 0 === fs || fs.call(ss, {
            statusCode: 0,
            error: Qs
          }))
        };
        let as = 0;
        const Bs = () => {
          CU -= as, as = 0, Fs && clearTimeout(Fs.timeout)
        };
        try {
          const Qs = jw({
              method: (null == ss ? void 0 : ss.method) || "GET",
              headers: ls,
              referrerPolicy: "strict-origin",
              body: Ds,
              signal: null == Fs ? void 0 : Fs.signal
            }, ss.fetchOptions),
            Ts = null != Ks ? Ks : hf(Ds) ? 0 : void 0;
          Qs.keepalive = "POST" === Qs.method && !ss._keepaliveDisabled && !1 !== Qs.keepalive && Qs.body === Ds && !hf(Ts) && Ts >= 0 && 52428.8 > CU + Ts, Qs.keepalive && (as = Ts, CU += as), Tf(fs, Qs).then((Qs => Qs.text().then((fs => {
            var Ts;
            if (Us) return;
            const ws = {
              statusCode: Qs.status,
              text: fs
            };
            if (200 === Qs.status) try {
              ws.json = JSON.parse(fs)
            } catch (ss) {
              VK.error(ss)
            }
            Us = !0, Bs(), null === (Ts = ss.callback) || void 0 === Ts || Ts.call(ss, ws, IU((() => Qs.headers.get("Retry-After"))))
          })))).catch((ss => {
            Bs(), Hs(ss)
          })).finally(Bs)
        } catch (ss) {
          Bs(), Hs(ss)
        }
      },
      qU = ss => {
        try {
          var Qs;
          const {
            url: fs,
            encodedBody: Ts
          } = dU(ss), {
            contentType: ws,
            body: Ds,
            estimatedSize: Ks
          } = null != Ts ? Ts : {};
          if (!Ds) return;
          const ls = Ds instanceof Blob ? Ds : new Blob([Ds], {
            type: ws
          });
          if (sf.sendBeacon(fs, ls)) return;
          const Fs = Gf(ss.data) ? ss.data : null === (Qs = ss.data) || void 0 === Qs ? void 0 : Qs.batch;
          if (Gf(Fs) && Fs.length > 1 && (null != Ks ? Ks : 0) > 16384) {
            const Qs = Math.ceil(Fs.length / 2),
              fs = Qs => Gf(ss.data) ? Qs : jw(jw({}, ss.data), {}, {
                batch: Qs
              });
            return qU(jw(jw({}, ss), {}, {
              data: fs(Fs.slice(0, Qs))
            })), void qU(jw(jw({}, ss), {}, {
              data: fs(Fs.slice(Qs))
            }))
          }
          VK.warn(`Beacon of ~${null!=Ks?Ks:0} bytes was rejected by the browser, falling back to ${Tf?"fetch":"XHR"}`), Tf ? xU(jw(jw({}, ss), {}, {
            _keepaliveDisabled: !0
          })) : pU(ss)
        } catch (ss) {
          VK.warn("Beacon send failed", ss)
        }
      },
      mU = (ss, Qs, fs, Ts) => {
        const ws = "query" === Ts ? "POST" === Qs ? "sent_at" : "_" : void 0;
        return ZU(fs === Nv.GZipJS ? hU(ss, "compression") : ss, jw(jw({}, ws ? {
          [ws]: Date.now().toString()
        } : {}), fs === Nv.GZipJS ? {} : {
          compression: fs
        }))
      },
      iU = (() => {
        const ss = [];
        return Tf && ss.push({
          transport: "fetch",
          method: xU
        }), wf && ss.push({
          transport: "XHR",
          method: pU
        }), (null == sf ? void 0 : sf.sendBeacon) && ss.push({
          transport: "sendBeacon",
          method: qU
        }), ss
      })();
    let VU = !cU && -1 === (null == lf ? void 0 : lf.indexOf("MSIE")) && -1 === (null == lf ? void 0 : lf.indexOf("Mozilla"));

    function EU(ss, Qs, fs) {
      var Ts, ws, Ds;
      fs && (Qs = jw(jw({}, Qs), {}, {
        callback: ss => fs(ss)
      })), ss.__loaded ? VU ? ss.__request_queue.push(Qs) : ss.rateLimiter.isServerRateLimited(Qs.batchKey) ? Qs.fireCallbackOnDrop && (null === (ws = Qs.callback) || void 0 === ws || ws.call(Qs, {
        statusCode: 429
      })) : (Qs.transport = Qs.transport || ss.config.api_transport, Qs.headers = jw(jw({}, ss.config.request_headers), Qs.headers), Qs.compression = "best-available" === Qs.compression ? null !== (Ts = ss.compression) && void 0 !== Ts ? Ts : Qs.compressionFallback : Qs.compression, (hf(ss.config.disable_beacon) ? ss.config.__preview_disable_beacon : ss.config.disable_beacon) && (Qs.disableTransport = ["sendBeacon"]), Qs.fetchOptions = Qs.fetchOptions || ss.config.fetch_options, ((ss, Qs) => {
        var fs, Ts, ws;
        const Ds = jw(jw({}, ss), {}, {
          callback: null != Qs ? Qs : Qs => {
            var fs;
            return null === (fs = ss.callback) || void 0 === fs ? void 0 : fs.call(ss, Qs)
          }
        });
        Ds.timeout = Ds.timeout || 6e4;
        const Ks = null !== (fs = Ds.transport) && void 0 !== fs ? fs : "fetch";
        "sendBeacon" === Ks && hf(Ds.compression) && Ds.data && (Ds.compression = Nv.Base64), "POST" === Ds.method && Ds.data && ("capture-body" === Ds.timestampMode ? Ds.data = (ss => {
          var Qs, fs;
          const Ts = (Gf(ss) ? ss : [ss]).map((ss => jw(jw({}, ss), ss.timestamp instanceof Date && !isNaN(ss.timestamp.getTime()) ? {
              timestamp: ss.timestamp.toISOString()
            } : {}))),
            ws = Ts[0];
          return {
            api_key: null !== (Qs = null == ws || null === (fs = ws.properties) || void 0 === fs ? void 0 : fs.token) && void 0 !== Qs ? Qs : null == ws ? void 0 : ws.token,
            batch: Ts,
            sent_at: (new Date).toISOString()
          }
        })(Ds.data) : "body" === Ds.timestampMode && (Ds.data = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Gf(ss) ? ss.map((ss => jw(jw({}, ss), {}, {
            sent_at: Qs
          }))) : jw(jw({}, ss), {}, {
            sent_at: Qs
          })
        }(Ds.data))), Ds.url = mU(Ds.url, Ds.method, Ds.compression, Ds.timestampMode);
        const ls = iU.filter((ss => !Ds.disableTransport || !ss.transport || !Ds.disableTransport.includes(ss.transport))),
          Fs = null !== (Ts = null === (ws = function(ss, Qs) {
            for (let fs = 0; ss.length > fs; fs++)
              if (Qs(ss[fs])) return ss[fs]
          }(ls, (ss => ss.transport === Ks))) || void 0 === ws ? void 0 : ws.method) && void 0 !== Ts ? Ts : ls[0].method;
        if (!Fs) throw new Error("No available transport method");
        const vs = ss => {
          try {
            Fs(ss)
          } catch (ss) {
            var Qs;
            uU(ss) ? VK.warn(ss) : VK.error(ss), null === (Qs = Ds.callback) || void 0 === Qs || Qs.call(Ds, {
              statusCode: 0,
              error: ss
            })
          }
        };
        "sendBeacon" !== Ks && !Ds.preferSyncCompression && Ds.data && Ds.compression === Nv.GZipJS && Kf && "undefined" != typeof Promise && !kU ? JU(Ds).then((ss => {
          vs(ss)
        })).catch((Qs => {
          if (CD(Qs)) return kU = !0, void vs(jw(jw({}, Ds), {}, {
            compression: void 0,
            url: mU(ss.url, ss.method, void 0, ss.timestampMode)
          }));
          (ss => {
            if (!ss || "object" != typeof ss) return !1;
            const Qs = "name" in ss ? String(ss.name) : "";
            return CD(ss) || Qs === cD
          })(Qs) && (kU = !0), vs(Ds)
        })) : vs(Ds)
      })(Qs, ((Ts, ws) => {
        var Ds, Ks, ls;
        ss.rateLimiter.checkForLimiting(Ts), 400 > Ts.statusCode || null === (Ds = (Ks = ss.config).on_request_error) || void 0 === Ds || Ds.call(Ks, Ts), fs ? fs(Ts, ws) : null === (ls = Qs.callback) || void 0 === ls || ls.call(Qs, Ts)
      }))) : Qs.fireCallbackOnDrop && (null === (Ds = Qs.callback) || void 0 === Ds || Ds.call(Qs, {
        statusCode: 0
      }))
    }
    var zU = class {
      constructor(ss, Qs) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = of((null == Qs ? void 0 : Qs.flush_interval_ms) || 3e3, 250, 5e3, VK.createLogger("flush interval"), 3e3), this._sendRequest = ss
      }
      enqueue(ss) {
        this._queue.push(ss), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const ss = this._queue.length > 0 ? this._formatQueue() : {},
          Qs = Object.values(ss);
        [...Qs.filter((ss => 0 === ss.url.indexOf("/e"))), ...Qs.filter((ss => 0 !== ss.url.indexOf("/e")))].map((ss => {
          this._sendRequestSafely(jw(jw({}, ss), {}, {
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
          for (const Qs in ss) this._sendRequestSafely(ss[Qs])
        }
      }
      _sendRequestSafely(ss, Qs) {
        try {
          this._sendRequest(ss, Qs)
        } catch (ss) {
          VK.error(ss)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const ss = {},
          Qs = {};
        YK(this._queue, (fs => {
          var Ts;
          const ws = fs,
            Ds = ((ws ? ws.batchKey : null) || ws.url) + (ws.batchGroup ? `:${ws.batchGroup}` : "");
          hf(ss[Ds]) && (ss[Ds] = jw(jw({}, ws), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Qs[Ds] = []), null === (Ts = ss[Ds].data) || void 0 === Ts || Ts.push(ws.data), ws.callback && Qs[Ds].push(ws.callback)
        }));
        for (const fs in Qs) {
          const Ts = Qs[fs];
          Ts.length && (ss[fs].callback = ss => {
            for (const Qs of Ts) Qs(ss)
          })
        }
        return this._queue = [], ss
      }
    };
    const YU = ["retriesPerformedSoFar"];
    var gU = class {
        constructor(ss) {
          this._instance = ss, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!hf(oQ) && "onLine" in oQ.navigator) {
            if (this._areWeOnline = oQ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, SK(oQ, "online", this._onlineListener), SK(oQ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(ss, Qs) {
          let {
            retriesPerformedSoFar: fs
          } = ss, Ts = tD(ss, YU);
          rf(fs) && (Ts.url = ZU(Ts.url, {
            retry_count: fs
          })), EU(this._instance, Qs ? jw(jw({}, Ts), {}, {
            transport: Qs
          }) : Ts, ((ss, Qs) => {
            var ws;
            if (200 !== ss.statusCode && (400 > ss.statusCode || ss.statusCode >= 500)) {
              if ((0 === ss.statusCode ? 3 : 10) > (null != fs ? fs : 0)) return void this._enqueue(jw({
                retriesPerformedSoFar: fs
              }, Ts), Qs);
              0 === ss.statusCode && VK.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=fs?fs:0} retries.`)
            }
            null === (ws = Ts.callback) || void 0 === ws || ws.call(Ts, ss)
          }))
        }
        _enqueue(ss, Qs) {
          const fs = ss.retriesPerformedSoFar || 0;
          ss.retriesPerformedSoFar = fs + 1;
          const Ts = Math.max(function(ss) {
              const Qs = 3e3 * Math.pow(2, ss),
                fs = Qs / 2,
                Ts = Math.min(18e5, Qs),
                ws = (Math.random() - .5) * (Ts - fs);
              return Math.ceil(Ts + ws)
            }(fs), null != Qs ? Qs : 0),
            ws = Date.now() + Ts;
          this._queue.push({
            retryAt: ws,
            requestOptions: ss
          });
          let Ds = `Enqueued failed request for retry in ${Ts}`;
          navigator.onLine || (Ds += " (Browser is offline)"), VK.warn(Ds), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const ss = Date.now(),
            Qs = [],
            fs = this._queue.filter((fs => ss > fs.retryAt || (Qs.push(fs), !1)));
          if (this._queue = Qs, fs.length > 0)
            for (const {
                requestOptions: Ts
              }
              of fs) this.retriableRequest(Ts)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, hf(oQ) || (this._onlineListener && (oQ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (oQ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: ss
            }
            of this._queue) try {
            this._instance._send_request(jw(jw({}, ss), {}, {
              callback: Gf(ss.data) ? void 0 : ss.callback,
              transport: "sendBeacon"
            }))
          } catch (Ts) {
            VK.error(Ts)
          }
          this._queue = []
        }
      },
      bU = class {
        constructor(ss) {
          this._instance = ss, this._updateScrollData = () => {
            var ss, Qs, fs, Ts;
            this._context || (this._context = {});
            const ws = this.scrollElement(),
              Ds = this.scrollY(),
              Ks = ws ? Math.max(0, ws.scrollHeight - ws.clientHeight) : 0,
              ls = Ds + ((null == ws ? void 0 : ws.clientHeight) || 0),
              Fs = (null == ws ? void 0 : ws.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Ds), this._context.maxScrollY = Math.max(Ds, null !== (ss = this._context.maxScrollY) && void 0 !== ss ? ss : 0), this._context.maxScrollHeight = Math.max(Ks, null !== (Qs = this._context.maxScrollHeight) && void 0 !== Qs ? Qs : 0), this._context.lastContentY = ls, this._context.maxContentY = Math.max(ls, null !== (fs = this._context.maxContentY) && void 0 !== fs ? fs : 0), this._context.maxContentHeight = Math.max(Fs, null !== (Ts = this._context.maxContentHeight) && void 0 !== Ts ? Ts : 0)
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
          SK(oQ, "scroll", this._updateScrollData, {
            capture: !0
          }), SK(oQ, "scrollend", this._updateScrollData, {
            capture: !0
          }), SK(oQ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var ss;
          if (!this._scrollRoot) return null == oQ || null === (ss = oQ.document) || void 0 === ss ? void 0 : ss.documentElement;
          {
            const ss = Gf(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const fs of ss) {
              var Qs;
              const ss = null == oQ || null === (Qs = oQ.document) || void 0 === Qs ? void 0 : Qs.querySelector(fs);
              if (ss) return ss
            }
          }
        }
        _scrollPosition(ss) {
          var Qs, fs;
          const Ts = "y" === ss ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const ss = this.scrollElement();
            return ss && ss[Ts] || 0
          }
          return oQ ? "y" === ss ? oQ.scrollY || oQ.pageYOffset || (null === (Qs = oQ.document) || void 0 === Qs || null === (Qs = Qs.documentElement) || void 0 === Qs ? void 0 : Qs.scrollTop) || 0 : oQ.scrollX || oQ.pageXOffset || (null === (fs = oQ.document) || void 0 === fs || null === (fs = fs.documentElement) || void 0 === fs ? void 0 : fs.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const WU = ss => wv(null == ss ? void 0 : ss.config.mask_personal_data_properties, null == ss ? void 0 : ss.config.custom_personal_data_properties, null == ss ? void 0 : ss.config.disable_capture_url_hashes);
    var XU = class {
        constructor(ss, Qs, fs, Ts) {
          this._onSessionIdCallback = ss => {
            const Qs = this._getStored();
            if (Qs && Qs.sessionId === ss) return;
            const fs = {
              sessionId: ss,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [cQ]: fs
            })
          }, this._instance = ss, this._sessionIdManager = Qs, this._persistence = fs, this._sessionSourceParamGenerator = Ts || WU, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[cQ]
        }
        getSetOnceProps() {
          var ss;
          const Qs = null === (ss = this._getStored()) || void 0 === ss ? void 0 : ss.props;
          return Qs ? "r" in Qs ? Dv(Qs, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Qs.referringDomain,
            $pathname: Qs.initialPathName,
            utm_source: Qs.utm_source,
            utm_campaign: Qs.utm_campaign,
            utm_medium: Qs.utm_medium,
            utm_content: Qs.utm_content,
            utm_term: Qs.utm_term
          } : {}
        }
        getSessionProps() {
          const ss = {};
          return YK(XK(this.getSetOnceProps()), ((Qs, fs) => {
            "$current_url" === fs && (fs = "url"), ss[`$session_entry_${Mf(fs)}`] = Qs
          })), ss
        }
      },
      RU = class {
        on(ss, Qs) {
          return this._events[ss] || (this._events[ss] = []), this._events[ss].push(Qs), () => {
            this._events[ss] = this._events[ss].filter((ss => ss !== Qs))
          }
        }
        emit(ss, Qs) {
          for (const fs of this._events[ss] || []) fs(Qs);
          for (const fs of this._events["*"] || []) fs(ss, Qs)
        }
        constructor() {
          this._events = {}
        }
      };
    const PU = EK("[SessionId]"),
      oU = 864e5;
    var SU = class {
      on(ss, Qs) {
        return this._eventEmitter.on(ss, Qs)
      }
      constructor(ss, Qs, fs) {
        var Ts;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new RU, this._sessionHasBeenIdleTooLong = (ss, Qs) => !(!rf(ss) || !rf(Qs)) && Math.abs(ss - Qs) > this.sessionTimeoutMs, !ss.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === ss.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = ss.config, this._persistence = ss.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Qs || ll, this._windowIdGenerator = fs || ll;
        const ws = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * of(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, PU.createLogger("session_idle_timeout_seconds"), 1800), ss.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + ws + "_window_id", this._primary_window_exists_storage_key = "ph_" + ws + "_primary_window_exists", this._canUseSessionStorage()) {
          const ss = Ll._parse(this._window_id_storage_key),
            Qs = Ll._parse(this._primary_window_exists_storage_key);
          ss && !Qs ? this._windowId = ss : Ll._remove(this._window_id_storage_key), Ll._set(this._primary_window_exists_storage_key, !0)
        }(null === (Ts = this._config.bootstrap) || void 0 === Ts ? void 0 : Ts.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(ss) {
        return hf(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(ss), this._sessionId && ss(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Qs => Qs !== ss))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Ll._is_supported()
      }
      _setWindowId(ss) {
        ss !== this._windowId && (this._windowId = ss, this._canUseSessionStorage() && Ll._set(this._window_id_storage_key, ss))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Ll._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(ss) {
        const Qs = this._lastPersistedActivityTimestamp;
        return !df(Qs) && !df(ss) && 5e3 > Math.abs(ss - Qs)
      }
      _setSessionId(ss, Qs, fs) {
        const Ts = Qs !== this._sessionActivityTimestamp,
          ws = !(ss !== this._sessionId || fs !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = fs, this._sessionActivityTimestamp = Qs, this._sessionId = ss, ws && !Ts || ws && this._isActivityChangeBelowGranularity(Qs) || (this._lastPersistedActivityTimestamp = Qs, this._persistence.register({
          [sQ]: [Qs, ss, fs]
        }))
      }
      _useCrossTabRefreshHardening() {
        var ss;
        const Qs = null === (ss = this._config) || void 0 === ss ? void 0 : ss.persistence_save_debounce_ms;
        return rf(Qs) && Qs > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(sQ) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var ss;
        if (df(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Qs, fs] = this._getSessionId();
        Qs === this._sessionId && fs === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [sQ]: [this._sessionActivityTimestamp, null !== (ss = this._sessionId) && void 0 !== ss ? ss : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [ss] = this._getSessionId(), Qs = rf(ss) ? ss : 0, fs = rf(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Qs, fs)
      }
      _isSessionIdleAfterCrossTabRefresh(ss) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ss, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const ss = this._persistence.props[sQ];
        return Gf(ss) && 2 === ss.length && ss.push(ss[0]), ss || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const fs = (ss => {
              const Qs = ss.replace(/-/g, "");
              if (32 !== Qs.length) throw new Error("Not a valid UUID");
              if ("7" !== Qs[12]) throw new Error("Not a UUIDv7");
              return parseInt(Qs.substring(0, 12), 16)
            })(ss);
            return fs > Qs + 6e4 ? void PU.error("Bootstrap sessionID cannot be in the future") : fs
          } catch (ss) {
            return void PU.error("Invalid sessionID in bootstrap", ss)
          }
        }(ss);
        return !hf(fs) && (Qs ? this._pendingBootstrapSession = {
          sessionId: ss,
          sessionStartTimestamp: fs
        } : this._setSessionId(ss, (new Date).getTime(), fs), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && oQ && (oQ.removeEventListener(bQ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Ll._remove(this._primary_window_exists_storage_key)
        }, SK(oQ, bQ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Ts = Qs || (new Date).getTime(),
          ws = this._sessionId;
        if (fs) this._lastCookieSyncTimestamp = Ts;
        else if (df(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Ts || Ts - this._lastCookieSyncTimestamp >= 1e3) {
          var Ds, Ks;
          null === (Ds = (Ks = this._persistence).syncCookieProperties) || void 0 === Ds || Ds.call(Ks), this._lastCookieSyncTimestamp = Ts
        }
        let [, ls, Fs] = this._getSessionId();
        const vs = !hf(ws) && ls !== ws,
          Us = this._freshestActivityTimestamp();
        let Hs = this._getWindowId();
        const as = this._pendingBootstrapSession,
          Bs = !!as && (as.sessionStartTimestamp > Ts + 6e4 || Ts - as.sessionStartTimestamp > oU),
          Os = as ? Bs : rf(Fs) && Math.abs(Ts - Fs) > oU;
        let As = !1,
          Ms = vs,
          ys = !ls || !!as;
        const es = ls;
        let ns = !ys && !ss && this._sessionHasBeenIdleTooLong(Ts, Us);
        if (ns && (ns = this._isSessionIdleAfterCrossTabRefresh(Ts), ns || PU.info("cross-tab refresh kept the session alive", {
            sessionId: ls
          }), [, ls, Fs] = this._getSessionId(), ns || (ys = !ls || !!as)), ys || ns || Os) {
          Ms = !1;
          const ss = as && !Bs;
          ls = ss ? as.sessionId : this._sessionIdGenerator(), Hs = this._windowIdGenerator(), PU.info("new session ID assigned", {
            sessionId: ls,
            windowId: Hs,
            bootstrapped: !!ss,
            changeReason: {
              noSessionId: ys,
              activityTimeout: ns,
              sessionPastMaximumLength: Os
            }
          }), Fs = ss ? as.sessionStartTimestamp : Ts, this._pendingBootstrapSession = void 0, As = !0
        } else Hs || (Hs = this._windowIdGenerator(), As = !0), Ms = Ms || ls !== es, Ms && (PU.info("adopted cross-tab session id", {
          sessionId: ls,
          windowId: Hs
        }), As = !0);
        const Ns = rf(Us) && ss && !Os ? Us : Ts,
          cs = rf(Fs) ? Fs : (new Date).getTime();
        this._setWindowId(Hs), this._setSessionId(ls, Ns, cs), ss || this._resetIdleTimer();
        const Gs = {
          noSessionId: ys,
          activityTimeout: ns,
          sessionPastMaximumLength: Os,
          crossTabAdoption: Ms
        };
        return As && this._sessionIdChangedHandlers.forEach((ss => ss(ls, Hs, Gs))), {
          sessionId: ls,
          windowId: Hs,
          sessionStartTimestamp: cs,
          changeReason: As ? Gs : void 0,
          lastActivityTimestamp: Us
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
    const sH = function(ss, Qs) {
      if (!ss) return !1;
      const fs = ss.userAgent;
      if (fs && Pf(fs, Qs)) return !0;
      try {
        const fs = null == ss ? void 0 : ss.userAgentData;
        if ((null == fs ? void 0 : fs.brands) && fs.brands.some((ss => Pf(null == ss ? void 0 : ss.brand, Qs)))) return !0
      } catch (ss) {}
      return !!ss.webdriver
    };

    function QH() {
      return (QH = Wf((function*() {
        const ss = null == sf ? void 0 : sf.userAgentData;
        if (null == ss ? void 0 : ss.getHighEntropyValues) try {
          const Qs = yield ss.getHighEntropyValues(["model"]), fs = null == Qs ? void 0 : Qs.model;
          return Zf(fs) && fs.length > 0 ? fs : void 0
        } catch (ss) {
          return void VK.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", ss)
        }
      }))).apply(this, arguments)
    }

    function fH(ss, Qs) {
      let fs = `$survey_${Qs}/${ss.id}`;
      return ss.current_iteration && ss.current_iteration > 0 && (fs = `$survey_${Qs}/${ss.id}/${ss.current_iteration}`), fs
    }

    function TH(ss) {
      var Qs;
      return !!(null === (Qs = ss.conditions) || void 0 === Qs || null === (Qs = Qs.events) || void 0 === Qs || null === (Qs = Qs.values) || void 0 === Qs ? void 0 : Qs.length)
    }
    const wH = (ss, Qs) => {
        if (!(ss => {
            try {
              new RegExp(ss)
            } catch (ss) {
              return !1
            }
            return !0
          })(Qs)) return !1;
        try {
          return new RegExp(Qs).test(ss)
        } catch (ss) {
          return !1
        }
      },
      DH = ss => ss.toLowerCase(),
      KH = {
        exact: (ss, Qs) => Qs.some((Qs => ss.some((ss => Qs === ss)))),
        is_not: (ss, Qs) => Qs.every((Qs => ss.every((ss => Qs !== ss)))),
        regex: (ss, Qs) => Qs.some((Qs => ss.some((ss => wH(Qs, ss))))),
        not_regex: (ss, Qs) => Qs.every((Qs => ss.every((ss => !wH(Qs, ss))))),
        icontains: (ss, Qs) => Qs.map(DH).some((Qs => ss.map(DH).some((ss => Qs.includes(ss))))),
        not_icontains: (ss, Qs) => Qs.map(DH).every((Qs => ss.map(DH).every((ss => !Qs.includes(ss))))),
        gt: (ss, Qs) => Qs.some((Qs => {
          const fs = parseFloat(Qs);
          return !isNaN(fs) && ss.some((ss => fs > parseFloat(ss)))
        })),
        lt: (ss, Qs) => Qs.some((Qs => {
          const fs = parseFloat(Qs);
          return !isNaN(fs) && ss.some((ss => fs < parseFloat(ss)))
        }))
      };

    function lH(ss, Qs) {
      return !ss || Object.entries(ss).every((ss => {
        let [fs, Ts] = ss;
        const ws = null == Qs ? void 0 : Qs[fs];
        if (null == ws) return !1;
        const Ds = KH[Ts.operator];
        return !!Ds && Ds(Ts.values.map(String), [String(ws)])
      }))
    }

    function FH(ss, Qs, fs) {
      return VF({
        distinct_id: ss,
        userPropertiesToSet: Qs,
        userPropertiesToSetOnce: fs
      })
    }
    const vH = "custom",
      UH = "i.posthog.com",
      HH = /^\/static\//,
      aH = ["/s/", "/e/", "/i/"];
    var BH = class {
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
        let Qs = null === (ss = this.instance.config.ui_host) || void 0 === ss ? void 0 : ss.replace(/\/$/, "");
        return Qs || (Qs = this.apiHost.replace(`.${UH}`, ".posthog.com")), "https://app.posthog.com" === Qs ? "https://us.posthog.com" : Qs
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : vH), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(ss) {
        if (!HH.test(ss)) return;
        const Qs = this.instance.config.asset_host;
        return "string" == typeof Qs && Qs.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(ss) {
        const Qs = EF(ss);
        return Qs ? Qs.protocol + "//" + Qs.host + Qs.pathname : void 0
      }
      _prepareEndpoint(ss, Qs, fs) {
        if ("ui" === ss) return fs;
        let Ts = fs;
        const ws = this.instance.config.rewriteRequestPath;
        if (ws) {
          var Ds;
          const ss = (null === (Ds = EF(fs)) || void 0 === Ds ? void 0 : Ds.href) || fs;
          Ts = ws(new URL(ss)).toString()
        }
        if (ws && "api" === ss && aH.some((ss => 0 === Qs.indexOf(ss)))) {
          const ss = this._urlKey(Ts);
          if (ss) {
            const Qs = this.apiHost;
            let fs = this._ingestionEndpoints;
            (null == fs ? void 0 : fs.apiHost) === Qs && fs.rewriteRequestPath === ws || (fs = {
              apiHost: Qs,
              rewriteRequestPath: ws,
              urls: new Set
            }, this._ingestionEndpoints = fs), fs.urls.add(ss)
          }
        }
        return Ts
      }
      isIngestionEndpoint(ss) {
        const Qs = this._ingestionEndpoints,
          fs = this._urlKey(ss);
        return (null == Qs ? void 0 : Qs.apiHost) === this.apiHost && Qs.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!fs && Qs.urls.has(fs)
      }
      endpointFor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Qs && (Qs = "/" === Qs[0] ? Qs : `/${Qs}`), "ui" === ss) return this._prepareEndpoint(ss, Qs, this.uiHost + Qs);
        if ("flags" === ss) return this._prepareEndpoint(ss, Qs, this.flagsApiHost + Qs);
        if ("assets" === ss) {
          const fs = this._staticAssetHostOverride(Qs);
          if (fs) return this._prepareEndpoint(ss, Qs, `${fs}${Qs}`)
        }
        if (this.region === vH) return this._prepareEndpoint(ss, Qs, this.apiHost + Qs);
        const fs = UH + Qs;
        switch (ss) {
          case "assets":
            return this._prepareEndpoint(ss, Qs, `https://${this.region}-assets.${fs}`);
          case "api":
            return this._prepareEndpoint(ss, Qs, `https://${this.region}.${fs}`)
        }
      }
    };
    const OH = EK("[Surveys]"),
      AH = ss => {
        try {
          const Qs = (ss => ((ss, Qs) => `seenSurvey_${function(ss){return ss.current_iteration&&ss.current_iteration>0?`${ss.id}_${ss.current_iteration}`:ss.id}(Qs)}`)(0, ss))(ss);
          if (localStorage.getItem(Qs)) return;
          localStorage.setItem(Qs, "true")
        } catch (ss) {
          OH.error("Failed to persist survey seen state", ss)
        }
      },
      MH = [jv, kv, Cv],
      yH = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: rv
      },
      eH = EK("[PostHog ExternalIntegrations]"),
      nH = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var NH = class {
      constructor(ss) {
        this._instance = ss
      }
      _loadScript(ss, Qs) {
        var fs, Ts;
        null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (Ts = fs.loadExternalDependency) || void 0 === Ts || Ts.call(fs, this._instance, ss, (ss => {
          if (ss) return eH.error("failed to load script", ss);
          Qs()
        }))
      }
      startIfEnabledOrStop() {
        var ss;
        for (const [ws, Ds] of Object.entries(null !== (ss = this._instance.config.integrations) && void 0 !== ss ? ss : {})) {
          var Qs, fs, Ts;
          Ds && !(null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs || null === (Qs = Qs.integrations) || void 0 === Qs ? void 0 : Qs[ws]) && this._loadScript(nH[ws], (() => {
            var ss;
            null === (ss = vf.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.integrations) || void 0 === ss || null === (ss = ss[ws]) || void 0 === ss || ss.start(this._instance)
          })), !Ds && (null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (fs = fs.integrations) || void 0 === fs ? void 0 : fs[ws]) && (null === (Ts = vf.__PosthogExtensions__) || void 0 === Ts || null === (Ts = Ts.integrations) || void 0 === Ts || null === (Ts = Ts[ws]) || void 0 === Ts || Ts.stop())
        }
      }
    };
    const cH = "autocapture",
      GH = "featureFlags",
      jH = "logs",
      CH = "surveys";
    var kH = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          const Qs = this._instance.persistence;
          if ("string" == typeof ss) return null == Qs ? void 0 : Qs.get_property(ss);
          const fs = {};
          for (const Ts of ss) {
            const ss = null == Qs ? void 0 : Qs.get_property(Ts);
            hf(ss) || (fs[Ts] = ss)
          }
          return fs
        }
        set(ss, Qs) {
          var fs;
          null === (fs = this._instance.persistence) || void 0 === fs || fs.register("string" == typeof ss ? {
            [ss]: Qs
          } : ss)
        }
        remove(ss) {
          var Qs;
          null === (Qs = this._instance.persistence) || void 0 === Qs || Qs.unregister(ss)
        }
      },
      hH = class {
        constructor(ss) {
          this.instance = ss, this._logger = VK, this.kv = new kH(ss), this.onEvent = ss => Iv(this.instance._addCaptureHook(((Qs, fs) => {
            if (fs) try {
              ss({
                event: Qs,
                properties: fs.properties
              })
            } catch (ss) {
              this._logger.error("Browser extension event listener failed", ss)
            }
          }))), this.onRemoteConfig = ss => {
            const Qs = Qs => {
                try {
                  ss(Qs)
                } catch (ss) {
                  this._logger.error("Browser extension remote config listener failed", ss)
                }
              },
              fs = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Qs);
            return this.instance._lastRemoteConfig && Qs(this.instance._lastRemoteConfig), Iv(fs)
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
          const ss = this.instance.get_property(ks);
          return "string" == typeof ss ? ss : void 0
        }
        get library() {
          return {
            name: Ds.LIB_NAME,
            version: Ds.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var ss, Qs;
          return null !== (ss = null === (Qs = this.instance.persistence) || void 0 === Qs ? void 0 : Qs.get_initial_props()) && void 0 !== ss ? ss : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var ss, Qs, fs, Ts, ws;
            const Ds = null === (ss = this.instance.sessionManager) || void 0 === ss ? void 0 : ss.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Qs = null == Ds ? void 0 : Ds.sessionId) && void 0 !== Qs ? Qs : "",
              windowId: null !== (fs = null == Ds ? void 0 : Ds.windowId) && void 0 !== fs ? fs : "",
              sessionStartTimestamp: null !== (Ts = null == Ds ? void 0 : Ds.sessionStartTimestamp) && void 0 !== Ts ? Ts : 0,
              lastActivityTimestamp: null !== (ws = null == Ds ? void 0 : Ds.lastActivityTimestamp) && void 0 !== ws ? ws : 0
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
          return jf(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(ss) {
          let Qs;
          switch (ss) {
            case GH:
            case "featureFlagsCommon":
              Qs = this.instance.featureFlags;
              break;
            case jH:
              Qs = this.instance.logs;
              break;
            case CH:
              Qs = this.instance.surveys;
              break;
            case cH:
              Qs = this.instance.autocapture
          }
          return Qs
        }
        capture(ss, Qs, fs) {
          fs ? this.instance.capture(ss, Qs, {
            timestamp: fs.timestamp,
            uuid: fs.uuid,
            $set: fs.set,
            $set_once: fs.setOnce
          }) : this.instance.capture(ss, Qs)
        }
        registerDynamicEventProperties(ss) {
          return Iv(this.instance._registerExtensionEventProperties(ss))
        }
        sendRequest(ss) {
          var Qs = this;
          return Wf((function*(ss) {
            let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Ts;
            const ws = null !== (Ts = fs.target) && void 0 !== Ts ? Ts : "api",
              Ds = Qs.instance.requestRouter.endpointFor(ws, ss),
              Ks = "api" === ws && "/i/v1/logs" === ss,
              ls = {
                method: fs.method,
                url: fs.query ? ZU(Ds, fs.query) : Ds,
                data: fs.body,
                headers: fs.headers,
                timeout: fs.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: fs.transport,
                compression: fs.compression,
                compressionFallback: "flags" === fs.target && "best-available" === fs.compression ? Hf.Base64 : void 0,
                timestampMode: fs.sentAt
              };
            return Ks && (ls.batchKey = "logs"), "sendBeacon" === fs.transport ? (Qs.instance._send_request(ls), {
              statusCode: 202
            }) : new Promise((ss => {
              ls.callback = ss, Qs.instance._send_request(ls)
            }))
          })).apply(this, arguments)
        }
      };
    const ZH = {};
    let LH = 0;
    const dH = () => {},
      tH = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      JH = "Surveys module not available",
      rH = "sanitize_properties is deprecated. Use before_send instead",
      uH = "Invalid value for property_denylist config: ",
      IH = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      pH = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      xH = ss => "$" === ss.charAt(0) && !Of(pH, ss),
      qH = /^[A-Za-z0-9_-]{1,400}$/,
      mH = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      iH = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      VH = ["token", "distinct_id", LQ],
      EH = "posthog",
      zH = ss => {
        const Qs = {};
        return ss && "unset" !== ss ? ("2025-11-30" > ss || (Qs.strictMinimumDuration = !0), "2026-05-30" > ss || (Qs.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > ss || (Qs.streamNetworkBody = !0), "2026-08-30" > ss || (Qs.captureJsonLd = !0), Qs) : Qs
      },
      YH = ss => {
        var Qs;
        return jw({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: oK(null == Qf ? void 0 : Qf.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: dH,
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
          debug: ff && Zf(null == ff ? void 0 : ff.search) && -1 !== ff.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == oQ || null === (Qs = oQ.location) || void 0 === Qs ? void 0 : Qs.protocol),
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
            VK.error("Bad HTTP status: " + ss.statusCode + " " + ss.text)
          },
          get_device_id: ss => ss,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: gQ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: dH
        }, (ss => ({
          rageclick: ss && ss >= "2026-05-30" ? {
            content_ignorelist: Rl,
            ignore_text_selection: !0
          } : !ss || "2025-11-30" > ss || {
            content_ignorelist: !0
          },
          capture_pageview: !ss || "2025-05-24" > ss || "history_change",
          session_recording: zH(ss),
          external_scripts_inject_target: ss && ss >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: ss && ss >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: ss && ss >= "2026-05-30" ? 250 : 0,
          split_storage: !(!ss || "2026-05-30" > ss),
          detect_google_search_app: !(!ss || "2026-05-30" > ss),
          disable_capture_url_hashes: !(!ss || "2026-06-25" > ss),
          cookieWinsOnConflict: !(!ss || "unset" === ss || "2026-08-29" > ss)
        }))(ss))
      },
      gH = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      bH = ss => {
        const Qs = {};
        for (const [ws, Ds] of gH) hf(ss[ws]) || (Qs[Ds] = ss[ws]);
        const fs = gK({}, Qs, ss),
          Ts = ss.__preview_external_dependency_versioned_paths;
        return hf(Ts) || (hf(ss.strict_script_versioning) && (fs.strict_script_versioning = !!Ts), Zf(Ts) && hf(ss.asset_host) && (fs.asset_host = Ts)), Gf(ss.property_blacklist) && (hf(ss.property_denylist) ? fs.property_denylist = ss.property_blacklist : Gf(ss.property_denylist) ? fs.property_denylist = [...ss.property_blacklist, ...ss.property_denylist] : VK.error(uH + ss.property_denylist)), fs
      };
    var WH = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(ss) {
          VK.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = ss
        }
      },
      XH = class ss {
        _removeExtension(ss) {
          if (!ss) return;
          const Qs = this._extensions.indexOf(ss); - 1 !== Qs && this._extensions.splice(Qs, 1)
        }
        _replaceExtension(ss, Qs) {
          var fs;
          return this._removeExtension(ss), this._extensions.push(Qs), null === (fs = Qs.initialize) || void 0 === fs || fs.call(Qs), Qs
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
          let Qs, fs, Ts;
          ss ? (Qs = `persistence is set to '${this.config.persistence}'`, fs = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Ts = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Qs = "persistence is disabled (disable_persistence is true)", fs = "on every page load", Ts = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Qs} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${fs}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Ts}`)
        }
        _syncCookielessIdentity() {
          const ss = this.persistence;
          if (!ss || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || ss.load(!0);
          const Qs = this.get_distinct_id();
          if (!Qs || "$posthog_cookieless" === Qs) {
            const Qs = this.config.get_device_id(ll());
            this.register({
              distinct_id: Qs,
              $device_id: Qs
            }), ss.set_property(NQ, zQ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var ss, Qs;
          return null !== (ss = null === (Qs = this.featureFlags) || void 0 === Qs ? void 0 : Qs.hasLoadedFlags) && void 0 !== ss && ss
        }
        get flagsEndpointWasHit() {
          var ss, Qs;
          return null !== (ss = null === (Qs = this.featureFlags) || void 0 === Qs ? void 0 : Qs.hasLoadedFlags) && void 0 !== ss && ss
        }
        constructor() {
          var Qs;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new WH, this._personProcessingSetOncePropertiesSent = !1, this.version = Ds.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new RU, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = YH(), this.SentryIntegration = tF, this.sentryIntegration = ss => function(ss, Qs) {
            const fs = dF(ss, Qs);
            return {
              name: LF,
              processEvent: ss => fs(ss)
            }
          }(this, ss), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new bU(this), this.pageViewManager = new JF(this), this.rateLimiter = new iv(this), this.requestRouter = new BH(this), this.consent = new dl(this), this.externalIntegrations = new NH(this);
          const fs = null !== (Qs = ss.__defaultExtensionClasses) && void 0 !== Qs ? Qs : {};
          this.featureFlags = fs.featureFlags && new fs.featureFlags(this), this.toolbar = fs.toolbar && new fs.toolbar(this), this.surveys = fs.surveys && new fs.surveys(this), this.conversations = fs.conversations && new fs.conversations(this), this.logs = fs.logs && new fs.logs(this), this.metrics = fs.metrics && new fs.metrics(this), this.experiments = fs.experiments && new fs.experiments(this), this.exceptions = fs.exceptions && new fs.exceptions(this), this.people = {
            set: (ss, Qs, fs) => {
              const Ts = Zf(ss) ? {
                [ss]: Qs
              } : ss;
              this.setPersonProperties(Ts), null == fs || fs({})
            },
            set_once: (ss, Qs, fs) => {
              const Ts = Zf(ss) ? {
                [ss]: Qs
              } : ss;
              this.setPersonProperties(void 0, Ts), null == fs || fs({})
            }
          }, this.on("eventCaptured", (ss => VK.info(`send "${null==ss?void 0:ss.event}"`, ss)))
        }
        init(Qs, fs, Ts) {
          if (Ts && Ts !== EH) {
            var ws;
            const Ds = null !== (ws = ZH[Ts]) && void 0 !== ws ? ws : new ss;
            return Ds._init(Qs, fs, Ts), ZH[Ts] = Ds, ZH[EH][Ts] = Ds, Ds
          }
          return this._init(Qs, fs, Ts)
        }
        _init(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fs = arguments.length > 2 ? arguments[2] : void 0;
          var Ts, ws, Ks;
          const ls = Zf(ss) ? ss.trim() : "";
          if (!ls) return VK.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Fs;
          if (this.__loaded) return ls !== (null === (Fs = this.config) || void 0 === Fs ? void 0 : Fs.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${ls}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = YH(Qs.defaults), Qs.debug = this._checkLocalStorageForDebug(Qs.debug), this._originalUserConfig = Qs, this._triggered_notifs = [], Qs.person_profiles ? this._initialPersonProfilesConfig = Qs.person_profiles : Qs.process_person && (this._initialPersonProfilesConfig = Qs.process_person);
          const vs = YH(Qs.defaults),
            Us = bH(Qs),
            Hs = gK({}, vs, Us, {
              name: fs,
              token: ls
            });
          Cf(vs.rageclick) && Cf(Us.rageclick) && (Hs.rageclick = gK({}, vs.rageclick, Us.rageclick)), Cf(vs.session_recording) && Cf(Us.session_recording) && (Hs.session_recording = gK({}, vs.session_recording, Us.session_recording)), this.set_config(Hs), this.config.on_xhr_error && VK.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Qs.disable_compression ? void 0 : Nv.GZipJS;
          const as = this._is_persistence_disabled(),
            Bs = !this._inCookielessMode();
          if (this.persistence = new nv(this.config, as, !0, Bs), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new nv(jw(jw({}, this.config), {}, {
              persistence: "sessionStorage"
            }), as, !1, Bs), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !as && Ll._is_supported()) {
            const ss = Ll._parse(this._sessionRegisteredPropertiesStorageKey);
            Gf(ss) && ss.forEach((ss => {
              Zf(ss) && this._sessionRegisteredPropKeys.add(ss)
            }))
          } else Ll._remove(this._sessionRegisteredPropertiesStorageKey);
          const Os = jw({}, this.persistence.props),
            As = jw({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new zU(((ss, Qs) => this._send_retriable_request(ss, Qs)), this.config.request_queue_config), this._retryQueue = new gU(this), this.__request_queue = [];
          const Ms = this._inCookielessMode();
          Ms || (this.sessionManager = new SU(this), this.sessionPropsManager = new XU(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((ss, Qs, fs) => {
            ((null == fs ? void 0 : fs.activityTimeout) || (null == fs ? void 0 : fs.sessionPastMaximumLength) || (null == fs ? void 0 : fs.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (VK.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Ms)
          }), 0)) : (VK.info("Initializing extensions synchronously"), this._initExtensions(Ms)), Ds.DEBUG = Ds.DEBUG || this.config.debug, Ds.DEBUG && VK.info("Starting in debug mode", {
            this: this,
            config: Qs,
            thisC: jw({}, this.config),
            p: Os,
            s: As
          }), this.config.identity_distinct_id && !(null === (Ts = Qs.bootstrap) || void 0 === Ts ? void 0 : Ts.distinctID) && (Qs.bootstrap = jw(jw({}, Qs.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const ys = null === (ws = Qs.bootstrap) || void 0 === ws ? void 0 : ws.distinctID;
          if (this._hasStableInitialDistinctId = !!ys && !Lf(ys), null === (Ks = Qs.bootstrap) || void 0 === Ks ? void 0 : Ks.distinctID) {
            const ss = Qs.bootstrap.distinctID,
              fs = this.get_distinct_id(),
              Ts = this.persistence.get_property(NQ);
            if (Qs.bootstrap.isIdentifiedID && null != fs && fs !== ss && "anonymous" === Ts) this.identify(ss);
            else if (Qs.bootstrap.isIdentifiedID && null != fs && fs !== ss && "identified" === Ts) VK.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const fs = this.config.get_device_id(ll()),
                Ts = Qs.bootstrap.isIdentifiedID ? fs : ss;
              this.persistence.set_property(NQ, Qs.bootstrap.isIdentifiedID ? YQ : zQ), this.register({
                distinct_id: ss,
                $device_id: Ts
              })
            }
          }
          if (Ms) this.register_once({
            distinct_id: ZQ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const ss = this.config.get_device_id(ll());
            this.register_once({
              distinct_id: ss,
              $device_id: ss
            }, ""), this.persistence.set_property(NQ, zQ)
          }
          return SK(oQ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), SK(oQ, "pageshow", (() => {
            var ss;
            this._isPageUnloading = !1, this._isShutdown || null === (ss = this._retryQueue) || void 0 === ss || ss.resume()
          })), Qs.segment ? ZF(this, (() => this._loaded())) : this._loaded(), jf(this.config._onCapture) && this.config._onCapture !== dH && (VK.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (ss => this.config._onCapture(ss.event, ss)))), this.config.ip && VK.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return QH.apply(this, arguments)
          }().then((ss => {
            ss && this.register({
              [hs]: ss
            })
          })).catch(dH), this
        }
        _isSharedExtension(ss) {
          const Qs = ss;
          return Zf(Qs.name) && jf(Qs.setup)
        }
        _enrollExtension(ss, Qs) {
          var fs = this;
          this._isSharedExtension(ss) ? Qs.push(Wf((function*() {
            try {
              yield ss.setup(fs._getBrowserClientAdapter())
            } catch (fs) {
              VK.error(`Failed to set up extension "${ss.name}"`, fs);
              try {
                var Qs;
                yield null === (Qs = ss.dispose) || void 0 === Qs ? void 0 : Qs.call(ss)
              } catch (Qs) {
                VK.error(`Failed to dispose extension "${ss.name}"`, Qs)
              }
            }
          }))) : this._extensions.push(ss)
        }
        _enrollFeatureFlags() {
          var Qs, fs, Ts, ws = this;
          const Ds = null !== (Qs = null === (fs = this.config.__extensionClasses) || void 0 === fs ? void 0 : fs.featureFlags) && void 0 !== Qs ? Qs : null === (Ts = ss.__defaultExtensionClasses) || void 0 === Ts ? void 0 : Ts.featureFlags;
          var Ks, ls, Fs;
          if (Ds)
            if (this.featureFlags && this.featureFlags instanceof Ds || (null === (Ks = this._featureFlagsReloadingUnsubscribe) || void 0 === Ks || Ks.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Ds(this)), jf(this.featureFlags.onReloading) && jf(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const ss = this.featureFlags;
                Wf((function*() {
                  try {
                    yield ss.setup(ws._getBrowserClientAdapter())
                  } catch (Qs) {
                    VK.error("Failed to set up feature flags", Qs);
                    const Ts = ws._featureFlagsReloadingUnsubscribe;
                    ws._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Ts || Ts()
                    } catch (ss) {
                      VK.error("Failed to unsubscribe feature flag reloading", ss)
                    }
                    try {
                      yield ss.dispose()
                    } catch (ss) {
                      VK.error("Failed to dispose feature flags", ss)
                    }
                  }
                }))()
              }
            } else null === (ls = (Fs = this.featureFlags).initialize) || void 0 === ls || ls.call(Fs)
        }
        _initExtensions(Qs) {
          const fs = performance.now(),
            Ts = jw(jw({}, ss.__defaultExtensionClasses), this.config.__extensionClasses),
            ws = [];
          var Ds, Ks, ls, Fs, vs, Us, Hs, as;
          Ts.exceptions && this._extensions.push(this.exceptions = null !== (Ds = this.exceptions) && void 0 !== Ds ? Ds : new Ts.exceptions(this)), Ts.historyAutocapture && this._extensions.push(this.historyAutocapture = new Ts.historyAutocapture(this)), Ts.tracingHeaders && this._extensions.push(this.tracingHeaders = new Ts.tracingHeaders(this)), Ts.siteApps && this._extensions.push(this.siteApps = new Ts.siteApps(this)), Ts.sessionRecording && !Qs && this._extensions.push(this.sessionRecording = new Ts.sessionRecording(this)), this.config.disable_scroll_properties || ws.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Ts.autocapture && this._enrollExtension(this.autocapture = new Ts.autocapture(this), ws), Ts.surveys && this._enrollExtension(this.surveys = null !== (Ks = this.surveys) && void 0 !== Ks ? Ks : new Ts.surveys(this), ws), Ts.logs && this._enrollExtension(this.logs = null !== (ls = this.logs) && void 0 !== ls ? ls : new Ts.logs(this), ws), Ts.metrics && this._extensions.push(this.metrics = null !== (Fs = this.metrics) && void 0 !== Fs ? Fs : new Ts.metrics(this)), Ts.conversations && this._extensions.push(this.conversations = null !== (vs = this.conversations) && void 0 !== vs ? vs : new Ts.conversations(this)), Ts.productTours && this._extensions.push(this.productTours = new Ts.productTours(this)), Ts.heatmaps && this._extensions.push(this.heatmaps = new Ts.heatmaps(this)), Ts.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Ts.webVitalsAutocapture(this)), Ts.exceptionObserver && this._extensions.push(this.exceptionObserver = new Ts.exceptionObserver(this)), Ts.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Ts.deadClicksAutocapture(this, CF)), Ts.toolbar && this._extensions.push(this.toolbar = null !== (Us = this.toolbar) && void 0 !== Us ? Us : new Ts.toolbar(this)), Ts.experiments && this._extensions.push(this.experiments = null !== (Hs = this.experiments) && void 0 !== Hs ? Hs : new Ts.experiments(this)), Ts.webMCP && this._extensions.push(this.webMCP = null !== (as = this.webMCP) && void 0 !== as ? as : new Ts.webMCP(this)), this._extensions.forEach((ss => {
            ss.initialize && ws.push((() => {
              var Qs;
              null === (Qs = ss.initialize) || void 0 === Qs || Qs.call(ss)
            }))
          })), ws.push((() => {
            if (this._pendingRemoteConfig) {
              const ss = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Qs => {
                var fs;
                return null === (fs = Qs.onRemoteConfig) || void 0 === fs ? void 0 : fs.call(Qs, ss)
              }))
            }
          })), this._processInitTaskQueue(ws, fs)
        }
        _processInitTaskQueue(ss, Qs) {
          for (; ss.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Qs >= 30 && ss.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(ss, Qs)
            }), 0));
            const fs = ss.shift();
            if (fs) try {
              fs()
            } catch (ss) {
              VK.error("Error initializing extension:", ss)
            }
          }
          const fs = Math.round(performance.now() - Qs);
          this.register_for_session({
            [dQ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [tQ]: fs
          }), this.config.__preview_deferred_init_extensions && VK.info(`PostHog extensions initialized (${fs}ms)`)
        }
        _onRemoteConfig(ss) {
          if (!Qf || !Qf.body) return VK.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(ss)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ss), this._lastRemoteConfig = ss, this.compression = void 0, ss.ok) {
            var Qs;
            const fs = ss.config;
            fs.supportedCompression && !this.config.disable_compression && (this.compression = Of(fs.supportedCompression, Nv.GZipJS) ? Nv.GZipJS : Of(fs.supportedCompression, Nv.Base64) ? Nv.Base64 : void 0), (null === (Qs = fs.analytics) || void 0 === Qs ? void 0 : Qs.endpoint) && (this.analyticsDefaultEndpoint = fs.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : gQ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", ss), this._extensions.forEach((Qs => {
            var fs;
            return null === (fs = Qs.onRemoteConfig) || void 0 === fs ? void 0 : fs.call(Qs, ss)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (ss) {
            VK.critical("`loaded` function failed", ss)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == ff ? void 0 : ff.hostname)) {
            const ss = ff.hostname,
              Qs = this.config.internal_or_test_user_hostname;
            ("string" == typeof Qs ? ss === Qs : Qs.test(ss)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Ev(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var ss;
          this.is_capturing() && this.config.request_batching && (null === (ss = this._requestQueue) || void 0 === ss || ss.enable())
        }
        _dom_loaded() {
          this.is_capturing() && zK(this.__request_queue, (ss => this._send_retriable_request(ss))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var ss, Qs, fs, Ts, ws, Ds;
          this._isPageUnloading = !0, null === (ss = this.surveys) || void 0 === ss || null === (Qs = ss.handlePageUnload) || void 0 === Qs || Qs.call(ss), null === (fs = this.metrics) || void 0 === fs || fs.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(XQ), null === (Ts = this.logs) || void 0 === Ts || Ts.flushLogs("sendBeacon"), null === (ws = this._requestQueue) || void 0 === ws || ws.unload(), null === (Ds = this._retryQueue) || void 0 === Ds || Ds.unload()) : this._shouldCapturePageleave() && this.capture(XQ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(ss) {
          EU(this, ss)
        }
        _send_retriable_request(ss, Qs) {
          this._retryQueue ? this._retryQueue.retriableRequest(ss, Qs) : this._send_request(Qs ? jw(jw({}, ss), {}, {
            transport: Qs
          }) : ss)
        }
        _execute_array(ss) {
          LH++;
          try {
            let Qs;
            const fs = [],
              Ts = [],
              ws = [];
            zK(ss, (ss => {
              if (ss)
                if (Qs = ss[0], Gf(Qs)) ws.push(ss);
                else if (jf(ss)) try {
                ss.call(this)
              } catch (Qs) {
                VK.error("Error executing queued PostHog call", ss, Qs)
              } else Gf(ss) && "alias" === Qs ? fs.push(ss) : Gf(ss) && -1 !== Qs.indexOf("capture") && jf(this[Qs]) ? ws.push(ss) : Ts.push(ss)
            }));
            const Ds = function(ss, Qs) {
              zK(ss, (function(ss) {
                try {
                  if (Gf(ss[0])) {
                    let fs = Qs;
                    YK(ss, (function(ss) {
                      fs = fs[ss[0]].apply(fs, ss.slice(1))
                    }))
                  } else Qs[ss[0]].apply(Qs, ss.slice(1))
                } catch (Qs) {
                  VK.error("Error executing queued PostHog call", ss, Qs)
                }
              }))
            };
            Ds(fs, this), Ds(Ts, this), Ds(ws, this)
          } finally {
            LH--
          }
        }
        push(Qs) {
          if (LH > 0 && Gf(Qs) && Zf(Qs[0])) {
            const fs = ss.prototype[Qs[0]];
            jf(fs) && fs.apply(this, Qs.slice(1))
          } else this._execute_array([Qs])
        }
        get _facebookClickIdChannel() {
          return {
            property: ds,
            persistenceKey: ts,
            cookieName: "_fbc",
            pattern: mH,
            register: (ss, Qs) => {
              var fs;
              return null === (fs = this.persistence) || void 0 === fs ? void 0 : fs.register({
                [ts]: {
                  value: ss,
                  delivered: Qs
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(ts)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: rs,
            persistenceKey: us,
            cookieName: "_fbp",
            pattern: iH,
            register: (ss, Qs) => {
              var fs;
              return null === (fs = this.persistence) || void 0 === fs ? void 0 : fs.register({
                [us]: {
                  value: ss,
                  delivered: Qs
                }
              })
            },
            unregister: () => {
              var ss;
              return null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.unregister(us)
            }
          }
        }
        _getPersistedMetaIdentifier(ss) {
          var Qs;
          const fs = null === (Qs = this.persistence) || void 0 === Qs ? void 0 : Qs.get_property(ss.persistenceKey);
          return Zf(fs) && ss.pattern.test(fs) ? {
            value: fs,
            delivered: !1
          } : Cf(fs) && Zf(fs.value) && ss.pattern.test(fs.value) ? {
            value: fs.value,
            delivered: !0 === fs.delivered
          } : void 0
        }
        _storeMetaIdentifier(ss, Qs, fs) {
          return Qs === (null == fs ? void 0 : fs.value) ? {
            value: Qs,
            pending: !fs.delivered
          } : (ss.register(Qs, !1), {
            value: Qs,
            pending: !0
          })
        }
        _readMetaCookie(ss) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Qs = Ql(ss.cookieName);
          return Zf(Qs) && ss.pattern.test(Qs) ? Qs : void 0
        }
        _updateFacebookClickId(ss, Qs, fs, Ts) {
          if (!this.persistence) return;
          const ws = this._facebookClickIdChannel;
          this.persistence.refreshKey(ws.persistenceKey);
          const Ds = this._getPersistedMetaIdentifier(ws);
          if (Ts) return void ws.unregister();
          if (fs) return Zf(Qs) && mH.test(Qs) ? this._storeMetaIdentifier(ws, Qs, Ds) : void ws.unregister();
          const Ks = Zf(ss) && qH.test(ss) ? ss : void 0,
            ls = this._readMetaCookie(ws);
          return ls && ((ss, Qs, fs) => {
            const Ts = ss.split(".");
            if (Qs) return Ts[3] === Qs;
            if (!fs) return !0;
            const ws = fs.value.split(".");
            return Ts[3] === ws[3] || Number(Ts[2]) > Number(ws[2])
          })(ls, Ks, Ds) ? this._storeMetaIdentifier(ws, ls, Ds) : Ks ? (null == Ds ? void 0 : Ds.value.split(".")[3]) === Ks ? {
            value: Ds.value,
            pending: !Ds.delivered
          } : this._storeMetaIdentifier(ws, `fb.1.${Date.now()}.${Ks}`, Ds) : Ds ? {
            value: Ds.value,
            pending: !Ds.delivered
          } : void 0
        }
        _updateFacebookBrowserId(ss, Qs, fs) {
          if (!this.persistence) return;
          const Ts = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Ts.persistenceKey);
          const ws = this._getPersistedMetaIdentifier(Ts);
          if (fs) return void Ts.unregister();
          if (Qs) return Zf(ss) && iH.test(ss) ? this._storeMetaIdentifier(Ts, ss, ws) : void Ts.unregister();
          const Ds = this._readMetaCookie(Ts);
          return Ds ? this._storeMetaIdentifier(Ts, Ds, ws) : ws ? {
            value: ws.value,
            pending: !ws.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(ss, Qs) {
          if (!this.persistence) return;
          this.persistence.refreshKey(ss.persistenceKey);
          const fs = this._getPersistedMetaIdentifier(ss);
          (null == fs ? void 0 : fs.value) !== Qs || fs.delivered || ss.register(Qs, !0)
        }
        capture(ss, Qs, fs) {
          var Ts, ws;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void VK.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (hf(ss) || !Zf(ss)) return void VK.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === ss && this._inCookielessMode()) return;
          const Ds = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Ds && !this.config.__preview_capture_bot_pageviews) return;
          const Ks = (null == fs ? void 0 : fs.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Ks ? void 0 : Ks.isRateLimited) return void VK.critical("This capture call is ignored due to client rate limiting.");
          let ls;
          (null == Qs ? void 0 : Qs.$current_url) && !Zf(null == Qs ? void 0 : Qs.$current_url) && (VK.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Qs || delete Qs.$current_url), "$exception" !== ss || (null == fs ? void 0 : fs._originatedFromCaptureException) || VK.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (ls = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Fs = new Date,
            vs = (null == fs ? void 0 : fs.timestamp) || Fs,
            Us = aw(null == fs ? void 0 : fs.uuid, ll);
          let Hs = {
            uuid: Us,
            event: ss,
            properties: this.calculateEventProperties(ss, Qs || {}, vs, Us)
          };
          "$pageview" === ss && this.config.__preview_capture_bot_pageviews && Ds && (Hs.event = "$bot_pageview", Hs.properties.$browser_type = "bot"), Ks && (Hs.properties.$lib_rate_limit_remaining_tokens = Ks.remainingTokens);
          const as = "$feature_flag_called" === ss && !1 === Hs.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == fs ? void 0 : fs.$set) && !as && (Hs.$set = null == fs ? void 0 : fs.$set);
          const Bs = Cf(null == Qs ? void 0 : Qs.$set) ? Qs.$set : void 0,
            Os = Gf(null == Qs ? void 0 : Qs.$unset) ? Qs.$unset : [],
            As = (null == fs ? void 0 : fs.$unset) || [],
            Ms = ss => {
              var Qs;
              const Ts = !!(null == fs ? void 0 : fs.$set) && ss in fs.$set;
              return {
                hasProvided: Ts || !!Bs && ss in Bs,
                provided: Ts ? null == fs || null === (Qs = fs.$set) || void 0 === Qs ? void 0 : Qs[ss] : null == Bs ? void 0 : Bs[ss],
                unset: -1 !== Os.indexOf(ss) || -1 !== As.indexOf(ss)
              }
            },
            ys = Ms(ds),
            es = Ms(rs),
            ns = [{
              channel: this._facebookClickIdChannel,
              hasProvided: ys.hasProvided,
              update: this._updateFacebookClickId(null == ls ? void 0 : ls.fbclid, ys.provided, ys.hasProvided, ys.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: es.hasProvided,
              update: this._updateFacebookBrowserId(es.provided, es.hasProvided, es.unset)
            }];
          for (const {
              channel: ds,
              hasProvided: rs,
              update: us
            }
            of ns) us && !0 === Hs.properties.$process_person_profile && us.pending && !rs && !as && (Hs.$set = jw({
            [ds.property]: us.value
          }, Hs.$set));
          const Ns = null == fs ? void 0 : fs.$unset;
          Ns && (Hs.$unset = Ns);
          const cs = as ? void 0 : this._calculate_set_once_properties(null == fs ? void 0 : fs.$set_once, ss !== PQ, ss === RQ);
          if (cs && (Hs.$set_once = cs), (null == fs ? void 0 : fs._noTruncate) || (Gs = this.config.properties_string_max_length, Hs = function(ss, Qs) {
              const fs = new Set;
              return function ss(Ts, ws) {
                if (Ts !== Object(Ts)) return Qs ? Qs(Ts) : Ts;
                if (fs.has(Ts)) return;
                let Ds;
                if (fs.add(Ts), Gf(Ts)) Ds = [], zK(Ts, (Qs => {
                  Ds.push(ss(Qs))
                }));
                else {
                  const Qs = {};
                  YK(mf(Ts) ? RK(Ts) : Ts, ((Ts, ws) => {
                    fs.has(Ts) || (Qs[ws] = ss(Ts, ws))
                  })), Ds = Qs
                }
                return Ds
              }(ss)
            }(Hs, (ss => Zf(ss) ? ss.slice(0, Gs) : ss))), Hs.timestamp = vs, hf(null == fs ? void 0 : fs.timestamp) || (Hs.properties.$event_time_override_provided = !0, Hs.properties.$event_time_override_system_time = Fs), as && (Hs.properties = function(ss) {
              let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const fs = {},
                Ts = Qs => {
                  void 0 !== ss[Qs] && (fs[Qs] = ss[Qs])
                };
              return ND.forEach(Ts), Qs.forEach(Ts), fs
            }(Hs.properties, VH)), ss === Zv || ss === Lv) {
            const fs = null == Qs ? void 0 : Qs[dv],
              Ts = null == Qs ? void 0 : Qs[tv];
            AH({
              id: fs,
              current_iteration: Ts
            }), Hs.$set = jw(jw({}, Hs.$set), {}, {
              [fH({
                id: fs,
                current_iteration: Ts
              }, ss === Lv ? "responded" : "dismissed")]: !0
            })
          } else ss === hv && (Hs.$set = jw(jw({}, Hs.$set), {}, {
            [Jv]: (new Date).toISOString()
          }));
          var Gs;
          if (ss === pv) {
            const ss = null == Qs ? void 0 : Qs[qv];
            ss && (Hs.$set = jw(jw({}, Hs.$set), {}, {
              [`${xv}/${ss}`]: (new Date).toISOString()
            }))
          }
          const Cs = jw(jw({}, Hs.properties.$set), Hs.$set);
          if (kf(Cs) || this.setPersonPropertiesForFlags(Cs), !tf(this.config.before_send)) {
            const ss = this._runBeforeSend(Hs);
            if (!ss) return;
            Hs = ss, Hs.uuid = aw(Hs.uuid, ll)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && xH(ss) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const ks = ns.filter((ss => {
            let {
              channel: Qs,
              update: fs
            } = ss;
            var Ts, ws, Ds;
            const Ks = null !== (Ts = null === (ws = Hs.$set) || void 0 === ws ? void 0 : ws[Qs.property]) && void 0 !== Ts ? Ts : Cf(null === (Ds = Hs.properties) || void 0 === Ds ? void 0 : Ds.$set) ? Hs.properties.$set[Qs.property] : void 0;
            return (null == fs ? void 0 : fs.pending) && Ks === fs.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Hs);
          const hs = null !== (Ts = null == fs ? void 0 : fs._url) && void 0 !== Ts ? Ts : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Zs = "recordings" === (null == fs ? void 0 : fs._batchKey) || /\/s\/(?:\?|$)/.test(hs),
            Ls = jw(jw(jw({
              method: "POST",
              url: hs,
              data: Hs,
              compression: "best-available",
              preferSyncCompression: null == fs ? void 0 : fs.send_instantly,
              timestampMode: Zs ? "body" : "capture-body",
              batchKey: null == fs ? void 0 : fs._batchKey
            }, Zs && (null === (ws = Hs.properties) || void 0 === ws ? void 0 : ws.$session_id) ? {
              batchGroup: Hs.properties.$session_id + (Hs.properties.$window_id ? `-${Hs.properties.$window_id}` : "")
            } : {}), (null == fs ? void 0 : fs.transport) ? {
              transport: fs.transport
            } : {}), ks.length ? {
              fireCallbackOnDrop: !0,
              callback: ss => {
                if (ss.statusCode >= 200 && 300 > ss.statusCode)
                  for (const {
                      channel: Qs,
                      update: fs
                    }
                    of ks) this._markMetaIdentifierDelivered(Qs, fs.value)
              }
            } : {});
          if (!this.config.request_batching || fs && !(null == fs ? void 0 : fs._batchKey) || (null == fs ? void 0 : fs.send_instantly)) {
            var ts;
            let ss;
            !Ls.transport && !Ls.callback && kf(null !== (ts = this.config.request_headers) && void 0 !== ts ? ts : {}) && this._isPageUnloading && (ss = "sendBeacon"), this._send_retriable_request(Ls, ss)
          } else this._requestQueue.enqueue(Ls);
          return Hs
        }
        _addCaptureHook(ss) {
          return this.on("eventCaptured", (Qs => ss(Qs.event, Qs)))
        }
        getExtension(ss) {
          var Qs;
          return null === (Qs = this._browserClientAdapter) || void 0 === Qs ? void 0 : Qs.getExtension(ss)
        }
        _getBrowserClientAdapter() {
          var ss;
          return null !== (ss = this._browserClientAdapter) && void 0 !== ss ? ss : this._browserClientAdapter = new hH(this)
        }
        _registerExtensionEventProperties(ss) {
          this._extensionEventPropertyProducers.push(ss);
          let Qs = !0;
          return () => {
            if (!Qs) return;
            Qs = !1;
            const fs = this._extensionEventPropertyProducers.indexOf(ss); - 1 !== fs && this._extensionEventPropertyProducers.splice(fs, 1)
          }
        }
        _processCookieIdentityChange() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Qs, fs, Ts;
          return !!(null === (Qs = this.persistence) || void 0 === Qs ? void 0 : Qs.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Ts = this.sessionPersistence) || void 0 === Ts || Ts.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (fs = this.featureFlags) || void 0 === fs || fs.reset(), ss && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(ss, Qs, fs, Ts, Ds) {
          if (fs = fs || new Date, !this.persistence || !this.sessionPersistence) return Qs;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Ks = Ds ? void 0 : this.persistence.remove_event_timer(ss);
          let ls = jw({}, Qs);
          if (ls.token = this.config.token, ls.$config_defaults = this.config.defaults, this._inCookielessMode() && (ls[LQ] = !0), "$snapshot" === ss) {
            const ss = jw(jw({}, this.persistence.properties()), this.sessionPersistence.properties());
            return ls.distinct_id = ss.distinct_id, (!Zf(ls.distinct_id) && !Jf(ls.distinct_id) || Lf(ls.distinct_id)) && VK.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), ls
          }
          const Fs = function(ss, Qs, fs) {
            let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Ds, Ks, ls, Fs;
            if (!lf) return {};
            const vs = ss ? [...bF, ...Qs || []] : [],
              [Us, Hs] = sw(lf),
              [as, Bs] = function(ss) {
                for (let Qs = 0; ww.length > Qs; Qs++) {
                  const [fs, Ts, ws] = ww[Qs], Ds = ss.match(fs);
                  if (Ds) {
                    const Qs = ws && ss.match(ws) || Ds;
                    return [Ts, (null == Qs ? void 0 : Qs[1]) || ""]
                  }
                }
                return ["", ""]
              }(lf),
              Os = function() {
                const ss = "u" > typeof navigator ? navigator : void 0;
                return (null == ss ? void 0 : ss.brave) ? {
                  brave: !0
                } : {}
              }(),
              As = {};
            hf(fs) || (As.detectGoogleSearchApp = fs);
            const Ms = {},
              ys = null === (Ds = navigator) || void 0 === Ds || null === (Ds = Ds.userAgentData) || void 0 === Ds ? void 0 : Ds.platform,
              es = null === (Ks = navigator) || void 0 === Ks ? void 0 : Ks.maxTouchPoints,
              ns = null == oQ || null === (ls = oQ.screen) || void 0 === ls ? void 0 : ls.width,
              Ns = null == oQ || null === (Fs = oQ.screen) || void 0 === Fs ? void 0 : Fs.height,
              cs = null == oQ ? void 0 : oQ.devicePixelRatio;
            hf(ys) || (Ms.userAgentDataPlatform = ys), hf(es) || (Ms.maxTouchPoints = es), hf(ns) || (Ms.screenWidth = ns), hf(Ns) || (Ms.screenHeight = Ns), hf(cs) || (Ms.devicePixelRatio = cs);
            const Gs = gK(XK({
              $os: Us,
              $os_version: Hs,
              $browser: RT(lf, navigator.vendor, Os, As),
              $webview_app: as,
              $webview_app_version: Bs,
              $device: Qw(lf),
              $device_type: fw(lf, Ms),
              $timezone: xF(),
              $timezone_offset: Kv()
            }), {
              $current_url: YF(Ts ? Ow(null == ff ? void 0 : ff.href) : null == ff ? void 0 : ff.href, vs, XF),
              $host: null == ff ? void 0 : ff.host,
              $pathname: null == ff ? void 0 : ff.pathname,
              $raw_user_agent: lf.length > 1e3 ? lf.substring(0, 997) + "..." : lf,
              $browser_version: oT(lf, navigator.vendor, Os, As),
              $browser_language: sv(),
              $browser_language_prefix: Qv(),
              $screen_height: null == oQ ? void 0 : oQ.screen.height,
              $screen_width: null == oQ ? void 0 : oQ.screen.width,
              $viewport_height: null == oQ ? void 0 : oQ.innerHeight,
              $viewport_width: null == oQ ? void 0 : oQ.innerWidth,
              $lib: ws.LIB_NAME,
              $lib_version: ws.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return ws.SDK_DIST_CHANNEL && (Gs.$sdk_dist_channel = ws.SDK_DIST_CHANNEL), Gs
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: ss,
              windowId: Qs
            } = this.sessionManager.checkAndGetSessionAndWindowId(Ds, fs.getTime(), !0);
            ls.$session_id = ss, ls.$window_id = Qs
          }
          this.sessionPropsManager && gK(ls, this.sessionPropsManager.getSessionProps());
          try {
            var vs;
            if (this.sessionRecording) {
              const Qs = this.sessionRecording.sdkDebugProperties,
                fs = !this._replayDebugPropertiesPaused && xH(ss);
              for (const ss in Qs)(fs || Of(IH, ss)) && (ls[ss] = Qs[ss])
            }
            ls.$sdk_debug_retry_queue_size = null === (vs = this._retryQueue) || void 0 === vs ? void 0 : vs.length
          } catch (ss) {
            ls.$sdk_debug_error_capturing_properties = String(ss)
          }
          let Us;
          if (this.requestRouter.region === vH && (ls.$lib_custom_api_host = this.config.api_host), Us = "$pageview" !== ss || Ds ? "$pageleave" !== ss || Ds ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(fs) : this.pageViewManager.doPageView(fs, Ts), ls = gK(ls, Us), "$pageview" === ss && Qf && (ls.title = Qf.title), !hf(Ks)) {
            const ss = fs.getTime() - Ks;
            ls.$duration = parseFloat((ss / 1e3).toFixed(3))
          }
          lf && this.config.opt_out_useragent_filter && (ls.$browser_type = this._is_bot() ? "bot" : "browser");
          const Hs = this.persistence.properties(),
            as = this.sessionPersistence.properties(),
            Bs = ls.$groups,
            Os = Hs.$groups;
          Cf(Bs) && !kf(Bs) && (ls.$groups = jw(jw({}, Cf(Os) ? Os : {}), Bs)), YK(["$referrer", "$referring_domain"], (ss => {
            ss in Hs && delete as[ss]
          }));
          const As = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const ws of this._extensionEventPropertyProducers.slice()) try {
              gK(As, ws())
            } catch (ss) {
              VK.error("Failed to produce browser extension event properties", ss)
            }
          ls = gK({}, Fs, Hs, as, jw(jw({}, As), ls)), ls.$is_identified = this._isIdentified(), Gf(this.config.property_denylist) ? YK(this.config.property_denylist, (function(ss) {
            delete ls[ss]
          })) : VK.error(uH + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Ms = this.config.sanitize_properties;
          Ms && (VK.error(rH), ls = Ms(ls, ss));
          const ys = this._hasPersonProcessing();
          return ls.$process_person_profile = ys, ys && !Ds && this._requirePersonProcessing("_calculate_event_properties"), ls
        }
        _calculate_set_once_properties(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Ts;
          if (!this.persistence || !this._hasPersonProcessing()) return ss;
          if (this._personProcessingSetOncePropertiesSent && !fs) return ss;
          const ws = this.persistence.get_initial_props(),
            Ds = null === (Ts = this.sessionPropsManager) || void 0 === Ts ? void 0 : Ts.getSetOnceProps();
          let Ks = gK({}, ws, Ds || {}, ss || {});
          const ls = this.config.sanitize_properties;
          return ls && (VK.error(rH), Ks = ls(Ks, "$set_once")), Qs && (this._personProcessingSetOncePropertiesSent = !0), kf(Ks) ? void 0 : Ks
        }
        register(ss, Qs) {
          var fs;
          null === (fs = this.persistence) || void 0 === fs || fs.register(ss, Qs)
        }
        register_once(ss, Qs, fs) {
          var Ts;
          null === (Ts = this.persistence) || void 0 === Ts || Ts.register_once(ss, Qs, fs)
        }
        register_for_session(ss) {
          var Qs, fs;
          null === (Qs = this.persistence) || void 0 === Qs || Qs.syncCookieProperties(), this._processCookieIdentityChange(), null === (fs = this.sessionPersistence) || void 0 === fs || fs.register(ss), Object.keys(ss).forEach((ss => this._sessionRegisteredPropKeys.add(ss))), this._persistSessionRegisteredPropKeys()
        }
        unregister(ss) {
          var Qs;
          null === (Qs = this.persistence) || void 0 === Qs || Qs.unregister(ss)
        }
        unregister_for_session(ss) {
          var Qs;
          null === (Qs = this.sessionPersistence) || void 0 === Qs || Qs.unregister(ss), this._sessionRegisteredPropKeys.delete(ss), this._persistSessionRegisteredPropKeys()
        }
        _register_single(ss, Qs) {
          this.register({
            [ss]: Qs
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((ss => {
            var Qs;
            null === (Qs = this.sessionPersistence) || void 0 === Qs || Qs.unregister(ss)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var ss;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (ss = this.sessionPersistence) || void 0 === ss ? void 0 : ss._disabled) || !Ll._is_supported()) return void Ll._remove(this._sessionRegisteredPropertiesStorageKey);
          const Qs = [];
          this._sessionRegisteredPropKeys.forEach((ss => Qs.push(ss))), Qs.length > 0 ? Ll._set(this._sessionRegisteredPropertiesStorageKey, Qs) : Ll._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(ss, Qs) {
          var fs;
          return null === (fs = this.featureFlags) || void 0 === fs ? void 0 : fs.getFeatureFlag(ss, Qs)
        }
        getFeatureFlagPayload(ss) {
          var Qs;
          return null === (Qs = this.featureFlags) || void 0 === Qs ? void 0 : Qs.getFeatureFlagPayload(ss)
        }
        getFeatureFlagResult(ss, Qs) {
          var fs;
          return null === (fs = this.featureFlags) || void 0 === fs ? void 0 : fs.getFeatureFlagResult(ss, Qs)
        }
        getAllFeatureFlags() {
          var ss, Qs;
          return null !== (ss = null === (Qs = this.featureFlags) || void 0 === Qs ? void 0 : Qs.getAllFeatureFlags()) && void 0 !== ss ? ss : []
        }
        isFeatureEnabled(ss, Qs) {
          var fs, Ts;
          return null !== (fs = null === (Ts = this.featureFlags) || void 0 === Ts ? void 0 : Ts.isFeatureEnabled(ss, Qs)) && void 0 !== fs ? fs : null == Qs ? void 0 : Qs.defaultValue
        }
        reloadFeatureFlags() {
          var ss;
          null === (ss = this.featureFlags) || void 0 === ss || ss.reloadFeatureFlags()
        }
        updateFlags(ss, Qs, fs) {
          var Ts;
          null === (Ts = this.featureFlags) || void 0 === Ts || Ts.updateFlags(ss, Qs, fs)
        }
        updateEarlyAccessFeatureEnrollment(ss, Qs, fs) {
          var Ts;
          null === (Ts = this.featureFlags) || void 0 === Ts || Ts.updateEarlyAccessFeatureEnrollment(ss, Qs, fs)
        }
        getEarlyAccessFeatures(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 ? arguments[2] : void 0;
          var Ts;
          return null === (Ts = this.featureFlags) || void 0 === Ts ? void 0 : Ts.getEarlyAccessFeatures(ss, Qs, fs)
        }
        on(ss, Qs) {
          return this._internalEventEmitter.on(ss, Qs)
        }
        onFeatureFlags(ss) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(ss) : (ss([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(ss) {
          return this.surveys ? this.surveys.onSurveysLoaded(ss) : (ss([], {
            isLoaded: !1,
            error: JH
          }), () => {})
        }
        onSessionId(ss) {
          var Qs, fs;
          return null !== (Qs = null === (fs = this.sessionManager) || void 0 === fs ? void 0 : fs.onSessionId(ss)) && void 0 !== Qs ? Qs : () => {}
        }
        getSurveys(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(ss, Qs) : ss([], {
            isLoaded: !1,
            error: JH
          })
        }
        getActiveMatchingSurveys(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(ss, Qs) : ss([], {
            isLoaded: !1,
            error: JH
          })
        }
        onActiveMatchingSurveysChanged(ss) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ss) : (ss([], {
            isLoaded: !1,
            error: JH
          }), () => {})
        }
        renderSurvey(ss, Qs) {
          var fs;
          null === (fs = this.surveys) || void 0 === fs || fs.renderSurvey(ss, Qs)
        }
        displaySurvey(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yH;
          var fs;
          null === (fs = this.surveys) || void 0 === fs || fs.displaySurvey(ss, Qs)
        }
        cancelPendingSurvey(ss) {
          var Qs;
          null === (Qs = this.surveys) || void 0 === Qs || Qs.cancelPendingSurvey(ss)
        }
        canRenderSurvey(ss) {
          var Qs, fs;
          return null !== (Qs = null === (fs = this.surveys) || void 0 === fs ? void 0 : fs.canRenderSurvey(ss)) && void 0 !== Qs ? Qs : {
            visible: !1,
            disabledReason: JH
          }
        }
        canRenderSurveyAsync(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var fs, Ts;
          return null !== (fs = null === (Ts = this.surveys) || void 0 === Ts ? void 0 : Ts.canRenderSurveyAsync(ss, Qs)) && void 0 !== fs ? fs : Promise.resolve({
            visible: !1,
            disabledReason: JH
          })
        }
        _validateIdentifyId(ss) {
          return !ss || Lf(ss) ? (VK.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ss ? (VK.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(ss.toLowerCase()) && !["undefined", "null"].includes(ss.toLowerCase()) || (VK.critical(`The string "${ss}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(ss, Qs, fs) {
          if (!this.__loaded || !this.persistence) return VK.uninitializedWarning("posthog.identify");
          if (Jf(ss) && (ss = ss.toString(), VK.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ss)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Ts = this.get_distinct_id(),
            ws = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Ts,
            Ds = this._processCookieIdentityChange(!1),
            Ks = this.persistence._beginCookieSyncSuppression();
          let ls = !1;
          try {
            const Ts = this.get_distinct_id();
            this.register({
              $user_id: ss
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Ts
            }, ""), ss !== Ts && ss !== this.get_property("__alias") && (this.unregister(Zs), this.register({
              distinct_id: ss
            }));
            const Ks = (this.persistence.get_property("$user_state") || "anonymous") === zQ,
              vs = ss !== Ts,
              Us = !vs && Ks;
            if (vs && Ks) {
              var Fs;
              const ws = this.config.reuseAnonymousId ? {
                distinct_id: ss
              } : {
                distinct_id: ss,
                $anon_distinct_id: Ts
              };
              this.persistence.set_property(NQ, YQ), this.setPersonPropertiesForFlags({
                $set: Qs || {},
                $set_once: fs || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", ws, {
                $set: Qs || {},
                $set_once: fs || {}
              }) && (this._cachedPersonProperties = FH(ss, Qs, fs)), null === (Fs = this.featureFlags) || void 0 === Fs || Fs.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Ts)
            } else if (Us) {
              this.persistence.set_property(NQ, YQ);
              const Ts = Qs || {},
                ws = fs || {};
              this.setPersonPropertiesForFlags({
                $set: Ts,
                $set_once: ws
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Ts,
                $set_once: ws
              }) && (this._cachedPersonProperties = FH(ss, Qs, fs))
            } else(Qs || fs) && this.setPersonProperties(Qs, fs);
            vs || ws || Ds ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Ms)) : Us && (Qs || fs) && this.reloadFeatureFlags(), ls = !0
          } finally {
            Ks && this.persistence._endCookieSyncSuppression(ls)
          }
        }
        setPersonProperties(ss, Qs) {
          if (!ss && !Qs) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const fs = FH(this.get_distinct_id(), ss, Qs);
          this._cachedPersonProperties !== fs ? (this.setPersonPropertiesForFlags({
            $set: ss || {},
            $set_once: Qs || {}
          }, !0), this.capture("$set", {
            $set: ss || {},
            $set_once: Qs || {}
          }) && (this._cachedPersonProperties = fs)) : VK.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(ss) {
          var Qs;
          const fs = (Gf(ss) ? ss : [ss]).filter((ss => Zf(ss) && ss.length > 0));
          0 !== fs.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Qs = this.featureFlags) || void 0 === Qs || Qs.unsetPersonPropertiesForFlags(fs, !0), this.capture("$set", {
            $unset: fs
          }), this._cachedPersonProperties = null)
        }
        group(ss, Qs, fs) {
          var Ts;
          if (!ss || !Qs) return void VK.error("posthog.group requires a group type and group key");
          null === (Ts = this.persistence) || void 0 === Ts || Ts.syncCookieProperties(), this._processCookieIdentityChange();
          const ws = this.getGroups(),
            Ds = ws[ss] !== Qs;
          if (Ds && this.resetGroupPropertiesForFlags(ss), this.register({
              $groups: jw(jw({}, ws), {}, {
                [ss]: Qs
              })
            }), (Ds || fs) && this._hasPersonProcessing()) {
            const Ts = {
              $group_type: ss,
              $group_key: Qs
            };
            fs && (Ts.$group_set = fs), this.capture(PQ, Ts)
          }
          fs && this.setGroupPropertiesForFlags({
            [ss]: fs
          }), Ds && !fs && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var fs;
          null === (fs = this.featureFlags) || void 0 === fs || fs.setPersonPropertiesForFlags(ss, Qs)
        }
        resetPersonPropertiesForFlags() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Qs;
          null === (Qs = this.featureFlags) || void 0 === Qs || Qs.resetPersonPropertiesForFlags(ss)
        }
        setGroupPropertiesForFlags(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var fs;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (fs = this.featureFlags) || void 0 === fs || fs.setGroupPropertiesForFlags(ss, Qs))
        }
        resetGroupPropertiesForFlags(ss) {
          var Qs;
          null === (Qs = this.featureFlags) || void 0 === Qs || Qs.resetGroupPropertiesForFlags(ss)
        }
        reset(ss) {
          const Qs = uf(ss) ? ss : null == ss ? void 0 : ss.resetDeviceID,
            fs = uf(ss) || null == ss ? void 0 : ss.bootstrap;
          this._reset(Qs, !1, fs)
        }
        _reset(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 ? arguments[2] : void 0;
          var Ts, ws, Ds, Ks, ls, Fs;
          if (VK.info("reset"), !this.__loaded) return VK.uninitializedWarning("posthog.reset");
          const vs = null == fs ? void 0 : fs.sessionID;
          this.config.bootstrap = fs || (null === (Ts = this._originalUserConfig) || void 0 === Ts ? void 0 : Ts.bootstrap) || {}, null === (ws = this.featureFlags) || void 0 === ws || null === (Ds = ws.updateConfig) || void 0 === Ds || Ds.call(ws, this.config, this._shouldDisableFlags());
          const Us = this.get_property(ks),
            Hs = this.get_property(hs),
            as = this.get_property(bs);
          null === (Ks = this.sessionRecording) || void 0 === Ks || Ks.flushBeforeIdentityReset();
          const Bs = this.is_capturing();
          Qs || this.consent.reset(), Qs || !Bs || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Os = null === (ls = this.persistence) || void 0 === ls || null === (Fs = ls._beginCookieSyncSuppression) || void 0 === Fs ? void 0 : Fs.call(ls),
            As = this._isConsentTransition;
          this._isConsentTransition = As || Qs;
          let Ms = !1;
          try {
            var ys, es, ns, Ns, cs, Gs, Cs, Zs, Ls, ds, ts, rs, us;
            if (null === (ys = this.persistence) || void 0 === ys || ys.clear(), null === (es = this.sessionPersistence) || void 0 === es || es.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), hf(as) || null === (ds = this.persistence) || void 0 === ds || ds.register({
                $session_recording_remote_config: as
              }), null === (ns = this.surveys) || void 0 === ns || ns.reset(), null === (Ns = this.featureFlags) || void 0 === Ns || Ns.reset(), null === (cs = this.conversations) || void 0 === cs || cs.reset(), null === (Gs = this.logs) || void 0 === Gs || Gs.reset(), null === (Cs = this.metrics) || void 0 === Cs || Cs.reset(), null === (Zs = this.persistence) || void 0 === Zs || Zs.set_property("$user_state", "anonymous"), null === (Ls = this.sessionManager) || void 0 === Ls || Ls.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: ZQ,
              $device_id: null
            }, "");
            else {
              const Qs = this.config.get_device_id(ll());
              this.register_once({
                distinct_id: Qs,
                $device_id: ss ? Qs : Us
              }, ""), ss || hf(Hs) || this.register({
                [hs]: Hs
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), fs && (fs.distinctID && !this._inCookielessMode() && (null === (us = this.persistence) || void 0 === us || us.set_property("$user_state", fs.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: fs.distinctID
              })), null === (ts = this.featureFlags) || void 0 === ts || ts.initialize(), !tf(vs) && !(null === (rs = this.sessionManager) || void 0 === rs ? void 0 : rs.setBootstrapSessionId(vs, !0)))) {
              const ss = jw({}, fs);
              delete ss.sessionID, this.config.bootstrap = ss
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Ms = !0
          } finally {
            var Is, ps;
            this._isConsentTransition = As, Os && (null === (Is = this.persistence) || void 0 === Is || null === (ps = Is._endCookieSyncSuppression) || void 0 === ps || ps.call(Is, Ms))
          }
          this.reloadFeatureFlags()
        }
        shutdown(ss) {
          var Qs = this;
          return Wf((function*() {
            if (!Qs.__loaded) return void VK.uninitializedWarning("posthog.shutdown");
            Qs._isShutdown = !0, clearTimeout(Qs._extensionInitTimeout), Qs._extensionInitTimeout = void 0;
            const ss = Qs._featureFlagsReloadingUnsubscribe;
            Qs._featureFlagsReloadingUnsubscribe = void 0;
            for (const fs of [() => {
                var ss;
                return null === (ss = Qs.sessionRecording) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Qs.logs) || void 0 === ss ? void 0 : ss.flushLogs("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = Qs.metrics) || void 0 === ss ? void 0 : ss.flush("sendBeacon")
              }, () => {
                var ss;
                return null === (ss = Qs.metrics) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Qs.logs) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Qs.surveys) || void 0 === ss ? void 0 : ss.dispose()
              }, () => {
                var ss;
                return null === (ss = Qs.autocapture) || void 0 === ss ? void 0 : ss.dispose()
              }, () => null == ss ? void 0 : ss(), () => {
                var ss;
                return null === (ss = Qs._requestQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = Qs._retryQueue) || void 0 === ss ? void 0 : ss.unload()
              }, () => {
                var ss;
                return null === (ss = Qs.featureFlags) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = Qs.persistence) || void 0 === ss ? void 0 : ss.destroy()
              }, () => {
                var ss;
                return null === (ss = Qs.sessionPersistence) || void 0 === ss ? void 0 : ss.destroy()
              }]) try {
              const ss = fs();
              ss && jf(ss.then) && ss.then(void 0, (ss => {
                VK.error("Error during shutdown", ss)
              }))
            } catch (ss) {
              VK.error("Error during shutdown", ss)
            }
          }))()
        }
        setIdentity(ss, Qs) {
          var fs;
          delete this.config.identity_claims, this.config.identity_distinct_id = ss, this.config.identity_hash = Qs, this.alias(ss), null === (fs = this.conversations) || void 0 === fs || fs._onIdentityChanged()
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
          var ss, Qs;
          return null !== (ss = null === (Qs = this.sessionManager) || void 0 === Qs ? void 0 : Qs.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ss ? ss : ""
        }
        get_session_replay_url(ss) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Qs,
            sessionStartTimestamp: fs
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Ts = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Qs}`);
          if ((null == ss ? void 0 : ss.withTimestamp) && fs) {
            var ws;
            const Qs = null !== (ws = ss.timestampLookBack) && void 0 !== ws ? ws : 10;
            if (!fs) return Ts;
            Ts += `?t=${Math.max(Math.floor(((new Date).getTime()-fs)/1e3)-Qs,0)}`
          }
          return Ts
        }
        alias(ss, Qs) {
          return ss === this.get_property("$people_distinct_id") ? (VK.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (hf(Qs) && (Qs = this.get_distinct_id()), ss !== Qs ? (this._register_single(Zs, ss), this.capture("$create_alias", {
            alias: ss,
            distinct_id: Qs
          })) : (VK.warn("alias matches current distinct_id - skipping api call."), this.identify(ss), -1)) : void 0
        }
        set_config(ss) {
          const Qs = jw({}, this.config);
          if (Cf(ss)) {
            var fs, Ts, ws, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms;
            gK(this.config, bH(ss));
            const cs = this._is_persistence_disabled();
            if (this.persistence) {
              const ss = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var ys, es;
              if (ss && this.sessionPersistence !== this.persistence && (null === (ys = this.sessionPersistence) || void 0 === ys || ys.remove(), null === (es = this.sessionPersistence) || void 0 === es || es.destroy()), this.persistence.update_config(this.config, Qs, cs), ss) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new nv(jw(jw({}, this.config), {}, {
                persistence: "sessionStorage"
              }), cs, !1);
              else {
                var ns;
                null === (ns = this.sessionPersistence) || void 0 === ns || ns.update_config(jw(jw({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), jw(jw({}, Qs), {}, {
                  persistence: "sessionStorage"
                }), cs)
              }
            }
            const Gs = this._checkLocalStorageForDebug(this.config.debug);
            var Ns;
            uf(Gs) && (this.config.debug = Gs), uf(this.config.debug) && (this.config.debug ? (Ds.DEBUG = !0, Ol._is_supported() && Ol._set("ph_debug", !0), VK.info("set_config", {
              config: ss,
              oldConfig: Qs,
              newConfig: jw({}, this.config)
            })) : (Ds.DEBUG = !1, Ol._is_supported() && Ol._remove("ph_debug"))), null === (fs = this.featureFlags) || void 0 === fs || null === (Ts = fs.updateConfig) || void 0 === Ts || Ts.call(fs, this.config, this._shouldDisableFlags()), null === (ws = this.exceptionObserver) || void 0 === ws || ws.onConfigChange(), null === (Ks = this.exceptions) || void 0 === Ks || Ks.onConfigChange(), null === (ls = this.metrics) || void 0 === ls || ls.onConfigChange(), null === (Fs = this.webMCP) || void 0 === Fs || Fs.startIfEnabled(), null === (vs = this.sessionRecording) || void 0 === vs || vs.startIfEnabledOrStop(), null === (Us = this.tracingHeaders) || void 0 === Us || Us.startIfEnabledOrStop(), null === (Hs = this.autocapture) || void 0 === Hs || Hs.startIfEnabled(), null === (as = this.heatmaps) || void 0 === as || as.startIfEnabled(), ("capture_pageview" in ss || "disable_capture_url_hashes" in ss) && (null === (Ns = this.historyAutocapture) || void 0 === Ns || Ns.startIfEnabledOrStop()), null === (Bs = this.exceptionObserver) || void 0 === Bs || Bs.startIfEnabledOrStop(), null === (Os = this.deadClicksAutocapture) || void 0 === Os || Os.startIfEnabledOrStop(), null === (As = this.surveys) || void 0 === As || As.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Ms = this.externalIntegrations) || void 0 === Ms || Ms.startIfEnabledOrStop(), !Qs.segment && this.config.segment && this.persistence && ZF(this, dH, !1)
          }
        }
        _overrideSDKInfo(ss, Qs) {
          Ds.LIB_NAME = ss, Ds.LIB_VERSION = Qs
        }
        startSessionRecording(ss) {
          const Qs = !0 === ss,
            fs = {
              sampling: Qs || !!(null == ss ? void 0 : ss.sampling),
              linked_flag: Qs || !!(null == ss ? void 0 : ss.linked_flag),
              url_trigger: Qs || !!(null == ss ? void 0 : ss.url_trigger),
              event_trigger: Qs || !!(null == ss ? void 0 : ss.event_trigger)
            };
          var Ts, ws, Ds, Ks, ls;
          Object.values(fs).some(Boolean) && (null === (Ts = this.sessionManager) || void 0 === Ts || Ts.checkAndGetSessionAndWindowId(), fs.sampling && (null === (ws = this.sessionRecording) || void 0 === ws || ws.overrideSampling()), fs.linked_flag && (null === (Ds = this.sessionRecording) || void 0 === Ds || Ds.overrideLinkedFlag()), fs.url_trigger && (null === (Ks = this.sessionRecording) || void 0 === Ks || Ks.overrideTrigger("url")), fs.event_trigger && (null === (ls = this.sessionRecording) || void 0 === ls || ls.overrideTrigger("event"))), this.set_config({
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
        captureException(ss, Qs) {
          try {
            if (!this.exceptions) return;
            const fs = this.exceptions.buildProperties(ss, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(jw(jw({}, fs), Qs))
          } catch (ss) {
            return
          }
        }
        addExceptionStep(ss, Qs) {
          var fs;
          null === (fs = this.exceptions) || void 0 === fs || fs.addExceptionStep(ss, Qs)
        }
        captureLog(ss) {
          var Qs;
          null === (Qs = this.logs) || void 0 === Qs || Qs.captureLog(ss)
        }
        get logger() {
          var Qs, fs;
          return null !== (Qs = null === (fs = this.logs) || void 0 === fs ? void 0 : fs.logger) && void 0 !== Qs ? Qs : ss._noopLogger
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
          var Qs, fs;
          return null !== (Qs = null === (fs = this.toolbar) || void 0 === fs ? void 0 : fs.loadToolbar(ss)) && void 0 !== Qs && Qs
        }
        get_property(ss) {
          var Qs;
          return null === (Qs = this.persistence) || void 0 === Qs ? void 0 : Qs.props[ss]
        }
        getSessionProperty(ss) {
          var Qs;
          return null === (Qs = this.sessionPersistence) || void 0 === Qs ? void 0 : Qs.props[ss]
        }
        toString() {
          var ss;
          let Qs = null !== (ss = this.config.name) && void 0 !== ss ? ss : EH;
          return Qs !== EH && (Qs = "posthog." + Qs), Qs
        }
        _isIdentified() {
          var ss, Qs;
          return "identified" === (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss.get_property("$user_state")) || "identified" === (null === (Qs = this.sessionPersistence) || void 0 === Qs ? void 0 : Qs.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var ss, Qs;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && kf(this.getGroups()) && !(null === (ss = this.persistence) || void 0 === ss || null === (ss = ss.props) || void 0 === ss ? void 0 : ss.__alias) && !(null === (Qs = this.persistence) || void 0 === Qs || null === (Qs = Qs.props) || void 0 === Qs ? void 0 : Qs.$epp))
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
          return "never" === this.config.person_profiles ? (VK.error(ss + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(hQ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const ss = this.consent.isOptedOut();
          return this.config.disable_persistence || ss && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var ss, Qs;
          const fs = this._is_persistence_disabled();
          var Ts, ws, Ds;
          return this.is_capturing() || null === (Ts = this.logs) || void 0 === Ts || Ts._onOptOut(), (null === (ss = this.persistence) || void 0 === ss ? void 0 : ss._disabled) !== fs && (null === (ws = this.persistence) || void 0 === ws || ws.set_disabled(fs)), (null === (Qs = this.sessionPersistence) || void 0 === Qs ? void 0 : Qs._disabled) !== fs && (null === (Ds = this.sessionPersistence) || void 0 === Ds || Ds.set_disabled(fs)), this._persistSessionRegisteredPropKeys(), fs
        }
        opt_in_capturing(Qs) {
          var fs;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Ts, ws, Ds, Ks, ls, Fs;
              null === (Ts = this.sessionRecording) || void 0 === Ts || Ts.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (ws = this.sessionManager) || void 0 === ws || ws.destroy(), null === (Ds = this.pageViewManager) || void 0 === Ds || Ds.destroy(), this.sessionManager = new SU(this), this.pageViewManager = new JF(this), this.persistence && (this.sessionPropsManager = new XU(this, this.sessionManager, this.persistence));
              const Qs = null !== (Ks = null === (ls = this.config.__extensionClasses) || void 0 === ls ? void 0 : ls.sessionRecording) && void 0 !== Ks ? Ks : null === (Fs = ss.__defaultExtensionClasses) || void 0 === Fs ? void 0 : Fs.sessionRecording;
              var vs, Us;
              Qs && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Qs(this)), this._lastRemoteConfig && (null === (vs = this.sessionRecording) || void 0 === vs || null === (Us = vs.onRemoteConfig) || void 0 === Us || Us.call(vs, this._lastRemoteConfig)))
            }
            var Hs, as;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (fs = this.sessionRecording) || void 0 === fs || fs.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Hs = this.surveys) || void 0 === Hs || Hs.loadIfEnabled()), (hf(null == Qs ? void 0 : Qs.captureEventName) || (null == Qs ? void 0 : Qs.captureEventName)) && this.capture(null !== (as = null == Qs ? void 0 : Qs.captureEventName) && void 0 !== as ? as : "$opt_in", null == Qs ? void 0 : Qs.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else VK.warn(tH)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : VK.warn(tH)
        }
        _enterCookielessMode() {
          var ss, Qs;
          const fs = this.sessionRecording;
          null == fs || fs.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: ZQ,
            $device_id: null
          }), this._removeExtension(fs), this.sessionRecording = void 0, null === (ss = this.sessionManager) || void 0 === ss || ss.destroy(), null === (Qs = this.pageViewManager) || void 0 === Qs || Qs.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return sf ? sH(sf, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Qf && ("visible" === Qf.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(WQ, {
            title: Qf.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Qf.removeEventListener(cs, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), SK(Qf, cs, this._visibilityStateListener)))
        }
        debug(ss) {
          !1 === ss ? (null == oQ || oQ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == oQ || oQ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const ss = this._originalUserConfig || {};
          return "advanced_disable_flags" in ss ? !!ss.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (VK.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(ss, Qs, fs, Ts, ws) {
            const Ds = Qs in ss && !tf(ss[Qs]),
              Ks = fs in ss && !tf(ss[fs]);
            return Ds ? ss[Qs] : !!Ks && (ws && ws.warn(`Config field '${fs}' is deprecated. Please use '${Qs}' instead. The old field will be removed in a future major version.`), ss[fs])
          }(ss, "advanced_disable_flags", "advanced_disable_decide", 0, VK)
        }
        _runBeforeSend(ss) {
          var Qs;
          if (tf(this.config.before_send)) return ss;
          const fs = Object.keys(null !== (Qs = ss.properties) && void 0 !== Qs ? Qs : {}).filter(pf),
            Ts = Gf(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let ws = ss;
          for (const Ds of Ts) try {
            if (ws = Ds(ws), tf(ws)) {
              const Qs = `Event '${ss.event}' was rejected in beforeSend function`;
              return If(ss.event) ? VK.warn(`${Qs}. This can cause unexpected behavior.`) : VK.info(Qs), null
            }
            ws.properties && !kf(ws.properties) || VK.warn(`Event '${ss.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Qs) {
            return VK.error(`Error in beforeSend function for event '${ss.event}':`, Qs), null
          }
          for (const Ds of fs)
            if (ws.properties && tf(ws.properties[Ds])) return VK.warn(`Event '${ss.event}' had its '${Ds}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return ws
        }
        getPageViewId() {
          var ss;
          return null === (ss = this.pageViewManager._currentPageview) || void 0 === ss ? void 0 : ss.pageViewId
        }
        captureTraceFeedback(ss, Qs) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(ss),
            $ai_feedback_text: Qs
          })
        }
        captureTraceMetric(ss, Qs, fs) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(ss),
            $ai_metric_name: Qs,
            $ai_metric_value: String(fs)
          })
        }
        _checkLocalStorageForDebug(ss) {
          const Qs = uf(ss) && !ss,
            fs = Ol._is_supported() && "true" === Ol._get("ph_debug");
          return !Qs && (!!fs || ss)
        }
      };
    XH.__defaultExtensionClasses = {}, XH._noopLogger = (() => {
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
      function(ss, Qs) {
        for (let fs = 0; Qs.length > fs; fs++) ss.prototype[Qs[fs]] = WK(ss.prototype[Qs[fs]])
      }(XH, ["identify"]);
    var RH = class {
      constructor(ss) {
        this.disabled = !1 === ss;
        const Qs = Cf(ss) ? ss : {};
        this.thresholdPx = Qs.threshold_px || 30, this.timeoutMs = Qs.timeout_ms || 1e3, this.clickCount = Qs.click_count || 3, this.clicks = []
      }
      isRageClick(ss, Qs, fs) {
        if (this.disabled) return !1;
        const Ts = this.clicks[this.clicks.length - 1];
        if (Ts && Math.abs(ss - Ts.x) + Math.abs(Qs - Ts.y) < this.thresholdPx && this.timeoutMs > fs - Ts.timestamp) {
          if (this.clicks.push({
              x: ss,
              y: Qs,
              timestamp: fs
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: ss,
          y: Qs,
          timestamp: fs
        }];
        return !1
      }
    };
    const PH = "$copy_autocapture",
      oH = EK("[AutoCapture]");

    function SH(ss, Qs) {
      return Qs.length > ss ? Qs.slice(0, ss) + "..." : Qs
    }

    function sa(ss) {
      if (ss.previousElementSibling) return ss.previousElementSibling;
      let Qs = ss;
      do {
        Qs = Qs.previousSibling
      } while (Qs && !rl(Qs));
      return Qs
    }
    var Qa = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(ss) {
          var Qs;
          if (!FF(ss)) return !0;
          const fs = null !== (Qs = this._refreshConfig().css_selector_ignorelist) && void 0 !== Qs ? Qs : Wl,
            Ts = new Set;
          let ws = ss;
          for (; ws;) {
            if (Ts.size >= 1e3 || Ts.has(ws)) return !0;
            Ts.add(ws);
            const ss = ws,
              Qs = ml(ss);
            if (Of(Qs, "ph-no-capture") || Of(Qs, "ph-sensitive") || vF(ss) || fs.some((Qs => Yl(ss, Qs)))) return !0;
            const Ds = ws.parentNode;
            ws = pl(Ds) ? Ds.host : Ds && rl(Ds) ? Ds : null
          }
          return !1
        }
        _trackPointer(ss) {
          if (!this.isEnabled || "pointercancel" === ss.type) return void this._clearPointer();
          if ("pointerdown" === ss.type) {
            this._clearPointer();
            const fs = El(ss);
            var Qs;
            return void(ss.isPrimary && 0 === ss.button && !ss.ctrlKey && fs && rl(fs) && (this._pointerDown = {
              target: fs,
              excluded: this._isExcludedPointerTarget(fs),
              id: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              released: !1,
              distinctId: null === (Qs = this._client) || void 0 === Qs ? void 0 : Qs.distinctId
            }))
          }
          const fs = this._pointerDown;
          fs && (ss.pointerId !== fs.id || Math.abs(ss.clientX - fs.x) > 5 || Math.abs(ss.clientY - fs.y) > 5 ? this._clearPointer() : "pointerup" === ss.type && (fs.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(ss) {
          var Qs;
          const fs = this._pointerDown;
          this._clearPointer();
          const Ts = El(ss);
          if ((null == fs ? void 0 : fs.released) && fs.target.isConnected && fs.distinctId === (null === (Qs = this._client) || void 0 === Qs ? void 0 : Qs.distinctId) && ss.pointerId === fs.id && (ss.detail > 0 || "touch" === ss.pointerType || "pen" === ss.pointerType) && 0 === ss.button && 5 >= Math.abs(ss.clientX - fs.x) && 5 >= Math.abs(ss.clientY - fs.y) && Ts && (ul(Ts, "html") || ul(Ts, "body"))) {
            var ws;
            if (fs.excluded) return null;
            const ss = null !== (ws = this._refreshConfig().css_selector_ignorelist) && void 0 !== ws ? ws : Wl;
            return [Ts, null == Qf ? void 0 : Qf.documentElement, null == Qf ? void 0 : Qf.body].some((Qs => {
              if (!Qs) return !1;
              const fs = ml(Qs);
              return Of(fs, "ph-no-capture") || Of(fs, "ph-sensitive") || !FF(Qs) || vF(Qs) || ss.some((ss => Yl(Qs, ss)))
            })) ? null : fs.target
          }
        }
        constructor(ss) {
          this._configSource = ss, this.name = cH, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new RH(this._config.rageclick), this._elementSelectors = null
        }
        setup(ss) {
          this._compileUrlPatterns(), this._client = ss;
          const Qs = ss.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Qs.dispose() : (this._remoteConfigSubscription = Qs, this.startIfEnabled())
        }
        dispose() {
          var ss;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var ss, Qs;
          return this._refreshConfig(), this._config.url_allowlist = null === (ss = this._config.url_allowlist) || void 0 === ss ? void 0 : ss.map((ss => new RegExp(ss))), this._config.url_ignorelist = null === (Qs = this._config.url_ignorelist) || void 0 === Qs ? void 0 : Qs.map((ss => new RegExp(ss))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void oH.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!oQ || !Qf) return;
          const ss = this._domEventHandler = ss => {
            ss = ss || (null == oQ ? void 0 : oQ.event);
            try {
              if ("blur" === ss.type) return void this._clearPointer();
              if (0 === ss.type.indexOf("pointer")) return void this._trackPointer(ss);
              const Qs = "click" === ss.type ? this._recoverClickTarget(ss) : void 0;
              if (df(Qs)) return;
              this._captureEvent(ss, "$autocapture", Qs)
            } catch (ss) {
              oH.error("Failed to capture event", ss)
            }
          };
          if (SK(oQ, "blur", ss), SK(Qf, "submit", ss, {
              capture: !0
            }), SK(Qf, "change", ss, {
              capture: !0
            }), SK(Qf, "click", ss, {
              capture: !0
            }), YK(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Qs => {
              SK(Qf, Qs, ss, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const ss = this._copiedTextHandler = ss => {
              ss = ss || (null == oQ ? void 0 : oQ.event);
              try {
                this._captureEvent(ss, PH)
              } catch (ss) {
                oH.error("Failed to capture clipboard event", ss)
              }
            };
            SK(Qf, "copy", ss, {
              capture: !0
            }), SK(Qf, "cut", ss, {
              capture: !0
            }), SK(Qf, "paste", ss, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == oQ || oQ.removeEventListener("blur", this._domEventHandler), YK(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ss => {
            null == Qf || Qf.removeEventListener(ss, this._domEventHandler, !0)
          })), null == Qf || Qf.removeEventListener("submit", this._domEventHandler, !0), null == Qf || Qf.removeEventListener("change", this._domEventHandler, !0), null == Qf || Qf.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Qf || Qf.removeEventListener("copy", this._copiedTextHandler, !0), null == Qf || Qf.removeEventListener("cut", this._copiedTextHandler, !0), null == Qf || Qf.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(ss) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !ss.ok) return void this.startIfEnabled();
          const Qs = ss.config;
          Qs.elementsChainAsString && (this._elementsChainAsString = Qs.elementsChainAsString);
          const fs = Qs.autocapture_opt_out;
          var Ts;
          uf(fs) && (null === (Ts = this._client) || void 0 === Ts || Ts.kv.set("$autocapture_disabled_server_side", fs), this._isDisabledServerSide = fs), this.startIfEnabled()
        }
        setElementSelectors(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          ss.size ? this._elementSelectorsByOwner.set(Qs, new Set(ss)) : this._elementSelectorsByOwner.delete(Qs);
          const fs = new Set;
          this._elementSelectorsByOwner.forEach((ss => {
            ss.forEach((ss => fs.add(ss)))
          })), this._elementSelectors = fs
        }
        getElementSelectors(ss, Qs) {
          var fs;
          const Ts = [];
          return null === (fs = this._elementSelectors) || void 0 === fs || fs.forEach((fs => {
            const ws = null == Qf ? void 0 : Qf.querySelectorAll(fs);
            null == ws || ws.forEach((ws => {
              ss !== ws && Qs !== ws || Of(Ts, fs) || Ts.push(fs)
            }))
          })), Ts
        }
        get isEnabled() {
          var ss, Qs;
          if (this._disposed) return !1;
          const fs = null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get(ps),
            Ts = this._isDisabledServerSide,
            ws = this._refreshConfig();
          if (!ws.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Ds = ws.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (df(Ts) && !uf(fs) && !Ds) return !1;
          const Ks = null !== (Qs = this._isDisabledServerSide) && void 0 !== Qs ? Qs : !!fs;
          return !!ws.enabled && !Ks
        }
        _captureEvent(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            fs = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Ts = fs || El(ss);
          Il(Ts) && (Ts = Ts.parentNode || null);
          const ws = this._compileUrlPatterns();
          var Ds;
          "$autocapture" === Qs && "click" === ss.type && ss instanceof MouseEvent && ws.rageclick && (null === (Ds = this.rageclicks) || void 0 === Ds ? void 0 : Ds.isRageClick(ss.clientX, ss.clientY, ss.timeStamp || (new Date).getTime())) && DF(Ts, ws.rageclick) && this._captureEvent(ss, "$rageclick", fs);
          const Ks = Qs === PH,
            ls = Ks ? jw(jw({}, ws), {}, {
              dom_event_allowlist: void 0
            }) : ws;
          if (Ts && function(ss, Qs, fs, Ts, ws, Ds) {
              var Ks;
              if (!oQ || KF(ss)) return !1;
              if ((null == fs ? void 0 : fs.url_allowlist) && !ql(fs.url_allowlist, Ds)) return !1;
              if ((null == fs ? void 0 : fs.url_ignorelist) && ql(fs.url_ignorelist, Ds)) return !1;
              if (null == fs ? void 0 : fs.dom_event_allowlist) {
                const ss = fs.dom_event_allowlist;
                if (ss && !ss.some((ss => Qs.type === ss))) return !1
              }
              const {
                parentIsUsefulElement: ls,
                targetElementList: Fs
              } = lF(ss, Ts);
              if (! function(ss, Qs) {
                  const fs = null == Qs ? void 0 : Qs.element_allowlist;
                  if (hf(fs)) return !0;
                  for (const Ts of ss)
                    if (fs.some((ss => Ts.tagName.toLowerCase() === ss))) return !0;
                  return !1
                }(Fs, fs)) return !1;
              if (!gl(Fs, null == fs ? void 0 : fs.css_selector_allowlist)) return !1;
              if (gl(Fs, null !== (Ks = null == fs ? void 0 : fs.css_selector_ignorelist) && void 0 !== Ks ? Ks : Wl)) return !1;
              try {
                const fs = oQ.getComputedStyle(ss);
                if (fs && "pointer" === fs.getPropertyValue("cursor") && "click" === Qs.type) return !0
              } catch (ss) {}
              const vs = ss.tagName.toLowerCase();
              switch (vs) {
                case "html":
                  return !1;
                case "form":
                  return (ws || ["submit"]).indexOf(Qs.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (ws || ["change", "click"]).indexOf(Qs.type) >= 0;
                default:
                  return ls ? (ws || ["click"]).indexOf(Qs.type) >= 0 : (ws || ["click"]).indexOf(Qs.type) >= 0 && (zl.indexOf(vs) > -1 || "true" === ss.getAttribute("contenteditable"))
              }
            }(Ts, ss, ls, Ks, Ks ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: ws.getCurrentUrl
              }
            })) {
            var Fs;
            const {
              props: fs,
              explicitNoCapture: Ds,
              target: Ks
            } = function(ss, Qs) {
              let {
                e: fs,
                maskAllElementAttributes: Ts,
                maskAllText: ws,
                elementAttributeIgnoreList: Ds,
                elementsChainAsString: Ks,
                disableCaptureUrlHashes: ls
              } = Qs;
              var Fs, vs;
              if (!rl(ss)) return {
                props: {}
              };
              const Us = [ss],
                Hs = new Set([ss]);
              let as = ss;
              for (; as.parentNode && !ul(as, "body") && 1e3 > Us.length;)
                if (pl(as.parentNode)) {
                  const ss = as.parentNode.host;
                  if (Hs.has(ss)) break;
                  Hs.add(ss), Us.push(ss), as = ss
                } else {
                  if (!rl(as.parentNode)) break;
                  if (Hs.has(as.parentNode)) break;
                  Hs.add(as.parentNode), Us.push(as.parentNode), as = as.parentNode
                } const Bs = "click" === fs.type && "http://www.w3.org/2000/svg" === ss.namespaceURI ? Us.findIndex((ss => ul(ss, "button") || ul(ss, "a"))) : -1;
              Bs > 0 && (ws = ws || Us.slice(0, Bs + 1).some((ss => !FF(ss) || vF(ss))));
              const Os = [],
                As = {};
              let Ms, ys = !1,
                es = !1;
              if (YK(Us, (ss => {
                  const Qs = FF(ss);
                  if (ul(ss, "a") && !Ts && !(null == Ds ? void 0 : Ds.includes("href"))) {
                    const fs = ss.getAttribute("href");
                    ys = !!(Qs && fs && yF(fs)) && (ls ? Ow(fs) : fs)
                  }
                  Of(ml(ss), "ph-no-capture") && (es = !0), Os.push(function(ss, Qs, fs, Ts) {
                    let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Ds = ss.tagName.toLowerCase(),
                      Ks = {
                        tag_name: Ds
                      };
                    zl.indexOf(Ds) > -1 && !fs && (Ks.$el_text = "a" === Ds.toLowerCase() || "button" === Ds.toLowerCase() ? SH(1024, eF(ss)) : SH(1024, Vl(ss)));
                    const ls = ml(ss);
                    Qs || (null == Ts ? void 0 : Ts.includes("class")) || 0 >= ls.length || (Ks.classes = ls.filter((function(ss) {
                      return "" !== ss
                    }))), YK(ss.attributes, (function(fs) {
                      var Ds;
                      if ((!vF(ss) || -1 !== ["name", "id", "class", "aria-label"].indexOf(fs.name)) && !(null == Ts ? void 0 : Ts.includes(fs.name)) && !Qs && yF(fs.value) && (!Zf(Ds = fs.name) || "_ngcontent" !== Ds.substring(0, 10) && "_nghost" !== Ds.substring(0, 7))) {
                        let ss = fs.value;
                        "class" === fs.name && (ss = xl(ss).join(" ")), Ks["attr__" + fs.name] = SH(1024, "href" === fs.name && ws ? Ow(ss) : ss)
                      }
                    }));
                    let Fs = 1,
                      vs = 1,
                      Us = ss;
                    for (; Us = sa(Us);) Fs++, Us.tagName === ss.tagName && vs++;
                    return Ks.nth_child = Fs, Ks.nth_of_type = vs, Ks
                  }(ss, Ts, ws, Ds, ls)), YK(function(ss) {
                    if (!FF(ss)) return {};
                    const Qs = {};
                    return YK(ss.attributes, (function(ss) {
                      if (ss.name && 0 === ss.name.indexOf("data-ph-capture-attribute")) {
                        const fs = ss.name.replace("data-ph-capture-attribute-", ""),
                          Ts = ss.value;
                        fs && Ts && yF(Ts) && (Qs[fs] = Ts)
                      }
                    })), Qs
                  }(ss), ((ss, Qs) => {
                    ({}).hasOwnProperty.call(As, Qs) || (As[Qs] = ss)
                  }))
                })), es) return {
                props: {},
                explicitNoCapture: es
              };
              if (Bs > 0 && (ss = Us[Bs], Os.splice(0, Bs)), ws || (Os[0].$el_text = ul(ss, "a") || ul(ss, "button") ? eF(ss) : Vl(ss)), ys) {
                var ns, Ns;
                Os[0].attr__href = ys;
                const ss = null === (ns = EF(ys)) || void 0 === ns ? void 0 : ns.host,
                  Qs = null == oQ || null === (Ns = oQ.location) || void 0 === Ns ? void 0 : Ns.host;
                ss && Qs && ss !== Qs && (Ms = ys)
              }
              return {
                props: gK((Gs = fs.type, {
                  $event_type: Gs,
                  $ce_version: 1
                }), Ks ? {} : {
                  $elements: Os
                }, {
                  $elements_chain: (cs = Os, Gf(cs) ? function(ss) {
                    return ss.map((ss => {
                      var Qs, fs;
                      let Ts = "";
                      if (ss.tag_name && (Ts += ss.tag_name), ss.attr_class) {
                        ss.attr_class.sort();
                        for (const Qs of ss.attr_class) Ts += `.${Qs.replace(/"/g,"")}`
                      }
                      const ws = jw(jw(jw(jw({}, ss.text ? {
                          text: ss.text
                        } : {}), {}, {
                          "nth-child": null !== (Qs = ss.nth_child) && void 0 !== Qs ? Qs : 0,
                          "nth-of-type": null !== (fs = ss.nth_of_type) && void 0 !== fs ? fs : 0
                        }, ss.href ? {
                          href: ss.href
                        } : {}), ss.attr_id ? {
                          attr_id: ss.attr_id
                        } : {}), ss.attributes),
                        Ds = {};
                      return bK(ws).sort(((ss, Qs) => {
                        let [fs] = ss, [Ts] = Qs;
                        return function(ss, Qs) {
                          return Qs > ss ? -1 : ss > Qs ? 1 : 0
                        }(fs, Ts)
                      })).forEach((ss => {
                        let [Qs, fs] = ss;
                        return Ds[NF(Qs.toString())] = NF(fs.toString())
                      })), Ts += ":", Ts += bK(Ds).map((ss => {
                        let [Qs, fs] = ss;
                        return `${Qs}="${fs}"`
                      })).join(""), Ts
                    })).join(";")
                  }(function(ss) {
                    return ss.map((ss => {
                      var Qs, fs;
                      const Ts = {
                        text: null === (Qs = ss.$el_text) || void 0 === Qs ? void 0 : Qs.slice(0, 400),
                        tag_name: ss.tag_name,
                        href: null === (fs = ss.attr__href) || void 0 === fs ? void 0 : fs.slice(0, 2048),
                        attr_class: cF(ss),
                        attr_id: ss.attr__id,
                        nth_child: ss.nth_child,
                        nth_of_type: ss.nth_of_type,
                        attributes: {}
                      };
                      return bK(ss).filter((ss => {
                        let [Qs] = ss;
                        return 0 === Qs.indexOf("attr__")
                      })).forEach((ss => {
                        let [Qs, fs] = ss;
                        return Ts.attributes[Qs] = fs
                      })), Ts
                    }))
                  }(cs)) : "")
                }, (null === (Fs = Os[0]) || void 0 === Fs ? void 0 : Fs.$el_text) ? {
                  $el_text: null === (vs = Os[0]) || void 0 === vs ? void 0 : vs.$el_text
                } : {}, Ms && "click" === fs.type ? {
                  $external_click_url: Ms
                } : {}, As),
                target: ss
              };
              var cs, Gs
            }(Ts, {
              e: ss,
              maskAllElementAttributes: ws.maskAllElementAttributes,
              maskAllText: ws.maskAllText,
              elementAttributeIgnoreList: ws.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: ws.disableCaptureUrlHashes
            });
            if (Ds) return !1;
            const ls = this.getElementSelectors(Ts, Ks);
            if (ls && ls.length > 0 && (fs.$element_selectors = ls), Qs === PH) {
              const Qs = ss.type || "clipboard";
              if ("paste" !== Qs) {
                var vs, Us;
                const ss = null == oQ || null === (vs = oQ.getSelection()) || void 0 === vs ? void 0 : vs.toString(),
                  Qs = il(ss);
                if (!Qs) return !1;
                fs.$selected_content = Qs, fs.$clipboard_text_length = null !== (Us = null == ss ? void 0 : ss.length) && void 0 !== Us ? Us : 0
              }
              fs.$copy_type = Qs
            }
            return null === (Fs = this._client) || void 0 === Fs || Fs.capture(Qs, fs), !0
          }
        }
        isBrowserSupported() {
          return jf(null == Qf ? void 0 : Qf.querySelectorAll)
        }
      },
      fa = class {
        constructor(ss) {
          this._instance = ss
        }
        refresh(ss) {
          const Qs = this._instance.config,
            fs = Cf(Qs.autocapture) ? Qs.autocapture : void 0;
          ss.enabled = !!Qs.autocapture, ss.rageclick = Qs.rageclick, ss.maskAllElementAttributes = Qs.mask_all_element_attributes, ss.maskAllText = Qs.mask_all_text, ss.disableCaptureUrlHashes = Qs.disable_capture_url_hashes, ss.getCurrentUrl = Qs.get_current_url, ss.remoteRequestsDisabled = this._instance._shouldDisableFlags(), ss.url_allowlist = null == fs ? void 0 : fs.url_allowlist, ss.url_ignorelist = null == fs ? void 0 : fs.url_ignorelist, ss.dom_event_allowlist = null == fs ? void 0 : fs.dom_event_allowlist, ss.element_allowlist = null == fs ? void 0 : fs.element_allowlist, ss.css_selector_allowlist = null == fs ? void 0 : fs.css_selector_allowlist, ss.css_selector_ignorelist = null == fs ? void 0 : fs.css_selector_ignorelist, ss.element_attribute_ignorelist = null == fs ? void 0 : fs.element_attribute_ignorelist, ss.capture_copied_text = null == fs ? void 0 : fs.capture_copied_text
        }
      };
    const Ta = EK("[ExceptionAutocapture]"),
      wa = () => {},
      Da = ss => {
        var Qs;
        if (jf(ss)) return null !== (Qs = ss.__posthog_layer__) && void 0 !== Qs ? Qs : ss.__rrweb_layer__
      };

    function Ka(ss, Qs, fs) {
      try {
        if (!(Qs in ss)) return wa;
        const Ts = {
            next: ss[Qs]
          },
          ws = fs((function() {
            for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
            return Ts.next.apply(this, Qs)
          }));
        return jf(ws) && (ws.prototype = ws.prototype || {}, Object.defineProperties(ws, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Ts
          }
        })), ss[Qs] = ws, () => {
          if (ss[Qs] === ws) return void(ss[Qs] = Ts.next);
          let fs = ss[Qs],
            Ds = Da(fs);
          for (; Ds;) {
            if (Ds.next === ws) return void(Ds.next = Ts.next);
            fs = Ds.next, Ds = Da(fs)
          }
        }
      } catch (ss) {
        return wa
      }
    }
    const la = EK("[TracingHeaders]"),
      Fa = EK("[Web Vitals]"),
      va = 9e5,
      Ua = ["CLS", "FCP", "INP", "LCP"],
      Ha = ["INP", "LCP"],
      aa = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Ba = "disabled",
      Oa = "lazy_loading",
      Aa = EK("[SessionRecording]"),
      Ma = [JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ],
      ya = EK("[Heatmaps]");

    function ea(ss) {
      return Cf(ss) && "clientX" in ss && "clientY" in ss && Jf(ss.clientX) && Jf(ss.clientY)
    }
    const na = EK("[Product Tours]"),
      Na = ss => {
        var Qs;
        return !ss.config.disable_product_tours && !!(null === (Qs = ss.persistence) || void 0 === Qs ? void 0 : Qs.get_property(zs))
      },
      ca = ["$set_once", "$set"],
      Ga = EK("[SiteApps]"),
      ja = "Error while initializing PostHog app with config id ",
      Ca = (ss, Qs) => (null == ss ? void 0 : ss.then) ? ss.then(Qs) : Qs(ss),
      ka = "SDK is not enabled or survey functionality is not yet loaded",
      ha = "Disabled. Not loading surveys.";
    var Za = class {
      constructor(ss, Qs) {
        this._configSource = ss, this._initialClientState = Qs, this.name = CH, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = ss => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!ss.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), OH.warn("Remote config unavailable. Not loading surveys.");
          const Qs = ss.config.surveys;
          if (tf(Qs)) return OH.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = uf(Qs) ? Qs : Qs.length > 0, OH.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = ss => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Qs => this._notifyActiveMatchingSurveyCallback(Qs, ss)))
        }
      }
      setup(ss) {
        if (!this._disposed) return this._initializingClient = ss, Ca(ss.kv.initialize(), (() => {
          if (this._initializingClient !== ss || this._disposed) return;
          this._initializingClient = void 0, this._client = ss;
          const Qs = ss.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Qs.dispose() : (this._remoteConfigSubscription = Qs, this.loadIfEnabled())
        }))
      }
      dispose() {
        var ss, Qs, fs, Ts, ws;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, null === (Qs = this._surveyEventReceiver) || void 0 === Qs || Qs.dispose(), this._surveyEventReceiver = null, null === (fs = this._surveyManager) || void 0 === fs || null === (Ts = fs.dispose) || void 0 === Ts || Ts.call(fs), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((ss => {
          ss.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (ws = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ws || ws.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((ss => clearTimeout(ss))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var ss, Qs;
        null === (ss = this._surveyManager) || void 0 === ss || null === (Qs = ss.clearInMemoryInProgressSurveyState) || void 0 === Qs || Qs.call(ss);
        try {
          var fs;
          null === (fs = this._surveyEventReceiver) || void 0 === fs || fs.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const ss = [];
          for (let Qs = 0; Qs < localStorage.length; Qs++) {
            const fs = localStorage.key(Qs);
            ((null == fs ? void 0 : fs.startsWith("seenSurvey_")) || (null == fs ? void 0 : fs.startsWith("inProgressSurvey_"))) && ss.push(fs)
          }
          ss.forEach((ss => localStorage.removeItem(ss)))
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const ss = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void OH.info("Already initializing surveys, skipping...");
        if (ss.disableSurveys) return void OH.info(ha);
        if (ss.cookielessMode && this._configSource.isOptedOut()) return void OH.info("Not loading surveys in cookieless mode without consent.");
        const Qs = this._configSource.getExtensions();
        if (!Qs) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (hf(this._isSurveysEnabled) && !ss.advancedEnableSurveys) return;
        const fs = this._isSurveysEnabled || ss.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const ss = Qs.generateSurveys;
          if (ss) return this._completeSurveyInitialization(ss, fs), void(this._isInitializingSurveys = !1);
          const Ts = Qs.loadExternalDependency;
          if (!Ts) return this._handleSurveyLoadError(EQ), void(this._isInitializingSurveys = !1);
          Ts((ss => {
            try {
              if (this._disposed) return;
              const Qs = this._configSource.getExtensions();
              ss || !(null == Qs ? void 0 : Qs.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", ss) : this._completeSurveyInitialization(Qs.generateSurveys, fs)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (ss) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", ss), ss
        }
      }
      _completeSurveyInitialization(ss, Qs) {
        var fs, Ts;
        if (this._disposed) return;
        this._surveyManager = ss(Qs), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const ws = null === (fs = null !== (Ts = this._client) && void 0 !== Ts ? Ts : this._initialClientState) || void 0 === fs ? void 0 : fs.kv.get(FQ);
        ws && this._registerEventOrActionBasedSurveys(ws), OH.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(ss, Qs) {
        this._surveyInitializationFailed = !0, OH.error(ss, Qs), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((Qs => Qs !== ss))
        }
      }
      getSurveys(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var fs;
        const Ts = null !== (fs = this._client) && void 0 !== fs ? fs : this._initialClientState;
        if (!Ts || this._disposed) return;
        if (this._config.disableSurveys) return OH.info(ha), ss([]);
        const ws = Ts.kv.get(FQ);
        if (ws && !Qs) return ss(ws, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Qs => {
          let {
            surveys: fs,
            context: Ts
          } = Qs;
          this._disposed || ss(fs, Ts)
        })).catch((ss => OH.error("Error in survey callback", ss)));
        const Ds = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Ts.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((ss => {
          try {
            return this._handleSurveyResponse(Ts, ss)
          } catch (ss) {
            return OH.error("Error processing surveys response", ss), this._handleSurveyResponse(Ts, {
              statusCode: 0,
              error: ss
            })
          }
        }), (ss => this._handleSurveyResponse(Ts, {
          statusCode: 0,
          error: ss
        })));
        this._getSurveysInFlightPromise = Ds;
        const Ks = () => {
          this._getSurveysInFlightPromise === Ds && (this._getSurveysInFlightPromise = null)
        };
        Ds.then((Qs => {
          Ks(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Qs.context), ss(Qs.surveys, Qs.context))
        }), Ks).catch((ss => OH.error("Error in survey callback", ss)))
      }
      _sendSurveysRequest(ss, Qs) {
        const fs = this._client;
        return fs ? fs.sendRequest(ss, Qs) : new Promise((ss => ss({
          statusCode: 0,
          error: new Error(ka)
        })))
      }
      _handleSurveyResponse(ss, Qs) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: ka
          }
        };
        const fs = Qs.statusCode;
        if (200 !== fs || !Qs.json) {
          const ss = `Surveys API could not be loaded, status: ${fs}`;
          return 0 !== fs ? OH.error(ss) : Qs.error || OH.warn(ss), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: ss
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Ts = Qs.json.surveys || [];
        return ss.kv.set({
          [FQ]: Ts,
          [vQ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Ts), {
          surveys: Ts,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(ss) {
        var Qs;
        const fs = ss.filter((ss => function(ss) {
          return !(!ss.start_date || ss.end_date)
        }(ss) && (TH(ss) || function(ss) {
          var Qs;
          return !!(null === (Qs = ss.conditions) || void 0 === Qs || null === (Qs = Qs.actions) || void 0 === Qs || null === (Qs = Qs.values) || void 0 === Qs ? void 0 : Qs.length)
        }(ss))));
        null === (Qs = this._surveyEventReceiver) || void 0 === Qs || Qs.replace(fs)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var ss, Qs;
        const fs = null === (ss = null !== (Qs = this._client) && void 0 !== Qs ? Qs : this._initialClientState) || void 0 === ss ? void 0 : ss.kv.get(vQ);
        return Jf(fs) && Date.now() - fs > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Jf(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(ss, Qs) {
        var fs;
        const Ts = {
          id: ss,
          current_iteration: null !== (fs = null == Qs ? void 0 : Qs.iteration) && void 0 !== fs ? fs : null
        };
        AH(Ts);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (ss) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(ss) {
        for (const Qs of this._surveyCallbacks) try {
          if (!ss.isLoaded) return Qs([], ss);
          this.getSurveys(Qs)
        } catch (ss) {
          OH.error("Error in survey callback", ss)
        }
      }
      getActiveMatchingSurveys(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!tf(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ss, Qs);
        OH.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(ss) {
        var Qs, fs;
        if (this._disposed) return () => {};
        const Ts = {
          callback: ss,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Ts), this._startActiveMatchingSurveyConditions();
        const ws = null === (Qs = null !== (fs = this._client) && void 0 !== fs ? fs : this._initialClientState) || void 0 === Qs ? void 0 : Qs.kv.get(FQ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !ws && !tf(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Ts, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Ts), () => {
          var ss;
          Ts.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ss => ss !== Ts)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ss = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ss || ss.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var ss, Qs, fs;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ss = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ss || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Qs = (fs = this._configSource).onMatchingConditionsChanged) || void 0 === Qs ? void 0 : Qs.call(fs, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(ss, Qs) {
        if (this._disposed || !ss.active) return;
        const fs = ++ss.revision,
          Ts = Ts => {
            if (!this._disposed && ss.active && fs === ss.revision) try {
              const fs = null != Qs ? Qs : {
                  isLoaded: !0
                },
                ws = JSON.stringify([Ts, fs]);
              if (ws === ss.lastResult) return;
              ss.lastResult = ws, ss.callback(Ts, fs)
            } catch (ss) {
              OH.error("Error in active matching surveys callback", ss)
            }
          };
        try {
          Qs && !Qs.isLoaded ? Ts([]) : this.getActiveMatchingSurveys(Ts)
        } catch (ss) {
          OH.error("Error in active matching surveys callback", ss)
        }
      }
      _getSurveyById(ss) {
        let Qs = null;
        return this.getSurveys((fs => {
          var Ts;
          Qs = null !== (Ts = fs.find((Qs => Qs.id === ss))) && void 0 !== Ts ? Ts : null
        })), Qs
      }
      _checkSurveyEligibility(ss) {
        if (tf(this._surveyManager)) return {
          eligible: !1,
          reason: ka
        };
        const Qs = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return Qs ? this._surveyManager.checkSurveyEligibility(Qs) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(ss) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (tf(this._surveyManager)) return {
          eligible: !1,
          reason: ka
        };
        const Qs = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        return Qs ? this._surveyManager.checkSurveyRenderability(Qs) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(ss) {
        if (tf(this._surveyManager)) return OH.warn("init was not called"), {
          visible: !1,
          disabledReason: ka
        };
        const Qs = this._checkSurveyRenderability(ss);
        return {
          visible: Qs.eligible,
          disabledReason: Qs.reason
        }
      }
      canRenderSurveyAsync(ss, Qs) {
        return tf(this._surveyManager) ? (OH.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: ka
        })) : new Promise((fs => {
          this.getSurveys((Qs => {
            var Ts;
            const ws = null !== (Ts = Qs.find((Qs => Qs.id === ss))) && void 0 !== Ts ? Ts : null;
            if (ws) {
              const ss = this._checkSurveyRenderability(ws);
              fs({
                visible: ss.eligible,
                disabledReason: ss.reason
              })
            } else fs({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Qs)
        }))
      }
      renderSurvey(ss, Qs, fs) {
        var Ts;
        if (!this._configSource.isCapturing()) return;
        if (tf(this._surveyManager)) return void OH.warn("init was not called");
        const ws = "string" == typeof ss ? this._getSurveyById(ss) : ss;
        if (!(null == ws ? void 0 : ws.id)) return void OH.warn("Survey not found");
        if (!MH.includes(ws.type)) return void OH.warn(`Surveys of type ${ws.type} cannot be rendered in the app`);
        const Ds = null == Qf ? void 0 : Qf.querySelector(Qs);
        if (Ds) {
          if (null === (Ts = ws.appearance) || void 0 === Ts ? void 0 : Ts.surveyPopupDelaySeconds) {
            OH.info(`Rendering survey ${ws.id} with delay of ${ws.appearance.surveyPopupDelaySeconds} seconds`);
            const ss = setTimeout((() => {
              var Qs, Ts;
              this._renderTimeouts.delete(ss), !this._disposed && this._configSource.isCapturing() && (OH.info(`Rendering survey ${ws.id} with delay of ${null===(Qs=ws.appearance)||void 0===Qs?void 0:Qs.surveyPopupDelaySeconds} seconds`), null === (Ts = this._surveyManager) || void 0 === Ts || Ts.renderSurvey(ws, Ds, fs), OH.info(`Survey ${ws.id} rendered`))
            }), 1e3 * ws.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(ss)
          }
          this._surveyManager.renderSurvey(ws, Ds, fs)
        } else OH.warn("Survey element not found")
      }
      displaySurvey(ss, Qs) {
        var fs;
        if (!this._configSource.isCapturing()) return;
        if (tf(this._surveyManager)) return void OH.warn("init was not called");
        const Ts = this._getSurveyById(ss);
        if (!Ts) return void OH.warn("Survey not found");
        let ws = Ts;
        if ((null === (fs = Ts.appearance) || void 0 === fs ? void 0 : fs.surveyPopupDelaySeconds) && Qs.ignoreDelay && (ws = jw(jw({}, Ts), {}, {
            appearance: jw(jw({}, Ts.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Qs.displayType !== rv && Qs.initialResponses && OH.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Qs.ignoreConditions) {
          const ss = this._checkSurveyEligibility(Ts);
          if (!ss.eligible) return void OH.warn("Survey is not eligible to be displayed: ", ss.reason)
        }
        Qs.displayType !== uv ? this._surveyManager.handlePopoverSurvey(ws, Qs) : this.renderSurvey(ws, Qs.selector, Qs.properties)
      }
      cancelPendingSurvey(ss) {
        tf(this._surveyManager) ? OH.warn("init was not called") : this._surveyManager.cancelSurvey(ss)
      }
      handlePageUnload() {
        var ss, Qs;
        null === (ss = this._surveyManager) || void 0 === ss || null === (Qs = ss.handlePageUnload) || void 0 === Qs || Qs.call(ss)
      }
    };

    function La(ss, Qs, fs) {
      if (tf(ss)) return !1;
      switch (fs) {
        case "exact":
          return ss === Qs;
        case "contains": {
          const fs = Qs.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(fs, "i").test(ss)
        }
        case "regex":
          try {
            return new RegExp(Qs).test(ss)
          } catch (ss) {
            return !1
          }
        default:
          return !1
      }
    }
    var da = class {
        constructor(ss) {
          this._instance = ss, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new RU, this._checkStep = (ss, Qs) => this._checkStepEvent(ss, Qs) && this._checkStepUrl(ss, Qs) && this._checkStepElement(ss, Qs) && this._checkStepProperties(ss, Qs), this._checkStepEvent = (ss, Qs) => !(null == Qs ? void 0 : Qs.event) || (null == ss ? void 0 : ss.event) === (null == Qs ? void 0 : Qs.event)
        }
        init() {
          var ss, Qs;
          hf(null === (ss = this._instance) || void 0 === ss ? void 0 : ss._addCaptureHook) || (this._captureHookUnsubscribe = null === (Qs = this._instance) || void 0 === Qs ? void 0 : Qs._addCaptureHook(((ss, Qs) => {
            this.on(ss, Qs)
          })))
        }
        dispose() {
          var ss, Qs;
          null === (ss = this._captureHookUnsubscribe) || void 0 === ss || ss.call(this), this._captureHookUnsubscribe = void 0, null === (Qs = this._instance) || void 0 === Qs || null === (Qs = Qs.autocapture) || void 0 === Qs || Qs.setElementSelectors(new Set, this), this._debugEventEmitter = new RU
        }
        register(ss) {
          var Qs, fs;
          if (!hf(null === (Qs = this._instance) || void 0 === Qs ? void 0 : Qs._addCaptureHook) && (ss.forEach((ss => {
              var Qs;
              this._actionRegistry.add(ss), null === (Qs = ss.steps) || void 0 === Qs || Qs.forEach((ss => {
                this._actionEvents.add((null == ss ? void 0 : ss.event) || "")
              }))
            })), null === (fs = this._instance) || void 0 === fs ? void 0 : fs.autocapture)) {
            const ss = new Set;
            this._actionRegistry.forEach((Qs => {
              var fs;
              null === (fs = Qs.steps) || void 0 === fs || fs.forEach((Qs => {
                (null == Qs ? void 0 : Qs.selector) && ss.add(Qs.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(ss, this)
          }
        }
        replace(ss) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(ss)
        }
        on(ss, Qs) {
          null != Qs && 0 != ss.length && (this._actionEvents.has(ss) || this._actionEvents.has(Qs.event)) && this._actionRegistry.forEach((ss => {
            this._checkAction(Qs, ss) && this._debugEventEmitter.emit("actionCaptured", ss.name)
          }))
        }
        _addActionHook(ss) {
          this.onAction("actionCaptured", (Qs => ss(Qs)))
        }
        _checkAction(ss, Qs) {
          if (null == (null == Qs ? void 0 : Qs.steps)) return !1;
          for (const fs of Qs.steps)
            if (this._checkStep(ss, fs)) return !0;
          return !1
        }
        onAction(ss, Qs) {
          return this._debugEventEmitter.on(ss, Qs)
        }
        _checkStepUrl(ss, Qs) {
          if (null == Qs ? void 0 : Qs.url) {
            var fs;
            const Ts = null == ss || null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$current_url;
            if (!Ts || "string" != typeof Ts) return !1;
            if (!La(Ts, Qs.url, Qs.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(ss, Qs) {
          return !!this._checkStepHref(ss, Qs) && !!this._checkStepText(ss, Qs) && !!this._checkStepSelector(ss, Qs)
        }
        _checkStepHref(ss, Qs) {
          var fs;
          if (!(null == Qs ? void 0 : Qs.href)) return !0;
          const Ts = this._getElementsList(ss);
          if (Ts.length > 0) return Ts.some((ss => La(ss.href, Qs.href, Qs.href_matching || "exact")));
          const ws = (null == ss || null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$elements_chain) || "";
          return !!ws && La(function(ss) {
            const Qs = ss.match(/(?::|")href="(.*?)"/);
            return Qs ? Qs[1] : ""
          }(ws), Qs.href, Qs.href_matching || "exact")
        }
        _checkStepText(ss, Qs) {
          var fs;
          if (!(null == Qs ? void 0 : Qs.text)) return !0;
          const Ts = this._getElementsList(ss);
          if (Ts.length > 0) return Ts.some((ss => La(ss.text, Qs.text, Qs.text_matching || "exact") || La(ss.$el_text, Qs.text, Qs.text_matching || "exact")));
          const ws = (null == ss || null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$elements_chain) || "";
          return !!ws && (Ds = function(ss) {
            const Qs = [],
              fs = /(?::|")text="(.*?)"/g;
            let Ts;
            for (; !tf(Ts = fs.exec(ss));) Qs.includes(Ts[1]) || Qs.push(Ts[1]);
            return Qs
          }(ws), Ks = Qs.text, ls = Qs.text_matching || "exact", Ds.some((ss => La(ss, Ks, ls))));
          var Ds, Ks, ls
        }
        _checkStepSelector(ss, Qs) {
          var fs, Ts;
          if (!(null == Qs ? void 0 : Qs.selector)) return !0;
          const ws = null == ss || null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$element_selectors;
          if (null == ws ? void 0 : ws.includes(Qs.selector)) return !0;
          const Ds = (null == ss || null === (Ts = ss.properties) || void 0 === Ts ? void 0 : Ts.$elements_chain) || "";
          if (Qs.selector_regex && Ds) try {
            return new RegExp(Qs.selector_regex).test(Ds)
          } catch (ss) {
            return !1
          }
          return !1
        }
        _getElementsList(ss) {
          var Qs;
          return null == (null == ss || null === (Qs = ss.properties) || void 0 === Qs ? void 0 : Qs.$elements) ? [] : null == ss ? void 0 : ss.properties.$elements
        }
        _checkStepProperties(ss, Qs) {
          return !(null == Qs ? void 0 : Qs.properties) || 0 === Qs.properties.length || lH(Qs.properties.reduce(((ss, Qs) => {
            const fs = Gf(Qs.value) ? Qs.value.map(String) : null != Qs.value ? [String(Qs.value)] : [];
            return ss[Qs.key] = {
              values: fs,
              operator: Qs.operator || "exact"
            }, ss
          }), {}), null == ss ? void 0 : ss.properties)
        }
      },
      ta = class {
        constructor(ss, Qs) {
          var fs, Ts;
          this._pendingActivatedItems = [], this._instance = ss, this._onActivationChanged = Qs, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (fs = this._instance) || void 0 === fs || null === (Ts = fs.onSessionId) || void 0 === Ts ? void 0 : Ts.call(fs, (ss => this._onSessionIdChanged(ss)))
        }
        _shouldPersistArmedActivation(ss) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(ss) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(ss, Qs) {
          return !!ss && lH(ss.propertyFilters, null == Qs ? void 0 : Qs.properties)
        }
        _buildEventToItemMap(ss, Qs) {
          const fs = new Map;
          return ss.forEach((ss => {
            var Ts;
            null === (Ts = ss.conditions) || void 0 === Ts || null === (Ts = Ts[Qs]) || void 0 === Ts || null === (Ts = Ts.values) || void 0 === Ts || Ts.forEach((Qs => {
              if (null == Qs ? void 0 : Qs.name) {
                const Ts = fs.get(Qs.name) || [];
                Ts.push(ss.id), fs.set(Qs.name, Ts)
              }
            }))
          })), fs
        }
        _getMatchingItems(ss, Qs, fs) {
          const Ts = (fs === cv ? this._eventToItems : this._cancelEventToItems).get(ss);
          let ws = [];
          return this._getItems((ss => {
            ws = ss.filter((ss => null == Ts ? void 0 : Ts.includes(ss.id)))
          })), ws.filter((Ts => {
            var ws;
            const Ds = null === (ws = Ts.conditions) || void 0 === ws || null === (ws = ws[fs]) || void 0 === ws || null === (ws = ws.values) || void 0 === ws ? void 0 : ws.find((Qs => Qs.name === ss));
            return this._doesEventMatchFilter(Ds, Qs)
          }))
        }
        register(ss) {
          this._register(ss, !1)
        }
        replace(ss) {
          this._register(ss, !0)
        }
        _register(ss, Qs) {
          var fs;
          hf(null === (fs = this._instance) || void 0 === fs ? void 0 : fs._addCaptureHook) || (this._setupEventBasedItems(ss, Qs), this._setupActionBasedItems(ss, Qs))
        }
        _setupActionBasedItems(ss, Qs) {
          const fs = ss.filter((ss => {
            var Qs;
            return null === (Qs = ss.conditions) || void 0 === Qs || null === (Qs = Qs.actions) || void 0 === Qs || null === (Qs = Qs.values) || void 0 === Qs ? void 0 : Qs.length
          }));
          var Ts;
          if (Qs && this._actionToItems.clear(), 0 === fs.length) return void(Qs && (null === (Ts = this._actionMatcher) || void 0 === Ts || Ts.replace([])));
          this._actionMatcher || (this._actionMatcher = new da(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((ss => this.onAction(ss))));
          const ws = [];
          fs.forEach((ss => {
            var Qs;
            null === (Qs = ss.conditions) || void 0 === Qs || null === (Qs = Qs.actions) || void 0 === Qs || Qs.values.forEach((Qs => {
              if (ws.push(Qs), Qs.name) {
                var fs;
                const Ts = null !== (fs = this._actionToItems.get(Qs.name)) && void 0 !== fs ? fs : [];
                Ts.includes(ss.id) || Ts.push(ss.id), this._actionToItems.set(Qs.name, Ts)
              }
            }))
          })), Qs ? this._actionMatcher.replace(ws) : this._actionMatcher.register(ws)
        }
        _mergeItemMaps(ss, Qs) {
          Qs.forEach(((Qs, fs) => {
            var Ts;
            const ws = null !== (Ts = ss.get(fs)) && void 0 !== Ts ? Ts : [];
            Qs.forEach((ss => {
              ws.includes(ss) || ws.push(ss)
            })), ss.set(fs, ws)
          }))
        }
        _setupEventBasedItems(ss, Qs) {
          var fs, Ts;
          const ws = ss.filter((ss => {
              var Qs, fs;
              return (null === (Qs = ss.conditions) || void 0 === Qs ? void 0 : Qs.events) && (null === (fs = ss.conditions) || void 0 === fs || null === (fs = fs.events) || void 0 === fs || null === (fs = fs.values) || void 0 === fs ? void 0 : fs.length) > 0
            })),
            Ds = ss.filter((ss => {
              var Qs, fs;
              return (null === (Qs = ss.conditions) || void 0 === Qs ? void 0 : Qs.cancelEvents) && (null === (fs = ss.conditions) || void 0 === fs || null === (fs = fs.cancelEvents) || void 0 === fs || null === (fs = fs.values) || void 0 === fs ? void 0 : fs.length) > 0
            })),
            Ks = this._buildEventToItemMap(ss, cv),
            ls = this._buildEventToItemMap(ss, Gv);
          Qs ? (this._eventToItems = Ks, this._cancelEventToItems = ls) : (this._mergeItemMaps(this._eventToItems, Ks), this._mergeItemMaps(this._cancelEventToItems, ls)), (0 !== ws.length || 0 !== Ds.length || ss.some((ss => {
            var Qs;
            return null === (Qs = ss.conditions) || void 0 === Qs || null === (Qs = Qs.actions) || void 0 === Qs || null === (Qs = Qs.values) || void 0 === Qs ? void 0 : Qs.length
          }))) && (null !== (fs = this._captureHookUnsubscribe) && void 0 !== fs || (this._captureHookUnsubscribe = null === (Ts = this._instance) || void 0 === Ts ? void 0 : Ts._addCaptureHook(((ss, Qs) => {
            this.onEvent(ss, Qs)
          }))))
        }
        onEvent(ss, Qs) {
          var fs, Ts;
          const ws = this._getLogger(),
            Ds = (null == Qs || null === (fs = Qs.properties) || void 0 === fs ? void 0 : fs.$survey_id) || (null == Qs || null === (Ts = Qs.properties) || void 0 === Ts ? void 0 : Ts.$product_tour_id);
          if (Ds && this.getActivatedIds().includes(Ds)) {
            const fs = this._activationOutcome(ss, Ds, Qs);
            if ("consume" === fs) return ws.info("event consumed activated item, removing it", {
              event: ss,
              itemId: Ds
            }), void this._deactivateItems([Ds]);
            if ("persist" === fs) return ws.info("shown item promoted to persisted activation", {
              event: ss,
              itemId: Ds
            }), this._persistActivation(Ds), void this._clearActivationTimestamps([Ds])
          }
          if (this._cancelEventToItems.has(ss)) {
            const fs = this._getMatchingItems(ss, Qs, Gv);
            fs.length > 0 && (ws.info("cancel event matched, cancelling items", {
              event: ss,
              itemsToCancel: fs.map((ss => ss.id))
            }), this._deactivateItems(fs.map((ss => ss.id))), fs.forEach((ss => this._cancelPendingItem(ss.id))))
          }
          if (!this._eventToItems.has(ss)) return;
          ws.info("event name matched", {
            event: ss,
            eventPayload: Qs,
            items: this._eventToItems.get(ss)
          });
          const Ks = this._getMatchingItems(ss, Qs, cv);
          this._activateItems(Ks.map((ss => ss.id)))
        }
        onAction(ss) {
          this._actionToItems.has(ss) && this._activateItems(this._actionToItems.get(ss) || [])
        }
        _activateItems(ss) {
          var Qs, fs;
          if (0 === ss.length) return;
          const Ts = !!(null === (Qs = this._instance) || void 0 === Qs || null === (fs = Qs.get_session_id) || void 0 === fs ? void 0 : fs.call(Qs)),
            ws = [];
          for (const Ds of ss) Ts && this._shouldPersistArmedActivation(Ds) ? this._persistActivation(Ds) && this._recordActivationTimestamp(Ds) : ws.push(Ds);
          ws.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...ws])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(ss) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Qs => Qs !== ss));
          const Qs = this._getPersistedActivatedIds();
          return !Qs.includes(ss) && (this._setActivatedItems([...Qs, ss]), this._stampActivationSession(), !0)
        }
        _deactivateItems(ss) {
          const Qs = new Set(ss);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ss => !Qs.has(ss)));
          const fs = this._getRawPersistedActivatedIds(),
            Ts = fs.filter((ss => !Qs.has(ss)));
          Ts.length !== fs.length && (this._setActivatedItems(Ts), 0 === Ts.length && this._clearActivationSession()), this._clearActivationTimestamps(ss), this._notifyActivationChanged()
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
          const Qs = this._getActivationTimestampsKey();
          if (!Qs) return {};
          const fs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[Qs];
          return fs && "object" == typeof fs ? fs : {}
        }
        _recordActivationTimestamp(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const Qs = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(jw(jw({}, Qs), {}, {
            [ss]: Date.now()
          }))
        }
        _clearActivationTimestamps(ss) {
          if (!this._getActivationTimestampsKey()) return;
          const Qs = this._getRawActivationTimestamps(),
            fs = {};
          let Ts = !1;
          for (const [ws, Ds] of Object.entries(Qs)) ss.includes(ws) ? Ts = !0 : fs[ws] = Ds;
          Ts && (kf(fs) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(fs))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(ss) {
          if (!this._getPersistedActivatedIds().includes(ss)) return;
          const Qs = this._getRawActivationTimestamps()[ss];
          return Jf(Qs) ? Qs : void 0
        }
        _getRawPersistedActivatedIds() {
          var ss;
          const Qs = this._getActivatedKey();
          return (null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[Qs]) || []
        }
        _getPersistedActivatedIds() {
          var ss, Qs, fs;
          const Ts = this._getRawPersistedActivatedIds();
          if (0 === Ts.length) return [];
          const ws = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.props[this._getActivatedSessionKey()],
            Ds = null === (Qs = this._instance) || void 0 === Qs || null === (fs = Qs.get_session_id) || void 0 === fs ? void 0 : fs.call(Qs);
          return Ds && ws === Ds ? Ts : []
        }
        _stampActivationSession() {
          var ss, Qs;
          const fs = null === (ss = this._instance) || void 0 === ss || null === (Qs = ss.get_session_id) || void 0 === Qs ? void 0 : Qs.call(ss);
          fs && this._setActivatedSession(fs)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(ss) {
          var Qs;
          const fs = null === (Qs = this._instance) || void 0 === Qs || null === (Qs = Qs.persistence) || void 0 === Qs ? void 0 : Qs.props[this._getActivatedSessionKey()];
          if (fs && fs !== ss) {
            const ss = this._getRawPersistedActivatedIds(),
              Qs = this._getRawActivationTimestamps();
            ss.length > 0 && (this._setActivatedItems([]), ss.filter((ss => Jf(Qs[ss]))).forEach((ss => this._cancelPendingItem(ss)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), ss.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ss => !this._isItemPermanentlyIneligible(ss)))
        }
        dispose() {
          var ss, Qs, fs;
          null === (ss = this._sessionIdUnsubscribe) || void 0 === ss || ss.call(this), this._sessionIdUnsubscribe = void 0, null === (Qs = this._captureHookUnsubscribe) || void 0 === Qs || Qs.call(this), this._captureHookUnsubscribe = void 0, null === (fs = this._actionMatcher) || void 0 === fs || fs.dispose(), this._actionMatcher = void 0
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
      Ja = class extends ta {
        constructor(ss, Qs) {
          super(ss, Qs)
        }
        _getActivatedKey() {
          return UQ
        }
        _getActivatedSessionKey() {
          return HQ
        }
        _getActivationTimestampsKey() {
          return aQ
        }
        _writeActivationTimestamps(ss) {
          var Qs;
          null === (Qs = this._instance) || void 0 === Qs || null === (Qs = Qs.persistence) || void 0 === Qs || Qs.register({
            $surveys_activated_timestamps: ss
          })
        }
        _clearActivationTimestampsStore() {
          var ss;
          null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss || ss.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(ss) {
          var Qs;
          let fs;
          this._getItems((Qs => {
            fs = Qs.find((Qs => Qs.id === ss))
          }));
          const Ts = null == fs || null === (Qs = fs.appearance) || void 0 === Qs ? void 0 : Qs.surveyPopupDelaySeconds;
          return Jf(Ts) && Ts > 0
        }
        _getShownEventName() {
          return hv
        }
        _getItems(ss) {
          var Qs;
          null === (Qs = this._instance) || void 0 === Qs || Qs.getSurveys(ss)
        }
        _cancelPendingItem(ss) {
          var Qs;
          null === (Qs = this._instance) || void 0 === Qs || Qs.cancelPendingSurvey(ss)
        }
        _getLogger() {
          return OH
        }
        _setActivatedItems(ss) {
          var Qs;
          null === (Qs = this._instance) || void 0 === Qs || null === (Qs = Qs.persistence) || void 0 === Qs || Qs.register({
            $surveys_activated: ss
          })
        }
        _setActivatedSession(ss) {
          var Qs;
          null === (Qs = this._instance) || void 0 === Qs || null === (Qs = Qs.persistence) || void 0 === Qs || Qs.register({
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
        _activationOutcome(ss, Qs, fs) {
          var Ts;
          if (ss === Lv && !1 === (null == fs || null === (Ts = fs.properties) || void 0 === Ts ? void 0 : Ts.$survey_completed)) return "ignore";
          let ws;
          return this._getItems((ss => {
            ws = ss.find((ss => ss.id === Qs))
          })), !ws || function(ss) {
            var Qs;
            return TH(ss) && !!(null === (Qs = ss.conditions) || void 0 === Qs || null === (Qs = Qs.events) || void 0 === Qs ? void 0 : Qs.repeatedActivation) || "always" === ss.schedule
          }(ws) ? ss === hv ? "consume" : "ignore" : ss === hv ? "persist" : ss === Zv || ss === Lv ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      ra = class {
        constructor(ss) {
          this._instance = ss
        }
        initialize() {}
        get(ss) {
          if ("string" == typeof ss) return this._instance.get_property(ss);
          const Qs = {};
          for (const fs of ss) {
            const ss = this._instance.get_property(fs);
            hf(ss) || (Qs[fs] = ss)
          }
          return Qs
        }
        set(ss, Qs) {
          this._instance.register("string" == typeof ss ? {
            [ss]: Qs
          } : ss)
        }
        remove(ss) {
          "string" != typeof ss ? ss.forEach((ss => this._instance.unregister(ss))) : this._instance.unregister(ss)
        }
      },
      ua = class {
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
          const ss = null == vf ? void 0 : vf.__PosthogExtensions__;
          if (!ss) return;
          const {
            generateSurveys: Qs,
            loadExternalDependency: fs
          } = ss;
          return {
            generateSurveys: Qs ? ss => Qs(this._instance, ss) : void 0,
            loadExternalDependency: fs ? ss => fs(this._instance, "surveys", ss) : void 0
          }
        }
        createEventReceiver(ss) {
          return new Ja(this._instance, ss)
        }
        onMatchingConditionsChanged(ss) {
          const Qs = this._instance._addCaptureHook((Qs => {
              "$pageview" !== Qs && Qs !== hv && Qs !== Zv && Qs !== Lv || ss()
            })),
            fs = () => ss();
          SK(oQ, "PHSurveyShown", fs);
          let Ts = !1;
          const ws = this._instance.onFeatureFlags((() => {
            Ts && ss()
          }));
          return Ts = !0, () => {
            Ts = !1, Qs(), ws(), null == oQ || oQ.removeEventListener("PHSurveyShown", fs)
          }
        }
      };
    const Ia = (null == oQ ? void 0 : oQ.location) ? gF(oQ.location.hash, "__posthog") || gF(location.hash, "state") : null,
      pa = "_postHogToolbarParams",
      xa = EK("[Toolbar]"),
      qa = EK("[FeatureFlags]"),
      ma = EK("[FeatureFlags]", {
        debugEnabled: !0
      }),
      ia = "\" failed. Feature flags didn't load in time.",
      Va = [502, 504],
      Ea = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      za = "connection_error",
      Ya = ss => {
        const Qs = {};
        for (let fs = 0; ss.length > fs; fs++) Qs[ss[fs]] = !0;
        return Qs
      },
      ga = ss => {
        const Qs = {};
        for (const [fs, Ts] of bK(ss || {})) Ts && (Qs[fs] = Ts);
        return Qs
      };
    var ba = class {
      constructor(ss) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = qa, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const ss = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, ss && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var ss, Qs;
          const fs = this._refreshIntervalMs,
            Ts = null !== (ss = this._dueRefreshIntervalMs) && void 0 !== ss ? ss : fs;
          hf(fs) || hf(Ts) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Qs = this._lastRefreshAt) && void 0 !== Qs ? Qs : 0) < Ts || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? fs : Math.min(2 * Ts, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = ss, this._logger = ss.logger.createLogger("[FeatureFlags]"), Ca(ss.kv.initialize(), (() => {
          this._initializingClient === ss && (this._initializingClient = void 0, this._client = ss, this._finishSetup(ss))
        }))
      }
      _finishSetup(ss) {
        var Qs;
        if (this._client === ss) return this._window && SK(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = ss.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Qs = this._crossTabPersistence) || void 0 === Qs ? void 0 : Qs.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var ss;
        const Qs = this._config.refreshIntervalMs,
          fs = !this._config.remoteRequestsDisabled && this._document && !hf(Qs) && Qs > 0 ? Qs : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = fs), fs !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), hf(fs) || (this._refreshIntervalMs = fs, this._dueRefreshIntervalMs = fs, this._scheduleNextRefresh(), (null === (ss = this._document) || void 0 === ss ? void 0 : ss.addEventListener) && (SK(this._document, cs, this._onVisibilityChange), zK(Ea, (ss => {
          SK(this._document, ss, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        hf(this._refreshIntervalMs) || (hf(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var ss, Qs;
        hf(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (ss = this._document) || void 0 === ss || null === (Qs = ss.removeEventListener) || void 0 === Qs || Qs.call(ss, "visibilitychange", this._onVisibilityChange), zK(Ea, (ss => {
          var Qs, fs;
          null === (Qs = this._document) || void 0 === Qs || null === (fs = Qs.removeEventListener) || void 0 === fs || fs.call(Qs, ss, this._onUserInteraction, {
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
        var ss, Qs, fs;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "wQ"), this._settleReloads(this._activeReloads, "wQ"), this._client && (this._clearDebouncer(), null === (ss = this._dynamicProperties) || void 0 === ss || ss.dispose(), this._dynamicProperties = void 0, null === (Qs = this._crossTabPersistenceUnsubscribe) || void 0 === Qs || Qs.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (fs = this._window) || void 0 === fs || fs.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(ss) {
        var Qs;
        return this._bootstrapState && ss in this._bootstrapState ? this._bootstrapState[ss] : null === (Qs = this._client) || void 0 === Qs ? void 0 : Qs.kv.get(ss)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var ss;
        return !hf(null === (ss = this._client) || void 0 === ss ? void 0 : ss.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(ss) {
        this._persist((() => {
          var Qs;
          return null === (Qs = this._client) || void 0 === Qs ? void 0 : Qs.kv.set(ss)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(ss, Qs, fs) {
        if (!this._crossTabPersistence || !ss.$enabled_feature_flags) return;
        const Ts = this._prop("$enabled_feature_flags") || {},
          ws = ss.$enabled_feature_flags || {},
          Ds = Qs.flags || Qs.featureFlags,
          Ks = Qs.flags ? Object.entries(Qs.flags).filter((ss => {
            let [, Qs] = ss;
            return !(null == Qs ? void 0 : Qs.failed)
          })).map((ss => {
            let [Qs] = ss;
            return Qs
          })) : [],
          vs = !!Qs.errorsWhileComputingFlags && !!Qs.flags,
          Os = vs ? Ks : fs && !Gf(Ds) ? Object.keys(Ds || {}) : Array.from(new Set([...Object.keys(Ts), ...Object.keys(ws)])),
          As = this._prop("$feature_flag_payloads") || {},
          Ms = ss.$feature_flag_payloads || {},
          ys = vs || fs ? Os : Array.from(new Set([...Object.keys(As), ...Object.keys(Ms)])),
          ns = !vs && !fs,
          Ns = !!ns || Os,
          cs = !!ns || ys,
          Gs = {
            [ls]: Ns,
            [Bs]: Ns,
            [es]: cs
          };
        ss.$feature_flag_details && (Gs[Fs] = Ns);
        for (const ls of [Hs, Us, as]) hf(ss[ls]) || (Gs[ls] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Gs)
      }
      _remove(ss) {
        this._persist((() => {
          var Qs;
          return null === (Qs = this._client) || void 0 === Qs ? void 0 : Qs.kv.remove(ss)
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
        for (const Ts of [ls, es, Hs, ns]) {
          const Qs = this._prop(Ts);
          hf(Qs) || (ss[Ts] = Qs)
        }
        this._baseEventProperties = ss;
        const Qs = jw({}, ss),
          fs = this._prop(Bs);
        if (fs)
          for (const [Ts, ws] of Object.entries(fs)) Qs[`$feature/${Ts}`] = ws;
        this._eventPropertiesWithFlagValues = Qs
      }
      _isCacheStale() {
        const ss = this._config.cacheTtlMs;
        if (!ss || 0 >= ss) return !1;
        const Qs = this._prop(Us);
        return "number" != typeof Qs || Date.now() - Qs > ss
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const ss = this._config.evaluationContexts;
        return (null == ss ? void 0 : ss.length) ? ss.filter((ss => {
          const Qs = ss && "string" == typeof ss && ss.trim().length > 0;
          return Qs || this._logger.error("Invalid evaluation context found:", ss, "Expected non-empty string"), Qs
        })) : []
      }
      _getValidFlagKeys() {
        const ss = this._config.flagKeys;
        if (!hf(ss)) return ss.filter((ss => {
          const Qs = ss && "string" == typeof ss && ss.trim().length > 0;
          return Qs || this._logger.error("Invalid flag key found:", ss, "Expected non-empty string"), Qs
        }))
      }
      initialize() {
        var ss, Qs;
        const fs = this._config,
          Ts = null !== (ss = null === (Qs = fs.bootstrap) || void 0 === Qs ? void 0 : Qs.featureFlags) && void 0 !== ss ? ss : {};
        if (Object.keys(Ts).length) {
          var ws, Ds;
          const ss = null !== (ws = null === (Ds = fs.bootstrap) || void 0 === Ds ? void 0 : Ds.featureFlagPayloads) && void 0 !== ws ? ws : {},
            Qs = Object.keys(Ts).filter((ss => !hf(Ts[ss]))).reduce(((ss, Qs) => (ss[Qs] = Ts[Qs], ss)), {}),
            Ks = Object.keys(ss).filter((ss => Qs[ss])).reduce(((Qs, fs) => (Qs[fs] = ss[fs], Qs)), {});
          return this._receivedFeatureFlags({
            featureFlags: Qs,
            featureFlagPayloads: Ks
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(ss, Qs, fs) {
        var Ts, ws;
        const Ds = (null == fs ? void 0 : fs.merge) && null !== (Ts = this._prop("$enabled_feature_flags")) && void 0 !== Ts ? Ts : {},
          Ks = (null == fs ? void 0 : fs.merge) && null !== (ws = this._prop("$feature_flag_payloads")) && void 0 !== ws ? ws : {},
          ls = jw(jw({}, Ds), ss),
          Fs = jw(jw({}, Ks), Qs),
          vs = {};
        for (const [Us, Hs] of Object.entries(ls)) vs[Us] = {
          key: Us,
          enabled: eD(Hs),
          variant: nD(Hs),
          reason: void 0,
          metadata: hf(null == Fs ? void 0 : Fs[Us]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Fs[Us]
          }
        };
        this._receivedFeatureFlags({
          flags: vs
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const ss = this._prop(Fs),
          Qs = this._prop(ns),
          fs = this._prop(Ns);
        if (!fs && !Qs) return ss || {};
        const Ts = gK({}, ss || {}),
          ws = [...new Set([...Object.keys(fs || {}), ...Object.keys(Qs || {})])];
        for (const ls of ws) {
          var Ds, Ks;
          const ss = Ts[ls],
            ws = null == Qs ? void 0 : Qs[ls],
            Fs = hf(ws) ? null !== (Ds = null == ss ? void 0 : ss.enabled) && void 0 !== Ds && Ds : !!ws,
            vs = hf(ws) ? null == ss ? void 0 : ss.variant : "string" == typeof ws ? ws : void 0,
            Us = null == fs ? void 0 : fs[ls],
            Hs = jw(jw({}, ss), {}, {
              enabled: Fs,
              variant: Fs ? null != vs ? vs : null == ss ? void 0 : ss.variant : void 0
            });
          Fs !== (null == ss ? void 0 : ss.enabled) && (Hs.original_enabled = null == ss ? void 0 : ss.enabled), vs !== (null == ss ? void 0 : ss.variant) && (Hs.original_variant = null == ss ? void 0 : ss.variant), Us && (Hs.metadata = jw(jw({}, null == ss ? void 0 : ss.metadata), {}, {
            payload: Us,
            original_payload: null == ss || null === (Ks = ss.metadata) || void 0 === Ks ? void 0 : Ks.payload
          })), Ts[ls] = Hs
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: ss,
          overriddenPayloads: fs,
          finalDetails: Ts
        }), this._override_warning = !0), Ts
      }
      getAllFeatureFlags() {
        const ss = this.getFlagVariants(),
          Qs = this.getFlagPayloads();
        return Object.keys(ss).map((fs => {
          const Ts = ss[fs];
          return {
            key: fs,
            enabled: eD(Ts),
            variant: nD(Ts),
            payload: yD(Qs[fs])
          }
        }))
      }
      getFlagVariants() {
        const ss = this._prop(Bs),
          Qs = this._prop(ns);
        if (!Qs) return ss || {};
        const fs = gK({}, ss || {}),
          Ts = Object.keys(Qs);
        for (let ws = 0; Ts.length > ws; ws++) fs[Ts[ws]] = Qs[Ts[ws]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: ss,
          overriddenFlags: Qs,
          finalFlags: fs
        }), this._override_warning = !0), fs
      }
      getFlagPayloads() {
        const ss = this._prop(es),
          Qs = this._prop(Ns);
        if (!Qs) return ss || {};
        const fs = gK({}, ss || {}),
          Ts = Object.keys(Qs);
        for (let ws = 0; Ts.length > ws; ws++) fs[Ts[ws]] = Qs[Ts[ws]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: ss,
          overriddenPayloads: Qs,
          finalPayloads: fs
        }), this._override_warning = !0), fs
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
      _settleReloads(ss, Qs) {
        ss.forEach((ss => ss({
          status: Qs
        }))), ss.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(ss) {
        return this._reloadingHandlers.push(ss), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Qs => Qs !== ss))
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
        this._remove(Ms)
      }
      _callFlagsEndpoint(ss) {
        var Qs;
        this._clearDebouncer();
        const fs = this._client;
        if (!fs || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Ts = {
          token: fs.projectToken,
          distinct_id: fs.distinctId,
          groups: fs.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: jw(jw(jw({}, fs.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: fs.library.name,
            $lib_version: fs.library.version
          }),
          group_properties: this._prop(Os),
          timezone: xF()
        };
        hf(fs.deviceId) || (Ts.$device_id = fs.deviceId), ((null == ss ? void 0 : ss.disableFlags) || this._config.featureFlagsDisabled) && (Ts.disable_flags = !0);
        const ws = this._getValidEvaluationEnvironments();
        ws.length && (Ts.evaluation_contexts = ws);
        const Ds = this._getValidFlagKeys();
        hf(Ds) || (Ts.flag_keys = Ds);
        const Ks = this._config.onlyEvaluateSurveyFeatureFlags,
          ls = "/flags/?v=2" + (Ks ? "&only_evaluate_survey_feature_flags=true" : ""),
          Fs = this._requestGeneration,
          Us = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Us, this._requestInFlight = !0;
        const Hs = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          as = ss => {
            var Qs, fs;
            const ws = null !== (Qs = ss.json) && void 0 !== Qs ? Qs : {},
              Ds = 200 !== ss.statusCode;
            if (this._requestInFlight = !1, Fs !== this._requestGeneration) return void Hs();
            if (this._trackStatusZeroReachability(ss.statusCode), Ds || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Ts.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Us, "skipped");
            this._flagsLoadedFromRemote = !Ds;
            const ls = [];
            ss.error ? ls.push(ss.error instanceof Error && "AbortError" === ss.error.name ? "timeout" : ss.error instanceof Error ? za : "unknown_error") : 200 !== ss.statusCode && ls.push(`api_error_${ss.statusCode}`), ws.errorsWhileComputingFlags && ls.push("errors_while_computing_flags");
            const as = !!(null === (fs = ws.quotaLimited) || void 0 === fs ? void 0 : fs.includes("feature_flags"));
            as && ls.push("quota_limited"), this._set({
              [vs]: ls
            }), as ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Ts.disable_flags || this._receivedFeatureFlags(ws, Ds, {
              partialResponse: Ks
            }), this._settleReloads(Us, Ts.disable_flags ? "skipped" : ls.length || !ws.flags && !ws.featureFlags ? "error" : "loaded"), Hs()
          },
          Bs = ss => {
            this._requestInFlight = !1, Fs === this._requestGeneration ? (this._set({
              [vs]: [za]
            }), this._logger.error("Feature flag request failed", ss), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Us, "error"), Hs()) : Hs()
          };
        let As = null !== (Qs = this._config.requestMaxRetries) && void 0 !== Qs ? Qs : 1;
        const Ms = () => As > 0 && Fs === this._requestGeneration,
          ys = () => {
            if (Fs !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Us, "skipped"), void Hs();
            try {
              fs.sendRequest(ls, {
                target: "flags",
                method: "POST",
                body: Ts,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((ss => {
                if ((ss => Va.includes(ss.statusCode) || (ss => 0 === ss.statusCode && ss.error instanceof Error && "AbortError" === ss.error.name)(ss))(ss) && Ms()) return As--, void setTimeout(ys, 500);
                as(ss)
              })).catch(Bs)
            } catch (ss) {
              Bs(ss)
            }
          };
        ys()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return mF(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(ss) {
        this._consecutiveStatusZeroFailures = iF(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var fs;
        if (Qs.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ss + ia);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Ts = this.getFeatureFlagResult(ss, Qs);
        return null !== (fs = null == Ts ? void 0 : Ts.variant) && void 0 !== fs ? fs : null == Ts ? void 0 : Ts.enabled
      }
      getFeatureFlagDetails(ss) {
        return this.getFlagsWithDetails()[ss]
      }
      getFeatureFlagPayload(ss) {
        const Qs = this.getFeatureFlagResult(ss, {
          send_event: !1
        });
        return null == Qs ? void 0 : Qs.payload
      }
      getFeatureFlagResult(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Qs.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + ss + ia);
        if (this._checkAndTriggerStaleRefresh()) return;
        const fs = this.getFlagVariants(),
          Ts = ss in fs,
          ws = fs[ss],
          Ds = this.getFlagPayloads()[ss],
          Ks = String(ws),
          ls = this._prop("$feature_flag_request_id") || void 0,
          Fs = this._prop("$feature_flag_evaluated_at") || void 0;
        let vs, Us = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Hs;
          const ss = null === (Hs = this._client) || void 0 === Hs || null === (Hs = Hs.session) || void 0 === Hs ? void 0 : Hs.sessionId,
            Qs = this._prop(ys);
          ss && ss !== Qs && (Us = {}, vs = ss)
        }
        if (!Qs.send_event && "send_event" in Qs) vs && this._set({
          [Ms]: Us,
          [ys]: vs
        });
        else if (ss in Us && Us[ss].includes(Ks)) vs && this._set({
          [Ms]: Us,
          [ys]: vs
        });
        else {
          var as, Bs, Os, As, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs;
          Gf(Us[ss]) ? Us[ss].push(Ks) : Us[ss] = [Ks], this._set(jw({
            [Ms]: Us
          }, vs ? {
            [ys]: vs
          } : {}));
          const Qs = this.getFeatureFlagDetails(ss),
            fs = [...null !== (as = this._prop("$feature_flag_errors")) && void 0 !== as ? as : []];
          hf(ws) && fs.push("flag_missing");
          const Ts = {
            $feature_flag: ss,
            $feature_flag_response: ws,
            $feature_flag_payload: null != Ds ? Ds : null,
            $feature_flag_request_id: ls,
            $feature_flag_evaluated_at: Fs,
            $feature_flag_bootstrapped_response: null !== (Bs = null === (Os = this._config.bootstrap) || void 0 === Os || null === (Os = Os.featureFlags) || void 0 === Os ? void 0 : Os[ss]) && void 0 !== Bs ? Bs : null,
            $feature_flag_bootstrapped_payload: null !== (As = null === (es = this._config.bootstrap) || void 0 === es || null === (es = es.featureFlagPayloads) || void 0 === es ? void 0 : es[ss]) && void 0 !== As ? As : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          hf(null == Qs || null === (ns = Qs.metadata) || void 0 === ns ? void 0 : ns.has_experiment) || (Ts.$feature_flag_has_experiment = Qs.metadata.has_experiment), hf(null == Qs || null === (Ns = Qs.metadata) || void 0 === Ns ? void 0 : Ns.version) || (Ts.$feature_flag_version = Qs.metadata.version);
          const Hs = null !== (cs = null == Qs || null === (Gs = Qs.reason) || void 0 === Gs ? void 0 : Gs.description) && void 0 !== cs ? cs : null == Qs || null === (Cs = Qs.reason) || void 0 === Cs ? void 0 : Cs.code;
          Hs && (Ts.$feature_flag_reason = Hs), (null == Qs || null === (ks = Qs.metadata) || void 0 === ks ? void 0 : ks.id) && (Ts.$feature_flag_id = Qs.metadata.id), hf(null == Qs ? void 0 : Qs.original_variant) && hf(null == Qs ? void 0 : Qs.original_enabled) || (Ts.$feature_flag_original_response = hf(Qs.original_variant) ? Qs.original_enabled : Qs.original_variant), (null == Qs || null === (hs = Qs.metadata) || void 0 === hs ? void 0 : hs.original_payload) && (Ts.$feature_flag_original_payload = null == Qs || null === (Zs = Qs.metadata) || void 0 === Zs ? void 0 : Zs.original_payload), fs.length && (Ts.$feature_flag_error = fs.join(",")), this._captureFeatureFlagCalled(Ts)
        }
        return Ts ? {
          key: ss,
          enabled: !!ws,
          variant: "string" == typeof ws ? ws : void 0,
          payload: yD(Ds)
        } : void 0
      }
      _captureFeatureFlagCalled(ss) {
        try {
          var Qs;
          null === (Qs = this._client) || void 0 === Qs || Qs.capture("$feature_flag_called", ss)
        } catch (ss) {
          this._logger.error("Failed to capture feature flag call", ss)
        }
      }
      getRemoteConfigPayload(ss, Qs) {
        this._getRemoteConfigPayload(ss, Qs)
      }
      _getRemoteConfigPayload(ss, Qs) {
        var fs = this;
        return Wf((function*() {
          const Ts = fs._client;
          if (!Ts) return;
          const ws = {
              distinct_id: Ts.distinctId,
              token: Ts.projectToken,
              person_properties: {
                $lib: Ts.library.name,
                $lib_version: Ts.library.version
              }
            },
            Ds = fs._getValidEvaluationEnvironments();
          Ds.length && (ws.evaluation_contexts = Ds);
          const Ks = fs._getValidFlagKeys();
          let ls;
          hf(Ks) || (ws.flag_keys = Ks);
          try {
            var Fs;
            const Qs = null === (Fs = (yield Ts.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: ws,
              compression: fs._config.compression,
              sentAt: "body",
              timeoutMs: fs._config.requestTimeoutMs
            })).json) || void 0 === Fs ? void 0 : Fs.featureFlagPayloads;
            ls = (null == Qs ? void 0 : Qs[ss]) || void 0
          } catch (ss) {
            return void fs._logger.error("Remote config feature flag request failed", ss)
          }
          try {
            Qs(ls)
          } catch (ss) {
            fs._logger.error("Remote config feature flag callback failed", ss)
          }
        }))()
      }
      isFeatureEnabled(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Qs.fresh && !this._flagsLoadedFromRemote) return Qs.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ss + ia), Qs.defaultValue;
        const fs = this.getFeatureFlag(ss, Qs);
        return hf(fs) ? Qs.defaultValue : !!fs
      }
      addFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers.push(ss)
      }
      removeFeatureFlagsHandler(ss) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Qs => Qs !== ss))
      }
      receivedFeatureFlags(ss, Qs, fs) {
        this._receivedFeatureFlags(ss, Qs, fs)
      }
      _receivedFeatureFlags(ss, Qs, fs) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Ts = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            ws = arguments.length > 4 ? arguments[4] : void 0,
            Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qa;
          const Ks = ((ss, Qs) => {
              const fs = ss.flags;
              if (fs) {
                const Qs = Object.fromEntries(Object.keys(fs).map((ss => {
                    var Qs;
                    return [ss, null !== (Qs = fs[ss].variant) && void 0 !== Qs ? Qs : fs[ss].enabled]
                  }))),
                  Ts = Object.fromEntries(Object.keys(fs).filter((ss => fs[ss].enabled)).filter((ss => {
                    var Qs;
                    return !hf(null === (Qs = fs[ss].metadata) || void 0 === Qs ? void 0 : Qs.payload)
                  })).map((ss => {
                    var Qs;
                    return [ss, null === (Qs = fs[ss].metadata) || void 0 === Qs ? void 0 : Qs.payload]
                  })));
                return jw(jw({}, ss), {}, {
                  featureFlags: Qs,
                  featureFlagPayloads: Ts
                })
              }
              return ss.featureFlags && Qs.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), ss
            })(ss, Ds),
            vs = Ks.flags,
            Os = Ks.featureFlags,
            As = Ks.featureFlagPayloads;
          if (!Os) return;
          const Ms = ss.requestId,
            ys = ss.evaluatedAt;
          if (Gf(Os)) {
            Ds.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const ss = {};
            if (Os)
              for (let Qs = 0; Os.length > Qs; Qs++) ss[Os[Qs]] = !0;
            return {
              [ls]: Os,
              [Bs]: ss,
              [as]: !1
            }
          }
          let ns = Os,
            Ns = As,
            cs = vs;
          if (null == ws ? void 0 : ws.partialResponse) {
            const ss = Object.keys(ns),
              ws = Ns || {};
            ns = jw(jw({}, Qs), ns), Ns = jw(jw({}, fs), ws), ss.forEach((ss => {
              ss in ws || null == Ns || delete Ns[ss]
            })), cs = jw(jw({}, Ts), cs)
          } else if (ss.errorsWhileComputingFlags)
            if (vs) {
              const ss = new Set(Object.keys(vs).filter((ss => {
                var Qs;
                return !(null === (Qs = vs[ss]) || void 0 === Qs ? void 0 : Qs.failed)
              })));
              ns = jw(jw({}, Qs), Object.fromEntries(Object.entries(ns).filter((Qs => {
                let [fs] = Qs;
                return ss.has(fs)
              }))));
              const ws = Object.fromEntries(Object.entries(Ns || {}).filter((Qs => {
                let [fs] = Qs;
                return ss.has(fs)
              })));
              Ns = jw(jw({}, fs), ws), ss.forEach((ss => {
                ss in ws || null == Ns || delete Ns[ss]
              })), cs = jw(jw({}, Ts), Object.fromEntries(Object.entries(cs || {}).filter((Qs => {
                let [fs] = Qs;
                return ss.has(fs)
              }))))
            } else ns = jw(jw({}, Qs), ns), Ns = jw(jw({}, fs), Ns), cs = jw(jw({}, Ts), cs);
          return jw(jw({
            [ls]: Object.keys(ga(ns)),
            [Bs]: ns || {},
            [es]: Ns || {},
            [Fs]: cs || {},
            [as]: !0 === ss.minimalFlagCalledEvents
          }, Ms ? {
            [Hs]: Ms
          } : {}), ys ? {
            [Us]: ys
          } : {})
        }(ss, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), fs, this._logger);
        if (Ts)
          if (!1 === (null == fs ? void 0 : fs.persist)) {
            const ss = !hf(this._client.kv.get(Bs));
            this._bootstrapState = Ts, ss || this._set(Ts)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Ts, ss, !!(null == fs ? void 0 : fs.partialResponse)), this._set(Ts);
        else Qs && this._fallBackToPersistedFlags();
        Qs || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Qs)
      }
      override(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: ss,
          suppressWarning: Qs
        })
      }
      overrideFeatureFlags(ss) {
        this._overrideFeatureFlags(ss)
      }
      _overrideFeatureFlags(ss) {
        if (this._client) {
          if (!1 === ss) return this._remove([ns, Ns]), this._fireFeatureFlagsCallbacks(), void ma.info("All overrides cleared");
          if (Gf(ss)) return this._set({
            [ns]: Ya(ss)
          }), this._fireFeatureFlagsCallbacks(), void ma.info("Flag overrides set", {
            flags: ss
          });
          if (ss && "object" == typeof ss && ("flags" in ss || "payloads" in ss)) {
            var Qs;
            const fs = ss;
            this._override_warning = Boolean(null !== (Qs = fs.suppressWarning) && void 0 !== Qs && Qs);
            const Ts = {},
              ws = fs.flags,
              Ds = fs.payloads;
            return ws && (Ts[ns] = Gf(ws) ? Ya(ws) : ws), Ds && (Ts[Ns] = Ds), Object.keys(Ts).length && this._set(Ts), !1 === ws && !1 === Ds ? this._remove([ns, Ns]) : !1 === ws ? this._remove(ns) : !1 === Ds && this._remove(Ns), this._fireFeatureFlagsCallbacks(), !1 === ws ? ma.info("Flag overrides cleared") : ws && ma.info("Flag overrides set", {
              flags: ws
            }), void(!1 === Ds ? ma.info("Payload overrides cleared") : Ds && ma.info("Payload overrides set", {
              payloads: Ds
            }))
          }
          if (ss && "object" == typeof ss) return this._set({
            [ns]: ss
          }), this._fireFeatureFlagsCallbacks(), void ma.info("Flag overrides set", {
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
            flags: Qs,
            flagVariants: fs
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            ss(Qs, fs)
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }
        return () => this.removeFeatureFlagsHandler(ss)
      }
      updateEarlyAccessFeatureEnrollment(ss, Qs, fs) {
        var Ts;
        const ws = (this._prop("$early_access_features") || []).find((Qs => Qs.flagKey === ss)),
          Ds = {
            [`$feature_enrollment/${ss}`]: Qs
          },
          Ks = {
            $feature_flag: ss,
            $feature_enrollment: Qs,
            $set: Ds
          };
        ws && (Ks.$early_access_feature_name = ws.name), fs && (Ks.$feature_enrollment_stage = fs);
        const Fs = jw(jw({}, this.getFlagVariants()), {}, {
          [ss]: Qs
        });
        null === (Ts = this._crossTabPersistence) || void 0 === Ts || Ts.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [ss],
          $enabled_feature_flags: [ss],
          $stored_person_properties: Object.keys(Ds)
        }), this._set({
          [ls]: Object.keys(ga(Fs)),
          [Bs]: Fs,
          [As]: jw(jw({}, this._prop("$stored_person_properties") || {}), Ds)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var vs;
          null === (vs = this._client) || void 0 === vs || vs.capture("$feature_enrollment_update", Ks)
        } catch (ss) {
          this._logger.error("Failed to capture early access feature enrollment", ss)
        }
      }
      getEarlyAccessFeatures(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = this._prop(Ks);
        !Ts || Qs ? this._getEarlyAccessFeatures(ss, fs) : ss(Ts)
      }
      _getEarlyAccessFeatures(ss, Qs) {
        var fs = this;
        return Wf((function*() {
          const Ts = fs._client;
          if (!Ts) return;
          const ws = Qs ? `&${Qs.map((ss=>`stage=${ss}`)).join("&")}` : "";
          let Ds;
          try {
            const ss = yield Ts.sendRequest(`/api/early_access_features/?token=${Ts.projectToken}${ws}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!ss.json) return;
            Ds = ss.json.earlyAccessFeatures, fs._set({
              [Ks]: Ds
            })
          } catch (ss) {
            return void fs._logger.error("Early access feature request failed", ss)
          }
          try {
            ss(Ds)
          } catch (ss) {
            fs._logger.error("Early access feature callback failed", ss)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const ss = this.getFlags(),
          Qs = this.getFlagVariants();
        return {
          flags: ss.filter((ss => Qs[ss])),
          flagVariants: Object.keys(Qs).filter((ss => Qs[ss])).reduce(((ss, fs) => (ss[fs] = Qs[fs], ss)), {})
        }
      }
      _fireFeatureFlagsCallbacks(ss) {
        this._rebuildEventProperties();
        const {
          flags: Qs,
          flagVariants: fs
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Ts => {
          try {
            Ts(Qs, fs, {
              errorsLoading: ss
            })
          } catch (ss) {
            this._logger.error("Error while running feature flags callback", ss)
          }
        }))
      }
      setPersonPropertiesForFlags(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(ss, Qs)
      }
      _setPersonPropertiesForFlags(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = this._prop("$stored_person_properties") || {},
          Ts = (null == ss ? void 0 : ss.$set) || ((null == ss ? void 0 : ss.$set_once) ? {} : ss),
          ws = null == ss ? void 0 : ss.$set_once,
          Ds = {};
        if (ws)
          for (const Ks in ws)({}).hasOwnProperty.call(ws, Ks) && (Ks in fs || (Ds[Ks] = ws[Ks]));
        this._set({
          [As]: jw(jw(jw({}, fs), Ds), Ts)
        }), Qs && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = jw({}, this._prop("$stored_person_properties") || {});
        ss.forEach((ss => {
          delete fs[ss]
        })), this._set({
          [As]: fs
        }), Qs && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(As), ss && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = this._prop("$stored_group_properties") || {},
          Ts = jw({}, fs);
        for (const ws of Object.keys(ss)) Ts[ws] = jw(jw({}, fs[ws]), ss[ws]);
        this._set({
          [Os]: Ts
        }), Qs && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(ss) {
        if (ss) {
          const Qs = this._prop("$stored_group_properties") || {};
          this._set({
            [Os]: jw(jw({}, Qs), {}, {
              [ss]: {}
            })
          })
        } else this._remove(Os)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "wQ"), this._settleReloads(this._activeReloads, "wQ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Wa = EK("[FeatureFlags]");
    var Xa = class {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(ss, Qs)
      }
      update(ss, Qs) {
        this._snapshot = ((ss, Qs) => {
          var fs, Ts, ws, Ds, Ks, ls, Fs, vs;
          return {
            bootstrap: {
              featureFlags: null !== (fs = null === (Ts = ss.bootstrap) || void 0 === Ts ? void 0 : Ts.featureFlags) && void 0 !== fs ? fs : void 0,
              featureFlagPayloads: null !== (ws = null === (Ds = ss.bootstrap) || void 0 === Ds ? void 0 : Ds.featureFlagPayloads) && void 0 !== ws ? ws : void 0
            },
            remoteRequestsDisabled: Qs,
            featureFlagsDisabled: !!ss.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!ss.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!ss.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: ss.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Ks = ss.remote_config_refresh_interval_ms) && void 0 !== Ks ? Ks : 3e5,
            idleRefreshBackoff: hf(ss.remote_config_refresh_interval_ms),
            requestTimeoutMs: ss.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (ls = ss.feature_flag_request_max_retries) && void 0 !== ls ? ls : 1),
            compression: ss.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Fs = null !== (vs = ss.evaluation_contexts) && void 0 !== vs ? vs : ss.evaluation_environments) && void 0 !== Fs ? Fs : [],
            flagKeys: Gf(ss.flag_keys) ? ss.flag_keys : void 0
          }
        })(ss, Qs), !ss.evaluation_environments || ss.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Wa.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), hf(ss.flag_keys) || Gf(ss.flag_keys) || Wa.error("Invalid flag_keys found:", ss.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ra = ss => mf(ss) && ("RangeError" === ss.name && 0 === ss.message.indexOf("Maximum call stack size exceeded") || "InternalError" === ss.name && "too much recursion" === ss.message),
      Pa = EK("[Error tracking]"),
      oa = "webkit-masked-url:",
      Sa = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      sB = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", oa],
      QB = ["__firefox__", "__gCrWeb"],
      fB = "Refusing to render web experiment since the viewer is a likely bot",
      TB = {
        icontains: (ss, Qs) => Qs.toLowerCase().indexOf(ss.toLowerCase()) > -1,
        not_icontains: (ss, Qs) => -1 === Qs.toLowerCase().indexOf(ss.toLowerCase()),
        regex: (ss, Qs) => wH(Qs, ss),
        not_regex: (ss, Qs) => !wH(Qs, ss),
        exact: (ss, Qs) => Qs === ss,
        is_not: (ss, Qs) => Qs !== ss
      },
      wB = EK("[Conversations]"),
      DB = "Conversations not available yet.";

    function KB(ss, Qs) {
      var fs, Ts, ws, Ds, Ks, ls, Fs;
      const vs = null !== (fs = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== fs ? fs : 3e3,
        Us = null !== (Ts = null == ss ? void 0 : ss.maxBufferSize) && void 0 !== Ts ? Ts : 100,
        Hs = (null == Qs ? void 0 : Qs.consoleCapture) ? void 0 : null !== (ws = null == ss ? void 0 : ss.maxLogsPerInterval) && void 0 !== ws ? ws : 1e3,
        as = hf(Hs) ? Math.max(Us, 2048) : Math.max(Us, Hs),
        Bs = jw(jw({}, function() {
          let ss = "",
            Qs = "";
          try {
            var fs;
            const Ts = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              ws = null == Ts || null === (fs = Ts.navigator) || void 0 === fs ? void 0 : fs.userAgent;
            ws && ([ss, Qs] = sw(ws))
          } catch (ss) {}
          return function(ss, Qs) {
            const fs = function(ss) {
              if (ss) return {}.hasOwnProperty.call(CK, ss) ? CK[ss] : ss
            }(ss);
            return jw(jw({}, fs ? {
              "os.name": fs
            } : {}), Qs ? {
              "os.version": Qs
            } : {})
          }(ss, Qs)
        }()), null == ss ? void 0 : ss.resourceAttributes);
      return {
        serviceName: null !== (Ds = null !== (Ks = null == Bs ? void 0 : Bs["service.name"]) && void 0 !== Ks ? Ks : null == ss ? void 0 : ss.serviceName) && void 0 !== Ds ? Ds : null == Qs ? void 0 : Qs.serviceNameDefault,
        serviceVersion: null !== (ls = null == Bs ? void 0 : Bs["service.version"]) && void 0 !== ls ? ls : null == ss ? void 0 : ss.serviceVersion,
        environment: null !== (Fs = null == Bs ? void 0 : Bs["deployment.environment"]) && void 0 !== Fs ? Fs : null == ss ? void 0 : ss.environment,
        resourceAttributes: Bs,
        beforeSend: null == ss ? void 0 : ss.beforeSend,
        flushIntervalMs: vs,
        maxBufferSize: Us,
        maxQueueSize: as,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: vs,
        maxLogsPerInterval: Hs,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const lB = ["debug", "log", "warn", "error", "info"],
      FB = ss => {
        for (; null == ss ? void 0 : ss.__rrweb_original__;) ss = ss.__rrweb_original__;
        return ss
      },
      vB = "console",
      UB = "__posthogHandledLogsRequestError",
      HB = (ss, Qs) => {
        const fs = ss instanceof Error ? ss : new Error(Qs);
        return fs[UB] = !0, fs
      },
      aB = ss => !!ss && "object" == typeof ss && !0 === ss[UB];
    var BB = class {
      get _coreLogger() {
        var ss = this;
        return jw(jw({}, this._logger), {}, {
          error: function() {
            for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
            fs.some(aB) || ss._logger.error(...fs)
          }
        })
      }
      constructor(ss, Qs) {
        var fs;
        this._configSource = ss, this._getSdkContext = Qs, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = EK("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var ss, Qs;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ss = this._core) || void 0 === ss || ss.onReconnect(), null === (Qs = this._consoleCore) || void 0 === Qs || Qs.onReconnect())
        }, this._isLogsEnabled = !!(null === (fs = ss.get()) || void 0 === fs ? void 0 : fs.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Ts) {
            this._window = void 0
          }
          this._window && (SK(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(ss, Qs, fs, Ts) {
        this._listenForReconnect();
        const ws = KB(this._configSource.get(), fs);
        return [new IK(this._createHost(ss, Qs), ws, this._coreLogger, (() => this._getSdkContext()), (ss => ss()), void 0, Ts), ws]
      }
      _getCore() {
        const ss = this._configSource.get();
        var Qs;
        return this._core && this._resolvedFrom === ss || (null === (Qs = this._core) || void 0 === Qs || Qs.reset(), this._resolvedFrom = ss, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ss => {
          this._queue = ss
        }))), this._core
      }
      _getConsoleCore() {
        const ss = this._configSource.get();
        var Qs;
        return this._consoleCore && this._consoleResolvedFrom === ss || (null === (Qs = this._consoleCore) || void 0 === Qs || Qs.reset(), this._consoleResolvedFrom = ss, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (ss => {
          this._consoleQueue = ss
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, vB)), this._consoleCore
      }
      setup(ss) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = ss, this._logger = ss.logger.createLogger("[logs]"), Ca(ss.kv.initialize(), (() => {
          this._disposed || this._finishSetup(ss)
        }))
      }
      _finishSetup(ss) {
        var Qs;
        this._listenForReconnect(), (null === (Qs = this._configSource.get()) || void 0 === Qs ? void 0 : Qs.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && ss.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let fs = !1;
        const Ts = ss.onRemoteConfig((ss => {
          var Qs;
          fs = ss.ok && !0 === (null === (Qs = ss.config.logs) || void 0 === Qs ? void 0 : Qs.captureConsoleLogs), this.onRemoteConfig(ss)
        }));
        this._disposed ? Ts.dispose() : (this._remoteConfigSubscription = Ts, fs || this.loadIfEnabled())
      }
      dispose() {
        var ss, Qs, fs, Ts, ws, Ds, Ks;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (ss = this._remoteConfigSubscription) || void 0 === ss || ss.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Qs = this._window) || void 0 === Qs || Qs.removeEventListener("online", this._onReconnect), null === (fs = this._consoleLogsDispose) || void 0 === fs || fs.call(this), this._consoleLogsDispose = void 0, null === (Ts = this._core) || void 0 === Ts || Ts.clearQueue(), null === (ws = this._consoleCore) || void 0 === ws || ws.clearQueue(), null === (Ds = this._core) || void 0 === Ds || Ds.reset(), null === (Ks = this._consoleCore) || void 0 === Ks || Ks.reset())
      }
      onRemoteConfig(ss) {
        var Qs, fs;
        if (this._disposed) return;
        const Ts = ss.ok ? null === (Qs = ss.config.logs) || void 0 === Qs ? void 0 : Qs.captureConsoleLogs : void 0;
        tf(Ts) ? this._stopRecorderStartedByPersistedHint() : (null === (fs = this._client) || void 0 === fs || fs.kv.set(this._configSource.captureHintKey, !!Ts), Ts ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var ss, Qs, fs, Ts;
        this._stopConsoleRecorder(), null === (ss = this._core) || void 0 === ss || ss.clearQueue(), this._queue = [], null === (Qs = this._core) || void 0 === Qs || Qs.reset(), null === (fs = this._consoleCore) || void 0 === fs || fs.clearQueue(), this._consoleQueue = [], null === (Ts = this._consoleCore) || void 0 === Ts || Ts.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(ss) {
        !this._disposed && this._client && this._getCore().captureLog(ss)
      }
      captureConsoleLog(ss) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss)
      }
      captureBufferedConsoleLog(ss, Qs, fs) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(ss, {
          context: Qs,
          occurredAtMs: fs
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
        var ss, Qs = this;
        if (this._isRecordingConsole || !(null === (ss = this._window) || void 0 === ss ? void 0 : ss.console)) return;
        const fs = KB(this._configSource.get()).maxBufferSize;
        let Ts = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Ts = !1
        }));
        for (const ws of lB) {
          let Ds;
          try {
            Ds = FB(this._window.console[ws])
          } catch (ss) {
            continue
          }
          Ds && this._consoleRecorderUnpatchers.push(Ka(this._window.console, ws, (ss => {
            const Ks = function() {
              for (var Ds = arguments.length, Ks = new Array(Ds), ls = 0; ls < Ds; ls++) Ks[ls] = arguments[ls];
              try {
                Ts && Qs._recordConsoleEntry(ws, Ks, fs)
              } catch (ws) {}
              return ss.apply(Qs._window.console, Ks)
            };
            return Ks.__rrweb_original__ = Ds, Ks
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(ss, Qs, fs) {
        var Ts;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Qs.length)
          if (null === (Ts = this._client) || void 0 === Ts ? void 0 : Ts.canCapture) {
            if (fs > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: ss,
                  args: Qs,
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
          trace: (ss, Qs) => this.captureLog({
            body: ss,
            level: "trace",
            attributes: Qs
          }),
          debug: (ss, Qs) => this.captureLog({
            body: ss,
            level: "debug",
            attributes: Qs
          }),
          info: (ss, Qs) => this.captureLog({
            body: ss,
            level: "info",
            attributes: Qs
          }),
          warn: (ss, Qs) => this.captureLog({
            body: ss,
            level: "warn",
            attributes: Qs
          }),
          error: (ss, Qs) => this.captureLog({
            body: ss,
            level: "error",
            attributes: Qs
          }),
          fatal: (ss, Qs) => this.captureLog({
            body: ss,
            level: "fatal",
            attributes: Qs
          })
        }), this._capture_logger
      }
      flushLogs(ss) {
        this._client && (ss ? this._flushViaTransport(ss) : (this._core && this._core.flush().catch((ss => this._logFlushError(ss))), this._consoleCore && this._consoleCore.flush().catch((ss => this._logFlushError(ss)))))
      }
      flush() {
        var ss = this;
        return Wf((function*() {
          var Qs, fs;
          const Ts = null === (Qs = ss._core) || void 0 === Qs ? void 0 : Qs.flush().catch((Qs => ss._logFlushError(Qs))),
            ws = null === (fs = ss._consoleCore) || void 0 === fs ? void 0 : fs.flush().catch((Qs => ss._logFlushError(Qs)));
          yield Ts, yield ws
        }))()
      }
      _logFlushError(ss) {
        aB(ss) || this._logger.error("PostHog logs flush failed:", ss)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const ss = this._getConsoleLoader();
        if (ss) {
          this._isLoading = !0;
          try {
            ss(((ss, Qs) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (ss || !Qs) this._logger.error("Could not load logs script", ss), this._stopConsoleRecorder();
                else {
                  const ss = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Qs.initialize(this._client), this._isLoaded = !0, ss.length > 0 && Qs.replay(this._client, ss)
                }
            }))
          } catch (ss) {
            throw this._isLoading = !1, ss
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(ss, Qs) {
        const fs = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !fs.canCapture
          },
          getPersistedProperty: Qs => Qs === Uf.LogsQueue ? ss() : void 0,
          setPersistedProperty(ss, fs) {
            ss === Uf.LogsQueue && Qs(null != fs ? fs : [])
          },
          _sendLogsBatch: ss => this._sendLogsBatch(ss),
          getLibraryId: () => fs.library.name,
          getLibraryVersion: () => fs.library.version
        }
      }
      _sendLogsBatch(ss) {
        return new Promise((Qs => {
          if (mF(this._consecutiveStatusZeroFailures, 3)) return void Qs({
            kind: "fatal",
            error: HB(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let fs = !1;
          const Ts = ss => {
              fs || (fs = !0, clearTimeout(ws), Qs(ss))
            },
            ws = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Ts({
                kind: "retry-later",
                error: HB(void 0, "logs request timed out")
              })
            }), 9e4),
            Ds = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: ss,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((ss => {
            var Qs;
            const fs = ss.statusCode;
            this._trackEndpointReachability(fs, Ds), fs >= 200 && 300 > fs ? Ts({
              kind: "ok"
            }) : 413 === fs ? Ts({
              kind: "too-large"
            }) : 0 !== fs && 408 !== fs && 429 !== fs && 500 > fs ? Ts({
              kind: "fatal",
              error: new Error(`logs request failed with status ${fs}`)
            }) : 0 === fs ? (ss.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Ts({
              kind: "retry-later",
              error: HB(ss.error, "logs request failed before receiving an HTTP response")
            })) : Ts({
              kind: "retry-later",
              error: null !== (Qs = ss.error) && void 0 !== Qs ? Qs : new Error(`logs request failed with status ${fs}`)
            })
          }), (ss => {
            Ts({
              kind: "retry-later",
              error: ss
            })
          }))
        }))
      }
      _trackEndpointReachability(ss, Qs) {
        (0 !== ss || Qs) && (this._consecutiveStatusZeroFailures = iF(ss, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(ss) {
        this._queue.length > 0 && this._drainQueueViaTransport(ss, this._queue, this._resolvedConfig, this._client.library.name, (ss => {
          this._queue = ss
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(ss, this._consoleQueue, this._consoleResolvedConfig, vB, (ss => {
          this._consoleQueue = ss
        }))
      }
      _drainQueueViaTransport(ss, Qs, fs, Ts, ws) {
        if (0 === Qs.length) return;
        const Ds = Qs.map((ss => ss.record));
        ws([]);
        const Ks = tK(Ds, dK(fs, this._client.library.name, this._client.library.version), Ts, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Ks,
          compression: "best-available",
          transport: ss,
          timeoutMs: 6e4
        }).catch((ss => this._logFlushError(ss)))
      }
    };
    const OB = EK("[NetworkMetrics]"),
      AB = () => {
        var ss;
        return (null == oQ || null === (ss = oQ.performance) || void 0 === ss ? void 0 : ss.now) ? oQ.performance.now() : Date.now()
      },
      MB = {
        "http:": 80,
        "https:": 443
      },
      yB = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      eB = (ss, Qs) => {
        var fs;
        const Ts = String(Qs);
        return {
          method: String(ss).toUpperCase(),
          url: (null === (fs = EF(Ts)) || void 0 === fs ? void 0 : fs.href) || Ts
        }
      },
      nB = function(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var ls, Fs;
          const vs = ws();
          if (!vs) return;
          const Us = fs || void 0,
            Hs = AB() - Ts,
            as = EF(Qs.url);
          if (as && "http:" !== as.protocol && "https:" !== as.protocol) return;
          const Bs = {
              url: (null == as ? void 0 : as.href) || Qs.url,
              method: Qs.method
            },
            Os = jf(vs.name) ? vs.name(Bs) : Zf(vs.name) ? vs.name : "http.client.request.duration";
          if (!Os) return;
          const As = Ks && !Us ? void 0 : ((ss, Qs) => ss ? 400 > ss ? void 0 : String(ss) : (null == Qs ? void 0 : Qs.name) || "_OTHER")(Us, Ds),
            Ms = jw(jw(jw(jw(jw({}, (ss => {
              const Qs = yB.has(ss) ? ss : "_OTHER";
              return jw({
                "http.request.method": Qs
              }, "_OTHER" === Qs && ss !== Qs ? {
                "http.request.method_original": ss
              } : {})
            })(Bs.method)), as ? (ss => {
              return {
                "server.address": ss.hostname.startsWith("[") && ss.hostname.endsWith("]") ? ss.hostname.slice(1, -1) : ss.hostname,
                "server.port": Number(ss.port) || MB[ss.protocol],
                "url.scheme": ss.protocol.slice(0, -1),
                "url.template": (Qs = ss.pathname, Qs.split("/").map((ss => (ss => /^\d+$/.test(ss) || ss.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(ss))(ss) ? ":id" : ss)).join("/"))
              };
              var Qs
            })(as) : {}), Us ? {
              "http.response.status_code": Us
            } : {}), As ? {
              "error.type": As
            } : {}), null === (ls = vs.attributes) || void 0 === ls ? void 0 : ls.call(vs, Bs, {
              status: Us,
              durationMs: Hs
            }));
          null === (Fs = ss.metrics) || void 0 === Fs || Fs.histogram(Os, Hs, {
            unit: "ms",
            attributes: Ms
          })
        } catch (ss) {
          OB.error("Failed to record network metric", ss)
        }
      },
      NB = () => {},
      cB = (ss, Qs) => jf(null == oQ ? void 0 : oQ.fetch) ? Ka(oQ, "fetch", (fs => function() {
        for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
        const Ks = AB(),
          ls = fs.apply(this, ws);
        if (!Qs()) return ls;
        try {
          var Fs, vs, Us;
          const [fs, Ts] = ws, Ds = eB(null !== (Fs = null !== (vs = null == Ts ? void 0 : Ts.method) && void 0 !== vs ? vs : null == fs ? void 0 : fs.method) && void 0 !== Fs ? Fs : "GET", null !== (Us = null == fs ? void 0 : fs.url) && void 0 !== Us ? Us : fs);
          return ls.then((fs => (nB(ss, Ds, null == fs ? void 0 : fs.status, Ks, Qs, void 0, !0), fs)), (fs => {
            throw nB(ss, Ds, void 0, Ks, Qs, fs), fs
          }))
        } catch (ss) {
          return OB.error("Failed to observe fetch", ss), ls
        }
      })) : NB,
      GB = (ss, Qs) => {
        var fs;
        const Ts = null == oQ || null === (fs = oQ.XMLHttpRequest) || void 0 === fs ? void 0 : fs.prototype;
        if (!Ts) return NB;
        const ws = new WeakMap,
          Ds = Ka(Ts, "open", (ss => function() {
            for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
            try {
              (() => GU.has(this))() || ws.set(this, eB(fs[0], fs[1]))
            } catch (ss) {
              OB.error("Failed to observe XHR open", ss)
            }
            return ss.apply(this, fs)
          })),
          Ks = Ka(Ts, "send", (fs => function() {
            let Ts;
            try {
              const fs = ws.get(this);
              if (fs && Qs()) {
                const ws = AB();
                Ts = () => {
                  this.removeEventListener("loadend", Ts), nB(ss, fs, this.status, ws, Qs)
                }, SK(this, "loadend", Ts)
              }
            } catch (ss) {
              OB.error("Failed to observe XHR send", ss)
            }
            try {
              for (var Ds = arguments.length, Ks = new Array(Ds), ls = 0; ls < Ds; ls++) Ks[ls] = arguments[ls];
              return fs.apply(this, Ks)
            } catch (ss) {
              throw Ts && this.removeEventListener("loadend", Ts), ss
            }
          }));
        return () => {
          Ds(), Ks()
        }
      },
      jB = new WeakMap,
      CB = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      kB = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function hB(ss) {
      if (ss) return !0 === ss ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== ss.intent,
        model: !1 !== ss.model
      }
    }

    function ZB(ss, Qs) {
      return {}.hasOwnProperty.call(ss, Qs)
    }

    function LB(ss, Qs) {
      const fs = Object.create(ss);
      return Qs && Object.defineProperty(fs, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Qs
      }), fs
    }

    function dB(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Zf(ss)) return;
      const Ts = ss.trim();
      return Ts ? (fs ? function(ss, Qs) {
        return function(ss) {
          return ss.length >= 10240 && (rD.test(ss) || function(ss) {
            const Qs = pD.exec(ss);
            if (!Qs) return !1;
            let fs;
            try {
              fs = decodeURIComponent(ss.slice(Qs[0].length))
            } catch (ss) {
              return !1
            }
            return xD.test(fs.replace(/[\r\n]/g, ""))
          }(ss) || ID.test(ss) && uD.test(ss))
        }(ss) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(ss, Qs, fs) {
          const Ts = 4 * fs.maxStringLength;
          if (ss.length > Ts) {
            const ws = Qs(ss.slice(0, function(ss, Qs) {
              let fs = Qs;
              for (; fs > 0 && !VD.test(ss[fs - 1]);) fs--;
              return fs
            }(ss, Ts)));
            if (ws.length >= 2 * fs.maxStringLength) return ws + fs.truncationSuffix
          }
          return Qs(ss)
        }(ss, (ss => function(ss) {
          return aK(ss, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(ss) {
          let Qs = ss.replace(XD, " ");
          return Qs = Qs.replace(RD, JD), Qs = Qs.replace(PD, JD), Qs = Qs.replace(oD, `$1${JD}`), Qs = Qs.replace(sK, AK), Qs = Qs.replace(SD, JD), Qs = Qs.replace(fK, `$1${JD}`), Qs = Qs.replace(TK, `$1${JD}`), Qs
        }(BK(ss)))), Qs)
      }(Ts, kB) : Ts).slice(0, Qs) : void 0
    }

    function tB(ss) {
      try {
        return Cf(ss) && !0 === ss.isError
      } catch (ss) {
        return !1
      }
    }
    const JB = {
        featureFlags: class extends ba {
          constructor(ss) {
            const Qs = new Xa(ss.config, ss._shouldDisableFlags());
            super(Qs), this.name = GH, this._instance = ss, this._mutableConfigSource = Qs
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(ss, Qs) {
            this._mutableConfigSource.update(ss, Qs), this._onConfigUpdated()
          }
        }
      },
      rB = {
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
            var ss, Qs;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ss = null === (Qs = this._lazyLoadedSessionRecording) || void 0 === Qs ? void 0 : Qs.status) && void 0 !== ss ? ss : this._recordingStatus
          }
          constructor(ss) {
            if (this._instance = ss, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Ba, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var ss, Qs;
                if (!(null == Qf ? void 0 : Qf.visibilityState) || "visible" === Qf.visibilityState) return !0;
                const fs = null == oQ || null === (ss = oQ.performance) || void 0 === ss || null === (Qs = ss.getEntriesByType) || void 0 === Qs ? void 0 : Qs.call(ss, "visibility-state");
                return !(null == fs ? void 0 : fs.length) || fs.some((ss => "visible" === ss.name))
              })(), this._onVisibilityChange = () => {
                var ss, Qs;
                "visible" === (null == Qf ? void 0 : Qf.visibilityState) && (this._documentWasEverVisible = !0, null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (Qs = ss.setDocumentWasEverVisible) || void 0 === Qs || Qs.call(ss, !0))
              }, !this._instance.sessionManager) throw Aa.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Qf ? void 0 : Qf.addEventListener) && SK(Qf, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: ss = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Qs;
            this._sessionRecordingDisposed = !0, null == Qf || null === (Qs = Qf.removeEventListener) || void 0 === Qs || Qs.call(Qf, "visibilitychange", this._onVisibilityChange), ss ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var ss;
            const Qs = !!(null === (ss = this._instance.get_property("$session_recording_remote_config")) || void 0 === ss ? void 0 : ss.enabled),
              fs = !this._config.disable_session_recording,
              Ts = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return oQ && Qs && fs && !Ts
          }
          startIfEnabledOrStop(ss) {
            var Qs;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Qs = this._lazyLoadedSessionRecording) || void 0 === Qs ? void 0 : Qs.isStarted)) return;
            const fs = !hf(Object.assign) && !hf(Array.from);
            this._isRecordingEnabled && fs ? (this._lazyLoadAndStart(ss), Aa.info("starting")) : (this._recordingStatus = Ba, this.stopRecording())
          }
          _lazyLoadAndStart(ss) {
            var Qs, fs;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Oa), (null == vf || null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs || null === (Qs = Qs.rrweb) || void 0 === Qs ? void 0 : Qs.record) && (null === (fs = vf.__PosthogExtensions__) || void 0 === fs ? void 0 : fs.initSessionRecording)) this._onScriptLoaded(ss);
              else {
                var Ts, ws;
                const Qs = this._instance.sessionManager;
                null === (Ts = vf.__PosthogExtensions__) || void 0 === Ts || null === (ws = Ts.loadExternalDependency) || void 0 === ws || ws.call(Ts, this._instance, this._scriptName, (fs => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Qs) return fs ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Aa.error("could not load recorder", fs)) : void this._onScriptLoaded(ss);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var ss, Qs;
            null === (ss = this._persistFlagsOnSessionListener) || void 0 === ss || ss.call(this), this._persistFlagsOnSessionListener = void 0, null === (Qs = this._lazyLoadedSessionRecording) || void 0 === Qs || Qs.stop()
          }
          _discardRecording() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Qs, fs;
            null === (Qs = this._persistFlagsOnSessionListener) || void 0 === Qs || Qs.call(this), this._persistFlagsOnSessionListener = void 0, null === (fs = this._lazyLoadedSessionRecording) || void 0 === fs || fs.discard({
              discardProducerEvents: ss
            })
          }
          _resetSampling() {
            var ss, Qs;
            null === (ss = this._persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (Qs = this._persistence) || void 0 === Qs || Qs.unregister("$replay_sample_rate")
          }
          _validateSampleRate(ss, Qs) {
            if (tf(ss)) return null;
            const fs = Jf(ss) ? ss : parseFloat(ss);
            return "number" != typeof(Ts = fs) || !Number.isFinite(Ts) || 0 > Ts || Ts > 1 ? (Aa.warn(`${Qs} must be between 0 and 1. Ignoring invalid value:`, ss), null) : fs;
            var Ts
          }
          _persistRemoteConfig(ss) {
            if (this._persistence) {
              var Qs, fs;
              const Ts = this._persistence,
                ws = () => {
                  var Qs;
                  const fs = !1 === ss.sessionRecording ? void 0 : ss.sessionRecording,
                    ws = this._validateSampleRate(null === (Qs = this._config.session_recording) || void 0 === Qs ? void 0 : Qs.sampleRate, "session_recording.sampleRate"),
                    Ds = this._validateSampleRate(null == fs ? void 0 : fs.sampleRate, "remote config sampleRate"),
                    Ks = null != ws ? ws : Ds;
                  tf(Ks) && this._resetSampling();
                  const ls = null == fs ? void 0 : fs.minimumDurationMilliseconds;
                  Ts.register({
                    [bs]: jw(jw({
                      cache_timestamp: Date.now(),
                      enabled: !!fs
                    }, fs), {}, {
                      networkPayloadCapture: jw({
                        capturePerformance: ss.capturePerformance
                      }, null == fs ? void 0 : fs.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == fs ? void 0 : fs.recordCanvas,
                        fps: null == fs ? void 0 : fs.canvasFps,
                        quality: null == fs ? void 0 : fs.canvasQuality
                      },
                      sampleRate: Ks,
                      minimumDurationMilliseconds: hf(ls) ? null : ls,
                      endpoint: null == fs ? void 0 : fs.endpoint,
                      triggerMatchType: null == fs ? void 0 : fs.triggerMatchType,
                      masking: null == fs ? void 0 : fs.masking,
                      urlTriggers: null == fs ? void 0 : fs.urlTriggers,
                      version: null == fs ? void 0 : fs.version,
                      triggerGroups: null == fs ? void 0 : fs.triggerGroups
                    })
                  })
                };
              ws(), null === (Qs = this._persistFlagsOnSessionListener) || void 0 === Qs || Qs.call(this), this._persistFlagsOnSessionListener = null === (fs = this._instance.sessionManager) || void 0 === fs ? void 0 : fs.onSessionId(ws)
            }
          }
          onRemoteConfig(ss) {
            const Qs = ss.ok ? ss.config : void 0;
            return Qs && "sessionRecording" in Qs ? !1 === Qs.sessionRecording ? (this._persistRemoteConfig(Qs), void this._discardRecording()) : (this._persistRemoteConfig(Qs), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [rQ]: !0
            }), Aa.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var fs;
            (null === (fs = this._lazyLoadedSessionRecording) || void 0 === fs ? void 0 : fs.log) ? this._lazyLoadedSessionRecording.log(ss, Qs): Aa.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var ss, Qs;
            const fs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.persistence) || void 0 === ss ? void 0 : ss.get_property(bs);
            return (null == fs || null === (Qs = fs.scriptConfig) || void 0 === Qs ? void 0 : Qs.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const ss = this._instance.get_property(bs);
            if (!ss) return !1;
            let Qs;
            try {
              Qs = "object" == typeof ss ? ss : JSON.parse(ss)
            } catch (ss) {
              return Aa.warn("persisted remote config for session recording is invalid and will be ignored", ss), !1
            }
            return !tf(Qs.cache_timestamp) && 36e5 >= Date.now() - Qs.cache_timestamp
          }
          _onScriptLoaded(ss) {
            var Qs, fs, Ts;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs ? void 0 : Qs.initSessionRecording)) return Aa.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [JQ]: !0
              });
              var ws;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (ws = vf.__PosthogExtensions__) || void 0 === ws ? void 0 : ws.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Aa.info("persisted remote config is stale, requesting fresh config before starting"), void new Ev(this._instance).load()
              }
              this._recordingStatus = Oa, null === (fs = (Ts = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === fs || fs.call(Ts, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(ss)
            } else this._recordingStatus = Ba
          }
          onRRwebEmit(ss) {
            var Qs, fs;
            null === (Qs = this._lazyLoadedSessionRecording) || void 0 === Qs || null === (fs = Qs.onRRwebEmit) || void 0 === fs || fs.call(Qs, ss)
          }
          overrideLinkedFlag() {
            var ss, Qs;
            this._lazyLoadedSessionRecording || null === (Qs = this._persistence) || void 0 === Qs || Qs.register({
              $replay_override_linked_flag: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideLinkedFlag()
          }
          overrideSampling() {
            var ss, Qs;
            this._lazyLoadedSessionRecording || null === (Qs = this._persistence) || void 0 === Qs || Qs.register({
              $replay_override_sampling: !0
            }), null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || ss.overrideSampling()
          }
          overrideTrigger(ss) {
            var Qs, fs;
            this._lazyLoadedSessionRecording || null === (fs = this._persistence) || void 0 === fs || fs.register({
              ["url" === ss ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Qs = this._lazyLoadedSessionRecording) || void 0 === Qs || Qs.overrideTrigger(ss)
          }
          get sdkDebugProperties() {
            var ss;
            const Qs = {};
            for (const Ts of Ma) {
              var fs;
              const ss = null === (fs = this._instance.sessionPersistence) || void 0 === fs ? void 0 : fs.get_property(Ts);
              hf(ss) || (Qs[Ts] = ss)
            }
            return jw(jw({}, Qs), (null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss ? void 0 : ss.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(ss, Qs) {
            var fs;
            return !!(null === (fs = this._lazyLoadedSessionRecording) || void 0 === fs ? void 0 : fs.tryAddCustomEvent(ss, Qs))
          }
          flushBeforeIdentityReset() {
            var ss, Qs;
            null === (ss = this._lazyLoadedSessionRecording) || void 0 === ss || null === (Qs = ss.flushBeforeIdentityReset) || void 0 === Qs || Qs.call(ss)
          }
        }
      },
      uB = {
        autocapture: class extends Qa {
          constructor(ss) {
            super(new fa(ss)), this.instance = ss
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
            this.isEnabled && (VK.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, VK.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            oQ && oQ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(ss) {
            var Qs;
            if (!oQ || (null === (Qs = oQ.history[ss]) || void 0 === Qs ? void 0 : Qs.__posthog_wrapped__)) return;
            const fs = this;
            Ka(oQ.history, ss, (Qs => function(Ts, ws, Ds) {
              var Ks;
              fs._isUrlChanging(Ds) && fs._flushPendingPageview(), Qs.call(this, Ts, ws, Ds), fs._capturePageview(ss, !fs._isFlushingPageview && "popstate" !== (null == oQ || null === (Ks = oQ.event) || void 0 === Ks ? void 0 : Ks.type))
            }))
          }
          _getCurrentLocation() {
            const ss = null == oQ ? void 0 : oQ.location;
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
            } : Cf(ss) ? ss : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(ss) {
            const Qs = this._getCaptureOptions(),
              fs = this._lastLocation;
            return !(!fs || !(Qs.path && ss.pathname !== fs.pathname || Qs.search && ss.search !== fs.search || this._shouldCaptureHashChanges(Qs) && ss.hash !== fs.hash))
          }
          _capturePageview(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Qs || this._flushPendingPageview();
              const fs = this._getCurrentLocation();
              if (!fs) return;
              if (this._hasLocationChanged(fs)) {
                const fs = () => this._instance.capture(WQ, {
                  navigation_type: ss
                });
                Qs ? (this._pendingPageview = fs, Promise.resolve().then((() => this._flushPendingPageview()))) : fs()
              }
              this._lastLocation = fs
            } catch (Qs) {
              VK.error(`Error capturing ${ss} pageview`, Qs)
            }
          }
          _isUrlChanging(ss) {
            var Qs, fs;
            return !(tf(ss) || !oQ) && (null === (Qs = EF(String(ss))) || void 0 === Qs ? void 0 : Qs.href) !== (null === (fs = oQ.location) || void 0 === fs ? void 0 : fs.href)
          }
          _flushPendingPageview() {
            const ss = this._pendingPageview;
            if (ss) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                ss()
              } catch (ss) {
                VK.error("Error capturing deferred pageview", ss)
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
            SK(oQ, "popstate", ss), this._popstateListener = () => {
              oQ && oQ.removeEventListener("popstate", ss)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const ss = () => {
              this._capturePageview("hashchange")
            };
            SK(oQ, "hashchange", ss), this._hashchangeListener = () => {
              oQ && oQ.removeEventListener("hashchange", ss)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(ss) {
            var Qs;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ss, this._enabledServerSide = !!(null === (Qs = this.instance.persistence) || void 0 === Qs ? void 0 : Qs.props[xs]), this.rageclicks = new RH(ss.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let ss = 5e3;
            return Cf(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ss = this._config.capture_heatmaps.flush_interval_milliseconds), ss
          }
          get isEnabled() {
            return tf(this._config.capture_heatmaps) ? tf(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              ya.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var ss;
              clearInterval(null !== (ss = this._flushInterval) && void 0 !== ss ? ss : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Qs = ss.config;
            if (!("heatmaps" in Qs)) return;
            const fs = !!Qs.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [xs]: fs
            }), this._enabledServerSide = fs, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const ss = this._buffer;
            return this._buffer = void 0, ss
          }
          _onDeadClick(ss) {
            ea(ss.originalEvent) && this._onClick(ss.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Qf ? void 0 : Qf.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            oQ && Qf && (this._flushHandler = this._flush.bind(this), SK(oQ, bQ, this._flushHandler), this._onClickHandler = ss => this._onClick(ss || (null == oQ ? void 0 : oQ.event)), SK(Qf, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = ss => this._onMouseMove(ss || (null == oQ ? void 0 : oQ.event)), SK(Qf, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new kF(this.instance, jF, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), SK(Qf, cs, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var ss;
            oQ && Qf && (this._flushHandler && oQ.removeEventListener(bQ, this._flushHandler), this._onClickHandler && Qf.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Qf.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Qf.removeEventListener(cs, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (ss = this._deadClicksCapture) || void 0 === ss || ss.stop(), this._initialized = !1)
          }
          _getProperties(ss, Qs) {
            const fs = this.instance.scrollManager.scrollY(),
              Ts = this.instance.scrollManager.scrollX(),
              ws = this.instance.scrollManager.scrollElement(),
              Ds = function(ss, Qs, fs) {
                let Ts = ss;
                for (; Ts && rl(Ts) && !ul(Ts, "body");) {
                  if (Ts === fs) return !1;
                  let ls;
                  try {
                    var ws, Ds, Ks;
                    ls = null === (ws = null !== (Ds = null === (Ks = Ts.ownerDocument) || void 0 === Ks ? void 0 : Ks.defaultView) && void 0 !== Ds ? Ds : oQ) || void 0 === ws ? void 0 : ws.getComputedStyle(Ts).position
                  } catch (ss) {
                    return !1
                  }
                  if (Of(Qs, ls)) return !0;
                  Ts = bl(Ts)
                }
                return !1
              }(El(ss), ["fixed", "sticky"], ws);
            return {
              x: ss.clientX + (Ds ? 0 : Ts),
              y: ss.clientY + (Ds ? 0 : fs),
              target_fixed: Ds,
              type: Qs
            }
          }
          _onClick(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var fs;
            if (Jl(ss.target) || !ea(ss)) return;
            const Ts = this._getProperties(ss, Qs);
            (null === (fs = this.rageclicks) || void 0 === fs ? void 0 : fs.isRageClick(ss.clientX, ss.clientY, (new Date).getTime())) && DF(El(ss), this.instance.config.rageclick) && this._capture(jw(jw({}, Ts), {}, {
              type: "rageclick"
            })), this._capture(Ts)
          }
          _onMouseMove(ss) {
            !Jl(ss.target) && ea(ss) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(ss, "mousemove"))
            }), 500))
          }
          _capture(ss) {
            if (!oQ) return;
            const Qs = this._config.disable_capture_url_hashes ? Ow(oQ.location.href) : oQ.location.href,
              fs = this._config.custom_personal_data_properties,
              Ts = this._config.mask_personal_data_properties ? [...bF, ...fs || []] : [],
              ws = YF(Qs, Ts, XF);
            this._buffer = this._buffer || {}, this._buffer[ws] || (this._buffer[ws] = []), this._buffer[ws].push(ss)
          }
          _flush() {
            this._buffer && !kf(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: kF,
        webVitalsAutocapture: class {
          constructor(ss) {
            var Qs;
            this._instance = ss, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", jw({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((ss, Qs) => jw(jw({}, ss), {}, {
                [`$web_vitals_${Qs.name}_event`]: jw({}, Qs),
                [`$web_vitals_${Qs.name}_value`]: Qs.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = ss => {
              var Qs;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, tf(null == ss ? void 0 : ss.name) || tf(null == ss ? void 0 : ss.value)) return void Fa.error("Invalid metric received", ss);
              const fs = "string" == typeof ss.navigationURL ? ss.navigationURL : void 0,
                Ts = this._maskedURL(fs);
              if (hf(Ts)) return;
              const ws = Jf(ss.navigationId) || "string" == typeof ss.navigationId ? `navigation:${ss.navigationId}` : `url:${Ts}`;
              if (this._maxAllowedValue && ss.value >= this._maxAllowedValue) return void Fa.error("Ignoring metric with value >= " + this._maxAllowedValue, ss);
              this._buffer.navigationKey !== ws && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), hf(this._buffer.navigationKey) && (this._buffer.navigationKey = ws, this._buffer.url = Ts), this._buffer.firstMetricTimestamp = hf(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Ds = null === (Qs = this._instance.sessionManager) || void 0 === Qs ? void 0 : Qs.checkAndGetSessionAndWindowId(!0),
                Ks = jw(jw(jw({}, ss), fs ? {
                  navigationURL: Ts
                } : {}), {}, {
                  $current_url: Ts,
                  timestamp: Date.now()
                });
              if (delete Ks.entries, Cf(ss.attribution) && this.attributionMetrics.indexOf(ss.name) > -1) {
                const Qs = {};
                for (const fs of aa) {
                  const Ts = "url" === fs && "string" == typeof ss.attribution[fs] ? this._maskedURL(ss.attribution[fs]) : ss.attribution[fs];
                  hf(Ts) || (Qs[fs] = Ts)
                }
                Ks.attribution = Qs
              } else delete Ks.attribution;
              hf(Ds) || (Ks.$session_id = Ds.sessionId, Ks.$window_id = Ds.windowId), this._buffer.metrics.push(Ks), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let ss, Qs, fs, Ts, ws = !1;
              const Ds = vf.__PosthogExtensions__,
                Ks = null == Ds ? void 0 : Ds.postHogWebVitalsCallbacksByFlavor,
                ls = (null == Ks ? void 0 : Ks[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && hf(Ks) ? null == Ds ? void 0 : Ds.postHogWebVitalsCallbacks : void 0);
              if (!hf(ls)) {
                const Ds = ls.withoutAttribution,
                  Ks = this.attributionMetrics;
                ws = !hf(Ds), ss = Ks.indexOf("LCP") > -1 ? ls.onLCP : (null == Ds ? void 0 : Ds.onLCP) || ls.onLCP, Qs = Ks.indexOf("CLS") > -1 ? ls.onCLS : (null == Ds ? void 0 : Ds.onCLS) || ls.onCLS, fs = Ks.indexOf("FCP") > -1 ? ls.onFCP : (null == Ds ? void 0 : Ds.onFCP) || ls.onFCP, Ts = Ks.indexOf("INP") > -1 ? ls.onINP : (null == Ds ? void 0 : Ds.onINP) || ls.onINP
              }
              if (!(ss && Qs && fs && Ts)) return void Fa.error("web vitals callbacks not loaded - not starting");
              const Fs = {
                  reportSoftNavs: this.useSoftNavs
                },
                vs = ws && this.attributionMetrics.indexOf("INP") > -1 ? jw(jw({}, Fs), {}, {
                  includeProcessedEventEntries: !1
                }) : Fs;
              this.allowedMetrics.indexOf("LCP") > -1 && ss(this._addToBuffer.bind(this), Fs), this.allowedMetrics.indexOf("CLS") > -1 && Qs(this._addToBuffer.bind(this), Fs), this.allowedMetrics.indexOf("FCP") > -1 && fs(this._addToBuffer.bind(this), Fs), this.allowedMetrics.indexOf("INP") > -1 && Ts(this._addToBuffer.bind(this), vs), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Qs = this._instance.persistence) || void 0 === Qs ? void 0 : Qs.props[Vs]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var ss, Qs;
            const fs = Cf(this._perfConfig) ? null === (ss = this._perfConfig) || void 0 === ss ? void 0 : ss.web_vitals_allowed_metrics : void 0;
            return tf(fs) ? (null === (Qs = this._instance.persistence) || void 0 === Qs ? void 0 : Qs.props.$web_vitals_allowed_metrics) || Ua : fs
          }
          get flushToCaptureTimeoutMs() {
            return (Cf(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const ss = Cf(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return uf(ss) ? ss ? Ua : [] : Gf(ss) ? ss : Ha
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const ss = Cf(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != ss && ss
          }
          get _maxAllowedValue() {
            const ss = Cf(this._perfConfig) && Jf(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : va;
            return ss > 0 && 6e4 >= ss ? va : ss
          }
          get isEnabled() {
            const ss = null == ff ? void 0 : ff.protocol;
            if ("http:" !== ss && "https:" !== ss) return Fa.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Qs = Cf(this._perfConfig) ? this._perfConfig.web_vitals : uf(this._perfConfig) ? this._perfConfig : void 0;
            return uf(Qs) ? Qs : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Fa.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Qs = ss.config;
            if (!("capturePerformance" in Qs)) return;
            const fs = Cf(Qs.capturePerformance) && !!Qs.capturePerformance.web_vitals,
              Ts = Cf(Qs.capturePerformance) ? Qs.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Vs]: fs
            }), this._instance.persistence.register({
              [gs]: Ts
            })), this._enabledServerSide = fs, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(ss) {
            var Qs;
            const fs = vf.__PosthogExtensions__,
              Ts = this._callbackFlavor,
              ws = null == fs ? void 0 : fs.postHogWebVitalsCallbacksByFlavor;
            (null == ws ? void 0 : ws[Ts]) || "web-vitals" === Ts && hf(ws) && (null == fs ? void 0 : fs.postHogWebVitalsCallbacks) ? ss() : null == fs || null === (Qs = fs.loadExternalDependency) || void 0 === Qs || Qs.call(fs, this._instance, Ts, (Qs => {
              Qs ? Fa.error("failed to load script", Qs) : ss()
            }))
          }
          _maskedURL(ss) {
            const Qs = ss || (null == oQ ? void 0 : oQ.location.href);
            if (!Qs) return void Fa.error("Could not determine current URL");
            const fs = this._instance.config.disable_capture_url_hashes ? Ow(Qs) : Qs,
              Ts = this._instance.config.custom_personal_data_properties,
              ws = this._instance.config.mask_personal_data_properties ? [...bF, ...Ts || []] : [];
            return YF(fs, ws, XF)
          }
        }
      },
      IB = {
        exceptionObserver: class {
          constructor(ss) {
            var Qs;
            this._startCapturing = () => {
              var ss;
              if (!oQ || !this.isEnabled || !(null === (ss = vf.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.errorWrappingFunctions)) return;
              const Qs = vf.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                fs = vf.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Ts = vf.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Qs(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = fs(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Ts(this.captureException.bind(this)))
              } catch (ss) {
                Ta.error("failed to start", ss), this._stopCapturing()
              }
            }, this._instance = ss, this._remoteEnabled = !!(null === (Qs = this._instance.persistence) || void 0 === Qs ? void 0 : Qs.props[qs]), this._rateLimiter = new Sf(jw(jw({}, function() {
              let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Qs, fs, Ts, ws;
              return {
                refillRate: null !== (Qs = null !== (fs = ss.exceptionRateLimiterRefillRate) && void 0 !== fs ? fs : ss.__exceptionRateLimiterRefillRate) && void 0 !== Qs ? Qs : 1,
                bucketSize: null !== (Ts = null !== (ws = ss.exceptionRateLimiterBucketSize) && void 0 !== ws ? ws : ss.__exceptionRateLimiterBucketSize) && void 0 !== Ts ? Ts : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Ta
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const ss = this._instance.config.capture_exceptions;
            let Qs = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Cf(ss) ? Qs = jw(jw({}, Qs), ss) : (hf(ss) ? this._remoteEnabled : ss) && (Qs = jw(jw({}, Qs), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Qs
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Ta.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(ss) {
            var Qs, fs, Ts;
            (null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs ? void 0 : Qs.errorWrappingFunctions) ? ss(): null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (Ts = fs.loadExternalDependency) || void 0 === Ts || Ts.call(fs, this._instance, "exception-autocapture", (Qs => {
              if (Qs) return Ta.error("failed to load script", Qs);
              ss()
            }))
          }
          _stopCapturing() {
            var ss, Qs, fs;
            null === (ss = this._unwrapOnError) || void 0 === ss || ss.call(this), this._unwrapOnError = void 0, null === (Qs = this._unwrapUnhandledRejection) || void 0 === Qs || Qs.call(this), this._unwrapUnhandledRejection = void 0, null === (fs = this._unwrapConsoleError) || void 0 === fs || fs.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(ss) {
            if (!ss.ok) return;
            const Qs = ss.config;
            "autocaptureExceptions" in Qs && (this._remoteEnabled = !!Qs.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [qs]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(ss) {
            try {
              var Qs, fs, Ts;
              const ws = null !== (Qs = null == ss || null === (fs = ss.$exception_list) || void 0 === fs || null === (fs = fs[0]) || void 0 === fs ? void 0 : fs.type) && void 0 !== Qs ? Qs : "Exception";
              if (this._rateLimiter.consumeRateLimit(ws)) return void Ta.info("Skipping exception capture because of client rate limiting.", {
                exception: ws
              });
              null === (Ts = this._instance.exceptions) || void 0 === Ts || Ts.sendExceptionEvent(ss)
            } catch (ss) {}
          }
        },
        exceptions: class {
          constructor(ss) {
            var Qs, fs;
            this._suppressionRules = [], this._errorPropertiesBuilder = new tw([new Sw, new vD, new QD, new sD, new lD, new KD, new TD, new FD], function(ss) {
              for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
              return function(Qs) {
                let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const ws = [],
                  Ds = Qs.split("\n"),
                  Ks = Math.min(Ds.length, Ts + 1e3),
                  ls = [];
                for (let Us = Ts; Ks > Us; Us++) {
                  const Qs = Ds[Us];
                  if (Qs.length > 1024) continue;
                  const Ts = Yw.test(Qs) ? Qs.replace(Yw, "$1") : Qs;
                  if (!Ts.match(/\S*Error: /)) {
                    for (const Qs of fs) {
                      const fs = Qs(Ts, ss);
                      if (fs) {
                        ws.push(fs);
                        const ss = bw(ws);
                        if (ss) {
                          for (let Qs = ls.length - 1; Qs >= 0; Qs--) {
                            const fs = ls[Qs];
                            if (ss.start >= fs.start + fs.length) break;
                            ls.pop()
                          }
                          ls.push(ss)
                        }
                        break
                      }
                    }
                    if (Pw(ws, ls) >= 50) break
                  }
                }
                const Fs = [...ls].sort(((ss, Qs) => Qs.start - ss.start)),
                  vs = Fs[Fs.length - 1];
                if (vs) {
                  const ss = Xw(ws, vs);
                  ws.splice(vs.start - ss, ss);
                  for (const Qs of Fs) Qs.start -= ss
                }
                for (const ss of Fs) Ww(ws, ss);
                return ls.some((ss => 0 === ss.start && ws.length === ss.length)) && function(ss) {
                    const Qs = ss.map((ss => `${ss.function}|${ss.filename}|${ss.lineno}|${ss.colno}|${ss.module}`));
                    let fs = 0;
                    for (let Ts = 1; Qs.length > Ts; Ts++) ow(Qs, Ts, fs) && (fs = Ts);
                    ss.push(...ss.splice(0, fs))
                  }(ws),
                  function(ss) {
                    if (!ss.length) return [];
                    const Qs = Array.from(ss);
                    return Qs.reverse(), Qs.slice(0, 50).map((ss => {
                      return jw(jw({}, ss), {}, {
                        filename: ss.filename || (fs = Qs, fs[fs.length - 1] || {}).filename,
                        function: ss.function || "?"
                      });
                      var fs
                    }))
                  }(ws)
              }
            }("web:javascript", iw, zw)), this._instance = ss, this._suppressionRules = null !== (Qs = null === (fs = this._instance.persistence) || void 0 === fs ? void 0 : fs.get_property("$error_tracking_suppression_rules")) && void 0 !== Qs ? Qs : [], this._exceptionStepsConfig = OD(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new AD(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = OD(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(ss) {
            var Qs, fs, Ts;
            if (!ss.ok) return;
            const ws = ss.config;
            if (!("errorTracking" in ws)) return;
            const Ds = null !== (Qs = null === (fs = ws.errorTracking) || void 0 === fs ? void 0 : fs.suppressionRules) && void 0 !== Qs ? Qs : [],
              Ks = null === (Ts = ws.errorTracking) || void 0 === Ts ? void 0 : Ts.captureExtensionExceptions;
            this._suppressionRules = Ds, this._instance.persistence && this._instance.persistence.register({
              [ms]: this._suppressionRules,
              [is]: Ks
            })
          }
          get _captureExtensionExceptions() {
            var ss;
            const Qs = !!this._instance.get_property(is),
              fs = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (ss = null != fs ? fs : Qs) && void 0 !== ss && ss
          }
          buildProperties(ss, Qs) {
            return this._errorPropertiesBuilder.buildFromUnknown(ss, {
              syntheticException: null == Qs ? void 0 : Qs.syntheticException,
              mechanism: {
                handled: null == Qs ? void 0 : Qs.handled
              }
            })
          }
          addExceptionStep(ss, Qs) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Zf(ss) || 0 === ss.trim().length) return void Pa.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: fs,
                droppedKeys: Ts
              } = function(ss) {
                if (!ss) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Qs = [];
                return {
                  sanitizedProperties: Object.keys(ss).reduce(((fs, Ts) => aD.has(Ts) ? (Qs.push(Ts), fs) : (fs[Ts] = ss[Ts], fs)), {}),
                  droppedKeys: Qs
                }
              }(this._coerceExceptionStepProperties(Qs));
              Ts.length > 0 && Pa.warn("Ignoring reserved exception step fields", {
                droppedKeys: Ts
              }), this._exceptionStepsBuffer.add(jw({
                [UD]: ss,
                [HD]: (new Date).toISOString()
              }, fs))
            } catch (ss) {
              Pa.error("Failed to add exception step. Ignoring breadcrumb.", ss)
            }
          }
          sendExceptionEvent(ss) {
            try {
              const Qs = ss.$exception_list;
              if (this._isExceptionList(Qs)) {
                if (this._matchesSuppressionRule(Qs)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Pa.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Qs)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Pa.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Qs)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Pa.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Qs)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Pa.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const fs = this._exceptionStepsConfig.enabled && tf(ss.$exception_steps) ? this._addBufferedExceptionSteps(ss) : ss,
                Ts = function() {
                  if ("u" > typeof process) {
                    var ss;
                    const Qs = null === (ss = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === ss ? void 0 : ss.trim();
                    if (Qs) return Qs
                  }
                  const Qs = globalThis._posthogReleaseId;
                  return "string" == typeof Qs && Qs.length > 0 ? Qs : void 0
                }();
              Ts && (fs.$release_id = Ts);
              try {
                const ss = this._instance.capture("$exception", fs, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return ss && this._exceptionStepsBuffer.clear(), ss
              } catch (ss) {
                return Ra(ss) || Pa.error("Failed to capture exception event. Dropping this exception.", ss), void this._exceptionStepsBuffer.clear()
              }
            } catch (ss) {
              return void(Ra(ss) || Pa.error("Failed to process exception event. Ignoring this exception.", ss))
            }
          }
          _addBufferedExceptionSteps(ss) {
            try {
              const Qs = this._exceptionStepsBuffer.getAttachable();
              return 0 === Qs.length ? ss : jw(jw({}, ss), {}, {
                $exception_steps: Qs
              })
            } catch (ws) {
              return Pa.error("Failed to read buffered exception steps. Capturing exception without steps.", ws), ss
            }
          }
          _addDroppedExceptionStep(ss) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [UD]: ss,
              [HD]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(ss) {
            return Cf(ss) ? jw({}, ss) : {}
          }
          _getExceptionStepsConfig() {
            var ss, Qs;
            return null !== (ss = null === (Qs = this._instance.config.error_tracking) || void 0 === Qs ? void 0 : Qs.exception_steps) && void 0 !== ss ? ss : {}
          }
          _matchesSuppressionRule(ss) {
            if (0 === ss.length) return !1;
            try {
              const Qs = ss.reduce(((ss, Qs) => {
                let {
                  type: fs,
                  value: Ts
                } = Qs;
                return Zf(fs) && fs.length > 0 && ss.$exception_types.push(fs), Zf(Ts) && Ts.length > 0 && ss.$exception_values.push(Ts), ss
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((ss => {
                const fs = ss.values.map((ss => {
                  const fs = KH[ss.operator],
                    Ts = Qs[ss.key];
                  if (!fs || !Ts) return !1;
                  const ws = Gf(ss.value) ? ss.value : [ss.value];
                  return ws.length > 0 && fs(ws, Ts)
                }));
                return "OR" === ss.type ? fs.some(Boolean) : fs.every(Boolean)
              }))
            } catch (ss) {
              return Pa.warn("Failed to evaluate suppression rules. Capturing the exception.", ss), !1
            }
          }
          _isExtensionException(ss) {
            const Qs = ss.flatMap((ss => {
                var Qs, fs;
                return null !== (Qs = null === (fs = ss.stacktrace) || void 0 === fs ? void 0 : fs.frames) && void 0 !== Qs ? Qs : []
              })),
              fs = Qs.filter((ss => {
                let {
                  filename: Qs
                } = ss;
                return !!Qs && sB.some((ss => Qs.startsWith(ss)))
              }));
            return 0 !== fs.length && (!fs.every((ss => {
              let {
                filename: Qs
              } = ss;
              return !!Qs && Qs.startsWith(oa)
            })) || ss.some((ss => {
              let {
                type: Qs,
                value: fs
              } = ss;
              return "NoResponse" === Qs || Zf(fs) && Sa.some((ss => {
                let {
                  value: Qs,
                  exact: Ts
                } = ss;
                return Ts ? fs === Qs : fs.includes(Qs)
              }))
            })) && !Qs.some((ss => {
              let {
                in_app: Qs,
                filename: fs
              } = ss;
              return Qs && !(null == fs ? void 0 : fs.startsWith(oa))
            })))
          }
          _isInjectedBrowserScriptException(ss) {
            return ss.some((ss => {
              let {
                value: Qs
              } = ss;
              return Zf(Qs) && QB.some((ss => Qs.includes(ss)))
            }))
          }
          _isPostHogException(ss) {
            if (ss.length > 0) {
              var Qs, fs, Ts, ws;
              const Ds = null !== (Qs = null === (fs = ss[0].stacktrace) || void 0 === fs ? void 0 : fs.frames) && void 0 !== Qs ? Qs : [],
                Ks = Ds[Ds.length - 1];
              return null !== (Ts = null == Ks || null === (ws = Ks.filename) || void 0 === ws ? void 0 : ws.includes("posthog.com/static")) && void 0 !== Ts && Ts
            }
            return !1
          }
          _isExceptionList(ss) {
            return !tf(ss) && Gf(ss)
          }
        }
      },
      pB = jw({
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
            const Qs = ss.config;
            if ("productTours" in Qs) {
              var fs, Ts;
              if (this._persistence && this._persistence.register({
                  [zs]: !!Qs.productTours
                }), !Na(this._instance)) return !this._productTourManager && tf(null === (fs = this._persistence) || void 0 === fs ? void 0 : fs.props.ph_product_tours) || na.info("product tours disabled; stopping and clearing cached tours"), null === (Ts = this._productTourManager) || void 0 === Ts || Ts.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Na(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(ss) {
            var Qs, fs, Ts;
            (null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs ? void 0 : Qs.generateProductTours) ? ss(): null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (Ts = fs.loadExternalDependency) || void 0 === Ts || Ts.call(fs, this._instance, "product-tours", (Qs => {
              Qs ? na.error("Could not load product tours script", Qs) : ss()
            }))
          }
          _startProductTours() {
            var ss;
            !this._productTourManager && (null === (ss = vf.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.generateProductTours) && (this._productTourManager = vf.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Gf(this._cachedTours) && !Qs) return void ss(this._cachedTours, {
              isLoaded: !0
            });
            const fs = this._persistence;
            if (fs) {
              const Ts = fs.props[BQ];
              if (Gf(Ts) && !Qs) return this._cachedTours = Ts, void ss(Ts, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Qs => {
                if (!Na(this._instance)) return void ss([], {
                  isLoaded: !0
                });
                const Ts = Qs.statusCode;
                if (200 !== Ts || !Qs.json) {
                  const fs = `Product Tours API could not be loaded, status: ${Ts}`;
                  return 0 === Ts ? Qs.error || na.warn(fs) : na.error(fs), void ss([], {
                    isLoaded: !1,
                    error: fs
                  })
                }
                const ws = Gf(Qs.json.product_tours) ? Qs.json.product_tours : [];
                this._cachedTours = ws, fs && fs.register({
                  [BQ]: ws
                }), ss(ws, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(ss) {
            tf(this._productTourManager) ? ss([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(ss)
          }
          showProductTour(ss) {
            var Qs;
            null === (Qs = this._productTourManager) || void 0 === Qs || Qs.showTourById(ss)
          }
          previewTour(ss) {
            this._productTourManager ? this._productTourManager.previewTour(ss) : this._loadScript((() => {
              var Qs;
              this._startProductTours(), null === (Qs = this._productTourManager) || void 0 === Qs || Qs.previewTour(ss)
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
            var Qs;
            null === (Qs = this._productTourManager) || void 0 === Qs || Qs.resetTour(ss)
          }
          resetAllTours() {
            var ss;
            null === (ss = this._productTourManager) || void 0 === ss || ss.resetAllTours()
          }
          cancelPendingTour(ss) {
            var Qs;
            null === (Qs = this._productTourManager) || void 0 === Qs || Qs.cancelPendingTour(ss)
          }
        }
      }, JB),
      xB = {
        siteApps: class {
          constructor(ss) {
            this._instance = ss, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(ss, Qs) {
            if (!Qs) return;
            const fs = this.globalsForEvent(Qs);
            this._bufferedInvocations.push(fs), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var ss;
            return null === (ss = vf._POSTHOG_REMOTE_CONFIG) || void 0 === ss || null === (ss = ss[this._instance.config.token]) || void 0 === ss ? void 0 : ss.siteApps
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
            var Qs, fs, Ts, ws, Ds, Ks, ls;
            if (!ss) throw new Error("Event payload is required");
            const Fs = {},
              vs = this._instance.get_property("$groups") || [],
              Us = this._instance.get_property("$stored_group_properties") || {};
            for (const [Bs, Os] of Object.entries(Us)) Fs[Bs] = {
              id: vs[Bs],
              type: Bs,
              properties: Os
            };
            const {
              $set_once: Hs,
              $set: as
            } = ss;
            return {
              event: jw(jw({}, tD(ss, ca)), {}, {
                properties: jw(jw(jw({}, ss.properties), as ? {
                  $set: jw(jw({}, null !== (Qs = null === (fs = ss.properties) || void 0 === fs ? void 0 : fs.$set) && void 0 !== Qs ? Qs : {}), as)
                } : {}), Hs ? {
                  $set_once: jw(jw({}, null !== (Ts = null === (ws = ss.properties) || void 0 === ws ? void 0 : ws.$set_once) && void 0 !== Ts ? Ts : {}), Hs)
                } : {}),
                elements_chain: null !== (Ds = null === (Ks = ss.properties) || void 0 === Ks ? void 0 : Ks.$elements_chain) && void 0 !== Ds ? Ds : "",
                distinct_id: null === (ls = ss.properties) || void 0 === ls ? void 0 : ls.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Fs
            }
          }
          _prepareElementForSiteApp(ss) {
            var Qs;
            const fs = null === (Qs = ss.tagName) || void 0 === Qs ? void 0 : Qs.toLowerCase();
            return "style" === fs && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(ss) || (Ga.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === fs && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(ss) || (Ga.error("prepare_external_dependency_script returned null"), null) : ss
          }
          _patchSiteAppElementInsertionMethods() {
            var ss, Qs, fs, Ts, ws, Ds, Ks, ls;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Fs = null == Qf ? void 0 : Qf.defaultView,
              vs = null == Fs || null === (ss = Fs.Node) || void 0 === ss ? void 0 : ss.prototype;
            if (!Fs || !vs) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Us = [],
              Hs = this,
              as = new WeakSet,
              Bs = (ss, Qs, fs) => {
                if (!(null == ss ? void 0 : ss[Qs])) return;
                const Ts = ss[Qs];
                ss[Qs] = fs(Ts), Us.push((() => {
                  ss[Qs] = Ts
                }))
              },
              Os = ss => {
                if (as.has(ss)) return ss;
                const Qs = Hs._prepareElementForSiteApp(ss);
                return Qs && as.add(Qs), Qs
              },
              As = ss => ss.map((ss => "string" == typeof ss ? ss : Os(ss))).filter((ss => !df(ss)));
            return Bs(vs, "appendChild", (ss => function(Qs) {
              const fs = Os(Qs);
              return fs ? ss.call(this, fs) : Qs
            })), Bs(vs, "insertBefore", (ss => function(Qs, fs) {
              const Ts = Os(Qs);
              return Ts ? ss.call(this, Ts, fs) : Qs
            })), Bs(vs, "replaceChild", (ss => function(Qs, fs) {
              const Ts = Os(Qs);
              return Ts ? ss.call(this, Ts, fs) : fs
            })), [null === (Qs = Fs.Element) || void 0 === Qs ? void 0 : Qs.prototype, null === (fs = Fs.Document) || void 0 === fs ? void 0 : fs.prototype, null === (Ts = Fs.DocumentFragment) || void 0 === Ts ? void 0 : Ts.prototype].forEach((ss => {
              Bs(ss, "append", (ss => function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                return ss.apply(this, As(fs))
              })), Bs(ss, "prepend", (ss => function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                return ss.apply(this, As(fs))
              }))
            })), [null === (ws = Fs.Element) || void 0 === ws ? void 0 : ws.prototype, null === (Ds = Fs.CharacterData) || void 0 === Ds ? void 0 : Ds.prototype, null === (Ks = Fs.DocumentType) || void 0 === Ks ? void 0 : Ks.prototype].forEach((ss => {
              Bs(ss, "before", (ss => function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                return ss.apply(this, As(fs))
              })), Bs(ss, "after", (ss => function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                return ss.apply(this, As(fs))
              })), Bs(ss, "replaceWith", (ss => function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                const ws = As(fs);
                return fs.length && !ws.length ? void 0 : ss.apply(this, ws)
              }))
            })), Bs(null === (ls = Fs.Element) || void 0 === ls ? void 0 : ls.prototype, "insertAdjacentElement", (ss => function(Qs, fs) {
              const Ts = Os(fs);
              return Ts ? ss.call(this, Qs, Ts) : null
            })), this._restoreSiteAppElementPatches = () => {
              Us.forEach((ss => ss())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let ss = !1;
            return () => {
              var Qs;
              ss || (ss = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Qs = this._restoreSiteAppElementPatches) || void 0 === Qs || Qs.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(ss) {
            let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const fs = this._patchSiteAppElementInsertionMethods();
            try {
              const Ts = ss(fs);
              return Qs && fs(), Ts
            } catch (ss) {
              throw fs(), ss
            }
          }
          setupSiteApp(ss) {
            const Qs = this.apps[ss.id],
              fs = () => {
                var fs;
                !Qs.errored && this._bufferedInvocations.length && (Ga.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ss.id}`), this._bufferedInvocations.forEach((ss => this._runWithPreparedSiteAppElements((() => {
                  var fs;
                  return null === (fs = Qs.processEvent) || void 0 === fs ? void 0 : fs.call(Qs, ss)
                })))), Qs.processedBuffer = !0), Object.values(this.apps).every((ss => ss.processedBuffer || ss.errored)) && (null === (fs = this._stopBuffering) || void 0 === fs || fs.call(this))
              };
            let Ts = !1;
            const ws = ws => {
              Qs.errored = !ws, Qs.loaded = !0, Ga.info(`Site app with id ${ss.id} ${ws?"loaded":"errored"}`), Ts && fs()
            };
            try {
              const {
                processEvent: fs
              } = this._runWithPreparedSiteAppElements((Qs => ss.init({
                posthog: this._instance,
                callback(ss) {
                  Qs(), ws(ss)
                }
              })), !1);
              fs && (Qs.processEvent = fs), Ts = !0
            } catch (Qs) {
              Ga.error(ja + ss.id, Qs), ws(!1)
            }
            if (Ts && Qs.loaded) try {
              fs()
            } catch (fs) {
              Ga.error(`Error while processing buffered events PostHog app with config id ${ss.id}`, fs), Qs.errored = !0
            }
          }
          _setupSiteApps() {
            const ss = this.siteAppLoaders || [];
            for (const Qs of ss) this.apps[Qs.id] = {
              id: Qs.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Qs of ss) this.setupSiteApp(Qs)
          }
          _onCapturedEvent(ss) {
            if (0 === Object.keys(this.apps).length) return;
            const Qs = this.globalsForEvent(ss);
            for (const fs of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var ss;
                return null === (ss = fs.processEvent) || void 0 === ss ? void 0 : ss.call(fs, Qs)
              }))
            } catch (Qs) {
              Ga.error(`Error while processing event ${ss.event} for site app ${fs.id}`, Qs)
            }
          }
          onRemoteConfig(ss) {
            var Qs, fs, Ts;
            if (null === (Qs = this.siteAppLoaders) || void 0 === Qs ? void 0 : Qs.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (ss => this._onCapturedEvent(ss)))) : void Ga.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (fs = this._stopBuffering) || void 0 === fs || fs.call(this), !ss.ok) return;
            const ws = ss.config;
            if (null === (Ts = ws.siteApps) || void 0 === Ts ? void 0 : Ts.length)
              if (this.isEnabled)
                for (const {
                    id: ls,
                    url: Fs
                  }
                  of ws.siteApps) {
                  var Ds, Ks;
                  vf[`__$$ph_site_app_${ls}`] = this._instance, null === (Ds = vf.__PosthogExtensions__) || void 0 === Ds || null === (Ks = Ds.loadSiteApp) || void 0 === Ks || Ks.call(Ds, this._instance, Fs, (ss => {
                    if (ss) return Ga.error(ja + ls, ss)
                  }))
                } else Ga.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      qB = {
        tracingHeaders: class {
          constructor(ss) {
            this._instance = ss, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const ss = this._syncHostnamesForPatch();
              var Qs, fs;
              ss ? (hf(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs || null === (Qs = Qs.tracingHeadersPatchFns) || void 0 === Qs ? void 0 : Qs._patchXHR(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), hf(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (fs = fs.tracingHeadersPatchFns) || void 0 === fs ? void 0 : fs._patchFetch(ss, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(ss) {
            var Qs, fs, Ts;
            (null === (Qs = vf.__PosthogExtensions__) || void 0 === Qs ? void 0 : Qs.tracingHeadersPatchFns) ? ss(): null === (fs = vf.__PosthogExtensions__) || void 0 === fs || null === (Ts = fs.loadExternalDependency) || void 0 === Ts || Ts.call(fs, this._instance, "tracing-headers", (Qs => {
              if (Qs) return la.error("failed to load script", Qs);
              ss()
            }))
          }
          _getConfiguredHostnames() {
            var ss, Qs;
            return null !== (ss = null !== (Qs = this._instance.config.tracing_headers) && void 0 !== Qs ? Qs : this._instance.config.addTracingHeaders) && void 0 !== ss ? ss : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const ss = this._getConfiguredHostnames();
            return Gf(ss) ? (Gf(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...ss) : this._hostnamesForPatch = [...ss], ss.length > 0 ? this._hostnamesForPatch : void 0) : (Gf(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = ss || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var ss, Qs;
            null === (ss = this._restoreXHRPatch) || void 0 === ss || ss.call(this), null === (Qs = this._restoreFetchPatch) || void 0 === Qs || Qs.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      mB = jw({
        surveys: class extends Za {
          constructor(ss) {
            var Qs;
            super(new ua(ss), (Qs = ss, {
              get projectToken() {
                return Qs.config.token
              },
              kv: new ra(Qs)
            })), this._instance = ss
          }
          _sendSurveysRequest(ss, Qs) {
            const fs = Qs.query ? ZU(ss, Qs.query) : ss;
            return new Promise((ss => {
              var Ts;
              this._instance._send_request({
                method: Qs.method,
                url: this._instance.requestRouter.endpointFor(null !== (Ts = Qs.target) && void 0 !== Ts ? Ts : "api", fs),
                data: Qs.body,
                headers: Qs.headers,
                timeout: Qs.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Qs.transport,
                compression: Qs.compression,
                timestampMode: Qs.sentAt,
                callback: ss
              })
            }))
          }
        }
      }, JB),
      iB = {
        toolbar: class {
          constructor(ss) {
            this.instance = ss
          }
          _setToolbarState(ss) {
            vf.ph_toolbar_state = ss
          }
          _getToolbarState() {
            var ss;
            return null !== (ss = vf.ph_toolbar_state) && void 0 !== ss ? ss : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Ts, ws;
            if (sl(this.instance.config)) return !1;
            if (!oQ || !Qf) return !1;
            ss = null !== (Ts = ss) && void 0 !== Ts ? Ts : oQ.location, fs = null !== (ws = fs) && void 0 !== ws ? ws : oQ.history;
            try {
              if (!Qs) {
                try {
                  oQ.localStorage.setItem("test", "test"), oQ.localStorage.removeItem("test")
                } catch (ss) {
                  return !1
                }
                Qs = null == oQ ? void 0 : oQ.localStorage
              }
              const Ts = Ia || gF(ss.hash, "__posthog") || gF(ss.hash, "state");
              let ws;
              const Ds = Ts ? Aw((() => JSON.parse(atob(decodeURIComponent(Ts))))) || Aw((() => JSON.parse(decodeURIComponent(Ts)))) : null;
              return Ds && "ph_authorize" === Ds.action ? (ws = Ds, ws.source = "url", ws && Object.keys(ws).length > 0 && (Ds.desiredHash ? ss.hash = Ds.desiredHash : fs ? fs.replaceState(fs.state, "", ss.pathname + ss.search) : ss.hash = "")) : (ws = JSON.parse(Qs.getItem(pa) || "{}"), ws.source = "localstorage", delete ws.userIntent), !(!ws.token || this.instance.config.token !== ws.token || (this.loadToolbar(ws), 0))
            } catch (ss) {
              return !1
            }
          }
          _callLoadToolbar(ss) {
            const Qs = vf.ph_load_toolbar || vf.ph_load_editor;
            !tf(Qs) && jf(Qs) ? Qs(ss, this.instance) : xa.warn("No toolbar load function found")
          }
          loadToolbar(ss) {
            const Qs = !!(null == Qf ? void 0 : Qf.getElementById("__POSTHOG_TOOLBAR__"));
            if (!oQ || Qs) return !1;
            const fs = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Ts = jw(jw({
                token: this.instance.config.token
              }, ss), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, fs ? {
                instrument: !1
              } : {});
            if (oQ.localStorage.setItem(pa, JSON.stringify(jw(jw({}, Ts), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Ts);
            else if (0 === this._getToolbarState()) {
              var ws, Ds;
              this._setToolbarState(1), null === (ws = vf.__PosthogExtensions__) || void 0 === ws || null === (Ds = ws.loadExternalDependency) || void 0 === Ds || Ds.call(ws, this.instance, "toolbar", (ss => {
                if (ss) return xa.error("[Toolbar] Failed to load", ss), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Ts)
              })), SK(oQ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Ts)
              }))
            }
            return !0
          }
          _loadEditor(ss) {
            return this.loadToolbar(ss)
          }
          maybeLoadEditor() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(ss, Qs, fs)
          }
        }
      },
      VB = jw({
        experiments: class ss {
          get _config() {
            return this._instance.config
          }
          constructor(Qs) {
            var fs = this;
            this._instance = Qs, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              fs.getWebExperiments((Qs => {
                ss._logInfo("retrieved web experiments from the server"), fs._flagToExperiments = new Map, Qs.forEach((Qs => {
                  if (Qs.feature_flag_key) {
                    var Ts;
                    fs._flagToExperiments && (ss._logInfo("setting flag key ", Qs.feature_flag_key, " to web experiment ", Qs), null === (Ts = fs._flagToExperiments) || void 0 === Ts || Ts.set(Qs.feature_flag_key, Qs));
                    const ws = fs._instance.getFeatureFlag(Qs.feature_flag_key);
                    Zf(ws) && Qs.variants[ws] && fs._applyTransforms(Qs.name, ws, Qs.variants[ws].transforms)
                  } else if (Qs.variants)
                    for (const ws in Qs.variants) {
                      const Ts = Qs.variants[ws];
                      ss._matchesTestVariant(Ts, fs._instance) && fs._applyTransforms(Qs.name, ws, Ts.transforms)
                    }
                }))
              }), Qs)
            }, this._instance.onFeatureFlags((ss => {
              this.onFeatureFlags(ss)
            }))
          }
          initialize() {}
          onFeatureFlags(Qs) {
            if (this._is_bot()) ss._logInfo(fB);
            else if (!this._config.disable_web_experiments) {
              if (tf(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              ss._logInfo("applying feature flags", Qs), Qs.forEach((ss => {
                var Qs;
                if (this._flagToExperiments && (null === (Qs = this._flagToExperiments) || void 0 === Qs ? void 0 : Qs.has(ss))) {
                  var fs;
                  const Qs = this._instance.getFeatureFlag(ss),
                    Ts = null === (fs = this._flagToExperiments) || void 0 === fs ? void 0 : fs.get(ss);
                  Qs && (null == Ts ? void 0 : Ts.variants[Qs]) && this._applyTransforms(Ts.name, Qs, Ts.variants[Qs].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Qs = ss.getWindowLocation();
            if (null == Qs ? void 0 : Qs.search) {
              const fs = zF(null == Qs ? void 0 : Qs.search, "__experiment_id"),
                Ts = zF(null == Qs ? void 0 : Qs.search, "__experiment_variant");
              fs && Ts && (ss._logInfo(`previewing web experiments ${fs} && ${Ts}`), this.getWebExperiments((ss => {
                this._showPreviewWebExperiment(parseInt(fs), Ts, ss)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(ss, Qs, fs) {
            if (this._config.disable_web_experiments && !fs) return ss([]);
            const Ts = this._instance.get_property("$web_experiments");
            if (Ts && !Qs) return ss(Ts);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Qs => ss(200 === Qs.statusCode && Qs.json && Qs.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Qs, fs, Ts) {
            const ws = Ts.filter((ss => ss.id === Qs));
            ws && ws.length > 0 && (ss._logInfo(`Previewing web experiment [${ws[0].name}] with variant [${fs}]`), this._applyTransforms(ws[0].name, fs, ws[0].variants[fs].transforms))
          }
          static _matchesTestVariant(Qs, fs) {
            return !tf(Qs.conditions) && ss._matchUrlConditions(Qs, fs) && ss._matchUTMConditions(Qs)
          }
          static _matchUrlConditions(Qs, fs) {
            var Ts;
            if (tf(Qs.conditions) || tf(null === (Ts = Qs.conditions) || void 0 === Ts ? void 0 : Ts.url)) return !0;
            const ws = ss.getWindowLocation();
            if (ws) {
              var Ds, Ks, ls;
              const ss = tl(fs, ws.href);
              return !(null === (Ds = Qs.conditions) || void 0 === Ds ? void 0 : Ds.url) || TB[null !== (Ks = null === (ls = Qs.conditions) || void 0 === ls ? void 0 : ls.urlMatchType) && void 0 !== Ks ? Ks : "icontains"](Qs.conditions.url, ss)
            }
            return !1
          }
          static getWindowLocation() {
            return null == oQ ? void 0 : oQ.location
          }
          static _matchUTMConditions(ss) {
            var Qs;
            if (tf(ss.conditions) || tf(null === (Qs = ss.conditions) || void 0 === Qs ? void 0 : Qs.utm)) return !0;
            const fs = PF();
            if (fs.utm_source) {
              var Ts, ws, Ds, Ks, ls, Fs, vs, Us;
              const Qs = !(null === (Ts = ss.conditions) || void 0 === Ts || null === (Ts = Ts.utm) || void 0 === Ts ? void 0 : Ts.utm_campaign) || (null === (ws = ss.conditions) || void 0 === ws || null === (ws = ws.utm) || void 0 === ws ? void 0 : ws.utm_campaign) == fs.utm_campaign,
                Hs = !(null === (Ds = ss.conditions) || void 0 === Ds || null === (Ds = Ds.utm) || void 0 === Ds ? void 0 : Ds.utm_source) || (null === (Ks = ss.conditions) || void 0 === Ks || null === (Ks = Ks.utm) || void 0 === Ks ? void 0 : Ks.utm_source) == fs.utm_source,
                as = !(null === (ls = ss.conditions) || void 0 === ls || null === (ls = ls.utm) || void 0 === ls ? void 0 : ls.utm_medium) || (null === (Fs = ss.conditions) || void 0 === Fs || null === (Fs = Fs.utm) || void 0 === Fs ? void 0 : Fs.utm_medium) == fs.utm_medium,
                Bs = !(null === (vs = ss.conditions) || void 0 === vs || null === (vs = vs.utm) || void 0 === vs ? void 0 : vs.utm_term) || (null === (Us = ss.conditions) || void 0 === Us || null === (Us = Us.utm) || void 0 === Us ? void 0 : Us.utm_term) == fs.utm_term;
              return Qs && as && Bs && Hs
            }
            return !1
          }
          static _logInfo(ss) {
            for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
            VK.info(`[WebExperiments] ${ss}`, fs)
          }
          _applyTransforms(Qs, fs, Ts) {
            this._is_bot() ? ss._logInfo(fB) : "control" !== fs ? Ts.forEach((Ts => {
              if (Ts.selector) {
                var ws;
                ss._logInfo(`applying transform of variant ${fs} for experiment ${Qs} `, Ts);
                const Ds = null === (ws = document) || void 0 === ws ? void 0 : ws.querySelectorAll(Ts.selector);
                null == Ds || Ds.forEach((ss => {
                  const Qs = ss;
                  Ts.html && (Qs.innerHTML = Ts.html), Ts.css && Qs.setAttribute("style", Ts.css)
                }))
              }
            })) : ss._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return sf && this._instance ? sH(sf, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, JB),
      EB = {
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
            const Qs = ss.config.conversations;
            tf(Qs) || (uf(Qs) ? this._isConversationsEnabled = Qs : (this._isConversationsEnabled = Qs.enabled, this._remoteConfig = Qs), this.loadIfEnabled())
          }
          reset() {
            var ss;
            null === (ss = this._conversationsManager) || void 0 === ss || ss.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (sl(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const ss = null == vf ? void 0 : vf.__PosthogExtensions__;
            if (ss && !hf(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Qs = ss.initConversations;
                  if (Qs) return this._completeInitialization(Qs), void(this._isInitializing = !1);
                  const fs = ss.loadExternalDependency;
                  if (!fs) return void this._handleLoadError(EQ);
                  fs(this._instance, "conversations", (Qs => {
                    Qs || !ss.initConversations ? this._handleLoadError("Could not load conversations script", Qs) : this._completeInitialization(ss.initConversations), this._isInitializing = !1
                  }))
                } catch (ss) {
                  this._handleLoadError("Error initializing conversations", ss), this._isInitializing = !1
                }
              } else wB.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(ss) {
            if (this._remoteConfig) try {
              this._conversationsManager = ss(this._remoteConfig, this._instance), this._loadFailed = !1, wB.info("Conversations loaded successfully")
            } catch (ss) {
              this._handleLoadError("Error completing conversations initialization", ss)
            } else wB.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(ss, Qs) {
            wB.error(ss, Qs), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : wB.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !df(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : sl(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : hf(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? tf(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == vf ? void 0 : vf.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var ss, Qs;
            return null !== (ss = null === (Qs = this._conversationsManager) || void 0 === Qs ? void 0 : Qs.isVisible()) && void 0 !== ss && ss
          }
          sendMessage(ss, Qs, fs) {
            var Ts = this;
            return Wf((function*() {
              return Ts._conversationsManager ? Ts._conversationsManager.sendMessage(ss, Qs, fs) : (wB.warn(DB), null)
            }))()
          }
          getMessages(ss, Qs) {
            var fs = this;
            return Wf((function*() {
              return fs._conversationsManager ? fs._conversationsManager.getMessages(ss, Qs) : (wB.warn(DB), null)
            }))()
          }
          markAsRead(ss) {
            var Qs = this;
            return Wf((function*() {
              return Qs._conversationsManager ? Qs._conversationsManager.markAsRead(ss) : (wB.warn(DB), null)
            }))()
          }
          getTickets(ss) {
            var Qs = this;
            return Wf((function*() {
              return Qs._conversationsManager ? Qs._conversationsManager.getTickets(ss) : (wB.warn(DB), null)
            }))()
          }
          requestRestoreLink(ss) {
            var Qs = this;
            return Wf((function*() {
              return Qs._conversationsManager ? Qs._conversationsManager.requestRestoreLink(ss) : (wB.warn(DB), null)
            }))()
          }
          restoreFromToken(ss) {
            var Qs = this;
            return Wf((function*() {
              return Qs._conversationsManager ? Qs._conversationsManager.restoreFromToken(ss) : (wB.warn(DB), null)
            }))()
          }
          restoreFromUrlToken() {
            var ss = this;
            return Wf((function*() {
              return ss._conversationsManager ? ss._conversationsManager.restoreFromUrlToken() : (wB.warn(DB), null)
            }))()
          }
          getCurrentTicketId() {
            var ss, Qs;
            return null !== (ss = null === (Qs = this._conversationsManager) || void 0 === Qs ? void 0 : Qs.getCurrentTicketId()) && void 0 !== ss ? ss : null
          }
          getWidgetSessionId() {
            var ss, Qs;
            return null !== (ss = null === (Qs = this._conversationsManager) || void 0 === Qs ? void 0 : Qs.getWidgetSessionId()) && void 0 !== ss ? ss : null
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
      zB = {
        logs: class extends BB {
          constructor(ss) {
            super({
              get() {
                var Qs;
                return null == ss || null === (Qs = ss.config) || void 0 === Qs ? void 0 : Qs.logs
              },
              captureHintKey: Ys,
              get remoteConfigWillArrive() {
                var Qs, fs;
                return !(null === (Qs = ss._shouldDisableFlags) || void 0 === Qs ? void 0 : Qs.call(ss)) || !!(null === (fs = vf._POSTHOG_REMOTE_CONFIG) || void 0 === fs || null === (fs = fs[ss.config.token]) || void 0 === fs ? void 0 : fs.config)
              }
            }, (() => function(ss) {
              var Qs;
              const fs = {};
              if (fs.distinctId = ss.get_distinct_id(), ss.sessionManager) {
                const {
                  sessionId: Qs,
                  windowId: Ts,
                  sessionStartTimestamp: ws,
                  lastActivityTimestamp: Ds
                } = ss.sessionManager.checkAndGetSessionAndWindowId(!0);
                fs.sessionId = Qs, fs.windowId = Ts, tf(ws) || (fs.sessionStartTimestamp = ws), tf(Ds) || (fs.lastActivityTimestamp = Ds)
              }
              if ((null == vf || null === (Qs = vf.location) || void 0 === Qs ? void 0 : Qs.href) && (fs.currentUrl = ss.config.disable_capture_url_hashes ? Ow(vf.location.href) : vf.location.href), ss.featureFlags) {
                const Qs = ss.featureFlags.getFlags();
                Qs && Qs.length > 0 && (fs.activeFeatureFlags = Qs)
              }
              return fs
            }(ss))), this._instance = ss, this.name = jH, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const ss = EK("[logs]"),
              Qs = null == vf ? void 0 : vf.__PosthogExtensions__;
            if (!Qs) return void ss.error("PostHog Extensions not found.");
            const fs = Qs.loadExternalDependency;
            if (fs) return ss => {
              fs(this._instance, "logs", (fs => {
                const Ts = Qs.logs;
                ss(fs, (null == Ts ? void 0 : Ts.initializeLogs) ? {
                  initialize: ss => Ts.initializeLogs(ss),
                  replay(ss, Qs) {
                    var fs;
                    return null === (fs = Ts.replayConsoleBuffer) || void 0 === fs ? void 0 : fs.call(Ts, ss, Qs)
                  }
                } : void 0)
              }))
            };
            ss.error(EQ)
          }
        }
      },
      YB = {
        metrics: class {
          constructor(ss) {
            this._instance = ss, this._logger = EK("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var ss;
            if (this._disposed) return;
            const Qs = !!(null === (ss = this._instance.config.metrics) || void 0 === ss ? void 0 : ss.network);
            Qs && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ss => {
              let Qs = !0;
              const fs = () => Qs ? (ss => {
                  var Qs;
                  const fs = null === (Qs = ss.config.metrics) || void 0 === Qs ? void 0 : Qs.network;
                  return !0 === fs ? {} : fs || void 0
                })(ss) : void 0,
                Ts = cB(ss, fs),
                ws = GB(ss, fs);
              return () => {
                Qs = !1, Ts(), ws()
              }
            })(this._instance) : !Qs && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var ss;
            const Qs = null === (ss = this._instance) || void 0 === ss || null === (ss = ss.config) || void 0 === ss ? void 0 : ss.metrics;
            var fs;
            return this._core && this._resolvedFrom === Qs || (null === (fs = this._core) || void 0 === fs || fs.reset(), this._resolvedFrom = Qs, this._core = new mK(this._createHost(), function(ss) {
              var Qs, fs, Ts, ws, Ds;
              const Ks = null == ss ? void 0 : ss.resourceAttributes;
              return {
                serviceName: null !== (Qs = null == Ks ? void 0 : Ks["service.name"]) && void 0 !== Qs ? Qs : null == ss ? void 0 : ss.serviceName,
                serviceVersion: null !== (fs = null == Ks ? void 0 : Ks["service.version"]) && void 0 !== fs ? fs : null == ss ? void 0 : ss.serviceVersion,
                environment: null !== (Ts = null == Ks ? void 0 : Ks["deployment.environment"]) && void 0 !== Ts ? Ts : null == ss ? void 0 : ss.environment,
                resourceAttributes: Ks,
                beforeSend: null == ss ? void 0 : ss.beforeSend,
                flushIntervalMs: null !== (ws = null == ss ? void 0 : ss.flushIntervalMs) && void 0 !== ws ? ws : 1e4,
                maxSeriesPerFlush: null !== (Ds = null == ss ? void 0 : ss.maxSeriesPerFlush) && void 0 !== Ds ? Ds : 1e3
              }
            }(Qs), this._logger)), this._core
          }
          count(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              fs = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(ss, Qs, fs)
          }
          gauge(ss, Qs, fs) {
            this._getCore().gauge(ss, Qs, fs)
          }
          histogram(ss, Qs, fs) {
            this._getCore().histogram(ss, Qs, fs)
          }
          flush(ss) {
            if (!this._core) return Promise.resolve();
            if (ss) {
              const Qs = this._core.drainWindow();
              return Qs && this._sendMetricsBatch(Qs, ss), Promise.resolve()
            }
            return this._core.flush().catch((ss => this._logger.error("PostHog metrics flush failed:", ss)))
          }
          reset() {
            var ss;
            null === (ss = this._core) || void 0 === ss || ss.reset()
          }
          dispose() {
            var ss, Qs;
            this._disposed = !0, null === (ss = this._stopNetworkMetrics) || void 0 === ss || ss.call(this), this._stopNetworkMetrics = void 0, null === (Qs = this._core) || void 0 === Qs || Qs.reset()
          }
          _createHost() {
            const ss = this._instance,
              Qs = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !ss.is_capturing()
              },
              _sendMetricsBatch: ss => Qs._sendMetricsBatch(ss),
              getLibraryId: () => Ds.LIB_NAME,
              getLibraryVersion: () => Ds.LIB_VERSION
            }
          }
          _sendMetricsBatch(ss, Qs) {
            return new Promise((fs => {
              let Ts = !1;
              const ws = ss => {
                  Ts || (Ts = !0, clearTimeout(Ds), fs(ss))
                },
                Ds = setTimeout((() => ws({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(jw(jw({
                method: "POST",
                url: this._metricsUrl(),
                data: ss,
                compression: "best-available",
                batchKey: "metrics"
              }, Qs && {
                transport: Qs
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(ss) {
                  const Qs = ss.statusCode;
                  if (Qs >= 200 && 300 > Qs) ws({
                    kind: "ok"
                  });
                  else if (413 === Qs) ws({
                    kind: "too-large"
                  });
                  else if (0 !== Qs && 408 !== Qs && 429 !== Qs && 500 > Qs) ws({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Qs}`)
                  });
                  else {
                    var fs;
                    ws({
                      kind: "retry-later",
                      error: null !== (fs = ss.error) && void 0 !== fs ? fs : new Error(`metrics request failed with status ${Qs}`)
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
      gB = {
        webMCP: class {
          constructor(ss) {
            this._instance = ss, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const ss = null == Qf ? void 0 : Qf.modelContext;
            if (!ss || !jf(ss.registerTool)) return;
            const Qs = jB.get(ss);
            if (Qs) return Qs.instances.add(this._instance), void(this._isPatched = !0);
            const fs = {
                instances: new Set([this._instance])
              },
              Ts = ss.registerTool,
              ws = this;
            Ka(ss, "registerTool", (ss => {
              const Qs = ss;
              return function(ss) {
                let Ts = ss;
                for (var Ds = arguments.length, Ks = new Array(Ds > 1 ? Ds - 1 : 0), ls = 1; ls < Ds; ls++) Ks[ls - 1] = arguments[ls];
                try {
                  Ts = ws._wrapTool(ss, fs)
                } catch (fs) {
                  return Qs.call(this, ss, ...Ks)
                }
                return Qs.call(this, Ts, ...Ks)
              }
            })), ss.registerTool !== Ts && (jB.set(ss, fs), this._isPatched = !0)
          }
          _wrapTool(ss, Qs) {
            if (!ss || !jf(ss.execute)) return ss;
            const fs = ss.execute,
              Ts = this,
              {
                tool: ws,
                injected: Ds
              } = function(ss, Qs) {
                const fs = {
                    intent: !1,
                    model: !1
                  },
                  Ts = ss.inputSchema;
                if (! function(ss) {
                    return !!hf(ss) || Cf(ss) && Object.keys(ss).every((ss => CB.has(ss) || ss.startsWith("x-"))) && !0 !== ss.additionalProperties && !Cf(ss.additionalProperties) && (!ss.type || "object" === ss.type) && (!ss.properties || Cf(ss.properties)) && (!ss.required || Gf(ss.required))
                  }(Ts)) return {
                  tool: LB(ss),
                  injected: fs
                };
                const ws = (null == Ts ? void 0 : Ts.properties) || {},
                  Ds = ss => ZB(ws, ss) || Gf(null == Ts ? void 0 : Ts.required) && Ts.required.includes(ss);
                if (fs.intent = Qs.intent && !Ds("context"), fs.model = Qs.model && !Ds("llm_model"), !fs.intent && !fs.model) return {
                  tool: LB(ss),
                  injected: fs
                };
                const Ks = jw({}, ws),
                  ls = Gf(null == Ts ? void 0 : Ts.required) ? [...Ts.required] : [];
                return fs.intent && (Ks.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, ls.includes("context") || ls.push("context")), fs.model && (Ks.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, ls.includes("llm_model") || ls.push("llm_model")), {
                  tool: LB(ss, jw(jw({}, Ts), {}, {
                    type: (null == Ts ? void 0 : Ts.type) || "object",
                    properties: Ks,
                    required: ls
                  })),
                  injected: fs
                }
              }(ss, function(ss) {
                const Qs = {
                  intent: !1,
                  model: !1
                };
                for (const fs of ss.instances) {
                  const ss = hB(fs.config.capture_webmcp);
                  Qs.intent || (Qs.intent = !0 === (null == ss ? void 0 : ss.intent)), Qs.model || (Qs.model = !0 === (null == ss ? void 0 : ss.model))
                }
                return Qs
              }(Qs));
            return Object.defineProperty(ws, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Ks = arguments.length, ls = new Array(Ks), Fs = 0; Fs < Ks; Fs++) ls[Fs] = arguments[Fs];
                const vs = new Date,
                  Us = function(ss, Qs) {
                    if (!Cf(ss)) return {};
                    try {
                      const fs = Qs.intent ? dB(ss.context, 2048, !0) : void 0,
                        Ts = Qs.model ? dB(ss.llm_model, 256) : void 0;
                      return jw(jw({}, fs && "{}" !== fs ? {
                        intent: fs
                      } : {}), Ts && "unknown" !== Ts.toLowerCase() ? {
                        model: Ts
                      } : {})
                    } catch (ss) {
                      return {}
                    }
                  }(ls[0], Ds),
                  Hs = function(ss, Qs) {
                    const fs = ss[0];
                    if (!Cf(fs)) return ss;
                    try {
                      const Ts = Qs.intent && ZB(fs, "context"),
                        ws = Qs.model && ZB(fs, "llm_model");
                      if (!Ts && !ws) return ss;
                      const Ds = jw({}, fs);
                      return Ts && delete Ds.context, ws && delete Ds.llm_model, [Ds, ...ss.slice(1)]
                    } catch (Qs) {
                      return ss
                    }
                  }(ls, Ds);
                let as;
                try {
                  as = fs.apply(this === ws ? ss : this, Hs)
                } catch (ss) {
                  throw Ts._captureToolCall(Qs, ws, vs, !0, Us), ss
                }
                return (Bs = as) && "function" == typeof Bs.then ? Promise.resolve(as).then((ss => (Ts._captureToolCall(Qs, ws, vs, tB(ss), Us), ss)), (ss => {
                  throw Ts._captureToolCall(Qs, ws, vs, !0, Us), ss
                })) : (Ts._captureToolCall(Qs, ws, vs, tB(as), Us), as);
                var Bs
              }
            }), ws
          }
          _captureToolCall(ss, Qs, fs, Ts, ws) {
            const Ds = Date.now() - fs.getTime();
            for (const Ks of ss.instances) {
              const ls = hB(Ks.config.capture_webmcp);
              if (ls) try {
                Ks.capture("$mcp_tool_call", jw(jw({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Qs.name,
                  $mcp_resource_name: Qs.name,
                  $mcp_tool_description: Qs.description,
                  $mcp_server_name: null == ff ? void 0 : ff.hostname,
                  $mcp_duration_ms: Ds,
                  $mcp_is_error: Ts
                }, ls.intent && ws.intent ? {
                  $mcp_intent: ws.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), ls.model && ws.model ? {
                  $mcp_llm_model: ws.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: fs
                })
              } catch (ss) {
                continue
              }
            }
          }
        }
      };
    XH.__defaultExtensionClasses = jw({}, jw(jw(jw(jw(jw(jw(jw(jw(jw(jw(jw(jw(jw(jw({}, JB), rB), uB), IB), pB), xB), mB), qB), iB), VB), EB), zB), YB), gB));
    const bB = function() {
      Ds.SDK_DIST_CHANNEL = "npm";
      const ss = ZH[EH] = new XH;
      return function() {
        function ss() {
          ss.done || (ss.done = !0, VU = !1, YK(ZH, (function(ss) {
            ss._dom_loaded()
          })))
        }(null == Qf ? void 0 : Qf.addEventListener) ? "complete" === Qf.readyState ? ss() : SK(Qf, "DOMContentLoaded", ss, {
          capture: !1
        }): oQ && VK.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), ss
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);